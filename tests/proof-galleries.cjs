const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('SEO evidence galleries contain no more than two captioned screenshots', () => {
  const pages = [];
  for (const root of ['.', 'blog']) {
    for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const file = path.join(root, entry.name, 'index.html');
      if (!fs.existsSync(file)) continue;
      const html = fs.readFileSync(file, 'utf8');
      if (!html.includes('class="seo-evidence-grid"')) continue;
      const section = html.match(/<section class="seo-evidence"[\s\S]*?<\/section>/)?.[0];
      assert.ok(section, file);
      assert.equal((section.match(/class="seo-evidence-card"/g) || []).length, 2, file);
      assert.equal((section.match(/<figcaption>/g) || []).length, 2, file);
      pages.push(file);
    }
  }
  assert.ok(pages.length >= 13);
});

test('ads evidence is captioned, contextualised and opens a direct contact route', () => {
  const slugs = ['ads-budget-calculator-nigeria', 'meta-ads-agency-nigeria', 'google-ads-agency-lagos', 'blog/whatsapp-ads-time-wasters-nigeria-2026', 'blog/google-ads-budget-nigeria-2027', 'blog/tiktok-ads-manager-nigeria-2026'];
  for (const slug of slugs) {
    const html = fs.readFileSync(path.join(slug, 'index.html'), 'utf8');
    const section = html.match(/<section class="ads-evidence"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, slug);
    assert.equal((section.match(/class="ads-evidence-card"/g) || []).length, 2, slug);
    assert.equal((section.match(/<figcaption>/g) || []).length, 2, slug);
    assert.match(section, /Facebook and Instagram campaigns/);
    assert.match(section, /not verified sales, lead quality/);
    assert.match(section, /https:\/\/wa\.me\//);
    assert.match(html, /\/assets\/ads-evidence\.css/);
  }
});
