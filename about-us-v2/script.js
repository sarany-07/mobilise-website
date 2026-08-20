function loadComponent(selector, file, basePath) {
    const container = document.querySelector(selector);

    if (!container) return Promise.resolve();

    return fetch(file)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Unable to load ${file}: ${response.status}`);
            }

            return response.text();
        })
        .then((markup) => {
            container.innerHTML = markup.replaceAll('__BASE__', basePath);

            container.querySelectorAll('script').forEach((oldScript) => {
                const newScript = document.createElement('script');

                Array.from(oldScript.attributes).forEach((attribute) => {
                    newScript.setAttribute(attribute.name, attribute.value);
                });

                newScript.textContent = oldScript.textContent;
                oldScript.replaceWith(newScript);
            });
        })
        .catch((error) => {
            console.error(error);
        });
}

function animateProofNumbers() {
    const counters = document.querySelectorAll('[data-count]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const revealCounter = (counter) => {
        if (counter.dataset.animated === 'true') return;

        counter.dataset.animated = 'true';
        const target = Number(counter.dataset.count);
        const suffix = counter.dataset.suffix || '';

        if (reduceMotion) {
            counter.textContent = `${target}${suffix}`;
            return;
        }

        const duration = 900;
        const startedAt = performance.now();

        const update = (now) => {
            const progress = Math.min((now - startedAt) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = `${Math.round(target * eased)}${suffix}`;

            if (progress < 1) requestAnimationFrame(update);
        };

        requestAnimationFrame(update);
    };

    if (!('IntersectionObserver' in window)) {
        counters.forEach(revealCounter);
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            revealCounter(entry.target);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.35 });

    counters.forEach((counter) => observer.observe(counter));
}

function revealSections() {
    const elements = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        elements.forEach((element) => element.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });

    elements.forEach((element, index) => {
        element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
        observer.observe(element);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    loadComponent('#navbar-placeholder', '../nav.html', '../');
    revealSections();
    animateProofNumbers();
});
