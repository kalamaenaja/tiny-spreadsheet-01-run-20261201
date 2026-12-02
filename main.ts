/* PocketSheet: tiny spreadsheet engine for make.fun's formula subset. */
import*as F from'node:fs';
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const mE=i=>({err:'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ')[i]}),iE=v=>!!(v&&v.err);
const rO=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const X=/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),])/gy;
let K=[],J=0;
const cu=()=>K[J]&&K[J][5];
function pm(){const t=K[J++];
if(t[1]||t[2])return{v:t[1]?+t[1]:t[2].slice(1,-1).replace(/""/g,'"')};
if(t[3]){const q=t[3].replaceAll('$','').split(':'),a=rO(q[0]);return q[1]?{w:[...a,...rO(q[1])]}:{c:a}}
if(t[4]){const w=t[4].toUpperCase();if(cu()==='('){const g=[];for(J++;cu()!==')';cu()===','&&J++)g.push(L5());J++;return{f:w,y:g}}return w==='TRUE'?{v:true}:w==='FALSE'?{v:false}:{n:w}}
const x=L5();J++;return x}
function un(){let a=cu()==='-'||cu()==='+'?{u:K[J++][5],x:un()}:pm();for(;cu()==='%';J++)a={u:'%',x:a};return a}
function ch(d,ops){let l=d();while(cu()&&ops.includes(cu())){const o=K[J++][5];l={b:o,p:l,q:d()}}return l}
const L1=()=>ch(un,'^'),L2=()=>ch(L1,'*/'),L3=()=>ch(L2,'+-'),L4=()=>ch(L3,'&'),L5=()=>ch(L4,'=<> < > <= >=');
const Y=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const isN=v=>typeof v==='number',isS=v=>typeof v==='string',isB=v=>typeof v==='boolean';
const cn=v=>isN(v)?v:v===null?0:iE(v)?v:isB(v)?(v?1:0):(m=>m?m[2]?+m[1]/100:+m[1]:mE(1))(Y.exec(v));
const ct=v=>isS(v)?v:v===null?'':iE(v)?v:isB(v)?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const cb=v=>isB(v)?v:iE(v)?v:v===null?!1:isN(v)?v!==0:({TRUE:true,FALSE:!1})[v.toUpperCase()]??mE(1);
const rn=v=>isN(v)?0:isS(v)?1:2;
const bk=w=>({number:0,string:'',boolean:!1})[typeof w];
const cv=(a,b)=>{if(a===null||b===null){if(a===b)return 0;a===null?a=bk(b):b=bk(a)}const d=rn(a)-rn(b);if(d)return d;if(isS(a))a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const fi=x=>isFinite(x)?x:mE(5);
function book(text){
const cs=[],fs=[];
for(const l of text.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),[c,r]=rO(f),x={c,r,s:f};
if(s[0]==='='){K=[...s.slice(1).matchAll(X)];J=0;x.t=L5();fs.push(x)}else x.v=s[0]==="'"?s.slice(1):({TRUE:true,FALSE:!1})[s]??(s&&+s==s?+s:s);cs[r*32+c]=x}
const dp=n=>{const o=[];
if(n.c){const x=cs[n.c[1]*32+n.c[0]];if(x&&x.t)o.push(x)}else if(n.w){for(let r=n.w[1];r<=n.w[3];r++)for(let c=n.w[0];c<=n.w[2];c++){const x=cs[r*32+c];if(x&&x.t)o.push(x)}}else{for(const k of['p','q','x'])if(n[k])o.push(...dp(n[k]));if(n.y)for(const a of n.y)o.push(...dp(a))}
return o};
const cy=new Set();
for(const f of fs){const seen=new Set([f]),st=[f];let hit=false;
while(st.length&&!hit){for(const g of dp(st.pop().t)){if(g===f){hit=true;break}if(!seen.has(g)){seen.add(g);st.push(g)}}}if(hit)cy.add(f)}
const rd=(c,r)=>{const x=cs[r*32+c];if(!x)return null;if(!x.t)return x.v;if(cy.has(x))return mE(6);if(x.v===undefined){x.v=ex(x.t);if(x.v===null)x.v=0}return x.v};
const vs=w=>{const o=[];for(let r=w[1];r<=w[3];r++)for(let c=w[0];c<=w[2];c++)o.push(rd(c,r));return o};
const rg=n=>{if(n.w)return n.w;if(n.c)return[n.c[0],n.c[1],n.c[0],n.c[1]];return null};
const ag=a=>{let s=0,n=0,lo=1/0,hi=-1/0;const ad=v=>{s+=v;n++;lo=v<lo?v:lo;hi=v>hi?v:hi};
for(const x of a){const q=rg(x);if(q)for(const v of vs(q)){if(iE(v))return v;if(isN(v))ad(v)}else ad(cn(ex(x)))}
return[s,n,lo,hi]};
const gA=(a,f)=>{const x=ag(a);return iE(x)?x:f(x)};
const lu=(v,l,t)=>{let f=-1;
for(const k in l){const x=l[k];if(x===null||iE(x)||rn(x)!==rn(v))continue;const o=cv(x,v);
if(t===0){if(o===0)return+k}else if(t===1?o<=0:o>=0)f=+k;else break}
return f};
const wh=x=>{const v=cn(ex(x));return iE(v)?v:Math.trunc(v)};
const eg=(a,left)=>{const t=ct(ex(a[0]));if(iE(t))return t;const n=a.length===2?wh(a[1]):1;return left?t.slice(0,n):t.slice(-n)};
const pa=(a,k)=>{const n=cn(ex(a[0]))|0,t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const FT={
SUM:a=>gA(a,x=>fi(x[0])),
AVERAGE:a=>gA(a,x=>x[1]?fi(x[0]/x[1]):mE(0)),
MIN:a=>gA(a,x=>x[1]?x[2]:0),
MAX:a=>gA(a,x=>x[1]?x[3]:0),
COUNT:a=>{let n=0;for(const x of a){const q=rg(x);if(q){for(const v of vs(q))if(isN(v))n++}else{const v=ex(x);if(isN(v)||isB(v))n++;else if(isS(v)&&!iE(cn(v)))n++}}return n},
IF:a=>{const c=cb(ex(a[0]));if(iE(c))return c;if(c)return ex(a[1]);return ex(a[2])},
VLOOKUP:a=>{const v=ex(a[0]),q=rg(a[1]),c=wh(a[2]);if(c>q[3]-q[1]+1)return mE(2);const k=lu(v,vs([q[0],q[1],q[0],q[3]]),a.length===4?cb(ex(a[3]))?1:0:1);return k<0?mE(4):rd(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rg(a[0]);let r=wh(a[1]),c=1;if(a.length===3)c=wh(a[2]);else if(q[1]===q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)return mE(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return mE(2);return rd(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=ex(a[0]),q=rg(a[1]);let t=1;if(a.length===3)t=Math.sign(wh(a[2]));const k=lu(v,vs(q),t);return k<0?mE(4):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rg(x);for(const v of q?vs(q):[ex(x)]){const t=ct(v);if(iE(t))return t;s+=t}}return s},
LEFT:a=>eg(a,1),RIGHT:a=>eg(a,0),
LEN:a=>{const t=ct(ex(a[0]));return iE(t)?t:t.length},
DATE:a=>{const y=wh(a[0]),m=wh(a[1]),d=wh(a[2]);if(y<1900||y>9999)return mE(5);const o=y*12+m-1,w=o/12|0,s=Date.UTC(w,o-w*12,1)/864e5+d-1+25569;return s<61||s>2958465?mE(5):s},
YEAR:a=>pa(a,0),MONTH:a=>pa(a,1),DAY:a=>pa(a,2)};
function ex(n){
if('v'in n)return n.v;if('c'in n)return rd(n.c[0],n.c[1]);if('w'in n)return mE(1);if('n'in n)return mE(3);
if('u'in n){const v=ex(n.x);if(n.u==='+')return v;const x=cn(v);if(iE(x))return x;return n.u==='%'?x/100:x===0?0:-x}
if('f'in n){const h=FT[n.f];return h?h(n.y):mE(3)}
const o=n.b,L=ex(n.p),R=ex(n.q);
if(o==='&'){const s=ct(L);if(iE(s))return s;const t=ct(R);return iE(t)?t:s+t}
if('<=>'.includes(o[0])){if(iE(L))return L;if(iE(R))return R;const d=cv(L,R);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
const x=cn(L);if(iE(x))return x;const y=cn(R);if(iE(y))return y;
if(o==='+')return fi(x+y);if(o==='-')return fi(x-y);if(o==='*')return fi(x*y);
if(o==='/')return y===0?mE(0):fi(x/y);
if(x===0&&y===0)return mE(5);if(x===0&&y<0)return mE(0);
const p=x**y;return p!==p?mE(5):fi(p)}
const fo=v=>iE(v)?v.err:isB(v)?(v?'TRUE':'FALSE'):isS(v)?JSON.stringify(v):v||'0';
return fs.map(x=>x.s+'\t'+fo(rd(x.c,x.r))+'\n').join('')}
for(const id of F.readdirSync(IN)){const p=OUT+'/'+id;F.mkdirSync(p,{recursive:true});F.writeFileSync(p+'/values.txt',book(F.readFileSync(IN+'/'+id+'/workbook.txt','utf8')))}
