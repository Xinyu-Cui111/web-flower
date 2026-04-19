// 页面加载时的初始化
document.addEventListener('DOMContentLoaded', () => {
    // 根据当前页面决定初始化哪些功能
    const path = window.location.pathname;
    
    // 初始化返回按钮（如果在详情页）
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    // 初始化搜索功能
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchFlowers(e.target.value);
        });
    }

    if (path.includes('details.html') || window.location.search.includes('id=')) {
        renderDetails();
    } else {
        renderFeaturedFlowers();
        renderFlowerGrid();
    }
});

// 从后端 API 获取花卉数据
async function fetchFlowers(id = null) {
    try {
        const url = id 
            ? `http://localhost:3000/api/flowers/${id}`
            : 'http://localhost:3000/api/flowers';
            
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch flowers from API:', error);
        return null;
    }
}

// 渲染本季甄选（动态获取）
async function renderFeaturedFlowers() {
    const featuredContainer = document.querySelector('.featured-flowers');
    if (!featuredContainer) return;

    const flowers = await fetchFlowers();
    if (!flowers) return;
    
    const premiumFlowers = flowers.filter(f => f.category === 'premium' || f.category === 'rare').slice(0, 3);

    featuredContainer.innerHTML = premiumFlowers.map((flower, index) => `
        <div class="flower-card" onclick="goToDetails('${flower.id}')" data-aos="fade-up" data-aos-delay="${index * 100}">
            <div class="flower-image" style="background-image: url('${flower.image}')">
                <div class="flower-tag">${flower.category === 'rare' ? '典藏珍品' : '本季甄选'}</div>
            </div>
            <div class="flower-info">
                <h3>${flower.name}</h3>
                <p class="latin-name">${flower.latinName}</p>
                <div class="flower-meta">
                    <span class="price">¥ ${flower.price}</span>
                    <button class="btn btn-outline" style="padding: 0.5rem 1rem;">了解详情</button>
                </div>
            </div>
        </div>
    `).join('');
}

// 渲染花卉网格
async function renderFlowerGrid(filteredFlowers = null) {
    const gridContainer = document.querySelector('.flower-grid');
    if (!gridContainer) return;

    let flowersToRender = filteredFlowers;
    if (!flowersToRender) {
        flowersToRender = await fetchFlowers();
    }

    if (!flowersToRender) return;

    gridContainer.innerHTML = flowersToRender.map((flower, index) => `
        <div class="flower-card" onclick="goToDetails('${flower.id}')" data-aos="fade-up" data-aos-delay="${(index % 3) * 100}">
            <div class="flower-image" style="background-image: url('${flower.image}')"></div>
            <div class="flower-info">
                <h3>${flower.name}</h3>
                <div class="flower-meta">
                    <span class="price">¥ ${flower.price}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// 搜索功能
async function searchFlowers(query) {
    const flowers = await fetchFlowers();
    if (!flowers) return;
    
    const searchTerm = query.toLowerCase();
    const filtered = flowers.filter(f => 
        f.name.toLowerCase().includes(searchTerm) || 
        f.description.toLowerCase().includes(searchTerm)
    );
    renderFlowerGrid(filtered);
}

// 页面跳转
function goToDetails(id) {
    window.location.href = `webpages/details.html?id=${id}`;
}

// 渲染详情页
async function renderDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    
    if (!id) return;

    const flower = await fetchFlowers(id);

    if (flower) {
        // 更新图片和头部信息
        const heroImage = document.querySelector('.detail-hero');
        if (heroImage) heroImage.style.backgroundImage = `url('${flower.image}')`;
        
        document.getElementById('detailName').textContent = flower.name;
        document.getElementById('detailLatin').textContent = flower.latinName;
        document.getElementById('detailPrice').textContent = flower.price; // 修复了双重¥号
        
        // 更新库存状态
        const stockStatus = document.getElementById('stockStatus');
        if (flower.stock > 0) {
            stockStatus.innerHTML = `<span class="in-stock"></span> 库存充足 (${flower.stock}件)`;
        } else {
            stockStatus.innerHTML = `<span class="out-of-stock" style="background: var(--danger)"></span> 暂时售罄`;
        }

        // 更新标签
        const tagsContainer = document.getElementById('detailTags');
        tagsContainer.innerHTML = flower.tags.map(tag => 
            `<span class="tag">${tag}</span>`
        ).join('');

        // 更新描述和养护指南
        document.getElementById('detailDescription').textContent = flower.description;
        document.getElementById('careTips').textContent = flower.careTips;
    }
}
