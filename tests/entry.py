"""From a guide page's button into the app, with what the family was looking at. Run from repo root: python tests/entry.py
SHOTS=folder saves the screens at 390px."""
import json,os,re,subprocess,sys,threading,traceback
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from urllib.parse import quote
from playwright.sync_api import sync_playwright
from pick import pick_dates
from layout_checks import HIDDEN

subprocess.run(['node','research/guide.mjs'],check=True,stdout=subprocess.DEVNULL)
class Pages(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def copyfile(self,*args):
        try:super().copyfile(*args)
        except ConnectionError:pass
ThreadingHTTPServer.request_queue_size=64  # several browsers connect at once
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Pages,directory='dist'));threading.Thread(target=server.serve_forever,daemon=True).start()
site=f'http://127.0.0.1:{server.server_port}/';app=site+'app/';guide=site+'ko/fukuoka/'
places=['hakata','canal','tower','art','museum','marine','science','aikuru','lalaport','faam']
needs={'rain-indoor':'rain','nursing-open':'n','formula-water':'water','stroller-loan':'s'}
guide_needs={'rain-indoor':'rain_indoor','nursing-open':'nursing_open','formula-water':'formula_water','stroller-loan':'stroller_loan'}
samples=['hakata-4to6-rain','tenjin-2to3-dry','momochi-0to1-dry']
link=lambda o:'#p='+quote(json.dumps(o))
STORE="JSON.stringify(Object.entries(localStorage).sort())"
errors=[];rows=[]
def phone(b,sw='block',now='2026-12-25T10:00:00+09:00'):
    p=b.new_context(viewport=dict(width=390,height=659),timezone_id='Asia/Tokyo',service_workers=sw).new_page();p.set_default_timeout(15000)
    p.on('pageerror',lambda e:errors.append(str(e)));p.clock.set_fixed_time(now);return p
def shot(p,name):
    if os.getenv('SHOTS'):
        p.evaluate("typeof statusMessage==='undefined'||(cache='ready',network(),statusMessage(''))")
        p.wait_for_timeout(700);p.screenshot(path=f"{os.environ['SHOTS']}/{name}.png")
def back(p):
    p.wait_for_timeout(150);p.go_back();p.wait_for_timeout(300) # history follows the screen a moment later
def same(p,saved):assert p.evaluate(STORE)==saved,'stored before a choice'
def come(p,page='spot/tower'):press(p,page);p.wait_for_timeout(150)
def press(p,page):
    p.goto(guide+page+'/index.html');p.click('a.primary');p.wait_for_function("typeof plan!=='undefined'&&document.querySelector('main h1')")
def answer(p,first=None,last=None,age=1,start=True):
    """The questions, counting the taps."""
    n=0
    if start:p.click('[data-start]');n+=1
    p.click(f'.ask label:has(>[name=age][value="{age}"])');p.click('[data-next-question]');n+=2
    if first:pick_dates(p,first,last)
    p.click('[data-next-question]');p.click('[data-next-question]');p.wait_for_selector('.tripcard');return n+2
def family(p,first='2026-12-25',last='2026-12-26'):
    p.goto(app+'?lang=ko');p.wait_for_selector('.welcome');answer(p,first,last);p.wait_for_timeout(100)
stops="recommend().stops.map(p=>p.id)"


