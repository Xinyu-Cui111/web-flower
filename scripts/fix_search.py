with open("css/style.css", "r", encoding="utf-8") as f:
    css = f.read()

import re

# Ensure the search container CSS is perfectly clean.
css = re.sub(r'\.search-container\s*\{[^}]+\}', '''\.search-container {
    position: absolute;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 12px;
    width: 90%;
    max-width: 820px;
    background: rgba(250, 245, 248, 0.4);
    backdrop-filter: blur(35px);
    -webkit-backdrop-filter: blur(35px);
    border: 1px solid rgba(255, 255, 255, 0.7);
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.2) inset;
    border-radius: 36px;
    padding: 12px 24px;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}''', css)

with open("css/style.css", "w", encoding="utf-8") as f:
    f.write(css)
print("Search container CSS replaced perfectly.")
