document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS animation library
    AOS.init({
        once: true,
        offset: 100,
        duration: 1000
    });

    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
    
    // Sticky Header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 10);
        }
    });

    // Back to Top Button
    const backToTopBtn = document.querySelector('.back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        });
        backToTopBtn.addEventListener('click', (e) => {
             e.preventDefault();
             window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Career page accordion
    const jobItems = document.querySelectorAll('.job-item');
    jobItems.forEach(item => {
        const header = item.querySelector('.job-header');
        const details = item.querySelector('.job-details');

        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');

            // Close all other job items
            jobItems.forEach(otherItem => {
                otherItem.classList.remove('open');
                otherItem.querySelector('.job-details').style.maxHeight = '0px';
            });

            // If the clicked item was closed, open it
            if (!isOpen) {
                item.classList.add('open');
                details.style.maxHeight = details.scrollHeight + "px";
            }
        });
    });
});