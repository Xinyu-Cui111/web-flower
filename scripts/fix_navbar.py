with open("webpages/details.html", "r", encoding="utf-8") as f:
    content = f.read()

old_str = """        <ul class="nav-menu">
            <li><a href="../index.html#philosophy">品牌故事</a></li>
            <li><a href="display.html">花卉百科</a></li>
            <li><a href="order.html">周期订阅</a></li>
        </ul>"""

new_str = """        <ul class="nav-menu">
            <li><a href="../index.html#philosophy">品牌故事</a></li>
            <li><a href="display.html" class="active">花卉百科</a></li>
            <li><a href="order.html">周期订阅</a></li>
        </ul>"""

content = content.replace(old_str, new_str)

with open("webpages/details.html", "w", encoding="utf-8") as f:
    f.write(content)

print("Navbar updated in details.html!")
