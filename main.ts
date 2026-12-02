import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const e=process.env,D=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const E=i=>({e:'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ')[i]}),N=v=>v&&v.e;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TK=/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),])/gy;
let T=[],I=0;
const o=v=>T[I]?.[5]===v;
const bn=(n,x)=>()=>{let a=n();while(T[I]&&x.includes(T[I][5]))a=['b',T[I++][5],a,n()];return a};
const pr=()=>{const x=T[I++];
if(x[1]||x[2])return['l',x[1]?+x[1]:x[2].slice(1,-1).replace(/""/g,'"')];
if(x[3]){const q=x[3].replaceAll('$','').split(':'),a=at(q[0]);if(q[1]){const b=at(q[1]);return['g',a[0],a[1],b[0],b[1]]}return['r',a[0],a[1],a[0],a[1]]}
if(x[4]){const w=x[4].toUpperCase();if(o('(')){const g=[];for(I++;!o(')');o(',')&&I++)g.push(cm());I++;return['f',w,g]}return w==='TRUE'?['l',true]:w==='FALSE'?['l',!1]:['w',w]}
const t=cm();return(I++,t)};
const pc=()=>{let a=o('-')||o('+')?['u',T[I++][5],pc()]:pr();for(;o('%');I++)a=['u','%',a];return a};
const pw=bn(pc,['^']),md=bn(pw,['*','/']),ad=bn(md,['+','-']),cc=bn(ad,['&']),cm=bn(cc,['=','<>','<','>','<=','>=']);
const P=s=>(T=[...s.matchAll(TK)],I=0,cm());
function wb(text){
const cells=[],ord=[];
for(const l of text.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),[c,r]=at(f),x={c,r,f};if(s[0]==='='){x.a=P(s.slice(1));ord.push(x)}else x.v=s[0]==="'"?s.slice(1):({TRUE:true,FALSE:!1})[s]??(s&&+s==s?+s:s);cells[r*32+c]=x}
const F=cells.filter(x=>x.a);
const sc=(n,s)=>{if(!Array.isArray(n))return;const q='rg'.includes(n[0])?n:0;if(q){for(const g of F)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])s.add(g)}else for(const x of n)sc(x,s)};
const ci=new Set();
for(const f of F){const seen=new Set([f]),q=[f];while(q.length){const s=new Set();sc(q.pop().a,s);for(const g of s){if(g===f){ci.add(f);q.length=0;break}if(!seen.has(g)){seen.add(g);q.push(g)}}}}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TN=v=>typeof v==='number'?v:v===null?0:N(v)?v:typeof v==='boolean'?(v?1:0):(m=>m?m[2]?+m[1]/100:+m[1]:E(1))(NR.exec(v));
const TT=v=>typeof v==='string'?v:v===null?'':N(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const TB=v=>typeof v==='boolean'?v:N(v)?v:v===null?!1:typeof v==='number'?v!==0:({TRUE:true,FALSE:!1})[v.toUpperCase()]??E(1);
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=w=>({number:0,string:'',boolean:!1})[typeof w];
const od=(a,b)=>{if(a===null||b===null){if(a===b)return 0;if(a===null)a=bl(b);else b=bl(a)}const x=rk(a)-rk(b);if(x)return x;if(typeof a==='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rc=n=>n[0]==='g'||n[0]==='r'?n:null;
const get=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return E(6);if(x.v===undefined){x.v=ev(x.a);if(x.v===null)x.v=0}return x.v};
const al=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o};
const nm=a=>{let s=0,n=0,l=1/0,h=-1/0;const ad=v=>{s+=v;n++;l=v<l?v:l;h=v>h?v:h};for(const x of a){const q=rc(x);if(q)for(const v of al(q)){if(N(v))return v;if(typeof v==='number')ad(v)}else ad(TN(ev(x)))}return[s,n,l,h]};
const lk=(v,l,t)=>{let f=-1;for(const k in l){const x=l[k];if(x===null||N(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return+k}else if(t===1?o<=0:o>=0)f=+k;else break}return f};
const WT=x=>{const v=TN(ev(x));return N(v)?v:Math.trunc(v)};
const fn=x=>isFinite(x)?x:E(5);
const sd=(a,l)=>{const t=TT(ev(a[0]));if(N(t))return t;const n=a.length===2?WT(a[1]):1;return l?t.slice(0,n):t.slice(-n)};
const pt=(a,k)=>{const n=TN(ev(a[0]))|0,t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const U={
SUM:a=>{const x=nm(a);return N(x)?x:fn(x[0])},
AVERAGE:a=>{const x=nm(a);return N(x)?x:x[1]?fn(x[0]/x[1]):E(0)},
MIN:a=>{const x=nm(a);return N(x)?x:x[1]?x[2]:0},
MAX:a=>{const x=nm(a);return N(x)?x:x[1]?x[3]:0},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of al(q))if(typeof v==='number')n++}else{const v=ev(x);if(typeof v==='number'||typeof v==='boolean')n++;else if(typeof v==='string'&&!N(TN(v)))n++}}return n},
IF:a=>{const c=TB(ev(a[0]));if(N(c))return c;if(c)return ev(a[1]);return ev(a[2])},
VLOOKUP:a=>{const v=ev(a[0]),q=rc(a[1]),c=WT(a[2]);if(c>q[3]-q[1]+1)return E(2);const k=lk(v,al(['g',q[1],q[2],q[1],q[4]]),a.length===4?TB(ev(a[3]))?1:0:1);return k<0?E(4):get(q[1]+c-1,q[2]+k)},
INDEX:a=>{const q=rc(a[0]);let r=WT(a[1]),c=1;if(a.length===3)c=WT(a[2]);else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return E(1);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(2);return get(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const v=ev(a[0]),q=rc(a[1]);let t=1;if(a.length===3)t=Math.sign(WT(a[2]));const k=lk(v,al(q),t);return k<0?E(4):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)]){const t=TT(v);if(N(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=TT(ev(a[0]));return N(t)?t:t.length},
DATE:a=>{const y=WT(a[0]),m=WT(a[1]),d=WT(a[2]);if(y<1900||y>9999)return E(5);const o=y*12+m-1,w=o/12|0,s=Date.UTC(w,o-w*12,1)/864e5+d-1+25569;return s<61||s>2958465?E(5):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return get(n[1],n[2]);
if(k==='g')return E(1);
if(k==='w')return E(3);
if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=TN(v);if(N(x))return x;return n[1]==='%'?x/100:x===0?0:-x}
if(k==='f'){const f=U[n[1]];return f?f(n[2]):E(3)}
const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==='&'){const s=TT(a);if(N(s))return s;const t=TT(b);return N(t)?t:s+t}
if('<=>'.includes(op[0])){if(N(a))return a;if(N(b))return b;const o=od(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=TN(a);if(N(x))return x;const y=TN(b);if(N(y))return y;
if(op==='+')return fn(x+y);if(op==='-')return fn(x-y);if(op==='*')return fn(x*y);
if(op==='/')return y===0?E(0):fn(x/y);
if(x===0&&y===0)return E(5);if(x===0&&y<0)return E(0);
const p=x**y;return p!==p?E(5):fn(p)}
const fm=v=>N(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v||'0';
return ord.map(x=>x.f+'\t'+fm(get(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(D)){const p=O+'/'+id;mkdirSync(p,{recursive:true});writeFileSync(p+'/values.txt',wb(readFileSync(D+'/'+id+'/workbook.txt','utf8')))}
