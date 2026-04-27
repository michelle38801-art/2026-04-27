document.addEventListener('DOMContentLoaded', () => {
    
    // 1. 平滑捲動功能 (Smooth Scroll)
    const links = document.querySelectorAll('.nav-links a, .hero-buttons a');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // 確保是以 # 開頭的錨點
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // 扣除導覽列高度
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 2. 導覽列滾動效果
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '20px 0';
            navbar.style.boxShadow = 'none';
        }
    });

    // 3. 手機版選單切換 (簡易版)
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            // 這裡可以根據需要增加更複雜的動畫 class
        });
    }
});