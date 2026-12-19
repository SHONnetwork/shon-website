// Run from repository root: node tests/maintenance-homepage.cjs
// Static baseline only; does not establish browser or backend behavior.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync('index.html', 'utf8');
for (const marker of ["href=\"#main\"","id=\"shon-global-messages\"","href=\"members.html\"","href=\"discover.html\"","href=\"profile.html\"","href=\"listings.html\"","href=\"connections.html\"","href=\"community.html\"","name=\"viewport\""]) assert.ok(html.includes(marker), 'Missing baseline: '+marker);
console.log('9 homepage baseline checks passed');
