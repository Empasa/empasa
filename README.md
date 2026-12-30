# Empasa Technology

Minimal static website for `empasa.io`.

## Purpose

The site presents Empasa Technology as an independent software company focused on:

- Marketplace platforms
- AI-assisted workflows
- Web and mobile applications

It also includes basic company contact and privacy information for business inquiries, app review, and company verification.

## Tech Stack

Plain HTML and CSS. There is no build step.

## Running Locally

Open `index.html` directly in a browser, or serve the folder with any static HTTP server.

## Search and AI search

- Every page has a canonical address, a share image (`images/og-default.png`) and structured data (`Organization` on the home page, `BlogPosting` on posts).
- A new page or post: copy the `<head>` of a similar page, add the page to `sitemap.xml` with its real date and to `llms.txt`, and keep the `analytics.js` line.
- `googlea6c1bd4276871eb3.html` proves ownership to Google Search Console. It stays.
- Check after a release: `node ~/.claude/scripts/seo-live-check.mjs empasa.io`.

## Analytics

PostHog project 426395 (EU, organization "Empasa.io"), cookieless, loaded by `analytics.js` only on empasa.io.

| Question | Event |
|---|---|
| How many people come, and from where | `$pageview` (referrer: search, AI assistant, other site) |
| Did someone write to us | `contact_submitted`, sent by `contact-form.js` after the message went out; never the text |

Open `https://empasa.io/?internal=1` once in each of our own browsers: their visits are then not counted.
The 30 Dec 2026 home-page change (founder named in the first screen) has no earlier numbers to compare with, so it is not judged as before and after.