def ten(b,ids):
    # Ten places, on a weekday, a Monday and at the year end: in the trip where it can be, else the reason is on the screen.
    seen=set()
    for id in ids:
        for day in ('2027-01-14','2027-01-18','2026-12-31'):
            p=phone(b);ev=p.evaluate;press(p,'spot/'+id);nm=ev(f"name(db.{id})")
            assert f'with={id}' in p.url and nm in p.inner_text('.welcome .carry') and ev(STORE)=='[]',id
            if id=='canal' and day=='2027-01-14':shot(p,'place-1-start')
            p.click('[data-start]');assert nm in p.inner_text('.ask .carry');back(p);p.wait_for_selector('.welcome .carry')
            if id=='canal' and day=='2027-01-14':
                p.goto(guide+'spot/canal/index.html');shot(p,'place-0-guide');p.click('a.primary');p.wait_for_selector('.welcome');p.click('[data-start]');shot(p,'place-2-question');back(p);p.wait_for_selector('.welcome')
            taps=answer(p,day);assert taps<=6,taps
            assert 'with=' not in p.url and 'lang=ko' in p.url
            can=ev(f"withPlan({{...plan,focus:'{id}',kept:null}},()=>recommend().usingFocus)");inside=id in ev(stops);text=p.inner_text('main')
            assert inside==can,(id,day,'in the trip',inside,'possible',can)
            if inside:assert ev('plan.focus')==id and not p.locator('.missed').count() and nm in text
            else:
                why=ev(f"withPlan({{...plan,manual:null}},()=>leftOut(db.{id}))")
                assert why in text and nm in p.inner_text('.missed') and p.locator('.missed [data-carryday],.missed [data-place]').count(),(id,day,text[:300])
                assert ev(f"!closed(db.{id})||!{stops}.includes('{id}')")
                shot(p,f'missed-{id}-{day}') if len(seen)<2 and id not in seen else None;seen.add(id)
            rows.append((id,day,'in' if inside else 'out: '+why))
            before=ev(STORE);kept=ev(stops);p.reload();p.wait_for_selector('.tripcard');assert ev(stops)==kept and ev(STORE)==before and not p.locator('.carry').count()
            if id=='canal' and inside:shot(p,'place-3-home');p.click('nav [data-tab="0"]');shot(p,'place-4-trip')
            p.context.close()
def other_day(b):
    # The other day it offers really holds the place; the first day stays. Undo takes the new day away.
    p=phone(b);ev=p.evaluate;press(p,'spot/museum');answer(p,'2027-01-18')
    first=ev("JSON.stringify(days['2027-01-18'])");other=p.get_attribute('[data-carryday]','data-carryday');p.click('[data-carryday]')
    assert ev('plan.date')==other and 'museum' in ev(stops) and ev("JSON.stringify(days['2027-01-18'])")==first
    p.locator('[data-undo]').first.click();assert ev(f"!days['{other}']&&plan.date==='2027-01-18'")
    p.context.close()
    # A trip over both days puts it on the day it is open, once, and the first day says where it went.
    p=phone(b);ev=p.evaluate;press(p,'spot/museum');answer(p,'2027-01-18','2027-01-19')
    assert ev("Object.entries(days).filter(([d,p])=>p.focus==='museum'&&p.kept.includes('museum')).map(x=>x[0])")==['2027-01-19'] and p.locator('.missed [data-day="2027-01-19"]').count()==1
    p.click('.missed [data-day]');assert 'museum' in ev(stops);p.context.close()
    # Taken out again: an ordinary trip.
    p=phone(b);ev=p.evaluate;press(p,'spot/canal');p.click('[data-carrydrop]');assert not p.locator('.carry').count() and 'with=' not in p.url
    answer(p);assert not ev('plan.focus');p.context.close()
    print('PASS another day, trip of two days, removed')
