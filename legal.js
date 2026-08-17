function loadLegalComponent(placeholderId) {
    var element = document.getElementById(placeholderId);
    if (!element) return;
    var source = element.getAttribute('data-path');
    var basePath = source.replace(/(?:nav|footer)\.html$/, '') || './';
    fetch(source)
        .then(function(response) {
            if (!response.ok) throw new Error('Failed to load ' + source);
            return response.text();
        })
        .then(function(html) {
            element.innerHTML = html.replaceAll('__BASE__', basePath);
            element.querySelectorAll('script').forEach(function(script) {
                var executable = document.createElement('script');
                executable.textContent = script.textContent;
                document.body.appendChild(executable);
            });
        })
        .catch(console.error);
}

loadLegalComponent('navbar-placeholder');
loadLegalComponent('footer-placeholder');
