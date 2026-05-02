document.addEventListener('DOMContentLoaded', () => {
    
    // --- Sticky Navbar & Mobile Menu ---
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navList = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky header on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    mobileToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navList.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // --- Scroll Reveal Animation ---
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load
    revealOnScroll();



    // --- Before / After Slider ---
    const slider = document.querySelector('.ba-slider');
    if (slider) {
        const before = slider.querySelector('.image-before');
        const beforeImage = before.querySelector('img');
        const handle = slider.querySelector('.slider-handle');
        let isActive = false;

        // Ensure the before image maintains full width of the container
        const setWidths = () => {
            let width = slider.offsetWidth;
            beforeImage.style.width = `${width}px`;
        };
        
        window.addEventListener('resize', setWidths);
        setWidths(); // Initial set

        const slide = (x) => {
            let sliderBounds = slider.getBoundingClientRect();
            let xPos = x - sliderBounds.left;
            
            // Limit bounds
            if (xPos < 0) xPos = 0;
            if (xPos > sliderBounds.width) xPos = sliderBounds.width;
            
            let percentage = (xPos / sliderBounds.width) * 100;
            
            before.style.width = `${percentage}%`;
            handle.style.left = `${percentage}%`;
        };

        // Mouse events
        handle.addEventListener('mousedown', () => isActive = true);
        window.addEventListener('mouseup', () => isActive = false);
        window.addEventListener('mousemove', (e) => {
            if (!isActive) return;
            slide(e.pageX);
        });

        // Touch events for mobile
        handle.addEventListener('touchstart', () => isActive = true);
        window.addEventListener('touchend', () => isActive = false);
        window.addEventListener('touchmove', (e) => {
            if (!isActive) return;
            slide(e.touches[0].pageX);
        });
    }

    // --- Lightbox Gallery ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.getAttribute('data-src');
            if (imgSrc) {
                lightboxImg.src = imgSrc;
                lightbox.classList.add('active');
            }
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
            setTimeout(() => { lightboxImg.src = ''; }, 300); // clear after transition
        });
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                setTimeout(() => { lightboxImg.src = ''; }, 300);
            }
        });
    }
});
