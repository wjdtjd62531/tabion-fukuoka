"""Open the packaged application locally without exposing it to other devices."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import webbrowser

os.chdir(Path(__file__).resolve().parent)
with ThreadingHTTPServer(('127.0.0.1', 8765), SimpleHTTPRequestHandler) as server:
    url = 'http://127.0.0.1:8765/?lang=ko'
    print(url, flush=True)
    if not os.environ.get('TABION_NO_BROWSER'):
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
