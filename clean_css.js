
const fs = require('fs');
const filePath = 'c:\\Users\\wqh07\\Desktop\\QUT\\style.css';

let content = fs.readFileSync(filePath, 'utf-8');
let lines = content.split('\n');
let newLines = [];
let skip = false;
let braceCount = 0;
let i = 0;

while (i < lines.length) {
    let line = lines[i];
    
    if (line.includes('.hero-decor') || line.includes('.hero h1') || (line.includes('.hero p') && !line.includes('.hero-content'))) {
        skip = true;
        braceCount = (line.match(/\{/g) || []).length - (line.match(/\}/g) || []).length;
        if (braceCount <= 0) skip = false;
        i++;
        continue;
    }
    
    if (skip) {
        braceCount += (line.match(/\{/g) || []).length - (line.match(/\}/g) || []).length;
        if (braceCount <= 0 && line.includes('}')) {
            skip = false;
        }
        i++;
        continue;
    }
    
    if (line.includes('@keyframes') && ['twinkle', 'floatSlow', 'lineFloat', 'ringPulse', 'ringRotate', 'geometricFloat', 'titleFloat', 'heroFade'].some(k => line.includes(k))) {
        skip = true;
        braceCount = (line.match(/\{/g) || []).length - (line.match(/\}/g) || []).length;
        if (braceCount <= 0) skip = false;
        i++;
        continue;
    }
    
    if (line.includes('removed hero-decor')) {
        i++;
        continue;
    }
    
    newLines.push(line);
    i++;
}

content = newLines.join('\n');
fs.writeFileSync(filePath, content);
console.log('Done');
