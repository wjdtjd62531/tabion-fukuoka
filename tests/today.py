"""Starting, running late and ending on the day itself. Run from repo root: python tests/today.py"""
import threading,traceback
from concurrent.futures import ThreadPoolExecutor
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

class Pages(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def copyfile(self,*args):
        try:super().copyfile(*args)
        except ConnectionError:pass
class Server(ThreadingHTTPServer):request_queue_size=64
server=Server(('127.0.0.1',0),Pages)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/index.html?lang='
DAY='2027-01-14'

def jst(time,day=DAY):return f'{day}T{time}:00+09:00'
def visit(b,time,day=DAY,width=390,lang='ko',zone='Asia/Tokyo',offline=False):
    c=b.new_context(viewport=dict(width=width,height=844),timezone_id=zone,service_workers='allow' if offline else 'block')
    p=c.new_page();p.set_default_timeout(12000);p.errors=[]
    p.on('pageerror',lambda e:p.errors.append(str(e)))
    p.clock.set_fixed_time(jst(time,day));p.goto(url+lang);p.wait_for_selector('.welcome')
    return p
def answer(p,age=2,base='',end='',land='',takeoff='',finish=True):
    p.click('[data-start]')
    p.click('.ask label:has(>[name=kids][value="0"])' if age is None else f'.ask label:has(>[name=age][value="{age}"])')
    p.click('[data-next-question]')
    if end:p.fill('#tripEnd',end)
    if base:p.select_option('#askBase',base)
    if land or takeoff:p.click('.ask details summary')
    if land:p.select_option('#askLand',land)
    if takeoff:p.select_option('#askTakeoff',takeoff)
    p.click('[data-next-question]')
    if finish:p.click('[data-next-question]');p.wait_for_selector('.tripcard')
def at(p,time,day=DAY):p.clock.set_fixed_time(jst(time,day));p.evaluate('render()')
def done(p):
    assert not p.errors,p.errors
    p.context.close()
def fits(p,where):
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),where
    assert p.evaluate("[...document.querySelectorAll('dialog[open]')].every(d=>d.scrollWidth<=d.clientWidth)"),where
    text=p.inner_text('body');assert 'undefined' not in text and '|' not in text and 'NaN' not in text,where
STATE="""()=>{const x=tripNow(),now=nowJST(),d=x.day,nap=d.events.find(e=>e.type==='nap');return {
 ids:x.stops.map(p=>p.id),past:d.rows.filter(r=>r.arrive<now).length,next:x.next?.id||'',nextPast:!!x.next&&d.rows[x.n].arrive<now,
 back:!!x.next&&x.n<=x.last,clash:d.nap==='clash',issues:constraints(d).length,overlap:nap?d.rows.filter(r=>r.arrive<nap.end&&r.leave>nap.at).length:0,
 night:plan.kids&&d.rows.some(r=>r.leave>1020&&!indoor.has(r.p.id)),unknown:d.rows.some(r=>r.leave>1020&&!windowOf(r.p,r.date)),from:plan.from,start:plan.start}}"""

# 40 first visits on the day itself.
def forty(time):
    seen=0
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        for base in ('','hakatagreen'):
            for age in (0,1,2,3,None):
                p=visit(b,time);answer(p,age,base);s=p.evaluate(STATE);case=(time,base,age,s)
                assert not s['past'] and not s['nextPast'] and not s['back'] and not s['issues'],case
                assert not s['clash'] and not s['night'] and not s['unknown'],case
                if age in (0,1):assert not s['overlap'],case
                assert s['from']==time and s['start']=='09:30',case
                text=p.inner_text('.tripcard')
                if time in ('11:30','15:30'):assert s['ids'] and s['next'] and p.locator('.next [data-place]').count(),case
                if not s['ids']:
                    assert '갈 수 있는 곳이 없어요' in text and p.locator('.tripcard [data-portal]').count() and '내일 일정 만들기' in text,case
                    assert p.evaluate('Object.keys(days).length')==1,case # tomorrow is not made until it is tapped
                fits(p,case);seen+=1;done(p)
        b.close()
    return seen

