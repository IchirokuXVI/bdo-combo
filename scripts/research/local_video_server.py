"""Local video server for frame-by-frame measuring in the browser (research only).

Serves a folder over http://127.0.0.1:PORT with HTTP Range support, so a <video> can seek in a
large local recording (the standard library http.server cannot seek). A PUT to /<name> saves
the request body as OUT_DIR/<name>: the browser helpers in local-video-scan.js use it to write
frame crops (PNG) and scan results (JSON) to disk.

Run:  python scripts/research/local_video_server.py 8767 "C:/Users/me/Videos" OUT_DIR
Then open http://127.0.0.1:8767/<video file name> in a browser and paste local-video-scan.js
into its console. Standard library only. Listens on 127.0.0.1 only.
"""
import http.server, os, sys, functools

class H(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.translate_path(self.path)
        rng = self.headers.get('Range')
        if not rng or not os.path.isfile(path):
            return super().send_head()
        size = os.path.getsize(path)
        a, b = rng.replace('bytes=', '').split('-')
        start = int(a) if a else size - int(b)
        end = int(b) if (a and b) else size - 1
        end = min(end, size - 1)
        f = open(path, 'rb'); f.seek(start)
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(end - start + 1))
        self.end_headers()
        self._remain = end - start + 1
        return f

    def copyfile(self, src, dst):
        n = getattr(self, '_remain', None)
        if n is None:
            return super().copyfile(src, dst)
        while n > 0:
            buf = src.read(min(1 << 20, n))
            if not buf: break
            try: dst.write(buf)
            except (ConnectionResetError, BrokenPipeError, ConnectionAbortedError): return
            n -= len(buf)

    def do_PUT(self):
        # Saves the request body under OUT_DIR/<basename of path>.
        name = os.path.basename(self.path.split('?')[0])
        n = int(self.headers.get('Content-Length', 0))
        data = self.rfile.read(n)
        with open(os.path.join(OUT_DIR, name), 'wb') as f:
            f.write(data)
        self.send_response(201); self.send_header('Access-Control-Allow-Origin', '*'); self.end_headers()

    def end_headers(self):
        self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()

port, d = int(sys.argv[1]), sys.argv[2]
OUT_DIR = sys.argv[3] if len(sys.argv) > 3 else '.'
os.makedirs(OUT_DIR, exist_ok=True)
http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(H, directory=d)).serve_forever()