def with_trip(b):
    # A family with a trip: nothing is stored until it chooses, whatever it looks at. Then each choice, undo, reload and back.
    p=phone(b);ev=p.evaluate;family(p);saved=ev(STORE);had=ev(stops);assert 'tower' not in had
    # The last day looked at is another one: opening the link still changes nothing.
    come(p);same(p,saved);assert p.locator('.notice [data-carryadd],.notice [data-carrynew],.notice [data-carrydrop]').count()==3 and '오늘 일정에 추가' in p.inner_text('.notice');shot(p,'place-5-has-trip')
    p.click('nav [data-tab="1"]');back(p);p.wait_for_timeout(300);same(p,saved);assert p.locator('[data-carryadd]').count()==1
    p.reload();p.wait_for_selector('[data-carryadd]');same(p,saved)
    p.click('[data-carrydrop]');same(p,saved);assert 'with=' not in p.url;p.reload();p.wait_for_selector('.tripcard');assert not p.locator('[data-carryadd]').count();same(p,saved)
    come(p);p.click('[data-carryadd]')
    now=ev(stops)
    assert 'tower' in now and [x for x in now if x!='tower']==had and ev("constraints(schedule(recommend().stops)).length")==0,now
    # A nap it runs into is said, not hidden.
    assert ev("schedule(recommend().stops).nap!=='clash'") or p.evaluate("[...document.querySelectorAll('.timeline .event')].some(e=>e.innerText.includes(napHead(schedule(recommend().stops).events.find(x=>x.type==='nap'))))")
    p.reload();p.wait_for_selector('.tripcard');assert ev(stops)==now and not p.locator('[data-carryadd]').count()
    p.click('nav [data-tab="0"]');p.locator('[data-undo]').first.click();assert ev(stops)==had
    p.goto(app+'?lang=ko');p.wait_for_selector('.tripcard');saved=ev(STORE);days=ev('JSON.stringify(days)')
    # A new day: the dialog alone stores nothing, a date that has a day is only opened, a free one is made around the place.
    come(p);p.click('[data-carrynew]');same(p,saved);p.click('dialog [data-close]');same(p,saved)
    p.click('[data-carrynew]');p.fill('#tripDate','2027-01-14');p.click('[data-open-date]')
    assert ev('plan.date')=='2027-01-14' and 'tower' in ev(stops) and ev("(d=>{delete d['2027-01-14'];return JSON.stringify(d)})(clone(days))")==days
    p.locator('[data-undo]').first.click();assert ev('JSON.stringify(days)')==days
    come(p);p.click('[data-carrynew]');p.fill('#tripDate','2026-12-26');p.click('[data-open-date]');assert ev('JSON.stringify(days)')==days and p.locator('[data-carryadd]').count()==1
    p.context.close()
    # Closed today: it says why and leaves the day alone.
    p=phone(b,now='2027-01-18T10:00:00+09:00');ev=p.evaluate;family(p,'2027-01-18','2027-01-18');saved=ev(STORE);come(p,'spot/museum');p.click('[data-carryadd]')
    same(p,saved);assert ev(f"closed(db.museum)&&!{stops}.includes('museum')") and ev("withPlan({...plan,manual:null},()=>leftOut(db.museum))") in p.inner_text('.missed');shot(p,'place-6-closed');p.context.close()
    # A route made by hand keeps its order; a place already there is not added twice.
    p=phone(b);ev=p.evaluate;family(p);ev("revise({manual:['hakata','aikuru'],assist:false})");saved=ev(STORE);come(p,'spot/canal');same(p,saved);p.click('[data-carryadd]')
    now=ev(stops);assert 'canal' in now and [x for x in now if x!='canal']==['hakata','aikuru'],now
    p.click('nav [data-tab="0"]');p.locator('[data-undo]').first.click();assert ev(stops)==['hakata','aikuru']
    come(p,'spot/hakata');assert not p.locator('[data-carryadd]').count() and '이미 이날 일정에 있어요' in p.inner_text('.notice');p.context.close()
    print('PASS a family with a trip')
def areas(b):
    # Areas: an assumed stay, picked in the question and named as assumed. A real stay is never replaced.
    for zone in ('hakata','tenjin'):
        p=phone(b);ev=p.evaluate;press(p,'area/'+zone);assert '근처 숙소로 가정' in p.inner_text('.welcome');p.click('[data-start]')
        p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]');assert p.input_value('#askBase')=='zone:'+zone;shot(p,'area-'+zone)
        p.click('[data-next-question]');p.click('[data-next-question]');p.wait_for_selector('.tripcard');assert ev('plan.base')=='zone:'+zone and 'near=' not in p.url;p.context.close()
    p=phone(b);ev=p.evaluate;family(p);saved=ev(STORE);come(p,'area/tenjin');same(p,saved);assert '텐진 근처 숙소로 가정' in p.inner_text('.notice')
    p.click('[data-stayput]');same(p,saved);assert 'near=' not in p.url;come(p,'area/tenjin');p.click('[data-usehotel]');assert ev('plan.base')=='zone:tenjin'
    ev("chooseStay('okura')");saved=ev(STORE);come(p,'area/hakata');same(p,saved);assert not p.locator('[data-usehotel]').count();p.context.close()
    print('PASS areas')
