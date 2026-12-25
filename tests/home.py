"""First visit, home, phone back button, tour and install. Run from repo root: python tests/home.py"""
import os,re,threading
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from pick import pick_dates

class Pages(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Pages)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/index.html'
with sync_playwright() as pw:
    engine=os.getenv('ENGINE','chromium')
    b=getattr(pw,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
    errors=[]
    def visit(width=375,query='?lang=ko',height=760,now='2026-12-24T01:00:00Z',**more):
        p=b.new_context(viewport=dict(width=width,height=height),has_touch=True,**more).new_page()
        p.set_default_timeout(8000);p.clock.set_fixed_time(now)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.goto(url+query);p.wait_for_selector('.welcome')
        return p
    def back(p):
        p.wait_for_timeout(150);p.evaluate('history.back()');p.wait_for_timeout(300)
    def reload(p):
        # Closing a layer rewinds history. Reloading in the middle of that aborts the reload.
        p.wait_for_function('!settling&&depth()===layers()')
        p.reload()
    def answer(p,day=None):
        p.click('[data-start]');p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]')
        if day:pick_dates(p,day)
        for _ in range(2):p.click('[data-next-question]')
        p.wait_for_selector('.tripcard')

    # Welcome, three questions and home are one flow, and back walks it one step at a time.
    p=visit();ev=p.evaluate
    assert ev("localStorage.getItem('tabion.v1')") is None and not p.locator('nav button').count()
    assert not p.locator('main input').count();p.click('[data-start]')
    p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]')
    assert '2 / 3' in p.inner_text('.ask')
    back(p);assert '1 / 3' in p.inner_text('.ask') and p.locator('.ask [name=age]:checked').input_value()=='1'
    back(p);assert p.locator('.welcome [data-start]').count()
    answer(p)
    # The nickname is asked in the trip settings only.
    p.click('.cond1 [data-settings]');p.fill('[name=nick]','지우네');p.locator('[name=nick]').press('Tab');p.click('dialog [data-close]');p.click('nav [data-tab="3"]')
    assert '지우네' in p.inner_text('main') and ev("readLocal('guest.name')")=='지우네'
    assert ev("JSON.stringify(makeBackup()).includes('지우네')") is False

    # Times and dates come from lists and ranges that end. A stored time off the list is kept.
    assert not ev("['settingsView()'].some(f=>{eval(f);const n=dialog.querySelectorAll('[type=time]').length;dialog.close();return n})")
    ev("plan.start='09:17';plan.from='';settingsView()")
    times=ev("[...dialog.querySelector('[name=start]').options].map(o=>o.value)")
    assert p.input_value('[name=start]')=='09:17' and times==sorted(set(times)) and times[0]=='06:00' and times[-1]=='20:00',times
    p.click('dialog [data-close]');ev("plan.start=defaults.start;ask.land='00:30'")
    land=ev("(()=>{const s=document.createElement('select');s.innerHTML=timeOptions('00:30',360,1790,10,noneLabel);return [s.value,s.options[1].value,s.options[s.options.length-1].value,s.options.length]})()")
    assert land==['00:30','06:00','05:50',145],land
    ev("ask.land=''")
    # Back closes the top sheet, then returns to the sheet under it, then home.
    p.click('nav [data-tab="1"]');p.wait_for_timeout(100)
    ev("show(db.marine)");p.wait_for_timeout(100);ev('desk(11)')
    assert p.locator('[data-sheetback]').count()==1
    back(p);assert p.locator('dialog[open]').count()==1 and '마린월드' in p.inner_text('#dialogTitle')
    back(p);assert not p.locator('dialog[open]').count() and ev('view')==1
    back(p);assert ev('view')==3
    p.wait_for_timeout(700);assert ev('history.state.depth')==0
    # The newest address survives going back: language stays, a closed shared trip does not return.
    p.click('nav [data-tab="1"]');p.click('[data-menu]');p.click('[data-app-settings]');p.select_option('#lang','2');p.click('dialog [data-close]')
    back(p)
    assert 'lang=en' in p.url,p.url
    reload(p);p.wait_for_selector('.tripcard');assert ev('lang')==2
    link=ev("'#p='+encodeURIComponent(JSON.stringify({...snapshot(plan),stops:['ohori']}))")
    before=ev("localStorage.getItem('tabion.v1')")
    ev('h=>{location.hash=h}',link);p.wait_for_selector('[data-sharedkeep]')
    p.click('[data-sharedkeep]');p.wait_for_timeout(300)
    assert '#' not in p.url and ev("localStorage.getItem('tabion.v1')")==before

    # The tour card is on home only, stays closed after that and can be opened again from the menu.
    # The other screens are explained from the menu.
    ev('lang=1;render()')
    def tour():
        for _ in range(8):
            if not p.locator('#tour[open]').count():break
            box=p.locator('#tour').bounding_box();assert box['y']>=0 and box['y']+box['height']<=761,box
            assert 'undefined' not in p.inner_text('#tour')
            p.locator('#tour button').last.click()
        assert not p.locator('#tour[open]').count()
    for tab in (0,1,2):
        p.click(f'nav [data-tab="{tab}"]');assert not p.locator('main [data-guide]').count(),tab
        p.click('[data-menu]');p.click('#menu [data-guide]');assert p.locator('#tour[open]').count()==1,tab
        if tab==0:assert '여행 조건' in ev("JSON.stringify(tourSteps().map(s=>tr(s[1])))")
        tour()
    p.click('nav [data-tab="3"]');p.click('main [data-guide]');tour();assert not p.locator('main [data-guide]').count()
    reload(p);p.wait_for_selector('.tripcard');assert not p.locator('main [data-guide]').count()
    p.click('[data-menu]');p.click('#menu [data-guide]');assert p.locator('#tour[open]').count()==1
    p.keyboard.press('Escape')

    # A theme is only a preview until the family applies it. Undo brings the day back.
    p.click('nav [data-tab="3"]');stops=ev('recommend().key')
    ev("previewTheme('sea')");assert ev('recommend().key')==stops
    p.click('dialog [data-close]');assert ev('recommend().key')==stops

    # Install is offered only when the browser says it can, and never again once closed.
    assert not p.locator('[data-install]:visible').count()
    ev("()=>{const e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=()=>{window.asked=1;return Promise.resolve()};e.userChoice=Promise.resolve({outcome:'dismissed'});dispatchEvent(e);render()}")
    assert p.locator('main [data-install]').count()==1
    p.click('main [data-install]');assert ev('window.asked')==1

    # Without children: no age is asked, child wording and tools stay out, and the choice can be changed later for the whole trip.
    q=visit(320);qe=q.evaluate
    q.click('[data-start]');assert q.locator('[data-next-question]').is_disabled()
    q.click('.ask label:has(>[name=kids][value="0"])')
    assert not q.locator('.ask [name=age],.ask [name=buggy]').count() and qe('document.activeElement.name')=='kids'
    q.click('[data-next-question]');pick_dates(q,qe('plan.date'),qe('addDays(plan.date,1)'))
    q.select_option('#askBase','miyako');q.click('[data-next-question]')
    assert not q.locator('.ask [name=nursing]').count()
    q.click('.ask label:has(>[name=pause])');q.select_option('#askNapMin','90');q.click('[data-next-question]');q.wait_for_selector('.tripcard')
    assert qe('Object.values(days).map(d=>[d.kids,d.napMin,d.pause])')==[[False,90,True]]*2
    child=re.compile('아이(?! 없이|와 함께|쿠루)|수유|기저귀|유모차|낮잠|분유|가족')
    def clean(where,sel):
        # Place names in the lists are facts and stay as they are.
        text=qe("s=>{const c=document.querySelector(s).cloneNode(true);c.querySelectorAll('select').forEach(x=>x.remove());return c.textContent}",sel)
        hit=child.search(text);assert not hit,(where,hit and text[max(0,hit.start()-20):hit.end()+20])
        assert qe('document.documentElement.scrollWidth<=innerWidth'),where
    clean('home','main');q.click('nav [data-tab="0"]');clean('trip','main');assert '쉬는 시간' in q.inner_text('.cond1')
    for name,open_ in [('settings','settingsView()'),('need it now',"(sos={need:'',message:''},sosView())"),('cards','desk()'),('share','shareInfo()')]:
        qe(open_+';0');clean(name,'dialog');q.click('dialog [data-close]')
    clean('summary text','main');assert not child.search(qe('daySummary()'))
    q.click('nav [data-tab="2"]');q.click('[data-pl-tab="pack"]');clean('packing','main');assert qe('planner.checks.length')>q.locator('main [data-pl-check]').count()
    link=qe('shareUrl()')
    q.click('nav [data-tab="0"]');q.click('.cond1 [data-settings]')
    q.click('dialog label:has(>[name=kids][value="1"])')
    assert q.locator('dialog [name=age]:checked').input_value()=='2' and qe('Object.values(days).every(d=>d.kids&&d.age===2)') and qe('document.activeElement.name')=='kids'
    q.click('dialog label:has(>[name=kids][value="0"])')
    assert qe('Object.values(days).every(d=>d.kids===false&&d.sibling===-1&&!d.buggy)') and not q.locator('dialog [name=age]').count()
    reload(q);q.wait_for_selector('nav button');assert qe('plan.kids')is False
    assert qe("restore(JSON.parse(makeBackup().data['tabion.v1']).plan).kids") is False
    assert qe("restore(JSON.parse(parseBackup(JSON.stringify(makeBackup()))['tabion.v1']).plan).kids") is False
    q.goto(link.replace('?lang=ko','?lang=en'));q.wait_for_selector('[data-sharedapply]');assert 'Adults only' in q.inner_text('dialog')
    q.context.close()

    # Four languages on a small phone, and no motion for those who ask for none.
    for lang,code in enumerate(['ja','ko','en','zh']):
        q=visit(320,'?lang='+code,reduced_motion='reduce')
        assert q.input_value('#startLang')==str(lang)
        answer(q)
        for tab in (3,0,1,2):
            q.click(f'nav [data-tab="{tab}"]');text=q.inner_text('body')
            assert 'undefined' not in text and '|' not in text,(code,tab)
            assert q.evaluate('document.documentElement.scrollWidth<=innerWidth'),(code,tab)
        assert q.evaluate("getComputedStyle(document.querySelector('main')).animationDuration") in ('0s','0.01ms','1e-05s')
        q.context.close()
    # The first screen as it opens (tour card left open): the answer and its buttons sit above the tab bar.
    def first(lang='ko',age=1,query='',zone=False,sea=False,offline=False):
        p=visit(390,'?lang='+lang+query,height=659,now='2026-12-25T01:00:00Z',service_workers='block')
        p.click('[data-start]')
        p.click('.ask label:has(>[name=kids][value="0"])' if age is None else f'.ask label:has(>[name=age][value="{age}"])')
        p.click('[data-next-question]')
        if sea:pick_dates(p,'2026-12-25','2026-12-27')
        if zone:p.select_option('#askBase',p.evaluate('[...zoneStays.keys()][0]'))
        p.click('[data-next-question]');p.click('[data-next-question]');p.wait_for_selector('.tripcard')
        # A blocked service worker shows its own warning; a real first visit does not.
        p.wait_for_function("cache==='failed'");p.evaluate("cache='ready';network();statusMessage('')")
        if sea:p.evaluate("revise({interest:'sea'});render()")
        if offline:p.context.set_offline(True);p.evaluate('network()');assert p.locator('#net').is_visible()
        return p
    def above(p,selector,case,count=1):
        low=p.evaluate("([s,n])=>{const nav=document.querySelector('nav').getBoundingClientRect().top,e=[...document.querySelectorAll(s)].filter(e=>e.checkVisibility()).slice(0,n);return e.length<n?'missing':e.map(x=>x.getBoundingClientRect()).filter(r=>r.bottom>nav||r.top<0).map(r=>[r.top,r.bottom,nav])}",[selector,count])
        assert low==[],(case,selector,low)
    states=[dict(),dict(age=0),dict(age=None),dict(query='&hotel=hakatagreen'),dict(zone=True),dict(sea=True),dict(offline=True),dict(lang='ja',query='&hotel=hakatagreen'),dict(lang='ja'),dict(lang='en'),dict(lang='zh')]
    for state in states:
        p=first(**state);p.evaluate('scrollTo(0,0)')
        for s in ('.days [aria-pressed=true]','.next .text strong','.next .clock','.next a.primary','.now [data-sos]'):above(p,s,state)
        if set(state)<={'lang'} or state.get('lang')=='ja':above(p,'.now button',state,4)
        p.click('nav [data-tab="0"]');p.evaluate('scrollTo(0,0)')
        above(p,'.stop .clock',state);above(p,'.stop strong',state)
        p.context.close()

    # On a computer: the trip card on the left, the rest on the right, both on the first screen, in the same order as on a phone.
    p=visit(1440,'?lang=ko&hotel=hakatagreen',height=900,now='2026-12-25T01:00:00Z');answer(p);p.evaluate('scrollTo(0,0)')
    box="s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]}"
    p.wait_for_timeout(500);strip,left,right,card,tip=[p.evaluate(box,s) for s in ('.days','.homeCol','.homeCol+.homeCol','.tripcard','.homeCol .tip')]
    assert left[2]<right[0] and left[1]==right[1]==card[1]>strip[3] and abs((left[2]-left[0])-(right[2]-right[0]))<=1 and right[2]-left[0]<=1200,(strip,left,right)
    assert tip[3]<=900 and p.evaluate(box,'.portal')[3]<=900 and p.evaluate(box,'.now button:last-child')[3]<=900
    p.click('nav [data-tab="0"]');p.evaluate('scrollTo(0,0)');assert p.evaluate(box,'.stop strong')[3]<=900
    p.context.close()

    # App settings: one tap from the menu, before and after the questions. A colour applies at once, stays after reload and reaches the map line.
    p=visit(390,'?lang=ko&hotel=hakatagreen',now='2026-12-25T01:00:00Z');ev=p.evaluate
    p.click('[data-menu]');p.click('[data-app-settings]');assert p.locator('dialog #lang').is_visible() and not p.locator('dialog [data-settings]').count()
    before=ev("localStorage.getItem('tabion.v1')")
    p.click('dialog label:has(>[name=color][value=violet])')
    paint="getComputedStyle(document.querySelector('.welcome .primary')).backgroundColor"
    assert ev(paint)=='rgb(106, 53, 176)' and p.locator('dialog[open] [value=violet]:checked').count() and ev("localStorage.getItem('tabion.v1')")==before
    # Each swatch shows its own colour whichever one is on.
    assert len(set(ev("[...document.querySelectorAll('.swatch')].map(e=>getComputedStyle(e).backgroundColor)")))==8
    reload(p);p.wait_for_selector('.welcome');assert ev(paint)=='rgb(106, 53, 176)';answer(p)
    assert 'color' not in ev('shareUrl()') and 'violet' not in ev('shareUrl()')
    ev("writeLocal('color','nope')");reload(p);p.wait_for_selector('.tripcard');assert ev('color')=='blue'
    p.set_viewport_size(dict(width=1440,height=900));ev("view=0;render()");p.wait_for_selector('#map path.route')
    # A map already on the screen follows without being drawn again.
    line="getComputedStyle(document.querySelector('#map path.route')).stroke"
    ev("setLook('color','green')");assert ev(line)=='rgb(27, 110, 60)'
    ev("setLook('mode','dark')");assert ev(line)=='rgb(111, 208, 143)'
    p.context.close()

    # Light or dark: follows the device until the family chooses, also while the app is open, and is dark before the scripts run.
    p=visit(390,'?lang=ko&hotel=hakatagreen',now='2026-12-25T01:00:00Z',color_scheme='dark');ev=p.evaluate
    now="[document.documentElement.dataset.mode,getComputedStyle(document.body.parentElement).backgroundColor,document.querySelector('meta[name=theme-color]').content]"
    dark,light=['dark','rgb(16, 22, 31)','#1A222E'],['light','rgb(246, 248, 252)','#FFFFFF']
    assert ev(now)==dark;p.emulate_media(color_scheme='light');p.wait_for_function("document.documentElement.dataset.mode==='light'");assert ev(now)==light;p.emulate_media(color_scheme='dark')
    p.click('[data-menu]');p.click('[data-app-settings]');assert p.locator('dialog [value=auto]:checked').count()
    p.click('dialog label:has(>[name=mode][value=light])');assert ev(now)==light;reload(p);p.wait_for_selector('.welcome');assert ev(now)==light
    ev("setLook('mode','dark')");p.emulate_media(color_scheme='light');p.route('**/*.js',lambda r:r.abort());reload(p);assert ev("getComputedStyle(document.documentElement).backgroundColor")==dark[1]
    p.unroute('**/*.js');p.reload();p.wait_for_selector('.welcome');answer(p)
    # Every text on the main screens reads at 4.5:1 (3:1 when large), with every colour, light and dark.
    faint='''()=>{const rgb=s=>s.match(/[\\d.]+/g).map(Number),lum=c=>c.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0),out=new Set()
     const walk=document.createTreeWalker(dialog.open?dialog:document.body,NodeFilter.SHOW_TEXT)
     while(walk.nextNode()){const e=walk.currentNode.parentElement;if(!walk.currentNode.data.trim()||e.closest('script,style,option,noscript,.leaflet-control-attribution')||!e.checkVisibility({visibilityProperty:true,opacityProperty:true}))continue
      let b=e;while(b.parentElement&&rgb(getComputedStyle(b).backgroundColor)[3]===0)b=b.parentElement
      const s=getComputedStyle(e),[x,y]=[lum(rgb(s.color)),lum(rgb(getComputedStyle(b).backgroundColor))].sort((m,n)=>n-m),c=(x+.05)/(y+.05),big=parseFloat(s.fontSize)>=24
      if(c<(big?3:4.5))out.add(c.toFixed(2)+' '+e.className+' '+walk.currentNode.data.trim().slice(0,20))}
     return [...out]}'''
    for screen in ('view=3;render()','view=0;render()','view=1;render()','view=2;render()','settingsView()','appSettings()',"sos={need:'n',message:''};sosView()",'show(db.hakata)'):
        ev(screen+';0')
        for m in ('light','dark'):
            for c in ev('Object.keys(colors)'):
                bad=ev("([m,c])=>{mode=m;color=c;paint();return 0}",[m,c]) or ev(faint);assert not bad,(screen,m,c,bad)
    p.context.close()

    # The day strip: a trip starts at its first planned day, shows at least seven days and each day's visits.
    p=first();ev=p.evaluate
    cells="()=>[...document.querySelectorAll('.daystrip button')].map(b=>[b.dataset.day||'+'+b.dataset.addDate,b.getAttribute('aria-pressed')==='true',b.lastChild.textContent,b.getBoundingClientRect().width>=44&&b.getBoundingClientRect().height>=44,b.getAttribute('aria-label')])"
    # planned days, the day being viewed, the first day of its trip: one day, 3 days, 14 days, every other day, two trips
    for offsets,shown,start in (((0,),0,0),((0,1,2),2,0),(tuple(range(14)),9,0),((0,2,4,6),4,0),((0,9),9,9)):
        ev("([list,at])=>{const base=plan;days={};for(const i of list){const d=addDays(today,i);days[d]=snapshot({...base,date:d,kept:null})}plan=restore(days[addDays(today,at)]);view=3;render()}",[list(offsets),shown])
        got=ev(cells)
        assert got[0][0]==ev('i=>addDays(today,i)',start),(offsets,got[0])
        assert len(got)==max(7,max(offsets)-start+2),(offsets,len(got))
        assert [c[0].lstrip('+') for c in got if c[1]]==[ev('i=>addDays(today,i)',shown)],offsets
        for c in got:
            day=c[0].lstrip('+');n=ev("d=>days[d]?withPlan(restore(days[d]),()=>recommend().stops.length):null",day)
            assert c[3] and (c[0]==day and c[2]==f'{n}곳' and f'{n}곳' in c[4] if n is not None else c[0]!=day and c[2]=='+' and '날짜 추가' in c[4]),(offsets,c)
        assert ev("(()=>{const s=document.querySelector('.daystrip').getBoundingClientRect(),b=document.querySelector('.daystrip [aria-pressed=true]').getBoundingClientRect();return b.left>=s.left-1&&b.right<=s.right+1})()"),offsets
    # A free day only opens the add-date sheet with that date: closing it leaves the saved days as they were.
    before=ev("localStorage.getItem('tabion.v1')");keys=ev('Object.keys(days)');free=p.locator('.daystrip [data-add-date]:not(:disabled)').first
    want=free.get_attribute('data-add-date');free.click();assert p.input_value('#tripDate')==want
    p.click('dialog [data-close]');assert ev('Object.keys(days)')==keys and ev("localStorage.getItem('tabion.v1')")==before
    # Keyboard: Tab moves along the strip, keeps the focused day in sight and Enter opens it.
    ev("()=>{const base=plan;days={};for(let i=0;i<14;i++){const d=addDays(today,i);days[d]=snapshot({...base,date:d,kept:null})}plan=restore(days[today]);render()}")
    p.locator('.daystrip button').first.focus()
    for _ in range(10):p.keyboard.press('Tab')
    assert ev("(()=>{const s=document.querySelector('.daystrip').getBoundingClientRect(),b=document.activeElement.getBoundingClientRect();return document.activeElement.dataset.day===addDays(today,10)&&b.left>=s.left-1&&b.right<=s.right+1})()")
    p.keyboard.press('Enter');assert ev('[view,plan.date===addDays(today,10)]')==[0,True]
    p.context.close()

    # Before the trip, first opened at 21:30 and after the day is over: one filled button, and it works.
    filled="()=>[...document.querySelectorAll('main :is(a,button)')].filter(e=>e.checkVisibility()&&!e.hasAttribute('aria-pressed')&&getComputedStyle(e).backgroundColor==='rgb(19, 91, 180)').map(e=>e.innerText.trim())"
    def one(p,label,check):
        assert p.evaluate(filled)==[label],(label,p.evaluate(filled))
        p.locator('.tripcard .primary').click();assert p.evaluate(check),label
        p.context.close()
    p=first();p.evaluate("()=>{const d=addDays(today,5);days={[d]:snapshot({...plan,date:d,kept:null})};plan=restore(days[d]);view=3;render()}")
    assert '여행까지 5일' in p.inner_text('.greeting');one(p,'일정 보기','view===0')
    p=visit(390,now='2026-12-25T12:30:00Z');answer(p,'2026-12-25');assert not p.evaluate('recommend().stops.length');one(p,'내일 일정 만들기','plan.date===addDays(today,1)&&view===0')
    p=first();p.clock.set_fixed_time('2026-12-25T11:00:00Z');p.evaluate('render()');assert '오늘 일정 시간이 지났어요' in p.inner_text('.next');one(p,'내일 일정 만들기','plan.date===addDays(today,1)')
    p=first();p.evaluate("recommend().stops.forEach(x=>markVisit(x.id,true));statusMessage('');render()");assert '모든 방문지를 마쳤어요' in p.inner_text('.next');one(p,'내일 일정 만들기','plan.date===addDays(today,1)')
    # Reloading in the middle of the questions keeps the step, dates and age in sessionStorage (1, 3 and 14 days, plus back).
    for first_day,last_day,count in (('2027-01-20','2027-01-20',1),('2027-01-20','2027-01-22',3),('2027-01-20','2027-02-02',14)):
        q=visit(390,'?lang=ko',now='2027-01-14T01:00:00Z');qe=q.evaluate
        q.click('[data-start]');q.click('.ask label:has(>[name=age][value="1"])');q.click('.ask label:has(>[name=buggy])');q.click('[data-next-question]')
        pick_dates(q,first_day,last_day)
        assert '2 / 3' in q.inner_text('.ask') and qe('[plan.date,ask.end]')==[first_day,last_day]
        reload(q);q.wait_for_selector('.ask')
        assert '2 / 3' in q.inner_text('.ask') and qe('[plan.date,ask.end,ask.age,plan.age,plan.buggy]')==[first_day,last_day,1,1,True]
        assert qe("localStorage.getItem('tabion.v1')") is None and qe("!!sessionStorage.getItem('tabion.ask')")
        # Back via browser history walks back to question 1 with age preserved, then forward keeps dates.
        back(q);assert '1 / 3' in q.inner_text('.ask') and q.locator('.ask [name=age]:checked').input_value()=='1' and q.locator('.ask [name=buggy]').is_checked()
        q.click('[data-next-question]');assert '2 / 3' in q.inner_text('.ask') and qe('[plan.date,ask.end]')==[first_day,last_day]
        # Back via button to question 1 and welcome, then re-enter and finish.
        if count==3:
            q.click('[data-back-question]');assert '1 / 3' in q.inner_text('.ask') and q.locator('.ask [name=age]:checked').input_value()=='1'
            q.click('[data-back-question]');assert q.locator('.welcome [data-start]').count()
            q.click('[data-start]');q.click('[data-next-question]');assert qe('[plan.date,ask.end]')==[first_day,last_day]
        q.click('[data-next-question]');q.click('[data-next-question]');q.wait_for_selector('.tripcard')
        got=qe('Object.keys(days).sort()')
        assert len(got)==count and got[0]==first_day and got[-1]==last_day and qe("sessionStorage.getItem('tabion.ask')") is None,got
        q.context.close()

    assert not errors,errors
    b.close()
server.shutdown()
print('home: ok')
