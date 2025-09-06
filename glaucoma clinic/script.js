// GSAP Animations and Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Hero Section Animations
    // Ensure buttons are visible first
    gsap.set('.hero-buttons .btn', { opacity: 1, visibility: 'visible' });
    
    const heroTimeline = gsap.timeline();
    
    heroTimeline
        .from('.hero-title', {
            duration: 1,
            y: 100,
            opacity: 0,
            ease: 'power3.out'
        })
        .from('.hero-subtitle', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.5')
        // .from('.hero-buttons .btn', {
        //     duration: 0.8,
        //     y: 30,
        //     scale: 0.8,
        //     stagger: 0.2,
        //     ease: 'back.out(1.7)'
        // }, '-=0.3')
        .from('.hero-buttons', {
        duration: 1,           // Same as original button timing
        y: 50,                   // Same movement as set in CSS
        opacity: 0,              // Fade in
        // stagger: 0.2,            
        ease: 'power3.out'       // Same easing as text elements
    }, '-=0.3')


        .from('.hero-visual', {
            duration: 3,
            scale: 0,
            opacity: 0,
            ease: 'back.out(1.7)'
        }, '-=2')
        .from('.hero-accent', {
            duration: 1,
            scale: 0,
            opacity: 0,
            ease: 'back.out(1.7)'
        }, '-=0.5');










    // Section reveal animations
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out'
        });
    });

    gsap.utils.toArray('.section-subtitle').forEach(subtitle => {
        gsap.from(subtitle, {
            scrollTrigger: {
                trigger: subtitle,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.2
        });
    });





    // About section animations


    // Register ScrollTrigger plugin
        gsap.registerPlugin(ScrollTrigger);

        // Section header animation
        gsap.from('.section-header', {
            scrollTrigger: {
                trigger: '.section-header',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            y: -30,
            opacity: 0,
            ease: 'power3.out'
        });

        // About intro animation
        gsap.from('.about-intro', {
            scrollTrigger: {
                trigger: '.about-intro',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 1.2,
            x: -50,
            opacity: 0,
            ease: 'power3.out'
        });

        // Stats card animation
        gsap.from('.stats-card', {
            scrollTrigger: {
                trigger: '.stats-card',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 1.2,
            x: 50,
            opacity: 0,
            ease: 'power3.out'
        });

     

   
     

        // Stats counter animation
        gsap.fromTo('.stat', 
            { textContent: '0+' },
            {
                scrollTrigger: {
                    trigger: '.stats-card',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                duration: 2,
                textContent: '15+',
                ease: 'power2.out',
                snap: { textContent: 1 }
            }
        );

        // Floating animation for stats card
        gsap.to('.stats-card', {
            y: -5,
            duration: 2,
            ease: 'power2.inOut',
            yoyo: true,
            repeat: -1
        });






    // gsap.from('.about-text', {
    //     scrollTrigger: {
    //         trigger: '.about-text',
    //         start: 'top 80%',
    //         end: 'bottom 20%',
    //         toggleActions: 'play none none reverse'
    //     },
    //     duration: 1.2,
    //     x: -100,
    //     opacity: 0,
    //     ease: 'power3.out'
    // });

    // gsap.from('.about-visual', {
    //     scrollTrigger: {
    //         trigger: '.about-visual',
    //         start: 'top 80%',
    //         end: 'bottom 20%',
    //         toggleActions: 'play none none reverse'
    //     },
    //     duration: 1.2,
    //     x: 100,
    //     opacity: 0,
    //     ease: 'power3.out'
    // });


    // gsap.from('.feature', {
    //     scrollTrigger: {
    //         trigger: '.about-features',
    //         start: 'top 80%',
    //         end: 'bottom 20%',
    //         toggleActions: 'play none none reverse'
    //     },
    //     duration: 0.8,
    //     y: 50,
    //     opacity: 0,
    //     stagger: 0.2,
    //     ease: 'power3.out'
    // });











    // Doctor section animations
    gsap.from('.doctor-image', {
        scrollTrigger: {
            trigger: '.doctor-content',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1.2,
        x: -100,
        opacity: 0,
        ease: 'power3.out'
    });

    gsap.from('.doctor-info', {
        scrollTrigger: {
            trigger: '.doctor-content',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1.2,
        x: 100,
        opacity: 0,
        ease: 'power3.out',
        delay: 0.3
    });

    // Vision, Mission, Values cards animation
    gsap.from('.vmv-card', {
        scrollTrigger: {
            trigger: '.vmv-grid',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 100,
        opacity: 0,
        stagger: 0.3,
        ease: 'power3.out'
    });

    // CTA section animation
    gsap.from('.cta-content h2', {
        scrollTrigger: {
            trigger: '.cta',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'power3.out'
    });

    gsap.from('.cta-content p', {
        scrollTrigger: {
            trigger: '.cta',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 30,
        opacity: 0,
        ease: 'power3.out',
        delay: 0.2
    });

    gsap.from('.cta-buttons .btn', {
        scrollTrigger: {
            trigger: '.cta',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.4
    });

    // Contact section animations
    gsap.from('.contact-info', {
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1.2,
        x: -50,
        opacity: 0,
        ease: 'power3.out'
    });

    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1.2,
        x: 50,
        opacity: 0,
        ease: 'power3.out',
        delay: 0.3
    });

    // Form elements individual animation
    gsap.from('.form-group', {
        scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.6,
        y: 20,
        opacity: 0,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.5
    });

    // Footer animation
    gsap.from('.footer-section', {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 90%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Parallax effect for hero background
    gsap.to('.hero', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        yPercent: -50,
        ease: 'none'
    });

    // Button hover animations
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1.05,
                ease: 'power2.out'
            });
        });

        button.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1,
                ease: 'power2.out'
            });
        });
    });

    // Card hover animations
    document.querySelectorAll('.feature, .vmv-card, .about-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                y: -10,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                y: 0,
                ease: 'power2.out'
            });
        });
    });

    // Form submission handling
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Animate button on submission
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            gsap.to(submitButton, {
                duration: 0.3,
                scale: 0.95,
                ease: 'power2.out',
                onComplete: function() {
                    submitButton.textContent = 'Sending...';
                    submitButton.disabled = true;
                    
                    // Simulate form submission
                    setTimeout(() => {
                        submitButton.textContent = 'Message Sent!';
                        submitButton.style.background = '#27AE60';
                        
                        setTimeout(() => {
                            submitButton.textContent = originalText;
                            submitButton.disabled = false;
                            submitButton.style.background = '';
                            contactForm.reset();
                        }, 2000);
                    }, 1500);
                }
            });
        });
    }

    // Initialize ScrollTrigger refresh
    ScrollTrigger.refresh();
});

// Additional utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth page loading
window.addEventListener('load', function() {
    // Page is fully loaded, refresh ScrollTrigger
    ScrollTrigger.refresh();
});