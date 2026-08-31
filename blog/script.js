/*
 * Simple blog CMS
 * Add a post here, then link to it with: blog/?post=your-slug
 * The archive at blog/?view=all and related cards update automatically.
 */
const blogPosts = {
    'death-of-curiosity-in-marketing': {
        title: 'The death of curiosity in marketing',
        seoTitle: 'The Death of Curiosity in Marketing | MOBILISE',
        description: 'Why certainty, dashboards and faster answers can weaken curiosity—and how marketers can use data and AI to investigate more deeply.',
        excerpt: 'Why the better marketers will remain slightly suspicious of how quickly they think they know why.',
        category: 'Marketing strategy', date: '2026-08-18', modified: '2026-08-18', author: 'KK',
        subtitle: 'The certainty trap', image: null,
        imageAlt: 'The Death of Curiosity in Marketing by MOBILISE',
        placeholder: { label: 'New insight', text: 'Curiosity\nover certainty.' },
        content: [
            ['p', 'I wonder if certainty has become one of the biggest enemies of curiosity in marketing.'],
            ['p', 'We have never had this much information at our disposal, yet I’m not convinced it has made us proportionately better at understanding people. If anything, having an answer available for almost everything may have made us a little too comfortable with the answers we get.'],
            ['p', 'A dashboard tells us conversions are up 18%. Good news, the campaign worked!'],
            ['p', 'Except maybe the competition raised its prices, availability changed, sales did something differently or the category simply had a good month. The 18% is still correct; what deserves more examination is why it happened.'],
            ['quote', 'Data is brilliant at fact-finding, but quite poor at judgement—which typically comes from experience, context, observation and knowing what else to question. It also comes from being willing to ask why three or four times, particularly when the first answer looks perfectly reasonable.'],
            ['p', 'I think we’ve become less comfortable doing that.'],
            ['p', 'Marketing has spent years becoming more measurable, attributable, optimised and efficient, much of it for good reason. Performance marketing accelerated this because results could suddenly be observed and acted upon quickly. The danger is that the faster we can observe, report and optimise something, the less incentive there is to spend time wondering whether we have understood it properly.'],
            ['p', 'There is an organisational problem here too. Data rarely reaches a decision-maker untouched. An analyst interprets it, somebody then turns that into a report, another person extracts a conclusion, and eventually it lands in a management presentation. The underlying number may not have changed at all, while the qualification around what it means has likely disappeared along the way.'],
            ['p', 'The thing is—curiosity doesn’t fit particularly neatly into this system. It takes you outside the brief. It makes you look at unrelated categories, speak to people who weren’t in the research plan, challenge perfectly good data and sometimes spend hours investigating something that turns out to be useless. None of this looks terribly efficient on a timesheet or dashboard, but a lot of good marketing thinking has always happened this way.'],
            ['p', 'Curiosity also needs a little space. Some of my better ideas arrive while driving, in the shower, on a hill with no signal, or simply when nothing is asking for my attention. We’ve increased the amount of information marketers process while steadily reducing the time available to sit with any of it. I doubt those two things are unrelated.'],
            ['p', 'AI makes this especially interesting. I use it extensively and it has increased the breadth of what I can research enormously. But its value depends heavily on what I ask it to do.'],
            ['p', 'I could have asked AI to write this post from the original thought and had something back in seconds. Instead, I used it to interrogate the thought first. We questioned the premise, argued about where data helps and where it doesn’t, looked for contradictions, checked whether the idea had already been debated and changed parts of the argument as a result. By not asking it to write for me, I ended up using it to improve both my argument and my understanding of the subject.'],
            ['p', 'That, to me, is a far more interesting use of AI in marketing. Not simply helping us arrive at answers more quickly, but giving us the ability to investigate those answers much further than we could before.'],
            ['p', 'We already have extraordinary tools for telling us what happened. I think the better marketers will be the ones who remain slightly suspicious of how quickly they think they know why.'],
            ['signature', 'KK']
        ]
    },
    'beyond-four-day-week': {
        title: 'Beyond the four-day week: why flexibility matters',
        seoTitle: 'Why Flexibility Matters for Better B2B Work | MOBILISE',
        description: 'Why flexibility, clear ownership and disciplined systems help enterprise B2B marketing teams think better and deliver stronger work.',
        excerpt: 'How flexible work becomes stronger when it is supported by clarity.',
        category: 'B2B Marketing', date: '2025-03-06', modified: '2026-08-17', author: 'MOBILISE',
        intro: 'For enterprise teams, flexibility is not a perk. It is an operating rhythm for better thinking, better delivery, and better work.',
        image: '../images/blog/b1.jpg', imageAbsolute: 'https://mobilise.agency/images/blog/b1.jpg',
        imageAlt: 'Team collaboration supported by flexible working practices',
        content: [
            ['p', 'Flexibility works best when it is supported by clarity. Strong teams need clean briefs, clear ownership, and enough focus time to do meaningful work without constant interruption.'],
            ['p', 'In B2B marketing, this matters even more. Complex campaigns often involve multiple regions, stakeholders, products, and audiences. A flexible team can move faster only when the system around the work is disciplined.'],
            ['h2', 'Flexibility needs a clear operating system'],
            ['p', 'Location and working hours are only one part of flexibility. Teams also need a shared definition of what good work looks like, who owns each decision, and when feedback is expected. Without those agreements, flexibility can turn into uncertainty and duplicated effort.'],
            ['h2', 'Protect focus without slowing collaboration'],
            ['p', 'Good flexible teams distinguish between work that needs live discussion and work that benefits from uninterrupted concentration. Briefs, decision logs, and focused review windows reduce unnecessary meetings while keeping stakeholders informed.'],
            ['p', 'The goal is not simply fewer days or more remote work. The goal is a healthier rhythm where people know what matters, when decisions happen, and how the work will be reviewed.']
        ]
    },
    'dark-social-attribution': {
        title: 'Dark social: the blind spot in marketing attribution',
        seoTitle: 'Dark Social and B2B Marketing Attribution | MOBILISE',
        description: 'Learn why private conversations create gaps in B2B marketing attribution and how teams can combine qualitative insight with measurable demand signals.',
        excerpt: 'Why B2B influence often happens in places your dashboard cannot see.',
        category: 'B2B Marketing', date: '2025-03-04', modified: '2026-08-17', author: 'MOBILISE',
        intro: 'Important B2B buying conversations often happen in private channels that conventional analytics cannot see.',
        image: '../images/blog/b2.jpg', imageAbsolute: 'https://mobilise.agency/images/blog/b2.jpg',
        imageAlt: 'Private B2B conversations that influence marketing attribution',
        content: [
            ['p', 'A prospect may discover an idea through a campaign, discuss it with colleagues in a private message, ask a trusted peer for advice, and return to the website directly. Standard analytics often records only that final direct visit. The conversations that created confidence remain invisible.'],
            ['h2', 'Why B2B journeys are difficult to attribute'],
            ['p', 'Enterprise decisions involve buying committees, long evaluation periods, internal documents and repeated conversations. Influence moves between public content and private channels such as email, messaging apps, communities and meetings. A single-source attribution model compresses this complex journey into one convenient but incomplete answer.'],
            ['h2', 'Combine measurement with buyer evidence'],
            ['p', 'Teams can improve their view by combining campaign data with self-reported attribution, sales-call themes, CRM notes and content-consumption patterns. Ask buyers how they heard about the brand, but also ask what gave them confidence to continue. The second answer is often more useful.'],
            ['h2', 'Design content for private sharing'],
            ['p', 'Clear research summaries, practical frameworks, concise case studies and useful sales material travel well between colleagues. Add consistent campaign naming and tagged links where appropriate, while accepting that some sharing will remain untracked.'],
            ['p', 'The goal is not to force every interaction into a dashboard. It is to make better decisions using measurable signals alongside the qualitative evidence that explains why buyers act.']
        ]
    },
    'ai-influencers-brand-marketing': {
        title: 'AI influencers: transforming brand marketing',
        seoTitle: 'AI Influencers and Brand Marketing Strategy | MOBILISE',
        description: 'Explore how AI-generated influencers affect brand trust, creative control and audience engagement—and the safeguards marketers should put in place.',
        excerpt: 'What synthetic voices mean for brand trust and audience attention.',
        category: 'Brand Marketing', date: '2024-05-22', modified: '2026-08-17', author: 'MOBILISE',
        intro: 'Synthetic personalities give marketers new creative options, but control is valuable only when it is matched by transparency and trust.',
        image: '../images/blog/b3.jpg', imageAbsolute: 'https://mobilise.agency/images/blog/b3.jpg',
        imageAlt: 'AI-generated personalities used in brand marketing',
        content: [
            ['p', 'AI-generated influencers can appear consistently across markets, formats and campaigns. Brands can shape their visual identity, tone and publishing rhythm without the production constraints associated with a traditional spokesperson. That flexibility makes the format attractive—but it also changes the nature of the audience relationship.'],
            ['h2', 'Creative control is the opportunity'],
            ['p', 'A synthetic character can be designed around a specific audience and adapted for different campaign contexts. The strongest use cases begin with a clear role for the character rather than novelty alone. It should add recognisable value to the story the brand wants to tell.'],
            ['h2', 'Disclosure protects audience trust'],
            ['p', 'People should be able to understand when a personality, scene or endorsement is artificially generated. Clear disclosure reduces confusion and gives audiences the context they need to judge the message. Hidden or ambiguous use can undermine trust far beyond a single campaign.'],
            ['h2', 'Governance must come before scale'],
            ['p', 'Before launch, define who owns the character, which claims it may make, how training material is sourced, and how content will be reviewed across regions. Include legal, brand and cultural review in the workflow, especially when the character represents sensitive topics or products.'],
            ['p', 'AI influencers should be evaluated like any other brand channel: by relevance, credibility and measurable contribution. The technology may be new, but the standard remains familiar—use creativity to build a relationship worth keeping.']
        ]
    }
};

