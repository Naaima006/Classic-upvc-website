/* ==========================================================================
   NEW CLASSIC UPVC SOLUTIONS - Interactive Script Engine
   Style: Smooth, Responsive, Robust, Accessible
   Author: Senior Front-End Developer / Website Architect
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modular scripts
    initHeaderScroll();
    initMobileNav();
    initActiveNavLink();
    initScrollReveal();
    initStatsCounter();
    initGalleryFilter();
    initLightbox();
    initContactFormValidation();
    initBackToTop();
});

/**
 * 1. Header Scroll Effects (Sticky state changes)
 */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger once on load in case page was refreshed halfway down
    handleScroll();
}

/**
 * 2. Mobile Navigation Toggle (Hamburger interaction)
 */
function initMobileNav() {
    const toggleBtn = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!toggleBtn || !navMenu) return;

    // Toggle menu visibility
    const toggleMenu = () => {
        const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        toggleBtn.setAttribute('aria-expanded', !isExpanded);
        toggleBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scrolling when mobile menu is open
        document.body.style.overflow = !isExpanded ? 'hidden' : '';
    };

    toggleBtn.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // Close menu when clicking outside of navbar elements
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !toggleBtn.contains(e.target)) {
            toggleMenu();
        }
    });
}

/**
 * 3. Active Link Highlight (Examines current window pathname)
 */
function initActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const path = window.location.pathname;
    
    // Normalize path to get the page name (e.g. index.html)
    let currentPage = path.split('/').pop() || 'index.html';

    // Handle root path or subfolder defaults
    if (currentPage === '' || currentPage === '/') {
        currentPage = 'index.html';
    }

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * 4. Scroll Reveal Animations (Uses Intersection Observer API)
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if (revealElements.length === 0) return;

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve once revealed to keep layout responsive and conserve cpu
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null, // viewport
        threshold: 0.15, // trigger when 15% is visible
        rootMargin: '0px 0px -50px 0px' // offset bottom trigger slightly
    });

    revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * 5. Statistics Increments Counter
 */
function initStatsCounter() {
    const statsSection = document.querySelector('.stats-bar');
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (!statsSection || statNumbers.length === 0) return;

    let hasRun = false;

    const countUp = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds animation
            const stepTime = Math.max(Math.floor(duration / target), 10);
            let current = 0;

            const timer = setInterval(() => {
                current += Math.ceil(target / (duration / stepTime));
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(timer);
                } else {
                    stat.textContent = current;
                }
            }, stepTime);
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasRun) {
                countUp();
                hasRun = true;
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}

/**
 * 6. Gallery Sorting & Filtering (Runs on gallery.html)
 */
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterButtons.length === 0 || galleryItems.length === 0) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active state from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.classList.remove('hidden');
                    // Force refresh animation
                    item.style.animation = 'none';
                    item.offsetHeight; // trigger reflow
                    item.style.animation = null;
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
}

