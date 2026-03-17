document.addEventListener('DOMContentLoaded', () => {

    lucide.createIcons();


    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        

        const menuLinks = mobileMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }


    gsap.registerPlugin(ScrollTrigger);


    const fadeUpElements = document.querySelectorAll('.gsap-fade-up');
    fadeUpElements.forEach(el => {
        gsap.fromTo(el, 
            { y: 40, opacity: 0, autoAlpha: 0 },
            { 
                y: 0, 
                opacity: 1, 
                autoAlpha: 1, 
                duration: 0.8, 
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });


    const fadeLeftElements = document.querySelectorAll('.gsap-fade-left');
    fadeLeftElements.forEach(el => {
        gsap.fromTo(el, 
            { x: 40, opacity: 0, autoAlpha: 0 },
            { 
                x: 0, 
                opacity: 1, 
                autoAlpha: 1, 
                duration: 0.8, 
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });


    const fadeRightElements = document.querySelectorAll('.gsap-fade-right');
    fadeRightElements.forEach(el => {
        gsap.fromTo(el, 
            { x: -40, opacity: 0, autoAlpha: 0 },
            { 
                x: 0, 
                opacity: 1, 
                autoAlpha: 1, 
                duration: 0.8, 
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });
});
