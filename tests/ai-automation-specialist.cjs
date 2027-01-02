const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('automation service has a clear offer and direct enquiry route', () => {
  const html = fs.readFileSync('ai-automation-consulting-nigeria/index.html', 'utf8');
  assert.match(html, /<title>AI Automation Specialist in Nigeria/);
  assert.match(html, /Lagos, Abuja and across Nigeria/);
  assert.match(html, /class="button brief-modal-trigger" type="button">Tell us what to automate/);
  assert.match(html, /href="\.\.\/whatsapp-ai-guides\//);
  assert.match(html, /href="\.\.\/ai-receptionist-nigeria\//);
  const data = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
  assert.doesNotThrow(() => JSON.parse(data));
});

test('services page links to the automation specialist', () => {
  const html = fs.readFileSync('services/index.html', 'utf8');
  assert.match(html, /href="\.\.\/ai-automation-consulting-nigeria\/">AI automation specialist service/);
});

