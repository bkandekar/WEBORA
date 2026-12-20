# WEBORA — Website Design & Development Agency

A fast, accessible, SEO-ready static agency website built with HTML5, CSS3, Vanilla JavaScript, and a zero-dependency Node.js 20 Markdown blog publishing workflow designed for GitHub Pages and GitHub Actions.

## Repository Structure

```text
index.html                     # Homepage (15 conversion-focused sections)
style.css                      # Complete shared design system
script.js                      # WEBORA_CONFIG, nav/footer, modals, forms, filters, blog & sharing
404.html                       # Branded 404 error page
robots.txt                     # Search crawler rules & sitemap reference

services.html                  # Services overview
website-design.html            # Service detail pages (6 total)
website-development.html
ecommerce-website.html
landing-page-design.html
website-redesign.html
maintenance-support.html

portfolio.html                 # Filterable portfolio showcase
project-1.html .. project-6.html  # Individual case studies (marked sample placeholders)

about.html                     # Agency story & principles
contact.html                   # Direct contact details & validated enquiry form
privacy-policy.html            # Privacy notice
terms.html                     # Terms of service
blog.html                      # Blog hub (featured article, search, filters, pagination)

content/blog/*.md              # Your Markdown blog articles
templates/post-template.html   # Article page template
templates/category-template.html  # Category archive template
scripts/build-blog.mjs         # Node.js 20 static blog generator & dist bundler
.github/workflows/daily-blog-publish.yml  # Daily 9:05 AM IST auto-publish workflow
images/blog/                   # Recommended folder for WebP blog cover images (1200x675)
```

Generated during build (into `dist/` for GitHub Actions, or into `.` with `--out=.` for local preview):

- `post-<slug>.html`
- `category-<category-slug>.html`
- `blog-index.json`
- `sitemap.xml`
- `rss.xml`

## Required Setup Before Launch

1. **Update business details (`script.js`)**
   - Review the `WEBORA_CONFIG` object at the top of `script.js` marked `REPLACE WITH REAL DETAILS`.
   - Set your real phone number, WhatsApp number, email, city, service areas, social media URLs, `websiteUrl`, optional `gaId`, and optional `formEndpoint`.
   - Leave `formEndpoint` empty to route submitted enquiries directly to WhatsApp with a prefilled message, or paste a Web3Forms / Formspree endpoint URL for direct email submissions.

2. **Replace sample content**
   - Update placeholder metrics and testimonials in `index.html`, `script.js` (`WEBORA_SAMPLE_DATA`), and `project-1.html`–`project-6.html` with verified client results.
   - Update the domain URL in `robots.txt`, canonical tags, and `SITE_URL` inside `scripts/build-blog.mjs` if you use a custom domain.

3. **Enable GitHub Pages via GitHub Actions**
   - Push this repository to GitHub on the `main` branch.
   - Go to **Repository Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions** (do not deploy from a branch).
   - The workflow `.github/workflows/daily-blog-publish.yml` runs automatically on every push to `main`, manually via **Actions → Run workflow**, and daily at **9:05 AM IST (`35 3 * * *` UTC)** to publish scheduled articles.
   - Do not commit `dist/` to Git — GitHub Actions builds and uploads it automatically.

## Writing & Publishing Blog Articles

1. Create a new `.md` file inside `content/blog/` (for example: `content/blog/my-new-guide.md`).
2. Add the required frontmatter at the top:

```yaml
---
id: "webora-008"
slug: "my-new-guide"
title: "My New Article Title"
metaTitle: "My New Article Title | WEBORA"
metaDescription: "Short SEO summary for Google search results."
excerpt: "One-sentence summary shown on blog cards."
category: "Website Design"
tags: ["Website Design", "Business"]
author: "WEBORA Editorial Team"
featuredImage: "images/blog/my-new-guide.webp"
imageAlt: "Descriptive alt text for accessibility"
publishDate: "2026-12-25"
publishTime: "09:00"
updatedDate: "2026-12-25"
readingTime: "5 min read"
status: "scheduled"
featured: false
---
```

Allowed categories (matching the header Blog dropdown):

- `Website Design`
- `Website Development`
- `SEO & Digital Marketing`
- `E-commerce Tips`
- `Business Growth`

### Scheduling Rules (`Asia/Kolkata` IST)

- `status: "draft"` — never published.
- `status: "scheduled"` — published only when `publishDate` + `publishTime` in IST has arrived.
- `status: "published"` — published when `publishDate` + `publishTime` in IST has arrived.
- Future articles are automatically held back until the scheduled date and time.

If `readingTime` is omitted, `scripts/build-blog.mjs` calculates it automatically.

### Recommended Featured Images

Store blog cover images inside `images/blog/` as compressed WebP (`1200 × 675`, 16:9). If an image is missing or fails to load, a clean SVG/CSS fallback card is rendered automatically so layouts never break.

## Running the Blog Builder Locally

Requires **Node.js 20+**:

```bash
# Build complete site + blog into dist/ (same command used by GitHub Actions)
node scripts/build-blog.mjs

# Or write generated blog pages into the root folder for direct local preview
node scripts/build-blog.mjs --out=.
```

## Social Sharing & Instagram Note

Each article page provides real share links for **WhatsApp**, **Facebook**, **LinkedIn**, **X**, **Copy Article Link**, and the device **Native Share** menu on supported mobile browsers. Because Instagram does not offer a public direct web-link share endpoint, the Instagram section guides readers to copy the link into a Story Link Sticker, bio, or DM and offers a downloadable `1080×1920` Story card image generated locally in the browser.
