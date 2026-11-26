import urllib.request
import re

url = 'https://poppoapp.com/wp-content/uploads/elementor/css/post-5.css?ver=1791612310'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as resp:
    css = resp.read().decode('utf-8', errors='ignore')

vars_found = re.findall(r'--[a-zA-Z0-9_-]+:\s*[^;]+;', css)
for v in vars_found[:30]:
    print(v)

body_bg = re.findall(r'body[^{]*\{[^}]*background[^}]*\}', css)
for b in body_bg:
    print("BODY BG:", b)
