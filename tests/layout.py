"""Layout limits. AXE=path/to/axe.min.js adds accessibility, SHOTS=review saves after-*.png."""
import os,threading
from concurrent.futures import ThreadPoolExecutor
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

class Pages(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def copyfile(self,*args):
        try:super().copyfile(*args)
        except ConnectionError:pass  # the browser closed first
ThreadingHTTPServer.request_queue_size=64  # four browsers connect at once
server=ThreadingHTTPServer(('127.0.0.1',0),Pages)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
langs=['ja','ko','en','zh']
# Text that spills out of the page or out of its own box, controls under 44px and text under the minimum size.
measure="""()=>{
 const box=dialog.open?dialog:document.body,out=[],w=document.documentElement.clientWidth
 if(document.documentElement.scrollWidth>innerWidth||dialog.open&&dialog.scrollWidth>dialog.clientWidth+1)out.push('page overflow '+document.documentElement.scrollWidth)
 if(box.innerText.includes('undefined'))out.push('undefined')
 const seen=e=>e.checkVisibility({visibilityProperty:true})&&!e.closest('#map,.daystrip,.plDates,svg')
 const label=e=>(e.className||e.tagName)+' '+(e.innerText||e.value||'').slice(0,30)
 const text=document.createTreeWalker(box,NodeFilter.SHOW_TEXT)
 while(text.nextNode()){
  const n=text.currentNode,e=n.parentElement
  if(!n.data.trim()||['SCRIPT','STYLE','OPTION'].includes(e.tagName)||!seen(e))continue
  const r=document.createRange();r.selectNodeContents(n)
  for(const b of r.getClientRects())if(b.left<-1||b.right>w+1)out.push('outside '+label(e))
  for(let c=e;c&&c!==box;c=c.parentElement){
   const s=getComputedStyle(c)
   if(s.overflowX==='hidden'&&c.scrollWidth>c.clientWidth+1||s.overflowY==='hidden'&&c.scrollHeight>c.clientHeight+1)out.push('clipped '+label(c))
  }
  const size=parseFloat(getComputedStyle(e).fontSize)
  if(size<(e.closest('.credit,figcaption')?12:13))out.push('small '+size+' '+label(e))
 }
 for(const e of box.querySelectorAll('button,a,select,input,summary,textarea')){
  if(!seen(e)||e.closest('p,small,li,dd,figcaption,h1,h2,h3,.dataTools')&&e.tagName==='A'||/checkbox|radio/.test(e.type))continue
  const b=e.getBoundingClientRect()
  if(e.scrollWidth>e.clientWidth+1&&!['INPUT','SELECT'].includes(e.tagName))out.push('spill '+label(e))
  if(b.height<43.5||b.width<43.5)out.push('target '+Math.round(b.width)+'x'+Math.round(b.height)+' '+label(e))
 }
 return [...new Set(out)]
}"""
def run(width):
    problems,done=[],[]
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv('CHROME'))
        c=b.new_context(viewport={'width':width,'height':900 if width>=1024 else 844},locale='ko-KR',service_workers='block')
        p=c.new_page();p.set_default_timeout(30000)
        p.clock.set_fixed_time('2026-12-16T01:00:00Z')
        p.on('pageerror',lambda e:problems.append('error '+str(e)))
        p.on('console',lambda m:m.type=='error' and problems.append('console '+m.text))
        ev=p.evaluate
        def scan(name):
            if not os.getenv('AXE') or width not in (390,1440):return
            if not ev('!!window.axe'):p.add_script_tag(path=os.environ['AXE'])
            for v in ev("async()=>(await axe.run()).violations.map(v=>[v.id,v.nodes.slice(0,3).map(n=>n.target)])"):problems.append(('axe',name,v))
        def check(name,lang):
            for x in ev(measure):problems.append((name,langs[lang],x))
            if lang==1:
                scan(name)
                if os.getenv('SHOTS') and width in (390,1440):
                    p.screenshot(path=f"{os.environ['SHOTS']}/after-{width}-{name}.png",full_page=not ev('dialog.open||menu.open'))
        def everywhere(name,setup):
            for l in (0,2,3,1):
                ev('l=>{lang=l}',l);ev(setup);check(name,l)
        taps=0
        p.goto(url+'?lang=ko');p.wait_for_selector('.welcome')
        p.wait_for_function("cache==='failed'");ev("cache='ready';network()")  # offline is covered by the other suites
        everywhere('welcome','render()')
        p.click('[data-start]');taps+=1
        for step in (1,2,3):
            everywhere(f'question{step}','render()')
            if step==2:everywhere('question2-flight',"render();document.querySelector('.ask details').open=true");ev('render()')
            if step==1:p.click('.ask label:has(>[name=age][value="1"])');taps+=1
            p.click('[data-next-question]');taps+=1
        p.wait_for_selector('.tripcard')
        assert taps==5,taps
        # A four-stop day with a stay, feeds and a nap.
        ev("""()=>{Object.assign(plan,{age:2,buggy:true,base:'hilton',manual:['museum','science','art','ohori'],feed:180,napMin:90,needs:['n','s','r']});persist()}""")
        everywhere('trip','view=0;render()')
        assert p.locator('.stop').count()==4
        # The day strip scrolls sideways, so the sweep above skips it: its days are still full-size targets.
        if ev("[...document.querySelectorAll('.daystrip button')].some(b=>b.getBoundingClientRect().width<43.5||b.getBoundingClientRect().height<43.5||[...b.children].some(c=>parseFloat(getComputedStyle(c).fontSize)<13))"):problems.append('small day cell')
        if width==390:
            screens=ev('document.documentElement.scrollHeight/innerHeight')
            if screens>3:problems.append(f'4-stop trip is {screens:.2f} screens')
            done.append(f'4-stop {screens:.2f} screens')
        everywhere('today','view=3;render()')
        if width==390:
            # Home also holds shortcuts and places, so the limit is on the card used during the day.
            n=ev("[...document.querySelectorAll('.tripcard :is(button,a[href],input,select,textarea,summary)')].filter(e=>e.checkVisibility()).length")
            if n>20:problems.append(f'today has {n} controls')
            done.append(f'today {n} controls')
            small=ev("[...document.querySelectorAll('main p,main li,main dd,main small,main strong')].filter(e=>e.checkVisibility()&&!e.matches('.credit')&&parseFloat(getComputedStyle(e).fontSize)<15).map(e=>e.innerText.slice(0,40))")
            if small:problems.append(('body text',small))
        everywhere('find','view=1;render()')
        if width<1024:everywhere('findmap','findMap=true;render()');ev('findMap=false')
        elif ev("(()=>{const l=document.querySelector('.list').getBoundingClientRect(),m=document.querySelector('#map').getBoundingClientRect();return l.right>m.left||!m.height})()"):problems.append('list and map are not side by side')
        everywhere('stays',"category='hotel';render()")
        everywhere('events',"category='event';render()");ev("category='all'")
        ev("saved.add('noko');saved.add('tower');bookmarks.add('okura');writeLocal('note.tower','10:00')")
        for tab in ('place','note','day','pack'):everywhere('saved' if tab=='place' else 'saved-'+tab,f"plTab='{tab}';view=2;render()")
        everywhere('detail','show(db.tower)')
        everywhere('detail-stay',"show(byId('okura'))")
        everywhere('settings','settingsView()')
        everywhere('sos-shut',"dialog.close();sos={need:'f',message:''};sosView();document.querySelector('dialog .more')?.setAttribute('open','')")
        everywhere('sos',"dialog.close();sos={need:'n',message:''};sosView()")
        everywhere('edit','dialog.close();editRoute()')
        everywhere('days','dialog.close();dayPanel={confirm:null};daysView()')
        everywhere('play',"dialog.close();kidAction({kids:'home'})")
        ev('dialog.close()')
        # Before the trip starts.
        ev("()=>{for(const d in days)delete days[d];plan={...plan,date:addDays(today,9)};persist()}")
        everywhere('pretrip','view=3;render()')
        # Late at night, with nothing left to visit.
        p.clock.set_fixed_time('2026-12-16T12:30:00Z')
        ev("()=>{plan={...plan,date:today,manual:null,kept:null,from:'21:30'};persist()}")
        everywhere('night','view=3;render()')
        p.clock.set_fixed_time('2026-12-16T01:00:00Z')
        ev("()=>{plan={...plan,date:addDays(today,9),from:''};persist()}")
        # A travel day, and an arrival day with its flight note.
        ev("()=>{plan={...plan,manual:null,kept:null,...flightDay('15:00','')};persist()}")
        everywhere('travelday','view=0;render()')
        ev("()=>{plan={...plan,base:'hilton',...flightDay('11:30','')};persist()}")
        everywhere('arrival','view=0;render()')
        done.append(f'{taps} taps')
        b.close()
    return width,problems,done
