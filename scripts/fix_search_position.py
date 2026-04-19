import re

with open("css/style.css", "r", encoding="utf-8") as f:
    css = f.read()

# Replace transform logic with margin auto for absolute centering
old_css = r'''    position: absolute;
    bottom: 30px;
    left: 50%;
    transform: translateX\(-50%\);'''

new_css = '''    position: absolute;
    bottom: 30px;
    left: 0;
    right: 0;
    margin: 0 auto;
    /* Removed transform so AOS animations don't conflict with centering */'''

css = re.sub(r'    position: absolute;\s*bottom: 30px;\s*left: 50%;\s*transform: translateX\(-50%\);', new_css, css)

# also fix hover state
hover_fix = r'''    transform: translateX\(-50%\) translateY\(-2px\) scale\(1\.02\);'''
new_hover = '''    transform: translateY(-2px) scale(1.02);'''
css = re.sub(hover_fix, new_hover, css)

with open("css/style.css", "w", encoding="utf-8") as f:
    f.write(css)

print("Fixed search centering.")
