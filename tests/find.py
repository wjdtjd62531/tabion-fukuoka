"""Finding a place without a trip: need it now, where to search from, everyday words. Run from repo root: python tests/find.py"""
import os,re,threading,traceback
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
root=f'http://127.0.0.1:{server.server_port}/index.html'
SOS='.welcome [data-sos]'

def visit(b,query='?lang=ko',time='2027-01-14T14:00:00+09:00',width=375,sw='block',at=root,**more):
    c=b.new_context(viewport=dict(width=width,height=760),timezone_id='Asia/Tokyo',service_workers=sw,**more)
    p=c.new_page();p.set_default_timeout(10000);p.errors=[];p.calls=[]
    p.on('pageerror',lambda e:p.errors.append(str(e)))
    p.on('request',lambda r:p.calls.append(r.url) if not r.url.startswith(root[:22]) else None)
    p.clock.set_fixed_time(time);p.goto(at+query);p.wait_for_selector('main h1')
    return p
def back(p):
    p.wait_for_timeout(150);p.evaluate('history.back()');p.wait_for_timeout(300)
def fits(p,where):
    text=p.inner_text('body')
    assert 'undefined' not in text and 'NaN' not in text and 'null' not in text and '|' not in text,where
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('dialog[open]')].every(d=>d.scrollWidth<=d.clientWidth)"),where
def done(p):
    assert not p.errors,p.errors
    assert not p.calls,p.calls # nothing leaves the device
    p.context.close()
def home(p,base='',day=None):
    p.click('[data-start]');p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]')
    if day:pick_dates(p,day)
    if base:p.select_option('#askBase',base)
    p.click('[data-next-question]');p.click('[data-next-question]');p.wait_for_selector('.tripcard')
FOUND="""()=>({shops:[...document.querySelectorAll('.found .sosRow b')].map(x=>x.textContent).length,
 places:[...document.querySelectorAll('.list .open')].map(x=>x.dataset.place),dishes:[...document.querySelectorAll('.found [data-dish]')].map(x=>x.dataset.dish),
 links:[...document.querySelectorAll('.found .sosRow a')].map(a=>decodeURIComponent(a.href)).sort(),text:document.querySelector('main').innerText})"""
def look(p,word):
    p.fill('#findPlace',word);return p.evaluate(FOUND)

