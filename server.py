#!/usr/bin/env python3
"""
Servidor local para el sitio web «Anserma Histórica — La Abuela de Caldas».

Uso:
    python server.py              # Levanta el sitio en http://localhost:8765 y abre el navegador
    python server.py 8080         # Usa un puerto personalizado
    python server.py --no-browser # Levanta el servidor sin abrir el navegador automáticamente
"""

import argparse
import functools
import http.server
import mimetypes
import socket
import sys
import webbrowser
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
SITE_DIR = BASE_DIR / "sitio-web"
DEFAULT_PORT = 8765


class AnsermaHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """Handler con tipos MIME correctos y sin caché agresiva para desarrollo local."""

    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".html": "text/html; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".js": "application/javascript; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".svg": "image/svg+xml",
        ".webp": "image/webp",
        ".pdf": "application/pdf",
        ".woff2": "font/woff2",
    }

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, format, *args):
        sys.stdout.write(f"  [{self.log_date_time_string()}] {format % args}\n")


def find_available_port(host: str, start_port: int, max_tries: int = 20) -> int:
    for port in range(start_port, start_port + max_tries):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind((host, port))
                return port
            except OSError:
                continue
    raise RuntimeError(f"No se encontró un puerto disponible entre {start_port} y {start_port + max_tries - 1}.")


def main() -> None:
    parser = argparse.ArgumentParser(description="Servidor local para Anserma Histórica.")
    parser.add_argument("port", nargs="?", type=int, default=DEFAULT_PORT, help=f"Puerto HTTP (por defecto: {DEFAULT_PORT})")
    parser.add_argument("--host", default="127.0.0.1", help="Dirección de escucha (por defecto: 127.0.0.1)")
    parser.add_argument("--no-browser", action="store_true", help="No abrir automáticamente el navegador")
    args = parser.parse_args()

    if not SITE_DIR.exists():
        print(f"Error: No se encontró la carpeta del sitio en {SITE_DIR}")
        sys.exit(1)

    mimetypes.init()
    port = find_available_port(args.host, args.port)
    handler = functools.partial(AnsermaHTTPRequestHandler, directory=str(SITE_DIR))
    server = http.server.ThreadingHTTPServer((args.host, port), handler)

    url = f"http://localhost:{port}/index.html"
    print("=" * 64)
    print("  Anserma Histórica — Servidor Local")
    print("=" * 64)
    print(f"  Carpeta : {SITE_DIR}")
    print(f"  URL     : {url}")
    if port != args.port:
        print(f"  Aviso   : El puerto {args.port} estaba ocupado; se usó el {port}.")
    print("  Detener : Presiona Ctrl + C")
    print("=" * 64)

    if not args.no_browser:
        webbrowser.open(url)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido correctamente.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
