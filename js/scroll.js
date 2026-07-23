document.addEventListener('sectionsLoaded', () => {
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if(scrollProgress) scrollProgress.style.width = scrolled + "%";

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(li => {
            li.classList.remove('active');
            if (current && li.getAttribute('href').includes(current)) {
                li.classList.add('active');
            }
        });

        if (current) {
            localStorage.setItem('lastViewedSection', current);
        }
    });

    // Intercept internal links to prevent URL hash updating
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                localStorage.setItem('lastViewedSection', targetId.substring(1));
                // Ensure URL stays clean without hash
                history.replaceState(null, null, window.location.pathname);
            }
        });
    });

    // Restore scroll position on reload
    const lastSection = localStorage.getItem('lastViewedSection');
    if (lastSection) {
        const targetElement = document.getElementById(lastSection);
        if (targetElement) {
            setTimeout(() => {
                targetElement.scrollIntoView({ behavior: 'auto' });
            }, 100);
        }
    }
});