def start():
    with sync_playwright() as pw:
        b=getattr(pw,os.getenv('ENGINE','chromium')).launch();p=visit(b);ev=p.evaluate
        assert p.locator('.welcome .primary').count()==1 and p.locator('.welcome [data-start].primary').count()==1
        # Two taps each: nursing rooms, nappy shops, medical help. Nothing is called nearest without a point to search from.
        p.click(SOS);p.click('[data-need=n]')
        assert p.locator('dialog .sosRow [data-place]').count()>10 and '가까운 순' not in re.sub('.*고르면.*','',p.inner_text('dialog'));fits(p,'nursing')
        for gone in ('[data-insert]','[data-finish]','[data-need=finish]','[data-need=home]','[data-settings]'):assert not p.locator('dialog '+gone).count(),gone
        p.click('dialog [data-place]');p.wait_for_selector('.facts')
        for gone in ('[data-append]','[data-build]','[data-focus]','[data-located]','[data-save]','[data-meal]','[data-base]'):assert not p.locator('dialog '+gone).count(),gone
        p.click('[data-sheetback]')
        for need in ('d','r','water','play','toilet','f','rain'):
            p.click(f'[data-need={need}]');assert p.locator('dialog .sosRow').count(),need;fits(p,need)
        assert not ev('plan.rain')
        p.click('[data-need=toilet]');text=p.inner_text('dialog');assert '현장 미확인' in text and '교환대' not in text
        p.click('[data-need=shop]');assert p.locator('dialog .sosRow [data-desk="10"]').count()==10 and '지도에 있는 가게' not in p.inner_text('dialog');fits(p,'shop')
        p.click('dialog .sosRow [data-desk="10"] >> nth=0');assert 'おむつや離乳食' in p.inner_text('.deskcard');p.click('[data-sheetback]')
        assert p.locator('dialog [data-need=shop][aria-pressed=true]').count()
        p.click('dialog [data-directory=medical]')
        assert p.locator('.list .open').count()==7 and p.locator('main a[href="tel:119"]').count() and '진료 안내 전화 (24시간)' in p.inner_text('main') and p.locator('main a[href="tel:%237119"]').count();fits(p,'medical')
        back(p);assert p.locator(SOS).count()
        p.click(SOS);p.click('[data-close]');p.click(SOS);back(p);assert not p.locator('dialog[open]').count() and p.locator('.welcome [data-start]').count()
        # The same way in from the menu, in the middle of the questions.
        p.click('[data-start]');p.click('.ask label:has(>[name=age][value="0"])');p.click('[data-next-question]')
        p.click('[data-menu]');p.click('#menu [data-sos]');p.click('dialog [data-directory=all]');p.click('[data-tostart]')
        assert '2 / 3' in p.inner_text('.ask') and ev('plan.age')==0
        p.wait_for_timeout(700);assert ev('history.state.depth')==2
        assert ev("localStorage.getItem('tabion.v1')") is None and not ev('Object.keys(days).length');done(p)
        # A shared trip is still waiting after looking around.
        p=visit(b,'?lang=ko#p='+'%7B%22date%22%3A%222027-01-15%22%2C%22stops%22%3A%5B%22ohori%22%5D%7D')
        p.click('[data-menu]');p.click('#menu [data-sos]');p.click('[data-need=n]');p.click('[data-close]');p.wait_for_timeout(200)
        assert p.evaluate('!!incoming') and '#p=' in p.url
        p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]');p.wait_for_selector('[data-sharedapply]');done(p)
        # Late at night the lists still show places, and say that nothing is open.
        p=visit(b,time='2027-01-14T23:40:00+09:00');p.click(SOS);p.click('[data-need=f]')
        assert p.locator('dialog .sosRow').count()==3 and '이용시간을 확인' in p.inner_text('dialog');done(p)
        # Half past nine in the evening: what may still be open comes first and can be checked, what is closed is folded away with its next opening.
        for query in ('?lang=ko&hotel=hakatagreen','?lang=ko'):
            p=visit(b,query,time='2027-01-14T21:30:00+09:00');ev=p.evaluate;p.click(SOS)
            for need in ('n','d','r','water','s'):
                if not p.locator(f'[data-need={need}]').count():continue
                p.click(f'[data-need={need}]');top=p.locator('dialog .sosRow:not(.more *):has(>[data-place])');box=p.locator('dialog .more')
                assert top.count() and not p.locator('dialog .more[open]').count(),need
                for r in top.all():
                    text=r.inner_text();assert ('열림' in text or '시간 확인 필요' in text) and '닫힘' not in text and '길찾기' in text,text
                    if '시간 확인 필요' in text:assert r.locator('.sosLinks a',has_text='운영 시간 확인').count() or not ev("id=>db[id].urls.length",r.locator('[data-place]').get_attribute('data-place')),text
                p.click('dialog .more summary');fits(p,('night',need))
                for r in box.locator('.sosRow').all():
                    text=r.inner_text();assert '닫힘' in text and '길찾기' not in text,text
            # A closed place says so before the way there, and offers what can be used now.
            p.click('[data-need=n]');p.click('dialog .more summary');p.locator('dialog .more [data-place="hakata"]').click();text=p.inner_text('dialog')
            assert '지금 가면 닫혀 있어요. 내일 10:00에 열어요' in text and p.locator('dialog .sheetFoot a',has_text='길찾기').count() and p.locator('dialog .primary').count()==1
            p.click('dialog .sheetFoot [data-sos]');assert p.locator('[data-need=n][aria-pressed=true]').count() and not p.locator('[data-sheetback]').count();done(p)
        # The next opening is today before opening, and skips closing days.
        p=visit(b,time='2027-01-14T08:00:00+09:00');ev=p.evaluate
        assert ev("opensAt(db.hakata,visitNow(db.hakata,0))")=='오늘 10:00에 열어요' and ev("(()=>{show(db.hakata);return !dialog.querySelector('[data-sos]')&&dialog.querySelectorAll('a.primary').length})()")==1
        assert ev("Object.values(db).every(p=>{const v=visitNow(p,0);if(v.state!=='closed')return true;for(let i=0;i<=7;i++){const d=addDays(v.date,i),x=dayInfo(p,d),w=!x.blocked&&x.windows.find(([a])=>i||a>v.at);if(w)return x.status!=='scheduled'?opensAt(p,v)==='':opensAt(p,v).includes(clock(w[0]))}return opensAt(p,v)===''})");done(p)
        # Shops that are open come before closer ones that are not.
        p=visit(b,'?lang=ko&hotel=hakatagreen',time='2027-01-14T22:30:00+09:00');p.click(SOS);p.click('[data-need=shop]');text=p.inner_text('dialog').split('재고와')[0]
        assert text.count('· 영업 중')>=2 and ('영업 시간 아님' not in text or text.index('· 영업 중')<text.index('영업 시간 아님'));done(p)
        # A day the shop page calls closed.
        p=visit(b,time='2027-01-01T14:00:00+09:00');p.click(SOS);p.click('[data-need=shop]')
        assert p.inner_text('dialog').count('오늘 · 휴업')==2;done(p)
        # In the Find list, places already closed right now today show the closed badge; before opening or on another date they show hours.
        p=visit(b,time='2027-01-14T21:30:00+09:00');p.click(SOS);p.click('dialog [data-directory=all]')
        p.fill('#findPlace','하카타시티');assert '닫힘' in p.locator('.list .place').first.inner_text()
        p.evaluate("entered=true;plan.date='2027-01-15';render()");assert '닫힘' not in p.locator('.list .place').first.inner_text() and '10:00–20:00' in p.locator('.list .place').first.inner_text();done(p)
        p=visit(b,time='2027-01-14T08:00:00+09:00');p.click(SOS);p.click('dialog [data-directory=all]')
        p.fill('#findPlace','하카타시티');assert '닫힘' not in p.locator('.list .place').first.inner_text() and '10:00–20:00' in p.locator('.list .place').first.inner_text();done(p)
        b.close()

