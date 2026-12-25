"""Starting, running late and ending on the day itself. Run from repo root: python tests/today.py"""
import threading,traceback
from concurrent.futures import ThreadPoolExecutor
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from pick import pick_dates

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
# These checks are about today, also late in the evening: today is picked. choose=False takes what the app suggests.
def answer(p,age=2,base='',end='',land='',takeoff='',finish=True,choose=True):
    p.click('[data-start]')
    p.click('.ask label:has(>[name=kids][value="0"])' if age is None else f'.ask label:has(>[name=age][value="{age}"])')
    p.click('[data-next-question]')
    if choose:pick_dates(p,p.evaluate('today'),end or None)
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
                    assert '갈 수 있는 곳이 없어요' in text and p.locator('.tripcard .now [data-sos]').count() and not p.locator('.tripcard [data-portal]').count() and '내일 일정 만들기' in text,case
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
        text=p.inner_text('.next');assert '오늘 일정 시간이 지났어요' in text and '내일 일정 만들기' in text and p.locator('.tripcard .now [data-sos]').count()==1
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
        pick_dates(p,'2027-06-16');p.click('[data-next-question]');p.click('[data-next-question]');p.wait_for_selector('.tripcard')
        box=p.locator('.tripcard section:has-text("가기 전에 확인할 것")');n=box.locator('li').count();assert 1<=n<=3 and box.locator('li :is(a,button)').count()==n;done(p)
        b.close()

# The app's own suggestion: whenever the family first opens it, the first result has somewhere to go.
def opening(time):
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        for age in (0,1,2):
            p=visit(b,time);answer(p,age,choose=False,finish=False);late=p.evaluate('ask.late')
            p.click('[data-back-question]');note=p.inner_text('#calNote');assert late==('내일부터 짤게요' in note) and late==(p.evaluate('plan.date')!=DAY),(time,age,note)
            p.click('[data-next-question]');p.click('[data-next-question]');p.wait_for_selector('.tripcard')
            assert p.evaluate("withPlan(restore(Object.values(days)[0]),()=>recommend().stops.length)")>0,(time,age)
            if time=='21:30':assert late,age
            if time in ('11:30','15:30'):assert not late,(time,age)
            done(p)
        # Today picked on purpose stays today, with the reason and tomorrow on offer.
        if time=='21:30':
            p=visit(b,time);p.click('[data-start]');p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]')
            assert p.locator('.edge').get_attribute('data-pick')=='2027-01-15';p.click(f'[data-pick="{DAY}"]');assert '내일부터' not in p.inner_text('.cal')
            p.select_option('#askBase','okura');p.click('[data-back-question]');p.click('[data-next-question]');assert p.locator('.edge').get_attribute('data-pick')==DAY
            p.click('[data-next-question]');p.click('[data-next-question]');p.wait_for_selector('.tripcard')
            assert p.evaluate('Object.keys(days).join()')==DAY and '갈 수 있는 곳이 없어요' in p.inner_text('.tripcard') and p.locator('.tripcard .primary').inner_text()=='내일 일정 만들기';done(p)
        b.close()

