'use strict';
/* Each session keeps independent attempt counters. Per-question maxima merge
   repeated uploads without double counting. Removed bookmarks keep a stamp. */
function progressModel(){
 function eq(a,b){
   if(a===b)return true;
   if(!a||!b||typeof a!=='object'||typeof b!=='object')return false;
   const k=Object.keys(a);
   return k.length===Object.keys(b).length&&k.every(key=>Object.hasOwn(b,key)&&eq(a[key],b[key]))
 }
 const newer=(x,y)=>parseInt(x,10)===parseInt(y,10)?x>y:parseInt(x,10)>parseInt(y,10);
 const copy=a=>JSON.parse(JSON.stringify(a));
 const uuid=()=>crypto.randomUUID();
 const device=uuid();
 let last=0;
 function clock(...times){
   last=Math.max(Date.now(),last+1,...times.map(x=>(parseInt(x,10)||0)+1));
   return String(last).padStart(14,'0')+'-'+device;
 }
 function init(state){return {epoch:'0',nav:'0',counts:{},marks:{},state:copy(state)}}
 const initial=r=>r?{base:[r.attempts,r.errors]}:{};
 function capture(doc,state,replace){
   if(replace){
     const d=init(state);
     d.nav=d.epoch=clock(doc.epoch,doc.nav);
     return d;
   }
   const prev=doc.state, time=clock(doc.nav);
   for(const [id,r] of Object.entries(state.record)){
     const before=prev.record[id];
     if(eq(before,r))continue;
     const c=doc.counts[id]??=initial(before);
     const counter=c[device]??=[0,0];
     counter[0]+=r.attempts-(before?.attempts||0);
     counter[1]+=r.errors-(before?.errors||0);
   }
   for(const ref of new Set([...Object.keys(prev.wrong),...Object.keys(state.wrong)])){
     if(!eq(prev.wrong[ref],state.wrong[ref]))doc.marks[ref]=time;
   }
   doc.nav=time;
   doc.state=copy(state);
   return doc
 }
 function merge(a,b){
   if(a.epoch!==b.epoch)return copy(newer(a.epoch,b.epoch)?a:b);
   const [high,low]=newer(a.nav,b.nav)?[a,b]:[b,a];
   const d=copy(high);
   d.state.at={...low.state.at,...high.state.at};
   for(const [id,r]of Object.entries(low.state.record)){
     const h=d.state.record[id];
     if(!h){
       d.state.record[id]=copy(r);
       if(low.counts[id])d.counts[id]=copy(low.counts[id]);
       continue
     }
     if(!high.counts[id]&&!low.counts[id]&&eq(h,r))continue;
     const c=d.counts[id]??=initial(h);
     for(const [session,pair]of Object.entries(low.counts[id]||initial(r))){
       const p=c[session]||[0,0];
       c[session]=[Math.max(p[0],pair[0]),Math.max(p[1],pair[1])];
     }
     const recent=(r.time||0)>(h.time||0)?r:h;
     const all=Object.values(c);
     d.state.record[id]={...recent,attempts:all.reduce((s,x)=>s+x[0],0),errors:all.reduce((s,x)=>s+x[1],0)}
   }
   for(const ref of new Set([...Object.keys(low.state.wrong),...Object.keys(low.marks),...Object.keys(high.marks),...Object.keys(high.state.wrong)])){
     const x=high.marks[ref]||'0', y=low.marks[ref]||'0';
     if(newer(y,x) || (x===y && !high.state.wrong[ref] && low.state.wrong[ref])){
        if(low.state.wrong[ref])d.state.wrong[ref]=copy(low.state.wrong[ref]);
        else delete d.state.wrong[ref];
        if(y>'0')d.marks[ref]=y
     }
   }
   return d;
 }
 return {capture,merge,init,eq,copy}
}
