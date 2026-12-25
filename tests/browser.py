"""Run from repo root. pip install playwright && playwright install chromium"""
import os, threading, json
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from pick import pick_dates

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
    def reload(p):
        # Closing a layer rewinds history. Reloading in the middle of that aborts the reload.
        p.wait_for_function('!settling&&depth()===layers()')
        p.reload()

    def enter(p):
        # New visitors answer the three questions (2-3 years, defaults). Returning visitors skip them.
        if p.locator('.welcome').count():p.click('[data-start]')
        if p.locator('.ask').count():
            p.click('.ask label:has(>[name=age][value="1"])')
            for _ in range(3):p.click('[data-next-question]')
        # Finishing the questions opens home. These checks start on the itinerary.
        if not p.locator('dialog[open]').count():p.click('nav [data-tab="0"]')

    def page(width,pc=False,first_visit=False,at='2026-12-16T01:00:00Z'):
        p=b.new_page(viewport=dict(width=width,height=845))
        p.set_default_timeout(8500)
        # Real calendar coverage is in recommendation.mjs. Keep the UI fixtures reproducible.
        p.clock.set_fixed_time(at)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
        p.goto(url+('pc.html' if pc else '')+'?lang=ko')
        p.wait_for_selector('.welcome')
        if pc:assert p.url.endswith('index.html?lang=ko')
        assert not p.locator('.timeline,.stop,nav button').count() and p.evaluate("localStorage.getItem('tabion.v1')")is None
        if first_visit:p.click('[data-start]')
        else:
            enter(p)
            assert p.evaluate('recommend().stops.length')>0,errors
        return p

    p=page(375,first_visit=True)
    ev=p.evaluate
    def click(selector):
        try:p.locator(selector).first.click()
        except Exception as ex:
            print(selector, errors,p.locator('body').inner_text()[-220:],str(ex)[-260:]);raise SystemExit(1)
    # First questions: defaults by age, second child, back, later, dates, stay and stroller.
    assert p.locator('[data-next-question]').is_disabled()
    for age,nap in [(0,90),(1,90),(2,0),(3,0)]:
        click(f'.ask label:has(>[name=age][value="{age}"])');assert ev('plan.napMin')==nap,age
    click('[data-add-sibling]');click('.ask label:has(>[name=sibling][value="0"])')
    assert ev('plan.sibling===0&&youngest()===0&&plan.napMin===90')
    click('[data-add-sibling]');assert ev('plan.sibling===-1&&plan.napMin===0')
    click('.ask .check');click('[data-next-question]')
    assert '2 / 3' in p.inner_text('.ask') and ev("localStorage.getItem('tabion.v1')")is None
    pick_dates(p,ev('plan.date'),ev('addDays(plan.date,2)'));p.select_option('#askBase','okura')
    click('[data-next-question]');click('[data-back-question]')
    assert p.input_value('#askBase')=='okura' and ev('ask.end===addDays(plan.date,2)') and p.locator('.calGrid [aria-pressed=true]').count()==3
    click('[data-back-question]');assert p.locator('.ask [name=age]:checked').input_value()=='3' and p.locator('[name=buggy]').is_checked()
    click('[data-next-question]');click('[data-next-question]');click('[data-next-question]')
    assert ev("view===3&&plan.buggy&&plan.needs.includes('s')===defaults.needs.includes('s')&&plan.base==='okura'&&Object.keys(days).length===3&&plan.napMin===0")
    assert ev("Object.values(days).every(d=>d.age===3&&d.buggy&&d.base==='okura')")
    click('nav [data-tab="0"]')
    # The day strip's free day replaces the old + button: it fills the sheet with that date and makes nothing by itself.
    free=p.locator('.daystrip [data-add-date]').first.get_attribute('data-add-date')
    click('[data-add-date]');date=p.input_value('#tripDate');assert date==free and ev('Object.keys(days).length')==3
    click('[data-open-date]')
    assert ev('plan.date')==date and ev('Object.keys(days).length')==4
    click('nav [data-tab="3"]')
    assert ev('plan.date===today');click('[data-location]');click('.where [data-located]')
    assert ev('dayProgress().here')
    click('nav [data-tab="1"]');p.select_option('#category','hotel');click('.stay [data-keep]')
    assert ev('bookmarks.size')==1
    click('nav [data-tab="2"]');click('.place [data-place]');click('dialog [data-keep]');click('[data-close]')
    assert not ev('bookmarks.size')
    click('nav [data-tab="1"]');p.select_option('#category','food');p.fill('#findPlace','Soup Stock');click('.place .open[data-place="hakata"]');click('dialog .food summary');click('[data-meal]')
    assert ev('plan.mealId')=='hakata-soupstocktokyo'
    reload(p)
    assert not p.locator('.ask').count() and ev("view===3&&plan.mealId==='hakata-soupstocktokyo'")
    p.close()
    assert not errors
    # Before the trip: the first day's plan and the packing list.
    p=page(360,first_visit=True)
    ev=p.evaluate
    click('[data-menu]');click('[data-app-settings]');p.select_option('#lang','3');click('[data-close]')
    assert ev('lang===3') and '福冈' in p.title()
    click('.ask label:has(>[name=age][value="1"])');click('[data-next-question]')
    first=ev('addDays(today,5)');pick_dates(p,first)
    click('[data-next-question]');click('[data-next-question]');click('nav [data-tab="3"]')
    assert ev('plan.date')==first and p.locator('.packing [data-pl-check]').count() and not p.locator('.next,.now').count()
    p.locator('.packing [data-pl-check]').first.check();assert ev('planner.checks[0].done')
    click('nav [data-tab="0"]')
    click('[data-days]');click('[data-copyday]')
    original=ev('plan.date')
    p.fill('#copyDate',original);click('[data-duplicate]')
    assert p.locator('#copyDate:invalid').count()
    for i in range(1,8):
        p.fill('#copyDate',ev(f'addDays(plan.date,{i})'))
        click('[data-duplicate]')
        if not p.locator('#copyDate').is_visible():break
    assert ev('plan.date')!=original
    click('.timeline [data-place]');click('[data-tips]')
    p.fill('#memo','10:00 <b>集合</b>');click('[data-note]');click('[data-close]')
    ev("revise({date:today});openToday();render()")
    click('.more:has(.todayList) summary');click('.todayList [data-done]')
    assert p.locator('.todayList').is_visible()
    reload(p)
    assert ev('lang===3&&dayProgress().done.length===1')
    click('nav [data-tab="2"]');click('[data-pl-tab=note]')
    assert '<b>集合</b>' in p.inner_text('.tripNote')
    click('.tripNote');click('dialog [data-place]');click('dialog .more:has([data-desk="11"]) summary');click('[data-desk="11"]')
    assert '何歳' in p.inner_text('.deskcard p')
    click('[data-sheetback]');click('[data-close]')
    ev("mealDetails(evidence.restaurants[0].id)");click('[data-desk="8"]')
    assert '離乳食' in p.inner_text('.deskcard p')
    click('[data-sheetback]')
    assert p.locator('dialog [data-meal]').is_visible()
    p.close()
    assert not errors,errors
    print("First questions, pre-trip view, Chinese, reuse by date, notes, staff cards and return navigation OK")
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
       if(!area&&!s.length||s.length>[2,3,4,4][age]+(age?2:1)||constraints(d).length||rain&&s.some(p=>!indoor.has(p.id))||mustN&&s.some(p=>level(p,'n')!==2))throw Error(JSON.stringify(plan))
       n++
      })
      return n
    }"""))
    assert ev("withPlan({...plan,focus:'art',date:'2026-12-16',start:'17:00',from:''},()=>!recommend().stops.includes(db.art))")
    assert ev("closed(db.higashiplay,'2026-12-18')&&!closed(db.higashiplay,'2026-12-16')")
    assert ev("withPlan({...defaults,age:3},()=>ageBlocked(db.seinanplay))")
    assert ev("level(db.canal,'s')===0")
    click('[data-settings]')
    p.select_option('[name=sibling]','0')
    p.check('[name=buggy]')
    click('details.more:has(>label [name=mustN]) > summary');p.check('[name=mustN]')
    p.select_option('[name=base]','okura')
    assert ev("youngest()===0&&recommend().stops.length<=2&&!!schedule(recommend().stops).home")
    p.fill('[name=nick]','Mina');click('form .primary')
    assert ev("readLocal('guest.name')==='Mina'&&view===0")
    ev("show(byId('okura'))");assert '18개월' in p.inner_text('dialog:not(#menu)');click('[data-close]')
    click('nav [data-tab="3"]');click('[data-rain]');assert ev('plan.rain');click('[data-close]')
    assert p.locator('[data-rain][aria-pressed=true]').count();click('nav [data-tab="0"]')
    click('[data-edit]')
    p.select_option('[data-add]','airport')
    click('[data-apply]')
    if p.locator('[data-apply]').is_visible():click('[data-apply]')
    assert ev('plan.manual.includes("airport")')
    reload(p);enter(p)
    assert ev('plan.manual.includes("airport")&&plan.buggy')
    ev("Object.defineProperty(navigator,'clipboard',{value:undefined})")
    click('[data-share]')
    click('[data-sharego]')
    link=p.locator('.shareUrl').input_value()
    q=b.new_page()
    q.goto(link);q.click('.ask label:has(>[name=age][value="1"])');q.click('[data-next-question]')
    q.click('[data-sharedapply]')
    assert not q.locator('.ask').count()
    assert q.evaluate('plan.manual')==ev('plan.manual')
    q.close()
    click("[data-close]")
    click('nav [data-tab="3"]')
    end=ev('schedule(recommend().stops).end')
    click('[data-delay]')
    assert ev('schedule(recommend().stops).end')==end+15
    ev("setHere(recommend().stops[0].id);render()")
    click('[data-delay]')
    assert ev('Object.values(plan.delays).some(v=>v>=15)')
    click('.visitflow [data-done]')
    assert ev('dayProgress().done.length')==1
    click('[data-sos]')
    for k in ['n','d','r','rain','home']:
        click('[data-need='+k+']')
    assert p.locator('dialog a[href*="google"]').count()
    click('[data-close]')
    click('nav [data-tab="1"]')
    p.fill('#findPlace','zzzz')
    assert not p.locator('article').count()
    p.fill('#findPlace','福岡空港 国内線')
    assert p.locator('article').count()==1
    click('article .open')
    assert '국내선' in p.inner_text('dialog')
    click('[data-close]')
    for i,l in enumerate(['ja','ko','en','zh']):
        click('[data-menu]');click('[data-app-settings]');p.select_option('#lang',str(i));click('[data-close]')
        assert ev('document.documentElement.lang')==l
        for t in [0,1,2,3]:
            click('nav [data-tab="'+str(t)+'"]')
            assert ev('document.documentElement.scrollWidth<=innerWidth'),(l,t)
    p.wait_for_function("cache==='ready'")
    p.context.set_offline(True)
    reload(p);enter(p)
    assert ev('plan.manual.includes("airport")&&!navigator.onLine')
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
    reload(p);assert not p.locator('.ask').count();enter(p)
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
    click('[data-settings]')
    click('[data-pickbase]')
    ev('picker.panBy([35,45],{animate:false})')
    coords=p.inner_text('#coords')
    click('[data-setpoint]')
    reload(p);enter(p)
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
        ev('i=>{lang=i;persist();render()}',language)
        check()
        click('[data-settings]')
        click(f'label:has(>input[name=age][value="{age}"])')
        if base:p.select_option('[name=base]',base)
        if i==0:click('details.more:has(>label [name=mustN]) > summary');p.check('[name=mustN]')
        if i==3:p.select_option('[name=sibling]','0')
        if i==4:p.check('[name=buggy]')
        if i==9:p.select_option('[name=until]','16:30')
        if i==6:
            click('details.more:has([name=area]) > summary')
            p.select_option('[name=area]','4');p.check('[name=rain]');p.select_option('[name=start]','08:45')
        check()
        click('form .primary')
        if i==6:
            # The only indoor stop opens at 10 in winter, more than an hour away. Require a valid, user-approved change.
            assert ev("startOf()==='08:45'&&!recommend().stops.length")
            click('[data-laterstart="09:00"]')
            assert ev("startOf()==='09:00'&&plan.area===4&&recommend().key==='marine'&&schedule(recommend().stops).rows[0].arrive===600")
        if i==8:
            p.wait_for_function("cache==='ready'")
            p.context.set_offline(True)
            reload(p);enter(p)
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
            click('nav [data-tab="1"]');p.select_option('#category','hotel')
            p.fill('#findPlace','Okura')
            click('.list .open')
            click('dialog [data-base=okura]')
            assert ev("plan.base==='okura'")
        if i==7:
            click('nav [data-tab="1"]');p.select_option('#category','food')
            p.fill('#findPlace','Soup Stock')
            click('.list .open')
            click('dialog .food summary')
            click('[data-meal]')
            assert ev("schedule(recommend().stops).rows.some(r=>r.meal)")
        click('nav [data-tab="0"]')
        click('[data-filter=course]')
        p.wait_for_selector('.marker')
        assert ev("document.querySelectorAll('.marker').length===document.querySelectorAll('.list .open').length")
        check()
        click('nav [data-tab="3"]')
        check()
        click('[data-sos]')
        click('[data-need=n]')
        check()
        click('[data-close]')
        start=ev('mins(startOf())')
        click('[data-delay]')
        assert ev('Object.values(plan.delays).includes(15)') or ev('mins(startOf())')==start+15
        click('.more:has(.todayList) summary')
        for stop in ev('recommend().stops.map(p=>p.id)'):
            click('.todayList [data-done="'+stop+'"]')
        reload(p)
        assert ev('view===3&&recommend().stops.every(p=>dayProgress().done.includes(p.id))')
        assert p.locator('[data-undone]').count()
        check()
        print(scenario,'OK')
        p.close()

    # Nearby facilities: nearest first, conditional rooms included, state written out. 12:00 JST.
    p=page(390,at='2027-01-14T03:00:00Z')
    ev=p.evaluate
    p.click('nav [data-tab="1"]')
    p.click('.chips [data-filter=n]')
    for base,first in [('tower','tower'),('solaria','solaria'),('momochi','tower')]:
        ev("id=>{setHere(id);render()}",base)
        assert p.locator('.place .open').first.get_attribute('data-place')==first,base
        rows=ev("""[...document.querySelectorAll('.place .open')].map(r=>{
          const q=byId(r.dataset.place),state=[...r.querySelectorAll('.marks .badge')].find(x=>x.textContent.startsWith(tr(shortTags.n)))
          return {d:distance(q,homePoint()),label:state.textContent,cond:level(q,'n')===1,
            women:r.innerText.includes('여성 전용'),only:q.facilities.n.access==='women_only',
            note:!q.facilities.n.note||r.querySelector('.why').textContent.endsWith(firstPart(q.facilities.n.note))}})""")
        assert len(rows)==12 and any(not r['cond'] for r in rows) and any(r['cond'] for r in rows)
        assert [r['d'] for r in rows]==sorted(r['d'] for r in rows)
        for r in rows:assert r['label']==('수유 조건 있음' if r['cond'] else '수유') and r['note'] and (r['women'] or not r['only']),r
        ev("id=>{setHere(id);sos={need:'n',message:''};sosView()}",base)
        found=p.locator('.sosRow:not(.more *)>[data-place]').evaluate_all('l=>l.map(b=>b.dataset.place)')
        assert found[0]==first,(base,found)
        assert len(found) in (5,6) and ev("ids=>ids.some(id=>level(db[id],'n')===2)",found),found
        assert ev("ids=>ids.map(id=>legInfo(db[homePoint().id],db[id]).m).every((m,i,a)=>!i||a[i-1]<=m)",found)
        assert p.locator('.sosRow .badges:first-of-type .badge:first-child').first.inner_text() in ('조건 있음','이용 가능')
        if first=='tower':assert '여성 전용' in p.locator('.sosRow').first.inner_text()
        assert ev('document.documentElement.scrollWidth<=innerWidth')
        p.click('[data-close]')
    for i,label in enumerate(['女性専用','여성 전용','Women only','仅限女性']):
        ev("i=>{lang=i;setHere('tower');render()}",i)
        assert label in p.locator('.place .open').first.inner_text()
        assert ev('document.documentElement.scrollWidth<=innerWidth'),i
    ev('lang=1;render()')
    p.select_option('#category','hotel')
    offsets=ev("[...document.querySelectorAll('.stay .thumb')].map(i=>i.getBoundingClientRect().left-i.closest('.stay').getBoundingClientRect().left)")
    assert len(offsets)>10 and max(offsets)-min(offsets)<=1,offsets
    assert not errors,errors
    p.close()
    print('nearest conditional facilities, access labels and hotel card alignment OK')
    # Meal and playground time: the button changes times only; map data is marked as not checked on site.
    p=page(375);ev=p.evaluate
    ev("entered=true;view=0;plan={...defaults,age:2,date:'2027-01-14',napMin:0,manual:['ohori','museum'],assist:false};render()")
    row=p.locator('.event',has_text='놀이터에서 놀기')
    assert not row.count()
    p.locator('[data-breaks]').click()
    assert row.count()==1 and '현장 미확인' in row.inner_text() and ev("plan.play&&plan.manual.join()==='ohori,museum'")
    assert ev("sanitize(snapshot(plan)).play===true&&sanitize({...snapshot(plan),play:'yes'}).play!==true")
    p.locator('[data-breaks]').click();assert not row.count()
    ev("sos={need:'play',message:''};progress[plan.date]={done:[],here:'ohori'};sosView()")
    assert p.locator('dialog[open] .sosRow').count()>=1 and '현장 미확인' in p.locator('dialog[open]').inner_text()
    ev("plan.rain=true;sosView()");assert not p.locator('dialog[open] .sosRow').count()

    # City photos: nothing on top and no tint, on every screen that shows them. Places without a photo get an icon tile.
    for width,pc in [(390,False),(1280,False),(1280,True)]:
        p=page(width,pc)
        ev=p.evaluate
        clear="""async()=>{
          let n=0;const bad=[]
          for(const img of (dialog.open?dialog:document).querySelectorAll('.cityPhoto img')){
           if(!img.checkVisibility()||menu.contains(img))continue
           img.loading='eager';await img.decode();img.scrollIntoView({block:'center',behavior:'instant'})
           await new Promise(r=>setTimeout(r,20))
           const b=img.getBoundingClientRect();n++
           for(const x of [.04,.25,.5,.75,.96])for(const y of [.04,.25,.5,.75,.96]){
            const top=document.elementFromPoint(b.left+b.width*x,b.top+b.height*y)
            if(top!==img)bad.push([img.getAttribute('src'),x,y,top&&(top.className||top.tagName)])
           }
           for(let e=img;e;e=e.parentElement){const c=getComputedStyle(e);if(c.filter!=='none'||c.mixBlendMode!=='normal'||(e===img&&c.objectFit!=='contain')||(e===img&&c.opacity!=='1'))bad.push([img.getAttribute('src'),'tint'])}
          }
          return {n,bad}}"""
        p.wait_for_timeout(450)
        for key in ['tower','art','noko']:
            ev("id=>{plan={...plan,manual:['hakata',id]};setHere('hakata');view=3;render()}",key);r=ev(clear);assert r['n'] and not r['bad'],(key,r)
            ev("view=0;render()");r=ev(clear);assert r['n'] and not r['bad'],(key,r)
        ev("setHere('tower');view=1;render()");r=ev(clear);assert r['n']>=2 and not r['bad'],r
        ev("saved=new Set(['noko','abura','island','imazu']);view=2;render()")
        r=ev(clear);assert r['n'] and not r['bad'],r
        assert p.locator('.open[data-place=imazu] .thumb svg').count()==1 and not p.locator('.open[data-place=imazu] img').count()
        for i in ['noko','abura','umi','kushida']:
            ev('i=>show(db[i])',i);r=ev(clear);assert r['n'] and not r['bad'],(i,r)
        ev('show(db.imazu)');assert p.locator('dialog>.tile svg').is_visible()
        assert ev("Object.values(db).filter(q=>!photos[q.id]&&!commons[q.id]).every(q=>/<(path|rect)/.test(photo(q)))")
        p.click('[data-close]')
        for l in range(4):
            ev('l=>{lang=l;render()}',l)
            p.click('[data-menu]');p.click('#menu [data-credits]');p.wait_for_selector('.assetCredits article')
            assert p.locator('.assetCredits article').count()==len(json.load(open('assets.json',encoding='utf-8')))+8
            text=p.inner_text('.assetCredits');assert text.count('写真提供：福岡市')==14 and 'OSRM' in text and 'undefined' not in text and 'unknown' not in text,text
            assert ev('document.documentElement.scrollWidth<=innerWidth&&dialog.scrollWidth<=dialog.clientWidth'),l
            p.click('[data-close]')
        assert not errors,errors
        p.close()
    print('uncovered city photos, icon tiles and credits page OK')

    # Right drawer opens every section; the planner keeps per-date plans and a packing list across reloads.
    p=page(390)
    click=lambda s:p.locator(s).first.click()
    click('[data-menu]');assert p.locator('#menu[open] [data-planner]').is_visible()
    click('#menu [data-planner]');assert p.evaluate("view===2&&plTab==='day'") and not p.locator('#menu[open]').count()
    p.select_option('#plTime','10:00');p.fill('#plTitle','B');click('[data-pl-add]')
    p.select_option('#plTime','08:30');p.fill('#plTitle','A');p.keyboard.press('Enter')
    assert p.locator('.plBody b').all_inner_texts()==['A','B']
    click('[data-pl-done]');click('[data-pl-del] >> nth=1');click('[data-pl-restore]')
    if p.locator('[data-pl-import]').count():click('[data-pl-import]')
    click('[data-pl-tab="pack"]');p.fill('#plItem','선크림');p.keyboard.press('Enter');p.locator('[data-pl-check]').first.check()
    reload(p);click('[data-menu]');click('#menu [data-planner]')
    assert p.locator('.plList li').count()>=2 and p.locator('.plList li.done').count()==1
    click('[data-pl-tab="pack"]');assert '선크림' in p.inner_text('.plChecks') and p.locator('.plChecks li.done').count()==1
    click('[data-menu]');click('#menu [data-directory=medical]');assert p.evaluate("view===1&&category==='medical'")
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
    ev("directory('all')")
    click('[data-page="1"]')
    assert ev("pageNo===1")
    click('[data-findmap="1"]');click('.marker')
    assert p.locator('dialog[open]').is_visible()
    click('[data-close]')
    ev("directory('medical')")
    assert p.locator('.list .open').count()==7
    assert not errors,errors
    print('isolated field data, schedule, map pin, paging, urgent care OK')
    b.close()
server.shutdown()
