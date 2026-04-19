import re
import os

print("Fixing 1: Details HTML Breadcrumb")
with open("webpages/details.html", "r", encoding="utf-8") as f:
    html = f.read()
html = re.sub(r'<nav class="breadcrumb-container">.*?</nav>\s*', '', html, flags=re.DOTALL)
with open("webpages/details.html", "w", encoding="utf-8") as f:
    f.write(html)

print("Fixing 2: JS Core Price")
with open("js/core.js", "r", encoding="utf-8") as f:
    js = f.read()
js = js.replace("this.safeSetText('detailPrice', `¥ ${flower.price}`);", "this.safeSetText('detailPrice', flower.price);")
with open("js/core.js", "w", encoding="utf-8") as f:
    f.write(js)

print("Fixing 3: Index HTML Hero Image")
with open("index.html", "r", encoding="utf-8") as f:
    idx = f.read()
idx = idx.replace("https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=2000", "https://images.unsplash.com/photo-1508610048659-a06b669e3321?q=80&w=2400&auto=format&fit=crop")
with open("index.html", "w", encoding="utf-8") as f:
    f.write(idx)

print("Fixing 4: CSS Style Search Box")
with open("css/style.css", "r", encoding="utf-8") as f:
    css = f.read()
css = css.replace("bottom: 60px;", "bottom: 80px;")
css = css.replace("width: 650px;", "width: 820px;")
css = css.replace("padding: 8px 20px;", "padding: 14px 28px;")
css = css.replace("padding: 10px 5px;\n    font-size: 16px;", "padding: 14px 5px;\n    font-size: 18px;")
css = css.replace("font-size: 16px;\n    margin-left: 5px;", "font-size: 22px;\n    margin-left: 10px;")
with open("css/style.css", "w", encoding="utf-8") as f:
    f.write(css)

print("Done!")
