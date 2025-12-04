// Gallery page - Display all 16 MBTI types
const mbtiTypesGallery = {
    ISTJ: { title: '実務家', subtitle: 'The Inspector', color: '#4f46e5', emoji: '📋' },
    ISFJ: { title: '擁護者', subtitle: 'The Protector', color: '#10b981', emoji: '🤝' },
    INFJ: { title: '提唱者', subtitle: 'The Counselor', color: '#8b5cf6', emoji: '💡' },
    INTJ: { title: '建築家', subtitle: 'The Mastermind', color: '#6366f1', emoji: '♟️' },
    ISTP: { title: '巨匠', subtitle: 'The Craftsman', color: '#f59e0b', emoji: '🔧' },
    ISFP: { title: '冒険家', subtitle: 'The Composer', color: '#ec4899', emoji: '🎨' },
    INFP: { title: '仲介者', subtitle: 'The Healer', color: '#a855f7', emoji: '✨' },
    INTP: { title: '論理学者', subtitle: 'The Architect', color: '#3b82f6', emoji: '🧪' },
    ESTP: { title: '起業家', subtitle: 'The Dynamo', color: '#ef4444', emoji: '⚡' },
    ESFP: { title: 'エンターテイナー', subtitle: 'The Performer', color: '#f97316', emoji: '🎭' },
    ENFP: { title: '広報運動家', subtitle: 'The Champion', color: '#ec4899', emoji: '🌟' },
    ENTP: { title: '討論者', subtitle: 'The Visionary', color: '#8b5cf6', emoji: '💭' },
    ESTJ: { title: '幹部', subtitle: 'The Supervisor', color: '#dc2626', emoji: '👔' },
    ESFJ: { title: '領事官', subtitle: 'The Provider', color: '#14b8a6', emoji: '❤️' },
    ENFJ: { title: '主人公', subtitle: 'The Teacher', color: '#06b6d4', emoji: '🌈' },
    ENTJ: { title: '指揮官', subtitle: 'The Commander', color: '#7c3aed', emoji: '👑' }
};

// Character images mapping
const characterImages = {
    ISTJ: 'istj_character_1764820836030.png',
    ISFJ: 'isfj_character_1764820861873.png',
    INFJ: 'infj_character_1764820877789.png',
    INTJ: 'intj_character_1764820911426.png',
    ISTP: 'istp_character_1764820932813.png',
    ISFP: 'isfp_character_1764820949356.png',
    INFP: 'infp_character_1764820964542.png'
};

window.addEventListener('DOMContentLoaded', () => {
    const typeGrid = document.getElementById('typeGrid');

    // Build type cards
    const typeCards = Object.entries(mbtiTypesGallery).map(([type, data]) => {
        const hasImage = characterImages[type];
        const imageHTML = hasImage
            ? `<img src="/Users/takedakoto/.gemini/antigravity/brain/32f3cc00-cc02-43a7-b20c-a603aaf0db40/${characterImages[type]}" alt="${type} character" class="type-character">`
            : `<div class="type-emoji">${data.emoji}</div>`;

        return `
      <a href="result.html?type=${type}" class="type-card" data-type="${type}">
        <div class="type-card-inner">
          ${imageHTML}
          <div class="type-badge" style="background: ${data.color}">${type}</div>
          <h3 class="type-card-title">${data.title}</h3>
          <p class="type-card-subtitle">${data.subtitle}</p>
        </div>
      </a>
    `;
    }).join('');

    typeGrid.innerHTML = typeCards;

    // Add animation on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.type-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.05}s`;
        observer.observe(card);
    });
});
