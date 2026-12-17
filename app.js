(function(){
'use strict';
const CATS=[
 {id:'valves',fa:'شیرآلات',en:'Valves'},{id:'pumps',fa:'پمپ',en:'Pumps'},
 {id:'gensets',fa:'دیزل ژنراتور',en:'Diesel Generators'},{id:'fasteners',fa:'پیچ و مهره',en:'Bolts & Nuts'},
 {id:'pe',fa:'لوله و اتصالات PE',en:'PE Pipes & Fittings'},{id:'pvc',fa:'لوله و اتصالات PVC',en:'PVC Pipes & Fittings'},
 {id:'ss',fa:'لوله و اتصالات استنلس استیل',en:'Stainless Steel Pipes & Fittings'},
 {id:'steel',fa:'لوله و اتصالات فولادی',en:'Steel Pipes & Fittings'},
 {id:'compressors',fa:'کمپرسور',en:'Compressors'},{id:'bearings',fa:'بلبرینگ و رولبرینگ',en:'Bearings'},{id:'grease',fa:'گریس',en:'Grease'},{id:'oil',fa:'روغن',en:'Oil'},{id:'ppr',fa:'لوله و اتصالات PPR',en:'PPR Pipes & Fittings'}];
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let PACKS=(window.RCAT_PACKS||[]).concat(LS.get('rcat_packs',[]));
let FAM={},REC=[];
const BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const IMG={ok:{},loading:{},pending:false,timer:null,
 need(p){if(window.RCIMG&&RCIMG[p])return Promise.resolve();if(this.loading[p])return this.loading[p];return this.loading[p]=new Promise(res=>{const s=document.createElement('script');s.src='img-'+p+'.js';s.onload=()=>{this.ok[p]=1;if(this.pending){this.pending=false;clearTimeout(this.timer);this.timer=setTimeout(()=>{try{render()}catch(e){}},60)}res()};s.onerror=()=>res();document.head.appendChild(s)})},
 get(ref){const q=ref.split(':'),p=q[1],id=q[2];const o=window.RCIMG&&RCIMG[p];if(o&&o[id])return o[id];this.pending=true;this.need(p);return BLANK},
 packOf(f){return f.category==='pumps'?f.id:f.category},
 all(){const L=(PACKS[0]&&PACKS[0].pack.imgpacks)||[];return Promise.all(L.map(p=>this.need(p)))},
 warm(){['fasteners','pe','pvc'].forEach(p=>this.need(p))}};
function bindImgs(o){if(Array.isArray(o)){o.forEach(bindImgs);return}if(!o||typeof o!=='object')return;Object.keys(o).forEach(k=>{const v=o[k];if(typeof v==='string'&&v.startsWith('i:')&&v.split(':').length===3){Object.defineProperty(o,k,{get:()=>IMG.get(v),enumerable:true,configurable:true})}else if(v&&typeof v==='object')bindImgs(v)})}
function index(){FAM={};REC=[];PACKS.forEach(p=>{(p.families||[]).forEach(f=>FAM[f.id]=Object.assign({pack:p.pack},f));(p.records||[]).forEach(r=>REC.push(r))});Object.values(FAM).forEach(bindImgs)}
index();IMG.warm();
let basket=LS.get('rcat_basket',[]);
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=x=>x==null?'—':typeof x==='string'?x:(Math.round(x*1000)/1000).toString();
const CONNS=[
 {id:'flg',fa:'فلنج‌دار',en:'Flanged',re:/flang|فلنج/i},
 {id:'thr',fa:'رزوه‌ای',en:'Threaded',re:/thread|\bBSP\b|\bNPT\b|\bBSPT\b|دنده|رزوه/i},
 {id:'glue',fa:'چسبی',en:'Solvent-weld',re:/solvent|چسب/i}];
const CONN_OTHER={id:'oth',fa:'سایر روش‌های اتصال (جوشی، کمپرشن، الکتروفیوژن، لاستیکی …)',en:'Other joints'};
const NONE=[];
const GROUPS=[
 {id:'pumps',fa:'پمپ',en:'Pumps',subs:[{id:'vol',fa:'سانتریفیوژ حلزونی',en:'Volute centrifugal'},{id:'ms',fa:'سانتریفیوژ مولتی‌استیج (چندطبقه)',en:'Multistage centrifugal'}]},
 {id:'valves',fa:'شیرآلات',en:'Valves',subs:[{id:'ci',fa:'چدنی',en:'Cast / ductile iron'},{id:'steel',fa:'فولادی',en:'Steel'},{id:'pvc',fa:'PVC',en:'PVC',conns:['flg','thr','glue']},{id:'ppr',fa:'PPR',en:'PPR'},{id:'ss',fa:'استیل',en:'Stainless steel'}]},
 {id:'fittings',fa:'لوله و اتصالات',en:'Pipes & Fittings',subs:[{id:'pe',fa:'پلی‌اتیلن (PE)',en:'Polyethylene',conns:['flg','thr']},{id:'grp',fa:'GRP',en:'GRP'},{id:'ss',fa:'استیل',en:'Stainless'},{id:'steel',fa:'فولادی',en:'Steel'},{id:'upvc',fa:'UPVC',en:'UPVC'},{id:'ppr',fa:'PPR',en:'PPR'}]},
 {id:'fasteners',fa:'پیچ و مهره',en:'Bolts & Nuts',subs:[{id:'ss',fa:'استیل',en:'Stainless'},{id:'galv',fa:'گالوانیزه',en:'Galvanized'},{id:'steel',fa:'فولادی',en:'Steel'}]},
 {id:'gensets',fa:'دیزل ژنراتور',en:'Diesel Generators',subs:[{id:'tad',fa:'موتور دیزل ژنراتور',en:'Diesel generator engines'}]},
 {id:'compressors',fa:'کمپرسور هوا',en:'Air Compressors',subs:[{id:'air',fa:'کمپرسور هوا',en:'Air compressors'}]},
 {id:'bearings',fa:'بلبرینگ و رولبرینگ',en:'Bearings',subs:[{id:'ball',fa:'بلبرینگ (ساچمه‌ای)',en:'Ball bearings'},{id:'roller',fa:'رولبرینگ (غلتکی)',en:'Roller bearings'}]},
 {id:'grease',fa:'گریس',en:'Grease',subs:[{id:'types',fa:'انواع گریس',en:'Grease types'},{id:'ref',fa:'مرجع و راهنمای انتخاب',en:'Reference & selection guide'}]},
 {id:'oil',fa:'روغن',en:'Oil',subs:[{id:'cmp',fa:'روغن کمپرسور',en:'Compressor oil'},{id:'ref',fa:'مرجع و راهنما',en:'Reference & guide'}]}];
/* اتصال هر نوع (variant) به شاخهٔ «نوع اتصال»: از متن فارسی/انگلیسی نوع قطعه تشخیص داده می‌شود */
function connsOfVar(f,v){const x=(f.variants||{})[v];if(!x)return[];const t=(x.en||'')+' '+(x.fa||'')+' '+v;return CONNS.filter(c=>c.re.test(t)).map(c=>c.id)}
function connVars(f,cid){const vs=Object.keys(f.variants||{});return cid==='oth'?vs.filter(v=>!connsOfVar(f,v).length):vs.filter(v=>connsOfVar(f,v).includes(cid))}
function gOf(f){const c=f.category,i=f.id;
 if(/^PVC-(BV|CV|BFV|VLV)$/.test(i))return['valves','pvc'];if(c==='valves')return['valves','ci'];
 if(c==='pumps')return['pumps','vol'];if(c==='gensets')return['gensets','tad'];if(c==='compressors')return['compressors','air'];if(c==='bearings')return['bearings',/^BRG-(DGB|ACB|SAB|TB)$/.test(i)?'ball':'roller'];if(c==='grease')return['grease',/^GRS-(NLGI|THK|MIX|GUIDE)$/.test(i)?'ref':'types'];if(c==='oil')return['oil',/^OIL-CMP-(MIN|SYN|REF)$/.test(i)?'cmp':'ref'];
 if(c==='fasteners')return['fasteners','steel'];if(c==='pe')return['fittings','pe'];if(c==='pvc')return['fittings','upvc'];if(c==='ppr')return['fittings','ppr'];
 if(c==='ss')return['fittings','ss'];if(i==='STL-SPG'||i==='STL-GRP')return['fittings','grp'];return['fittings','steel']}
const grpName=f=>GROUPS.find(g=>g.id===gOf(f)[0]);
const catName=id=>(CATS.find(c=>c.id===id)||{fa:id,en:id});
const catLabel=c=>`${c.fa} <span class="en">(${c.en})</span>`;
function famRecords(fid){return REC.filter(r=>r.family===fid)}
function uniq(a){return [...new Set(a)].sort((x,y)=>x-y)}
function count(){$('#bcount').textContent=basket.length}
function saveB(){LS.set('rcat_basket',basket);count()}
count();

/* ---------------- views ---------------- */
const RC=window.RC={};
let state={v:'home'};
RC.go=async(v,o)=>{state=Object.assign({v},o||{});const f=state.v==='family'&&FAM[state.f];if(f)await IMG.need(IMG.packOf(f));render();window.scrollTo(0,0)};
function render(){({home,cat,family,basket:basketView,compare}[state.v]||home)()}

function home(){
 const q=(state.q||'').toLowerCase();
 let h=`<div class="search"><input id="q" placeholder="جستجو: Gate Valve ، Butterfly ، BVF4 ، DN300 …" value="${esc(state.q||'')}"><button class="btn" onclick="RC.search()">جستجو</button></div>`;
 if(q){const hits=Object.values(FAM).filter(f=>[f.id,f.name_en,f.name_fa,f.type_en,f.type_fa,(f.keywords||[]).join(' ')].join(' ').toLowerCase().includes(q));
  h+=`<h2 class="sec">نتایج جستجو</h2>`+(hits.length?`<div class="grid">${hits.map(f=>famTile(f)).join('')}</div>`:`<div class="card na">موردی یافت نشد. فقط مدل‌های موجود در کاتالوگ‌های بارگذاری‌شده جستجو می‌شوند.</div>`)}
 h+=`<h2 class="sec">دسته‌ها <span class="en">(Categories)</span></h2><div class="grid">`+GROUPS.map(c=>{const n=Object.values(FAM).filter(f=>gOf(f)[0]===c.id).length;
  return `<button class="tile ${n?'on':'off'}" onclick="RC.go('cat',{c:'${c.id}'})"><i>${n?n+' خانواده':'بارگذاری کاتالوگ'}</i><b>${catLabel(c)}</b><span>${n?c.subs.map(x=>x.fa).join(' · '):'هنوز کاتالوگی بارگذاری نشده'}</span></button>`}).join('')+`</div>`;
 h+=`<h2 class="sec">ابزارها</h2><div class="row"><button class="btn y" onclick="RC.go('compare')">مقایسهٔ دو مدل</button><button class="btn o" onclick="RC.importDlg()">بارگذاری کاتالوگ جدید (JSON)</button><button class="btn o" onclick="RC.go('basket')">سبد پروژه و BOM</button></div>`;
 app.innerHTML=h;const qi=$('#q');qi.addEventListener('keydown',e=>{if(e.key==='Enter')RC.search()})}
RC.search=()=>{state.q=$('#q').value.trim();render()};
function famTile(f,cn){return `<button class="tile on" onclick="RC.go('family',{f:'${f.id}'${cn?",conn:'"+cn+"'":''}})"><i>${esc(f.id)}</i><b>${esc(f.type_fa)} <span class="en">(${esc(f.type_en)})</span></b><span class="en">${esc(f.name_en)}</span></button>`}
function cat(){const c=GROUPS.find(g=>g.id===state.c)||{id:state.c,fa:state.c,en:'',subs:[]},fs=Object.values(FAM).filter(f=>gOf(f)[0]===state.c);
 let h=`<div class="bc"><a onclick="RC.go('home')">خانه</a> › ${catLabel(c)}</div>`;
 if(state.c==='pumps'&&fs.length)h+=dutyCard();
 if(state.c==='gensets'&&fs.length)h+=genSelCard();
 if(state.c==='compressors'&&fs.length)h+=cmpSelCard();
 if(state.c==='bearings'&&fs.length)h+=brgSelCard();
 if(state.c==='grease'&&fs.length)h+=grsSelCard();
 if(state.c==='oil'&&fs.length)h+=oilSelCard();
 if(c.subs.length>1||!fs.length){h+=c.subs.map(sb=>{const l=fs.filter(f=>gOf(f)[1]===sb.id);let body;
   if(!l.length)body=`<div class="card na">کاتالوگی برای این زیرمجموعه هنوز بارگذاری نشده است.</div>`;
   else if(sb.conns){const cl=sb.conns.map(id=>CONNS.find(x=>x.id===id)).concat([CONN_OTHER]);
    body=cl.map(cn=>{const m=l.filter(f=>connVars(f,cn.id).length);return m.length?`<h3 class="sec3">${cn.fa} <span class="en">(${cn.en})</span></h3><div class="grid">${m.map(f=>famTile(f,cn.id)).join('')}</div>`:''}).join('')+`<div class="src">هر خانواده در هر شاخهٔ اتصال که نوع مربوط به آن دارد نمایش داده می‌شود؛ پس از ورود فقط نوع‌های همان اتصال را می‌بینید.</div>`}
   else body=`<div class="grid">${l.map(f=>famTile(f)).join('')}</div>`;
   return `<h2 class="sec">${sb.fa} <span class="en">(${sb.en})</span></h2>`+body}).join('')}
 else h+=`<div class="grid">${fs.map(f=>famTile(f)).join('')}</div>`;
 app.innerHTML=h}


/* -------- computed pressure-drop chart (canvas -> PNG data URL) -------- */
function pdChart(dn,z,Q,pn){const W=900,H=470,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 g.fillStyle='#fff';g.fillRect(0,0,W,H);const L=78,R=24,T=46,B=62,pw=W-L-R,ph=H-T-B;
 const vmax=Math.max(4,(Q>0?Q/3600/A(dn)*1.5:4)),Qmax=vmax*A(dn)*3600,dp=q=>{const v=q/3600/A(dn);return z*v*v/19.62*9.81*1000/1e5},ymax0=dp(Qmax);
 const nice=v=>{const e=Math.pow(10,Math.floor(Math.log10(v))),m=v/e;return(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*e};const xmax=nice(Qmax),ymax=nice(dp(xmax)*1.02);
 const X=q=>L+q/xmax*pw,Y=p=>T+ph-p/ymax*ph;g.font='14px Arial';g.textBaseline='middle';
 g.strokeStyle='#ead6d4';g.fillStyle='#7a5d5b';for(let i=0;i<=5;i++){const p=ymax*i/5,y=Y(p);g.beginPath();g.moveTo(L,y);g.lineTo(L+pw,y);g.stroke();g.textAlign='right';g.fillText(+p.toPrecision(3)+'',L-8,y);
  const q=xmax*i/5,x=X(q);g.beginPath();g.moveTo(x,T);g.lineTo(x,T+ph);g.stroke();g.textAlign='center';g.fillText(Math.round(q)+'',x,T+ph+16)}
 g.strokeStyle='#7E100D';g.lineWidth=3;g.beginPath();for(let i=0;i<=80;i++){const q=xmax*i/80,x=X(q),y=Y(dp(q));i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
 if(Q>0&&Q<=xmax){const x=X(Q),y=Y(dp(Q));g.fillStyle='#FEF650';g.strokeStyle='#7E100D';g.lineWidth=3;g.beginPath();g.arc(x,y,8,0,7);g.fill();g.stroke();g.fillStyle='#2b1514';g.font='bold 15px Arial';g.textAlign=x>W*.6?'right':'left';g.fillText('Q='+Q+' m3/h, dP='+dp(Q).toFixed(4)+' bar',x+(x>W*.6?-14:14),y-34)}
 g.fillStyle='#7E100D';g.font='bold 17px Arial';g.textAlign='left';g.fillText('Pressure drop vs. flow - DN '+dn+' / PN '+pn+'  (zeta = '+z+', fully open)',L,20);
 g.fillStyle='#2b1514';g.font='14px Arial';g.textAlign='center';g.fillText('Flow Q (m3/h)',L+pw/2,H-14);g.save();g.translate(18,T+ph/2);g.rotate(-Math.PI/2);g.fillText('dP (bar)',0,0);g.restore();
 g.strokeStyle='#2b1514';g.lineWidth=1.5;g.strokeRect(L,T,pw,ph);return c.toDataURL('image/png')}


/* ---------------- pumps ---------------- */
const isPump=f=>f&&f.kind==='pump';const isPipe=f=>f&&f.kind==='pipe';const isFit=f=>f&&f.kind==='fit';const isGen=f=>f&&f.kind==='gen';const vN=(f,v)=>{const x=f.variants[v];if(!x)return v;return x.fa&&x.fa!==x.en&&/[\u0600-\u06FF]/.test(x.fa)&&!isPump(f)&&!isGen(f)&&!isPipe(f)?x.en+' — '+x.fa:x.en};const dnShow=(f,r)=>isGen(f)?r.dims.size:isFit(f)?(r.dims.size||r.dn):isPipe(f)?'OD '+r.dn:isPump(f)?'Ø'+r.dn:'DN '+r.dn;
function pPts(r){const o=[];for(let i=1;i<=5;i++){const q=r.dims['q'+i],h=r.dims['h'+i];if(typeof q==='number'&&typeof h==='number')o.push([q,h])}return o}
function hAt(pts,q){for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];if(q>=a[0]&&q<=b[0])return a[1]+(b[1]-a[1])*(q-a[0])/(b[0]-a[0])}return null}
function pumpChart(f,model,rpm,selImp){const rs=REC.filter(r=>r.family===f.id&&r.variant===model&&r.pn===rpm).sort((a,b)=>b.dn-a.dn);if(!rs.length)return '';
 const c=document.createElement('canvas'),W=1100,H=620;c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);
 const L=80,R=30,T=50,B=70,pw=W-L-R,ph=H-T-B;let xm=0,ym=0;rs.forEach(r=>pPts(r).forEach(p=>{xm=Math.max(xm,p[0]);ym=Math.max(ym,p[1])}));
 const nice=v=>{const e=Math.pow(10,Math.floor(Math.log10(v)));for(const m of[1,1.2,1.5,2,2.5,3,4,5,6,8,10]){if(m*e>=v)return m*e}return v};xm=nice(xm*1.05);ym=nice(ym*1.08);
 const X=q=>L+pw*q/xm,Y=h=>T+ph-ph*h/ym;g.strokeStyle='#e3dad2';g.lineWidth=1;g.fillStyle='#2b1514';g.font='13px Arial';
 for(let i=0;i<=10;i++){const q=xm*i/10,x=X(q);g.beginPath();g.moveTo(x,T);g.lineTo(x,T+ph);g.stroke();g.textAlign='center';g.fillText((+q.toFixed(1))+'',x,T+ph+18)}
 for(let i=0;i<=8;i++){const h=ym*i/8,y=Y(h);g.beginPath();g.moveTo(L,y);g.lineTo(L+pw,y);g.stroke();g.textAlign='right';g.fillText((+h.toFixed(1))+'',L-8,y+4)}
 rs.forEach(r=>{const p=pPts(r);if(p.length<2)return;const sel=r.dn===selImp;g.strokeStyle=sel?'#7E100D':'#8a7a74';g.lineWidth=sel?4:2;g.beginPath();p.forEach((q,i)=>i?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])));g.stroke();
  g.fillStyle=sel?'#7E100D':'#6b5b55';p.forEach(q=>{g.beginPath();g.arc(X(q[0]),Y(q[1]),sel?5:3,0,7);g.fill()});const l=p[0];g.font=(sel?'bold ':'')+'13px Arial';g.textAlign='right';g.fillText('Ø'+r.dn,X(l[0])-8,Y(l[1])+4)});
 g.fillStyle='#7E100D';g.font='bold 17px Arial';g.textAlign='left';g.fillText('Q-H curves - pump '+model+' @ '+rpm+' rpm (catalog points)',L,26);
 g.fillStyle='#2b1514';g.font='14px Arial';g.textAlign='center';g.fillText('Flow Q (m3/h)',L+pw/2,H-18);g.save();g.translate(20,T+ph/2);g.rotate(-Math.PI/2);g.fillText('Head H (m)',0,0);g.restore();
 g.strokeStyle='#2b1514';g.lineWidth=1.5;g.strokeRect(L,T,pw,ph);return c.toDataURL('image/png')}
