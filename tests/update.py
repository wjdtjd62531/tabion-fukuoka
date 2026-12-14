"""Serve old and new files on the same origin. Requires the base commit."""
import os, tempfile, threading, subprocess
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
base='b5c75171c776902f2957bac7f9b037277a4a1dd3'
with tempfile.TemporaryDirectory() as temp, sync_playwright() as pw:
    root=Path(temp)
    for file in subprocess.check_output(['git','ls-tree','--name-only',base],text=True).splitlines():
        (root/file).write_bytes(subprocess.check_output(['git','show',base+':'+file]))
        os.utime(root/file,(1600000000,1600000000))
    class Pages(SimpleHTTPRequestHandler):
        def log_message(self,*args):pass
        def __init__(self,*a,**kw):super().__init__(*a,directory=str(root),**kw)
    server=ThreadingHTTPServer(('127.0.0.1',0),Pages)
    threading.Thread(target=server.serve_forever,daemon=True).start()
    b=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    p=b.new_page()
    p.set_default_timeout(12000)
    p.goto(f'http://127.0.0.1:{server.server_port}/')
    p.wait_for_function("cache==='ready'")
    p.evaluate("plan.manual=['hakata','canal'];plan.age=1;saved.add('art');persist()")
    p.reload()
    p.wait_for_function("reg&&reg.active")
    root=Path.cwd()
    p.evaluate("reg.update().then(()=>true)")
    p.click('[data-update=ready]')
    p.wait_for_function("typeof evidence!=='undefined'&&cache==='ready'")
    assert p.evaluate("plan.age===1&&saved.has('art')&&recommend().key==='hakata,canal'")
    versions=p.evaluate("caches.keys()")
    assert len(versions)==1 and 'tabion-fukuoka-11' not in versions
    p.context.set_offline(True)
    p.reload()
    assert p.evaluate("!navigator.onLine&&saved.has('art')&&lodgings.length>=15&&recommend().key==='hakata,canal'")
    print('PASS user-initiated PWA upgrade from v11',versions,'including offline reload')
    server.shutdown()
    b.close()
