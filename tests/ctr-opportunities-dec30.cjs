const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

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

test('service page brief buttons create an in-page enquiry form', () => {
  const source = read('script.js');
  const createModal = source.match(/const createBlogBriefModal = \(\) => \{[\s\S]*?\n\};/)[0];
  const sourcePage = { value: '' };
  const modal = { dataset: {}, setAttribute() {}, querySelector: () => sourcePage };
  const body = { classList: { contains: () => false }, appendChild: (element) => { body.appended = element; } };
  const context = {
    document: { body, querySelector: (selector) => selector === '.brief-modal-trigger' ? {} : null, createElement: () => modal },
    window: { location: { pathname: '/influencer-marketing-agency-nigeria/' } },
  };
  vm.runInNewContext(`${createModal}\ncreateBlogBriefModal();`, context);
  assert.equal(body.appended, modal);
  assert.equal(modal.dataset.wtbAutoBrief, 'true');
  assert.equal(sourcePage.value, '/influencer-marketing-agency-nigeria/');
  assert.match(modal.innerHTML, /id="quickBriefForm"/);
  assert.match(source, /modal\.dataset\.wtbAutoBrief === "true"/);
});

