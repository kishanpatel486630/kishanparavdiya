import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const projects = JSON.parse(await readFile(path.join(root, 'src/data/projects.json'), 'utf8'));
const template = await readFile(path.join(dist, 'project/index.html'), 'utf8');
const baseUrl = 'https://new-kishan-portfolio.vercel.app';
const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));

const pageUrls = [
  `${baseUrl}/`,
  `${baseUrl}/portfolio/`,
  `${baseUrl}/contact/`,
  ...projects.map((project) => `${baseUrl}/project/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/`),
];

for (const project of projects) {
  const slug = project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const url = `${baseUrl}/project/${slug}/`;
  const title = `${project.name} Case Study | Kishan Parvadiya`;
  const description = project.desc.slice(0, 158);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.desc,
    creator: { '@type': 'Person', name: 'Kishan Parvadiya', url: baseUrl },
    url,
    image: project.images[0] || project.caseIllustrations[0]?.src,
    keywords: project.type,
  };
  const head = `<title>${escapeHtml(title)}</title>\n<meta name="description" content="${escapeHtml(description)}"/>\n<link rel="canonical" href="${url}"/>\n<meta property="og:type" content="article"/>\n<meta property="og:title" content="${escapeHtml(title)}"/>\n<meta property="og:description" content="${escapeHtml(description)}"/>\n<meta property="og:url" content="${url}"/>\n<meta property="og:image" content="${escapeHtml(schema.image || `${baseUrl}/og-image.png`)}"/>\n<meta name="twitter:card" content="summary_large_image"/>\n<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`;
  const html = template.replace(/<title>.*?<\/title>/s, '').replace('</head>', `${head}\n</head>`);
  const output = path.join(dist, 'project', slug, 'index.html');
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, html);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pageUrls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
console.log(`Generated SEO metadata and sitemap for ${projects.length} project pages.`);
