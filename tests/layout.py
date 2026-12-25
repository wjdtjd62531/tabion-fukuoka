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
 // One group of actions: equal widths and heights, and no button left alone beside an empty cell.
 for(const g of box.querySelectorAll('.tools,.dayTools,.sosLinks,.dataTools')){
  if(!seen(g)||g.closest('.sosRow'))continue
  const all=[...g.children].filter(e=>seen(e)&&e.matches('button,a.button,a.primary')).map(e=>e.getBoundingClientRect()),full=g.getBoundingClientRect().width
  const part=all.filter(r=>r.width<full-1.5),spread=a=>a.length?Math.max(...a)-Math.min(...a):0,tops=new Set(part.map(r=>Math.round(r.top)))
  if(spread(part.map(r=>r.width))>1.5||!g.matches('.dataTools')&&spread(all.map(r=>r.height))>1.5||[...tops].some(t=>part.filter(r=>Math.round(r.top)===t).length<2))out.push('uneven group '+label(g))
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
        # Tabbing down the itinerary, nothing lands behind the tab bar.
        if width<=390:
            for l in (0,2,3,1):
                ev('l=>{lang=l;view=0;render();scrollTo(0,0);document.activeElement.blur()}',l)
                for _ in range(150):
                    p.keyboard.press('Tab')
                    hid=ev("""()=>{const e=document.activeElement;if(e===document.body)return 'end';if(e.closest('nav,header'))return ''
                     const r=e.getBoundingClientRect(),top=document.querySelector('nav').getBoundingClientRect().top
                     return r.bottom>top+1&&r.height<top/2?(e.innerText||e.getAttribute('aria-label')||e.tagName).slice(0,24)+' +'+Math.round(r.bottom-top):''}""")
                    if hid=='end' or ev("!!document.activeElement.closest('nav')"):break
                    if hid:problems.append(('focus behind the tab bar',langs[l],hid))
        everywhere('today','view=3;render()')
        if ev("document.querySelectorAll('main h1').length")!=1:problems.append('home has no single h1')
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
        everywhere('dish','dialog.close();mealDetails(evidence.restaurants[1].id)')
        everywhere('tired','dialog.close();tiredView()')
        everywhere('nothing',"dialog.close();view=1;category='all';searchTerm='zzzz';render()");ev("searchTerm=''")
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
        if ev("document.querySelectorAll('main h1').length")!=1:problems.append('late home has no single h1')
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
                first=p.locator('[data-pick]:not(:disabled)').nth(3).get_attribute('data-pick')
                # Clicking while the new step still holds taps makes Playwright retry by scrolling, which a finger does not do.
                p.wait_for_selector('body:not(.taphold)');p.click(f'[data-pick="{first}"]');look('first day');p.evaluate("pickDate(addDays(plan.date,20))");look('too long')
                p.click('[data-next-question]');look('what');p.context.close()
        b.close()
    return lang,problems,['start and questions']
# A place in the list: up to four lines, not counting why it matched. Closed, conditional and unknown are all written out.
ROWS="""()=>[...document.querySelectorAll('.list .place')].map(a=>{
 const p=byId(a.querySelector('.open').dataset.place),tops=[],walk=document.createTreeWalker(a.querySelector('.text'),NodeFilter.SHOW_TEXT)
 while(walk.nextNode()){const n=walk.currentNode;if(!n.data.trim()||n.parentElement.closest('.why'))continue;const r=document.createRange();r.selectNodeContents(n);for(const b of r.getClientRects())tops.push((b.top+b.bottom)/2)}
 const lines=tops.sort((x,y)=>x-y).filter((y,i,all)=>!i||y-all[i-1]>6).length,count=s=>a.querySelectorAll(s).length,text=a.innerText,out=[]
 const keys=facilityKeys().filter(k=>p.tags?.has?.(k)??(p.tags||[]).includes(k)),water=p.extra?.water?.s
 if(lines>4)out.push('lines '+lines)
 if(count('.badge.off:not(.marks *)')!==!!closed(p)+!!zoneOff(p))out.push('closed')
 if(count('.marks .cond')!==keys.filter(k=>level(p,k)===1).length+(water==='cond'))out.push('conditional')
 if(count('.marks .badge')!==keys.length+['yes','cond'].includes(water))out.push('facilities')
 if(p.type!=='hotel'&&!closed(p)&&!zoneOff(p)&&!text.includes(hoursLabel(p,plan.date,true)))out.push('hours')
 return out.length?[a.querySelector('strong').innerText,out]:0}).filter(Boolean)"""
def rows(lang):
    problems,n=[],0
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv('CHROME'))
        for query in ('','&hotel=hakatagreen'):
            p=entered(b,lang,query);p.evaluate('view=1;render();scrollTo(0,0)')
            low=p.evaluate("[document.querySelector('.list strong').getBoundingClientRect().bottom,document.querySelector('nav').getBoundingClientRect().top]")
            if low[0]>low[1]:problems.append((lang,query,'first result is behind the tab bar',low))
            for day in ('2026-12-25','2026-12-28','2027-01-01'):
                for f in ('all','n','r'):
                    p.evaluate('([d,f])=>{plan.date=d;filter=f;pageNo=0;render()}',[day,f])
                    while 1:
                        n+=p.locator('.list .place').count();problems+=[(lang,day,f,x) for x in p.evaluate(ROWS)]
                        more=p.locator('[data-page="1"]')
                        if not more.count() or more.is_disabled():break
                        more.click()
            p.context.close()
        b.close()
    return lang,problems,[f'{n} rows']