# Places on home are ordered from the same point as the search, and only called nearest when there is one.
def discover():
    with sync_playwright() as pw:
        b=getattr(pw,os.getenv('ENGINE','chromium')).launch();p=visit(b);ev=p.evaluate;home(p)
        near="(()=>{const s=document.querySelector('.posters').parentElement;return [s.textContent.includes('· 가까운 순'),!!s.querySelector('[data-near]')]})()"
        shown="[...document.querySelectorAll('.posters [data-place]')].map(e=>e.dataset.place).filter((x,i,a)=>a.indexOf(x)===i)"
        assert ev('nearPoint()') is None and ev(near)==[False,True] and len(ev(shown))==4
        ev("near='metro367';render()");got=ev(shown)
        assert ev(near)==[True,False] and ev("ids=>ids.map(id=>distance(nearPoint(),db[id])).every((m,i,a)=>!i||a[i-1]<=m)",got),got
        done(p);b.close()

def point():
    with sync_playwright() as pw:
        b=getattr(pw,os.getenv('ENGINE','chromium')).launch();p=visit(b,geolocation=dict(latitude=33.5902,longitude=130.3988),permissions=['geolocation']);ev=p.evaluate
        ev("()=>{window.asked=0;const g=navigator.geolocation.getCurrentPosition.bind(navigator.geolocation);navigator.geolocation.getCurrentPosition=(...a)=>{asked++;return g(...a)}}")
        p.click(SOS);groups=p.locator('dialog [data-here] optgroup').evaluate_all('l=>l.map(o=>o.label)')
        assert groups==['숙소','역·공항·항구','그 밖의 등록 장소'],groups
        p.click('[data-need=n]');p.select_option('dialog [data-here]','metro367')
        near=p.locator('.sosRow>[data-place]').evaluate_all('l=>l.map(b=>b.dataset.place)')
        assert near and '가까운 순' in p.inner_text('dialog') and ev("ids=>ids.map(id=>legInfo(db.metro367,db[id]).m).every((m,i,a)=>!i||a[i-1]<=m)",near)
        # A point from the map, only on this device.
        p.click('dialog [data-pickbase]');box=p.locator('#pickMap').bounding_box();assert box['height']>=240 and ev("getComputedStyle(document.querySelector('#pickMap'),'::after').width")=='24px';ev('picker.panBy([60,40],{animate:false})');coords=p.inner_text('#coords');p.click('[data-setpoint]')
        assert p.locator('[data-need=n][aria-pressed=true]').count() and '지도에서 고른 위치' in p.locator('dialog [data-here] option:checked').text_content() and ev('near')=='pin:'+coords
        assert ev('plan.base')=='' and coords.split(',')[0] not in ev('shareUrl()') and not ev("JSON.stringify(localStorage).includes('pin:')");fits(p,'pin')
        for need in ('shop','toilet','r','water'):p.click(f'[data-need={need}]');assert p.locator('dialog .sosRow').count(),need
        p.click('[data-need=shop]');text=p.inner_text('dialog');assert text.index('공식 매장 안내로 확인한 곳')<text.index('지도에 있는 가게 (판매 미확인)')
        assert not ev('asked');p.click('dialog [data-gps]');p.wait_for_function("near==='pin:33.59020,130.39880'");assert ev('asked')==1
        p.click('[data-close]');p.click(SOS);assert ev('nearPoint().id')=='pin:33.59020,130.39880'
        p.click('[data-close]');p.wait_for_timeout(700);p.reload();p.wait_for_selector(SOS);assert ev('nearPoint().id')=='pin:33.59020,130.39880' # a dropped tab
        assert ev("localStorage.getItem('tabion.v1')") is None;done(p)
        # Refused, failed or outside the map: the list is still there.
        for deny in ('refused','error','outside'):
            p=visit(b,**(dict(geolocation=dict(latitude=35.68,longitude=139.76),permissions=['geolocation']) if deny=='outside' else {}));ev=p.evaluate
            if deny=='error':ev("()=>{navigator.geolocation.getCurrentPosition=(ok,no)=>no({code:3})}")
            p.click(SOS);p.click('dialog [data-gps]');p.wait_for_function("/목록에서/.test(document.querySelector('#candidates')?.textContent)")
            assert ev('nearPoint()') is None and p.locator('dialog [data-gps]').is_enabled();p.select_option('dialog [data-here]','miyako');assert ev('nearPoint().id')=='miyako';done(p)
        # A stay in the link is where the search starts, and it can be changed. A made-up one is ignored.
        p=visit(b,'?lang=ko&hotel=hilton');p.click(SOS);assert p.input_value('dialog [data-here]')=='hilton';p.select_option('dialog [data-here]','okura')
        assert p.evaluate("nearPoint().id==='okura'&&plan.base==='hilton'");done(p)
        p=visit(b,'?lang=ko&hotel=nowhere');p.click(SOS);assert p.evaluate('nearPoint()') is None;done(p)
        # With a trip: a stay or a map point changes the search only. A listed place is still where the family is today.
        p=visit(b);ev=p.evaluate;home(p,'hakatagreen');before=ev("localStorage.getItem('tabion.v1')")
        p.click('.now [data-sos]');p.select_option('dialog [data-here]','okura');p.click('dialog [data-pickbase]');p.click('[data-setpoint]')
        for need in ('n','shop','toilet'):p.click(f'[data-need={need}]');assert p.locator('dialog .sosRow').count()
        p.click('[data-close]');p.click('nav [data-tab="1"]');assert '지도에서 고른 위치 · 가까운 순' in p.inner_text('.from')
        look(p,'기저귀');look(p,'돈가스');assert ev("localStorage.getItem('tabion.v1')")==before
        point=ev('near.slice(4).split(",")[0]');assert point not in ev('shareUrl()') and point not in ev('JSON.stringify(makeBackup())')
        p.click('.from [data-near]');p.select_option('dialog [data-here]','tower');assert ev("near===''&&nearPoint()===db.tower&&dayProgress().here==='tower'")
        p.select_option('#category','all');done(p)
        # A trip with nothing left to visit opens the same sheet, and no suggested place is taken for where they are.
        p=visit(b,time='2027-01-14T21:30:00+09:00');home(p,day='2027-01-14');assert not p.evaluate('recommend().stops.length')
        p.click('.now [data-sos]');p.click('[data-need=n]');assert p.locator('dialog .sosRow').count() and p.evaluate('nearPoint()') is None and not p.locator('[data-need=finish]').count();done(p)
        b.close()