def four_needs(b):
    # Four needs, first visit and with a trip: the list opens at once, and nothing is asked or stored.
    # Guide page conditions are preserved (excluding places the guide page excluded), while normal app search keeps its range.
    forbidden={
        'rain-indoor':{'markis','marine','airport'},
        'nursing-open':{'tower','museum','airport'},
        'formula-water':{'airport','international','hassen','makoichi','pippi','baobab'},
        'stroller-loan':{'airport','canal'},
    }
    for page,need in needs.items():
        gk=guide_needs[page]
        for trip in (False,True):
            p=phone(b);ev=p.evaluate
            if trip:
                family(p)
                ev("revise({manual:['hakata','aikuru'],assist:false})")
                ev("localStorage.setItem('tabion.note.hakata','보존 메모');saved.add('museum');persist()")
            saved=ev(STORE) if trip else '[]'
            days_before=ev('JSON.stringify(days)') if trip else '{}'
            press(p,'for/'+page)
            if need=='s':
                assert ev("view===1&&filter==='s'") and p.get_attribute('main [data-filter="s"]','aria-pressed')=='true' and p.locator('.list .place').count()
                assert ev("[...document.querySelectorAll('.list .open')].every(a=>level(byId(a.dataset.place),'s')>0)")
                ids=ev("[...document.querySelectorAll('.list .open')].map(a=>a.dataset.place)")
                assert ev("ids=>ids.every(id=>guideNeeds.stroller_loan.test(db[id]))",ids),(page,trip,ids)
                assert not (set(ids)&forbidden[page]),(page,trip,set(ids)&forbidden[page])
            else:
                p.wait_for_selector('dialog[open] .sosResult');assert p.get_attribute(f'[data-need="{need}"]','aria-pressed')=='true' and p.locator('dialog .sosRow').count()
                assert p.locator('.sosResult').bounding_box()['y']<659/2
                ids=ev("[...document.querySelectorAll('dialog .sosRow [data-place]')].map(e=>e.dataset.place)")
                assert ids and ev("([k,ids])=>ids.every(id=>guideNeeds[k].test(db[id]))",[gk,ids]),(page,trip,ids)
                assert not (set(ids)&forbidden[page]),(page,trip,set(ids)&forbidden[page])
            assert ev(STORE)==saved and 'need=' not in p.url,(page,trip)
            if trip:assert ev('JSON.stringify(days)')==days_before and ev('plan.manual')==['hakata','aikuru']
            if not trip:shot(p,'need-'+need)
            back(p);p.wait_for_function("!document.querySelector('dialog[open]')&&view!==1");assert ev(STORE)==saved
            p.reload();p.wait_for_selector('main h1');p.wait_for_timeout(100);assert not p.locator('dialog[open]').count()
            assert ev("findGuide===''") and ev(STORE)==saved
            # E. Normal app search/SOS in the same browser keeps its original unfiltered range
            if not trip:
                if need=='s':
                    p.click('[data-tab="1"]') if trip else p.click('[data-start]')
                    if not trip:p.click('[data-tab="1"]')
                    p.click('main [data-filter="s"]')
                    norm_ids=ev("[...document.querySelectorAll('.list .open')].map(a=>a.dataset.place)")
                    assert 'airport' in norm_ids,('normal stroller filter lost airport',norm_ids)
                else:
                    p.click('.welcome [data-sos]');p.click(f'dialog [data-need="{need}"]')
                    if need=='rain':p.select_option('dialog [data-here]','hilton')
                    norm_ids=ev("[...document.querySelectorAll('dialog .sosRow [data-place]')].map(e=>e.dataset.place)")
                    if need=='n':assert 'tower' in norm_ids and 'museum' in norm_ids,('normal nursing SOS lost conditional',norm_ids)
                    if need=='water':assert 'airport' in norm_ids,('normal water SOS lost airport',norm_ids)
                    if need=='rain':assert 'markis' in norm_ids,('normal rain SOS lost markis',norm_ids)
            p.context.close()
    # Direct legacy ?need= deep links stay compatible with the normal app range
    for need in ('n','rain','water','s'):
        p=phone(b);ev=p.evaluate;p.goto(app+'?lang=ko&need='+need)
        if need=='s':
            p.wait_for_selector('.list .open')
            norm_ids=ev("[...document.querySelectorAll('.list .open')].map(a=>a.dataset.place)")
            assert 'airport' in norm_ids and ev("findGuide===''"),('legacy need=s',norm_ids)
        else:
            p.wait_for_selector('dialog[open] .sosResult')
            if need=='rain':p.select_option('dialog [data-here]','hilton')
            norm_ids=ev("[...document.querySelectorAll('dialog .sosRow [data-place]')].map(e=>e.dataset.place)")
            assert norm_ids and ev("!sos.guide"),('legacy need='+need,norm_ids)
            if need=='n':assert 'tower' in norm_ids and 'museum' in norm_ids
            if need=='water':assert 'airport' in norm_ids
            if need=='rain':assert 'markis' in norm_ids
        assert ev(STORE)=='[]' and 'need=' not in p.url
        p.context.close()
    print('PASS 4 needs (guide conditions preserved + normal app & legacy deeplinks intact)')
