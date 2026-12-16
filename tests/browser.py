"""Run from repo root. pip install playwright && playwright install chromium"""
import os, threading, json
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

class Pages(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def translate_path(self,path):
        return super().translate_path(path.removeprefix('/tabion-fukuoka'))

server=ThreadingHTTPServer(('127.0.0.1',0),Pages)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/tabion-fukuoka/'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    errors=[]
    def enter(p):
        if p.locator('[data-enter]').is_visible():p.click('[data-enter]')
        if not p.locator('dialog[open]').count():p.click('nav [data-tab="0"]')

    def page(width,pc=False,first_visit=False):
        p=b.new_page(viewport=dict(width=width,height=845))
        p.set_default_timeout(8500)
        # Real calendar coverage is in recommendation.mjs. Keep the UI fixtures reproducible.
        p.clock.set_fixed_time('2026-12-16T01:00:00Z')
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
        p.goto(url+('pc.html' if pc else '')+'?lang=ko')
        assert p.evaluate('recommend().stops.length')>0,errors
        if not first_visit:enter(p)
        return p

    p=page(375,first_visit=True)
    ev=p.evaluate
    def click(selector):
        try:p.locator(selector).first.click()
        except Exception as ex:
            print(selector, errors,p.locator('body').inner_text()[-220:],str(ex)[-260:]);raise SystemExit(1)
    def guide():
        p.wait_for_selector('dialog[open] .coach')
        count=0
        while p.locator('dialog[open] .coach').count():
            if ev('tourKey')=='saved' and count==1:assert p.locator('.spotlight .venueImage').count()
            click('.coach .primary')
            count+=1
            assert count<7
        assert count>0
    click('[data-enter]');click('[data-guide]');guide()
    click('[data-portal=hotel]');click('.venueCard [data-keep]');click('.venueCard [data-place]');click('[data-base]');click('[data-guide]');guide()
    assert ev('plan.base')=='okura'
    click('[data-add-date]');date=p.input_value('#tripDate');click('[data-open-date]')
    assert ev('plan.date')==date
    click('[data-mode=today]');click('[data-guide]');guide();click('[data-location]');click('.where [data-located]')
    assert ev('dayProgress().here')
    click('nav [data-tab="1"]');click('[data-guide]');guide()
    click('nav [data-tab="2"]');click('[data-guide]');guide()
    click('.venueCard [data-place]');click('dialog [data-keep]');click('[data-close]')
    assert not ev('bookmarks.size')
    click('nav [data-tab="3"]');click('[data-portal=food]');click('.venueCard [data-dish]');click('[data-meal]')
    assert ev('plan.mealId')=='hakata-soupstocktokyo'
    p.reload()
    assert p.locator('.continueDay').is_visible() and ev('plan.date')==date and ev('plan.mealId')=='hakata-soupstocktokyo'
    p.close()
    assert not errors
    p=page(360,first_visit=True)
    ev=p.evaluate
    p.select_option('#lang','3')
    click('[data-enter]')
    assert ev('lang===3') and '福冈' in p.title()
    click('[data-theme=art]');click('[data-preview]')
    assert p.locator('.themePreview').is_visible()
    click('[data-use-theme]')
    assert ev("plan.interest==='art'&&recommend().stops.some(likes)")
    click('[data-days]');click('[data-copyday]')
    original=ev('plan.date')
    p.fill('#copyDate',original);click('[data-duplicate]')
    assert p.locator('#copyDate:invalid').count()
    for i in range(1,8):
        p.fill('#copyDate',ev(f'addDays(plan.date,{i})'))
        click('[data-duplicate]')
        if not p.locator('#copyDate').is_visible():break
    assert ev('plan.date')!=original
    click('.sequence [data-place]');click('[data-tips]')
    p.fill('#memo','10:00 <b>集合</b>');click('[data-note]');click('[data-close]')
    click('[data-mode=today]');click('.todayList [data-done]')
    p.reload()
    assert ev('lang===3&&dayProgress().done.length===1')
    click('nav [data-tab="2"]')
    assert '<b>集合</b>' in p.inner_text('.tripNote')
    click('.tripNote');click('dialog [data-place]');click('[data-desk="11"]')
    assert '何歳' in p.inner_text('.deskcard p')
    click('[data-desk-return]');click('[data-close]')
    click('nav [data-tab="3"]');click('[data-portal=food]')
    click('[data-dish]');click('[data-desk="8"]')
    assert '離乳食' in p.inner_text('.deskcard p')
    click('[data-desk-return]')
    assert p.locator('dialog [data-meal]').is_visible()
    p.close()
    assert not errors,errors
    print("Chinese, theme preview, reuse by date, notes, staff cards and return navigation OK")
    p=page(375)
    ev=p.evaluate
    click=lambda s:p.locator(s).first.click()
    assert ev("Object.keys(db).length")>80
    print("first",ev("recommend().key"))
    print("matrix",ev("""()=>{
      let n=0
      for(let age=0;age<4;age++)for(const rain of [false,true])for(let area=0;area<=5;area++)
      for(const mustN of [true,false])for(const base of ['','nikko','okura'])
      for(const date of ['2026-12-14','2026-12-15','2026-12-19'])
      withPlan({...defaults,date,age,rain,area,mustN,base,buggy:true},()=>{
       const s=recommend().stops,d=schedule(s)
       if(!area&&!s.length||s.length>[2,3,4,4][age]||constraints(d).length||rain&&s.some(p=>!indoor.has(p.id))||mustN&&s.some(p=>level(p,'n')!==2))throw Error(JSON.stringify(plan))
       n++
      })
      return n
    }"""))
    assert ev("withPlan({...plan,focus:'art',date:'2026-12-16',start:'17:00'},()=>!recommend().stops.includes(db.art))")
    assert ev("closed(db.higashiplay,'2026-12-18')&&!closed(db.higashiplay,'2026-12-16')")
    assert ev("withPlan({...defaults,age:3},()=>ageBlocked(db.seinanplay))")
    assert ev("level(db.canal,'s')===0")
    click('details.box summary')
    click('.more summary')
    p.select_option('[name=sibling]','0')
    p.check('[name=buggy]')
    click('details.more:has(>label [name=mustN]) > summary');p.check('[name=mustN]')
    p.select_option('[name=base]','okura')
    assert ev("youngest()===0&&recommend().stops.length<=2&&!!schedule(recommend().stops).home")
    click('.stay summary')
    assert '18개월' in p.inner_text('.stay')
    click('[data-weather="1"]')
    assert ev('plan.rain')
    click('[data-edit]')
    p.select_option('[data-add]','airport')
    click('[data-apply]')
    if p.locator('[data-apply]').is_visible():click('[data-apply]')
    assert ev('plan.manual.includes("airport")')
    p.reload();enter(p)
    assert ev('plan.manual.includes("airport")&&plan.buggy')
    ev("Object.defineProperty(navigator,'clipboard',{value:undefined})")
    click('[data-share]')
    click('[data-sharego]')
    link=p.locator('.shareUrl').input_value()
    q=b.new_page()
    q.goto(link);enter(q)
    q.click('[data-sharedapply]')
    assert q.evaluate('plan.manual')==ev('plan.manual')
    q.close()
    click("[data-close]")
    click('[data-mode=today]')
    end=ev('schedule(recommend().stops).end')
    click('[data-delay]')
    assert ev('schedule(recommend().stops).end')==end+15
    click('[data-done]')
    assert ev('dayProgress().done.length')==1
    click('[data-sos]')
    for k in ['n','d','r','rain','home']:
        click('[data-need='+k+']')
    assert p.locator('dialog a[href*="google"]').count()
    click('[data-close]')
    click('[data-tab="1"]')
    p.fill('#findPlace','zzzz')
    assert not p.locator('article').count()
    p.fill('#findPlace','福岡空港 国内線')
    assert p.locator('article').count()==1
    click('article .open')
    assert '국내선' in p.inner_text('dialog')
    click('[data-close]')
    for i,l in enumerate(['ja','ko','en','zh']):
        p.select_option('#lang',str(i))
        assert ev('document.documentElement.lang')==l
        for t in [0,1,2]:
            click('nav [data-tab="'+str(t)+'"]')
            assert ev('document.documentElement.scrollWidth<=innerWidth'),(l,t)
    p.wait_for_function("cache==='ready'")
    p.context.set_offline(True)
    p.reload();enter(p)
    assert ev('plan.manual.includes("airport")&&!navigator.onLine')
    click('[data-mode=plan]')
    click('[data-auto]')
    assert ev('recommend().stops.length')
    assert ev("Array.from(document.querySelectorAll('a[target=_blank]')).some(a=>!a.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true})))")
    p.context.set_offline(False)
    print('mobile, edit, share, today, map, languages, offline OK')
    p=page(1366,True)
    ev=p.evaluate
    old=json.load(open(os.environ['OLD'])) if os.getenv('OLD') else dict(plan=dict(age=2,start='09:30',needs=['n','s','r']))
    old['plan']['date']=ev('today')
    old['plan']['manual']=['hakata','art']
    ev("o=>localStorage.setItem('tabion.v1',JSON.stringify(o))",old)
    p.reload();enter(p)
    assert ev("recommend().key==='hakata,art'&&plan.until===''")
    ev("plan.manual=null;plan.until='09:31';render()")
    assert not ev('recommend().stops.length')
    for v in [1,0]:
        ev(f'view={v};render()')
    ev("lodgings.length=0;plan=restore({base:'nikko'});render()")
    assert ev("!baseOf()&&recommend().stops.length")
    ev("for(const x of Object.values(db)){show(x);dialog.close()}")
    assert not errors,errors
    print('PC, legacy, empty, no hotels, all details OK')
    p=page(390)
    ev=p.evaluate
    click('details.box summary')
    click('[data-pickbase]')
    ev('picker.panBy([35,45],{animate:false})')
    coords=p.inner_text('#coords')
    click('[data-setpoint]')
    p.reload();enter(p)
    assert ev('plan.base')=='pin:'+coords and ev('!!schedule(recommend().stops).home')
    ev("Object.defineProperty(navigator,'clipboard',{value:undefined})")
    click('[data-share]')
    click('[data-sharego]')
    from urllib.parse import unquote
    assert coords not in unquote(p.locator('.shareUrl').input_value())
    p.close()
    print('start point, persistence and link privacy OK')
    # A new context per household, including first visit and restored completion.
    for i,(scenario,age,language,base) in enumerate([
        ('infant',0,1,'miyako'),('toddler',1,0,'okura'),('preschool',2,2,'grand'),
        ('siblings',3,1,'nikko'),('stroller',1,0,'hilton'),('first visit',2,2,''),
        ('rain',0,1,'luigans'),('non Japanese',3,2,'excel'),('offline',1,1,'jal'),
        ('rescheduled',2,0,'solariahotel')]):
        p=page([320,360,375,390,412][i%5])
        ev=p.evaluate
        def check():
            assert ev('document.documentElement.scrollWidth<=innerWidth'),(scenario,p.url)
            assert 'undefined' not in p.inner_text('body'), [l for l in p.inner_text('body').splitlines() if 'undefined' in l]
            assert not errors,errors
        p.select_option('#lang',str(language))
        check()
        click('details.box summary')
        click(f'input[name=age][value="{age}"]')
        if base:p.select_option('[name=base]',base)
        if i==0:click('details.more:has(>label [name=mustN]) > summary');p.check('[name=mustN]')
        if i in (3,4,9):
            click('.more summary')
            if i==3:p.select_option('[name=sibling]','0')
            if i==4:p.check('[name=buggy]')
            if i==9:p.fill('[name=until]','16:30')
        if i==6:p.select_option('[name=area]','4')
        check()
        click('form .primary')
        if i==6:
            click('[data-weather="1"]')
            # The only indoor stop opens at 10 in winter. Require a valid, user-approved change.
            assert ev("plan.start==='09:30'&&!recommend().stops.length")
            click('[data-laterstart="10:00"]')
            assert ev("plan.start==='10:00'&&plan.area===4&&recommend().key==='marine'")
        if i==8:
            p.wait_for_function("cache==='ready'")
            p.context.set_offline(True)
            p.reload();enter(p)
        assert ev('recommend().stops.length') and ev('plan.age')==age
        if i==0:assert ev("recommend().stops.every(p=>level(p,'n')===2)")
        if i==3:assert ev('youngest()===0')
        if i==4:assert ev('plan.buggy')
        if i==6:assert ev("plan.rain&&recommend().stops.every(p=>indoor.has(p.id))")
        if i==9:assert ev("plan.until==='16:30'&&schedule(recommend().stops).end<=990")
        click('.timeline .open')
        check()
        click('[data-close]')
        if i==5:
            click('details:has(>.quick)>summary');click('[data-directory=hotel]')
            p.fill('#findPlace','Okura')
            click('.list .open')
            click('[data-base=okura]')
            assert ev("plan.base==='okura'")
        if i==7:
            click('details:has(>.quick)>summary');click('[data-directory=food]')
            p.fill('#findPlace','Soup Stock')
            click('.list .open')
            click('dialog .food summary')
            click('[data-meal]')
            assert ev("schedule(recommend().stops).rows.some(r=>r.meal)")
        click('[data-filter=course]')
        p.wait_for_selector('.marker')
        assert ev("document.querySelectorAll('.marker').length===document.querySelectorAll('.list .open').length")
        check()
        click('nav [data-tab="0"]')
        click('[data-mode=today]')
        check()
        click('[data-sos]')
        click('[data-need=n]')
        check()
        click('[data-close]')
        click('[data-delay]')
        assert ev('Object.values(plan.delays).includes(15)')
        for stop in ev('recommend().stops.map(p=>p.id)'):
            click('.todayList [data-done="'+stop+'"]')
        p.reload();enter(p)
        assert ev('recommend().stops.every(p=>dayProgress().done.includes(p.id))')
        assert p.locator('.done').count()
        check()
        print(scenario,'OK')
        p.close()

    # Right drawer opens every section; the planner keeps per-date plans and a packing list across reloads.
    p=page(390)
    click=lambda s:p.locator(s).first.click()
    click('[data-menu]');assert p.locator('#menu[open] .drawerPlanner').is_visible()
    click('#menu [data-planner]');assert p.evaluate('view')==5 and not p.locator('#menu[open]').count()
    p.fill('#plTime','10:00');p.fill('#plTitle','B');click('[data-pl-add]')
    p.fill('#plTime','08:30');p.fill('#plTitle','A');p.keyboard.press('Enter')
    assert p.locator('.plBody b').all_inner_texts()==['A','B']
    click('[data-pl-done]');click('[data-pl-del] >> nth=1');click('[data-pl-restore]')
    if p.locator('[data-pl-import]').count():click('[data-pl-import]')
    click('[data-pl-tab="pack"]');p.fill('#plItem','선크림');p.keyboard.press('Enter');p.locator('[data-pl-check]').first.check()
    p.reload();click('[data-menu]');click('#menu [data-planner]')
    assert p.locator('.plList li').count()>=2 and p.locator('.plList li.done').count()==1
    click('[data-pl-tab="pack"]');assert '선크림' in p.inner_text('.plChecks') and p.locator('.plChecks li.done').count()==1
    click('[data-menu]');click('#menu [data-tab="1"]');assert p.evaluate('view')==1
    click('[data-menu]');click('#menu [data-logout]');assert p.locator('[data-enter]').is_visible()
    assert not errors,errors
    print('menu drawer, planner and packing list OK')
    p.close()
    import subprocess
    fixture=subprocess.check_output(['node','tests/evidence.mjs','--fixture'])
    p=b.new_page(viewport=dict(width=360,height=800),service_workers='block')
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/evidence.js',lambda route:route.fulfill(body=fixture,content_type='text/javascript'))
    p.goto(url+'?lang=ko');enter(p)
    ev=p.evaluate
    assert ev("closed(db.testspot,'2026-12-14')&&!closed(db.testspot,'2026-12-16')")
    assert ev("level(db.hakata,'n')===0&&level(db.testspot,'n')===2")
    assert ev("withPlan({...defaults,date:'2026-12-16',mustN:true,focus:'testspot',base:'testhotel'},()=>recommend().stops.includes(db.testspot)&&legInfo(baseOf(),db.hakata).min===18)")
    ev("show(db.testspot)")
    assert '입구' in p.inner_text('dialog') and 'TEST-01' in p.inner_text('dialog')
    click('[data-close]')
    click('details:has(>.quick)>summary');click('[data-directory=hotel]')
    click('[data-page="1"]')
    assert ev("pageNo===1")
    click('.marker')
    assert p.locator('dialog:not(#menu)').is_visible()
    click('[data-close]')
    ev("directory('medical')")
    assert p.locator('.list .open').count()==7
    assert not errors,errors
    print('isolated field data, schedule, map pin, paging, urgent care OK')
    b.close()
server.shutdown()
