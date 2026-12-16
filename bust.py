import hashlib, re, pathlib
root=pathlib.Path('/tmp/acu-library-work')
def h(p):
    return hashlib.sha1((root/p).read_bytes()).hexdigest()[:10]
css=h('assets/app.css'); js=h('assets/app.js')
idx=root/'index.html'; s=idx.read_text()
s=re.sub(r'href="\./assets/app\.css(\?v=[0-9a-f]+)?"', 'href="./assets/app.css?v=%s"'%css, s)
s=re.sub(r'src="\./assets/app\.js(\?v=[0-9a-f]+)?"', 'src="./assets/app.js?v=%s"'%js, s)
idx.write_text(s)
print('css', css, 'js', js)