const app = document.getElementById('blogApp');
const params = new URLSearchParams(window.location.search);
const defaultSlug = 'beyond-four-day-week';
const articleUrl = slug => `?post=${encodeURIComponent(slug)}`;
const formatDate = date => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${date}T00:00:00`));

function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function setMeta(selector, value) {
    const node = document.querySelector(selector);
    if (node) node.content = value;
}

function setArticleMetadata(post, slug) {
    const canonical = `https://mobilise.agency/blog/?post=${encodeURIComponent(slug)}`;
    const socialImage = post.imageAbsolute || 'https://mobilise.agency/images/Thumbnail.jpg';
    document.title = post.seoTitle;
    document.getElementById('canonicalUrl').href = canonical;
    setMeta('meta[name="description"]', post.description);
    setMeta('meta[property="og:type"]', 'article');
    setMeta('meta[property="og:title"]', post.title);
    setMeta('meta[property="og:description"]', post.description);
    setMeta('meta[property="og:url"]', canonical);
    setMeta('meta[property="og:image"]', socialImage);
    setMeta('meta[property="og:image:alt"]', post.imageAlt);
    setMeta('meta[name="twitter:title"]', post.title);
    setMeta('meta[name="twitter:description"]', post.description);
    setMeta('meta[name="twitter:image"]', socialImage);
    document.getElementById('articleSchema').textContent = JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': `${canonical}#article`,
        mainEntityOfPage: canonical, headline: post.title, description: post.description,
        image: socialImage, datePublished: post.date, dateModified: post.modified,
        author: { '@type': post.author === 'MOBILISE' ? 'Organization' : 'Person', name: post.author },
        publisher: { '@id': 'https://mobilise.agency/#organization' }, articleSection: post.category, inLanguage: 'en'
    });
}

