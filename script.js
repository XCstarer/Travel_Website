// 目的地数据
const destinations = [
    {
        name: "云南丽江",
        image: "images/lijiang.jpg",
        description: "古城风貌与自然风光的完美结合，纳西文化的发源地。",
        bestSeason: "春秋季",
        rating: 4.8
    },
    {
        name: "海南三亚",
        image: "images/sanya.jpg",
        description: "热带海滨度假胜地，阳光沙滩与椰林树影的完美组合。",
        bestSeason: "冬季",
        rating: 4.7
    },
    {
        name: "西藏拉萨",
        image: "images/lasa.jpg",
        description: "神秘的高原圣城，布达拉宫和纯净天空令人神往。",
        bestSeason: "夏季",
        rating: 4.9
    },
    {
        name: "四川九寨沟",
        image: "images/jiuzhaigou.jpg",
        description: "人间仙境，童话世界，色彩斑斓的湖泊和瀑布。",
        bestSeason: "秋季",
        rating: 4.9
    },
    {
        name: "北京故宫",
        image: "images/gugong.jpg",
        description: "中国古代建筑的精华，明清两代的皇家宫殿。",
        bestSeason: "春秋季",
        rating: 4.7
    },
    {
        name: "桂林阳朔",
        image: "images/yangshuo.jpg",
        description: "山水甲天下，漓江风光和喀斯特地貌的完美展现。",
        bestSeason: "春秋季",
        rating: 4.6
    }
];

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 渲染目的地列表
    renderDestinations();
    
    // 为探索按钮添加点击事件
    document.getElementById('exploreBtn').addEventListener('click', function() {
        const randomIndex = Math.floor(Math.random() * destinations.length);
        alert(`我推荐你去：${destinations[randomIndex].name}\n${destinations[randomIndex].description}`);
    });
    
    // 为导航链接添加平滑滚动效果
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// 渲染目的地卡片
function renderDestinations() {
    const container = document.getElementById('destinationGrid');
    
    destinations.forEach(destination => {
        const card = document.createElement('div');
        card.className = 'destination-card';
        
        // 生成星级评分
        const stars = '★'.repeat(Math.floor(destination.rating)) + 
                     (destination.rating % 1 >= 0.5 ? '½' : '') +
                     '☆'.repeat(5 - Math.ceil(destination.rating));
        
        card.innerHTML = `
            <img src="${destination.image}" alt="${destination.name}" class="card-img">
            <div class="card-content">
                <h3>${destination.name}</h3>
                <p>${destination.description}</p>
                <div class="rating">
                    <span>${stars}</span> ${destination.rating}
                </div>
                <p><strong>最佳季节:</strong> ${destination.bestSeason}</p>
            </div>
        `;
        
        container.appendChild(card);
    });
}