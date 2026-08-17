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

// GSAP Intro Animation
window.addEventListener('load', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const growWrap = document.querySelector(".grow-wrap");
    const growLetters = gsap.utils.toArray(".grow-wrap span");

    if (reduceMotion) {
        growLetters.forEach(letter => letter.style.visibility = "visible");
        if (growWrap) growWrap.classList.add("typing-done");
    } else {
        const typeGrow = () => {
            if (growWrap) growWrap.classList.remove("typing-done");
            growLetters.forEach(letter => letter.style.visibility = "hidden");

            growLetters.forEach((letter, index) => {
                setTimeout(() => {
                    letter.style.visibility = "visible";
                }, index * 180);
            });

            setTimeout(() => {
                if (growWrap) growWrap.classList.add("typing-done");
            }, growLetters.length * 180 + 700);
        };

        typeGrow();
        setInterval(typeGrow, 2600);
    }

    // Reveal Rest of Title
    gsap.from(".display-title", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        delay: 0.3,
        ease: "power4.out"
    });

    // Reveal Info Card
    gsap.from(".info-card", {
        x: 50,
        opacity: 0,
        duration: 1.2,
        delay: 0.5,
        ease: "power4.out"
    });

});

// Mobile Fallback for Accordion
if (window.matchMedia("(max-width: 1024px)").matches) {
    const accItems = document.querySelectorAll('.acc-item');
    accItems.forEach(item => {
        item.addEventListener('click', () => {
            const isOpen = item.classList.contains('active-mobile');
            accItems.forEach(el => {
                el.classList.remove('active-mobile');
                el.querySelector('.acc-body').style.maxHeight = "0";
            });
            
            if (!isOpen) {
                item.classList.add('active-mobile');
                item.querySelector('.acc-body').style.maxHeight = "400px";
            }
        });
    });
}
