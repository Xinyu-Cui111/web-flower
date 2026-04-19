import re

print("Fixing style.css for romantic hero tone...")
with open("css/style.css", "r", encoding="utf-8") as f:
    style_content = f.read()

# Make hero more romantic, soft, bright
hero_bg_filter = r'(filter:\s*brightness[^;]+;)'
new_filter = r'filter: brightness(1.1) contrast(0.9) saturate(1.4) sepia(0.2) hue-rotate(-10deg);'
style_content = re.sub(hero_bg_filter, new_filter, style_content)

# Adjust hero overlay to be a very soft pinkish gradient blur
ov_gradient = r'linear-gradient\(to bottom, rgba\(255,235,240,0\.1\), rgba\(255,245,248,0\.4\)\)'
new_ov_gradient = r'linear-gradient(to bottom, rgba(255,225,235,0.15), rgba(250,230,240,0.5))'
style_content = re.sub(ov_gradient, new_ov_gradient, style_content)

# Update the search container in style.css to be slightly wider, higher blur, better shadow
search_ctr = r'w\s?i\s?d\s?t\s?h:\s*500px;\s*max-width:\s*90%;\s*background:\s*rgba\(255,\s*255,\s*255,\s*0\.4\);'
new_search_ctr = r'width: 650px;\n    max-width: 90%;\n    background: rgba(255, 255, 255, 0.5);'
style_content = re.sub(search_ctr, new_search_ctr, style_content)

with open("css/style.css", "w", encoding="utf-8") as f:
    f.write(style_content)


print("Fixing pages.css for iOS details page & how-it-works...")
with open("css/pages.css", "r", encoding="utf-8") as f:
    pages_css = f.read()

# Detail Grid adjustments for iOS look:
old_detail_css = """/* --- 2. 花卉详情 (Details.html) --- */
.flower-detail-wrapper {
    padding: 80px 0;
    min-height: 80vh;
}

.detail-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 120px;
    /* 增加双列留白 */
    align-items: center;
}

.detail-gallery .image-box {
    border-radius: 0;
    overflow: hidden;
    background: var(--bg-gray);
    box-shadow: none;
    /* 去除阴影，保留干净平面 */
}

.detail-gallery img {
    width: 100%;
    height: auto;
    display: block;
    transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}"""

new_detail_css = """/* --- 2. 花卉详情 (Details.html) - iOS Premium --- */
.flower-detail-wrapper {
    padding: 100px 0;
    min-height: 80vh;
    background: #fbfbfd;
}

.detail-grid {
    display: grid;
    grid-template-columns: 5fr 6fr;
    gap: 100px;
    align-items: center;
}

.detail-gallery .image-box {
    border-radius: 36px;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(25px);
    -webkit-backdrop-filter: blur(25px);
    box-shadow: 0 40px 80px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(255, 255, 255, 0.6) inset;
    padding: 15px; /* internal padding to create a frame */
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.detail-gallery .image-box:hover {
    transform: scale(1.02) translateY(-10px);
    box-shadow: 0 50px 100px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.8) inset;
}

.detail-gallery img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 24px;
    transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.detail-info-panel {
    background: rgba(255, 255, 255, 0.5);
    backdrop-filter: blur(30px);
    -webkit-backdrop-filter: blur(30px);
    border: 1px solid rgba(255,255,255,0.4);
    box-shadow: 0 30px 60px rgba(0,0,0,0.03);
    padding: 60px;
    border-radius: 36px;
}
"""

pages_css = pages_css.replace(old_detail_css, new_detail_css)

with open("css/pages.css", "w", encoding="utf-8") as f:
    f.write(pages_css)

print("Done running script.")
