document.addEventListener('sectionsLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    const counters = document.querySelectorAll('.counter');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            if (entry.target.classList.contains('reveal')) {
                entry.target.classList.add('active');
            }

            if (entry.target.classList.contains('skills')) {
                skillBars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width;
                });
            }

            if (entry.target.classList.contains('stats-container')) {
                counters.forEach(counter => {
                    if(counter.getAttribute('data-animated')) return;
                    counter.setAttribute('data-animated', 'true');
                    
                    counter.innerText = '0';
                    const updateCounter = () => {
                        const target = +counter.getAttribute('data-target');
                        const c = +counter.innerText;
                        const increment = target / 40;

                        if (c < target) {
                            counter.innerText = `${Math.ceil(c + increment)}`;
                            setTimeout(updateCounter, 40);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCounter();
                });
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    const skillsSection = document.querySelector('.skills');
    if(skillsSection) revealObserver.observe(skillsSection);
    
    const statsContainer = document.querySelector('.stats-container');
    if(statsContainer) revealObserver.observe(statsContainer);

    window.dispatchEvent(new Event('scroll'));
});