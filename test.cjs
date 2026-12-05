const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const engine = fs.readFileSync(__dirname + '/index.html','utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
vm.runInNewContext(engine + `
let b=newBoard();
assert.equal(drop(b,3,1),5);
assert.equal(drop(b,3,2),4);
assert.equal(drop(b,-1,1),-1);
for(let i=0;i<6;i++)drop(b,0,1);
assert.equal(drop(b,0,2),-1);
assert.equal(winner(b),1);
assert.equal(suggest(b,2),null);
b=newBoard();
for(const c of [0,1,2])drop(b,c,1);
assert.equal(suggest(b,1).why,'win');
assert.equal(suggest(b,1).col,3);
assert.equal(suggest(b,2).why,'block');
assert.equal(suggest(b,2).col,3);
const snapshot=JSON.stringify(b);suggest(b,2);assert.equal(JSON.stringify(b),snapshot);
b=newBoard();
for(let c=0;c<4;c++){for(let i=0;i<c;i++)drop(b,c,2);drop(b,c,1)}
assert.equal(winner(b),1);
b=newBoard();assert.equal(suggest(b,1).col,3);
console.log('Connect Four rules, tactics and search: all checks passed');
`, {assert,console});
