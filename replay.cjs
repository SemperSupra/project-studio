// Synthetic reference only. Node 22+, no inputs or dependencies.
'use strict';
const assert=require('node:assert/strict');
const seed=[{id:'A',rev:1,day:4},{id:'B',rev:2,day:6}];
function preview(rows,edit){
 const matches=rows.filter(row=>row.id===edit.id);
 if(matches.length!==1||matches[0].rev!==edit.rev)throw Error('Ambiguous or stale');
 return rows.map(row=>row.id===edit.id?{...row,day:edit.day,rev:row.rev+1}:row);
}
const trials=[];
for(const reverse of [false,true])for(const rev of [1,2])for(const day of [3,7]){
 const rows=reverse?[...seed].reverse():seed;
 const edit={id:'A',rev,day};
 if(rev===2){assert.throws(()=>preview(rows,edit),/stale/);continue}
 const result=preview(rows,edit);
 assert.equal(result.find(row=>row.id==='B').day,6);
 trials.push(result);
}
assert.equal(seed[0].day,4);
assert.equal(trials.length,4);
console.log(JSON.stringify({version:1,trials}));
