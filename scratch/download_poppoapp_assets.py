import urllib.request
import os

imgs = {
    'logo-1.png': 'https://poppoapp.com/wp-content/uploads/2023/11/logo-1.png',
    'cropped-black-logo.png': 'https://poppoapp.com/wp-content/uploads/2023/11/cropped-black-logo.png',
    'logo-white.png': 'https://poppoapp.com/wp-content/uploads/2025/03/logo-witle@2x.06c101e-2.png',
    '1.png': 'https://poppoapp.com/wp-content/uploads/2025/03/1.png'
}

out_dir = r'C:\Users\iki_p\Documents Ghazy\Kerjan\bio\scratch\poppoapp_assets'
os.makedirs(out_dir, exist_ok=True)

for name, url in imgs.items():
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        dest = os.path.join(out_dir, name)
        with urllib.request.urlopen(req) as resp, open(dest, 'wb') as f:
            f.write(resp.read())
        print(f"Downloaded {name}: {os.path.getsize(dest)} bytes")
    except Exception as e:
        print(f"Failed {name}: {e}")
