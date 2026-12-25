"""Checking stays against the family's needs. Run from repo root: python tests/stays.py"""
import os, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from pick import pick_dates

class Pages(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

server=ThreadingHTTPServer(('127.0.0.1',0),Pages)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/index.html?lang=ko'

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    p=b.new_page(viewport=dict(width=375,height=845))
    p.set_default_timeout(20000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.clock.set_fixed_time('2026-12-24T01:00:00Z')
    p.goto(url)
    ev=p.evaluate
    p.click('[data-start]')
    # 2-3 years, 2027-01-19..21, no stay.
    p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]')
    pick_dates(p,'2027-01-19','2027-01-21');p.click('[data-next-question]');p.click('[data-next-question]')
    p.click('nav [data-tab="0"]')
    state=lambda:ev('JSON.stringify([localStorage.getItem("tabion.v1"),localStorage.getItem("tabion.bookmarks"),plan,days,undoStack.length])')
    cards=p.locator('main [data-stay]')
    text=lambda:p.inner_text('main')
    close=lambda:p.click('nav [data-tab="0"]')

    before=state()
    p.click('[data-staycheck]')
    assert cards.count()==17
    assert '가격과 빈방은 알려 드리지 않아요' in text()
    assert not any(w in text() for w in ('최고','1위','추천 호텔','짧은 편','긴 편','undefined','NaN'))
    # Listed by area and name, the same whatever the family picks: no order of merit.
    order=lambda:ev('[...document.querySelectorAll("main [data-stay]")].map(a=>a.dataset.stay).join()')
    first=order()
    for key in ('crib','rail','bath'):p.click(f'[data-staycare="{key}"]')
    assert order()==first
    assert '3/3' in p.inner_text('[data-stay="okura"]')
    richmond=p.locator('[data-stay="richmond"]')
    assert '0/3' in richmond.inner_text() and richmond.inner_text().count('미확인')==3
    assert richmond.locator('.stayList a',has_text='공식 사이트에서 확인').count()==3
    assert '확인 2026-12-14' in p.inner_text('[data-stay="okura"]')
    # A place the family wants: time from each stay, with the nap in mind.
    p.select_option('[data-staywish]','tower')
    assert p.locator('main .stayList li',has_text='후쿠오카 타워').count()==17
    assert '낮잠 때' in p.inner_text('[data-stay="okura"]')
    close()
    assert state()==before,'checking changed the plan or the days'
    if os.getenv('SHOT'):
        p.click('[data-staycheck]');p.screenshot(path=os.getenv('SHOT'));close()

    # Collecting and writing down a price stay on the device and come back.
    p.click('[data-staycheck]')
    assert p.locator('[data-staycare="crib"]').get_attribute('aria-pressed')=='true'
    p.click('[data-stay="okura"] [data-keep]');p.fill('[data-staymemo="okura"]','1박 2만엔 "조식 포함"')
    p.click('[data-staykept]')
    assert cards.count()==1 and p.input_value('[data-staymemo="okura"]')=='1박 2만엔 "조식 포함"'
    assert ev('localStorage.getItem("tabion.note.okura")')=='1박 2만엔 "조식 포함"'
    assert ev('parseBackup(JSON.stringify(makeBackup()))&&true')
    p.click('[data-staykept]');close()

    # The other three languages render without missing strings.
    for lang in (0,2,3):
        ev(f'lang={lang};render()');p.click('[data-staycheck]')
        t=text();assert 'undefined' not in t and '|' not in t,lang
        close()
    ev('lang=1;render()')

    # Choosing sets the stay on every day without one; a day with its own stay is left alone; undo restores all.
    ev("days['2027-01-21']={...days['2027-01-21'],base:'nikko'};persist()")
    was=ev('JSON.stringify(Object.values(days).map(d=>d.base))')
    p.click('[data-staycheck]');p.click('[data-stay="okura"] [data-base]')
    assert ev('[plan.base,...Object.keys(days).sort().map(d=>days[d].base)]')==['okura','okura','okura','nikko']
    assert '호텔 오쿠라 후쿠오카' in p.inner_text('.timeline') and p.locator('[data-staycheck]').count()==0
    assert ev("days['2027-01-20'].kept.length>0")
    p.locator('[data-undo]').first.click()
    assert ev('JSON.stringify(Object.values(days).map(d=>d.base))')==was and ev('plan.base')==''
    assert p.locator('[data-staycheck]').count()==1
    assert not errors,errors
    b.close()
server.shutdown()
print('stays: ok')