def words():
    with sync_playwright() as pw:
        b=getattr(pw,os.getenv('ENGINE','chromium')).launch();p=visit(b);ev=p.evaluate;p.click(SOS);p.click('dialog [data-directory=all]')
        same=lambda list_:[look(p,w) for w in list_]
        key=lambda r:(r['shops'],r['places'],r['dishes'],r['links'])
        rows=[('기저귀','おむつ','diapers','尿布'),('분유','ミルク','formula','奶粉'),('물티슈','おしりふき','wipes','湿巾'),('수유실','授乳室','nursing room','母婴室'),('기저귀 교환','おむつ替え','changing table','换尿布'),
         ('온수','お湯','hot water','热水'),('이유식','離乳食','baby food','辅食'),('화장실','トイレ','toilet','厕所'),('놀이터','遊び場','playground','游乐场'),('쉴 곳','休憩','rest area','休息'),('병원','病院','hospital','医院'),
         ('쓰루하','ツルハ','Tsuruha','鹤羽'),('아카짱혼포','アカチャンホンポ','Akachan Honpo','阿卡将'),('돈가스','とんかつ','tonkatsu','炸猪排')]
        for ko,*rest in rows:
            first=look(p,ko);print(ko,'| shops+spots',first['shops'],'| places',len(first['places']),'| branches',first['dishes'],flush=True)
            assert first['shops'] or first['places'] or first['dishes'],ko
            for w in rest:assert key(look(p,w))==key(first),(ko,w)
        for i in range(4):
            ev('i=>{lang=i;render()}',i)
            for row in rows:
                r=look(p,row[(1,0,2,3)[i]]);assert r['shops'] or r['places'] or r['dishes'],row;fits(p,(i,row))
            look(p,'zzzz');assert p.locator('[data-say]').count()==11 and p.locator('[data-near]').count();fits(p,(i,'none'))
        ev('lang=1;render()')
        r=look(p,'기저귀');assert '살 곳' in r['text'] and '갈 곳' in r['text'] and ev("[...document.querySelectorAll('.list .open')].every(o=>level(byId(o.dataset.place),'d')>0)")
        r=look(p,'기저귀 교환');assert '살 곳' not in r['text'] and r['places']
        assert ev("[...document.querySelectorAll('.list .open')].length") and look(p,'쓰루하')['text'].count('쓰루하 드러그')==3
        r=look(p,'아카짱혼포');assert r['shops']==1 and '재고와 사이즈는 확인하지 않았어요' in r['text'] and '확인 2026-12-23' in r['text']
        r=look(p,'수프스톡도쿄');assert sorted(r['dishes'])==['hakata-soupstocktokyo','tenchika-soupstock'] and 'JR 하카타시티 · AMU B1F' in r['text'] and '텐진 지하상가 · 11번가(11番街)' in r['text']
        r=look(p,'아이쿠루');assert r['places']==['aikuru'] ;r=look(p,'담화');assert '가져온 음식을 먹는 곳' in r['text'] and '주문하는 식당' not in r['text']
        r=look(p,'돈가스');assert r['dishes']==['hakata-kurokatsutei'] and '주문하는 식당' in r['text']
        r=look(p,'이유식');assert set(r['places'])=={'museum','marine','science','aikuru','anpan','kidzania'} and p.locator('.found [data-desk="8"]').count()==1
        r=look(p,'온수');assert '아뮤플라자 하카타 · 분유용 온수' in r['text'] or p.locator('[data-page="1"]').count()
        assert look(p,'restaurant')['shops']==0 and look(p,'하카타역')['places']
        # Suggestions, details and back keep the words, filters and place on the page.
        look(p,'zzzz');p.click('[data-say="수유실"]');assert p.input_value('#findPlace')=='수유실' and p.locator('.list .open').count()
        p.click('.chips [data-filter=d]');p.locator('.list .open').nth(5).click();p.wait_for_selector('dialog[open]');y=ev('scrollY');assert y>0;back(p)
        assert not p.locator('dialog[open]').count() and p.input_value('#findPlace')=='수유실' and p.locator('[data-filter=d][aria-pressed=true]').count() and ev('scrollY')==y
        p.click('.from [data-near]');p.select_option('dialog [data-here]','miyako');assert p.input_value('#findPlace')=='수유실' and '가까운 순' in p.inner_text('.from')
        # Letters are not broken up while they are composed.
        cdp=p.context.new_cdp_session(p) if os.getenv('ENGINE','chromium')=='chromium' else None # composing can only be driven in Chromium
        for steps,text in () if not cdp else ((['ㄱ','기','깆','기저','기젂','기저귀'],'기저귀'),(['お','おm','おむ','おむつ'],'おむつ')):
            p.fill('#findPlace','');p.focus('#findPlace')
            for s in steps:cdp.send('Input.imeSetComposition',dict(text=s,selectionStart=len(s),selectionEnd=len(s)));assert p.input_value('#findPlace')==s
            cdp.send('Input.insertText',dict(text=text));assert p.input_value('#findPlace')==text and p.locator('.found .sosRow').count(),text
        assert ev("localStorage.getItem('tabion.v1')") is None;done(p)
        # Without children the words still work and the card asked for is the one that opens.
        p=visit(b);p.click('[data-start]');p.click('.ask label:has(>[name=kids][value="0"])');p.click('[data-menu]');p.click('#menu [data-sos]')
        assert not p.locator('dialog :is([data-need=n],[data-need=shop],[data-need=water])').count() and p.locator('dialog [data-need=toilet]').count()
        p.click('dialog [data-directory=all]');assert look(p,'화장실')['shops'] and look(p,'기저귀')['shops']
        p.click('.found [data-desk="10"] >> nth=0');assert 'おむつや離乳食' in p.inner_text('.deskcard');done(p)
        b.close()

