"""Screenshot receiver for the mixed-card compatibility run (child session 94a9e8fc)."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from io import BytesIO
import re, json, os, base64
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
DEST = ROOT / '_IMAGES/mixed-cards'
DEST.mkdir(parents=True, exist_ok=True)
KEYS = 'tour|mars|console|atomic|transit|deep|disco|blueprint|streamline|terminal'
PAT = re.compile(r'^/(' + KEYS + r')-(desktop|phone|360)(|-dark|-light)\.png$')
JPAT = re.compile(r'^/json/([a-z0-9-]{1,40})\.json$')
WIDTHS = {'desktop': {1440}, 'phone': {380}, '360': {360}}
PORT = 8714
DATA = Path(__file__).parent / 'data'
DATA.mkdir(exist_ok=True)


class H(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/health':
            body, ctype = b'mixed-card capture receiver 94a9e8fc', 'text/plain'
        elif self.path == '/measure.js':
            body = (Path(__file__).parent / 'measure.js').read_bytes()
            ctype = 'application/javascript'
        elif PAT.fullmatch(self.path) and (DEST / self.path[1:]).exists():
            body, ctype = (DEST / self.path[1:]).read_bytes(), 'image/png'
        else:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header('Content-Type', ctype)
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        n = int(self.headers.get('Content-Length', '0'))
        j = JPAT.fullmatch(self.path)
        if j:
            if not 1 < n < 40_000_000:
                self.send_error(400)
                return
            payload = json.loads(self.rfile.read(n).decode())
            p = DATA / (j[1] + '.json')
            p.write_text(json.dumps(payload, indent=1))
            self.send_response(201)
            self.end_headers()
            self.wfile.write(json.dumps({'file': p.name, 'bytes': p.stat().st_size}).encode())
            return
        m = PAT.fullmatch(self.path)
        if not m or not 24 < n < 24_000_000:
            self.send_error(400)
            return
        raw = self.rfile.read(n)
        if self.headers.get('Content-Type') == 'application/base64':
            raw = base64.b64decode(raw, validate=True)
        im = Image.open(BytesIO(raw))
        w, h = im.size
        im.verify()
        if w not in WIDTHS[m[2]]:
            self.send_error(422)
            return
        p = DEST / self.path[1:]
        p.write_bytes(raw)
        self.send_response(201)
        self.end_headers()
        self.wfile.write(json.dumps({'file': p.name, 'width': w, 'height': h}).encode())

    def log_message(self, *a):
        pass


if __name__ == '__main__':
    srv = ThreadingHTTPServer(('0.0.0.0', PORT), H)
    (Path(__file__).parent / 'receiver.json').write_text(
        json.dumps({'pid': os.getpid(), 'port': PORT}))
    srv.serve_forever()