function pumpPerfCard(f,r){const pts=[];for(let i=1;i<=5;i++)pts.push([r.dims['q'+i],r.dims['h'+i]]);
 return `<div class="card"><h3>نقاط کاری پمپ <span class="en">(Performance points — ${r.pn} rpm, Ø${r.dn})</span></h3><div class="tw"><table><tr><th>Q (m³/h)</th>${pts.map(p=>`<td class="num">${fmt(p[0])}</td>`).join('')}</tr><tr><th>H (m)</th>${pts.map(p=>`<td class="num">${fmt(p[1])}</td>`).join('')}</tr></table></div>
 <div class="src">توان موتور: <b class="num">${fmt(r.dims.kw)}</b> kW / <b class="num">${fmt(r.dims.hp)}</b> HP — جریان: <b class="num">${fmt(r.dims.amp)}</b> A</div>
 <div style="margin-top:8px"><img class="chartimg" src="${pumpChart(f,state.var,r.pn,r.dn)}" alt="pump curves"></div>
 ${(f.notes||[]).length?`<div class="src" style="line-height:1.9">${f.notes.map(esc).join('<br>')}</div>`:''}</div>`}
function pipeCard(f,r){const q=state.pq||50;return `<div class="card calc"><h3>هیدرولیک لوله <span class="en">(Velocity & head loss)</span></h3><div class="row">دبی Q: <input type="number" id="pq" value="${q}" min="0" step="5" oninput="RC.pipeq()"> <span class="en">m³/h</span> &nbsp; ضریب هیزن‌ویلیامز C: <input type="number" id="pc" value="140" min="80" max="160" step="5" oninput="RC.pipeq()"></div><div id="pres" class="row"></div><div class="src">V = Q/A با قطر داخلی ID ؛ افت: Hazen-Williams هر ۱۰۰ متر.</div></div>`}

const DVS=[[4.5,0.5,'45','5','5','6'],[7,1.0,'45–70','5–6','5–6','6–10'],[12,1.5,'70–120','6–8','6–8','10–16'],[19,2.0,'120–190','8–10','8–11','16–24'],[26,2.5,'190–260','10–12','11–14','24–32'],[37,3.0,'260–370','12–16','14–19','32–45'],[50,3.5,'370–500','16–20','19–25','45–60'],[70,4.0,'500–700','20–25','25–35','60–80']];
function weldCard(f,r){const od=r.dn,e=r.dims.e,di=od-2*e;const Sc=state.sc||20;
 const A=Math.PI/4*(od*od-di*di)/100;const thick=e>20;
 const T=thick?'230 ± 10':(e<=12?'210 ± 10':'200 ± 10');
 const t2=thick?10*e+60:12*e,t3=thick?(od<=630?10:15):4+0.3*e,t4=4+0.4*e,t5=thick?'10':(3+e).toFixed(1),t6=thick?(3+e):1.5*e;
 const P1=A*0.15/Sc*10,P2=A*0.02/Sc*10,bead=0.5+0.1*e;
 const iso=`<tr><td>دمای المنت T</td><td class="num">${od<=250?'210 ± 10':'225 ± 10'} °C</td></tr><tr><td>فشار P1 = P5</td><td class="num">0.18 ± 0.02 N/mm²</td></tr><tr><td>گرده t1 (B1)</td><td class="num">${od<=180?'1 < B1 ≤ 2':od<=315?'2 < B1 ≤ 3':'3 < B1 ≤ 4'} mm</td></tr><tr><td>گرمایش t2 (فشار 0.03 ± 0.02)</td><td class="num">${(30+0.6*od).toFixed(0)} ± 10 s</td></tr><tr><td>جابه‌جایی t3 (حداکثر)</td><td class="num">${Math.min(8,3+0.01*od).toFixed(1)} s</td></tr><tr><td>افزایش فشار t4 (حداکثر)</td><td class="num">${Math.min(6,3+0.01*od).toFixed(1)} s</td></tr><tr><td>جوش t5 (حداقل)</td><td class="num">10 min</td></tr><tr><td>سرد شدن t6</td><td class="num">${(1.5*e).toFixed(1)} – 20 min</td></tr>`;
 const dr=DVS.find(x=>e<=x[0])||DVS[DVS.length-1];
 const dvs=e>70?'<tr><td colspan="2">ضخامت خارج از محدودهٔ جدول (۷۰ mm)</td></tr>':`<tr><td>ارتفاع گرده روی المنت</td><td class="num">≥ ${dr[1]} mm</td></tr><tr><td>گرمایش (فشار ≤ 0.02 N/mm²)</td><td class="num">${dr[2]} s (≈ 10 × e)</td></tr><tr><td>جابه‌جایی (حداکثر)</td><td class="num">${dr[3]} s</td></tr><tr><td>زمان رسیدن به فشار جوش</td><td class="num">${dr[4]} s</td></tr><tr><td>فشار جوش</td><td class="num">0.15 ± 0.01 N/mm²</td></tr><tr><td>سرد شدن (حداقل)</td><td class="num">${dr[5]} min</td></tr>`;
 return `<div class="card calc"><h3>جوش لب‌به‌لب <span class="en">(Butt fusion parameters)</span></h3><div class="row">OD ${od} mm · e ${e} mm · ID ${di.toFixed(1)} mm · سطح مقطع A = <b class="num">${A.toFixed(1)}</b> cm² &nbsp; سطح پیستون دستگاه Sc: <input type="number" id="wsc" value="${Sc}" min="1" step="1" oninput="RC.weld()"> <span class="en">cm²</span></div>
 <h4>UNI 8849</h4><table><tr><td>دمای المنت T</td><td class="num">${T} °C</td></tr><tr><td>گرده a = 0.5 + 0.1e</td><td class="num">${bead.toFixed(1)} mm</td></tr><tr><td>فشار P1 = P5</td><td class="num" id="wp1">${P1.toFixed(1)} bar</td></tr><tr><td>گرمایش t2 (فشار P2)</td><td class="num"><span id="wp2">${P2.toFixed(1)}</span> bar · ${t2.toFixed(0)} s</td></tr><tr><td>جابه‌جایی t3</td><td class="num">${t3.toFixed(1)} s</td></tr><tr><td>افزایش فشار t4</td><td class="num">${t4.toFixed(1)} s</td></tr><tr><td>جوش t5</td><td class="num">${t5}${thick?' s':' min'}</td></tr><tr><td>سرد شدن t6</td><td class="num">${t6.toFixed(1)} min</td></tr></table>
 <h4>ISO 11414</h4><table>${iso}</table><h4>DVS 2207-1</h4><table>${dvs}</table>
 <div class="src">مقادیر مرجع آموزشی‌اند؛ پارامترهای نهایی طبق WPS و دستورالعمل سازنده دستگاه تنظیم شوند.</div></div>`}