# 390x659, the phone browser with its bars: nothing on the start screen or in the questions is behind the buttons below.
HIDDEN='''()=>{const foot=document.querySelector('.askfoot').getBoundingClientRect(),out=[]
 for(const e of document.querySelectorAll('.askbody :is(button,select,label,summary),.welcome :is(h1,.lead,.notice,select)'))if(e.checkVisibility()&&e.getBoundingClientRect().bottom>foot.top+.5)out.push(e.innerText.slice(0,20)+' '+Math.round(e.getBoundingClientRect().bottom-foot.top))
 const filled=[...document.querySelectorAll('main button')].filter(e=>e.checkVisibility()&&!e.dataset.pick&&getComputedStyle(e).backgroundColor==='rgb(19, 91, 180)').length
 if(foot.bottom>innerHeight+1)out.push('buttons below the screen');if(scrollY)out.push('scrolled');if(filled>1)out.push('filled '+filled)
 if(document.querySelector('.welcome')&&document.documentElement.scrollHeight>innerHeight+1)out.push('start screen scrolls')
 return out}'''
def phone(lang):
    problems=[]
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv('CHROME'))
        for size in ((390,659),(1440,900)):
            for query,time in (('','10:00'),('&hotel=hakatagreen','10:00'),('','21:30')):
                p=b.new_context(viewport=dict(width=size[0],height=size[1]),timezone_id='Asia/Tokyo',service_workers='block').new_page();p.set_default_timeout(30000)
                p.on('pageerror',lambda e:problems.append('error '+str(e)))
                p.clock.set_fixed_time(f'2027-01-14T{time}:00+09:00');p.goto(url+'?lang='+lang+query);p.wait_for_selector('.welcome')
                # A blocked service worker shows a warning that a real first visit does not have.
                p.wait_for_function("cache==='failed'");p.evaluate("cache='ready';network();statusMessage('')")
                look=lambda name:problems.extend((size,lang,query,time,name,x) for x in p.evaluate(HIDDEN))
                look('start')
                if size[0]==1440 and p.evaluate("new Set([...document.querySelectorAll('.welcome :is(select,.askfoot button)')].map(e=>Math.round(e.getBoundingClientRect().width))).size")!=1:problems.append((lang,'widths differ'))
                p.click('[data-start]');look('who');p.click('[data-add-sibling]');look('two children');p.click('[data-add-sibling]')
                p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]');look('when')
                first=p.locator('[data-pick]:not(:disabled)').nth(3).get_attribute('data-pick');p.click(f'[data-pick="{first}"]');look('first day');p.evaluate("pickDate(addDays(plan.date,20))");look('too long')
                p.click('[data-next-question]');look('what');p.context.close()
        b.close()
    return lang,problems,['start and questions']
failed=0
with ThreadPoolExecutor(4) as pool:
    for width,problems,done in pool.map(run,[320,360,390,430,768,1024,1440]):
        print('FAIL' if problems else 'PASS',width,', '.join(done));failed+=len(problems)
        for x in problems[:40]:print('  ',x)
    for lang,problems,done in pool.map(phone,langs):
        print('FAIL' if problems else 'PASS',lang,', '.join(done));failed+=len(problems)
        for x in problems[:40]:print('  ',x)
server.shutdown()
assert not failed,failed
