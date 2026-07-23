console.log("contact.js loaded");

document.addEventListener('submit', async (e) => {
    // Event delegation: check if the submitted form is our contact form
    if (e.target && (e.target.id === 'contact-form' || e.target.classList.contains('contact-form'))) {
        console.log("submit intercepted");
        e.preventDefault(); // Stop page reload immediately
        
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        
        // Find the success message div (it should be right after the form)
        let successMessage = document.getElementById('contact-success');
        if (!successMessage) {
            successMessage = form.nextElementSibling;
        }
        
        if (!submitBtn) return;
        
        const originalBtnContent = submitBtn.innerHTML;
        
        // Disable button and show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        try {
            const formData = new FormData(form);
            formData.append('_captcha', 'false'); // Disable captcha redirect
            
            // Send the request via AJAX
            const response = await fetch('https://formsubmit.co/ajax/24patel2028@gmail.com', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Hide form, show success message
                form.style.display = 'none';
                if (successMessage) {
                    successMessage.style.display = 'block';
                }

                // Reset after 5 seconds
                setTimeout(() => {
                    if (successMessage) {
                        successMessage.style.display = 'none';
                    }
                    form.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnContent;
                    form.style.display = 'block';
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
