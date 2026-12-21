const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
for (const [id,href,count] of [['messages','members.html','member'],['support','contact.html','support']]) {
 const anchor = html.match(new RegExp('<a\\b[^>]*id="shon-global-'+id+'"[^>]*>[\\s\\S]*?</a>'));
 assert.ok(anchor, id+' entrance missing');
 assert.ok(anchor[0].includes('href="'+href+'"'));
 assert.match(anchor[0],new RegExp('<span[^>]*id="shon-global-'+count+'-count"[^>]*\\bhidden\\b'));
 assert.ok(fs.existsSync(path.join(root,href)));
}
assert.match(html, /<nav[^>]*aria-label="Site navigation"/);
console.log('Header regression passed');