def edges():
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        # In the middle of the nap: the rest of it first, then the visits.
        for base in ('','hakatagreen'):
            p=visit(b,'13:20');answer(p,1,base);d=p.evaluate("(()=>{const d=tripNow().day;return {rest:d.rest,nap:d.nap,rows:d.rows.map(r=>r.arrive),event:d.events.find(e=>e.type==='nap')}})()")
            assert [d['rest']['at'],d['rest']['end']]==[800,870] and d['nap']=='ok' and d['event']['at']==800,d
            assert d['rows'] and min(d['rows'])>=870,d
            p.click('nav [data-tab="0"]');assert '13:20–14:30 남은 낮잠 시간' in p.inner_text('.timeline');fits(p,'nap');done(p)
        # No hole between the four times above: leaving at any quarter hour of the day gives a plan that keeps the nap.
        p=visit(b,'11:30');answer(p,2)
        bad=p.evaluate('''()=>{const bad=[];for(const base of ['','hakatagreen'])for(const age of [0,1,2,3])for(let t=570;t<=1080;t+=15)withPlan({...defaults,play:true,date:today,from:clock(t),age,base,napMin:age<2?90:0},()=>{
          const {stops}=recommend(),d=schedule(stops);if(!stops.length||d.nap==='clash'||d.rows.some(r=>r.arrive<t)||constraints(d).length)bad.push([base,age,clock(t),stops.length,d.nap])});return bad}''')
        assert not bad,bad
        # A route the family set is not held back for a nap that has not started.
        assert p.evaluate("withPlan({...defaults,date:today,from:'12:15',age:1,napMin:90,manual:['faam']},()=>schedule([db.faam]).rows[0].arrive)")==735;done(p)
        # Midnight during the questions: one reading of the clock, and the first day is the new date.
        p=visit(b,'23:59');answer(p,2,'hakatagreen',finish=False)
        p.clock.set_fixed_time(jst('00:01','2027-01-15'));p.click('[data-next-question]');p.wait_for_selector('.tripcard')
        assert p.evaluate("[plan.date,plan.from,Object.keys(days).join()]")==['2027-01-15','','2027-01-15'] and p.evaluate(STATE)['ids'];done(p)
        # Midnight on an open home screen.
        p=visit(b,'23:59');answer(p,2);assert not p.evaluate(STATE)['ids']
        at(p,'00:01','2027-01-15');assert p.evaluate("[plan.date,plan.from,today]")==['2027-01-15','','2027-01-15'] and p.evaluate(STATE)['ids'];done(p)
        # A landing keeps its margin until the family is later than that. The take-off deadline always holds.
        p=visit(b,'11:00');answer(p,2,'hakatagreen',land='12:00');assert p.evaluate("[plan.start,plan.from]")==['13:30','']
        assert p.evaluate("schedule(recommend().stops).start>=810");done(p)
        p=visit(b,'14:10');answer(p,2,'hakatagreen',land='12:00');assert p.evaluate("[plan.start,plan.from]")==['13:30','14:10'];done(p)
        p=visit(b,'11:30');answer(p,2,'hakatagreen',takeoff='19:00');assert p.evaluate("plan.until==='16:00'&&recommend().stops.length>0&&schedule(recommend().stops).end<=960");done(p)
        p=visit(b,'15:30');answer(p,2,'hakatagreen',takeoff='19:00');assert p.evaluate("plan.until==='16:00'&&!recommend().stops.length")
        assert not p.locator('.tripcard [data-day]').count();done(p) # flying home: no tomorrow here
        # A phone set to another time zone still plans on Japanese time.
        p=visit(b,'11:30',zone='America/New_York');answer(p,2);s=p.evaluate(STATE);assert s['from']=='11:30' and s['ids'] and not s['past'] and p.evaluate('plan.date')==DAY;done(p)
        # Rain on the day: only indoor places are left, and nothing is moved into the past.
        p=visit(b,'11:30');answer(p,2,'hakatagreen');p.click('[data-rain]');p.click('dialog [data-close]')
        assert p.evaluate("plan.rain&&recommend().stops.length>0&&recommend().stops.every(rainReady)") and not p.evaluate(STATE)['past'];done(p)
        # Another setting changed in the afternoon plans from then on, not from the morning.
        at_=visit(b,'09:00');answer(at_,2,'hakatagreen',end='2027-01-15');other=at_.evaluate("JSON.stringify(days['2027-01-15'])");p=at_
        at(p,'15:00');p.evaluate("revise({interest:'art'})");s=p.evaluate(STATE)
        assert s['from']=='15:00' and s['start']=='09:30' and s['ids'] and not s['past'],s
        assert p.evaluate("JSON.stringify(days['2027-01-15'])")==other
        p.evaluate("undo()");assert p.evaluate("plan.from")==''
        p.evaluate("switchDay('2027-01-16')");assert p.evaluate("[plan.start,plan.from]")==['09:30','']
        done(p)
        b.close()