RC.weld=()=>{const f=FAM[state.f],r=f&&findRec(f.id,state.var,state.pn,state.dn);if(!r)return;state.sc=parseFloat($('#wsc').value)||20;const od=r.dn,e=r.dims.e,di=od-2*e,A=Math.PI/4*(od*od-di*di)/100;$('#wp1').textContent=(A*0.15/state.sc*10).toFixed(1)+' bar';$('#wp2').textContent=(A*0.02/state.sc*10).toFixed(1)};
function specsCard(f){return (f.specs||[]).length?`<div class="card"><h3>مشخصات کلی <span class="en">(General specifications)</span></h3><table>${f.specs.map(x=>`<tr><td class="en">${esc(x.en)}</td><td>${esc(x.fa)}</td></tr>`).join('')}</table></div>`:''}
function dutyCard(){const q=+(state.dq||0),h=+(state.dh||0),ex=state.dx==null||state.dx===''?30:+state.dx;let out='';
 if(q>0&&h>0){const best={};REC.filter(r=>FAM[r.family]&&isPump(FAM[r.family])).forEach(r=>{const hc=hAt(pPts(r),q);if(hc==null||hc<h*0.99||hc>h*(1+ex/100))return;const k=r.family+'|'+r.variant+'|'+r.pn;if(!best[k]||hc<best[k].hc)best[k]={r,hc,kw:r.dims.kw}});
  const res=Object.values(best).sort((a,b)=>(a.hc-h)-(b.hc-h)||a.kw-b.kw);
  out=res.length?`<div class="src">${res.length} پمپ/دور در محدودهٔ کاری شما پیدا شد (برای هر مدل و هر دور، کوچک‌ترین قطر پروانه‌ای که پاسخ می‌دهد):</div><div class="tw"><table><tr><th>مدل</th><th>دور (rpm)</th><th>قطر پروانه</th><th>H در Q (m)</th><th>مازاد H</th><th>kW</th><th></th></tr>${res.map(x=>`<tr><td class="en">${x.r.variant.startsWith('HDS')?'':x.r.family.replace('PUMP-','')+' '}${esc(x.r.variant)}</td><td class="num">${x.r.pn}</td><td class="num">Ø${x.r.dn}</td><td class="num">${x.hc.toFixed(1)}</td><td class="num">${(x.hc-h).toFixed(1)}</td><td class="num">${fmt(x.kw)}</td><td><button class="btn o" onclick="RC.go('family',{f:'${x.r.family}',var:'${x.r.variant}',pn:${x.r.pn},dn:${x.r.dn}})">باز کردن</button></td></tr>`).join('')}</table></div><div class="src">نقطهٔ کار باید داخل محدودهٔ منحنی ثبت‌شدهٔ همان پروانه باشد. بازده (BEP) در این جدول محاسبه نمی‌شود؛ منحنی کاتالوگ را بررسی کنید.</div>`:`<div class="na">پمپی با این نقطهٔ کار در کاتالوگ پیدا نشد. حداکثر مازاد ارتفاع را بیشتر کنید.</div>`}
 return `<div class="card"><h3>انتخاب پمپ بر اساس نقطهٔ کار <span class="en">(Duty-point pump selection)</span></h3><div class="row">دبی Q: <input type="number" id="dq" value="${q||''}" min="0" step="1" style="width:100px"> <span class="en">m³/h</span> &nbsp; ارتفاع H: <input type="number" id="dh" value="${h||''}" min="0" step="1" style="width:100px"> <span class="en">m</span> &nbsp; حداکثر مازاد H: <input type="number" id="dx" value="${ex}" min="0" step="5" style="width:70px"> % <button class="btn" onclick="RC.duty()">جست‌وجو</button></div>${out}</div>`}
RC.duty=()=>{state.dq=document.getElementById('dq').value;state.dh=document.getElementById('dh').value;state.dx=document.getElementById('dx').value;render()};


/* ---------------- diesel generators ---------------- */
const BRK=[16,20,25,32,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3200];
function sfcAt(r,pct){const D=r.dims,P=[[25,D.sfc25],[50,D.sfc50],[75,D.sfc75],[100,D.sfc100]].filter(x=>x[1]);if(!P.length)return null;
 if(pct<=P[0][0])return P[0][1];for(let i=0;i<P.length-1;i++)if(pct<=P[i+1][0])return P[i][1]+(P[i+1][1]-P[i][1])*(pct-P[i][0])/(P[i+1][0]-P[i][0]);return P[P.length-1][1]}
function genFuel(r,pct){const g=sfcAt(r,pct);return g==null?null:g*r.dims.kw*pct/100/1000/0.84}
function cmpSelCard(){const q=+(state.cq||0),b=+(state.cb||0),ty=state.ct||'all';let out='';
 if(q>0){const res=REC.filter(r=>FAM[r.family]&&FAM[r.family].category==='compressors'&&r.dims.flow>=q&&r.dims.bar>=b&&(ty==='all'||(ty==='scr'?r.family==='CMP-SCR':r.family!=='CMP-SCR'))).sort((a,b2)=>a.dims.flow-b2.dims.flow||a.dims.kw-b2.dims.kw).slice(0,10);
  out=res.length?`<div class="tw"><table><tr><th>مدل</th><th>سری</th><th>دبی (l/min)</th><th>فشار (bar)</th><th>توان (kW)</th><th>مخزن (L)</th><th>وزن (kg)</th><th></th></tr>${res.map(r=>`<tr><td class="en">${esc(r.dims.size)}</td><td>${esc(FAM[r.family].type_fa)}</td><td class="num">${fmt(r.dims.flow)}</td><td class="num">${fmt(r.dims.bar)}</td><td class="num">${fmt(r.dims.kw)}</td><td class="num">${r.dims.tank!=null?fmt(r.dims.tank):'—'}</td><td class="num">${r.weight_kg||'—'}</td><td><button class="btn o" onclick="RC.go('family',{f:'${r.family}',var:'${r.variant}',pn:${r.pn},dn:${r.dn}})">باز کردن</button></td></tr>`).join('')}</table></div><div class="src">کوچک‌ترین مدل‌هایی که دبی و فشار خواسته‌شده را می‌دهند. دبی پیستونی‌ها، دبی هوای مکشی پمپ است؛ برای هوای تحویلی واقعی حدود ۷۰ تا ۸۰٪ آن را در نظر بگیرید و حدود ۲۰٪ ذخیره بگذارید.</div>`:`<div class="card na">مدلی با این دبی و فشار موجود نیست.</div>`}
 return `<div class="card"><h3>انتخاب کمپرسور بر اساس دبی و فشار <span class="en">(Compressor selection)</span></h3><div class="row">دبی مورد نیاز: <input type="number" id="cq" value="${q||''}" min="0" step="50" style="width:100px"> <span class="en">l/min</span> &nbsp; حداقل فشار: <input type="number" id="cb" value="${b||''}" min="0" step="1" style="width:70px"> <span class="en">bar</span> &nbsp; نوع: <select id="ct"><option value="all"${ty==='all'?' selected':''}>همه</option><option value="pis"${ty==='pis'?' selected':''}>پیستونی</option><option value="scr"${ty==='scr'?' selected':''}>اسکرو</option></select> <button class="btn" onclick="RC.csel()">جست‌وجو</button></div>${out}</div>`}
RC.csel=()=>{state.cq=document.getElementById('cq').value;state.cb=document.getElementById('cb').value;state.ct=document.getElementById('ct').value;render()};

/* ---------- bearings / grease / oil selection cards ---------- */
const BRGT={'BRG-DGB':'بلبرینگ شیار عمیق','BRG-ACB':'تماس زاویه‌ای','BRG-SAB':'خودتنظیم','BRG-CRB':'رولبرینگ استوانه‌ای','BRG-TRB':'رولبرینگ مخروطی','BRG-SRB':'رولبرینگ کروی','BRG-TB':'بلبرینگ محوری'};
function brgSelCard(){const dsg=(state.bs||'').trim().toUpperCase(),d=+(state.bd||0),D=+(state.bD||0),ty=state.bt||'all';let out='';
 if(dsg||d||D){const res=REC.filter(r=>FAM[r.family]&&FAM[r.family].category==='bearings'&&(ty==='all'||r.family===ty)&&(!d||r.dims.d===d)&&(!D||r.dims.D===D)&&(!dsg||String(r.dims.size||'').toUpperCase().replace(/\s/g,'').includes(dsg.replace(/\s/g,'')))).sort((a,b)=>a.dims.d-b.dims.d||a.dims.D-b.dims.D).slice(0,15);
  out=res.length?`<div class="tw"><table><tr><th>شماره</th><th>نوع</th><th>d (mm)</th><th>D (mm)</th><th>B/T (mm)</th><th>Cr (kN)</th><th>C0r (kN)</th><th>دور مجاز گریس (rpm)</th><th>وزن (kg)</th><th></th></tr>${res.map(r=>`<tr><td class="en">${esc(r.dims.size)}</td><td>${esc(BRGT[r.family]||r.family)}</td><td class="num">${fmt(r.dims.d)}</td><td class="num">${fmt(r.dims.D)}</td><td class="num">${fmt(r.dims.B!=null?r.dims.B:r.dims.T)}</td><td class="num">${fmt(r.dims.Cr)}</td><td class="num">${fmt(r.dims.C0r)}</td><td class="num">${fmt(r.dims.n_g)}</td><td class="num">${r.weight_kg||'—'}</td><td><button class="btn o" onclick="RC.go('family',{f:'${r.family}',var:'${r.variant}',pn:${r.pn},dn:${r.dn}})">باز کردن</button></td></tr>`).join('')}</table></div><div class="src">حداکثر ۱۵ نتیجه نمایش داده می‌شود؛ جستجو را دقیق‌تر کنید.</div>`:`<div class="card na">بلبرینگی با این مشخصات در داده‌ها نیست.</div>`}
 return `<div class="card"><h3>جستجوی بلبرینگ بر اساس شماره یا ابعاد <span class="en">(Bearing finder)</span></h3><div class="row">شماره: <input id="bs" value="${esc(state.bs||'')}" placeholder="6205 ، NU 312 ، 32208" style="width:130px"> &nbsp; قطر داخلی d: <input type="number" id="bd" value="${d||''}" min="0" style="width:80px"> <span class="en">mm</span> &nbsp; قطر خارجی D: <input type="number" id="bD" value="${D||''}" min="0" style="width:80px"> <span class="en">mm</span> &nbsp; نوع: <select id="bt"><option value="all">همه</option>${Object.keys(BRGT).map(k=>`<option value="${k}"${ty===k?' selected':''}>${BRGT[k]}</option>`).join('')}</select> <button class="btn" onclick="RC.bsel()">جستجو</button></div>${out}<div class="src">برای انتخاب نهایی ظرفیت بار دینامیکی Cr، عمر مورد نیاز (L10) و سرعت کار را کنترل کنید؛ اعداد ظرفیت بار مقادیر شاخص یک ردهٔ ساخت‌اند و بین سازندگان تا حدود ۱۰٪ فرق دارند.</div></div>`}