# The dates the family picked are the dates it gets.
def dates():
    with sync_playwright() as pw:
        b=pw.chromium.launch();plus=lambda p,n:p.evaluate('n=>addDays(today,n)',n)
        for first,last,n in ((3,3,1),(3,5,3),(30,43,14),(3,17,14),(3,40,14)):
            p=visit(b,'10:00');p.click('[data-start]');p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]')
            pick_dates(p,plus(p,first),plus(p,last));want=[plus(p,first),plus(p,first+n-1)];shown=lambda:p.evaluate('[plan.date,ask.end]')
            text=p.inner_text('.calHead');assert shown()==want and f'{n}일' in text and p.evaluate('d=>md(d)',want[1]) in text and ('최대 14일' in text)==(last-first>=14),(first,last,text)
            assert p.evaluate("(document.activeElement.dataset.pick)")==want[1]
            p.click('[data-next-question]');p.click('[data-back-question]');assert shown()==want
            p.click('[data-back-question]');p.click('[data-next-question]');assert shown()==want # back to who is going, and on
            for code in ('3','1'):p.click('[data-menu]');p.click('[data-app-settings]');p.select_option('#lang',code);p.click('dialog [data-close]');assert shown()==want
            p.click('[data-next-question]');p.click('[data-next-question]');p.wait_for_selector('.tripcard');keys='Object.keys(days).sort()'
            got=p.evaluate(keys);assert got[0]==want[0] and got[-1]==want[1] and len(got)==n,got
            p.wait_for_function('!settling&&depth()===layers()');p.reload();p.wait_for_selector('.tripcard');assert p.evaluate(keys)==got and not p.locator('.ask').count();done(p)
        # One tap and Next is one day. A tap before the first day starts again. The past and what lies beyond the last date cannot be picked.
        p=visit(b,'10:00');p.click('[data-start]');p.click('.ask label:has(>[name=kids][value="0"])');p.click('[data-next-question]')
        p.click(f'[data-pick="{plus(p,6)}"]');p.click(f'[data-pick="{plus(p,2)}"]');assert p.evaluate('[plan.date,ask.end,ask.open]')==[plus(p,2),plus(p,2),True]
        assert p.locator(f'[data-pick="{plus(p,-1)}"]').is_disabled() and p.locator('[data-week="-28"]').is_disabled()
        ratio=p.evaluate("getComputedStyle(document.querySelector('[data-pick]:disabled')).color");assert ratio=='rgb(91, 102, 115)',ratio
        assert p.evaluate("(()=>{const w=ask.week;ask.week=weekStart(lastDate());render();const x=[document.querySelector('[data-week=\"28\"]').disabled,document.querySelector(`[data-pick=\"${addDays(lastDate(),1)}\"]`)?.disabled??true];ask.week=w;render();return x})()")==[True,True]
        p.click(f'[data-pick="{plus(p,2)}"]');assert not p.evaluate('ask.open') # the same day twice: one day
        # Keyboard only, across the edge of the four weeks.
        p.focus('.calGrid [tabindex="0"]');assert p.evaluate('document.activeElement.dataset.pick')==plus(p,2)
        for key in ['ArrowLeft']*5:p.keyboard.press(key)
        assert p.evaluate('document.activeElement.dataset.pick')==DAY # not into the past
        for key in ['ArrowDown']*5+['ArrowRight']:p.keyboard.press(key)
        assert p.evaluate('document.activeElement.dataset.pick')==plus(p,36) and p.locator('.calGrid [tabindex="0"]').count()==1
        p.keyboard.press('Enter');p.keyboard.press('ArrowRight');p.keyboard.press('Enter')
        names=p.locator('.edge').evaluate_all('l=>l.map(b=>b.getAttribute("aria-label"))');assert '시작' in names[0] and '끝' in names[-1] and '(' in names[0],names
        want=p.evaluate('[plan.date,ask.end]');assert want==[plus(p,36),plus(p,37)];p.click('[data-next-question]');p.click('[data-next-question]');p.wait_for_selector('.tripcard')
        assert p.evaluate('[Object.keys(days).sort()[0],Object.keys(days).sort().at(-1),plan.kids]')==[*want,False];done(p)
        # Midnight on question 2: what was picked for a later day stays.
        p=visit(b,'23:58');answer(p,2,choose=False,finish=False);p.click('[data-back-question]');pick_dates(p,'2027-01-16','2027-01-18');at(p,'00:01','2027-01-15')
        p.evaluate('refreshDay()');assert p.evaluate('[plan.date,ask.end,today]')==['2027-01-16','2027-01-18','2027-01-15'];done(p)
        b.close()

