const sectionsToLoad = [
    { id: 'navbar-container', file: 'sections/navbar.html' },
    { id: 'hero-container', file: 'sections/hero.html' },
    { id: 'about-container', file: 'sections/about.html' },
    { id: 'experience-container', file: 'sections/experience.html' },
    { id: 'education-container', file: 'sections/education.html' },
    { id: 'projects-container', file: 'sections/projects.html' },
    { id: 'skills-container', file: 'sections/skills.html' },
    { id: 'achievements-container', file: 'sections/achievements.html' },
    { id: 'contact-container', file: 'sections/contact.html' },
    { id: 'footer-container', file: 'sections/footer.html' }
];

async function loadSections() {
    for (const section of sectionsToLoad) {
        try {
            const response = await fetch(section.file);
            const html = await response.text();
            document.getElementById(section.id).innerHTML = html;
        } catch (error) {
            console.error(`Error loading ${section.file}:`, error);
        }
    }
    // Fire event after loading all sections
    document.dispatchEvent(new Event('sectionsLoaded'));
}

document.addEventListener('DOMContentLoaded', loadSections);

// --- Contact Form AJAX Logic ---
document.addEventListener('submit', async (e) => {
    if (e.target && (e.target.id === 'contact-form' || e.target.classList.contains('contact-form'))) {
        e.preventDefault(); 
        
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const container = form.parentElement;
        
        if (!submitBtn) return;
        
        // Ensure success message exists even if the HTML is heavily cached by the browser
        let successMessage = document.getElementById('contact-success');
        if (!successMessage) {
            successMessage = document.createElement('div');
            successMessage.id = 'contact-success';
            successMessage.style.display = 'none';
            successMessage.style.textAlign = 'center';
            successMessage.style.padding = '40px 20px';
            successMessage.style.height = '100%';
            successMessage.style.display = 'flex';
            successMessage.style.flexDirection = 'column';
            successMessage.style.justifyContent = 'center';
            successMessage.style.alignItems = 'center';
            
            successMessage.innerHTML = `
                <div style="background: linear-gradient(135deg, #34d399, #10b981); width: 64px; height: 64px; border-radius: 16px; display: inline-flex; align-items: center; justify-content: center; box-shadow: 0 10px 25px -5px rgba(16, 185, 129, 0.5); margin-bottom: 24px; border: 1px solid rgba(255,255,255,0.2);">
                    <i class="fas fa-check" style="color: white; font-size: 2.2rem; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));"></i>
                </div>
                <h3 style="font-size: 1.8rem; margin-bottom: 12px; font-family: 'Outfit', sans-serif; color: var(--accent-gold);">Message Sent!</h3>
                <p style="color: var(--text-muted); font-size: 1.1rem;">Thanks for reaching out! I'll get back to you soon.</p>
            `;
            container.appendChild(successMessage);
        } else {
            // If it does exist, update its styling to match the new requested UI
            successMessage.style.display = 'flex';
            successMessage.style.flexDirection = 'column';
            successMessage.style.justifyContent = 'center';
            successMessage.style.alignItems = 'center';
            successMessage.innerHTML = `
                <div style="background: linear-gradient(135deg, #34d399, #10b981); width: 64px; height: 64px; border-radius: 16px; display: inline-flex; align-items: center; justify-content: center; box-shadow: 0 10px 25px -5px rgba(16, 185, 129, 0.5); margin-bottom: 24px; border: 1px solid rgba(255,255,255,0.2);">
                    <i class="fas fa-check" style="color: white; font-size: 2.2rem; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));"></i>
                </div>
                <h3 style="font-size: 1.8rem; margin-bottom: 12px; font-family: 'Outfit', sans-serif; color: var(--accent-gold);">Message Sent!</h3>
                <p style="color: var(--text-muted); font-size: 1.1rem;">Thanks for reaching out! I'll get back to you soon.</p>
            `;
        }
        
        // Hide it initially for the animation logic
        successMessage.style.display = 'none';
        
        const originalBtnContent = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        try {
            const formData = new FormData(form);
            formData.append('_captcha', 'false'); 
            
            const response = await fetch('https://formsubmit.co/ajax/24patel2028@gmail.com', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Freeze the container height so the UI doesn't jump
                const formHeight = form.offsetHeight;
                container.style.minHeight = formHeight + 'px';
                
                form.style.display = 'none';
                successMessage.style.display = 'flex';

                setTimeout(() => {
                    successMessage.style.display = 'none';
                    form.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnContent;
                    form.style.display = 'block';
                    container.style.minHeight = 'auto'; // release the height lock
                }, 5000);
            } else {
                throw new Error('Failed to send message.');
            }
        } catch (error) {
            console.error('Contact Form Error:', error);
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnContent;
            alert('Something went wrong. Please try sending an email directly.');
        }
    }
});