def offline():
    with sync_playwright() as pw:
        b=getattr(pw,os.getenv('ENGINE','chromium')).launch();own=Server(('127.0.0.1',0),Pages);threading.Thread(target=own.serve_forever,daemon=True).start()
        p=visit(b,sw='allow',at=f'http://127.0.0.1:{own.server_port}/index.html');p.wait_for_function("cache==='ready'",timeout=60000)
        own.shutdown();own.server_close() # WebKit cannot reload under set_offline, so its server goes away too
        if os.getenv('ENGINE','chromium')=='chromium':p.context.set_offline(True)
        p.reload();p.click(SOS)
        for need in ('n','d','water','toilet','shop'):p.click(f'[data-need={need}]');assert p.locator('dialog .sosRow').count(),need
        p.click('dialog [data-desk=""]');assert p.locator('.deskcard').count();p.click('[data-sheetback]')
        p.click('dialog [data-pickbase]');p.wait_for_selector('#pickMap img.leaflet-image-layer');assert p.locator('[data-setpoint]').is_enabled();p.click('[data-setpoint]')
        p.click('dialog [data-directory=medical]');assert p.locator('.list .open').count()==7;p.click('.list .open');assert p.locator('dialog .sheetFoot a').count();p.click('[data-close]')
        assert look(p,'기저귀')['shops'];assert not p.errors,p.errors;b.close()