def ending():
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        p=visit(b,'09:00');answer(p,2,'hakatagreen');ev=p.evaluate
        ids=ev('recommend().stops.map(p=>p.id)');rows=ev('schedule(recommend().stops).rows.map(r=>[clock(r.arrive),clock(r.leave)])');saved=ev("JSON.stringify(days)");assert len(ids)>2
        # During the last visit nothing leads back to the first place.
        at(p,rows[-1][0]);s=ev(STATE);assert not s['next'] and '남은 방문지가 없어요' in p.inner_text('.next') and p.locator('.next a.primary').count()
        # After it the plan is over. It says so, offers the next step and rewrites nothing.
        at(p,'20:00');s=ev(STATE);assert not s['next'] and not s['from']
        text=p.inner_text('.next');assert '오늘 일정 시간이 지났어요' in text and '내일 일정 만들기' in text and p.locator('.next [data-portal=near]').count()
        assert ev("JSON.stringify(days)")==saved and ev('dayProgress().done.length')==0
        p.reload();p.wait_for_selector('.tripcard');assert ev("JSON.stringify(days)")==saved and not ev(STATE)['next']
        # Some done, one skipped: the next one is after the last visit, and it says what leaving now means.
        ev("ids=>{markVisit(ids[1],true);render()}",ids);x=ev('(()=>{const x=tripNow();return [x.i,x.n]})()');assert x==[2,3] if len(ids)>3 else x[1]==-1,x
        record=ev("JSON.stringify(progress)")
        if len(ids)>3:assert '지금 나서면' in p.inner_text('.next') and p.locator('.next .warn').count()
        # All done.
        ev("ids=>{ids.forEach(id=>markVisit(id,true));render()}",ids);assert '모든 방문지를 마쳤어요' in p.inner_text('.next')
        ev("ids=>{ids.forEach(id=>id===ids[1]||markVisit(id,false));render()}",ids);assert ev("JSON.stringify(progress)")==record
        # Planning again from now is the family's own tap, leaves out what was visited, and can be undone.
        at(p,'15:00');ev("ids=>{markVisit(ids[1],false);markVisit(ids[0],true);render()}",ids);record=ev("JSON.stringify(progress)")
        at(p,'18:00');ev("document.querySelector('[data-fromnow]')?.click()")
        s=ev(STATE);assert s['from']=='18:00' and not s['past'] and ids[0] not in s['ids'] and ev("JSON.stringify(progress)")==record,s
        ev('undo()');assert ev('recommend().stops.map(p=>p.id)')==ids and ev('plan.from')==''
        # Tomorrow is made by the tap.
        p.click('nav [data-tab="3"]');at(p,'20:30');ev("progress={};render()");p.click('.tripcard [data-day]');assert ev("[plan.date,plan.from,plan.start]")==['2027-01-15','','09:30'];done(p)
        # A day set by hand is not planned again when it is opened late.
        p=visit(b,'09:00');answer(p,2,'hakatagreen');p.evaluate("revise({manual:['ohori','canal']})");p.clock.set_fixed_time(jst('15:00'));p.reload();p.wait_for_selector('.tripcard')
        assert p.evaluate("[plan.manual.join(),plan.from]")==['ohori,canal',''];done(p)
        b.close()

