const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\iki_p\\.gemini\\antigravity-ide\\brain\\f9b2974e-83ab-48db-a82d-7846603233ae\\.system_generated\\steps\\341\\content.md', 'utf8');

const imgMatches = content.match(/https?:\/\/[^\s"'<>]+\.(?:png|jpg|jpeg|webp|svg)/gi) || [];
console.log('All image URLs found:', [...new Set(imgMatches)]);
