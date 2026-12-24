"""First visit, home, phone back button, tour and install. Run from repo root: python tests/home.py"""
import os,re,threading
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

class Pages(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Pages)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/index.html'
with sync_playwright() as pw:
    engine=os.getenv('ENGINE','chromium')
    b=getattr(pw,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
    errors=[]
    def visit(width=375,query='?lang=ko',**more):
        p=b.new_context(viewport=dict(width=width,height=760),has_touch=True,**more).new_page()
        p.set_default_timeout(8000);p.clock.set_fixed_time('2026-12-24T01:00:00Z')
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.goto(url+query);p.wait_for_selector('.welcome')
        return p
    def back(p):
        p.wait_for_timeout(150);p.evaluate('history.back()');p.wait_for_timeout(300)
    def answer(p):
        p.click('[data-start]');p.click('.ask label:has(>[name=age][value="1"])')
        for _ in range(3):p.click('[data-next-question]')
        p.wait_for_selector('.tripcard')

    # Welcome, three questions and home are one flow, and back walks it one step at a time.
    p=visit();ev=p.evaluate
    assert ev("localStorage.getItem('tabion.v1')") is None and not p.locator('nav button').count()
    p.fill('#guestName','지우네');p.click('[data-start]')
    p.click('.ask label:has(>[name=age][value="1"])');p.click('[data-next-question]')
    assert '2 / 3' in p.inner_text('.ask')
    back(p);assert '1 / 3' in p.inner_text('.ask') and p.locator('.ask [name=age]:checked').input_value()=='1'
    back(p);assert p.input_value('#guestName')=='지우네'
    answer(p)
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
    p.click('nav [data-tab="1"]');p.click('[data-menu]');p.select_option('#lang','2');p.click('[data-menu-close]')
    back(p)
    assert 'lang=en' in p.url,p.url
    p.reload();p.wait_for_selector('.tripcard');assert ev('lang')==2
    link=ev("'#p='+encodeURIComponent(JSON.stringify({...snapshot(plan),stops:['ohori']}))")
    before=ev("localStorage.getItem('tabion.v1')")
    ev('h=>{location.hash=h}',link);p.wait_for_selector('[data-sharedkeep]')
    p.click('[data-sharedkeep]');p.wait_for_timeout(300)
    assert '#' not in p.url and ev("localStorage.getItem('tabion.v1')")==before

    # The tour explains each main screen once, stays closed after that and can be opened again from the menu.
    ev('lang=1;render()')
    for tab in (3,0,1,2):
        p.click(f'nav [data-tab="{tab}"]')
        if not p.locator('[data-guide]').count():continue
        p.click('main [data-guide]')
        for _ in range(8):
            if not p.locator('#tour[open]').count():break
            box=p.locator('#tour').bounding_box();assert box['y']>=0 and box['y']+box['height']<=761,(tab,box)
            assert 'undefined' not in p.inner_text('#tour')
            p.locator('#tour button').last.click()
        assert not p.locator('#tour[open]').count() and not p.locator('main [data-guide]').count(),tab
    p.reload();assert not p.locator('main [data-guide]').count()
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
    q.click('[data-next-question]');qe("()=>{const e=document.querySelector('#tripEnd');e.value=addDays(plan.date,1);e.dispatchEvent(new Event('change',{bubbles:true}))}")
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
    clean('home','main');q.click('nav [data-tab="0"]');clean('trip','main');assert '쉬는 시간' in q.inner_text('.familycard')
    for name,open_ in [('settings','settingsView()'),('need it now',"(sos={need:'',message:''},sosView())"),('cards','desk()'),('share','shareInfo()')]:
        qe(open_+';0');clean(name,'dialog');q.click('dialog [data-close]')
    clean('summary text','main');assert not child.search(qe('daySummary()'))
    q.click('nav [data-tab="2"]');q.click('[data-pl-tab="pack"]');clean('packing','main');assert qe('planner.checks.length')>q.locator('main [data-pl-check]').count()
    link=qe('shareUrl()')
    q.click('nav [data-tab="0"]');q.click('.familycard [data-settings]')
    q.click('dialog label:has(>[name=kids][value="1"])')
    assert q.locator('dialog [name=age]:checked').input_value()=='2' and qe('Object.values(days).every(d=>d.kids&&d.age===2)') and qe('document.activeElement.name')=='kids'
    q.click('dialog label:has(>[name=kids][value="0"])')
    assert qe('Object.values(days).every(d=>d.kids===false&&d.sibling===-1&&!d.buggy)') and not q.locator('dialog [name=age]').count()
    q.reload();q.wait_for_selector('nav button');assert qe('plan.kids')is False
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
    assert not errors,errors
    b.close()
server.shutdown()
print('home: ok')