# A favourite activity goes to every day of the trip and never costs a day its visits.
def likes(age):
    with sync_playwright() as pw:
        b=pw.chromium.launch();plain=None
        for key in ('any','play','park','art','sea','rain'):
            p=visit(b,'09:00');answer(p,age,'hakatagreen',end='2027-01-16',finish=False)
            assert p.locator('[name=interest]').count()==6 and p.locator('[name=interest]:checked').input_value()=='any'
            if key!='any':p.click(f'.ask label:has(>[value="{key}"])')
            p.click('[data-next-question]');p.wait_for_selector('.tripcard');got=p.evaluate("Object.values(days).map(d=>[d.interest,(d.kept||[]).length])")
            if key=='any':plain=got
            assert len(got)==3 and all(n or not m for (_,n),(_,m) in zip(got,plain)) and all(i in (key,'any') for i,_ in got),(key,got)
            done(p)
        # A day the activity would leave empty is planned as a mix, and says so.
        p=visit(b,'09:00');answer(p,age,'hakatagreen',end='2027-01-16',finish=False);p.click('.ask label:has(>[value="sea"])')
        p.evaluate("()=>{const real=recommend;recommend=()=>plan.interest==='sea'&&plan.date==='2027-01-15'?{...real(),stops:[]}:real()}")
        p.click('[data-next-question]');p.wait_for_selector('.tripcard');assert p.evaluate("Object.values(days).map(d=>d.interest)")==['sea','any','sea'] and p.evaluate("days['2027-01-15'].kept.length")
        assert '1월 15일' in p.inner_text('#status') and '골고루' in p.inner_text('#status');done(p);b.close()

# A second tap meant for the screen just replaced does nothing on the new one. The keyboard is not slowed.
def twice():
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        for gap in (80,200,350):
            p=visit(b,'11:30')
            def double(sel):
                p.click(sel,trial=True);box=p.locator(sel).bounding_box();x,y=box['x']+box['width']/2,box['y']+box['height']/2
                # Both taps are timed inside the page, so a busy machine cannot stretch the gap. elementFromPoint honours pointer-events.
                p.evaluate("([x,y,gap])=>new Promise(end=>{const tap=()=>document.elementFromPoint(x,y)?.click();tap();setTimeout(()=>{tap();end()},gap)})",[x,y,gap]);p.wait_for_timeout(100)
            double('[data-start]');assert p.evaluate("[ask.step,!!document.querySelector('.ask [name=age]:checked')]")==[1,False],gap
            p.click('.ask label:has(>[name=age][value="1"])')
            for step in (2,3):double('[data-next-question]');assert p.evaluate('ask.step')==step,(gap,step)
            double('[data-next-question]');p.wait_for_selector('.tripcard');assert p.evaluate('view')==3,gap;done(p)
        p=visit(b,'11:30');p.click('[data-start]');p.click('.ask label:has(>[name=age][value="1"])')
        for step in (2,3):p.press('[data-next-question]','Enter',timeout=2000);assert p.evaluate('ask.step')==step
        # Two quick taps on "Running late" only shift the schedule once, both before leaving and at a stop.
        p.click('[data-next-question]');p.wait_for_selector('.tripcard')
        before=p.evaluate('mins(startOf())')
        p.evaluate("()=>{const b=document.querySelector('[data-delay]');b.click();b.click()}")
        assert p.evaluate('mins(startOf())')==before+15
        p.evaluate("()=>{setHere(recommend().stops[0].id);render()}")
        p.evaluate("()=>{const b=document.querySelector('[data-delay]');b.click();b.click()}")
        assert p.evaluate('plan.delays[recommend().stops[0].id]')==15
        done(p);b.close()

