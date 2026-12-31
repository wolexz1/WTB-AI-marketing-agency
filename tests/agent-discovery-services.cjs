const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const html = fs.readFileSync('services/index.html', 'utf8');

test('public services explain supported platforms and the first step', () => {
  const section = html.match(/<section class="content-section section-shell" id="platforms">([\s\S]*?)<\/section>/)?.[1];
  assert.ok(section, 'platform section is visible in the HTML');
  for (const phrase of ['Google Ads and Meta Ads', 'Google Analytics, Search Console', 'Consent-based follow-up', 'WhatsApp Business journeys']) {
    assert.ok(section.includes(phrase), `${phrase} is in the platform section`);
  }
  assert.match(html, /Tell us what you sell, who you serve, your goal, budget range and timeline/);
  for (const [, href] of section.matchAll(/href="(\.\.\/[^"#]+)"/g)) {
    assert.ok(fs.existsSync(path.join('services', href)), `${href} resolves locally`);
  }
});

test('public search paths retain their existing crawler preferences', () => {
  const robots = fs.readFileSync('robots.txt', 'utf8');
  assert.match(robots, /User-agent: OAI-SearchBot[\s\S]*?Allow: \//);
  assert.match(robots, /User-agent: GPTBot[\s\S]*?Disallow: \//);
  assert.match(robots, /Sitemap: https:\/\/wtbaimarketing\.com\/sitemap\.xml/);
  const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
  assert.match(sitemap, /https:\/\/wtbaimarketing\.com\/services\//);
});

