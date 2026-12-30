const {estimate}=require('./docs/seatcheck.js');
const assert=require('node:assert/strict');
const sample={members:20,guests:5,single:0,release:0,tier:'Standard',cycle:'Annual'};
const run=p=>estimate({...sample,...p});
assert.equal(run({}).before,150000);
assert.equal(run({single:59}).final,180000);
assert.equal(run({}).required,5);
assert.equal(run({release:5}).final,144000);
assert.equal(run({cycle:'Monthly'}).final,18750);
assert.equal(run({tier:'Premium'}).before,299975);
assert.equal(run({tier:'Premium'}).final,360000);
assert.equal(run({tier:'Premium',cycle:'Monthly'}).final,37500);
for(const bad of [{members:0},{members:-1},{guests:0.5},{release:25},{single:NaN},{release:Infinity}])
  assert.throws(()=>run(bad));
let checks=0;
for(const tier of ['Standard','Premium']) for(const cycle of ['Annual','Monthly']) for(let members=1;members<=1000;members++){
  const r=run({tier,cycle,members,guests:0});
  assert.ok((members-r.required)*r.newRate<=r.before);
  assert.ok((members-r.required+1)*r.newRate>r.before);
  checks++;
}
console.log(checks,'budget boundary scenarios and 14 unit cases passed.');
