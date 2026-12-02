from http.server import HTTPServer, SimpleHTTPRequestHandler

import os

host = "0.0.0.0"
port = 8000

server = HTTPServer((host, port), SimpleHTTPRequestHandler)

os.system("ipconfig")

server.serve_forever()
