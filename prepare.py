"""Cache the poster files referenced by the local Top 100 snapshot."""
import json
import time
from pathlib import Path
from urllib.request import Request, urlopen

web = Path(__file__).resolve().parent / 'web'
folder = web / 'posters'
folder.mkdir(exist_ok=True)
movies = json.loads((web / 'movies.js').read_text('utf8').split('=', 1)[1].strip().rstrip(';'))
missing = []
for movie in movies:
    dest = folder / (movie['id'] + '.jpg')
    if dest.exists():
        continue
    for size in ('m_ratio_poster', 's_ratio_poster'):
        url = movie['url'].replace('s_ratio_poster', size)
        try:
            req = Request(url, headers={'Referer': 'https://movie.douban.com/top250'})
            with urlopen(req, timeout=12) as response:
                data = response.read()
            if not data.startswith(b'\xff\xd8') or len(data) < 2000:
                raise ValueError('Expected JPEG')
            dest.write_bytes(data)
            break
        except (OSError, ValueError) as exc:
            print(movie['id'], exc, flush=True)
        finally:
            time.sleep(0.55)
    else:
        missing.append(movie['id'])
        if len(missing) >= 5:
            break
if missing:
    raise SystemExit('Could not cache ' + ', '.join(missing) + '. Retry later.')
print('Ready:', len(movies))
