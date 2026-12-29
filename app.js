'use strict';
const BANK_VERSION='ea91444fadb4';
function runBank(bank,session){

'use strict';
const {rows,book,keys,bilingual}=bank

const $=s=>document.getElementById(s), esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const paths={read:'M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 0-4-2-9 0zM12 6v14',wrong:'M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1M9 10h6M12 7v6',remove:'M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1M9 10h6',star:'M12 2l3 6 7 1-5 5 1.2 7L12 18l-6.2 3L7 14 2 9l7-1z',save:'M5 3h14l2 3v14H3V6zM3 9h18M9 13h6',moon:'M21 14A9.2 9.2 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 2.8Q12 12 12 14m0 3v.1',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',menu:'M3 6h18M3 12h18M3 18h18',back:'M14 6l-6 6 6 6',next:'M10 6l6 6-6 6',yes:'M4 12l5 5L20 6',no:'M6 6l12 12M18 6 6 18',zoom:'M10 17a7 7 0 1 1 .01 0M15 15l6 6M7 10h6M10 7v6',random:'M3 6h3q2 0 4 4l4 6q1 2 4 2h3m-3-3 3 3-3 3M3 18h3q2 0 4-4m4-4q2-4 4-4h3m-3-3 3 3-3 3',reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',export:'M12 3v12m-5-5 5 5 5-5M4 14v6h16v-6',import:'M12 15V3m-5 5 5-5 5 5M4 14v6h16v-6',list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13'}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const bt=(act,txt,cl='btn',title='',dis=false)=>`<button class="${cl}" data-act="${esc(act)}" ${title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':''} ${dis?'disabled':''}>${txt}</button>`
const ic=(act,im,title,cl='icon',dis=false)=>bt(act,icon(im),cl,title,dis)
const chapters=['绪论','骨学','关节学','肌学','消化系统','呼吸系统','泌尿系统','男性生殖系统','女性生殖系统','腹膜','心血管系统','淋巴系统','视器','前庭蜗器','周围神经系统','中枢神经系统','神经系统的传导通路','脑和脊髓的被膜、血管及脑脊液循环','内分泌系统','神经系统总论','终极冲刺 · 第一套','终极冲刺 · 第三套','北医综合试卷','指南模拟卷（一）']
const part=[...new Set(rows.map(r=>r.c))],byId=new Map(rows.map(r=>[r.id,r])),aliases=new Map(),refs=new Set(rows.map(r=>r.ref))
for(const r of rows){if(!aliases.has(r.ref))aliases.set(r.ref,[]);aliases.get(r.ref).push(r)}
const srcs={any:'全部题源',guide:'应试指南',quiz:'北医闯关',practice:'分章练习',rush:'终极冲刺',paper:'北医综合卷',mock:'指南模拟卷'}
const types={any:'全部题型',A1:'A1 型',A2:'A2 型',A3:'A3 型'}, letters='ABCDE',storageKey='anatomy.revision.v2'
const pad=n=>String(n).padStart(2,'0'),prefix=c=>c>0&&c<19?pad(c)+'  ':'',long=c=>c<0?'全部章节':prefix(c)+chapters[c]
const compact=c=>({16:'神经传导通路',17:'脑脊膜、血管和脑脊液'}[c]||chapters[c])
const fresh=()=>({v:1,dark:false,record:{},wrong:{},at:{},view:'normal',filters:{},main:null,drill:null})
const defaults=()=>({c:-1,src:'any',type:'any',shuffle:false,unseen:false})
function filter(m=state.view){return state.filters[m]??=defaults()}
function goodObject(x){return x&&typeof x==='object'&&!Array.isArray(x)}
function validate(z){
 if(z?.v!==1||!goodObject(z.record)||!goodObject(z.wrong)||!goodObject(z.filters)||!goodObject(z.at))throw Error()
 for(const [id,r]of Object.entries(z.record)){
  const q=byId.get(id);if(!q||!validAnswer(q,r?.choice)||!Number.isInteger(r.attempts)||!Number.isInteger(r.errors))throw Error()
 }
 for(const [ref,w]of Object.entries(z.wrong))if(!refs.has(ref)||byId.get(w?.id)?.ref!==ref)throw Error()
 if(!['normal','wrong','star'].includes(z.view))throw Error()
 for(const [name,f] of Object.entries(z.filters))if(!['normal','wrong','star'].includes(name)||![-1,...part].includes(f.c)||!Object.hasOwn(srcs,f.src)||!Object.hasOwn(types,f.type))throw Error()
 for(const s of [z.main,z.drill]){
  if(!s)continue
  if(!Array.isArray(s.ids)||!s.ids.length||s.ids.some(id=>!byId.has(id))||!Number.isInteger(s.pos)||s.pos<0||s.pos>=s.ids.length||!goodObject(s.done))throw Error()
  for(const [id,v]of Object.entries(s.done))if(!byId.has(id)||!validAnswer(byId.get(id),v))throw Error()
 }
 return z
}
function validAnswer(q,v){return typeof v==='string'&&v.length===1&&letters.slice(0,q.v?q.v.length-1:5).includes(v)}
let state=fresh(),current=null,page=0,raw=false,lastId='',timer,storageOK=true

function save(){cloud.capture()}
function notify(s){clearTimeout(timer);$('toast').textContent=s;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,2400)}
const now=()=>state.view==='normal'?state.main:state.drill
const answered=r=>state.record[r.id]?.choice
const grade=(q,choice)=>!choice?0:!q.ans?3:q.ans===choice?1:2
const inBook=r=>Object.hasOwn(state.wrong,r.ref)
const add=(q)=>state.wrong[q.ref]={id:q.id,time:Date.now()}
function relevant(r,m,f,c){return (c<0||r.c===c)&&(m==='wrong'?inBook(r):m==='star'?r.star:true)&&(f.src==='any'||r.src.some(s=>s[0]===f.src))&&(f.type==='any'||f.type===r.typ)}
function subset(m,f,c=f.c){
 const a=rows.filter(q=>relevant(q,m,f,c))
 if(m==='normal')return a
 const seen=new Map()
 for(const q of a)if(!seen.has(q.ref)||(m==='wrong'&&state.wrong[q.ref]?.id===q.id))seen.set(q.ref,q)
 return a.filter(q=>seen.get(q.ref)===q)
}
function mix(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const filterKey=f=>[f.c,f.src,f.type].join('-')
function setup(restart=false,first=null){
 const f=filter(),m=state.view,isMain=m==='normal'
 let a=subset(m,f)
 if(isMain&&f.unseen)a=a.filter(q=>!answered(q))
 let ids=a.map(q=>q.id)
 if(f.shuffle)mix(ids)
 const target=first||(!restart&&isMain&&!f.shuffle&&state.at[filterKey(f)])
 let pos=target?ids.indexOf(target):-1
 if(pos<0&&!restart&&isMain&&!f.shuffle)pos=a.findIndex(q=>!answered(q))
 const s=ids.length?{ids,pos:Math.max(0,pos),done:{},retry:restart||!isMain,shuffle:f.shuffle}:null
 if(isMain)state.main=s;else state.drill=s
 page=Math.floor((s?.pos||0)/40);lastId='';raw=false
}
function choice(q,s=now()){return s?.pending===q.id?undefined:s?.retry?s.done[q.id]:answered(q)}
function results(a,get=answered){
 let tally=[0,0,0,0];a.forEach(q=>tally[grade(q,get(q))]++)
 let [left,yes,no,neutral]=tally
 return {yes,no,neutral,left,total:a.length,done:a.length-left,rate:yes+no?Math.round(100*yes/(yes+no))+'%':'—'}
}
function progress(s){return `<div class="track"><i style="width:${s.total?s.done/s.total*100:0}%"></i></div>`}
const sourceSelect=(id,items,v)=>`<select id="${id}" aria-label="${id==='src'?'题目来源':'题型'}">${Object.entries(items).map(([k,t])=>`<option value="${k}" ${v===k?'selected':''}>${t}</option>`).join('')}</select>`
const bookmark=q=>bt('mark:'+q.id,icon(inBook(q)?'remove':'wrong')+(inBook(q)?'移出错题集':'加入错题集'),'btn '+(inBook(q)?'on':''))
function renderTop(){
 const m=state.view
 document.documentElement.classList.toggle('dark',!!state.dark)
 $('nav').innerHTML=[['normal','read','刷题练习',''],['wrong','wrong','错题集',Object.keys(state.wrong).length],['star','star','星标题',new Set(rows.filter(q=>q.star).map(q=>q.ref)).size]].map(([k,im,t,n])=>bt('view:'+k,icon(im)+t+(n!==''?' <b>'+n+'</b>':''),m===k?'active':'')).join('')
 $('tools').innerHTML=cloud.tool()+ic('theme',state.dark?'sun':'moon','切换深浅色')+ic('help','help','使用说明与统计','icon hideSm')
 const f=filter(),side=$('side'),old=side.scrollTop
 const all=subset(m,f,-1),s=results(all)
 let h=`<div class="sidetop"><div class="between"><h2>${m==='normal'?'练习目录':m==='wrong'?'错题分章':'星标分章'}</h2><span class="sub">${m==='normal'?s.done+' / '+s.total:s.total+' 题'}</span></div>${m==='normal'?'<p>已作答 '+(s.total?Math.round(100*s.done/s.total):0)+'%</p>'+progress(s):'<p>按章节和原试卷查找</p>'}</div>`
 let last=''
 for(const c of [-1,...part]){
  const a=c<0?all:subset(m,f,c),n=a.length
  if(c>=0&&m!=='normal'&&!n)continue
  const l=c<0?'':c<=3?'绪论与运动系统':c<=9?'内脏学':c<=11?'脉管系统':c<=13?'感觉器':c<20?'神经系统与内分泌系统':'综合与冲刺'
  if(last!==l)h+=' <div class="chlabel">'+l+'</div>'
  last=l
  let t=c<0?icon('grid'):c>0&&c<19?pad(c):c>19?'卷':'—'
  let amount=m==='normal'&&n?a.filter(answered).length+'/'+n:n
  h+=bt('chapter:'+c,`<em>${t}</em><span>${c===-1?'全部章节与试卷':compact(c)}</span><small>${amount}</small>`,'ch '+(f.c===c?'sel ':'')+(!n?'dim':''),c<0?'全部章节与试卷':long(c))
 }
 side.innerHTML=h;side.scrollTop=old
}
function toolbar(){
 const f=filter(),m=state.view,drill=m!=='normal'&&!!now()
 const title=drill?(m==='wrong'?'重刷错题':'练习星标题'):m==='wrong'?'错题集':m==='star'?'星标题':f.c<0?'全部练习':compact(f.c)
 let detail=m==='normal'?(f.c<0?'18 章 · 绪论与总论 · 4 份试卷':f.c>19?'独立试卷':f.c>0&&f.c<19?'第 '+f.c+' 章':'独立单元'):long(f.c)
 let controls=sourceSelect('src',srcs,f.src)+sourceSelect('type',types,f.type)
 if(m==='normal')controls+=bt('unseen',(f.unseen?icon('yes'):'')+'只看未做','btn '+(f.unseen?'active':''),'用当前未做题开始一轮练习')
 controls+=bt('shuffle',icon('random')+(f.shuffle?'随机':'顺序'),'btn '+(f.shuffle?'active':''),'切换顺序与随机练习')
 if(m==='normal')controls+=ic('again','reset','从头重刷当前范围','btn')
 if(drill)controls+=bt('library',icon('list')+'返回列表','btn')
 return `<div class="between toolbar"><div class="heading">${ic('menu','menu','打开章节目录','icon onlymob')}${title}<small>${detail}</small></div><div class="filters">${controls}</div></div>`
}

function guideLabel(q){
 return '指南 '+q.pages.join('–')+' 页 · '+q.typ+' 第 '+q.n+' 题'
}
function webLabel(q){
 if(q.c>=20)return (q.c===23?'模拟卷（一）':chapters[q.c])+' · 第 '+q.n+' 题'
 return '北医 '+q.code+' · '+(q.code.includes('练')?'分章练习':'闯关测试')
}
function label(q){return q.pic?guideLabel(q):webLabel(q)}
function previewLabel(q){return label(q)+(q.pic&&q.v?' · 北医 '+q.code:'')}
function star(q){return q.star?'<span class="star" title="勘误、存疑、答案冲突或补充参考答案"><span class="aster">*</span> 星标</span>':''}
function pic(id,desc,scale=.49,hits=''){
 const [w,h,,data]=book[id]
 return `<div class="scan ${id==='110-A3-1'?'photo':''}" style="width:${(w*scale).toFixed(1)}px;aspect-ratio:${w}/${h}"><img alt="${esc(desc)}" width="${w}" style="height:auto" data-image="${data}">${hits}</div>`
}
function cls(q,c,a){return !c?'':!q.ans?(a===c?'pick':''):a===q.ans?'good':a===c?'bad':''}


const transToggle=q=>bilingual.guide[q.pic]||bilingual.guide[q.case]||bilingual.text[q.id]||bilingual.notes[q.id] ? bt('translation',document.documentElement.classList.contains('hideChinese')?'显示译文':'隐藏译文','pill transToggle'):''
function translationPanel(key){
 const v=bilingual.guide[key]
 if(!v)return ''
 return '<section class="biCard"><span class="biLabel">英汉对照</span>'+v.map((t,i)=>t.includes('class="cn"')?'<div class="biLine">'+(i?'<b>'+letters[i-1]+'</b>':'')+t+'</div>':'').join('')+'</section>'
}
function bilingualBlock(q,c,v,disabled){
 const stateFor=a=>cls(q,c,a)
 const list=v.slice(1).map((t,i)=>{
  const a=letters[i],mark=stateFor(a)
  return bt('answer:'+a,'<b>'+a+'.</b><span>'+t+'</span>'+(mark==='good'?icon('yes'):mark==='bad'?icon('no'):''),'webopt '+mark,'',disabled)
 }).join('')
 return '<div class="bilingualQuestion"><div class="stem">'+v[0]+'</div>'+list+'</div>'
}
function caseBlock(q,scale,zoom){
 if(!q.case)return ''
 const source=bilingual.guide[q.case]
 const content=source&&!zoom?'<div class="translatedCase">'+source[0]+'</div>':pic(q.case,'共用病例',scale)+(zoom?translationPanel(q.case):'')
 return '<div class="case"><small>共用病例</small>'+content+'</div>'
}
function body(q,c,mode='scan',interactive=true,zoom=false){
 const disabled=!!c||!interactive,opts=letters.slice(0,q.v?q.v.length-1:5).split('')
 const fromGuide=q.pic&&mode!=='text'
 const dual=fromGuide?bilingual.guide[q.pic]:bilingual.text[q.id]
 if(dual&&!zoom)return (fromGuide?caseBlock(q,.545,false):'')+bilingualBlock(q,c,dual,disabled)
 if(!q.pic||mode==='text'){
  const v=q.v
  return `<div class="stem">${esc(v[0])}</div>`+v.slice(1).map((t,i)=>{
   const a=letters[i],state=cls(q,c,a),parts=t.match(/^([A-E][.．、,。:：]\s*)([\s\S]*)$/)
   return bt('answer:'+a,'<b>'+esc(parts?parts[1]:a)+'</b><span>'+esc(parts?parts[2]:t)+'</span>'+(state==='good'?icon('yes'):state==='bad'?icon('no'):''),'webopt '+state,'',disabled)
  }).join('')
 }
 let html='',s=zoom?1:.545
 html+=caseBlock(q,s,zoom)
 const [,h,bands]=book[q.pic]
 const hits=interactive?opts.map((a,i)=>`<button class="hit ${cls(q,c,a)}" tabindex="-1" aria-label="原图选项 ${a}" data-act="answer:${a}" style="top:${bands[i]/h*100}%;height:${(bands[i+1]-bands[i])/h*100}%" ${disabled?'disabled':''}></button>`).join(''):''
 html+=pic(q.pic,label(q),s,hits)+(zoom?translationPanel(q.pic):"")
 if(interactive)html+=`<div class="answers" style="--n:${opts.length}">${opts.map(a=>bt('answer:'+a,a+(cls(q,c,a)==='good'?icon('yes'):cls(q,c,a)==='bad'?icon('no'):''),cls(q,c,a),'选 '+a,disabled)).join('')}</div>`
 return html
}

function revisionBlock(q){
 const d=q.revision
 if(!d)return ''
 const links=d.refs.map(([name,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(name)+' ↗</a>').join('')
 return '<section class="rev"><div class="revLine"><b>'+esc(d.kind)+'　'+esc(d.change)+'</b><strong>'+esc(d.name)+'</strong></div><p>'+esc(d.reason)+'</p><div class="revLinks">'+links+'</div></section>'
}
function revisionIndex(){
 const changed=rows.filter(q=>q.revision)
 return '<details class="revIndex"><summary>查看本次修订清单（'+changed.length+' 题，含答案）</summary><ol>'+changed.map(q=>{
   const d=q.revision
   return '<li><small>'+esc(previewLabel(q))+' · '+esc(d.kind)+'</small>'+esc(d.topic)+'　<b>'+esc(d.change)+'</b><br>'+esc(d.name)+'</li>'
 }).join('')+'</ol></details>'
}
function keyrows(q){
 let h=(q.revision?revisionBlock(q)+'<div class="revCaption">原题所附答案（保留供核对）</div>':'')+q.src.map(([s,title,a])=>`<div class="between"><span>${esc(title)}${s==='guide'?' · 第 '+q.ap+' 页':''}</span><b>${a||'无唯一答案'}</b></div>`).join('')
 if(keys[q.id])h+=`<div class="between"><span>指南书后原图 · 第 ${q.ap} 页</span><img class="keyshot" alt="原书答案" data-image="${keys[q.id]}"></div>`
 if(q.revision&&q.notes.length)h+='<details class="revHistory"><summary>原有勘误及教材页码（修订前）</summary>'+notes(q)+'</details>'
 return h
}
function notes(q){
 if(bilingual.notes[q.id])return bilingual.notes[q.id].map(([kind,title,why,p,author])=>'<div class="note"><b>'+kind+' · '+title+'</b><p>'+why+'</p><small>'+author+(p?'　北医教材第 '+p+' 页':'')+'</small></div>').join('')
 return q.notes.map(([kind,title,why,p,author])=>`<div class="note"><b>${kind} · ${esc(title)}</b><p>${esc(why)}</p><small>${esc(author)}${p?'　北医教材第 '+esc(p)+' 页':''}</small></div>`).join('')
}
function feedback(q,c,lib=false){
 const rev=q.revision
 let src=rev?(rev.kind==='题干校正'?'书后答案':rev.old?'修订答案':'核定答案'):q.sup||q.c===23?'补充参考答案':q.pic&&!q.v?'书后答案':'原答案'
 const v=grade(q,c),right=v===1
 const msg=!q.ans?q.why+' · 不计分':!c?'参考答案':right?'回答正确':rev?'回答错误':q.star?'与所录答案不一致':'回答错误'
 const hint=rev?(rev.kind==='题干校正'?'已按扫描原图校正题干，原答案保留。':'本题按'+src+'判分，详见下方答案来源。'):!q.ans?'不纳入正确率，可手动收录。':q.sup?'原站未附答案，按补充参考答案判分。':q.c===23?'卷末未附答案，按补充参考答案判分。':q.notes.some(n=>n[0]==='纠正'||n[0]==='存疑')?'本题按原答案判分，复习时请留意下方勘误。':''
 return `<div class="feedback" role="status"><div class="result"><strong style="color:var(${!q.ans?'--gold':c&&!right?'--red':'--teal'})">${msg}</strong>${c?' <span>你的选择　<b>'+c+'</b></span>':''}${q.ans?'<span>'+src+'　<b>'+q.ans+'</b></span>':''}</div>${hint?'<div class="sub">'+hint+'</div>':''}${!q.ans?keyrows(q):''}</div>${rev?"":notes(q)}${q.ans?'<details class="answerSources" '+(lib||rev?'open':'')+'><summary>查看答案来源'+(keys[q.id]?'及书后原图':'')+'</summary>'+keyrows(q)+'</details>':''}`
}
function sourceInfo(q){
 const items=[]
 if(q.pic)items.push(esc(q.section),'新 PDF（便携式文档）第 '+q.pages.join('–')+' 页','旧 PDF（便携式文档）第 '+q.pages.map(n=>n+9).join('–')+' 页')
 if(q.code)items.push('原题库 '+q.code,...q.src.filter(t=>t[0]!=='guide').map(t=>t[1]))
 return '<div class="refer">'+items.map(it=>'<span>'+esc(it)+'</span>').join('')+'</div>'
}
function sheet(s,a,q){
 const stat=results(a,r=>choice(r,s)),np=Math.ceil(a.length/40)
 let grid=a.slice(page*40,page*40+40).map((r,i)=>{
  const no=page*40+i,c=choice(r,s)
  return bt('jump:'+no,(no+1)+(r.star?'<i>*</i>':''),'s'+grade(r,c)+(no===s.pos?' here':''),long(r.c)+' · '+label(r))
 }).join('')
 let history=state.record[q.id]
 return `<div class="right">
 <div class="surface block"><div class="between"><h3>${s.retry?'本轮进度':'练习进度'}</h3><span class="small muted">${stat.done} / ${stat.total}</span></div>
 <div style="padding-top:12px">${progress(stat)}</div>
 <div class="statline"><div><b class="accent">${stat.yes}</b><small>正确</small></div><div><b class="danger">${stat.no}</b><small>错误</small></div><div><b>${stat.left}</b><small>未做</small></div></div>
 <div class="thin"></div><div class="between"><span class="small muted">正确率</span><span class="statistics">${stat.rate}</span></div>${stat.neutral?'<p class="sub">另有 '+stat.neutral+' 题未计分</p>':''}
 </div>
 <div class="surface block"><div class="between"><h3>答题卡</h3>${bt('find','跳至题号','subtle')}</div>
 <div class="matrix">${grid}</div>
 ${np>1?'<div class="between">'+ic('page:-1','back','上一页答题卡','icon',!page)+'<span class="sub">'+(page+1)+' / '+np+'</span>'+ic('page:1','next','下一页答题卡','icon',page===np-1)+'</div>':''}
 <div class="legend">${['正确','错误','未做','不计分'].map((x,i)=>'<span><i style="background:var(--'+['teal','red','line','gold'][i]+')"></i>'+x+'</span>').join('')}</div>
 </div>
 <div class="surface block info"><p><strong>${q.star?'<span class="aster">*</span> 星标说明':'本题记录'}</strong></p>
 <p>${q.star?'这道题有勘误、争议或补充答案。作答后可查看详情。':history?'累计作答 '+history.attempts+' 次，答错 '+history.errors+' 次。':'尚未作答。答错会自动加入错题集。'}</p>
 ${q.v&&q.pic?'<p>两处收录的同一道题，切换题源可对照原文。</p>':''}
 </div></div>`
}
function practice(s){
 let a=s.ids.map(id=>byId.get(id)),q=a[s.pos],c=choice(q,s)
 if(q.id!==lastId){raw=false;lastId=q.id}
 current=q
 const asText=raw||!q.pic,end=s.pos===a.length-1
 const source=q.pic&&q.v?bt('swap',raw?(bilingual.guide[q.pic]?'看指南题':'看指南原图'):'看北医题','pill'):''
 const toolbar=`<div class="between qtop"><div class="row wrap"><div class="qnum">${s.pos+1} <small>/ ${a.length}</small></div>${star(q)}<span class="tag">${q.typ||'单选'}</span></div><div class="row">${bookmark(q)}</div></div>
 <div class="between meta wrap"><div><div class="sourcename">${long(q.c)}</div><div class="context">${asText?webLabel(q):guideLabel(q)}</div></div><div class="row biControls">${transToggle(q)}${source}${!asText?ic('zoom:'+q.id,'zoom','放大原图'):''}</div></div>`
 const again=c?bt('retry','重答本题','subtle'):''
 return `<div class="workspace"><div class="surface exam"><div class="pad">${toolbar}
 <div class="questionArea ${q.case&&!asText?'casepair':''}">${body(q,c,asText?'text':'scan')}</div>
 <div class="navfoot" style="padding:16px 0 0;border:0">${bt('prev',icon('back')+'上一题','btn big','',s.pos===0)}${again||'<div class="kbd">按 <kbd>A–'+(q.v?.length===5?'D':'E')+'</kbd> 作答　<kbd>空格</kbd> 继续</div>'}${bt('next',(end?'本轮小结':'下一题')+icon('next'),'btn big primary')}</div>
 ${c?feedback(q,c):''}${sourceInfo(q)}
 </div></div>${sheet(s,a,q)}</div>`
}
function empty(title,tip,act,text){return `<div class="surface empty">${icon('read')}<h2>${title}</h2><p class="muted">${tip}</p>${bt(act,text,'btn primary big')}</div>`}
function library(){
 const f=filter(),m=state.view,a=subset(m,f),wrong=m==='wrong'
 if(wrong&&!Object.keys(state.wrong).length)return empty('错题集还是空的','答错的题会自动收录。练习时也可以点击“加入错题集”。','view:normal','去刷题')
 if(!a.length)return empty('当前范围没有题目','可以更换章节或题源。','clear','显示全部')
 let h=`<div class="between groupbrief wrap"><div><b>${a.length} 题</b>　<span class="muted small">${wrong?'重做答对后仍保留，手动移出才会删除。':'含勘误、争议和补充参考答案。'}</span></div>${bt('drill','开始'+(wrong?'重刷':'练习')+' · '+a.length+' 题','btn big primary')}</div>`
 const chaptersToShow=f.c<0?part:[f.c]
 for(const c of chaptersToShow){
  const group=subset(m,f,c)
  if(!group.length)continue
  h+=`<section class="surface libgroup"><div class="between"><h3>${long(c)}　<span class="sub">${group.length} 题</span></h3>${bt('by:'+c,(c>=20?'重刷本卷':'重刷本章')+icon('next'),'pill')}</div>`
  for(const q of group){
   const id=q.id,rec=state.record[q.id],n=aliases.get(q.ref).length
   h+=`<details class="listline" data-id="${id}"><summary>${q.star?'<span class="aster">*</span> ':''}<span>${previewLabel(q)}</span>${n>1?'　<small class="accent">多处收录</small>':''} <small class="muted">　${rec?'已答 '+rec.attempts+' 次 · 错 '+rec.errors+' 次':''}</small>${q.v?'<div class="small muted">'+(bilingual.text[q.id]?.[0]??esc(q.v[0]))+'</div>':''}</summary><div class="libpreview"></div></details>`
  }
  h+='</section>'
 }
 return h+'<p class="sub">同题在不同章节或试卷下都可查到，合并练习时只出现一次。</p>'
}
function render(scroll=false){
 $('toast').hidden=true;current=null
 renderTop()
 const s=now()
 let html=toolbar()
 if(s)html+=practice(s)
 else if(state.view==='normal')html+=empty(filter().unseen?'当前范围没有未做题':'没有符合条件的题目','可切换题源、题型或更换章节。','clear','返回全部练习')
 else html+=library()
 $('main').innerHTML=html
 if(s&&state.view==='normal')state.at[filterKey(filter())]=s.ids[s.pos]
 if(scroll)window.scrollTo(0,0)
 save()
}
$('main').addEventListener('toggle',e=>{
 let det=e.target
 if(!det.matches('.listline')||!det.open)return
 const q=byId.get(det.dataset.id),box=det.querySelector('.libpreview')
 box.innerHTML=`<div class="between wrap"><div class="row">${bt('single:'+q.id,'从本题开始','btn primary')}${bookmark(q)}</div>${q.pic?ic('zoom:'+q.id,'zoom','放大原图'):''}</div>${sourceInfo(q)}<div style="height:12px"></div>${body(q,null,'scan',false)}${q.v&&q.pic?'<details><summary>查看北医原文</summary>'+body(q,null,'text',false)+'</details>':''}<details><summary>查看答案及记录</summary>${feedback(q,answered(q),true)}</details>`
},true)

function show(title,content,cl=''){
 const d=$('modal')
 d.className=cl
 d.innerHTML=`<div class="between"><h2>${title}</h2>${ic('close','no','关闭')}</div><div class="dlgbody">${content}</div>`
 if(!d.open)d.showModal()
}
function finish(){
 const s=now(),a=s.ids.map(id=>byId.get(id)),v=results(a,q=>choice(q,s))
 show('本轮小结',`<div class="statline"><div><b>${v.done} / ${v.total}</b><small>已作答</small></div><div><b>${v.no}</b><small>答错</small></div><div><b>${v.rate}</b><small>正确率</small></div></div>${progress(v)}<p>正确 ${v.yes} 题，错误 ${v.no} 题，未计分 ${v.neutral} 题，剩余 ${v.left} 题。</p><div class="dialogfoot">${bt('again','再刷一轮')}${bt('view:wrong','查看错题集')}${v.left?bt('goleft','继续未做题','btn primary'):bt('close','返回题目','btn primary')}</div>`)
}
function statsModal(){
 let st=results(rows)
 show('云同步与备份',`<p>已作答 <b>${st.done}</b> 题，错题集 <b>${Object.keys(state.wrong).length}</b> 题，累计作答 <b>${Object.values(state.record).reduce((s,r)=>s+r.attempts,0)}</b> 次。</p>
 ${cloud.controls()}
 ${bt('export',icon('export')+'导出进度与错题集','btn wide primary')}
 ${bt('import',icon('import')+'从 JSON（数据交换格式）备份恢复','btn wide')}
 <div class="thin"></div>${bt('help',icon('help')+'使用说明和收录范围','btn wide')}${bt('confirmreset','清除作答记录，保留错题集','btn wide danger')}`)
}
function explain(){
 show('使用说明',`<h3>英汉对照</h3><p>译文在英文后用括号标出。点击题目上方的“隐藏译文”可自测，再次点击即可恢复。重新打开页面时默认显示译文。带英文的扫描题已重排，点击放大镜可对照原图。题源之间的原文差异和原题拼写予以保留。</p>
<p>部分缩写随题意翻译。例如同一字母加数字可表示椎骨、脊髓节段或神经根。选项编号、键盘按键和题型代码照原样显示。</p>
<details class="biSources"><summary>部分术语核对资料</summary><p>以下资料需联网打开，答题和译文均可离线使用。</p>
<p><a target="_blank" rel="noopener noreferrer" href="https://xtjp.fudan.edu.cn/Upload/Files/201804100314393640155.pdf#page=247">复旦大学 · 解剖学名词</a>　<a target="_blank" rel="noopener noreferrer" href="https://xtjp.fudan.edu.cn/Upload/Files/202303070929525365283.pdf#page=47">丘脑核团</a>　<a target="_blank" rel="noopener noreferrer" href="https://xtjp.fudan.edu.cn/Upload/Files/2021080213385015076574.pdf#page=4">心脏解剖</a>　<a target="_blank" rel="noopener noreferrer" href="https://www.xxmu.edu.cn/hnjyjxcgjsb/z6.pdf#page=24">消化系统</a>　<a target="_blank" rel="noopener noreferrer" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9358289/">小胶质细胞旧称</a>　<a target="_blank" rel="noopener noreferrer" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6318452/">心神经节</a></p></details>
<h3>答案修订</h3><p>本次纠正 13 道错答，核定 3 道原先未计分的题，另有 1 道题按扫描原图校正了题干。当前练习按新答案判分，既往累计答错次数和错题集条目保留。点击资料链接需联网。</p>
${revisionIndex()}
<h3>收录范围</h3><p>分章练习共 ${rows.filter(q=>q.c<20).length} 题。指南正文收录 494 道 A1、229 道 A2、102 道 A3。北医 396 道分章单选中有 167 道与指南合并，均可切换原文。</p>
 <p>末尾保留两套完整冲刺、北医综合卷及指南模拟卷（一）前 4 道单选，合计 54 个题位。卷内重复题单独记进度，共用错题记录。</p>
 <h3>作答和判分</h3><p>点击选项或原图下方的按钮。按 A 至 E 作答，空格或右方向键进入下一题，左方向键返回。按 R 重答，按 W 加入或移出错题集。</p>
 <p>题前 * 表示有勘误、存疑、答案冲突或补充答案。修订题按页面标明的答案判分，作答后可在“答案来源”中核对改动、依据及原始记录。尚未确定唯一答案且原来未计分的题仍不计分。</p>
 <h3>查找与重刷</h3><p>按章节、来源或题型筛选。切换“只看未做”会以当前未答题生成一轮练习。点圆形箭头可重刷所选范围。本轮成绩与累计记录分别保存。</p>
 <p>错题集按章节和试卷分组，点条目看原题和答案。开始重刷后，移出错题集不会打乱本轮题序。重做答对后仍保留错题。</p>
 <p>指南按第 3 版印刷页码定位。新版 403 页与旧版第 10～412 页逐页底图相同。</p>`)
}
function applyFilters(){
 if(state.view==='normal'||state.drill)setup()
 render(true)
}
function go(i){
 const s=now()
 if(!s||i<0)return
 if(i>=s.ids.length){finish();return}
 s.pos=i;page=Math.floor(i/40);render(true)
}
function answer(a){
 const s=now(),q=current
 if(!q||choice(q,s)||!validAnswer(q,a))return
 const prev=state.record[q.id],bad=!!q.ans&&a!==q.ans
 state.record[q.id]={choice:a,attempts:(prev?.attempts||0)+1,errors:(prev?.errors||0)+(bad?1:0),time:Date.now()}
 delete s.pending
 s.done[q.id]=a
 const inserted=bad&&!inBook(q)
 if(bad)add(q)
 render()
 const f=document.querySelector('.feedback')
 if(f&&f.getBoundingClientRect().bottom>innerHeight-10)window.scrollBy(0,Math.max(0,f.getBoundingClientRect().bottom-innerHeight+18))
 if(inserted)notify('已自动收录到错题集')
}
function changeView(m){
 const was=state.view
 state.view=m
 if(m!=='normal'){state.drill=null;if(was!==m)state.filters[m]=defaults()}
 if(m==='normal'&&!state.main)setup()
 if(m==='normal'&&state.main)page=Math.floor(state.main.pos/40)
 render(true)
}
function backup(){
 let object=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'})),a=document.createElement('a')
 a.href=object;a.download='系统解剖学_刷题进度_'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(object),3000)
 $('modal').close();notify('已导出当前进度与错题集')
}
let restored=null
$('file').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return
 try{
  if(file.size>7e6)throw Error()
  restored=validate(JSON.parse(await file.text()))
  show('确认恢复备份',`<p>备份内有 ${Object.keys(restored.record).length} 道已做题、${Object.keys(restored.wrong).length} 道错题。恢复会替换当前进度，连接后也会同步到其他设备。操作前请先导出备份。</p><div class="dialogfoot">${bt('close','取消')}${bt('restore','恢复备份','btn primary')}</div>`)
 }catch{restored=null;show('无法读取备份','<p>请选择本题库导出的完整 JSON（数据交换格式）文件。原进度已保留。</p>')}
}
function action(a,arg){
 const f=filter(),m=state.view,s=now(),d=$('modal')
 if(!['sync','cloud','help','confirmreset','import','find'].includes(a)&&d.open)d.close()
 switch(a){
 case 'close':return
 case 'view':return changeView(arg)
 case 'home':return changeView('normal')
 case 'clear':state.filters[m]=defaults();return applyFilters()
 case 'menu':$('side').classList.toggle('open');return
 case 'chapter':$('side').classList.remove('open');f.c=Number(arg);if(m!=='normal')state.drill=null;return applyFilters()
 case 'shuffle':f.shuffle=!f.shuffle;return applyFilters()
 case 'unseen':f.unseen=!f.unseen;return applyFilters()
 case 'again':setup(true);render(true);if(now())notify('已开始新一轮，保留累计记录');return
 case 'drill':setup(true);return render(true)
 case 'by':f.c=Number(arg);setup(true);return render(true)
 case 'single':f.c=byId.get(arg).c;setup(true,arg);return render(true)
 case 'library':state.drill=null;return render(true)
 case 'answer':return answer(arg)
 case 'retry':if(!s||!current)return;s.pending=current.id;delete s.done[current.id];return render(true)
 case 'mark':{
  const q=byId.get(arg),was=inBook(q)
  if(was)delete state.wrong[q.ref];else add(q)
  render();notify(was?'已移出错题集':'已加入错题集');return
 }
 case 'prev':return go(s.pos-1)
 case 'next':return go(s.pos+1)
 case 'goleft':return go(s.ids.findIndex(id=>!choice(byId.get(id),s)))
 case 'jump':return go(Number(arg))
 case 'page':page+=Number(arg);return render()
 case 'translation':{
  const hidden=document.documentElement.classList.toggle('hideChinese')
  document.querySelectorAll('.transToggle').forEach(b=>{b.textContent=hidden?'显示译文':'隐藏译文'})
  return
 }
 case 'swap':raw=!raw;return render()
 case 'zoom':{const q=byId.get(arg);show(label(q),body(q,null,'scan',false,true),'zoom');return}
 case 'find':{
  show('跳至本轮题号',`<form id="number"><input aria-label="题号" type="number" min="1" max="${s.ids.length}" value="${s.pos+1}" required class="btn" style="width:100%;font-size:18px"><div class="dialogfoot"><button type="submit" class="btn primary">跳转</button></div></form>`)
  const input=$('number').querySelector('input');input.focus();input.select()
  $('number').onsubmit=e=>{e.preventDefault();d.close();go(input.valueAsNumber-1)}
  return
 }
 case 'theme':state.dark=!state.dark;renderTop();save();return
 case 'help':explain();return
 case 'sync':statsModal();return
  case 'cloud':return cloud.command(arg)
 case 'export':backup();return
 case 'import':$('file').click();return
 case 'confirmreset':show('清除作答记录？','<p>将清空作答记录和累计次数，保留错题集。连接后此更改会同步到其他设备。</p><div class="dialogfoot">'+bt('close','取消')+bt('reset','清除作答记录','btn danger')+'</div>');return
 case 'reset':{const {wrong,dark}=state;state={...fresh(),wrong,dark};cloud.replace();setup();render(true);return}
 case 'restore':if(restored){state=restored;cloud.replace();restored=null;storageOK=true;$('warning').hidden=true;lastId='';page=Math.floor((now()?.pos||0)/40);render(true);notify('备份已恢复')}return
 }
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-act]')
 if(!$('side').contains(e.target)&&btn?.dataset.act!=='menu')$('side').classList.remove('open')
 if(!btn||btn.disabled)return
 const [act,arg]=btn.dataset.act.split(':')
 action(act,arg)
})
$('modal').addEventListener('click',e=>{if(e.target===$('modal')&&e.clientX<$('modal').getBoundingClientRect().left)$('modal').close()})
$('main').addEventListener('change',e=>{if(['src','type'].includes(e.target.id)){filter()[e.target.id]=e.target.value;applyFilters()}})
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||$('modal').open||!current||e.target.closest('input,select,textarea'))return
 const key=e.key.toUpperCase(),code=e.code.replace(/^(?:Key|Digit)/,'')
 const k=key.length===1&&/[A-EW1-5R]/.test(key)?key:code
 if(e.repeat&&['Space','ArrowRight','ArrowLeft'].includes(e.code)){e.preventDefault();return}
 if(/^[A-E1-5]$/.test(k)){e.preventDefault();answer(/[1-5]/.test(k)?letters[Number(k)-1]:k)}
 else if(e.code==='Space'||e.code==='ArrowRight'||e.code==='ArrowLeft'){e.preventDefault();action(e.code==='ArrowLeft'?'prev':'next')}
 else if(k==='W'&&!e.repeat)action('mark',current.id)
 else if(k==='R')action('retry')
})
const cloud=initSync({validate, fresh, defaults, setup, now, get:()=>state, set:z=>{state=z;lastId='';raw=false;page=Math.floor((now()?.pos||0)/40)}, render, statsModal, show, bt, icon, notify, esc, $}, session);
if(!state.main&&state.view==='normal')setup()
page=Math.floor((now()?.pos||0)/40)
render()

cloud.start();
}
function initSync(ui,session){
 const {bt,$,esc}=ui, m=progressModel(),key=session.key;
 let t=session.t||'',doc,ready=false,replacing=false,muted=false,busy=false,queued=false,dirty=false,check=true;
 let timer,lastWrite=0,retryAfter=0,mode='local',info=t?'准备同步…':'仅存本机',saved=true,connecting=false;
 function valid(d){
   if(!d?.counts||!d.marks||!d.nav||!d.epoch)throw Error('进度的版本不匹配，请保留本机备份。');
   try{ui.validate(d.state)}catch{throw Error('记录与当前题库不匹配，请检查备份。')}
   return d
 }
 function remoteDoc(remote){
   if(remote.key!==key)throw Error('云端不是当前题库，已停止同步。');
   return valid(remote.doc)
 }
 try{const raw=local.read('doc');if(raw)doc=valid(JSON.parse(raw))}
 catch{throw Error('本机记录无法读取。请先保留本机数据，在其他浏览器登录。')}
 if(!doc&&session.seed)doc=valid(session.seed);
 if(session.remote){
    const cloud=remoteDoc(session.remote);
    doc=doc?m.merge(doc,cloud):m.copy(cloud);
    check=false
 }
 if(doc)ui.set(m.copy(doc.state));
 function status(kind,text){
    mode=kind;info=text;
    const b=$('syncStatus'),s=$('cloudInfo');
    if(b){b.dataset.cloud=kind;b.title=text;b.setAttribute('aria-label','云同步与备份，'+text)}
    if(s)s.textContent=text
 }
 function persist(){
    saved=local.put('doc',JSON.stringify(doc));
    $('warning').hidden=saved
 }
 function tool(){
   return '<button id="syncStatus" data-act="sync" data-cloud="'+mode+'" title="'+esc(info)+'" aria-label="云同步与备份">'+ui.icon('save')+'<span class="label">云同步</span></button>'
 }
 function controls(){
   let inner=t?
     '<p>自动合并答案、错题和练习位置。换设备前，请确认已同步。</p><div class="dialogfoot">'+bt('cloud:now','立即同步','btn primary')+bt('cloud:pair','配对手机')+bt('cloud:disconnect','断开连接')+'</div>':
     '<p>在 <a href="https://github.com/settings/personal-access-tokens/new?name=Anatomy+Progress&amp;expires_in=90&amp;contents=write" rel="noopener noreferrer" target="_blank">GitHub 创建专用令牌</a>，只选 <code>anatomy-progress</code>，授予 Contents 读写权限。</p>'+
     '<input id="cloudToken" type="password" placeholder="粘贴 github_pat_…" aria-label="GitHub 精细令牌" autocomplete="off" spellcheck="false"><label class="remember"><input type="checkbox" checked id="cloudRemember"> 在这台私人设备上保持连接</label>'+bt('cloud:connect','连接并合并记录','btn wide primary');
   return '<div class="cloudarea"><strong class="cloudhead" role="status" id="cloudInfo">'+esc(info)+'</strong>'+inner+
     '<div class="thin"></div>'+bt('cloud:download','缓存全部原图，供离线练习','btn wide')+'<small id="offlineHint">约 25 MB，首次建议使用无线网络。</small></div>'
 }
 function showDoc(next){
    const changed=!m.eq(ui.get(),next.state);
    doc=next;
    if(changed){
       muted=true;
       try{ui.set(m.copy(doc.state));ui.render()}finally{muted=false}
    }
    persist()
 }
 function later(delay=2200){
    if(!t)return;
    clearTimeout(timer);
    timer=setTimeout(()=>sync(),Math.max(0,delay,lastWrite+8500-Date.now(),retryAfter-Date.now()))
 }
 function capture(){
    if(!ready||muted||(!replacing&&m.eq(doc.state,ui.get())))return;
    doc=m.capture(doc,ui.get(),replacing);
    replacing=false;
    persist();dirty=true;
    if(!t)return;
    status('pending',navigator.onLine===false?'离线作答中，联网后同步':'有新进度，等待同步');
    later(Math.max(0,Math.min(2200,lastWrite+12000-Date.now())))
 }
 function synced(){
    status('ok','已同步 · '+new Date().toLocaleTimeString('zh-CN',{hour12:false}))
 }
 async function sync(known=null){
    if(!t)return;
    if(busy){queued=true;return}
    if(navigator.onLine===false){status('pending','离线中，联网后自动合并');return}
    const auth=t;
    busy=true;clearTimeout(timer);
    status('pending','正在同步…');
    try{
       for(let attempt=0;attempt<3;attempt++){
          const cloud=known||await getRemote(auth,check);
          known=null;
          if(auth!==t)return;
          const other=remoteDoc(cloud);
          check=false;
          const merged=m.merge(doc,other);
          if(!m.eq(merged,doc))showDoc(merged);
          if(m.eq(doc,other)){dirty=false;retryAfter=0;synced();return}
          dirty=true;
          const snap=m.copy(doc);
          try{
             await writeRemote(auth,key,snap,cloud.sha);
             if(auth!==t)return;
             lastWrite=Date.now();retryAfter=0;
             dirty=!m.eq(doc,snap);
             if(!dirty)synced();else status('pending','有新作答，等待继续同步');
             return
          }catch(e){if(![409,422].includes(e.status)||attempt===2)throw e}
       }
    }catch(e){
       if(auth!==t)return;
       check=true;
       retryAfter=Date.now()+([401,403,404,429].includes(e.status)?120000:25000);
       status('fail',userMessage(e))
    }finally{
       busy=false;
       if(queued||dirty)later(queued?200:2200);
       queued=false
    }
 }
 function start(){
    if(!doc)doc=m.init(ui.get());
    ready=true;persist();
    if(t)sync(session.remote);
    session.remote=null;session.seed=null;session.t='';
    const refresh=()=>{if(t&&!busy&&!document.hidden&&Date.now()>=retryAfter)sync()};
    window.addEventListener('online',()=>{retryAfter=0;refresh()});
    window.addEventListener('offline',()=>{if(t)status('pending','离线中，联网后自动合并')});
    document.addEventListener('visibilitychange',()=>{if(document.hidden){if(t&&dirty&&!busy)sync()}else refresh()});
    window.addEventListener('storage',e=>{
       if(e.key===rootStorage+'access'&&!e.newValue&&t){disconnect();return}
       if(e.key!==rootStorage+'doc'||!e.newValue)return;
       try{
          const next=m.merge(doc,valid(JSON.parse(e.newValue)));
          if(!m.eq(doc,next)){showDoc(next);dirty=true;later()}
       }catch{}
    });
    setInterval(refresh,35000)
 }
 function disconnect(){
    t='';local.put('access',null);check=true;clearTimeout(timer);queued=false;retryAfter=0;
    status('local','已断开，继续在本机保存');
    if($('modal').open)ui.statsModal()
 }
 let caching=false;
 async function command(arg){
    try{
       if(arg==='now')return sync();
       if(arg==='disconnect')return disconnect();
       if(arg==='connect'&&!connecting){
          const token=checkToken($('cloudToken').value.trim()),remember=$('cloudRemember').checked;
          connecting=true;
          status('pending','正在连接私有仓库…');
          try{
             const remote=await getRemote(token,true);
             remoteDoc(remote);
             t=token;check=false;retryAfter=0;
             const kept=local.put('access',remember?t:null);
             if(remember)local.put('key',key);
             if($('cloudToken'))$('cloudToken').value='';
             if($('modal').open)ui.statsModal();
             await sync(remote);
             if(!kept)ui.notify('无法保存本机授权，下次请重新连接。');
             if($('cloudInfo')&&$('modal').open)ui.statsModal()
          }finally{connecting=false}
       }
       if(arg==='pair'&&t){
          const auth=t;
          const {pin,packet}=await makePair(t);
          if(auth!==t||!$('modal').open)return;
          const image=qrSVG(location.origin+location.pathname+'#pair='+packet);
          ui.show('配对手机','<p>用手机相机扫码，在系统浏览器中打开，5 分钟内输入下方 10 位配对码。</p>'+image+
             '<div class="pairNumber" id="pairNumber">'+pin.slice(0,5)+' '+pin.slice(5)+'</div><p>只给自己的设备扫码。请勿转发二维码或配对码。</p>'+bt('sync','返回云同步','btn wide primary'));
          const label=$('pairNumber');
          const erase=()=>{if(label&&label===$('pairNumber')){label.parentElement.replaceChildren();if($('modal').open)ui.statsModal()}};
          $('modal').addEventListener('close',erase,{once:true});setTimeout(erase,300000)
       }
       if(arg==='download'&&!caching){
          const hint=text=>{if($('offlineHint'))$('offlineHint').textContent=text};
          caching=true;hint('准备下载…');
          try{
             if(!navigator.serviceWorker)throw Error('浏览器暂不支持离线练习。');
             await session.download((n,total)=>hint('正在缓存 '+n+' / '+total));
             hint('原图已缓存。请用同一浏览器打开题库。')
          }catch(e){hint(userMessage(e))}
          finally{caching=false}
       }
    }catch(e){status('fail',userMessage(e))}
 }
 return {capture,start,tool,controls,command,replace(){replacing=true}}
}

const rootStorage='anatomy.practice.', target='https://api.github.com/repos/13645773421/anatomy-progress', endpoint=target+'/contents/progress.json';
const local={
 read(k){try{return localStorage.getItem(rootStorage+k)}catch{return null}},
 put(k,v){try{if(v===null)localStorage.removeItem(rootStorage+k);else localStorage.setItem(rootStorage+k,v);return true}catch{return false}}
};
const enc=new TextEncoder(),dec=new TextDecoder();
const from64=v=>Uint8Array.from(atob(v.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
function as64(b){
 let s='';
 for(let i=0;i<b.length;i+=16384)s+=String.fromCharCode(...b.subarray(i,i+16384));
 return btoa(s)
}
function clean64(b){return as64(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function checkToken(t){
 if(!/^github_pat_[a-zA-Z0-9_]{30,180}$/.test(t))throw Error('请使用专用于 anatomy-progress 的 GitHub 精细令牌。')
 return t
}
async function api(t,url,body){
 const ctl=new AbortController(),id=setTimeout(()=>ctl.abort(),16000);
 try{
   const h={Authorization:'Bearer '+checkToken(t),Accept:'application/vnd.github+json'};
   if(body)h['Content-Type']='application/json';
   const r=await fetch(url,{method:body?'PUT':'GET',headers:h,credentials:'omit',redirect:'error',cache:'no-store',body:body?JSON.stringify(body):undefined,signal:ctl.signal});
   if(!r.ok){
      const e=Error(({401:'令牌已过期或无效，请重新连接。',403:'请检查 Contents 读写权限，或稍后再试。',404:'请确认令牌仅授权 anatomy-progress 私有仓库。',409:'另一台设备刚刚上传了进度。',422:'进度已更新，需要重新读取。',429:'GitHub 请求频繁，请稍后再试。'})[r.status]||'GitHub 暂时不可用，已保留本机进度。');
      e.status=r.status;throw e
   }
   return await r.json()
 }finally{clearTimeout(id)}
}
async function getRemote(t,check=false){
 if(check){
    const repo=await api(t,target);
    if(!repo.private||repo.id!==1516412393)throw Error('进度仓库已改变，已停止同步。')
 }
 const res=await api(t,endpoint);
 const data=JSON.parse(dec.decode(from64(res.content)));
 if(data?.format!==2||!data.key||!data.doc?.state||!res.sha)throw Error('云端格式无法识别，已保留本机数据。');
 return {...data,sha:res.sha}
}
async function writeRemote(t,key,doc,sha){
 const content=as64(enc.encode(JSON.stringify({format:2,key,doc})));
 const res=await api(t,endpoint,{message:'Sync study progress',sha,content});
 return res.content.sha
}
function userMessage(e){
 return e.name==='AbortError'||e instanceof TypeError?'网络暂时不可用，请检查连接后重试。':e.message||'暂时无法连接，请重试。'
}
async function pinKey(pin,salt){
 const base=await crypto.subtle.importKey('raw',enc.encode(pin),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function makePair(t){
 const ten=new Uint32Array(2);
 crypto.getRandomValues(ten);
 const pin=Array.from(ten,v=>String(v%100000).padStart(5,'0')).join('');
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},await pinKey(pin,salt),enc.encode(JSON.stringify([Date.now()+300000,t])));
 return {pin,packet:clean64(new Uint8Array([...salt,...iv,...new Uint8Array(data)]))}
}
async function takePair(packet,pin){
 if(packet.length>600)throw Error('配对链接无效。');
 let payload;
 try{
   const b=from64(packet);
   const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(16,28)},await pinKey(pin.replace(/\s/g,''),b.slice(0,16)),b.slice(28));
   payload=JSON.parse(dec.decode(raw))
 }catch{throw Error('配对码不正确，请检查电脑上的 10 位数字。')}
 if(payload[0]<Date.now())throw Error('配对已超时，请在电脑上重新生成。');
 return checkToken(payload[1])
}
function qrSVG(value){
 const qr=new BankQR(-1,0);qr.addData(value);qr.make();
 let path='';qr.modules.forEach((row,y)=>row.forEach((on,x)=>{if(on)path+='M'+x+' '+y+'h1v1h-1Z'}));
 const size=qr.moduleCount+8;
 return '<svg role="img" aria-label="配对二维码" class="deviceQR" viewBox="-4 -4 '+size+' '+size+'" shape-rendering="crispEdges"><rect x="-4" y="-4" width="'+size+'" height="'+size+'" fill="white"/><path d="'+path+'" fill="black"/></svg>'
}
async function bankReader(key){
 const aes=await crypto.subtle.importKey('raw',from64(key),'AES-GCM',false,['decrypt']);
 const cache=await window.caches?.open('anatomy-practice-data-'+BANK_VERSION).catch(()=>null);
 const pending=new Map();
 async function blob(id){
    const path=new URL('bank/'+id+'.bin',location.href).href;
    let r=await cache?.match(path).catch(()=>null);
    const fresh=!r;
    if(!r)r=await fetch(path,{credentials:'omit'});
    if(!r.ok)throw Error('暂时无法获取题库，请恢复网络后重试。');
    const bytes=new Uint8Array(await r.arrayBuffer());
    let raw;
    try{raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.subarray(0,12),additionalData:enc.encode(BANK_VERSION+'/'+id)},aes,bytes.subarray(12))}
    catch{throw Error('题库访问码无效或数据不完整，请重新打开私人入口。')}
    if(fresh&&cache)await cache.put(path,new Response(bytes)).catch(()=>{});
    return raw
 }
 async function pack(n){
   if(!pending.has(n)){
     const p=blob('p'+n).catch(e=>{pending.delete(n);throw e});
     pending.set(n,p)
   }
   return pending.get(n)
 }
 const data=JSON.parse(dec.decode(await blob('core')));
 const urls=new Map();
 async function load(img){
    if(img.dataset.loading||img.hasAttribute('src'))return;
    img.dataset.loading=1;
    const id=img.dataset.image;
    const [n,start,length]=id.split(',').map(Number);
    try{
      if(!urls.has(id)){
         const bytes=await pack(n);
         if(!urls.has(id))urls.set(id,URL.createObjectURL(new Blob([bytes.slice(start,start+length)],{type:'image/webp'})))
      }
      img.src=urls.get(id);
      img.parentElement.classList.remove('missing')
    }catch{
      delete img.dataset.loading;
      if(!img.isConnected || img.nextElementSibling?.classList.contains('imgFail'))return;
      const retry=document.createElement('button');retry.className='imgFail';retry.textContent='图片未加载，点此重试';
      retry.onclick=e=>{e.stopPropagation();retry.remove();load(img)};
      img.after(retry)
    }
 }
 const watch=new MutationObserver(rs=>{for(const r of rs)for(const node of r.addedNodes){
    if(node.nodeType!==1)continue;
    if(node.matches('img[data-image]'))load(node);
    node.querySelectorAll('img[data-image]').forEach(load)
 }});
 watch.observe(document.body,{childList:true,subtree:true});
 async function download(progress){
    if(!cache)throw Error('此浏览器未启用离线缓存。');
    for(let i=0;i<data.packs;i++){
      await pack(i);
      if(!await cache.match(new URL('bank/p'+i+'.bin',location.href).href))throw Error('存储空间不足，未完成缓存。');
      progress(i+1,data.packs)
    }
 }
 return {data,download}
}
(async function boot(){
 const el=id=>document.getElementById(id), msg=t=>el('gateState').textContent=t;
 const params=new URLSearchParams(location.hash.slice(1)),pair=params.get('pair');
 if(location.hash)history.replaceState(null,'',location.pathname);
 if(self!==top){msg('请在独立的浏览器页面打开题库。');return}
 if(!window.crypto?.subtle){msg('请使用支持 HTTPS 的新版浏览器。');return}
 if(location.protocol==='https:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
 const cached=local.read('access'),haveKey=local.read('key'),launchKey=params.get('key');
 let seed=null,opened=false;
 if(params.get('init')==='desktop'&&opener&&!local.read('doc')){
   const parent=opener;
   seed=await new Promise(resolve=>{
      const recv=e=>{if(e.origin==='null'&&e.source===parent&&typeof e.data?.anatomy==='string'){
        try{const d=JSON.parse(dec.decode(from64(e.data.anatomy)));if(d.key===launchKey)resolve(d.doc)}catch{}
        window.removeEventListener('message',recv)
      }};
      window.addEventListener('message',recv);
      parent.postMessage('anatomy-ready','*');
      setTimeout(()=>{window.removeEventListener('message',recv);resolve(null)},2600)
   });
 }
 try{window.opener=null}catch{}
 async function open(key,t,remote,remember){
    if(opened)return;
    msg('正在校验题库…');
    const reader=await bankReader(key);
    const keep=remember||!!haveKey;
    if(keep)local.put('key',key);
    if(t&&remote)local.put('access',remember?t:null);
    runBank(reader.data,{key,t,seed,remote,download:reader.download});
    opened=true;
    document.body.classList.remove('locked');
    el('secret').value='';
    el('gate').remove()
 }
 const form=el('access'), input=el('secret'), localOnly=el('localOnly');
 function show(message){
    msg(message);form.hidden=false;localOnly.hidden=!(launchKey||haveKey);
    if(pair){el('accessLabel').textContent='输入另一个设备上显示的配对码';input.placeholder='10 位数字';input.inputMode='numeric';el('gateGuide').hidden=true;}
 }
 form.onsubmit=async e=>{
   e.preventDefault();
   const btn=form.querySelector('button');btn.disabled=true;
   try{
     msg('正在连接私有进度…');
     const secret=input.value.trim();
     const t=pair?await takePair(pair,secret):checkToken(secret);
     const remote=await getRemote(t,true);
     await open(remote.key,t,remote,el('remember').checked)
   }catch(e){show(userMessage(e));btn.disabled=false}
 };
 localOnly.onclick=()=>open(launchKey||haveKey,'',null,true).catch(e=>show(userMessage(e)));
 try{
    if(pair)show('手机配对 · 请在 5 分钟内输入。');
    else if(haveKey||launchKey)await open(haveKey||launchKey,cached||'',null,true);
    else if(cached){
      const remote=await getRemote(cached,true);
      await open(remote.key,cached,remote,true)
    }else show('使用专用令牌连接私有进度，或在已连接的电脑上扫码配对。')
 }catch(e){show(userMessage(e))}
})();