def screens(lang):
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        for width in (320,390):
            p=visit(b,'11:30',width=width,lang=lang);answer(p,1,'hakatagreen');ev=p.evaluate;fits(p,(lang,width,'home'))
            p.click('.now [data-tired]');fits(p,(lang,width,'tired'));p.click('dialog [data-close]')
            for id in ev("[baseOf().id,Object.values(db).find(p=>p.address).id,(db.tower.address='','tower'),evidence.restaurants[0].id]"):
                ev("id=>{const f=evidence.restaurants.find(f=>f.id===id);f?mealDetails(id):show(byId(id))}",id);p.click(f'dialog [data-show="{id}"]')
                card=p.locator('.showcard');box=card.bounding_box();assert box['height']>=600,(id,box)
                want=ev("id=>{const f=evidence.restaurants.find(f=>f.id===id),q=byId(f?f.parent:id);return [(f||q).names[0],q.address||'住所未確認']}",id)
                assert all(w in card.inner_text() for w in want),(id,want);fits(p,(lang,width,id));p.click('dialog [data-close]')
            ev('desk(lostCard)');text=p.inner_text('.showcard');stay=ev('baseOf().names[0]');assert stay in text and not any(c.isdigit() for c in text.replace(stay,''));fits(p,(lang,width,'lost'));p.click('dialog [data-close]')
            at(p,'21:30');fits(p,(lang,width,'over'));ev("revise({from:'21:30'});render()");assert not ev('recommend().stops.length');fits(p,(lang,width,'empty'));done(p)
        b.close()

def offline():
    with sync_playwright() as pw:
        b=pw.chromium.launch();p=visit(b,'11:30',offline=True);answer(p,2,'hakatagreen');p.wait_for_function("cache==='ready'",timeout=60000)
        p.context.set_offline(True);p.reload();p.wait_for_selector('.next');p.click('.now [data-tired]');p.click('dialog [data-tired=next]')
        assert p.evaluate("!navigator.onLine&&recommend().stops.length===1");done(p);b.close()

# Every screen and dialog, as text. Names of places are taken out first: "어린이" in a name stays.
CHILD={'ko':'수유|기저귀|분유|이유식|유모차|아기|아이|어린이|아동|놀이터|놀이방|젖병|물티슈|육아|자녀|미취학|초등|중학|영유아|키즈',
 'ja':'授乳|おむつ|ミルク|離乳|ベビー|赤ちゃん|子ども|子供|キッズ|お子|こども|乳幼児|未就学|小学|中学|遊び場|おしりふき|調乳',
 'en':r'\b(nursing|diapers?|nappy|changing table|formula|bab(y|ies)|child(ren)?|kids?|strollers?|crib|playgrounds?|wipes|toddlers?|infants?|preschool)',
 'zh':'哺乳|喂奶|尿布|奶粉|辅食|婴|儿童|孩子|游乐场|湿巾|亲子|学龄|小学'}
READ='''([re,where])=>{const root=dialog.open?dialog:document.body
 root.querySelectorAll('details').forEach(d=>d.open=true)
 const names=[...Object.values(db),...lodgings,...evidence.restaurants,...seats,...playgrounds].flatMap(p=>[...p.names||[],p.name,p.names&&name(p)]).filter(s=>typeof s==="string"&&s).sort((a,b)=>b.length-a.length)
 let text=root.innerText+'\\n'+[...root.querySelectorAll('option,[placeholder],[aria-label]')].filter(e=>e.tagName!=='OPTION'||e.closest('select').checkVisibility()).map(e=>e.tagName==='OPTION'?e.text:e.getAttribute('placeholder')||e.getAttribute('aria-label')).join('\\n')
 for(const n of names)text=text.split(n).join('·')
 // The switch itself and the words for travelling without children say "아이" on purpose.
 for(const s of [soloLabel,'子どもと|아이와 함께|With kids|带孩子','子どもと|아이와 함께|With kids|带儿童',appTitle])text=text.split(tr(s)).join('·')
 return [...new Set(text.split('\\n').filter(line=>new RegExp(re,'i').test(line)).map(line=>where+' :: '+line.trim().slice(0,90)))]}'''
