import{mkdirSync as mk,readdirSync as ls,readFileSync as rd,writeFileSync as wr}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const fl=c=>{throw{e:c}};
const vl=v=>{if(v?.e)throw v;return v};
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(src){
 let ts=[],m;
 TK.lastIndex=0;
 while(TK.lastIndex<src.length&&(m=TK.exec(src)))ts.push(m);
 let i=0;
 const op=v=>ts[i]?.[5]===v;
 const bn=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a};
 const pr=()=>{
  const t=ts[i++];
  if(t[1])return['l',+t[1]];
  if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
  if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at);return['g',{c1:p[0],r1:p[1],c2:q[0],r2:q[1]},p===q]}
  if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['n',w];for(i++;!op(')');op(',')&&i++)a.push(cp());i++;return['f',w,a]}
  const e=cp();i++;return e;
 };
 const un=()=>(op('-')||op('+')?['n',ts[i++][5],un()]:pr());
 const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
 const cp=bn(bn(bn(bn(bn(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
 return cp();
}
function wb(text){
 const cs=new Map(),od=[];
 for(const ln of text.split('\n')){
  if(!ln)continue;
  const[id,s]=ln.split('\t'),[c,r]=at(id),x={c,r};
  if(s[0]==='='){x.ast=ps(s.slice(1));od.push(id)}
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  cs.set(r*32+c,x);
 }
 const fm=[...cs.values()].filter(x=>x.ast);
 const rs=n=>{const o=[],s=[n];while(s.length){const x=s.pop();if(Array.isArray(x)){if(typeof x[0]==='string'){if(x[0]==='g')o.push(x[1]);else s.push(...x.slice(1))}else s.push(...x)}}return o};
 const dp=new Map();
 const dep=f=>{if(!dp.has(f)){const o=new Set();for(const q of rs(f.ast))for(const g of fm)if(g.c>=q.c1&&g.c<=q.c2&&g.r>=q.r1&&g.r<=q.r2)o.add(g);dp.set(f,o)}return dp.get(f)};
 const ci=new Set();
 for(const f of fm){const s=[...dep(f)],seen=new Set([f]);while(s.length){const w=s.pop();if(w===f){ci.add(f);break}if(!seen.has(w)){seen.add(w);s.push(...dep(w))}}}
 const gt=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(ci.has(x))return{e:'#CIRC!'};if(x.v===undefined)try{x.v=ev(x.ast)??0}catch(e){x.v=e}return x.v};
 const fn=x=>Number.isFinite(x)?x:fl('#NUM!');
 const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(v?.e)throw v;if(typeof v==='boolean')return+v;const m=NR.exec(v);if(!m)fl('#VALUE!');return+m[1]/(m[2]?100:1)};
 const S=v=>{if(typeof v==='string')return v;if(v===null)return'';if(v?.e)throw v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)};
 const B=v=>{if(typeof v==='boolean')return v;if(v?.e)throw v;if(v===null)return false;if(typeof v==='number')return v!==0;return/^true$/i.test(v)?true:/^false$/i.test(v)?false:fl('#VALUE!')};
 const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
 const ord=(a,b)=>{if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
 const rc=n=>(n[0]==='g'?n[1]:null);
 const rq=a=>{const q=rc(a);if(!q)fl('#VALUE!');return q};
 const al=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(gt(c,r));return o};
 const wh=x=>Math.trunc(N(ev(x)));
 const bd=(n,l,h)=>{if(n<l||n>h)fl('#NUM!');return n};
 const nm=a=>a.flatMap(x=>{const q=rc(x);return q?al(q).filter(v=>{if(v?.e)throw v;return typeof v==='number'}):[N(ev(x))]});
 const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||x?.e||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t*o<=0)f=k;else break}return f};
 const sd=(a,l)=>{const t=S(ev(a[0]));const n=a.length===2?wh(a[1]):1;if(n<0)fl('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)};
 const pt=(a,k)=>{const n=Math.floor(N(ev(a[0])));bd(n,61,2958465);const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
 const F={
  SUM:a=>fn(nm(a).reduce((s,y)=>s+y,0)),
  AVERAGE:a=>{const x=nm(a);return x.length?fn(x.reduce((s,y)=>s+y,0)/x.length):fl('#DIV/0!')},
  MIN:a=>{const x=nm(a);return x.length?Math.min(...x):0},
  MAX:a=>{const x=nm(a);return x.length?Math.max(...x):0},
  COUNT:a=>a.reduce((n,x)=>{const q=rc(x);if(q)return n+al(q).filter(v=>typeof v==='number').length;try{const v=ev(x);if(typeof v==='string')N(v);return n+(typeof v!=='object'?1:0)}catch(e){return n}},0),
  IF:a=>B(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false,
  VLOOKUP:a=>{const v=ev(a[0]);if(v===null)fl('#N/A');const q=rq(a[1]);const c=wh(a[2]);const ap=a.length===4?B(ev(a[3])):true;if(c<1)fl('#VALUE!');if(c>q.c2-q.c1+1)fl('#REF!');const k=lk(v,al({...q,c2:q.c1}),ap?1:0);if(k<0)fl('#N/A');return vl(gt(q.c1+c-1,q.r1+k))},
  INDEX:a=>{const q=rq(a[0]);let r=wh(a[1]),c=1;if(a.length===3)c=wh(a[2]);else if(q.r1===q.r2&&q.c2>q.c1)c=r,r=1;if(r<1||c<1)fl('#VALUE!');if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)fl('#REF!');return vl(gt(q.c1+c-1,q.r1+r-1))},
  MATCH:a=>{const v=ev(a[0]);if(v===null)fl('#N/A');const q=rq(a[1]);let t=1;if(a.length===3)t=Math.sign(wh(a[2]));if(q.r1!==q.r2&&q.c1!==q.c2)fl('#N/A');const k=lk(v,al(q),t);if(k<0)fl('#N/A');return k+1},
  CONCAT:a=>a.flatMap(x=>rc(x)?al(x[1]):[ev(x)]).map(S).join(''),
  LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
  LEN:a=>S(ev(a[0])).length,
  DATE:a=>{const[y,m,d]=a.map(wh);bd(y,1900,9999);const t=new Date(0);t.setUTCFullYear(y,m-1,d);return bd(t/864e5+25569,61,2958465)},
  YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
 };
 function bin(op,a,b){
  if(op==='&')return S(a)+S(b);
  if(op==='+'||op==='-'||op==='*'||op==='/'||op==='^'){
   const x=N(a),y=N(b);
   if(op==='+')return fn(x+y);
   if(op==='-')return fn(x-y);
   if(op==='*')return fn(x*y);
   if(op==='/')return y===0?fl('#DIV/0!'):fn(x/y);
   if(x===0&&y<=0)fl(y===0?'#NUM!':'#DIV/0!');
   const p=Math.pow(x,y);
   if(p!==p)fl('#NUM!');
   return fn(p);
  }
  const o=ord(a,b);
  return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
 }
 function ev(n){
  const[k,a,b,c]=n;
  if(k==='l')return a;
  if(k==='g')return b?vl(gt(a.c1,a.r1)):fl('#VALUE!');
  if(k==='n'){if(b===undefined)fl('#NAME?');if(a==='+')return ev(b);const x=N(ev(b));return x===0?0:-x}
  if(k==='p')return N(ev(a))/100;
  if(k==='f'){const f=F[a];if(f===undefined)fl('#NAME?');return f(b)}
  return bin(a,ev(b),ev(c));
 }
 const ft=v=>v?.e?v.e:typeof v==='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':''+v;
 return od.map(id=>{const[c,r]=at(id);return`${id}\t${ft(gt(c,r))}\n`}).join('');
}
for(const id of ls(I)){mk(`${O}/${id}`,{recursive:true});wr(`${O}/${id}/values.txt`,wb(rd(`${I}/${id}/workbook.txt`,'utf8')))}
