function loadComponent(placeholderId, path) {
    const el = document.getElementById(placeholderId);
    if (!el) return;
    const src = path || el.getAttribute('data-path');
    const basePath = src.replace(/(?:nav|footer)\.html$/, '') || './';
    fetch(src)
        .then(r => { if (!r.ok) throw new Error('Failed to load ' + src); return r.text(); })
        .then(html => {
            el.innerHTML = html.replaceAll('__BASE__', basePath);
            // Re-execute any <script> tags in the injected HTML
            el.querySelectorAll('script').forEach(function(s) {
                var ns = document.createElement('script');
                ns.textContent = s.textContent;
                document.body.appendChild(ns);
            });
        })
        .catch(console.error);
}

document.addEventListener('DOMContentLoaded', () => {
    loadComponent('navbar-placeholder');
    loadComponent('footer-placeholder');

    const contactForm = document.getElementById('mobiliseContact');
    const submitBtn = document.getElementById('subBtn');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Visual Feedback - Processing State
        submitBtn.disabled = true;
        submitBtn.innerText = "SENDING...";
        submitBtn.style.opacity = "0.7";

        // 2. Simulate an API Call
        setTimeout(() => {
            // Success State
            submitBtn.innerText = "SUCCESS ✓";
            submitBtn.style.background = "#28a745"; // Success Green
            submitBtn.style.opacity = "1";
            
            // Optional: Reset form after success
            // contactForm.reset();
            
            console.log("Form successfully submitted!");
        }, 1500);
    });
});