def sample_days(b):
    # Three sample days. Looking stores nothing. No date, age, nap or note in the address.
    for page in samples:
        p=phone(b);ev=p.evaluate;p.goto(guide+'day/'+page+'/index.html');shot(p,page+'-0-guide') if page==samples[0] else None
        sent=json.loads(ev("decodeURIComponent(document.querySelector('a.primary').hash.slice(3))"));assert set(sent)=={'base','rain','stops'},sent
        press(p,'day/'+page);p.wait_for_selector('dialog[open] [data-mine]');text=p.inner_text('dialog')
        assert ev(f"{json.dumps(sent['stops'])}.every(id=>dialog.innerText.includes(name(db[id])))") and '방문일' not in text and '여행 구성' not in text and '근처 숙소로 가정' in text
        assert ev(STORE)=='[]';shot(p,page+'-1-preview')
        p.click('dialog [data-close]');p.wait_for_selector('.welcome');p.wait_for_timeout(150);assert ev(STORE)=='[]' and '#' not in p.url
        press(p,'day/'+page);p.click('[data-mine]');assert '1 / 3' in p.inner_text('.ask') and '하루 예시로 만들어요' in p.inner_text('.carry') and ev(STORE)=='[]' and '#' not in p.url
        shot(p,page+'-2-question') if page==samples[0] else None
        p.wait_for_selector('body:not(.taphold)');taps=1+answer(p,'2027-02-05',age={'4to6':2,'2to3':1,'0to1':0}[page.split('-')[1]],start=False);assert taps<=6
        got=ev(stops);out=[x for x in sent['stops'] if x not in got]
        assert ev('plan.base')==sent['base'] and ev('plan.rain')==sent['rain'] and ev("ids=>ids.every(id=>document.querySelector('.missed').innerText.includes(name(db[id])))",out),(got,out)
        rows.append((page,'2027-02-05',f'{len(sent["stops"])-len(out)}/{len(sent["stops"])} kept'));shot(p,page+'-3-home') if page==samples[0] else None
        # With a trip: a look, "keep mine", then a new day beside the old ones.
        q=phone(b);ev=q.evaluate;family(q);saved=ev(STORE);old=ev('JSON.stringify(days)');press(q,'day/'+page);q.wait_for_selector('[data-mine]');assert ev(STORE)==saved
        q.click('[data-sharedkeep]');q.wait_for_timeout(150);assert ev(STORE)==saved;press(q,'day/'+page);q.click('[data-mine]');assert ev(STORE)==saved
        q.fill('#tripDate','2027-02-05');q.click('[data-open-date]');assert ev("plan.date==='2027-02-05'") and ev("(d=>{delete d['2027-02-05'];return JSON.stringify(d)})(clone(days))")==old
        q.locator('[data-undo]').first.click();assert ev('JSON.stringify(days)')==old;q.context.close();p.context.close()
    print('PASS 3 sample days')