function createVisual(post, card) {
    if (post.image) {
        const image = make('img', card ? '' : 'blog-image');
        image.src = post.image;
        image.alt = post.imageAlt;
        image.loading = card ? 'lazy' : 'eager';
        image.decoding = 'async';
        return image;
    }
    const visual = make('div', card ? 'blog-card-placeholder' : 'blog-image-placeholder');
    visual.setAttribute('role', 'img');
    visual.setAttribute('aria-label', post.imageAlt);
    visual.append(make('span', '', post.placeholder.label));
    const strong = make('strong');
    post.placeholder.text.split('\n').forEach((line, index) => {
        if (index) strong.append(document.createElement('br'));
        strong.append(document.createTextNode(line));
    });
    visual.append(strong);
    return visual;
}

function relatedCard(slug, post) {
    const link = make('a', 'other-card');
    link.href = articleUrl(slug);
    link.append(createVisual(post, true));
    const copy = make('div');
    copy.append(make('span', '', formatDate(post.date)), make('h3', '', post.title));
    link.append(copy);
    return link;
}

function renderArticle(slug) {
    const post = blogPosts[slug];
    if (!post) return renderNotFound();
    setArticleMetadata(post, slug);
    app.className = 'blog-page';
    app.replaceChildren();
    const article = make('article', 'blog-article');
    const header = make('header', 'blog-header');
    header.append(make('span', 'eyebrow', `Insights · ${post.category}`), make('h1', '', post.title));
    if (post.subtitle) header.append(make('h2', 'article-subtitle', post.subtitle));
    if (post.intro) header.append(make('p', '', post.intro));
    const meta = make('p', 'article-meta');
    const time = make('time', '', formatDate(post.date));
    time.dateTime = post.date;
    meta.append(time, document.createTextNode(` · ${post.author}`));
    header.append(meta);
    article.append(header, createVisual(post, false));
    const content = make('div', 'blog-content');
    post.content.forEach(([type, text]) => content.append(make(type === 'h2' ? 'h2' : 'p', type === 'quote' ? 'article-pullquote' : type === 'signature' ? 'article-signature' : '', text)));
    article.append(content);
    app.append(article);
    const section = make('section', 'other-blogs');
    const heading = make('div', 'other-header');
    heading.append(make('span', 'eyebrow', 'More blogs'), make('h2', '', 'Other insights'));
    const grid = make('div', 'other-grid');
    Object.entries(blogPosts).filter(([otherSlug]) => otherSlug !== slug).slice(0, 2).forEach(([otherSlug, otherPost]) => grid.append(relatedCard(otherSlug, otherPost)));
    section.append(heading, grid);
    app.append(section);
}

