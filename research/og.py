"""Rebuild og-image.jpg from the logo, a plain background and text. Run from the repository root, then update its sha256 in assets.json."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import threading
from playwright.sync_api import sync_playwright

class Files(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

# The logo is navy, so it sits on a white plate instead of being recoloured.
PAGE = """<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:K;src:url(TabionSans.woff2);font-weight:100 900}
@font-face{font-family:J;src:url(TabionJP.woff2);font-weight:100 900}
body{margin:0;width:1200px;height:630px;background:#183854;color:#fff;font-family:K,J;display:flex;flex-direction:column;align-items:center;justify-content:center}
div{background:#fff;border-radius:28px;padding:38px 54px;margin-bottom:44px}img{display:block;width:600px}
h1{font-size:58px;font-weight:750;margin:0 0 16px}p{margin:0 0 14px;font-size:32px;font-weight:500}p:last-child{font-size:27px;margin:0}
</style><div><img src="logo.png"></div><h1>아이와 함께 후쿠오카</h1><p lang="ja" style="font-family:J">子どもと楽しむ福岡</p><p>수유·낮잠까지 챙기는 가족 일정</p>"""

server = ThreadingHTTPServer(('127.0.0.1', 0), Files)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page(viewport={'width': 1200, 'height': 630})
    page.route(url + 'og', lambda r: r.fulfill(body=PAGE, content_type='text/html'))
    page.goto(url + 'og')
    page.evaluate('document.fonts.ready')
    assert page.evaluate("[...document.fonts].every(f=>f.status==='loaded')&&document.images[0].naturalWidth>0")
    page.screenshot(path='og-image.jpg', type='jpeg', quality=90)
    browser.close()
server.shutdown()