def mixed(b):
    # Values nobody knows, and several at once: #p=, then ?hotel=, then the rest.
    for query in ('with=nowhere','with=__proto__','near=mars','need=zzz','with=&near=&need=','with=%3Cimg%3E'):
        p=phone(b);ev=p.evaluate;p.goto(app+'?lang=en&'+query);p.wait_for_selector('.welcome')
        assert not p.locator('.carry,dialog[open],.welcome .notice').count() and p.url.endswith('?lang=en') and ev('lang')==2,(query,p.url);p.context.close()
    p=phone(b);ev=p.evaluate;p.goto(app+'?lang=ko&with=canal&near=tenjin&need=n&hotel=hilton'+link(dict(date='2027-01-15',stops=['ohori'])));p.wait_for_selector('.ask')
    assert ev('!!incoming&&!carry&&plan.base===""&&ask.step===1') and not p.locator('dialog[open]').count()
    p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]');p.wait_for_selector('[data-sharedapply]');assert '방문일' in p.inner_text('dialog')
    p.click('[data-sharedapply]');assert ev(stops)==['ohori'] and ev('plan.date')=='2027-01-15' and not re.search('with=|near=|need=|#',p.url);p.context.close()
    p=phone(b);ev=p.evaluate;p.goto(app+'?lang=ko&with=canal&near=tenjin&need=n&hotel=hilton');p.wait_for_selector('.welcome');assert ev("plan.base==='hilton'&&!carry") and not p.locator('dialog[open]').count();p.context.close()
    p=phone(b);ev=p.evaluate;family(p);saved=ev(STORE);p.goto(app+'?lang=ko&with=tower&hotel=hilton');p.wait_for_selector('[data-usehotel]');same(p,saved);assert not p.locator('[data-carryadd]').count()
    p.click('[data-stayput]');same(p,saved);assert p.url.endswith('?lang=ko')
    p.goto(app+'?lang=ko'+link(dict(date='2026-12-25',stops=['ohori'])));p.wait_for_selector('[data-sharedkeep]');same(p,saved);p.click('[data-sharedkeep]');p.wait_for_timeout(150);same(p,saved);p.context.close()
    p=phone(b);ev=p.evaluate;p.goto(app+'?lang=ko&with=canal&near=tenjin');p.wait_for_selector('.welcome .carry');answer(p,'2027-01-14');assert ev("plan.base==='zone:tenjin'") and 'canal' in ev(stops);p.context.close()
    print('PASS unknown and mixed values')
def offline(b):
    # Offline, once the app has been opened.
    p=phone(b,'allow');ev=p.evaluate;p.goto(app+'?lang=ko');p.wait_for_function("cache==='ready'",timeout=60000);p.reload();p.context.set_offline(True)
    p.goto(app+'?lang=ko&need=n');p.wait_for_selector('dialog[open] .sosRow');p.goto(app+'?lang=ko&with=canal');p.wait_for_selector('.welcome .carry');answer(p,'2027-01-14');assert 'canal' in ev(stops);p.reload();p.wait_for_selector('.tripcard');assert 'canal' in ev(stops)
    p.goto(app+'?lang=ko&with=tower');p.wait_for_selector('[data-carrynew]');p.context.close()
    print('PASS offline')