def entered(b,lang,query=''):
    p=b.new_context(viewport=dict(width=390,height=659),timezone_id='Asia/Tokyo',service_workers='block').new_page();p.set_default_timeout(30000)
    p.clock.set_fixed_time('2026-12-25T10:00:00+09:00');p.goto(url+'?lang='+lang+query);p.wait_for_selector('.welcome')
    p.wait_for_function("cache==='failed'");p.evaluate("cache='ready';network();statusMessage('')")
    p.click('[data-start]');p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]')
    p.click('[data-next-question]');p.click('[data-next-question]');p.wait_for_selector('.tripcard');p.evaluate("statusMessage('')")
    return p
# Japanese words that a line break cuts in two. Photo credits are names and licences, so they are left out.
# Safari has no auto-phrase, so there only headings, buttons, questions and short guidance are held to it.
CUT="""strict=>{
 const words=new Intl.Segmenter('ja',{granularity:'word'}),runs=new Map(),out=[],walk=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT)
 while(walk.nextNode()){
  const n=walk.currentNode;let e=n.parentElement
  if(!n.data.trim()||e.closest('option,select,svg,.credit,figcaption,textarea')||!e.checkVisibility())continue
  if(strict&&!e.closest('h1,h2,h3,button,a,legend,label,summary,.lead,.aside,.warn,.notice,.tip,small'))continue
  while(getComputedStyle(e).display==='inline'||e.tagName==='BDI')e=e.parentElement
  runs.set(e,[...runs.get(e)||[],n])
 }
 for(const nodes of runs.values()){
  const at=nodes.flatMap(n=>[...Array(n.length)].map((_,i)=>[n,i])),text=nodes.map(n=>n.data).join('')
  for(const s of words.segment(text)){
   if(!s.isWordLike||s.segment.length<2)continue
   const tops=at.slice(s.index,s.index+s.segment.length).map(([n,i])=>{const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+1);return r.getBoundingClientRect()}).filter(b=>b.width).map(b=>b.top)
   if(Math.max(...tops)-Math.min(...tops)>8)out.push(s.segment+' < '+text.trim().slice(0,40))
  }
 }
 return out}"""
def japanese(engine):
    problems=[]
    with sync_playwright() as pw:
        b=getattr(pw,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
        for query in ('','&hotel=hakatagreen'):
            p=entered(b,'ja',query);look=lambda name:problems.extend((engine,query,name,x) for x in p.evaluate(CUT,engine!='chromium'));look('home')
            for v,name in ((0,'trip'),(1,'find')):p.evaluate(f'view={v};render()');p.wait_for_timeout(50);look(name)
            # Start and questions, again from an empty phone.
            p.evaluate('localStorage.clear()');p.goto(url+'?lang=ja'+query+'&again');p.wait_for_selector('.welcome');look('start');p.click('[data-start]')
            for name in ('who','when','what'):
                look(name)
                if name=='who':p.click('.ask label:has(>[name=age][value="1"])')
                if name!='what':p.click('[data-next-question]')
            if p.evaluate("(s=>s.fontSize+' '+parseFloat(s.lineHeight).toFixed(1))(getComputedStyle(document.documentElement))")!='16px 27.2':problems.append((engine,'body text is not 16px / 1.7'))
            p.context.close()
        b.close()
    return engine,problems,['Japanese line breaks']
failed=0
with ThreadPoolExecutor(4) as pool:
    for width,problems,done in pool.map(run,[320,360,390,430,768,1024,1440]):
        print('FAIL' if problems else 'PASS',width,', '.join(done));failed+=len(problems)
        for x in problems[:40]:print('  ',x)
    for lang,problems,done in [*pool.map(phone,langs),*pool.map(rows,langs),*pool.map(japanese,['chromium','webkit'])]:
        print('FAIL' if problems else 'PASS',lang,', '.join(done));failed+=len(problems)
        for x in problems[:40]:print('  ',x)
server.shutdown()
assert not failed,failed
