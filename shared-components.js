(function enableDirectFileComponents() {
    if (window.location.protocol !== 'file:') return;

    function componentBase(element) {
        var source = element.getAttribute('data-path') || '';
        return source.replace(/(?:nav|footer)\.html$/, '') || './';
    }

    function addStyles(basePath) {
        if (document.getElementById('fileComponentStyles')) return;
        var stylesheet = document.createElement('link');
        stylesheet.id = 'fileComponentStyles';
        stylesheet.rel = 'stylesheet';
        stylesheet.href = basePath + 'shared-components.css';
        document.head.appendChild(stylesheet);
    }

    function renderNavigation(element, basePath) {
        element.innerHTML = [
            '<nav class="file-nav" aria-label="Primary navigation">',
            '<div class="file-nav__bar">',
            '<a class="file-nav__logo" href="' + basePath + 'index.html"><img src="' + basePath + 'images/mobilise_new_logo.png" alt="MOBILISE home" width="1336" height="367"></a>',
            '<div class="file-nav__links">',
            '<a href="' + basePath + 'services/index.html">Services</a><a href="' + basePath + 'about-us/index.html">About</a><a href="' + basePath + 'inside/index.html">Inside</a><a href="' + basePath + 'blog/index.html?view=all">Blogs</a><a href="' + basePath + 'careers/index.html">Careers</a><a class="file-nav__contact" href="' + basePath + 'contact/index.html">Contact us</a>',
            '</div>',
            '<button class="file-nav__toggle" type="button" aria-expanded="false" aria-controls="fileMobileNav">Menu</button>',
            '</div>',
            '<div class="file-nav__mobile" id="fileMobileNav"><a href="' + basePath + 'services/index.html">Services</a><a href="' + basePath + 'about-us/index.html">About</a><a href="' + basePath + 'inside/index.html">Inside</a><a href="' + basePath + 'blog/index.html?view=all">Blogs</a><a href="' + basePath + 'careers/index.html">Careers</a><a href="' + basePath + 'contact/index.html">Contact us</a></div>',
            '</nav>'
        ].join('');

        var toggle = element.querySelector('.file-nav__toggle');
        var mobile = element.querySelector('.file-nav__mobile');
        toggle.addEventListener('click', function() {
            var isOpen = mobile.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(isOpen));
            toggle.textContent = isOpen ? 'Close' : 'Menu';
        });
    }

    function renderFooter(element, basePath) {
        element.innerHTML = [
            '<footer class="file-footer">',
            '<div class="file-footer__grid">',
            '<div class="file-footer__brand"><a class="file-footer__logo" href="' + basePath + 'index.html" aria-label="MOBILISE home"><img src="' + basePath + 'images/mobilise_new_logo.png" alt="MOBILISE" width="1336" height="367"></a><p>We bring clarity where there’s complexity and precision where it matters.</p></div>',
            '<div><h2>Explore</h2><a href="' + basePath + 'services/index.html">Services</a><a href="' + basePath + 'about-us/index.html">About</a><a href="' + basePath + 'blog/index.html?view=all">Insights</a><a href="' + basePath + 'careers/index.html">Careers</a></div>',
            '<div><h2>Connect</h2><a href="' + basePath + 'contact/index.html">Contact us</a><a href="https://www.linkedin.com/company/mobiliseinc/">LinkedIn</a></div>',
            '</div>',
            '<div class="file-footer__meta"><p>Copyright © 2026 MOBILISE. All rights reserved.</p><div><a href="' + basePath + 'privacy-policy/index.html">Privacy policy</a><a href="' + basePath + 'terms/index.html">Terms</a></div></div>',
            '</footer>'
        ].join('');
    }

    function renderDirectFileComponents() {
        var navigation = document.getElementById('navbar-placeholder');
        var footer = document.getElementById('footer-placeholder');
        var reference = navigation || footer;
        if (!reference) return;
        var basePath = componentBase(reference);
        addStyles(basePath);
        if (navigation) renderNavigation(navigation, componentBase(navigation));
        if (footer) renderFooter(footer, componentBase(footer));

        document.querySelectorAll('a[href]').forEach(function(link) {
            var href = link.getAttribute('href');
            if (!href || href.charAt(0) === '#' || /^(?:https?:|mailto:|tel:)/.test(href)) return;
            if (href.endsWith('/')) link.setAttribute('href', href + 'index.html');
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', renderDirectFileComponents);
    } else {
        renderDirectFileComponents();
    }
})();
