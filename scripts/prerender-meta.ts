// After `vite build`, write one HTML file per page (dist/<page>.html) with that page's own
// <title>, description, canonical and Open Graph tags, so search engines see the right
// metadata without running JavaScript. Vercel serves /portfolio from portfolio.html (cleanUrls).
import { readFileSync, writeFileSync } from "fs";
import { SITE_URL, PAGE_SEO } from "../seo";

const template = readFileSync("dist/index.html", "utf8");

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const swap = (html: string, re: RegExp, replacement: string, label: string, path: string) => {
	if (!re.test(html)) throw new Error(`prerender-meta: ${label} not found in dist/index.html (page ${path})`);
	return html.replace(re, replacement);
};

for (const [path, { title, description }] of Object.entries(PAGE_SEO)) {
	const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
	let html = template;
	html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`, "title", path);
	html = swap(html, /<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(description)}" />`, "description", path);
	html = swap(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`, "canonical", path);
	html = swap(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`, "og:url", path);
	html = swap(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`, "og:title", path);
	html = swap(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(description)}" />`, "og:description", path);

	const file = path === "/" ? "dist/index.html" : `dist${path}.html`;
	writeFileSync(file, html);
}

console.log(`prerender-meta: wrote ${Object.keys(PAGE_SEO).length} pages`);
