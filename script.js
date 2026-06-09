//GSAP
gsap.registerPlugin(ScrollTrigger);


//Loader
window.addEventListener("load", () => {

    const tl = gsap.timeline();

    tl.to(".loader-logo", {
        scale: 1.2,
        duration: 1
    })

        .to(".loader-logo", {
            opacity: 0,
            duration: 0.6
        })

        .to(".loader", {
            yPercent: -100,
            duration: 1.2,
            ease: "power4.inOut"
        })

        .from(".hero-title", {
            y: 100,
            opacity: 0,
            duration: 1.4,
            ease: "power4.out"
        }, "-=.5")

        .from(".hero-content p", {
            y: 50,
            opacity: 0,
            duration: 1
        }, "-=1")

        .from(".hero-buttons .btn", {
            y: 50,
            opacity: 0,
            stagger: 0.2,
            duration: 0.8
        }, "-=.8");

});

// Navbar
window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});

//Hero
gsap.to(".hero video", {
    scale: 1.2,
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

gsap.to(".hero-content", {
    y: 200,
    opacity: 0,
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// About
gsap.from(".about-left", {
    x: -100,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
        trigger: ".about",
        start: "top 75%"
    }
});

gsap.from(".about-right", {
    x: 100,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
        trigger: ".about",
        start: "top 75%"
    }
});

// Section_Titles

gsap.utils.toArray(".section-title").forEach(title => {

    gsap.from(title, {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: title,
            start: "top 85%"
        }
    });

});

//Project_cards

gsap.utils.toArray(".project-card").forEach(card => {

    gsap.from(card, {
        y: 120,
        opacity: 0,
        duration: 1.4,
        ease: "power4.out",
        scrollTrigger: {
            trigger: card,
            start: "top 80%"
        }
    });

});

// Image Gallery

const horizontalSection = document.querySelector(".horizontal-section");

if (horizontalSection) {

    gsap.to(horizontalSection, {
        xPercent: -66.66,
        ease: "none",
        scrollTrigger: {
            trigger: ".horizontal-wrapper",
            pin: true,
            scrub: 1,
            end: "+=3000"
        }
    });

}

// Philosophy_cards

gsap.utils.toArray(".philosophy-card").forEach((card, index) => {

    gsap.from(card, {
        y: 80,
        opacity: 0,
        duration: 1,
        delay: index * 0.15,
        scrollTrigger: {
            trigger: card,
            start: "top 85%"
        }
    });

});

// Timeline Animations

gsap.utils.toArray(".timeline-item").forEach(item => {

    gsap.from(item, {
        x: -100,
        opacity: 0,
        duration: 1.2,
        scrollTrigger: {
            trigger: item,
            start: "top 85%"
        }
    });

});

// Testimonials

gsap.utils.toArray(".testimonial-card").forEach((card, i) => {

    gsap.from(card, {
        y: 100,
        opacity: 0,
        rotateX: 15,
        duration: 1,
        delay: i * 0.15,
        scrollTrigger: {
            trigger: card,
            start: "top 90%"
        }
    });

});

// ContactForm

gsap.from(".contact-content", {
    y: 120,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
        trigger: ".contact",
        start: "top 75%"
    }
});

// Counter 

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    ScrollTrigger.create({
        trigger: counter,
        start: "top 85%",

        onEnter: () => {

            const target = +counter.getAttribute("data-target");

            let obj = {
                value: 0
            };

            gsap.to(obj, {
                value: target,
                duration: 2.5,
                ease: "power2.out",

                onUpdate: () => {

                    counter.innerText =
                        Math.floor(obj.value).toLocaleString();

                }
            });

        }
    });

});

// Image_Paralax

gsap.utils.toArray(".project-image img").forEach(image => {

    gsap.to(image, {
        yPercent: 15,

        scrollTrigger: {
            trigger: image,
            scrub: true
        }
    });

});

// Scroll Indicator

gsap.to(".scroll-indicator", {
    y: 15,
    repeat: -1,
    yoyo: true,
    duration: 1.2,
    ease: "power1.inOut"
});

// Hover Effect

document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        gsap.to(btn, {
            scale: 1.05,
            duration: 0.3
        });

    });

    btn.addEventListener("mouseleave", () => {

        gsap.to(btn, {
            scale: 1,
            duration: 0.3
        });

    });

});

// Glow

document.querySelectorAll(
    ".philosophy-card, .testimonial-card, .stat-card"
).forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `
        radial-gradient(
        circle at ${x}px ${y}px,
        rgba(212,175,55,.18),
        rgba(255,255,255,.03) 40%
        )`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background =
            "rgba(255,255,255,.03)";

    });

});

// Footer

gsap.from("footer", {
    y: 100,
    opacity: 0,
    duration: 1.2,
    scrollTrigger: {
        trigger: "footer",
        start: "top 90%"
    }
});

// Refresh

ScrollTrigger.refresh();