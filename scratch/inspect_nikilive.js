const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\iki_p\\.gemini\\antigravity-ide\\brain\\f9b2974e-83ab-48db-a82d-7846603233ae\\.system_generated\\steps\\341\\content.md', 'utf8');

// Find all css stylesheets
const stylesheets = content.match(/<link[^>]+rel=['"]stylesheet['"][^>]*>/g) || [];
console.log('--- STYLESHEETS ---');
stylesheets.forEach(s => {
    const href = s.match(/href=['"]([^'"]+)['"]/);
    if (href) console.log(href[1]);
});

// Let's check any custom style tags or elementor styles
const styleMatches = content.match(/<style[^>]*>([\s\S]*?)<\/style>/g) || [];
console.log('Total style tags:', styleMatches.length);
styleMatches.forEach((st, idx) => {
    if (st.includes('elementor') || st.includes('--') || st.includes('linear-gradient')) {
        console.log(`Style ${idx} length: ${st.length}`);
        const colors = st.match(/#[0-9a-fA-F]{6}/g);
        if (colors) {
            console.log(`Style ${idx} colors:`, [...new Set(colors)].slice(0, 10));
        }
    }
});
