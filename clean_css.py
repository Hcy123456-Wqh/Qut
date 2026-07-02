
import re

with open(r'c:\Users\wqh07\Desktop\QUT\style.css', 'r', encoding='utf-8') as f:
    content = f.read()

lines = content.split('\n')
new_lines = []
skip = False
brace_count = 0
i = 0

while i < len(lines):
    line = lines[i]
    
    if ('.hero-decor' in line or '.hero h1' in line or '.hero p' in line):
        skip = True
        brace_count = line.count('{') - line.count('}')
        if brace_count <= 0:
            skip = False
        i += 1
        continue
    
    if skip:
        brace_count += line.count('{') - line.count('}')
        if brace_count <= 0 and '}' in line:
            skip = False
        i += 1
        continue
    
    if '@keyframes' in line and any(k in line for k in ['twinkle', 'floatSlow', 'lineFloat', 'ringPulse', 'ringRotate', 'geometricFloat', 'titleFloat', 'heroFade']):
        skip = True
        brace_count = line.count('{') - line.count('}')
        if brace_count <= 0:
            skip = False
        i += 1
        continue
    
    if 'removed hero-decor' in line:
        i += 1
        continue
    
    new_lines.append(line)
    i += 1

content = '\n'.join(new_lines)

with open(r'c:\Users\wqh07\Desktop\QUT\style.css', 'w', encoding='utf-8') as f:
    f.write(content)

print('Done')
