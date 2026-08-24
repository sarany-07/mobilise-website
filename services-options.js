(() => {
    const switcher = document.querySelector('[data-service-switcher]');
    if (!switcher) return ;

    const services = [
        {
            copy: 'Integrated, data-driven programmes that connect demand, campaigns and commercial growth.',
            href: './services/#full-service-marketing'
        },
        {
            copy: 'Fast, accurate and brand-aligned content that turns complex stories into action.',
            href: './services/#creative-production'
        },
        {
            copy: 'Useful, search-ready digital experiences that make your value clear and easy to act on.',
            href: './services/#design-development'
        },
        {
            copy: 'Practical content, tools and systems that help sales teams enter every conversation prepared.',
            href: './services/#sales-enablement'
        },
        {
            copy: 'Focused go-to-market plans that align people, channels and measurement around growth.',
            href: './services/#marketing-sales-strategy'
        }
    ];

    const tabs = [...switcher.querySelectorAll('[data-service-tab]')];
    const count = switcher.querySelector('.display-count');
    const copy = switcher.querySelector('.switch-display p');
    const link = switcher.querySelector('.switch-display a');

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            tabs.forEach((item) => {
                item.classList.remove('is-active');
                item.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('is-active');
            tab.setAttribute('aria-selected', 'true');
            count.textContent = `${String(index + 1).padStart(2, '0')} / 05`;
            copy.textContent = services[index].copy;
            link.href = services[index].href;
        });
    });
})();

(() => {
    const rail = document.querySelector('[data-service-accordion]');
    if (!rail) return;

    const panels = [...rail.querySelectorAll('.accordion-panel')];
    const defaultPanel = rail.querySelector('.default-panel');

    const activate = (panel) => {
        panels.forEach((item) => item.classList.toggle('is-active', item === panel));
    };

    panels.forEach((panel) => {
        panel.addEventListener('mouseenter', () => activate(panel));
        panel.addEventListener('focus', () => activate(panel));
    });

    rail.addEventListener('mouseleave', () => activate(defaultPanel));
})();

(() => {
    const orbit = document.querySelector('[data-service-orbit]');
    if (!orbit) return;

    const services = [...orbit.querySelectorAll('[data-orbit-service]')];
    const count = orbit.querySelector('.orbit-count');
    const title = orbit.querySelector('.orbit-centre h3');
    const copy = orbit.querySelector('.orbit-centre p');
    const link = orbit.querySelector('.orbit-centre a');

    const activate = (service) => {
        services.forEach((item) => item.classList.remove('is-active'));
        service.classList.add('is-active');
        count.textContent = service.dataset.count;
        title.textContent = service.dataset.title;
        copy.textContent = service.dataset.copy;
        link.href = service.href;
        link.firstChild.textContent = 'Explore this service ';
    };

    services.forEach((service) => {
        service.addEventListener('mouseenter', () => activate(service));
        service.addEventListener('focus', () => activate(service));
    });
})();
