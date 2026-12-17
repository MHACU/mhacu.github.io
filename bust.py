import hashlib, re, pathlib
root=pathlib.Path('/tmp/acu-library-work')
def h(p):
    return hashlib.sha1((root/p).read_bytes()).hexdigest()[:10]
css=h('assets/app.css'); js=h('assets/app.js')
build=root/'BUILD'
stamp=build.read_text().strip() if build.exists() else ''
ver=(stamp+'-'+js[:4]+css[:4]) if stamp else js
idx=root/'index.html'; s=idx.read_text()
s=re.sub(r'href="\./assets/app\.css(\?v=[^"]*)?"', 'href="./assets/app.css?v=%s"'%ver, s)
s=re.sub(r'src="\./assets/app\.js(\?v=[^"]*)?"', 'src="./assets/app.js?v=%s"'%ver, s)
if 'name="build"' in s:
    s=re.sub(r'<meta name="build" content="[^"]*">', '<meta name="build" content="%s">'%ver, s)
else:
    s=s.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="build" content="%s">'%ver, 1)
idx.write_text(s)
print('version', ver, '| css', css, '| js', js)
