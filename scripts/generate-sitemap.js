
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const APP_PATH = path.join(__dirname, '../src/App.tsx');
const SITEMAP_PATH = path.join(__dirname, '../public/sitemap.xml');
const BASE_URL = 'https://24efiling.com';

function generateSitemap() {
    try {
        const appContent = fs.readFileSync(APP_PATH, 'utf8');
        const regex = /path="([^"]+)"/g;
        let match;
        const routes = [];

        while ((match = regex.exec(appContent)) !== null) {
            const route = match[1];
            if (route !== '*') {
                routes.push(route);
            }
        }

        const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes
                .map((route) => {
                    const url = route === '/' ? BASE_URL : `${BASE_URL}${route}`;
                    const priority = route === '/' ? '1.0' : '0.8';
                    const changefreq = 'weekly';
                    return `
  <url>
    <loc>${url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
                })
                .join('')}
</urlset>`;

        fs.writeFileSync(SITEMAP_PATH, sitemapContent);
        console.log(`Sitemap generated at ${SITEMAP_PATH} with ${routes.length} routes.`);
    } catch (error) {
        console.error('Error generating sitemap:', error);
    }
}

generateSitemap();