def moving():
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        p=visit(b,'09:00');answer(p,2,'hakatagreen');ev=p.evaluate
        ids=ev('recommend().stops.map(p=>p.id)');rows=ev('schedule(recommend().stops).rows.map(r=>r.arrive)')
        hm=lambda m:f'{m//60:02d}:{m%60:02d}'
        # Leave by = arrival minus the way there, first from the stay, then from the place the family names.
        leave=rows[0]-ev("id=>legInfo(baseOf(),db[id]).min",ids[0]);assert f'{hm(leave)}에는 나서세요' in p.inner_text('.next') and '추정' in p.inner_text('.next')
        ev("id=>chooseLocation(id)",ids[0]);first=rows[1]-ev("([a,b])=>legInfo(db[a],db[b]).min",ids[:2]);assert f'{hm(first)}에는 나서세요' in p.inner_text('.next')
        far=ev("ids=>['marine','tower','ohori'].find(id=>!ids.includes(id))",ids);p.clock.set_fixed_time(jst(hm(rows[0]+1)));ev("id=>chooseLocation(id)",far)
        n=ev('tripNow().n');way=ev("([a,b])=>legInfo(db[a],db[b]).min",[far,ids[n]]);now=rows[0]+1
        want=f'{hm(rows[n]-way)}에는 나서세요' if now<=rows[n]-way else f'지금 나서면 {hm(now+way)}쯤 도착';assert want in p.inner_text('.next'),(want,p.inner_text('.next'))
        # Too late for the opening hours: the reason is said.
        ev("id=>chooseLocation(id)",ids[0]);at(p,'21:30');assert '지금 나서면' in p.inner_text('.next') and p.locator('.next .warn').count()
        ev("chooseLocation('')");at(p,hm(rows[0]+5))
        # Tired: a second tap applies it, the places dropped are named first, and undo restores everything.
        grid=ev("[...document.querySelectorAll('.now button')].map(b=>{const r=b.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y)]})")
        assert len(grid)==4 and len({x for x,_ in grid})==2 and len({y for _,y in grid})==2,grid
        before=ev("JSON.stringify([plan,days,progress,schedule(recommend().stops).rows.map(r=>r.arrive)])")
        for way,keep in (('next',2),('home',1)):
            p.click('.now [data-tired]');text=p.inner_text('dialog')
            for id in ids[keep:]:assert ev('id=>name(db[id])',id) in text,(way,id)
            assert ev("JSON.stringify([plan,days,progress,schedule(recommend().stops).rows.map(r=>r.arrive)])")==before
            p.click(f'dialog [data-tired={way}]')
            assert ev('recommend().stops.map(p=>p.id)')==ids[:keep] and ev('schedule(recommend().stops).rows.map(r=>r.arrive)')==rows[:keep] and ev('view')==3
            if way=='home':assert p.locator('.next a.primary').count()
            p.click('.tripcard [data-undo]');assert ev("JSON.stringify([plan,days,progress,schedule(recommend().stops).rows.map(r=>r.arrive)])")==before
            p.click('nav [data-tab="3"]')
        p.click('.now [data-tired]');assert p.locator('dialog [data-directory=medical]').count();p.click('dialog [data-tired=rest]')
        assert p.locator('dialog [data-need=r][aria-pressed=true]').count() and p.locator('dialog .sosRow').count();p.click('dialog [data-close]')
        # The moved start goes along in a link and a backup, and older data without it still opens.
        ev("revise({from:'10:10'})");link=ev('shareUrl()');assert '10%3A10' in link
        assert ev("JSON.parse(parseBackup(JSON.stringify(makeBackup()))['tabion.v1']).plan.from")=='10:10' and ev("restore({start:'10:00'}).from")=='' and ev("restore({from:'25:00'}).from")=='';done(p)
        # Before the trip: at most three facts to check again on the day, each with somewhere to go.
        p=visit(b,'09:00','2027-06-15');p.click('[data-start]');p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]')
        p.fill('#tripStart','2027-06-16');p.click('[data-next-question]');p.click('[data-next-question]');p.wait_for_selector('.tripcard')
        box=p.locator('.tripcard section:has-text("가기 전에 확인할 것")');n=box.locator('li').count();assert 1<=n<=3 and box.locator('li :is(a,button)').count()==n;done(p)
        b.close()