RC.bsel=()=>{state.bs=$('#bs').value;state.bd=$('#bd').value;state.bD=$('#bD').value;state.bt=$('#bt').value;render()};
function grsSelCard(){const rs=REC.filter(r=>r.family==='GRS-GUIDE');if(!rs.length)return '';const i=+(state.gi||0),r=rs[i]||null;let out='';
 if(r){const fm=FAM[r.dims.ref];out=`<div class="dg"><div><small>خانوادهٔ گریس پیشنهادی</small><b>${esc(fm?fm.type_fa:r.dims.ref)}</b></div><div><small>درجهٔ قوام NLGI</small><b class="en">${esc(r.dims.nlgi)}</b></div><div><small>دمای کاری (°C)</small><b class="en">${fmt(r.dims.t_min)} تا ${fmt(r.dims.t_max)}</b></div><div><small>رده سرعت / بار</small><b class="en">${esc(r.dims.speed)} / ${esc(r.dims.load_cls)}</b></div></div>${fm?`<div class="row" style="margin-top:8px"><button class="btn o" onclick="RC.go('family',{f:'${fm.id}'})">مشخصات ${esc(fm.type_fa)}</button></div>`:''}`}
 return `<div class="card"><h3>انتخاب گریس بر اساس محل کاربرد <span class="en">(Grease selection)</span></h3><div class="row">کاربرد: <select id="gi" onchange="RC.gisel()"><option value="">— انتخاب کنید —</option>${rs.map((x,k)=>`<option value="${k}"${r&&k===i?' selected':''}>${esc(x.dims.size)}</option>`).join('')}</select></div>${out}<div class="src">هرگز گریس‌هایی با غلیظ‌کنندهٔ متفاوت را بدون بررسی سازگاری مخلوط نکنید (جدول سازگاری در مرجع گریس).</div></div>`}
RC.gisel=()=>{const v=$('#gi').value;state.gi=v===''?-1:+v;render()};
function oilSelCard(){const rs=REC.filter(r=>r.family==='OIL-GUIDE');if(!rs.length)return '';const i=+(state.oi??-1);let out='';
 if(i>=0&&rs[i]){const r=rs[i];out=`<div class="dg"><div><small>شرایط کار</small><b>${esc(r.dims.cond)}</b></div><div><small>دورهٔ تعویض</small><b class="en">${r.dims.months_min!=null?fmt(r.dims.months_min)+(r.dims.months_max&&r.dims.months_max!==r.dims.months_min?' تا '+fmt(r.dims.months_max):'')+' ماه':''}${r.dims.change_h!=null?' '+esc(r.dims.change_h)+' h':''}</b></div>${r.dims.note?`<div><small>توضیح</small><b>${esc(r.dims.note)}</b></div>`:''}</div>`}
 return `<div class="card"><h3>دورهٔ تعویض روغن بر اساس شرایط کار <span class="en">(Oil change interval)</span></h3><div class="row">شرایط: <select id="oi" onchange="RC.oisel()"><option value="">— انتخاب کنید —</option>${rs.map((x,k)=>`<option value="${k}"${k===i?' selected':''}>${esc(x.dims.size)} — ${esc(x.dims.cond)}</option>`).join('')}</select></div>${out}</div>`}
RC.oisel=()=>{const v=$('#oi').value;state.oi=v===''?-1:+v;render()};
function genSelCard(){const k=+(state.gk||0),hz=state.gh||'1500',rt=state.gr||'1',pf=0.8;let out='';
 if(k>0){const res=REC.filter(r=>FAM[r.family]&&isGen(FAM[r.family])&&r.pn===+hz&&r.dn===+rt&&r.dims.kva>=k*0.98).sort((a,b)=>a.dims.kva-b.dims.kva).slice(0,8);
  out=res.length?`<div class="tw"><table><tr><th>مدل موتور</th><th>kVA*</th><th>kWe*</th><th>kWm</th><th>سیلندر</th><th>حجم (L)</th><th>مصرف ۷۵٪ (L/h)</th><th>مصرف ۱۰۰٪ (L/h)</th><th>وزن (kg)</th><th></th></tr>${res.map(r=>`<tr><td class="en">${esc(r.variant)}</td><td class="num">${fmt(r.dims.kva)}</td><td class="num">${fmt(r.dims.kwe)}</td><td class="num">${fmt(r.dims.kw)}</td><td class="num">${r.dims.cyl||'—'}</td><td class="num">${r.dims.disp||'—'}</td><td class="num">${r.dims.f75!=null?fmt(r.dims.f75):'—'}</td><td class="num">${r.dims.f100!=null?fmt(r.dims.f100):'—'}</td><td class="num">${r.weight_kg||'—'}</td><td><button class="btn o" onclick="RC.go('family',{f:'${r.family}',var:'${r.variant}',pn:${r.pn},dn:${r.dn}})">باز کردن</button></td></tr>`).join('')}</table></div><div class="src">کوچک‌ترین موتورهایی که kVA خواسته‌شده را در همین دور و رتبه می‌دهند. مقادیر دارای * تقریبی‌اند (راندمان ژنراتور ۹۳٪ و cosφ=0٫۸، مگر در مدل‌هایی که کاتالوگ خودش داده است). ظرفیت نهایی باید با ژنراتور واقعی تأیید شود.</div>`:`<div class="card na">موتوری با این ظرفیت در این دور و رتبه موجود نیست.</div>`}
 return `<div class="card"><h3>انتخاب موتور دیزل ژنراتور بر اساس kVA <span class="en">(Genset sizing)</span></h3><div class="row">توان مورد نیاز: <input type="number" id="gk" value="${k||''}" min="0" step="10" style="width:100px"> <span class="en">kVA</span> &nbsp; فرکانس: <select id="gh"><option value="1500"${hz==='1500'?' selected':''}>۵۰ Hz — 1500 rpm</option><option value="1800"${hz==='1800'?' selected':''}>۶۰ Hz — 1800 rpm</option></select> &nbsp; رتبه: <select id="gr"><option value="1"${rt==='1'?' selected':''}>Prime</option><option value="2"${rt==='2'?' selected':''}>Standby</option><option value="3"${rt==='3'?' selected':''}>Continuous</option></select> <button class="btn" onclick="RC.gsel()">جست‌وجو</button></div>${out}</div>`}
RC.gsel=()=>{state.gk=document.getElementById('gk').value;state.gh=document.getElementById('gh').value;state.gr=document.getElementById('gr').value;render()};
function genCard(f,r){const D=r.dims,pct=+(state.gp||75),hrs=+(state.gt||24),vol=+(state.gv||400),fl=genFuel(r,pct);
 const I=D.kva?D.kva*1000/(Math.sqrt(3)*vol):null,br=I?BRK.find(x=>x>=I*1.25):null;
 let h=`<div class="card calc"><h3>مصرف سوخت، مخزن و جریان <span class="en">(Fuel, tank & current)</span></h3><div class="row">درصد بار: <select id="gp">${[25,50,75,100].map(x=>`<option${x===pct?' selected':''}>${x}</option>`).join('')}</select> % &nbsp; مدت کار: <input type="number" id="gt" value="${hrs}" min="1" step="1" style="width:80px"> ساعت &nbsp; ولتاژ خط: <input type="number" id="gv" value="${vol}" min="100" step="10" style="width:80px"> V <button class="btn" onclick="RC.gcalc()">محاسبه</button></div><div class="dg">`;
 if(fl!=null){const need=fl*hrs;h+=`<div><small>مصرف سوخت</small><b class="num">${fmt(+fl.toFixed(1))} L/h</b></div><div><small>مصرف در ${hrs} ساعت</small><b class="num">${fmt(Math.round(need))} L</b></div><div><small>حجم مخزن پیشنهادی (+۱۰٪ ذخیره)</small><b class="num">${fmt(Math.round(need*1.1/10)*10)} L</b></div>`}
 else h+=`<div class="na">مصرف ویژهٔ سوخت این مدل در کاتالوگ موجود نیست.</div>`;
 if(I)h+=`<div><small>جریان نامی سه‌فاز (cosφ=0٫۸)</small><b class="num">${fmt(Math.round(I))} A</b></div><div><small>کلید اصلی پیشنهادی (۱٫۲۵×In، استاندارد بعدی)</small><b class="num">${br||'—'} A</b></div>`;
 return h+`</div><div class="src">محاسبه: L/h = مصرف ویژه (درون‌یابی از ۲۵/۵۰/۷۵/۱۰۰٪) × kW × درصد بار ÷ ۸۴۰ (چگالی ۰٫۸۴ kg/L). جریان از kVA تقریبی و ولتاژ خط محاسبه شده؛ انتخاب نهایی کابل و کلید با طراح تأسیسات است.</div></div>`}
RC.gcalc=()=>{state.gp=document.getElementById('gp').value;state.gt=document.getElementById('gt').value;state.gv=document.getElementById('gv').value;render()};

/* ---------------- family / result ---------------- */
function sel(id,label,opts,cur,fn){return `<div class="sel"><small>${label}</small><select id="${id}" onchange="${fn}">${opts.map(o=>`<option value="${esc(o.v)}" ${String(o.v)===String(cur)?'selected':''}>${esc(o.t)}</option>`).join('')}</select></div>`}
function ensureSel(s,fid){const f=FAM[fid],rs=famRecords(fid);
 const vars=Object.keys(f.variants||{});if(!s.var||!vars.includes(s.var))s.var=vars[0];
 let pns=uniq(rs.filter(r=>r.variant===s.var).map(r=>r.pn));if(!pns.includes(+s.pn))s.pn=pns.includes(10)?10:pns[0];
 let dns=uniq(rs.filter(r=>r.variant===s.var&&r.pn==s.pn).map(r=>r.dn));if(!dns.includes(+s.dn))s.dn=dns.includes(300)?300:dns[0];
 s.pn=+s.pn;s.dn=+s.dn;return {vars,pns,dns}}