def small(b,lang):
    # 390x659, four languages: the line hides nothing on the start screen or in the questions, and the notices fit.
    bad=[]
    if 1:
        for query in ['&with=canal','&with=lalaport&near=hakata',link(dict(base='zone:hakata',rain=True,stops=['hakata','canal','faam']))]:
            p=phone(b);ev=p.evaluate;p.goto(app+'?lang='+lang+query);p.wait_for_selector('main h1');p.wait_for_function("cache==='failed'");ev("cache='ready';network();statusMessage('')")
            def look(where):
                # Every place's name, long ones too, on the same screen.
                for id in places if query=='&with=canal' else ['']:
                    if id:ev("id=>{carry={focus:id};render()}",id)
                    line(where,id)
                if query=='&with=canal':ev("carry={focus:'canal'};render()")
            def line(where,id):
                bad.extend((lang,query[:20],id,where,x) for x in ev(HIDDEN))
                box=ev("(e=>[e.scrollWidth-e.clientWidth,Math.min(...[...e.querySelectorAll('button')].map(b=>Math.min(b.offsetWidth,b.offsetHeight))),document.documentElement.scrollWidth-innerWidth])(document.querySelector('.carry'))")
                if box[0]>1 or box[1]<44 or box[2]>0:bad.append((lang,query[:20],id,where,box))
            if query[0]=='#':p.click('[data-mine]')
            else:look('start');p.click('[data-start]')
            look('who');p.click('[data-add-sibling]');look('two children');p.click('[data-add-sibling]')
            p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]');look('when');p.wait_for_selector('body:not(.taphold)')
            ev("pickDate('2026-12-31');pickDate(addDays(plan.date,20))");look('too long');ev("Object.assign(ask,{end:plan.date,open:false,cut:false});render()");p.click('[data-next-question]');look('what')
            p.click('[data-next-question]');p.wait_for_selector('.tripcard')
            if ev("document.documentElement.scrollWidth>innerWidth||[...document.querySelectorAll('.missed button')].some(e=>e.scrollWidth>e.clientWidth+1||e.offsetHeight<44)||/undefined|\\|/.test(document.querySelector('.missed')?.innerText||'')"):bad.append((lang,query[:20],'missed'))
            p.goto(app+'?lang='+lang+'&with=tower');p.wait_for_selector('[data-carrynew]')
            if ev("document.documentElement.scrollWidth>innerWidth||[...document.querySelectorAll('.notice button')].some(e=>e.scrollWidth>e.clientWidth+1||e.offsetHeight<44)"):bad.append((lang,query[:20],'notice'))
            p.context.close()
    for x in bad[:40]:print('  ',x)
    assert not bad,len(bad)
    print('PASS 390x659 ',lang)
def run(job):
    # Each part has its own browser, so six run side by side.
    fn,*args=job
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv('CHROME'))
        try:fn(b,*args)
        except Exception:return fn.__name__+str(args)+' '+'\n'.join(l for l in traceback.format_exc().splitlines() if 'entry.py' in l or 'Error' in l or l.startswith('  -'))+' '+repr(sys.exc_info()[1])[:300]
        finally:b.close()
only=os.getenv('ONLY','').split()
jobs=[(ten,places[i::5]) for i in range(5)]+[(small,l) for l in ('ja','ko','en','zh')]+[(f,) for f in (offline,sample_days,with_trip,four_needs,mixed,other_day,areas)]
jobs=[j for j in jobs if not only or j[0].__name__ in only]
with ThreadPoolExecutor(6) as pool:failed=[x for x in pool.map(run,jobs) if x]
server.shutdown()
for r in sorted(rows):print('  ',*r)
for x in failed:print('FAIL',x)
assert not failed and not errors,errors
assert only or any(r[2].startswith('out') for r in rows),'no closed day was tried'
print('entry: ok')