def names():
    with sync_playwright() as pw:
        b=getattr(pw,os.getenv('ENGINE','chromium')).launch();p=visit(b)
        missing=p.evaluate("""()=>[0,1,2,3].flatMap(l=>{lang=l;return Object.values(db).filter(p=>p.extra?.water?.note?.includes(' · ')&&(!tr(p.extra.water.note).includes(' · ')||l&&l<3&&/[ぁ-んァ-ヶ]/.test(tr(p.extra.water.note)))).map(p=>l+p.id)})""")
        assert not missing,missing
        want={'hakata':['アミュプラザ博多','아뮤플라자 하카타','AMU Plaza Hakata','AMU广场'],'island':['ぐりんぐりん','구린구린','Grin Grin','Grin Grin'],'seinan':['管理事務所','관리사무소','Park office','管理处']}
        for id,l in want.items():
            for i,w in enumerate(l):assert w in p.evaluate('([id,i])=>{lang=i;return tr(db[id].extra.water.note)}',[id,i]),(id,i)
        done(p);b.close()

jobs=[start,point,discover,words,offline,names]
with ThreadPoolExecutor(4) as pool:
    results=[(f.__name__,pool.submit(f)) for f in jobs]
    failed=[(n,r.exception()) for n,r in results if r.exception()]
server.shutdown()
for n,e in failed:print('FAIL',n,''.join(traceback.format_exception(e))[-1500:])
assert not failed
print('find: ok')
