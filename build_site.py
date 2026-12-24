"""Stage only the assets intended for public distribution."""
from pathlib import Path
import json
import shutil

root = Path(__file__).resolve().parent
web = root / 'web'
out = root / '.movielife' / 'public'
films = json.loads((web / 'movies.js').read_text('utf8').split('=', 1)[1].strip().rstrip(';'))
assets = {Path(name) for name in ('index.html','style.css','app.js','quiz.js','movies.js','tmdb.svg')}
foreign = []
for film in films:
    mid = str(int(film['id']))
    assets.add(Path('posters', mid+'.jpg'))
    alt = Path('posters','foreign',mid+'.jpg')
    if (web / alt).is_file():
        assets.add(alt)
        foreign.append(mid)

if out.resolve() != out or any(p.is_symlink() or p.is_junction() for p in out.rglob('*')):
    raise SystemExit('Unexpected link in build directory')
unexpected = {p.relative_to(out) for p in out.rglob('*') if p.is_file()} - assets - {Path('api/foreign')}
if unexpected:
    raise SystemExit('Unexpected files in staging directory. Inspect .movielife/public before building.')
for path in sorted(assets):
    source = web / path
    if source.resolve() != source or not source.is_file():
        raise SystemExit(f'Missing or linked asset: {path}. Run python prepare.py first.')
    (out/path).parent.mkdir(exist_ok=True,parents=True)
    shutil.copyfile(source,out/path)

(out/'api').mkdir(exist_ok=True)
(out/'api/foreign').write_text(json.dumps(foreign),encoding='utf8')
print(f'Prepared {len(films)} movies and {len(foreign)} alternate posters.')
