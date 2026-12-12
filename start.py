"""Start EvoTest locally using Python 3.8+ and the standard library."""
import http.server
import os
import pathlib
import webbrowser
import sys

os.chdir(pathlib.Path(__file__).resolve().parent)
for port in (8000, 0):
    try:
        server = http.server.ThreadingHTTPServer(("127.0.0.1", port), http.server.SimpleHTTPRequestHandler)
        break
    except OSError:
        if not port:
            raise
with server:
    url = f"http://127.0.0.1:{server.server_port}/"
    print(f"Open {url} in your browser. Press Ctrl+C to stop.", flush=True)
    if "--no-browser" not in sys.argv:
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
