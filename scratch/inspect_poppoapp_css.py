import urllib.request
import re

urls = [
    'https://poppoapp.com/wp-content/uploads/elementor/css/post-15.css?ver=1791612310',
    'https://poppoapp.com/wp-content/uploads/elementor/css/post-5.css?ver=1791612310'
]

for url in urls:
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as resp:
            css = resp.read().decode('utf-8', errors='ignore')
            colors = set(re.findall(r'#(?:[0-9a-fA-F]{3}){1,2}\b|rgba?\([^)]+\)', css))
            print(f"URL: {url}")
            print(f"Colors sample: {list(colors)[:15]}")
            # look for background gradients or primary colors
            grad = re.findall(r'background(?:-image)?:\s*[^;]+gradient[^;]+;', css)
            for g in grad[:5]:
                print("  grad:", g)
    except Exception as e:
        print(f"Error {url}: {e}")
