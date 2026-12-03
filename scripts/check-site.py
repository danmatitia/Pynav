"""Check every built route, stylesheet, local asset and internal anchor."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit, unquote
root = Path(__file__).resolve().parents[1] / 'dist'
prefix = '/Pynav'  # Current GitHub Pages base; use '' after dedicated-domain migration.
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids=set(); self.refs=[]; self.styles=[]; self.in_style=False; self.has_layout=False
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if 'id' in a: self.ids.add(a['id'])
        if tag=='header': self.has_layout=True
        if tag=='style': self.in_style=True
        for key in ('href','src','poster'):
            if key in a: self.refs.append(a[key])
        if 'srcset' in a: self.refs.extend(part.strip().split()[0] for part in a['srcset'].split(','))
    def handle_endtag(self,tag):
        if tag=='style': self.in_style=False
    def handle_data(self,data):
        if self.in_style: self.styles.append(data)
pages={}
for file in root.rglob('*.html'):
    page=Page(); page.feed(file.read_text()); pages[file]=page
errors=[]
for file,page in pages.items():
    relative=file.relative_to(root).as_posix()
    route=prefix+'/'+relative.removesuffix('index.html')
    if page.has_layout and not any('.header' in css and '.card' in css for css in page.styles):
        errors.append(f'{relative}: missing embedded layout styles')
    for ref in page.refs:
        parsed=urlsplit(urljoin('https://local.test'+route,ref))
        if parsed.netloc!='local.test': continue
        path=unquote(parsed.path)
        if not path.startswith(prefix+'/'):
            errors.append(f'{relative}: asset/link outside base: {ref}'); continue
        target=root/path[len(prefix)+1:]
        if target.is_dir(): target=target/'index.html'
        if not target.is_file(): errors.append(f'{relative}: missing {ref}')
        elif parsed.fragment and target in pages and unquote(parsed.fragment) not in pages[target].ids:
            errors.append(f'{relative}: missing anchor {ref}')
assert not errors, '\n'.join(errors)
for lang in ('fr','en'):
    contact=(root/lang/'contact/index.html').read_text()
    assert f'/{lang}/faq/' not in contact
print(f'{len(pages)} HTML pages: embedded styles, local assets, internal links and anchors verified.')
