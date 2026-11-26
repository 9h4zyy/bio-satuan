const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'nikiliveagency', 'assets');
if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
}

async function download(url, filename) {
    try {
        console.log(`Downloading ${url}...`);
        const res = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });
        if (!res.ok) {
            console.error(`Failed ${url}: status ${res.status}`);
            return;
        }
        const buf = Buffer.from(await res.arrayBuffer());
        const filePath = path.join(targetDir, filename);
        fs.writeFileSync(filePath, buf);
        console.log(`Saved ${filename} (${buf.length} bytes)`);
    } catch (e) {
        console.error(`Error downloading ${url}:`, e);
    }
}

async function main() {
    await download('https://nikiliveagency.com/wp-content/uploads/2023/08/unnamed.webp', 'niki-avatar.webp');
    await download('https://nikiliveagency.com/wp-content/uploads/2026/10/Hero-Homepage.png', 'hero-homepage.png');
    await download('https://nikiliveagency.com/wp-content/uploads/2026/10/Niki-Live-Ecosystem-1.png', 'niki-ecosystem.png');
}
main();