def screens(lang):
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        for width in (320,390):
            p=visit(b,'11:30',width=width,lang=lang);answer(p,1,'hakatagreen');ev=p.evaluate;fits(p,(lang,width,'home'))
            p.click('.now [data-tired]');fits(p,(lang,width,'tired'));p.click('dialog [data-close]')
            for id in ev("[baseOf().id,Object.values(db).find(p=>p.address).id,Object.values(db).find(p=>!p.address).id,evidence.restaurants[0].id]"):
                ev("id=>{const f=evidence.restaurants.find(f=>f.id===id);f?mealDetails(id):show(byId(id))}",id);p.click(f'dialog [data-show="{id}"]')
                card=p.locator('.showcard');box=card.bounding_box();assert box['height']>=600,(id,box)
                want=ev("id=>{const f=evidence.restaurants.find(f=>f.id===id),q=byId(f?f.parent:id);return [(f||q).names[0],q.address||tr('住所未確認|주소 미확인|Address not verified|地址未确认')]}",id)
                assert all(w in card.inner_text() for w in want),(id,want);fits(p,(lang,width,id));p.click('dialog [data-close]')
            ev('desk(lostCard)');text=p.inner_text('.showcard');stay=ev('baseOf().names[0]');assert stay in text and not any(c.isdigit() for c in text.replace(stay,''));fits(p,(lang,width,'lost'));p.click('dialog [data-close]')
            at(p,'21:30');fits(p,(lang,width,'over'));ev("revise({from:'21:30'});render()");assert not ev('recommend().stops.length');fits(p,(lang,width,'empty'));done(p)
        b.close()

def offline():
    with sync_playwright() as pw:
        b=pw.chromium.launch();p=visit(b,'11:30',offline=True);answer(p,2,'hakatagreen');p.wait_for_function("cache==='ready'",timeout=60000)
        p.context.set_offline(True);p.reload();p.wait_for_selector('.next');p.click('.now [data-tired]');p.click('dialog [data-tired=next]')
        assert p.evaluate("!navigator.onLine&&recommend().stops.length===1");done(p);b.close()

jobs=[(forty,'11:30'),(forty,'15:30'),(forty,'18:30'),(forty,'21:30'),(edges,),(ending,),(moving,),(offline,)]+[(screens,l) for l in ('ja','ko','en','zh')]
with ThreadPoolExecutor(6) as pool:
    results=[(f[0].__name__,pool.submit(*f)) for f in jobs]
    failed=[(n,r.exception()) for n,r in results if r.exception()]
server.shutdown()
for n,e in failed:print('FAIL',n,''.join(traceback.format_exception(e))[-1500:])
assert not failed
total=sum(r.result() or 0 for _,r in results);assert total==40
print('today: ok',total,'first visits on the day')
