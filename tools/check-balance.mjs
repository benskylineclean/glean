import fs from 'node:fs';
for (const file of process.argv.slice(2)) {
  const items=[]; const mc=(q,opts,ex)=>({t:'mc',q,opts,ex}); const id=x=>x;
  const f={mc,tf:(q,a,ex)=>({t:'tf',q,ans:a}),mcN:(q,o,e,n)=>mc(q,o,e),order:()=>({}),objQ:(o,q,op,e)=>mc(q,op,e),explainQ:mc,whereJesus:mc,forKids:id,forAdults:id,forBoth:id,deep:(n,x)=>x,minAge:(n,x)=>x,addPool:(i,xs)=>items.push(...xs),addStoryLesson:(a,b,l)=>items.push(...l.items),build:()=>({}),blank:()=>({}),typ:()=>({})};
  new Function(...Object.keys(f), fs.readFileSync(file,'utf8'))(...Object.values(f));
  const m=items.filter(x=>x.t==='mc'); const big=m.filter(x=>{const l=x.opts.map(o=>o.length);const rest=Math.max(...l.slice(1));return l[0]>rest*1.3&&l[0]-rest>12});
  const tfs=items.filter(x=>x.t==='tf'); const tru=tfs.filter(x=>x.ans).length;
  console.log(file.split('/').pop(), 'mc', m.length, 'correct clearly longest', big.length, `(${Math.round(100*big.length/m.length)}%)`, '| tf true', tru+'/'+tfs.length);
}
