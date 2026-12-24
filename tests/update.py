"""Serve old and new files on the same origin. Requires the base commit."""
import os, tempfile, threading, subprocess
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
base=os.getenv('BASE_COMMIT') or 'b5c75171c776902f2957bac7f9b037277a4a1dd3'
with tempfile.TemporaryDirectory() as temp, sync_playwright() as pw:
    root=Path(temp)
    # Extract just the deployable root files. Newer revisions also contain directories.
    if os.getenv('BASE_DIR'):
        source=Path(os.environ['BASE_DIR'])
        files={p.name:p.read_bytes() for p in source.iterdir() if p.is_file()}
    else:
        files={f:subprocess.check_output(['git','show',base+':'+f]) for f in
               subprocess.check_output(['git','ls-tree','-r','--name-only',base],text=True).splitlines() if '/' not in f}
    for file,content in files.items():
        (root/file).write_bytes(content)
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
    if 'planner.js' in files:
        p.evaluate("""planner.items[plan.date]=[{id:'original',title:'Lunch',memo:'keep'}];planner.checks[0].done=true;plSave()""")
    p.reload()
    p.wait_for_function("reg&&reg.active")
    root=Path.cwd()
    p.evaluate("reg.update().then(()=>true)")
    with p.expect_navigation():p.click('[data-update=ready]')  # the old page is ready too; wait for the new one
    p.wait_for_function("typeof evidence!=='undefined'&&cache==='ready'")
    assert p.evaluate("plan.age===1&&saved.has('art')&&recommend().key==='hakata,canal'")
    versions=p.evaluate("caches.keys()")
    assert len(versions)==1 and 'tabion-fukuoka-11' not in versions
    p.context.set_offline(True)
    p.reload()
    assert p.evaluate("!navigator.onLine&&saved.has('art')&&lodgings.length>=15&&recommend().key==='hakata,canal'")
    if 'planner.js' in files:
        assert p.evaluate("planner.items[plan.date][0].memo==='keep'&&planner.checks[0].done")
    print('PASS user-initiated PWA upgrade',files['sw.js'].splitlines()[0],versions,'including offline reload')
    server.shutdown()
    b.close()
