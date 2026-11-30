(function(root){'use strict';
const ratios=[{label:'2:3',r:2/3},{label:'3:4',r:3/4},{label:'4:5',r:4/5},{label:'11:14',r:11/14},{label:'ISO A (ideal)',r:1/Math.sqrt(2)}];
function calculate(width,height,ppi,unit){
 const w=Number(width),h=Number(height),p=Number(ppi);
 if(String(width).trim()===''||String(height).trim()===''||String(ppi).trim()===''||!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w>100000||h>100000||!Number.isFinite(p)||p<=0||p>2400||!['in','cm'].includes(unit))throw new Error('Enter whole pixel dimensions from 1 to 100,000 and a valid PPI.');
 const factor=unit==='cm'?2.54:1,wide=w>h,ratio=w/h;
 const rows=ratios.map(x=>{const target=wide?1/x.r:x.r;const cw=ratio>target?h*target:w;const ch=ratio>target?h:w/target;const loss=Math.max(0,Math.min(1,1-(cw*ch)/(w*h)));return{label:x.label,width:cw/p*factor,height:ch/p*factor,loss};});
 const best=rows.reduce((a,b)=>a.loss<b.loss?a:b);
 return{width:w/p*factor,height:h/p*factor,widthIn:w/p,heightIn:h/p,orientation:w===h?'SQUARE':wide?'LANDSCAPE':'PORTRAIT',rows,best:best.label,unit};
}
const api={calculate};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.PrintSizeMath=api;
})(typeof window==='undefined'?globalThis:window);
