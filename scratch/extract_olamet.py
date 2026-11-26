import urllib.request
import re

req = urllib.request.Request('https://olametapp.com/', headers={'User-Agent': 'Mozilla/5.0'})
html = urllib.request.urlopen(req).read().decode('utf-8', errors='ignore')

with open('scratch/olamet_page.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("Page saved. Length:", len(html))

matches = re.findall(r'<a[^>]+href=[\'"]([^\'"]+)[\'"][^>]*>(.*?)</a>', html, re.DOTALL | re.IGNORECASE)
for href, content in matches:
    clean_text = re.sub(r'<[^>]+>', ' ', content).strip()
    clean_text = re.sub(r'\s+', ' ', clean_text)
    if any(k in href.lower() or k in clean_text.lower() for k in ['agency', 'host', 'register', 'download', 'invite', 'guild', 'join', 'start', 'wa.me', 'telegram']):
        print(f"[{clean_text}] -> {href}")

print("\n--- IMAGES ---")
imgs = re.findall(r'<img[^>]+(?:src|data-src)=[\'"]([^\'"]+)[\'"]', html)
for img in set(imgs):
    if any(k in img.lower() for k in ['logo', 'hero', 'model', 'banner', 'olamet', 'upload', 'png', 'webp']):
        print(img)