function findRec(fid,v,pn,dn){return REC.find(r=>r.family===fid&&r.variant===v&&r.pn===pn&&r.dn===dn)}
function recOf(f,pn,dn){return REC.find(r=>r.family===f.id&&r.pn===pn&&r.dn===dn)||REC.find(r=>r.family===f.id&&r.dn===dn)}
function zetaOf(f,pn,dn){const r=recOf(f,pn,dn);if(r&&r.dims&&typeof r.dims.zeta==='number')return r.dims.zeta;const p=f.perf;if(p&&p.zeta_dn&&p.zeta_dn[dn]!=null)return p.zeta_dn[dn];if(p&&p.zeta_angle&&!f.zeta){const t=p.zeta_angle[dn];return t&&t[90]!=null?t[90]:null}const z=f.zeta;if(!z)return null;const arr=z['PN'+pn];if(!arr)return null;const i=z.dn.indexOf(dn);return i<0?null:arr[i]}
function kvOf(f,pn,dn){const r=recOf(f,pn,dn);if(r&&r.dims&&typeof r.dims.kv==='number')return r.dims.kv;const b=f.perf&&f.perf.by_dn&&f.perf.by_dn[dn];return b&&b.kv!=null?b.kv:null}
function pnTxt(f,p){if(isGen(f))return p+' rpm';return p===0?(f.pn_all_label||'همهٔ PN'):(f.pn_prefix!=null?f.pn_prefix:'PN ')+p+(f.pn_suffix||'')}
function A(dn){return Math.PI/4*(dn/1000)**2}
function family(){const f=FAM[state.f];if(!f){return home()}
 const s=state;const cvs=s.conn?connVars(f,s.conn):null;if(cvs&&cvs.length&&!cvs.includes(s.var))s.var=cvs[0];let {vars,pns,dns}=ensureSel(s,f.id);const allVars=vars;if(cvs&&cvs.length)vars=vars.filter(v=>cvs.includes(v));const r=findRec(f.id,s.var,s.pn,s.dn);const c=grpName(f);
 let h=`<div class="bc"><a onclick="RC.go('home')">خانه</a> › <a onclick="RC.go('cat',{c:'${c.id}'})">${c.fa}</a> › ${esc(f.type_fa)} › <b>${esc(f.id)}</b></div>`;
 h+=`<div class="card"><h3>${esc(f.type_fa)} <span class="en">(${esc(f.type_en)})</span> — <span class="en">${esc(f.name_en)}</span></h3><div class="src">محدوده: <span class="en">${esc(f.dn_range)} / ${esc(f.pn_range)}</span></div></div>`;
 {const cc=CONNS.concat([CONN_OTHER]).filter(c=>connVars(f,c.id).length);if(cc.length>1)h+=`<div class="card"><b>نوع اتصال (Joint):</b> <button class="btn ${s.conn?'o':'y'}" onclick="RC.setConn('')">همه</button> `+cc.map(c=>`<button class="btn ${s.conn===c.id?'y':'o'}" onclick="RC.setConn('${c.id}')">${c.id==='oth'?'سایر':c.fa}</button>`).join(' ')+`</div>`}
  h+=`<div class="pick">`+sel('sv',isPump(f)?'مدل پمپ (Model)':isPipe(f)?'رده SDR':f.category==='compressors'?(f.id==='CMP-SCR'?'مدل (Model)':'ظرفیت مخزن (Tank)'):f.category==='bearings'?'سری (Series)':f.category==='grease'?'زیرنوع (Sub-type)':f.category==='oil'?'زیرنوع (Sub-type)':isFit(f)?'نوع قطعه (Fitting)':isGen(f)?'مدل موتور (Model)':'نوع عملگر (Actuator)',vars.map(v=>({v,t:vN(f,v)})),s.var,'RC.pick()')+((pns.length>1||pns[0]!==0||!['bearings','grease','oil'].includes(f.category))?sel('spn',isPump(f)||isGen(f)?'دور موتور (rpm)':isPipe(f)?'فشار نامی PE100 (bar)':f.category==='compressors'?'فشار کار (bar)':'فشار نامی (PN)',pns.map(p=>({v:p,t:isPump(f)||isGen(f)?p+' rpm':pnTxt(f,p)})),s.pn,'RC.pick()'):'')+sel('sdn',isPump(f)?'قطر پروانه (mm)':isPipe(f)?'قطر خارجی OD (mm)':f.category==='compressors'?'مدل (Model)':f.category==='bearings'?'شمارهٔ بلبرینگ (Designation)':f.category==='grease'?'درجه / ردیف (Grade)':f.category==='oil'?'رده / ردیف (Grade)':isFit(f)?'اندازه (Size)':isGen(f)?'رتبهٔ توان (Rating)':'سایز (DN)',dns.map(d=>({v:d,t:isFit(f)||isGen(f)?((REC.find(x=>x.family===f.id&&x.variant===s.var&&x.dn===d)||{dims:{}}).dims.size||d):isPump(f)?'Ø'+d:isPipe(f)?'OD '+d:'DN '+d})),s.dn,'RC.pick()')+`</div>`;
 if(!r){h+=`<div class="card na">این ترکیب در کاتالوگ موجود نیست.</div>`}else{
  const vr=f.variants[s.var],D=f.dimdefs;
  h+=`<div class="card two"><div>${vr.img?(isFit(f)?`<h3>تصویر راهنمای قطعه <span class="en">(${esc(r.dims.size)})</span></h3><img class="drawing fitimg" src="${vr.img}" alt="fitting photo"><div class="src">${esc(vr.fa)} — <span class="en">${esc(vr.en)}</span></div>`:`<h3>نقشهٔ ابعادی (از کاتالوگ)</h3><img class="drawing" src="${vr.img}" alt="dimensional drawing">`):''}</div><div><h3>استانداردها (Standards)</h3><div class="en" style="line-height:1.9;font-size:14.5px;text-align:left">${f.standards.map(esc).join('<br>')}</div></div></div>`;
  h+=`<div class="card"><h3>مشخصات ابعادی <span class="en">${isPump(f)?'Ø'+r.dn+' / '+r.pn+' rpm':isPipe(f)?'OD '+r.dn+' / '+esc(s.var):isGen(f)?esc(r.dims.size)+' / '+r.pn+' rpm':isFit(f)?esc(r.dims.size)+(r.pn?' / '+(f.pn_prefix||'PN ')+r.pn:''):'DN '+r.dn+' / PN '+r.pn} — ${esc(vN(f,s.var))}</span></h3><div class="dg">`+
   vr.cols.map(k=>`<div><small class="en">${esc(D[k].sym)}${D[k].unit?' ('+D[k].unit+')':''}</small><b>${fmt(r.dims[k])}</b><small>${D[k].fa}</small></div>`).join('')+
   (r.weight_kg!=null?`<div class="big"><small>وزن تقریبی (Approx. weight)</small><b>${fmt(r.weight_kg)} kg</b></div>`:'')+`</div></div>`;
  const z=zetaOf(f,r.pn,r.dn);
  if(isPump(f)){h+=pumpPerfCard(f,r)+specsCard(f)}
  if(isPipe(f))h+=pipeCard(f,r)+weldCard(f,r);
  if(isGen(f))h+=genCard(f,r);
  if(!isPump(f)&&!isPipe(f)&&!isFit(f)&&!isGen(f))h+=`<div class="card calc"><h3>ماشین‌حساب افت فشار و سرعت <span class="en">(ΔP, V)</span></h3><div class="row">دبی Q: <input type="number" id="cq" value="${state.q||300}" min="0" step="10" oninput="RC.calc()"> <span class="en">m³/h</span>
   <span>ζ (باز کامل): <b class="num">${z==null?'—':z}</b> ${z==null?(kvOf(f,r.pn,r.dn)!=null?'':'<span class="na">(در کاتالوگ برای این PN/DN موجود نیست)</span>'):''}</span>${kvOf(f,r.pn,r.dn)!=null?`<span>Kv (کاتالوگ): <b class="num">${kvOf(f,r.pn,r.dn)}</b> m³/h</span>`:''}</div><div id="cres" class="row" style="margin-top:8px"></div><div style="margin-top:8px"><img id="pdchart" class="chartimg" alt="pressure drop chart" style="display:none"></div>
   <div class="src">فرمول‌ها: ΔH = ζ·V²/2g ، Q = Kv·√ΔP. فرض: قطر داخلی ≈ DN و آب ۲۰°C. Kv محاسبه‌شده از ζ است و عدد کاتالوگی نیست (کاتالوگ Kv را فقط به‌صورت نمودار داده).</div></div>`;
  if(f.perf&&f.perf.kv_angle)h+=angleCard(f,r.dn);
  if(f.perf&&f.perf.by_dn&&f.perf.by_dn[r.dn]){const b=f.perf.by_dn[r.dn],dfs=f.perf.by_dn_defs||{};h+=`<div class="card"><h3>مشخصات عملکردی <span class="en">(Performance)</span></h3><div class="dg">`+Object.keys(b).map(k=>`<div><small class="en">${esc((dfs[k]&&dfs[k].sym)||k)}${dfs[k]&&dfs[k].unit?' ('+esc(dfs[k].unit)+')':''}</small><b>${fmt(b[k])}</b><small>${esc((dfs[k]&&dfs[k].fa)||'')}</small></div>`).join('')+`</div></div>`}
  if(vr.charts&&vr.charts.length)h+=`<div class="card"><h3>منحنی‌های کاتالوگ <span class="en">(Catalog curves)</span></h3>${vr.charts.map(ch=>`<img class="chartimg" src="${ch.img}" alt=""><div class="src"><span class="en">${esc(ch.en)}</span> — ${esc(ch.fa)}</div>`).join('')}</div>`;
  if((f.charts||[]).length)h+=`<div class="card"><h3>نمودارهای کاتالوگ <span class="en">(Catalog charts)</span></h3><div class="charts">${f.charts.map(ch=>`<div><img class="chartimg" src="${ch.img}" alt=""><div class="src"><span class="en">${esc(ch.en)}</span> — ${esc(ch.fa)}</div></div>`).join('')}</div></div>`;
  h+=compatHTML(r)+fitHTML(r);
  h+=`<div class="row noprint"><button class="btn" onclick="RC.add()">+ افزودن به سبد پروژه</button><button class="btn y" onclick="RC.go('compare',{a:{f:'${f.id}',v:'${s.var}',pn:${s.pn},dn:${s.dn}}})">مقایسه با مدل دیگر</button>
   <button class="btn o" onclick="RC.exp('pdf','one')">PDF</button><button class="btn o" onclick="RC.exp('xlsx','one')">Excel</button><button class="btn o" onclick="RC.exp('docx','one')">Word</button></div>`}
 app.innerHTML=h;RC.calc()}
RC.setConn=c=>{state.conn=c;if(c){const cv=connVars(FAM[state.f],c);if(cv.length&&!cv.includes(state.var))state.var=cv[0]}render()};
 RC.pick=()=>{state.var=$('#sv').value;state.pn=$('#spn')?+$('#spn').value:state.pn;state.dn=+$('#sdn').value;render()};
RC.pipeq=()=>{const f=FAM[state.f],el=$('#pres');if(!el||!f)return;const r=findRec(f.id,state.var,state.pn,state.dn);if(!r)return;const Q=parseFloat($('#pq').value)||0,C=parseFloat($('#pc').value)||140;state.pq=Q;const d=r.dims.idm/1000,q=Q/3600,A=Math.PI*d*d/4,V=q/A,hf=10.67*100*Math.pow(q,1.852)/(Math.pow(C,1.852)*Math.pow(d,4.87));el.innerHTML=`سرعت V: <b class="num">${V.toFixed(2)}</b> m/s &nbsp; افت هر ۱۰۰ متر: <b class="num">${hf.toFixed(2)}</b> m <span class="en">(ID ${r.dims.idm} mm)</span>`};
RC.calc=()=>{if(isPipe(FAM[state.f]))return RC.pipeq();const f=FAM[state.f],el=$('#cres');if(!el)return;const Q=parseFloat($('#cq').value);state.q=Q;const ci=$('#pdchart'),zz=zetaOf(f,state.pn,state.dn);if(ci){if(zz!=null){ci.src=pdChart(state.dn,zz,Q>0?Q:0,state.pn);ci.style.display=''}else ci.style.display='none'}if(!(Q>=0)){el.innerHTML='';return}
 const v=Q/3600/A(state.dn),z=zetaOf(f,state.pn,state.dn);let h=`<span>سرعت V = <b class="num">${v.toFixed(2)}</b> m/s</span>`;
 if(z!=null){const dH=z*v*v/19.62,dP=dH*9.81*1000/1e5,Kv=3600*A(state.dn)*Math.sqrt(200/z);
  h+=`<span>ΔH = <b class="num">${dH.toFixed(3)}</b> m</span><span>ΔP = <b class="num">${dP.toFixed(4)}</b> bar</span>`+(kvOf(f,state.pn,state.dn)==null?`<span>Kv(محاسبه‌شده) ≈ <b class="num">${Math.round(Kv)}</b> m³/h</span>`:'')}
 else{const kv=kvOf(f,state.pn,state.dn);if(kv)h+=`<span>ΔP = (Q/Kv)² = <b class="num">${((Q/kv)**2).toFixed(4)}</b> bar</span>`}
 el.innerHTML=h};
RC.add=()=>{const k=basket.find(b=>b.f===state.f&&b.v===state.var&&b.pn===state.pn&&b.dn===state.dn);if(k)k.qty++;else basket.push({f:state.f,v:state.var,pn:state.pn,dn:state.dn,qty:1});saveB();toast('به سبد افزوده شد')};
function toast(t){const d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#7E100D;color:#FEF650;padding:10px 20px;border-radius:20px;font-weight:800;z-index:9';document.body.appendChild(d);setTimeout(()=>d.remove(),1600)}

function angleData(f,dn){const z=(f.perf.zeta_angle||{})[dn]||{},k=(f.perf.kv_angle||{})[dn]||{};const ang=[...new Set([...Object.keys(z),...Object.keys(k)].map(Number))].sort((a,b)=>a-b);return ang.map(t=>({a:t,z:z[t],kv:k[t]}))}
function angleChart(dn,rows){const W=900,H=440,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);const L=84,R=26,T=44,B=58,pw=W-L-R,ph=H-T-B;
 const pts=rows.filter(r=>r.kv!=null);if(!pts.length)return null;const ymax=Math.pow(10,Math.ceil(Math.log10(Math.max(...pts.map(p=>p.kv))))),X=a=>L+a/90*pw,Y=v=>T+ph-Math.max(0,v)/ymax*ph;g.font='14px Arial';g.textBaseline='middle';
 g.strokeStyle='#ead6d4';g.fillStyle='#7a5d5b';for(let i=0;i<=5;i++){const v=ymax*i/5,y=Y(v);g.beginPath();g.moveTo(L,y);g.lineTo(L+pw,y);g.stroke();g.textAlign='right';g.fillText(Math.round(v)+'',L-8,y)}
 for(let a=0;a<=90;a+=10){const x=X(a);g.beginPath();g.moveTo(x,T);g.lineTo(x,T+ph);g.stroke();g.textAlign='center';g.fillText(a+'°',x,T+ph+16)}
 g.strokeStyle='#7E100D';g.lineWidth=3;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(X(p.a),Y(p.kv)):g.moveTo(X(p.a),Y(p.kv)));g.stroke();g.fillStyle='#FEF650';pts.forEach(p=>{g.beginPath();g.arc(X(p.a),Y(p.kv),6,0,7);g.fill();g.stroke()});
 g.fillStyle='#7E100D';g.font='bold 17px Arial';g.textAlign='left';g.fillText('Kv vs. opening angle - DN '+dn,L,20);g.fillStyle='#2b1514';g.font='14px Arial';g.textAlign='center';g.fillText('Opening angle (deg)',L+pw/2,H-12);g.save();g.translate(18,T+ph/2);g.rotate(-Math.PI/2);g.fillText('Kv (m3/h)',0,0);g.restore();g.strokeStyle='#2b1514';g.lineWidth=1.5;g.strokeRect(L,T,pw,ph);return c.toDataURL('image/png')}
