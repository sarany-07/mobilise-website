function loadComponent(placeholderId, path) {
    var el = document.getElementById(placeholderId);
    if (!el) return;
    var src = path || el.getAttribute('data-path');
    var basePath = src.replace(/(?:nav|footer)\.html$/, '') || './';

    fetch(src)
        .then(function(response) {
            if (!response.ok) throw new Error('Failed to load ' + src);
            return response.text();
        })
        .then(function(html) {
            el.innerHTML = html.replaceAll('__BASE__', basePath);
            el.querySelectorAll('script').forEach(function(script) {
                var nextScript = document.createElement('script');
                nextScript.textContent = script.textContent;
                document.body.appendChild(nextScript);
            });
        })
        .catch(console.error);
}

loadComponent('navbar-placeholder');
loadComponent('footer-placeholder');
