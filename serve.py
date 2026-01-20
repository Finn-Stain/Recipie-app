import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote


class SafeStaticHandler(SimpleHTTPRequestHandler):
    """Static file handler that safely rejects odd paths (e.g. '/:undefined') on Windows."""

    def _reject_if_suspicious(self) -> bool:
        # Only check the path portion (ignore query string)
        path_only = unquote(self.path.split('?', 1)[0])
        # Windows can't open filenames containing ':' and some endpoint/security tools probe URLs.
        if ':' in path_only:
            self.send_error(404, "Not Found")
            return True
        return False

    def do_GET(self):
        if self._reject_if_suspicious():
            return
        return super().do_GET()

    def do_HEAD(self):
        if self._reject_if_suspicious():
            return
        return super().do_HEAD()

    # This is a static site; don't allow POST (some local scanners try it)
    def do_POST(self):
        self.send_error(405, "Method Not Allowed")


def main() -> int:
    port = 8000
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print("Usage: py serve.py [port]")
            return 2

    handler = partial(SafeStaticHandler, directory='.')
    httpd = ThreadingHTTPServer(("127.0.0.1", port), handler)
    print(f"Serving Recipe Manager at http://127.0.0.1:{port}")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