def child_words(p,lang):
    found=[]
    def read(where):found.extend(p.evaluate(READ,[CHILD[lang],where]))
    def open(where,js):
        p.evaluate("()=>{if(dialog.open)dialog.close();statusMessage('')}");p.evaluate(js);p.wait_for_timeout(20);p.evaluate("statusMessage('')");read(where)
    for v in (0,1,2,3):open(f'view {v}',f"view={v};category='all';searchTerm='';filter='all';render()")
    for c in p.evaluate('Object.keys(categories)'):
        open('find '+c,f"view=1;category='{c}';searchTerm='';filter='all';render()")
    open('nothing',"view=1;category='all';searchTerm='zzzz';render()")
    for tab in ('place','note','day','pack'):open('saved '+tab,f"view=2;plTab='{tab}';render()")
    for id in p.evaluate("Object.keys(db).concat(lodgings.map(h=>h.id)).filter(id=>!kidsOnly(byId(id)))"):open('place '+id,f"view=3;render();show(byId('{id}'))")
    for id in p.evaluate("evidence.restaurants.filter(f=>!(f.parent&&kidsOnly(byId(f.parent)))).map(f=>f.id)"):open('meal '+id,f"view=3;render();mealDetails('{id}')")
    open('sos',"view=3;render();sos={need:'',message:''};sosView()")
    for need in p.locator('dialog [data-need]').evaluate_all('els=>els.map(e=>e.dataset.need)'):
        if need not in ('rain','finish','home'):open('sos '+need,f"view=3;render();sos={{need:'{need}',message:''}};sosView()")
    for name,js in (('tired','tiredView()'),('days','dayPanel={confirm:null};daysView()'),('conditions','settingsView()'),('settings','appSettings()'),('menu','openMenu()'),('cards','desk(0)')):
        open(name,'view=3;render();'+js)
    p.evaluate("()=>{if(dialog.open)dialog.close()}")
    return found
# Without children no screen or dialog words anything for a child; the data is kept and comes back with children.
def adults(lang):
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        p=visit(b,'11:30',lang=lang);answer(p,None,'hakatagreen');ev=p.evaluate
        found=child_words(p,lang);assert not found,found[:12]
        # A need typed by hand is still found, and a plan saved as feeding and rest is still read.
        ev("view=1;category='all';filter='all';searchTerm=tr('授乳室|수유실|nursing room|哺乳室');render()");assert p.locator('.list .place').count()
        ev("planner.items={[plan.date]:[{id:'x1',title:'memo',cat:'care',time:'',memo:'',done:false}]};plDate=plan.date;view=2;plTab='day';render()");assert p.locator('.plBody b').inner_text()=='memo'
        chips="view=1;category='all';filter='all';searchTerm='zzzz';render()"
        ev(chips);assert p.locator('main .empty [data-say]').count()==3
        ev("plan={...plan,...kidsStart()};persist()");ev(chips);assert p.locator('main .empty [data-say]').count()==11
        ev("view=3;render();show(byId('okura'))");assert ev("tr(labels.crib)") in p.inner_text('dialog')
        ev("dialog.close();mealDetails('hakata-soupstocktokyo')");assert ev("tr(evidence.restaurants.find(f=>f.id==='hakata-soupstocktokyo').note)") in p.inner_text('dialog')
        done(p);b.close()

