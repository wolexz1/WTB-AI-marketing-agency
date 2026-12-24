const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');

test('new guide has canonical, in-page brief, article schema and discovery entries', () => {
  const page = fs.readFileSync('blog/ai-video-marketing-nigeria-2027/index.html', 'utf8');
  assert.match(page, /<link rel="canonical" href="https:\/\/wtbaimarketing\.com\/blog\/ai-video-marketing-nigeria-2027\/">/);
  assert.match(page, /id="briefModal"/);
  assert.match(page, /id="quickBriefForm"/);
  assert.match(page, /name="source_page" value="\/blog\/ai-video-marketing-nigeria-2027\/"/);
  const schema = page.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.equal(JSON.parse(schema[1])['@type'], 'Article');
  assert.match(fs.readFileSync('sitemap.xml', 'utf8'), /blog\/ai-video-marketing-nigeria-2027\//);
  assert.match(fs.readFileSync('blog/index.html', 'utf8'), /href="ai-video-marketing-nigeria-2027\/"/);
});

test('video sample is lightweight and appears on relevant pages', () => {
  assert.ok(fs.statSync('assets/ai-video-product-sample.mp4').size < 1000000);
  for (const path of ['blog/ai-video-marketing-nigeria-2027/index.html', 'blog/ai-video-ads-nigeria-2026/index.html', 'blog/google-flow-video-ads-nigeria-2026/index.html', 'ai-video-ads-nigeria/index.html']) {
    const page = fs.readFileSync(path, 'utf8');
    assert.match(page, /data-motion-preview/);
    assert.match(page, /ai-video-product-sample\.mp4/);
    assert.match(page, /ai-video-preview\.js/);
  }
});
