/* ==========================================================================
   Wahith Kani M. Portfolio Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    const header = document.getElementById('main-header');
    
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileClose = document.getElementById('mobile-close');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const formSubmitBtn = document.getElementById('form-submit-btn');

    // ==========================================================================
    // 1. Theme Configuration (Dark / Light Mode)
    // ==========================================================================
    // Check saved theme or default to system preference (dark theme preferred)
    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
    }

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
    });

    // ==========================================================================
    // 2. Sticky Header Behavior
    // ==========================================================================
    const handleScrollHeader = () => {
        if (window.scrollY > 50) {
            header.classList.add('scroll-nav');
        } else {
            header.classList.remove('scroll-nav');
        }
    };
    
    window.addEventListener('scroll', handleScrollHeader);
    handleScrollHeader(); // Trigger on load in case page is loaded scrolled

    // ==========================================================================
    // 3. Mobile Navigation Menu Toggle
    // ==========================================================================
    mobileToggle.addEventListener('click', () => {
        mobileNav.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    });

    const closeMobileNav = () => {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    };

    mobileClose.addEventListener('click', closeMobileNav);

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });

    // ==========================================================================
    // 4. Scroll Spy (Highlight Active Nav Link)
    // ==========================================================================
    const scrollSpy = () => {
        const scrollPosition = window.scrollY + window.innerHeight / 3;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Update Desktop Nav
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });

                // Update Mobile Nav
                mobileLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', scrollSpy);
    scrollSpy();

    // ==========================================================================
    // 5. Dynamic Project Filter Logic
    // ==========================================================================
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active filter button state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Trigger tiny delay for CSS opacity transitions
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    // Match display hide timing with CSS animations
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ==========================================================================
    // 6. Contact Form Verification & Mock Submission
    // ==========================================================================
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            // Clear previous feedback
            formFeedback.className = 'form-feedback';
            formFeedback.innerText = '';
            formFeedback.style.display = 'none';

            if (!name || !email || !subject || !message) {
                showFeedback('All fields are required.', 'error');
                return;
            }

            // Simulate loading state
            formSubmitBtn.disabled = true;
            formSubmitBtn.innerHTML = 'Sending... <i class="fa-solid fa-circle-notch fa-spin"></i>';

            setTimeout(() => {
                // Simulate success
                showFeedback(`Thank you, ${name}! Your message has been sent successfully.`, 'success');
                contactForm.reset();
                formSubmitBtn.disabled = false;
                formSubmitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
            }, 1800);
        });
    }

    const showFeedback = (message, type) => {
        formFeedback.className = `form-feedback ${type}`;
        formFeedback.innerText = message;
        formFeedback.style.display = 'block';
    };
});