# Small things that read wrong: undo leaves the screen, an answer stays out of sight, a nap with nothing to do is listed.
def awkward():
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        p=visit(b,'11:30');answer(p,1,'hakatagreen');ev=p.evaluate;bad=[]
        def check(ok,what):
            if not ok:bad.append(what)
        ev("()=>{view=3;render();revise({rain:true});render()}");p.click('#status [data-undo]');check(ev('view')==3,'undo left the screen');ev("()=>{view=3;render()}")
        p.click('.now [data-sos]');p.click('dialog [data-need=shop]')
        check(ev("(()=>{const e=dialog.querySelector('.sosResult');if(!e)return false;const r=e.getBoundingClientRect();return document.activeElement===e&&r.top>=0&&r.top<innerHeight/2&&!!e.getAttribute('aria-label')})()"),'answer not in view')
        p.click('dialog [data-close]')
        ev("()=>{plan={...plan,base:'',napMin:90,napAt:'13:00'};persist();view=3;render()}")
        assert ev("schedule(recommend().stops).events.some(e=>e.type==='nap'&&e.status==='ok'&&e.mode!=='stroller')")
        check(ev("tr('お昼寝の時間と重なりません|낮잠 시간과 겹치지 않아요|Clear of nap time')") not in p.inner_text('main'),'nap with nothing to do is listed')
        # Times that did not move are not reported as new, and a delay the plan absorbs says why.
        said=ev("(()=>{remember();before.times=before.times.map((t,i)=>i?t:t-1);return changeText()})()");check('→' not in said,'same end shown as new: '+said)
        said=ev("(()=>{remember();before.start='00:00';return changeText()})()");check('여유가 있어서' in said,'no reason: '+said)
        ev("show(byId('urgent'))");check(p.inner_text('dialog').count('현장에서 확인하세요')==1,'explanation repeated')
        # A sheet for a driver without an address is still in Japanese.
        ev("()=>{dialog.close();db.tower.address='';showCard('tower')}");check('住所未確認' in p.inner_text('dialog'),'driver sheet not in Japanese')
        # The map picture has no names, so stations from the data are written on it.
        ev("()=>{view=1;findMap=true;render()}");p.wait_for_function("!!map");ev("()=>{map.setView(db.hakata.point,14,{animate:false})}")
        check(any(t.endswith('역') for t in p.locator('#map .station').all_inner_texts()),'no station names on the map')
        # A button keeps its words whole on a narrow phone.
        broken="""s=>[...document.querySelectorAll(s)].filter(b=>{const w=document.createTreeWalker(b,4);let n;while(n=w.nextNode())for(const m of n.data.matchAll(/[A-Za-z\u30a0-\u30ff\u3040-\u309f\u4e00-\u9fff]+/g)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);if(r.getClientRects().length>1)return true}return false}).map(b=>b.textContent.trim())"""
        for lang,selector,view in (('en','.from button',"view=1;category='all';filter='all';findMap=false;render()"),('ja','.now button',"view=3;render()")):
            q=visit(b,'11:30',width=320,lang=lang,offline=True);answer(q,1,'hakatagreen');q.evaluate('()=>{'+view+'}')
            assert q.locator(selector).count();words=q.evaluate(broken,selector);check(not words,'broken words '+str(words));done(q)
        # Nor is a phone number split over two lines.
        q=visit(b,'11:30',width=320,lang='ko',offline=True);answer(q,1,'hakatagreen');q.evaluate("()=>{view=1;category='medical';filter='all';findMap=false;render()}")
        split=q.evaluate("[...document.querySelectorAll('a[href^=tel]')].filter(a=>{const r=document.createRange();r.selectNodeContents(a);return new Set([...r.getClientRects()].map(x=>Math.round(x.top))).size>1}).map(a=>a.textContent)");check(not split,'split numbers '+str(split));done(q)
        assert not bad,bad
        done(p);b.close()

jobs=[(forty,'11:30'),(forty,'15:30'),(forty,'18:30'),(forty,'21:30'),(edges,),(ending,),(moving,),(offline,),(dates,),(twice,),(awkward,)]+[(adults,l) for l in ('ja','ko','en','zh')]+[(opening,t) for t in ('11:30','15:30','18:30','21:30')]+[(likes,a) for a in (0,1,2)]+[(screens,l) for l in ('ja','ko','en','zh')]
with ThreadPoolExecutor(6) as pool:
    results=[(f[0].__name__,pool.submit(*f)) for f in jobs]
    failed=[(n,r.exception()) for n,r in results if r.exception()]
server.shutdown()
for n,e in failed:print('FAIL',n,''.join(traceback.format_exception(e))[-1500:])
assert not failed
total=sum(r.result() or 0 for _,r in results);assert total==40
print('today: ok',total,'first visits on the day')
