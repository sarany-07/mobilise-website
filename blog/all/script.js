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

var seeMoreBtn = document.getElementById('seeMoreBlogs');
var searchInput = document.getElementById('blogSearch');
var yearFilter = document.getElementById('yearFilter');
var noResults = document.getElementById('noBlogResults');
var blogCards = Array.prototype.slice.call(document.querySelectorAll('.blog-card'));
var visibleLimit = blogCards.length - document.querySelectorAll('.blog-card.is-hidden').length;

function hasActiveFilters() {
    var query = searchInput ? searchInput.value.trim() : '';
    var year = yearFilter ? yearFilter.value : 'all';
    return query !== '' || year !== 'all';
}

function updateVisibleBlogs() {
    var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var year = yearFilter ? yearFilter.value : 'all';
    var visibleCount = 0;

    blogCards.forEach(function(card) {
        var index = blogCards.indexOf(card);
        var text = card.textContent.toLowerCase();
        var date = card.querySelector('span') ? card.querySelector('span').textContent : '';
        var matchesSearch = !query || text.indexOf(query) !== -1;
        var matchesYear = year === 'all' || date.indexOf(year) !== -1;
        var filteredOut = !matchesSearch || !matchesYear;

        card.classList.toggle('is-filtered', filteredOut);

        if (hasActiveFilters()) {
            card.classList.remove('is-hidden');
        } else {
            card.classList.toggle('is-hidden', index >= visibleLimit);
        }

        if (!filteredOut && !card.classList.contains('is-hidden')) {
            visibleCount++;
        }
    });

    if (seeMoreBtn) {
        seeMoreBtn.style.display = hasActiveFilters() || visibleLimit >= blogCards.length ? 'none' : 'inline-block';
    }

    if (noResults) {
        noResults.classList.toggle('is-visible', visibleCount === 0);
    }
}

if (seeMoreBtn) {
    seeMoreBtn.addEventListener('click', function() {
        visibleLimit += 3;
        updateVisibleBlogs();
    });
}

if (searchInput) {
    searchInput.addEventListener('input', updateVisibleBlogs);
}

if (yearFilter) {
    yearFilter.addEventListener('change', updateVisibleBlogs);
}