function archiveCard(slug, post) {
    const link = make('a', 'blog-card');
    link.href = articleUrl(slug);
    link.dataset.year = post.date.slice(0, 4);
    link.append(createVisual(post, true));
    const copy = make('div');
    copy.append(make('span', 'blog-date', formatDate(post.date)), make('h2', '', post.title), make('p', '', post.excerpt));
    link.append(copy);
    return link;
}

function renderArchive() {
    document.title = 'B2B Marketing Insights & Agency Blog | MOBILISE';
    document.getElementById('canonicalUrl').href = 'https://mobilise.agency/blog/?view=all';
    setMeta('meta[name="description"]', 'Explore MOBILISE insights on B2B strategy, creative systems, attribution, AI, flexible work and growth.');
    setMeta('meta[property="og:type"]', 'website');
    document.getElementById('articleSchema').textContent = '';
    app.className = 'blogs-page';
    app.replaceChildren();
    const hero = make('section', 'blogs-hero');
    hero.append(make('span', 'eyebrow', 'Insights'), make('h1', '', 'All blogs'), make('p', '', 'Ideas on B2B marketing, creative systems, work culture, and growth.'));
    const filters = make('section', 'blog-filters');
    filters.setAttribute('aria-label', 'Blog filters');
    const searchLabel = make('label', 'search-field');
    const search = make('input');
    search.type = 'search'; search.placeholder = 'Search by keyword';
    searchLabel.append(make('span', '', 'Search blogs'), search);
    const yearLabel = make('label', 'year-field');
    const select = make('select');
    select.append(new Option('All years', 'all'));
    [...new Set(Object.values(blogPosts).map(post => post.date.slice(0, 4)))].sort().reverse().forEach(year => select.append(new Option(year, year)));
    yearLabel.append(make('span', '', 'Year'), select);
    filters.append(searchLabel, yearLabel);
    const list = make('section', 'blogs-list');
    Object.entries(blogPosts).forEach(([slug, post]) => list.append(archiveCard(slug, post)));
    const noResults = make('p', 'no-results', 'No blogs match your filters.');
    function filterPosts() {
        const query = search.value.trim().toLowerCase();
        let count = 0;
        list.querySelectorAll('.blog-card').forEach(card => {
            const visible = (!query || card.textContent.toLowerCase().includes(query)) && (select.value === 'all' || card.dataset.year === select.value);
            card.classList.toggle('is-filtered', !visible);
            if (visible) count += 1;
        });
        noResults.classList.toggle('is-visible', count === 0);
    }
    search.addEventListener('input', filterPosts);
    select.addEventListener('change', filterPosts);
    app.append(hero, filters, list, noResults);
}

function renderNotFound() {
    document.title = 'Blog not found | MOBILISE';
    app.className = 'blog-page';
    const section = make('section', 'blog-not-found');
    section.append(make('span', 'eyebrow', '404'), make('h1', '', 'That insight could not be found.'));
    const link = make('a', 'see-more-btn', 'View all blogs');
    link.href = '?view=all';
    section.append(link);
    app.replaceChildren(section);
}

params.get('view') === 'all' ? renderArchive() : renderArticle(params.get('post') || defaultSlug);

function loadComponent(id) {
    const target = document.getElementById(id);
    if (!target || window.location.protocol === 'file:') return;
    const source = target.dataset.path;
    const basePath = source.replace(/(?:nav|footer)\.html$/, '') || './';
    fetch(source).then(response => {
        if (!response.ok) throw new Error(`Failed to load ${source}`);
        return response.text();
    }).then(html => {
        target.innerHTML = html.replaceAll('__BASE__', basePath);
        target.querySelectorAll('script').forEach(oldScript => {
            const script = document.createElement('script');
            script.textContent = oldScript.textContent;
            document.body.append(script);
        });
    }).catch(console.error);
}

loadComponent('navbar-placeholder');
loadComponent('footer-placeholder');
