// 0. Load Shared Components (nav + footer)
function loadComponent(placeholderId, path) {
    var el = document.getElementById(placeholderId);
    if (!el) return;
    var src = path || el.getAttribute('data-path');
    var basePath = src.replace(/(?:nav|footer)\.html$/, '') || './';
    fetch(src)
        .then(function(r) { return r.text(); })
        .then(function(html) {
            el.innerHTML = html.replaceAll('__BASE__', basePath);
            el.querySelectorAll('script').forEach(function(s) {
                var ns = document.createElement('script');
                ns.textContent = s.textContent;
                document.body.appendChild(ns);
            });
        })
        .catch(console.error);
}
loadComponent('navbar-placeholder');
loadComponent('footer-placeholder');

gsap.registerPlugin(ScrollTrigger);
window.addEventListener('load', () => {
    // 1. Watermark Movement
    if (document.querySelector(".scrolling-text")) {
        gsap.to(".scrolling-text", {
            xPercent: -40,
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 0.5
            }
        });
    }

    // 2. Hero Reveal
    gsap.from(".k-title", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
    });

    // 3. Industry Row Reveal
    gsap.utils.toArray('.industry-item').forEach((item) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 88%",
                toggleActions: "play none none reverse"
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });
    });
});
