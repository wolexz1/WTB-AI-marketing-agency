const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('TikTok guide answers setup and billing intent with an in-page enquiry', () => {
  const html = read('blog/tiktok-ads-manager-nigeria-2026/index.html');
  assert.match(html, /<title>How to Run TikTok Ads in Nigeria/);
  assert.match(html, /supported-payment-methods/);
  assert.match(html, /<button class="button brief-modal-trigger" type="button">Plan my TikTok campaign/);
  assert.match(html, /class="inner-page blog-article-page"/);
});

test('Meta cost guide gives a qualified example and links to the calculator', () => {
  const html = read('blog/facebook-instagram-ads-cost-nigeria-2027/index.html');
  assert.match(html, /<h2>How much are Instagram ads in Nigeria\?<\/h2>/);
  assert.match(html, /not a fixed Instagram price or a guarantee of results/);
  assert.match(html, /ads-budget-calculator-nigeria/);
});

