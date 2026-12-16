"""Browser checks. Set AXE to a local axe.min.js for accessibility checks."""
import os,threading,json
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

class Pages(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def translate_path(self,path):
        return super().translate_path(path.removeprefix('/tabion-fukuoka'))

server=ThreadingHTTPServer(('127.0.0.1',0),Pages)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/tabion-fukuoka/'
errors=[]
violations=[]
with sync_playwright() as pw:
    engine=os.getenv('ENGINE','chromium')
    browser=getattr(pw,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
    p=browser.new_page(viewport={'width':375,'height':844},timezone_id='America/Los_Angeles')
    p.set_default_timeout(10000)
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.clock.set_fixed_time('2026-12-16T01:00:00Z')
    p.goto(url+'?lang=ko&hotel=hilton')
    ev=p.evaluate
    click=lambda s:p.locator(s).first.click()
    def scan(screen):
        if not os.getenv('AXE'):return
        p.wait_for_timeout(420)  # settle entry transitions before measuring rendered contrast
        if not ev('!!window.axe'):p.add_script_tag(path=os.environ['AXE'])
        result=ev("""async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>n.target)])""")
        if result:violations.append((screen,result));print(screen,result)
    def fit():
        assert ev('document.documentElement.scrollWidth<=innerWidth && !document.body.innerText.includes("undefined")'),ev('innerWidth')
    assert ev("today==='2026-12-16' && plan.base==='hilton' && homePoint().id==='hilton'")
    click('[data-enter]')
    assert p.input_value('#homeAt')=='hilton'
    click('[data-tips=hilton]');p.fill('#memo','lobby');click('[data-note]');click('[data-close]')
    assert ev("readLocal('note.hilton')==='lobby'")
    ev("""()=>{localStorage.setItem('other.sample','kept');nickname='Family';writeLocal('guest.name',nickname);saved.add('tower');revise({base:'pin:33.58980,130.42060'});render();planner.checks[0].done=true;plSave()}""")
    assert ev("homePoint().type==='pin' && !JSON.stringify(makeBackup()).includes('33.58980') && !JSON.stringify(makeBackup()).includes('guest.name')")
    click('[data-menu]');click('[data-tools]')
    with p.expect_download() as download:click('[data-export]')
    raw=download.value.path().read_text()
    backup=json.loads(raw)
    assert json.loads(backup['data']['tabion.v1'])['plan']['base']==''
    ev("""()=>{const bad=[{},makeBackup(),makeBackup(),makeBackup()];bad[1].version=42;bad[2].data['other.sample']='no';bad[3].data['tabion.planner']=JSON.stringify({items:{},checks:[{id:'invalid id',text:'x',done:false}]});for(const x of bad){let ok=false;try{parseBackup(JSON.stringify(x));ok=true}catch{}if(ok)throw Error('accepted invalid input')}}""")
    p.set_input_files('#restoreFile',{'name':'backup.json','mimeType':'application/json','buffer':raw.encode()})
    p.wait_for_selector('#confirmLocal')
    assert ev("baseOf().type==='pin'")
    click('#confirmLocal');p.wait_for_selector('[data-enter]');click('[data-enter]')
    assert ev("plan.base===''&&saved.has('tower')&&planner.checks[0].done&&readLocal('note.hilton')==='lobby'")
    p.goto(url+'?lang=ko&hotel=hilton')
    assert ev("!plan.base")
    click('[data-usehotel]')
    assert ev("baseOf().id==='hilton'&&homePoint().id==='hilton'")
    click('[data-menu]');click('[data-layout]');p.wait_for_url('**/pc.html*')
    assert ev("pcPage&&plan.base==='hilton'")
    p.goto(url+'?lang=ko&hotel=missing')
    assert ev("plan.base==='hilton'&&!pendingHotel")
    for width in [320,360,375,390,412,430,768,1024,1280,1440,1920]:
        p.set_viewport_size({'width':width,'height':845})
        if width==1024:p.goto(url+'pc.html?lang=ko')
        for language in range(4):
            ev('(l)=>{lang=l;view=3;render()}',language);fit()
            ev('view=0;mode="plan";render()');fit()
        if width in (375,1280):
            for view in [3,0,1,2,5]:
                ev('(i)=>{lang=1;view=i;render()}',view)
                scan(str(width)+'-'+str(view))
            ev('view=0;mode="today";render()');scan('today')
            ev('show(db.abura)')
            assert ev("""getComputedStyle(document.querySelector('dialog .cityPhoto img')).objectFit==='contain'""")
            scan('details')
            click('[data-report]');scan('correction');p.fill('#correction','updated')
            click('#copyCorrection')
            assert 'abura' in p.inner_text('.dataTools [role=status]') and 'hilton' not in p.inner_text('.dataTools [role=status]')
            click('[data-close]');click('[data-menu]');click('[data-tools]');scan('help')
            click('[data-close]')
        print('PASS',engine,width)
    click('[data-menu]');click('[data-tools]');click('[data-clearask]');click('#confirmLocal')
    p.wait_for_selector('[data-enter]')
    assert ev("localStorage.getItem('other.sample')==='kept'&&!Object.keys(localStorage).some(portableKey)")
    assert not errors,errors
    assert not violations,violations
    browser.close()
server.shutdown()