/**
 * 7. Gallery Image Lightbox (Supports Nav, Arrow keys, Esc closing)
 */
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryItems.length === 0) return;

    // Create lightbox modal elements dynamically if not already in markup
    let lightbox = document.querySelector('.lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-btn lightbox-close" aria-label="Close Lightbox">&times;</button>
                <button class="lightbox-btn lightbox-prev" aria-label="Previous Image">&#10094;</button>
                <img class="lightbox-img" src="" alt="Zoomed view">
                <div class="lightbox-caption"></div>
                <div class="lightbox-category"></div>
                <button class="lightbox-btn lightbox-next" aria-label="Next Image">&#10095;</button>
            </div>
        `;
        document.body.appendChild(lightbox);
    }

    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxCategory = lightbox.querySelector('.lightbox-category');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');

    let currentImages = []; // Stores currently visible items (respects active filtering)
    let currentIndex = -1;

    // Build lists of visible pictures
    const updateVisibleImagesList = () => {
        currentImages = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
    };

    const showImage = (index) => {
        if (index < 0 || index >= currentImages.length) return;
        
        currentIndex = index;
        const item = currentImages[currentIndex];
        const img = item.querySelector('img');
        const title = item.querySelector('h4')?.textContent || '';
        const category = item.querySelector('p')?.textContent || '';

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = title;
        lightboxCategory.textContent = category;
    };

    const openLightbox = (e, index) => {
        e.preventDefault();
        updateVisibleImagesList();
        
        // Find index of clicked item in the filtered set
        const filteredIndex = currentImages.indexOf(e.currentTarget);
        if (filteredIndex === -1) return;

        showImage(filteredIndex);
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    const showNext = () => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= currentImages.length) nextIndex = 0;
        showImage(nextIndex);
    };

    const showPrev = () => {
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) prevIndex = currentImages.length - 1;
        showImage(prevIndex);
    };

    // Attach click events to gallery cards
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', (e) => openLightbox(e, index));
    });

    // Close button
    closeBtn.addEventListener('click', closeLightbox);

    // Prev / Next button
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showPrev();
    });
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showNext();
    });

    // Click outside image closes lightbox
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });
}

/**
 * 8. Real-time Form Validation & Multi-factor Checks (Runs on contact.html)
 */
function initContactFormValidation() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    const fields = {
        name: {
            input: document.getElementById('formName'),
            validate: value => value.trim().length >= 3,
            errorMsg: 'Name must be at least 3 characters long.'
        },
        email: {
            input: document.getElementById('formEmail'),
            validate: value => {
                const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                return emailRegex.test(value.trim());
            },
            errorMsg: 'Please enter a valid email address.'
        },
        phone: {
            input: document.getElementById('formPhone'),
            validate: value => {
                // Allows formats like +91 9487868903, 09487868903, 9487868903
                const phoneRegex = /^[+]?[0-9\s-]{10,15}$/;
                return phoneRegex.test(value.trim());
            },
            errorMsg: 'Please enter a valid contact number (10-15 digits).'
        },
        product: {
            input: document.getElementById('formProduct'),
            validate: value => value !== '',
            errorMsg: 'Please select a solution area.'
        },
        message: {
            input: document.getElementById('formMessage'),
            validate: value => value.trim().length >= 10,
            errorMsg: 'Message must contain at least 10 characters.'
        }
    };

    // Helper: Mark field error
    const setError = (field, isValid) => {
        if (isValid) {
            field.input.classList.remove('error');
            field.input.classList.add('success');
        } else {
            field.input.classList.remove('success');
            field.input.classList.add('error');
        }
    };

    // Add live check events
    Object.keys(fields).forEach(key => {
        const field = fields[key];
        if (!field.input) return;

        // Perform validation on blur and input typing
        ['blur', 'input'].forEach(evt => {
            field.input.addEventListener(evt, () => {
                const isValid = field.validate(field.input.value);
                setError(field, isValid);
            });
        });
    });

    // Create custom submit success modal if it doesn't exist
    let successModal = document.querySelector('.form-success-modal');
    if (!successModal) {
        successModal = document.createElement('div');
        successModal.className = 'form-success-modal';
        successModal.innerHTML = `
            <div class="success-modal-content">
                <div class="success-icon-circle">&#10004;</div>
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for contacting New Classic UPVC Solutions. Our technical advisor will review your specifications and contact you shortly.</p>
                <button class="btn btn-dark modal-close-btn">Close</button>
            </div>
        `;
        document.body.appendChild(successModal);
        
        successModal.querySelector('.modal-close-btn').addEventListener('click', () => {
            successModal.classList.remove('active');
        });
    }

    // Submit handler
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        // Check validation status for all fields
        Object.keys(fields).forEach(key => {
            const field = fields[key];
            if (!field.input) return;

            const isValid = field.validate(field.input.value);
            setError(field, isValid);
            
            if (!isValid) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Mock post submission processes
            console.log('Form data valid. Sending request for: ', {
                name: fields.name.input.value,
                email: fields.email.input.value,
                phone: fields.phone.input.value,
                product: fields.product.input.value,
                message: fields.message.input.value
            });

            // Trigger Modal UI
            successModal.classList.add('active');

            // Reset inputs & classes
            contactForm.reset();
            Object.keys(fields).forEach(key => {
                const field = fields[key];
                if (!field.input) return;
                field.input.classList.remove('success', 'error');
            });
        }
    });
}

/**
 * 9. Scroll to top button toggler
 */
function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