function angleCard(f,dn){const rows=angleData(f,dn);if(!rows.length)return `<div class="card"><h3>ζ و Kv بر حسب زاویه</h3><div class="na">برای DN ${dn} در کاتالوگ موجود نیست.</div></div>`;
 const img=angleChart(dn,rows);return `<div class="card"><h3>ضریب افت ζ و Kv بر حسب زاویهٔ باز شدن <span class="en">(DN ${dn})</span></h3><table><tr><th>زاویه</th>${rows.map(r=>`<th class="en">${r.a}°</th>`).join('')}</tr><tr><td>ζ</td>${rows.map(r=>`<td class="v">${r.z==null?'—':r.z}</td>`).join('')}</tr><tr><td>Kv (m³/h)</td>${rows.map(r=>`<td class="v">${r.kv==null?'—':r.kv}</td>`).join('')}</tr></table>${img?`<img class="chartimg" style="margin-top:8px" src="${img}" alt="">`:''}</div>`}
/* -------- compatibility engine: matches by connection signature -------- */
function compat(r){if(!r.conn)return[];const c=r.conn;
 const myCat=FAM[r.family].category;return REC.filter(o=>o!==r&&o.family!==r.family&&FAM[o.family].category!==myCat&&o.conn&&o.conn.dn===c.dn&&o.conn.pn===c.pn).map(o=>{
  const both=['OK','n','d2'].every(k=>o.conn[k]!=null&&c[k]!=null);const exact=both&&['OK','n','d2'].every(k=>o.conn[k]===c[k]);return {o,exact,both}})}
function compatHTML(r){const c=r.conn;if(!c)return "";const m=compat(r);
 let h=`<div class="card"><h3>سازگاری با تجهیزات هم‌اتصال (خودکار)</h3><div class="fit"><b>امضای اتصال:</b> <span class="en">${esc(c.std)} · DN ${c.dn} · PN ${c.pn}${c.OK!=null?` · ØK ${c.OK}${c.n!=null?` · n=${c.n}`:""}${c.d2!=null?` · Ød2 ${c.d2}`:""}`:''}</span>`;
 if(!m.length)h+=`<br><span class="na">هنوز پمپ یا شیر دیگری با این مشخصات بارگذاری نشده است.</span></div>`;
 else{const by={};m.forEach(x=>{const k=x.o.family+'|'+x.o.variant;(by[k]=by[k]||[]).push(x)});const cats={};Object.keys(by).forEach(k=>{const f=FAM[by[k][0].o.family];(cats[f.category]=cats[f.category]||[]).push(by[k])});
  h+=`</div>`+Object.keys(cats).map(k=>`<h3 style="margin-top:10px">${catLabel(catName(k))}</h3><table><tr><th>مدل</th><th>نوع</th><th>تطابق</th><th>تعداد ترکیب</th></tr>`+cats[k].map(g=>{const x=g.find(y=>y.exact)||g[0],f=FAM[x.o.family];return `<tr><td class="en"><a style="cursor:pointer;color:#7E100D" onclick="RC.go('family',{f:'${f.id}',var:'${x.o.variant}',pn:${x.o.pn},dn:${x.o.dn}})">${esc(f.id)}${isPump(f)?' · '+esc(x.o.variant):''}</a></td><td>${esc(f.type_fa)} (${esc(f.type_en)})</td><td>${x.exact?'کامل (ØK/n/Ød2)':x.both?'فقط DN/PN (پیچ‌بندی متفاوت)':'DN/PN'}</td><td class="v">${g.length}</td></tr>`}).join('')+`</table>`).join('')}
 return h+`</div>`}

/* -------- fasteners (bolts / nuts / washers) -------- */
const isFast=f=>f&&f.category==='fasteners';
const AS={3:5.03,4:8.78,5:14.2,6:20.1,8:36.6,10:58,12:84.3,14:115,16:157,18:192,20:245,22:303,24:353,27:459,30:561,33:694,36:817,39:976,42:1120,48:1470};
const GR=[['4.6',400,240,225,0],['5.6',500,300,280,0],['8.8',800,640,580,0],['10.9',1040,940,830,0],['12.9',1220,1100,970,0],['A2-70',700,450,450,1],['A4-80',800,600,600,1]];
const HOLES={14:12,18:16,22:20,26:24,30:27,33:30,36:33,39:36,42:39,45:42,48:45,52:48};
const EN1092={32:[4,16,4,16],40:[4,16,4,16],50:[4,16,4,16],65:[4,16,4,16],80:[8,16,8,16],100:[8,16,8,16],125:[8,16,8,16],150:[8,20,8,20],200:[8,20,12,20],250:[12,20,12,24],300:[12,20,12,24]};
function holeM(h){let b=null,bd=99;Object.keys(HOLES).forEach(k=>{const d=Math.abs(k-h);if(d<bd){bd=d;b=HOLES[k]}});return bd<=3?b:null}
function flangeBolts(c){if(c.n&&c.d2!=null){const m=holeM(c.d2);return m?{n:c.n,M:m,src:'کاتالوگ'}:null}const t=EN1092[c.dn];if(!t||(c.pn!==10&&c.pn!==16))return null;return c.pn===10?{n:t[0],M:t[1],src:'EN 1092-2'}:{n:t[2],M:t[3],src:'EN 1092-2'}}
function fastRows(d,K,u){const A=AS[d];return GR.map(g=>{const Fp=g[3]*A/1000,Fv=Fp*u/100,T=K*Fv*d;return `<tr><td class="en">${g[0]}</td><td class="v">${g[1]}</td><td class="v">${g[2]}</td><td class="v">${Fp.toFixed(1)}</td><td class="v">${Fv.toFixed(1)}</td><td class="v"><b>${T.toFixed(T<10?2:1)}</b></td></tr>`}).join('')}
function fastCard(f,r){const d=r.dims.d,A=AS[d];if(!A)return '';
 return `<div class="card"><h3>گرید، بار آزمون و گشتاور بستن <span class="en">(M${d} · As ${A} mm²)</span></h3>
 <div class="fit">ضریب اصطکاک K: <input id="fastK" type="number" step="0.01" min="0.08" max="0.4" value="0.20" style="width:70px" oninput="RC.fast(${d})"> &nbsp; درصد بار آزمون برای پیش‌تنیدگی: <input id="fastU" type="number" step="5" min="30" max="90" value="75" style="width:60px" oninput="RC.fast(${d})"> ٪</div>
 <table><tr><th>گرید</th><th>Rm min (MPa)</th><th>Rp0.2 min (MPa)</th><th>بار آزمون (kN)</th><th>پیش‌تنیدگی Fv (kN)</th><th>گشتاور T (N·m)</th></tr><tbody id="fastTbl">${fastRows(d,.2,75)}</tbody></table>
 <div class="src">T = K · Fv · d. برای گریدهای فولادی بار آزمون بر اساس تنش آزمون ISO 898-1؛ برای استنلس (A2-70/A4-80) بر اساس Rp0.2. K=0.20 برای رزوهٔ خشک و بدون روانکار، K≈0.12–0.15 برای روغن‌کاری‌شده. در استنلس از روانکار ضدگرفتگی استفاده کنید و گشتاور را از سازنده بگیرید.</div></div>`}
RC.fast=d=>{const K=+document.getElementById('fastK').value||.2,u=+document.getElementById('fastU').value||75;document.getElementById('fastTbl').innerHTML=fastRows(d,K,u)};
function fastRec(fam,variant,d,Lpref){let c=REC.filter(o=>o.family===fam&&(!variant||o.variant===variant)&&o.dims.d===d);if(!c.length)return null;if(Lpref){c.sort((a,b)=>Math.abs((a.dims.L||0)-Lpref)-Math.abs((b.dims.L||0)-Lpref))}return c[0]}
function mateRows(list){return `<table><tr><th></th><th>قطعه</th><th>اندازه</th><th>وزن (g)</th></tr>`+list.filter(Boolean).map(o=>{const f=FAM[o.family];return `<tr><td>${thumb(f,o.variant)}</td><td>${goLink(o,esc(f.variants[o.variant].fa)+' <span class="en">('+esc(o.variant)+')</span>')}</td><td class="v en">${esc(o.dims.size)}</td><td class="v">${o.dims.w!=null?o.dims.w:''}</td></tr>`}).join('')+`</table>`}
function fastMates(f,r){const d=r.dims.d;let list=[];
 if(f.id==='FST-BOLT')list=[fastRec('FST-NUT','DIN 934',d),fastRec('FST-WASH','DIN 125-A',d)];
 else if(f.id==='FST-NUT')list=['DIN 933','DIN 931','DIN 912','DIN 7991'].map(v=>fastRec('FST-BOLT',v,d,40)).concat([fastRec('FST-WASH','DIN 125-A',d)]);
 else list=['DIN 933','DIN 931','DIN 912','DIN 7991'].map(v=>fastRec('FST-BOLT',v,d,40)).concat([fastRec('FST-NUT','DIN 934',d)]);
 list=list.filter(Boolean);if(!list.length)return '';
 let h=`<div class="card"><h3>قطعات سازگار هم‌قطر و هم‌گام <span class="en">(M${d} · P ${r.dims.P||''})</span></h3>${mateRows(list)}`;
 if(f.id==='FST-BOLT'){const by=new Map();REC.forEach(o=>{if(!o.conn)return;const fb=flangeBolts(o.conn);if(!fb||fb.M!==d)return;const k=o.family;if(!by.has(k))by.set(k,{o,ns:new Set()});by.get(k).ns.add(fb.n+'×DN'+o.conn.dn+'/PN'+o.conn.pn)});
  if(by.size)h+=`<h3 style="margin-top:10px">فلنج‌هایی که پیچ‌بندی M${d} دارند</h3><table><tr><th>تجهیز</th><th>تعداد پیچ × DN / PN</th></tr>`+[...by.values()].slice(0,25).map(({o,ns})=>{const ff=FAM[o.family];return `<tr><td class="en">${goLink(o,esc(ff.id)+(isPump(ff)?' · '+esc(o.variant):''))}</td><td class="v en">${[...ns].slice(0,6).join(' , ')}</td></tr>`}).join('')+`</table>`}
 return h+`</div>`}
