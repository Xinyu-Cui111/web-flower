import re

with open('css/pages.css', 'r', encoding='utf-8') as f:
    text = f.read()

pattern = r'/\* --- 4\. 周期订阅 \(Order\.html\) --- \*/.*?/\* --- 5\. 愿望清单 \(Wishlist 补充\) --- \*/'

new_css = """/* --- 4. 周期订阅 (Order.html) - iOS Premium Style --- */
.subscription-hero {
    height: 70vh;
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.4)),
        url('https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=2070') center/cover;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    text-align: center;
    letter-spacing: -0.02em;
}

.subscription-hero .hero-content h1 {
    font-size: 3.5rem;
    font-weight: 600;
    margin-bottom: 20px;
    text-shadow: 0 4px 12px rgba(0,0,0,0.15);
}
.subscription-hero .hero-content p {
    font-size: 1.2rem;
    max-width: 600px;
    margin: 0 auto;
    opacity: 0.9;
    font-weight: 300;
    text-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.plan-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
    margin-top: -120px;
    position: relative;
    z-index: 10;
    padding: 0 20px;
}

/* iOS Glassmorphism Card Style */
.plan-card {
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(25px);
    -webkit-backdrop-filter: blur(25px);
    border: 1px solid rgba(255, 255, 255, 0.6);
    padding: 50px 40px;
    border-radius: 30px;
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(255, 255, 255, 0.5) inset;
    text-align: center;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    display: flex;
    flex-direction: column;
}

.plan-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 32px 64px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.6) inset;
    background: rgba(255, 255, 255, 0.85);
}

/* 突出显示的主推计划 */
.plan-card.featured {
    background: rgba(29, 29, 31, 0.85);
    backdrop-filter: blur(30px);
    -webkit-backdrop-filter: blur(30px);
    border: 1px solid rgba(80, 80, 80, 0.4);
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1) inset;
    color: #fff;
    transform: scale(1.05);
}

.plan-card.featured:hover {
    transform: scale(1.05) translateY(-8px);
    background: rgba(29, 29, 31, 0.95);
    box-shadow: 0 32px 64px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.15) inset;
}

/* Subscription Typography & Elements */
.plan-badge {
    position: absolute;
    top: -15px;
    left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(135deg, #d4af37, #f3e5ab);
    color: #1d1d1f;
    padding: 6px 16px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
    box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
}

.plan-title {
    font-size: 1.8rem;
    margin-bottom: 8px;
    font-weight: 500;
}
.plan-desc {
    font-size: 0.95rem;
    color: #666;
    margin-bottom: 25px;
    line-height: 1.5;
}
.plan-card.featured .plan-desc { color: #a1a1a6; }

.plan-price {
    font-size: 3.5rem;
    font-weight: 600;
    margin-bottom: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    letter-spacing: -0.03em;
}
.plan-price small {
    font-size: 1.5rem;
    margin-right: 4px;
    font-weight: 400;
}
.plan-price span {
    font-size: 1rem;
    color: #888;
    font-weight: 400;
    margin-left: 8px;
    letter-spacing: normal;
}
.plan-card.featured .plan-price span { color: #86868b; }

.plan-features {
    list-style: none;
    padding: 0;
    margin: 0 0 40px 0;
    text-align: left;
    flex-grow: 1;
}
.plan-features li {
    padding: 12px 0;
    border-bottom: 1px solid rgba(0,0,0,0.05);
    font-size: 0.95rem;
    display: flex;
    align-items: center;
}
.plan-card.featured .plan-features li { border-bottom: 1px solid rgba(255,255,255,0.1); color: #f5f5f7; }
.plan-features li i {
    color: #1d1d1f;
    margin-right: 12px;
    font-size: 0.8rem;
}
.plan-card.featured .plan-features li i { color: #f3e5ab; }

/* iOS Pill Buttons */
.btn-subscribe-outline {
    background: transparent;
    border: 1px solid #1d1d1f;
    color: #1d1d1f;
    padding: 15px 30px;
    border-radius: 30px;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    width: 100%;
    margin-top: auto;
}
.btn-subscribe-outline:hover {
    background: #1d1d1f;
    color: #fff;
}

.btn-subscribe-filled {
    background: #f5f5f7;
    border: 1px solid transparent;
    color: #1d1d1f;
    padding: 15px 30px;
    border-radius: 30px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    width: 100%;
    margin-top: auto;
}
.btn-subscribe-filled:hover {
    background: #fff;
    box-shadow: 0 4px 15px rgba(255,255,255,0.2);
    transform: scale(1.02);
}

/* --- 5. 愿望清单 (Wishlist 补充) --- */"""

text_new = re.sub(pattern, new_css, text, flags=re.DOTALL)
with open('css/pages.css', 'w', encoding='utf-8') as f:
    f.write(text_new)

print("regex replace done!")
