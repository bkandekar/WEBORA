#!/usr/bin/env node
/**
 * WEBORA Static Blog Builder (Node.js 20+)
 * Reads Markdown posts from content/blog/*.md, validates frontmatter,
 * enforces Asia/Kolkata scheduling rules, generates post-<slug>.html,
 * category-<slug>.html, blog-index.json, sitemap.xml, and rss.xml.
 *
 * Usage:
 *   node scripts/build-blog.mjs           -> writes generated output to dist/
 *   node scripts/build-blog.mjs --out=.   -> writes generated output to repo root (local preview)
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, 'content', 'blog');
const POST_TEMPLATE_PATH = path.join(ROOT, 'templates', 'post-template.html');
const CATEGORY_TEMPLATE_PATH = path.join(ROOT, 'templates', 'category-template.html');
const SITE_URL = 'https://webora.in';

const outArg = process.argv.find((arg) => arg.startsWith('--out='));
const OUT_DIR = outArg ? path.resolve(ROOT, outArg.slice(6)) : path.join(ROOT, 'dist');

const CATEGORIES = [
  {
    name: 'Website Design',
    slug: 'website-design',
    description: 'Guides on clear visual hierarchy, mobile-first UI/UX, and conversion-focused business websites.'
  },
  {
    name: 'Website Development',
    slug: 'website-development',
    description: 'Clean HTML, CSS, JavaScript performance checklists, accessibility standards, and static hosting.'
  },
  {
    name: 'SEO & Digital Marketing',
    slug: 'seo-digital-marketing',
    description: 'Local SEO strategies, structured data, search visibility, and practical customer acquisition.'
  },
  {
    name: 'E-commerce Tips',
    slug: 'ecommerce-tips',
    description: 'Product page optimization, checkout UX, shipping clarity, and retail store growth tips.'
  },
  {
    name: 'Business Growth',
    slug: 'business-growth',
    description: 'Website budgeting, WhatsApp lead funnels, and practical digital planning for Indian businesses.'
  }
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatDisplayDate(isoDate) {
  if (!isoDate) return '';
  const d = new Date(`${isoDate}T00:00:00+05:30`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    throw new Error('Missing frontmatter opening --- delimiter.');
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    throw new Error('Missing frontmatter closing --- delimiter.');
  }
  const metaText = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5).trim();
  const data = {};

  for (const line of metaText.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colon = trimmed.indexOf(':');
    if (colon === -1) continue;
    const key = trimmed.slice(0, colon).trim();
    let val = trimmed.slice(colon + 1).trim();

    if (val.startsWith('[') && val.endsWith(']')) {
      try {
        data[key] = JSON.parse(val);
      } catch {
        data[key] = val
          .slice(1, -1)
          .split(',')
          .map((s) => s.trim().replace(/^["']|["']$/g, ''))
          .filter(Boolean);
      }
    } else if (val === 'true') {
      data[key] = true;
    } else if (val === 'false') {
      data[key] = false;
    } else {
      data[key] = val.replace(/^["']|["']$/g, '');
    }
  }

  return { data, body };
}

function estimateReadingTime(markdown) {
  const words = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*_`|[\]()-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

function renderInline(text) {
  let html = escapeHtml(text);
  // Inline code first
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  // Images
  html = html.replace(
    /!\[([^\]]*)\]\(([^)]+)\)/g,
    '<img src="$2" alt="$1" width="1200" height="675" loading="lazy" />'
  );
  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  // Bold + italic
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return html;
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Empty line
    if (!line.trim()) {
      i++;
      continue;
    }

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(escapeHtml(lines[i]));
        i++;
      }
      i++;
      const cls = lang ? ` class="language-${escapeHtml(lang)}"` : '';
      out.push(`<pre><code${cls}>${codeLines.join('\n')}</code></pre>`);
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2].trim();
      const id = slugify(text);
      out.push(`<h${level} id="${id}">${renderInline(text)}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote
    if (line.trim().startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      out.push(`<blockquote><p>${renderInline(quoteLines.join(' '))}</p></blockquote>`);
      continue;
    }

    // Table
    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?\s*[-:| ]+\|?\s*$/.test(lines[i + 1])) {
      const splitRow = (row) =>
        row
          .trim()
          .replace(/^\||\|$/g, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = splitRow(line);
      i += 2; // skip separator row
      const rows = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      out.push(`<div class="table-scroll"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    // Unordered list (supports task checkboxes: - [ ] / - [x])
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const itemText = lines[i].replace(/^\s*[-*]\s+/, '');
        const checkMatch = itemText.match(/^\[([ xX])\]\s+(.+)$/);
        if (checkMatch) {
          const checked = checkMatch[1].toLowerCase() === 'x';
          items.push(
            `<li style="list-style:none;"><span aria-hidden="true" style="display:inline-block;margin-right:8px;font-weight:700;color:${checked ? '#0F766E' : '#9AA6BD'};">${checked ? '&#9745;' : '&#9744;'}</span>${renderInline(checkMatch[2])}</li>`
          );
        } else {
          items.push(`<li>${renderInline(itemText)}</li>`);
        }
        i++;
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(`<li>${renderInline(lines[i].replace(/^\s*\d+\.\s+/, ''))}</li>`);
        i++;
      }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // Paragraph
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('```') &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${renderInline(paraLines.join(' '))}</p>`);
  }

  return out.join('\n');
}

function getPublishTimestampIST(dateStr, timeStr = '09:00') {
  const safeTime = /^\d{2}:\d{2}$/.test(timeStr || '') ? timeStr : '09:00';
  return new Date(`${dateStr}T${safeTime}:00+05:30`).getTime();
}

function buildFallbackSvgHtml(title) {
  return `<div class="media-fallback" role="img" aria-label="${escapeHtml(title)}">
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 15h4"/>
    </svg>
    <span class="media-fallback-label">${escapeHtml(title)}</span>
  </div>`;
}

function buildArticleCardHtml(post) {
  const href = `post-${encodeURIComponent(post.slug)}.html`;
  const shareUrl = `${SITE_URL}/${href}`;
  const media = post.featuredImage
    ? `<img src="${escapeHtml(post.featuredImage)}" alt="${escapeHtml(post.imageAlt || post.title)}" width="640" height="360" loading="lazy" onerror="this.parentElement.innerHTML = window.__weboraFallback('${escapeHtml(post.title).replace(/'/g, '')}')" />`
    : buildFallbackSvgHtml(post.title);

  return `
    <article class="blog-card" data-category="${escapeHtml(slugify(post.category))}">
      <a href="${href}" class="card-media" aria-label="Read ${escapeHtml(post.title)}">${media}</a>
      <div class="blog-card-body">
        <div class="meta-line">
          <span class="meta-cat">${escapeHtml(post.category)}</span>
          <span class="meta-sep" aria-hidden="true">·</span>
          <span>${escapeHtml(formatDisplayDate(post.publishDate))}</span>
          <span class="meta-sep" aria-hidden="true">·</span>
          <span>${escapeHtml(post.readingTime)}</span>
        </div>
        <h3 class="blog-card-title"><a href="${href}">${escapeHtml(post.title)}</a></h3>
        <p class="blog-card-excerpt">${escapeHtml(post.excerpt)}</p>
        <div class="blog-card-footer">
          <a href="${href}" class="text-link">Read Article &rarr;</a>
          <button type="button" class="blog-share-btn" data-quick-share-url="${escapeHtml(shareUrl)}" data-quick-share-title="${escapeHtml(post.title)}">Share</button>
        </div>
      </div>
    </article>
  `;
}

function run() {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.error('Missing content/blog/ directory.');
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const postTemplate = fs.readFileSync(POST_TEMPLATE_PATH, 'utf8');
  const categoryTemplate = fs.readFileSync(CATEGORY_TEMPLATE_PATH, 'utf8');
  const nowTs = Date.now();

  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.md'));
  const eligiblePosts = [];
  const skippedPosts = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
    const { data, body } = parseFrontmatter(raw);

    const required = ['id', 'slug', 'title', 'category', 'publishDate'];
    for (const key of required) {
      if (!data[key]) {
        throw new Error(`Article ${file} is missing required frontmatter field: "${key}"`);
      }
    }

    const status = String(data.status || 'draft').toLowerCase();
    const publishTs = getPublishTimestampIST(data.publishDate, data.publishTime);

    if (status === 'draft') {
      skippedPosts.push({ file, reason: 'draft' });
      continue;
    }
    if ((status === 'scheduled' || status === 'published') && publishTs > nowTs) {
      skippedPosts.push({ file, reason: `scheduled for ${data.publishDate} ${data.publishTime || '09:00'} IST` });
      continue;
    }
    if (status !== 'published' && status !== 'scheduled') {
      skippedPosts.push({ file, reason: `unknown status "${status}"` });
      continue;
    }

    const post = {
      id: data.id,
      slug: data.slug,
      title: data.title,
      metaTitle: data.metaTitle || `${data.title} | WEBORA`,
      metaDescription: data.metaDescription || data.excerpt || '',
      excerpt: data.excerpt || '',
      category: data.category,
      categorySlug: slugify(data.category),
      tags: Array.isArray(data.tags) ? data.tags : [],
      author: data.author || 'WEBORA Editorial Team',
      featuredImage: (() => {
        let img = String(data.featuredImage || '').trim();
        if (img && !/^https?:\/\//i.test(img) && !img.startsWith('data:')) {
          img = img.replace(/^\/+/, '');
          if (!fs.existsSync(path.join(ROOT, img))) {
            console.warn(`WARNING: Article ${file} references missing featuredImage "${img}"`);
          }
        }
        return img;
      })(),
      imageAlt: data.imageAlt || data.title,
      publishDate: data.publishDate,
      publishTime: data.publishTime || '09:00',
      updatedDate: data.updatedDate || data.publishDate,
      readingTime: data.readingTime || estimateReadingTime(body),
      featured: Boolean(data.featured),
      publishTs,
      bodyHtml: markdownToHtml(body)
    };

    eligiblePosts.push(post);
  }

  // Sort newest first
  eligiblePosts.sort((a, b) => b.publishTs - a.publishTs);

  // Generate individual article pages
  eligiblePosts.forEach((post, index) => {
    const fileName = `post-${post.slug}.html`;
    const canonicalUrl = `${SITE_URL}/${fileName}`;
    const categoryUrl = `category-${post.categorySlug}.html`;

    const featuredMediaHtml = post.featuredImage
      ? `<img src="${escapeHtml(post.featuredImage)}" alt="${escapeHtml(post.imageAlt)}" width="1200" height="675" loading="eager" onerror="this.parentElement.innerHTML = window.__weboraFallback('${escapeHtml(post.title).replace(/'/g, '')}')" />`
      : buildFallbackSvgHtml(post.title);

    const prevPost = eligiblePosts[index + 1];
    const nextPost = eligiblePosts[index - 1];
    const prevNextHtml = [
      prevPost
        ? `<a class="article-nav-card" href="post-${encodeURIComponent(prevPost.slug)}.html"><span class="article-nav-label">&larr; Previous Article</span><span class="article-nav-title">${escapeHtml(prevPost.title)}</span></a>`
        : '<div></div>',
      nextPost
        ? `<a class="article-nav-card" href="post-${encodeURIComponent(nextPost.slug)}.html" style="text-align:right;"><span class="article-nav-label">Next Article &rarr;</span><span class="article-nav-title">${escapeHtml(nextPost.title)}</span></a>`
        : '<div></div>'
    ].join('\n');

    const related = eligiblePosts
      .filter((p) => p.slug !== post.slug)
      .sort((a, b) => Number(b.categorySlug === post.categorySlug) - Number(a.categorySlug === post.categorySlug))
      .slice(0, 3);

    const relatedSectionHtml = related.length
      ? `<section class="section section-white" aria-label="Related articles">
          <div class="container">
            <div class="section-header">
              <p class="eyebrow">Keep Reading</p>
              <h2 class="section-title">Related Articles</h2>
            </div>
            <div class="blog-grid">${related.map(buildArticleCardHtml).join('\n')}</div>
          </div>
        </section>`
      : '';

    const jsonLd = JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.metaDescription,
            datePublished: `${post.publishDate}T${post.publishTime}:00+05:30`,
            dateModified: `${post.updatedDate}T${post.publishTime}:00+05:30`,
            author: { '@type': 'Organization', name: post.author },
            publisher: { '@type': 'Organization', name: 'WEBORA', url: SITE_URL },
            image: `${SITE_URL}/images/webora-og-preview.jpg`,
            mainEntityOfPage: canonicalUrl
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/index.html` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog.html` },
              { '@type': 'ListItem', position: 3, name: post.category, item: `${SITE_URL}/${categoryUrl}` },
              { '@type': 'ListItem', position: 4, name: post.title, item: canonicalUrl }
            ]
          }
        ]
      },
      null,
      2
    );

    const html = postTemplate
      .replaceAll('{{META_TITLE}}', escapeHtml(post.metaTitle))
      .replaceAll('{{META_DESCRIPTION}}', escapeHtml(post.metaDescription))
      .replaceAll('{{CANONICAL_URL}}', escapeHtml(canonicalUrl))
      .replaceAll('{{OG_IMAGE_URL}}', escapeHtml(`${SITE_URL}/images/webora-og-preview.jpg`))
      .replaceAll('{{OG_IMAGE_ALT}}', escapeHtml(post.imageAlt || post.title))
      .replaceAll('{{CATEGORY}}', escapeHtml(post.category))
      .replaceAll('{{CATEGORY_ATTR}}', escapeHtml(post.category))
      .replaceAll('{{CATEGORY_URL}}', escapeHtml(categoryUrl))
      .replaceAll('{{TITLE}}', escapeHtml(post.title))
      .replaceAll('{{TITLE_ATTR}}', escapeHtml(post.title))
      .replaceAll('{{EXCERPT}}', escapeHtml(post.excerpt))
      .replaceAll('{{AUTHOR}}', escapeHtml(post.author))
      .replaceAll('{{PUBLISH_DATE_DISPLAY}}', escapeHtml(formatDisplayDate(post.publishDate)))
      .replaceAll('{{UPDATED_DATE_DISPLAY}}', escapeHtml(formatDisplayDate(post.updatedDate)))
      .replaceAll('{{READING_TIME}}', escapeHtml(post.readingTime))
      .replaceAll('{{FEATURED_MEDIA_HTML}}', featuredMediaHtml)
      .replaceAll('{{ARTICLE_BODY_HTML}}', post.bodyHtml)
      .replaceAll('{{PREV_NEXT_HTML}}', prevNextHtml)
      .replaceAll('{{RELATED_SECTION_HTML}}', relatedSectionHtml)
      .replaceAll('{{JSON_LD}}', jsonLd);

    fs.writeFileSync(path.join(OUT_DIR, fileName), html, 'utf8');
  });

  // Generate category pages
  for (const cat of CATEGORIES) {
    const catPosts = eligiblePosts.filter((p) => p.categorySlug === cat.slug);
    const catFile = `category-${cat.slug}.html`;
    const canonicalUrl = `${SITE_URL}/${catFile}`;

    const linksHtml = [
      `<a class="filter-btn" href="blog.html">All Articles</a>`,
      ...CATEGORIES.map(
        (c) =>
          `<a class="filter-btn${c.slug === cat.slug ? ' is-active' : ''}" href="category-${c.slug}.html"${
            c.slug === cat.slug ? ' aria-current="page"' : ''
          }>${escapeHtml(c.name)}</a>`
      )
    ].join('\n');

    const initialHtml = catPosts.length
      ? catPosts.map(buildArticleCardHtml).join('\n')
      : `<div class="blog-empty-state" style="grid-column:1/-1;"><h3>No published articles in ${escapeHtml(cat.name)} yet</h3><p>Check back soon or browse all WEBORA articles.</p><a href="blog.html" class="btn btn-primary btn-sm">Browse All Articles</a></div>`;

    const html = categoryTemplate
      .replaceAll('{{CATEGORY_NAME}}', escapeHtml(cat.name))
      .replaceAll('{{CATEGORY_SLUG}}', escapeHtml(cat.slug))
      .replaceAll('{{CATEGORY_DESCRIPTION}}', escapeHtml(cat.description))
      .replaceAll('{{CANONICAL_URL}}', escapeHtml(canonicalUrl))
      .replaceAll('{{CATEGORY_LINKS_HTML}}', linksHtml)
      .replaceAll('{{INITIAL_ARTICLES_HTML}}', initialHtml);

    fs.writeFileSync(path.join(OUT_DIR, catFile), html, 'utf8');
  }

  // Generate blog-index.json
  const blogIndex = eligiblePosts.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    tags: p.tags,
    author: p.author,
    featuredImage: p.featuredImage,
    imageAlt: p.imageAlt,
    publishDate: p.publishDate,
    publishTime: p.publishTime,
    updatedDate: p.updatedDate,
    readingTime: p.readingTime,
    featured: p.featured
  }));
  fs.writeFileSync(path.join(OUT_DIR, 'blog-index.json'), JSON.stringify(blogIndex, null, 2), 'utf8');

  // Generate sitemap.xml
  const staticUrls = [
    'index.html',
    'services.html',
    'website-design.html',
    'website-development.html',
    'ecommerce-website.html',
    'landing-page-design.html',
    'website-redesign.html',
    'maintenance-support.html',
    'website-design-kolhapur.html',
    'clinic-website-design.html',
    'coaching-website-design.html',
    'gym-website-design.html',
    'portfolio.html',
    'project-1.html',
    'project-2.html',
    'project-3.html',
    'project-4.html',
    'project-5.html',
    'project-6.html',
    'about.html',
    'contact.html',
    'blog.html',
    'privacy-policy.html',
    'terms.html',
    ...CATEGORIES.map((c) => `category-${c.slug}.html`),
    ...eligiblePosts.map((p) => `post-${p.slug}.html`)
  ];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticUrls.map((u) => `  <url><loc>${escapeXml(`${SITE_URL}/${u}`)}</loc></url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(OUT_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  // Generate rss.xml
  const rssItems = eligiblePosts
    .map(
      (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${escapeXml(`${SITE_URL}/post-${p.slug}.html`)}</link>
      <guid>${escapeXml(`${SITE_URL}/post-${p.slug}.html`)}</guid>
      <description>${escapeXml(p.excerpt)}</description>
      <pubDate>${new Date(p.publishTs).toUTCString()}</pubDate>
      <category>${escapeXml(p.category)}</category>
    </item>`
    )
    .join('\n');

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>WEBORA Blog</title>
    <link>${SITE_URL}/blog.html</link>
    <description>Practical website design, development, SEO, and growth guides for Indian businesses.</description>
    <language>en-in</language>
${rssItems}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(OUT_DIR, 'rss.xml'), rssXml, 'utf8');

  // When building to a separate output folder (e.g. dist/ in GitHub Actions), copy all static site files & images
  if (path.resolve(OUT_DIR) !== path.resolve(ROOT)) {
    const rootEntries = fs.readdirSync(ROOT);
    for (const entry of rootEntries) {
      if (
        (entry.endsWith('.html') && !entry.startsWith('post-') && !entry.startsWith('category-')) ||
        entry === 'style.css' ||
        entry === 'script.js' ||
        entry === 'robots.txt' ||
        entry === '.nojekyll'
      ) {
        fs.copyFileSync(path.join(ROOT, entry), path.join(OUT_DIR, entry));
      }
    }
    const imagesSrc = path.join(ROOT, 'images');
    if (fs.existsSync(imagesSrc)) {
      fs.cpSync(imagesSrc, path.join(OUT_DIR, 'images'), { recursive: true, force: true });
    }
    const srcAssets = path.join(ROOT, 'src', 'assets');
    if (fs.existsSync(srcAssets)) {
      fs.cpSync(srcAssets, path.join(OUT_DIR, 'src', 'assets'), { recursive: true, force: true });
    }
  }

  console.log(`Built ${eligiblePosts.length} published article(s) and ${CATEGORIES.length} category page(s) into ${OUT_DIR}`);
  for (const s of skippedPosts) {
    console.log(`  Skipped ${s.file} (${s.reason})`);
  }
}

run();
