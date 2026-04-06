document.addEventListener("DOMContentLoaded", () => {
    // Знаходимо елементи
    const banner = document.getElementById("banner");
    const startBtn = document.getElementById("startBtn");

    if (startBtn && banner) {
        // Ефект розмиття при наведенні на кнопку
        startBtn.addEventListener("mouseenter", () => {
            banner.classList.add("blur");
        });

        startBtn.addEventListener("mouseleave", () => {
            banner.classList.remove("blur");
        });

        // ПЕРЕХІД НА САЙТ ПРИ КЛІКУ
        startBtn.addEventListener("click", () => {
            window.open("https://genshin.hoyoverse.com/en/", "_blank");
        });
    }

    // Підсвічування активних посилань при скролі
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-info');
            if (current && link.getAttribute('href').includes(current)) {
                link.classList.add('text-info');
            }
        });
    });
});