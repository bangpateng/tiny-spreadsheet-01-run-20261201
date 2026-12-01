import fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const[e1,e2,e3,e4,e5,e6,e7]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const J=v=>v&&v.e;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|([<>][=>]?|[-+*/^&=<>%(),]))/g;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){let t=[...s.matchAll(T)],i=0,rf=[];
const o=v=>t[i]?.[5]==v;
const b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=[7,t[i++][5],a,n()];return a};
const p=()=>{let k=t[i++];if(k[1])return[0,+k[1]];if(k[2])return[0,k[2].slice(1,-1).replaceAll('""','"')];if(k[3]){let[a,q]=k[3].replaceAll('$','').split(':').map(A),nd=q==undefined?[1,a[0],a[1]]:[2,Math.min(a[0],q[0]),Math.min(a[1],q[1]),Math.max(a[0],q[0]),Math.max(a[1],q[1])];rf.push(nd);return nd}if(k[4]){let w=k[4].toUpperCase();if(o('(')){i++;let a=[];while(!o(')')){a.push(g());if(o(','))i++}i++;return[3,w,a]}return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[4,w]}if(k[5]=='('){let e=g();i++;return e}};
const u=()=>{let a=o('-')||o('+')?[5,t[i++][5],u()]:p();while(o('%')){i++;a=[6,a]}return a};
let g=u;for(let x of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])g=b(g,x);
return[g(),rf]}
function W(text){let M={},R=[];
for(let l of text.split('\n')){if(!l)continue;let[r,s]=l.split('\t'),[c,d]=A(r),x={c,r:d};
if(s[0]=='='){;[x.a,x.rf]=parse(s.slice(1));R.push(r)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[d*32+c]=x}
let S=Object.values(M).filter(x=>x.a);
for(let f of S){let o=new Set();for(let s of f.rf){if(s[0]==1){let g=M[s[2]*32+s[1]];if(g?.a)o.add(g)}else for(let g of S)if(g.c>=s[1]&&g.c<=s[3]&&g.r>=s[2]&&g.r<=s[4])o.add(g)}f.d=o}
for(let f of S){let s=new Set([f]),st=[f];while(st.length){let x=st.pop();for(let y of x.d){if(y==f)f.g=1;else if(!s.has(y)){s.add(y);st.push(y)}}}}
const X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>{if(typeof v=='string'){let m=X.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:e2}return typeof v=='number'?v:v==null?0:v.e?v:v?1:0};
const t=v=>typeof v=='string'?v:v==null?'':v.e?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+Number(v.toPrecision(15));
const u=v=>typeof v=='boolean'?v:v?.e?v:v==null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:e2;
const r=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const N2=(v,w)=>v==null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const O=(a,b)=>{a=N2(a,b);b=N2(b,a);let x=r(a),y=r(b);if(x!=y)return x<y?-1:1;if(x==1){let u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a<b?-1:a>b?1:0};
const h=x=>Number.isFinite(x)?x:e6;
const z=v=>v?.e?v:Math.trunc(v);
const g=(c,d)=>{let x=M[d*32+c];if(x==undefined)return null;if(!x.a)return x.v;if(x.g)return e7;if(x.v==undefined)x.v=ev(x.a)??0;return x.v};
const q=n=>{let s=n.slice(1);return n[0]==2?s:n[0]==1?s.concat(s):null};
const l=y=>{let o=[];for(let d=y[1];d<=y[3];d++)for(let c=y[0];c<=y[2];c++)o.push(g(c,d));return o};
const it=(a,f)=>{for(let z of a){let Q=q(z);for(let v of Q!=null?l(Q):[ev(z)]){let r=f(v,Q?0:1);if(r)return r}}};
const m=a=>{let o=[];return it(a,(v,w)=>{if(w)v=n(v);if(J(v))return v;if(typeof v=='number')o.push(v)})||o};
const lk=(v,L,T)=>{let f=-1,k=0;for(let x of L){if(x!=null&&!J(x)&&!J(v)&&r(x)==r(v)){let o=O(x,v);if(T==0){if(o==0)return k}else if(T==1?o<=0:o>=0)f=k;else break}k++}return f};
const ag=(a,k)=>{let x=m(a);if(J(x))return x;if(k<2){let s=0;for(let v of x)s+=v;return k?x.length?h(s/x.length):e1:h(s)}let s=x.length?x[0]:0;for(let v of x)if(k==2?v<s:v>s)s=v;return s};
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const FN={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT(a){let c=0;it(a,(v,w)=>{if(typeof v=='number')c++;else if(w&&(typeof v=='boolean'||typeof v=='string'&&!J(n(v))))c++});return c},
IF(a){let c=u(ev(a[0]));if(J(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP(a){let v=ev(a[0]);if(J(v))return v;if(v==null)return e5;let Q=q(a[1]);if(Q==null)return e2;let c=z(n(ev(a[2])));if(J(c))return c;let p=a.length==4?u(ev(a[3])):true;if(J(p))return p;if(c<1)return e2;if(c>Q[2]-Q[0]+1)return e3;let k=lk(v,l([Q[0],Q[1],Q[0],Q[3]]),p?1:0);if(k<0)return e5;return g(Q[0]+c-1,Q[1]+k)},
INDEX(a){let Q=q(a[0]);if(Q==null)return e2;let d=z(n(ev(a[1])));if(J(d))return d;let c=1;if(a.length==3){c=z(n(ev(a[2])));if(J(c))return c}else if(Q[1]==Q[3]&&Q[2]>Q[0]){c=d;d=1}return d<1||c<1?e2:d>Q[3]-Q[1]+1||c>Q[2]-Q[0]+1?e3:g(Q[0]+c-1,Q[1]+d-1)},
MATCH(a){let v=ev(a[0]);if(J(v))return v;if(v==null)return e5;let Q=q(a[1]);if(Q==null)return e2;let w=1;if(a.length==3){w=z(n(ev(a[2])));if(J(w))return w;w=Math.sign(w)}if(Q[1]!=Q[3]&&Q[0]!=Q[2])return e5;let k=lk(v,l(Q),w);return k<0?e5:k+1},
CONCAT(a){let s='';let e=it(a,v=>{let w=t(v);if(J(w))return w;s+=w});return e||s},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN(a){let w=t(ev(a[0]));return J(w)?w:w.length},
DATE(a){let p=a.map(x=>z(n(ev(x))));for(let v of p)if(J(v))return v;if(p[0]<1900||p[0]>9999)return e6;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(s<61||s>2958465)return e6;return s},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2)};
function side(a,left){let w=t(ev(a[0]));if(J(w))return w;let v=a.length==2?z(n(ev(a[1]))):1;if(J(v))return v;if(v<0)return e2;return left?w.slice(0,v):v==0?'':w.slice(-v)}
function part(a,k){let v=n(ev(a[0]));if(J(v))return v;v|=0;if(v<61||v>2958465)return e6;let d=new Date((v-25569)*864e5);return k?k-1?d.getUTCDate():d.getUTCMonth()+1:d.getUTCFullYear()}
function ev(N){switch(N[0]){
case 0:return N[1];
case 1:return g(N[1],N[2]);
case 2:return e2;
case 4:return e4;
case 5:{let v=ev(N[2]);if(N[1]=='+')return v;let x=n(v);return J(x)?x:x==0?0:-x}
case 6:{let x=n(ev(N[1]));return J(x)?x:x/100}
case 3:{let f=FN[N[1]],r=AR[N[1]];if(f==undefined)return e4;if(r&&(N[2].length<(r/10|0)||N[2].length>r%10))return e2;return f(N[2])}
case 7:return bi(N[1],ev(N[2]),ev(N[3]))}
throw 0}
function bi(op,a,b){if(op=='&'){let s=t(a);if(J(s))return s;let w=t(b);return J(w)?w:s+w}
if('+-*/^'.includes(op)){let x=n(a);if(J(x))return x;let y=n(b);if(J(y))return y;if(op=='/')return y==0?e1:h(x/y);if(op!='^')return h(op=='+'?x+y:op=='-'?x-y:x*y);if(x==0&&y==0)return e6;if(x==0&&y<0)return e1;return h(Math.pow(x,y))}
if(J(a))return a;if(J(b))return b;let c=O(a,b);return op=='='?c==0:op=='<>'?c!=0:op=='<'?c<0:op=='>'?c>0:op=='<='?c<=0:c>=0}
const fmt=v=>v?.e||(typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':v||0+'');
return R.map(r=>r+'\t'+fmt(g(...A(r)))+'\n').join('')}
for(let id of fs.readdirSync(I).sort()){let o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
