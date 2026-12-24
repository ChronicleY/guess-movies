"""Local MovieLife server. Credentials and TMDB calls stay outside the web root."""
import json
import os
import re
import sys
import time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.error import HTTPError
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent
WEB = ROOT / 'web'
FOREIGN = WEB / 'posters' / 'foreign'
IMAGE = re.compile(r'/[A-Za-z0-9_-]{1,100}\.jpg')


def credential():
    path = ROOT / '.tmdb-token'
    env = os.getenv('TMDB_READ_TOKEN') or os.getenv('TMDB_API_KEY')
    raw = env or (path.read_text('utf-8-sig') if path.is_file() else '')
    # Accept a raw credential or labeled lines with both developer credentials.
    lines = [line.strip() for line in raw.splitlines() if not line.lstrip().startswith('#')]
    for pattern in (r'eyJ[\w-]+\.[\w-]+\.[\w-]+', r'[a-fA-F0-9]{32}'):
        for line in lines:
            match = re.search(r'(?<![\w.-])(' + pattern + r')(?![\w.-])', line, re.ASCII)
            if match:
                return match.group(1)
    return ''


def api(endpoint, **params):
    token = credential()
    if not token:
        raise ValueError('missing')
    if re.fullmatch('[a-fA-F0-9]{32}', token):
        params['api_key'] = token
    req = Request('https://api.themoviedb.org/3/' + endpoint + '?' + urlencode(params))
    if 'api_key' not in params:
        req.add_unredirected_header('Authorization', 'Bearer ' + token)
    with urlopen(req, timeout=12) as response:
        return json.load(response)


def image(path):
    if not IMAGE.fullmatch(path):
        raise ValueError('image')
    with urlopen('https://image.tmdb.org/t/p/w500' + path, timeout=12) as response:
        data = response.read(5_000_001)
    if not data.startswith(b'\xff\xd8') or len(data) > 5_000_000:
        raise ValueError('image')
    return data


def search(query, page=1, **params):
    return api('search/movie', query=query, page=page, language='zh-CN',
               include_adult='false', **params)


def foreign_poster(movie):
    # Only accept a unique exact title/alias and release year match.
    aliases = {s.strip().casefold() for s in movie['alias'].split('/')}
    results = search(movie['title'], primary_release_year=movie['year'])['results']
    matches = [r for r in results if (r.get('release_date') or '')[:4] == movie['year']
               and any((r.get(k) or '').casefold() in aliases for k in ('title', 'original_title'))]
    if len(matches) != 1:
        return None
    film = matches[0]
    posters = api(f"movie/{int(film['id'])}/images")['posters']
    candidates = [p for p in posters if p.get('iso_639_1') not in (None, '', 'zh', 'cn', 'yue')
                  and IMAGE.fullmatch(p.get('file_path') or '')]
    if not candidates:
        return None
    def priority(p):
        lang = p['iso_639_1']
        return (lang == film.get('original_language'), lang == 'en', p.get('vote_count', 0))
    return max(candidates, key=priority)['file_path']


def sync():
    if not credential():
        print('TMDB not configured. Using local posters.', flush=True)
        return
    FOREIGN.mkdir(parents=True, exist_ok=True)
    movies = json.loads((WEB / 'movies.js').read_text('utf8').split('=', 1)[1].strip().rstrip(';'))
    errors = 0
    for movie in movies:
        dest = FOREIGN / (str(int(movie['id'])) + '.jpg')
        if dest.exists():
            continue
        try:
            time.sleep(.4)
            path = foreign_poster(movie)
            if path:
                tmp = dest.with_suffix('.part')
                tmp.write_bytes(image(path))
                tmp.replace(dest)
            errors = 0
        except (OSError, ValueError, KeyError) as exc:
            errors += 1
            if getattr(exc, 'code', None) in (401, 403, 429) or errors >= 3:
                print('Sync stopped. Check TMDB access or retry later.', flush=True)
                break
    print('Local foreign posters:', len(list(FOREIGN.glob('*.jpg'))), flush=True)


class Handler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        target = Path(super().translate_path(path))
        if any(part.startswith('.') for part in target.relative_to(WEB).parts):
            return str(WEB / 'not-found')
        return str(target)

    def log_message(self, *args):
        pass  # Keep searches out of the terminal.

    def reply(self, value, status=200):
        binary = isinstance(value, bytes)
        data = value if binary else json.dumps(value).encode()
        self.send_response(status)
        self.send_header('Content-Type', 'image/jpeg' if binary else 'application/json')
        self.send_header('Cache-Control', 'private, max-age=86400' if binary else 'no-store')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        route = urlsplit(self.path)
        if not route.path.startswith('/api/'):
            return super().do_GET()
        port = self.server.server_port
        if self.headers.get('Host') not in (f'127.0.0.1:{port}', f'localhost:{port}') or \
                self.headers.get('Sec-Fetch-Site') not in (None, 'same-origin', 'none'):
            return self.reply({}, 403)
        try:
            if route.path == '/api/foreign':
                return self.reply([p.stem for p in FOREIGN.glob('*.jpg') if p.stem.isdigit()])
            if route.path == '/api/status':
                return self.reply({'configured': bool(credential())})
            if route.path.startswith('/api/image/'):
                return self.reply(image(route.path.removeprefix('/api/image')))
            if route.path != '/api/search':
                return self.reply({}, 404)
            if not credential():
                return self.reply({'error': 'missing'}, 503)
            params = parse_qs(route.query)
            query = params.get('q', [''])[0].strip()
            page = int(params.get('page', ['1'])[0])
            if not 1 <= len(query) <= 100 or not 1 <= page <= 500:
                return self.reply({}, 400)
            result = search(query, page)
            items = [dict(title=r['title'], year=(r.get('release_date') or '')[:4],
                          file=r['poster_path']) for r in result['results']
                     if not r.get('adult') and IMAGE.fullmatch(r.get('poster_path') or '')]
            self.reply({'items': items, 'more': page < min(result['total_pages'], 500)})
        except HTTPError as exc:
            self.reply({'error': 'auth' if exc.code in (401, 403) else 'upstream'}, 502)
        except (OSError, ValueError, KeyError, TypeError):
            self.reply({'error': 'upstream'}, 502)


if __name__ == '__main__':
    if '--sync-only' in sys.argv:
        sync()
    else:
        server = ThreadingHTTPServer(('127.0.0.1', 8765), partial(Handler, directory=str(WEB)))
        if '--sync' in sys.argv:
            Thread(target=sync, daemon=True).start()
        print('MovieLife at http://127.0.0.1:8765/', flush=True)
        server.serve_forever()