/* -------- fittings & pipe suggestions (size + pressure aware) -------- */
const DN2OD={15:[20],20:[25],25:[32],32:[40],40:[50],50:[63],65:[75],80:[90],100:[110],125:[125,140],150:[160],200:[200,225],250:[250,280],300:[315],350:[355,400],400:[400,450]};
function od2dns(od){return Object.keys(DN2OD).filter(k=>DN2OD[k].includes(od)).map(Number)}
function isFlangeVar(v){return /flange/i.test(v)}
function fitDNs(o){if(!isFlangeVar(o.variant))return[];if(o.family==='PE-CMP')return[o.dn%1000];if(o.dn>1000)return[];return od2dns(o.dn)}
function fitOds(o){const f=FAM[o.family];if(f.category!=='pe'||o.family==='PE-THR'||o.family==='PE-SAD'||o.family==='PE-DRIP')return[];if(o.dn>1000)return o.family==='PE-CMP'?[Math.floor(o.dn/1000)]:[Math.floor(o.dn/1000),o.dn%1000];return[o.dn]}
function thumb(f,v){const im=f.variants[v]&&f.variants[v].img;return im?`<img class="th" src="${im}" alt="">`:''}
function goLink(o,t){return `<a style="cursor:pointer;color:#7E100D;font-weight:700" onclick="RC.go('family',{f:'${o.family}',var:${JSON.stringify(o.variant).replace(/"/g,'&quot;')},pn:${o.pn},dn:${o.dn}})">${t}</a>`}
function pnFlag(have,need){return have>=need?'<span class="okc">PN سازگار</span>':'<span class="warn">PN قطعه کمتر از نیاز</span>'}
function fitTable(list,need){return `<table><tr><th></th><th>قطعه</th><th>اندازه</th><th>PN</th><th>وضعیت</th></tr>`+list.map(o=>{const f=FAM[o.family];return `<tr><td>${thumb(f,o.variant)}</td><td>${goLink(o,esc(f.variants[o.variant].fa)+' <span class="en">('+esc(o.variant)+')</span>')}<br><small>${esc(f.name_fa)}</small></td><td class="v en">${esc(o.dims.size)}</td><td class="v">${o.pn}</td><td>${pnFlag(o.pn,need)}</td></tr>`}).join('')+`</table>`}
function fitHTML(r){const f=FAM[r.family];let h='';if(isFast(f))return fastCard(f,r)+fastMates(f,r);
 if(r.conn){const c=r.conn,ods=DN2OD[c.dn]||[];
  const fl=REC.filter(o=>FAM[o.family].kind==='fit'&&fitDNs(o).includes(c.dn)).sort((a,b)=>(b.pn>=c.pn)-(a.pn>=c.pn)||a.family.localeCompare(b.family));
  const pipes=REC.filter(o=>o.family==='PE-PIPE'&&ods.includes(o.dn)&&o.pn>=c.pn).sort((a,b)=>a.dn-b.dn||a.pn-b.pn);
  h+=`<div class="card"><h3>اتصالات و لولهٔ پیشنهادی هم‌سایز و هم‌فشار <span class="en">(DN ${c.dn} / PN ${c.pn})</span></h3>`;
  if(!fl.length&&!pipes.length)h+=`<div class="na">برای DN ${c.dn} قطعه‌ای در کاتالوگ‌های بارگذاری‌شده نیست.</div>`;
  else{h+=`<div class="fit">فلنج DN ${c.dn} با لولهٔ PE/PVC به قطر خارجی <b class="en">${ods.join(' / ')} mm</b> جفت می‌شود. سوراخکاری فلنج PN10 و PN16 تا DN150 یکسان است${c.dn>=200&&c.pn>10?' — <span class="warn">در DN200 به بالا PN16 سوراخکاری متفاوت دارد؛ فلنج PN16 لازم است</span>':''}.</div>`;
   if(fl.length)h+=`<h3 style="margin-top:10px">فلنج و اتصال فلنج‌دار مناسب</h3>`+fitTable(fl,c.pn);
   const fb=flangeBolts(c);if(fb){const M=fb.M;h+=`<h3 style="margin-top:10px">پیچ و مهرهٔ فلنج</h3><div class="fit">پیچ‌بندی این فلنج: <b class="en">${fb.n} × M${M}</b> (${fb.src}). طول پیچ = ضخامت دو فلنج + واشر + مهره + ۲–۳ دور رزوه. برای هر پیچ یک مهره و دو واشر.</div>`+mateRows([fastRec('FST-BOLT','DIN 931',M,70),fastRec('FST-BOLT','DIN 933',M,70),fastRec('FST-NUT','DIN 934',M),fastRec('FST-WASH','DIN 125-A',M)])}
   if(pipes.length)h+=`<h3 style="margin-top:10px">لولهٔ پلی‌اتیلن مناسب</h3><table><tr><th>لوله</th><th>OD</th><th>PN</th></tr>`+pipes.map(o=>`<tr><td>${goLink(o,'لوله PE100 — '+esc(o.variant))}</td><td class="v">${o.dn}</td><td class="v">${o.pn}</td></tr>`).join('')+`</table>`}
  h+=`</div>`}
 if(isFit(f)){const dns=fitDNs(r);
  if(dns.length){const by=new Map();REC.forEach(o=>{if(o.conn&&dns.includes(o.conn.dn)){const k=o.family+'|'+o.variant;if(!by.has(k))by.set(k,{o,pns:new Set()});by.get(k).pns.add(o.conn.pn)}});
   h+=`<div class="card"><h3>تجهیزات قابل اتصال به این فلنج <span class="en">(DN ${dns.join('/')})</span></h3>`;
   if(!by.size)h+=`<div class="na">پمپ یا شیر فلنج‌دار با DN ${dns.join('/')} هنوز بارگذاری نشده است.</div>`;
   else h+=`<table><tr><th>تجهیز</th><th>نوع</th><th>PN فلنج تجهیز</th><th>وضعیت</th></tr>`+[...by.values()].map(({o,pns})=>{const ff=FAM[o.family],mx=Math.max(...pns);return `<tr><td class="en">${goLink(o,esc(ff.id)+(isPump(ff)?' · '+esc(o.variant):''))}</td><td>${esc(ff.type_fa)}</td><td class="v">${[...pns].sort((a,b)=>a-b).join(' / ')}</td><td>${pnFlag(r.pn,mx)}</td></tr>`}).join('')+`</table>`;
   h+=`</div>`}
  const ods=fitOds(r);
  if(ods.length){const pipes=REC.filter(o=>o.family==='PE-PIPE'&&ods.includes(o.dn)).sort((a,b)=>a.dn-b.dn||a.pn-b.pn);
   if(pipes.length)h+=`<div class="card"><h3>لولهٔ پلی‌اتیلن هم‌اندازه <span class="en">(OD ${ods.join(' / ')})</span></h3><table><tr><th>لوله</th><th>OD</th><th>PN</th><th>وضعیت</th></tr>`+pipes.map(o=>`<tr><td>${goLink(o,'لوله PE100 — '+esc(o.variant))}</td><td class="v">${o.dn}</td><td class="v">${o.pn}</td><td>${pnFlag(r.pn,o.pn)}</td></tr>`).join('')+`</table><div class="src">«PN قطعه کمتر از نیاز» یعنی فشار نامی این قطعه از فشار نامی آن لوله کمتر است؛ فشار کاری سیستم را با کمترین PN انتخاب کنید.</div></div>`}}
 if(isPipe(f)){const od=r.dn;const fts=[];const seen=new Set();[true,false].forEach(pass=>REC.forEach(o=>{if(FAM[o.family].kind!=='fit'||!fitOds(o).includes(od))return;if(pass&&o.dn!==od)return;const k=o.family+'|'+o.variant;if(seen.has(k))return;seen.add(k);fts.push(o)}));
  const fl=REC.filter(o=>FAM[o.family].kind==='fit'&&isFlangeVar(o.variant)&&fitOds(o).includes(od)&&o.dn<=1000);
  if(fts.length)h+=`<div class="card"><h3>اتصالات هم‌اندازه با این لوله <span class="en">(OD ${od})</span></h3>`+fitTable(fts,r.pn)+`<div class="src">برای هر نوع قطعه یک اندازهٔ منطبق با OD ${od} نمایش داده شده است؛ اندازهٔ دقیق را در صفحهٔ قطعه انتخاب کنید.</div></div>`;
  const dnm=od2dns(od),eq=REC.filter(o=>o.conn&&dnm.includes(o.conn.dn));
  if(eq.length){const by=new Map();eq.forEach(o=>{const k=o.family;if(!by.has(k))by.set(k,{o,pns:new Set()});by.get(k).pns.add(o.conn.pn)});h+=`<div class="card"><h3>پمپ و شیر فلنج‌دار قابل اتصال (DN ${dnm.join('/')})</h3><table><tr><th>تجهیز</th><th>نوع</th><th>PN</th></tr>`+[...by.values()].map(({o,pns})=>{const ff=FAM[o.family];return `<tr><td class="en">${goLink(o,esc(ff.id))}</td><td>${esc(ff.type_fa)}</td><td class="v">${[...pns].sort((a,b)=>a-b).join(' / ')}</td></tr>`}).join('')+`</table></div>`}}
 return h}

/* ---------------- compare ---------------- */
function cmpPick(i){const s=state['s'+i]=state['s'+i]||{f:Object.keys(FAM)[0]};ensureSel(s,s.f);return s}
function isValveLike(f){return !isPump(f)&&!isPipe(f)&&!isFit(f)&&!isFast(f)&&f.category!=='gensets'}
function dnTxtC(f,v,d){const x=REC.find(q=>q.family===f.id&&q.variant===v&&q.dn===d);return (x&&x.dims&&x.dims.size)||(isPump(f)?'Ø'+d:isPipe(f)?'OD '+d:'DN '+d)}
function cmpLbl(f){return isPump(f)?['مدل پمپ','دور (rpm)','قطر پروانه']:isPipe(f)?['رده SDR','فشار PE100','قطر خارجی OD']:f.category==='compressors'?['ظرفیت مخزن','فشار (bar)','مدل']:f.category==='bearings'?['سری','—','شمارهٔ بلبرینگ']:f.category==='grease'||f.category==='oil'?['زیرنوع','—','ردیف']:isFit(f)?['نوع قطعه','فشار (PN)','اندازه']:isFast(f)?['نوع/استاندارد','فشار (PN)','اندازه']:f.category==='gensets'?['مدل موتور','دور (rpm)','رتبهٔ توان']:['عملگر','PN','DN']}
function cmpSel(i){const s=cmpPick(i),f=FAM[s.f],{vars,pns,dns}=ensureSel(s,s.f),L=cmpLbl(f);
 const fams=Object.values(FAM).sort((a,b)=>(a.category||'').localeCompare(b.category||''));
 return `<div class="card"><h3>مدل ${i}</h3><div class="pick">`+sel('f'+i,'خانواده',fams.map(x=>({v:x.id,t:grpName(x).fa+' · '+x.id+' — '+x.type_en})),s.f,`RC.cp(${i},'f')`)+sel('v'+i,L[0],vars.map(v=>({v,t:vN(f,v)||v})),s.var,`RC.cp(${i},'v')`)+(pns.length>1||pns[0]!==0?sel('p'+i,L[1],pns.map(p=>({v:p,t:isPump(f)||f.category==='gensets'?p+' rpm':pnTxt(f,p)})),s.pn,`RC.cp(${i},'p')`):'')+sel('d'+i,L[2],dns.map(d=>({v:d,t:dnTxtC(f,s.var,d)})),s.dn,`RC.cp(${i},'d')`)+`</div></div>`}
RC.cp=(i,k)=>{const s=state['s'+i];if(k==='f'){s.f=$('#f'+i).value;delete s.var;delete s.pn;delete s.dn}else if(k==='v'){s.var=$('#v'+i).value}else if(k==='p')s.pn=+$('#p'+i).value;else s.dn=+$('#d'+i).value;render()};
function cmpName(s){const f=FAM[s.f],r=findRec(s.f,s.var,s.pn,s.dn);return `${s.f} · ${s.var} · ${dnTxtC(f,s.var,s.dn)}${isPump(f)||isGen(f)?' · '+s.pn+' rpm':s.pn?' · PN '+s.pn:''}`}
function compare(){if(state.a&&!state.s1){state.s1={f:state.a.f,var:state.a.v,pn:state.a.pn,dn:state.a.dn}}
 if(!Object.keys(FAM).length){app.innerHTML='<div class="card na">داده‌ای بارگذاری نشده است.</div>';return}
 let h=`<div class="bc"><a onclick="RC.go('home')">خانه</a> › مقایسهٔ دو مدل</div><div class="two">${cmpSel(1)}${cmpSel(2)}</div>`;
 const R=[1,2].map(i=>{const s=state['s'+i];return {s,f:FAM[s.f],r:findRec(s.f,s.var,s.pn,s.dn)}});
 if(R[0].r&&R[1].r){const keys=[];R.forEach(x=>x.f.variants[x.s.var].cols.forEach(k=>{if(!keys.includes(k))keys.push(k)}));
  const D=(k)=>R[0].f.dimdefs[k]||R[1].f.dimdefs[k];
  const same=R[0].f.id===R[1].f.id||(R[0].f.kind===R[1].f.kind&&R[0].f.category===R[1].f.category);
  const kinds=R[0].f.category===R[1].f.category;
  if(!kinds)h+=`<div class="card warn">دو مدل از دو دستهٔ متفاوت هستند؛ فقط پارامترهای هم‌نام مقایسه می‌شوند.</div>`;
  const rowsK=keys.map(k=>{const d=D(k);if(!d)return '';const vs=R.map(x=>x.r.dims[k]);const num=vs.every(v=>typeof v==='number');
   const hi=num&&vs[0]!==vs[1]?(vs[0]>vs[1]?0:1):-1;
   return `<tr><td><span class="en">${esc(d.sym)}</span> ${d.fa}${d.unit?` <span class="en">(${esc(d.unit)})</span>`:''}</td>${vs.map((v,j)=>`<td class="v"${hi===j?' style="font-weight:700;color:#7E100D"':''}>${v==null?'<span class="na">—</span>':(typeof v==='number'?fmt(v):esc(v))}</td>`).join('')}</tr>`}).join('');
  const zr=R.some(x=>isValveLike(x.f))?`<tr><td>ζ</td>${R.map(x=>{if(!isValveLike(x.f))return '<td class="v"><span class="na">—</span></td>';const z=zetaOf(x.f,x.s.pn,x.s.dn);return `<td class="v">${z==null?'<span class="na">در کاتالوگ نیست</span>':z}</td>`}).join('')}</tr>`:'';
  h+=`<div class="card"><table><tr><th>پارامتر</th><th class="en">${esc(cmpName(R[0].s))}</th><th class="en">${esc(cmpName(R[1].s))}</th></tr>`+rowsK+
  `<tr><td>وزن (kg)</td>${R.map(x=>`<td class="v">${fmt(x.r.weight_kg)}</td>`).join('')}</tr>`+zr+`</table><div class="src">«—» یعنی این پارامتر برای آن مدل ثبت نشده است. مقدار پررنگ، بزرگ‌تر از دو مقدار است.</div></div>`;
  if(R.every(x=>x.f.variants[x.s.var].img))h+=`<div class="two">`+R.map(x=>`<div class="card"><img class="drawing" src="${x.f.variants[x.s.var].img}" alt=""></div>`).join('')+`</div>`}
 else h+=`<div class="card na">یکی از ترکیب‌ها در کاتالوگ موجود نیست.</div>`;
 app.innerHTML=h}

