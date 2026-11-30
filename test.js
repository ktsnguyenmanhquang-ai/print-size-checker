'use strict';const assert=require('node:assert/strict');const {calculate}=require('./calculator.js');const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
let m=calculate(6000,9000,300,'in');close(m.width,20);close(m.height,30);assert.equal(m.best,'2:3');close(m.rows[0].loss,0);let r=m.rows.find(x=>x.label==='4:5');close(r.width,20);close(r.height,25);close(r.loss,1/6);
m=calculate(6000,9000,300,'cm');close(m.width,50.8);close(m.height,76.2);
for(const [w,h] of [[6000,9000],[4000,5000],[9000,6000],[3000,3000],[1,1],[100000,1],[1,100000]]){const p=calculate(w,h,240,'in'),q=calculate(h,w,240,'in');close(p.width,q.height);close(p.height,q.width);for(let i=0;i<p.rows.length;i++){close(p.rows[i].loss,q.rows[i].loss);assert.ok(p.rows[i].loss>=0&&p.rows[i].loss<=1);assert.ok(p.rows[i].width<=p.width+1e-8&&p.rows[i].height<=p.height+1e-8);}}
for(const args of [['',9000,300,'in'],[6000,'',300,'in'],[0,1,300,'in'],[-1,1,300,'in'],[1.2,2,300,'in'],[Infinity,2,300,'in'],[100001,1,300,'in'],[1,1,0,'in'],[1,1,Infinity,'in'],[1,1,300,'px']])assert.throws(()=>calculate(...args));
console.log('Print Size Checker arithmetic, crop geometry and validation: passed.');
