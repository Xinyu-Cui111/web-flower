import re

css_path = 'css/style.css'
with open(css_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update .hero-section
hero_pattern = r'(\.hero-section\s*\{[^}]*?background:\s*var\(--bg-gray\);)'
hero_repl = r'\1\n    border-radius: 32px;\n    box-shadow: 0 40px 100px rgba(0, 0, 0, 0.08);'
content = re.sub(hero_pattern, hero_repl, content, flags=re.DOTALL)

# 2. Update .hero-bg filter
bg_pattern = r'(filter:\s*)brightness[^;]+;'
bg_repl = r'\1brightness(1.05) contrast(0.98) saturate(1.3) sepia(0.1) hue-rotate(-5deg);'
content = re.sub(bg_pattern, bg_repl, content)

# 3. Update .hero-overlay
ov_pattern = r'(\.hero-overlay\s*\{[^}]*?height:\s*100%;\n\s*background:\s*)[^;]+;'
ov_repl = r'\1linear-gradient(to bottom, rgba(255,235,240,0.1), rgba(255,245,248,0.4));\n    backdrop-filter: blur(2px);'
content = re.sub(ov_pattern, ov_repl, content)

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Hero CSS fixed!")