/* ---------------- basket ---------------- */
function bomRows(){return basket.map((b,i)=>{const f=FAM[b.f],r=findRec(b.f,b.v,b.pn,b.dn);return {i:i+1,f,b,r}})}
function basketView(){const rows=bomRows();let h=`<div class="bc"><a onclick="RC.go('home')">خانه</a> › سبد پروژه (BOM)</div>`;
 if(!rows.length)h+=`<div class="card na">سبد خالی است. از صفحهٔ هر مدل «افزودن به سبد پروژه» را بزنید.</div>`;
 else{let tw=0;h+=`<div class="card"><table><tr><th>#</th><th>مدل</th><th>عملگر</th><th>DN</th><th>PN</th><th>تعداد</th><th>وزن واحد (kg)</th><th>وزن کل (kg)</th><th></th></tr>`+rows.map(x=>{const w=x.r?x.r.weight_kg:null;if(w)tw+=w*x.b.qty;return `<tr><td>${x.i}</td><td class="en">${esc(x.f.id)} — ${esc(x.f.type_en)}</td><td class="en">${esc(x.b.v)}</td><td class="v">${x.b.dn}</td><td class="v">${x.b.pn}</td><td><input type="number" min="1" value="${x.b.qty}" style="width:64px" onchange="RC.qty(${x.i-1},this.value)"></td><td class="v">${fmt(w)}</td><td class="v">${w?fmt(w*x.b.qty):'—'}</td><td><button class="btn o" onclick="RC.del(${x.i-1})">حذف</button></td></tr>`}).join('')+`<tr><th colspan="7">جمع وزن</th><th class="v">${fmt(tw)}</th><th></th></tr></table></div>
  <div class="row noprint"><button class="btn o" onclick="RC.exp('pdf','bom')">PDF</button><button class="btn o" onclick="RC.exp('xlsx','bom')">Excel</button><button class="btn o" onclick="RC.exp('docx','bom')">Word</button><button class="btn o" onclick="if(confirm('سبد پاک شود؟')){RC.clear()}">پاک‌کردن سبد</button></div>`}
 app.innerHTML=h}
RC.qty=(i,v)=>{basket[i].qty=Math.max(1,parseInt(v)||1);saveB();render()};RC.del=i=>{basket.splice(i,1);saveB();render()};RC.clear=()=>{basket=[];saveB();render()};

/* ---------------- exports (PDF / Excel / Word) ---------------- */
function report(kind){
 if(kind==='one'){const f=FAM[state.f],r=findRec(state.f,state.var,state.pn,state.dn),vr=f.variants[state.var],z=zetaOf(f,r.pn,r.dn);
  return {title:isGen(f)?`${f.type_en} ${r.variant} — ${r.dims.size} / ${r.pn} rpm`:isPump(f)?`${f.type_en} ${f.id.replace('PUMP-','')} ${r.variant} — ${r.pn} rpm / Ø${r.dn}`:`${f.type_en} ${f.id} — ${isFit(f)?r.dims.size:'DN '+r.dn}${r.pn?' / PN '+r.pn:''}`,sub:`${f.name_en} · ${vN(f,r.variant)}`,file:`RCatalog_${f.id}_DN${r.dn}_PN${r.pn}`,
   sections:[{title:'Dimensions / مشخصات ابعادی',head:['Symbol','Description','Value','Unit'],rows:vr.cols.map(k=>[f.dimdefs[k].sym,f.dimdefs[k].en+' / '+f.dimdefs[k].fa,fmt(r.dims[k]),f.dimdefs[k].unit]).concat([['Weight','Approx. weight / وزن تقریبی',fmt(r.weight_kg),'kg'],...(isPump(f)?[]:[['ζ','Loss coefficient, fully open / ضریب افت',z==null?'not in catalog':z,'']])])},
    {title:'Standards / استانداردها',head:['Standard'],rows:f.standards.map(s=>[s])},
    ...(vr.img?[{title:isFit(f)?'Illustration / تصویر راهنما':'Dimensional drawing / نقشهٔ ابعادی',img:vr.img}]:[]),
    ...(isPump(f)?[{title:'Q-H curves (catalog points) / منحنی دبی-ارتفاع',img:pumpChart(f,r.variant,r.pn,r.dn)}]:[]),
    ...(vr.charts||[]).map(ch=>({title:ch.en+' / '+ch.fa,img:ch.img})),
    ...(z!=null?[{title:'Pressure drop chart (calculated) / نمودار افت فشار',img:pdChart(r.dn,z,state.q>0?state.q:0,r.pn)}]:[]),
    ...((f.perf&&f.perf.kv_angle&&angleData(f,r.dn).some(x=>x.kv!=null))?[{title:'Kv vs. opening angle / نمودار Kv بر حسب زاویه',img:angleChart(r.dn,angleData(f,r.dn))}]:[]),
    ...(f.charts||[]).map(ch=>({title:ch.en+' / '+ch.fa,img:ch.img}))],
   foot:'Rostampour Catalog'}}
 const rows=bomRows();let tw=0;
 return {title:'Bill of Materials — صورت مواد پروژه',sub:'',file:'RCatalog_BOM',sections:[{title:'BOM',head:['#','Item','Actuator','DN','PN','Qty','Unit wt (kg)','Total wt (kg)'],
  rows:rows.map(x=>{const w=x.r?x.r.weight_kg:null;if(w)tw+=w*x.b.qty;return [x.i,`${x.f.id} — ${x.f.type_en}`,x.b.v,x.b.dn,x.b.pn,x.b.qty,fmt(w),w?fmt(w*x.b.qty):'—']}).concat([['','Total weight','','','','','',fmt(tw)]])}],foot:'Rostampour Catalog'}}
function imgInfo(u){return new Promise(res=>{const im=new Image();im.onload=()=>res({w:im.naturalWidth,h:im.naturalHeight});im.onerror=()=>res({w:800,h:400});im.src=u})}
function dataBytes(u){const p=u.split(',');const bin=atob(p[1]);const b=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);return {b,ext:/png/.test(p[0])?'png':'jpeg'}}
RC.exp=async(t,k)=>{await IMG.all();const rp=report(k),dt=new Date().toLocaleDateString('fa-IR');
 for(const s of rp.sections){if(s.img){s.info=await imgInfo(s.img)}}
 if(t==='xlsx'){const sh=[];rp.sections.forEach((s,i)=>{if(s.head){sh.push({name:(s.title.split('/')[0].trim())||'Sheet'+(i+1),rows:[[rp.title],[rp.sub],[],s.head].concat(s.rows,[[],[rp.foot]]),widths:s.head.map((_,j)=>j===1||j===2?40:16),images:[]})}});
  const imgs=rp.sections.filter(s=>s.img);if(imgs.length){const rows=[[rp.title],[]],im=[];let r=2;imgs.forEach(s=>{rows.push([s.title]);r++;const w=640,h=Math.round(w*s.info.h/s.info.w),d=dataBytes(s.img);im.push({bytes:d.b,ext:d.ext,row:r,w,h});const n=Math.ceil(h/20)+1;for(let q=0;q<n;q++)rows.push([]);r+=n;rows.push([]);r++});sh.push({name:'Drawings & charts',rows,widths:[40],images:im})}
  dl(MiniXLSX.blob(sh),rp.file+'.xlsx')}
 else if(t==='docx'){const D=docx,F='B Nazanin';const run=(x,o)=>new D.TextRun(Object.assign({text:String(x),font:F,rightToLeft:true},o||{}));
  const P=(x,o)=>new D.Paragraph({bidirectional:true,alignment:D.AlignmentType.RIGHT,spacing:{after:80},children:[run(x,o)]});
  const kids=[P(rp.title,{bold:true,size:32,color:'7E100D'})];if(rp.sub)kids.push(P(rp.sub,{size:22}));kids.push(P('Rostampour Catalog · '+dt,{size:18,color:'7A5D5B'}));
  const bd={style:D.BorderStyle.SINGLE,size:4,color:'EAD6D4'},bds={top:bd,bottom:bd,left:bd,right:bd};
  rp.sections.forEach(s=>{kids.push(P(s.title,{bold:true,size:26,color:'7E100D'}));
   if(s.img){const d=dataBytes(s.img),w=520,h=Math.round(w*s.info.h/s.info.w);kids.push(new D.Paragraph({alignment:D.AlignmentType.CENTER,spacing:{after:100},children:[new D.ImageRun({type:d.ext==='png'?'png':'jpg',data:d.b,transformation:{width:w,height:h}})]}));if(s.note)kids.push(P(s.note,{size:16,color:'7A5D5B'}));return}
   const cell=(x,h)=>new D.TableCell({borders:bds,shading:h?{type:D.ShadingType.CLEAR,fill:'7E100D',color:'auto'}:undefined,children:[new D.Paragraph({alignment:D.AlignmentType.CENTER,children:[run(x,{size:18,bold:h,color:h?'FEFEFE':'2B1514'})]})]});
   kids.push(new D.Table({width:{size:100,type:D.WidthType.PERCENTAGE},visuallyRightToLeft:true,rows:[new D.TableRow({tableHeader:true,children:s.head.map(x=>cell(x,true))})].concat(s.rows.map(r=>new D.TableRow({children:r.map(x=>cell(x,false))})))}));kids.push(P(''))});
  kids.push(P(rp.foot,{size:16,color:'7A5D5B'}));
  const doc=new D.Document({styles:{default:{document:{run:{font:F,rightToLeft:true}}}},sections:[{properties:{page:{margin:{top:700,bottom:700,left:700,right:700}}},children:kids}]});
  const blob=await D.Packer.toBlob(doc);dl(blob,rp.file+'.docx')}
 else{const w=document.createElement('iframe');w.style.cssText='position:fixed;width:0;height:0;border:0';document.body.appendChild(w);
  const d=w.contentDocument;d.open();d.write(`<!doctype html><html dir="rtl" lang="fa"><meta charset="utf-8"><title>${esc(rp.file)}</title><style>body{font-family:"B Nazanin","Nazanin",Tahoma,sans-serif;color:#2b1514;padding:14mm}h1{color:#7E100D;font-size:22px;margin:0}h2{color:#fff;background:#7E100D;padding:4px 10px;font-size:16px;margin:16px 0 6px;break-after:avoid}table{width:100%;border-collapse:collapse;font-size:13px}th{background:#f7ebea;color:#7E100D}th,td{border:1px solid #ead6d4;padding:4px 6px;text-align:center}.f{font-size:11px;color:#7a5d5b;margin-top:10px}img{max-width:100%;display:block;margin:6px auto;break-inside:avoid}section{break-inside:avoid-page}</style><h1>${esc(rp.title)}</h1><div>${esc(rp.sub)}</div><div class="f">Rostampour Catalog · ${dt}</div>${rp.sections.map(s=>s.img?`<section><h2>${esc(s.title)}</h2><img src="${s.img}">${s.note?`<div class="f">${esc(s.note)}</div>`:''}</section>`:`<h2>${esc(s.title)}</h2><table><tr>${s.head.map(x=>`<th>${esc(x)}</th>`).join('')}</tr>${s.rows.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table>`).join('')}<div class="f">${esc(rp.foot)}</div>`);d.close();
  const imgs=[...d.images];await Promise.all(imgs.map(im=>im.complete?1:new Promise(r=>{im.onload=im.onerror=r})));
  setTimeout(()=>{w.contentWindow.focus();w.contentWindow.print();setTimeout(()=>w.remove(),2000)},300)}};
function dl(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}

/* ---------------- import catalog pack ---------------- */
RC.importDlg=()=>{const d=$('#dlg');d.innerHTML=`<h3 style="color:#7E100D;margin-top:0">بارگذاری کاتالوگ جدید</h3><p>فایل داده (JSON) با ساختار زیر را انتخاب کنید. هر ردیف باید <b>source</b> (کد و صفحهٔ کاتالوگ) و برای تطبیق خودکار، <b class="en">conn: {std, dn, pn, OD, OK, n, d2}</b> داشته باشد.</p><pre class="en" style="font-size:12px;background:#f7ebea;padding:8px;border-radius:8px;overflow:auto">{ "pack":{id,category,manufacturer},
  "families":[{id,category,type_en,type_fa,name_en,name_fa,standards,variants,dimdefs,...}],
  "records":[{family,variant,pn,dn,dims,weight_kg,conn,src}] }</pre><input type="file" id="pf" accept=".json"><div class="row" style="margin-top:10px"><button class="btn" onclick="RC.doImport()">بارگذاری</button><button class="btn o" onclick="document.getElementById('dlg').close()">بستن</button></div><div id="pmsg" class="src"></div>`;d.showModal()};
RC.doImport=async()=>{const f=$('#pf').files[0],m=$('#pmsg');if(!f){m.textContent='فایلی انتخاب نشده.';return}
 try{const p=JSON.parse(await f.text());if(!p.pack||!p.pack.id||!Array.isArray(p.families)||!Array.isArray(p.records))throw 'ساختار فایل معتبر نیست';
  if(p.records.some(r=>!r.src||!r.src.code))throw 'هر ردیف باید منبع (src.code) داشته باشد';
  const saved=LS.get('rcat_packs',[]).filter(x=>x.pack.id!==p.pack.id);saved.push(p);LS.set('rcat_packs',saved);PACKS=(window.RCAT_PACKS||[]).filter(x=>x.pack.id!==p.pack.id).concat(saved);index();m.textContent='بارگذاری شد: '+p.records.length+' ردیف';setTimeout(()=>{$('#dlg').close();render()},700)}catch(e){m.textContent='خطا: '+e}};
render();
})();
