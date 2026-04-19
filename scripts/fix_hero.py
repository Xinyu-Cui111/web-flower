import re
import os

print("Modifying index.html...")
with open("index.html", "r", encoding="utf-8") as f:
    idx = f.read()

# Replace hero image URL
idx = re.sub(
    r'https://images\.unsplash\.com/photo-1508610048659-a06b669e3321[^"]*',
    'https://images.unsplash.com/photo-1468327768560-75b778cbb551?q=80&w=2400&auto=format&fit=crop',
    idx
)
with open("index.html", "w", encoding="utf-8") as f:
    f.write(idx)

print("Modifying css/style.css...")
with open("css/style.css", "r", encoding="utf-8") as f:
    css = f.read()

# Fix height size of hero section
css = re.sub(r'height:\s*75vh;', 'height: 55vh; \n    max-height: 550px;', css, 1)

# Remove the broken 'align-self: center' logic in search-container
search_block = r'''\.search-container\s*\{\s*position:\s*absolute;\s*bottom:\s*80px;\s*align-self:\s*center;\s*left:\s*50%;'''

css = re.sub(
    r'bottom:\s*80px;\s*align-self:\s*center;',
    r'bottom: 40px;', 
    css
)
css = re.sub(
    r'bottom:\s*80px;',
    r'bottom: 40px;', 
    css
)

# And fix the hover state if any
css = re.sub(
    r'transform:\s*translateX\(-50%\)\s*translateY\(-2px\)\s*scale\(1\.02\);',
    r'transform: translateX(-50%) translateY(-2px) scale(1.02); left: 50%;',
    css
)

# Ensure hero-content stays in center and pushes a bit up to leave space for search box
css = re.sub(r'\.hero-content\s*\{', '.hero-content {\n    margin-top: -40px;', css, 1)

with open("css/style.css", "w", encoding="utf-8") as f:
    f.write(css)

print("Done")
