// Run from repository root: node tests/maintenance-navigation.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync('index.html','utf8');
const nav = html.match(/<nav class="shon-global-nav"[\s\S]*?<\/nav>/);
assert.ok(nav, 'Missing global navigation');
for (const target of ["index.html","members.html","discover.html","profile.html","listings.html","connections.html","community.html","resources.html","partners.html"]) {
  assert.ok(nav[0].includes('href="'+target+'"'), 'Missing navigation: '+target);
  assert.ok(fs.statSync(target).isFile(), 'Missing destination: '+target);
}
console.log('9 baseline navigation destinations verified');
