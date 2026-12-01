import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E0={e:'#DIV/0!'},E1={e:'#VALUE!'},E2={e:'#REF!'},E3={e:'#NAME?'},E4={e:'#N/A'},E5={e:'#NUM!'},E6={e:'#CIRC!'},isE=v=>!!v?.e,fl=Math.floor,th=v=>{if(isE(v))throw v;return v};
const TOK=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){const ts=[...src.matchAll(TOK)];let i=0;const op=v=>ts[i]?.[5]==v,P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},S=[],Q=[];
const base=()=>{const t=ts[i++]||[];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1)];if(t[3]){const s=t[3].replaceAll('$',''),[p,q]=s.split(':').map(at);if(q==null){const r=['r',p[0],p[1]];S.push(r);return r}const g=['g',p[0],p[1],q[0],q[1]];Q.push(g);return g}if(t[4]){const w=t[4].toUpperCase();if(op('(')){i++;const a=[];while(!op(')')&&ts[i]){a.push(ex(1));if(op(','))i++}i++;return['f',w,a]}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['x']}if(t[5]=='('){const e=ex(1);i++;return e}return['x']};
const prim=()=>{let s=1;while(op('-')){s=-s;i++}let a=base();while(op('%')){i++;a=['p',a]}return s<0?['u','-',a]:a};
const ex=p=>{let a=prim(),o;while((o=ts[i]?.[5])&&P[o]>=p){i++;a=['b',o,a,ex(P[o]+1)]}return a};
const a=ex(1);a.S=S;a.Q=Q;return a}
const EM=Date.UTC(1899,11,30),D=864e5;
function workbook(text){const cells=[];
for(const line of text.trim().split('\n')){const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,ref};if(s[0]=='=')x.a=parse(s.slice(1));else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s&&!isNaN(+s)?+s:s;cells[r*32+c]=x}
const Fs=cells.filter(x=>x&&x.a);
for(const f of Fs){f.e=[];for(const t of f.a.S){const g=cells[t[2]*32+t[1]];if(g&&g.a)f.e.push(g)}for(const r of f.a.Q)for(const g of Fs)if(g.c>=r[1]&&g.c<=r[3]&&g.r>=r[2]&&g.r<=r[4])f.e.push(g)}
const cyc=(f,t,s)=>f.e.some(w=>w==t||!s.has(w)&&s.add(w)&&cyc(w,t,s));
for(const f of Fs)if(cyc(f,f,new Set([f])))f.y=1;
const NRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(isE(v))return v;if(typeof v=='boolean')return v?1:0;const m=NRE.exec(v);return m==null?E1:m[2]=='%'?+m[1]/100:+m[1]};
const toT=v=>{if(typeof v=='string')return v;if(v==null)return'';if(isE(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return+v.toPrecision(15)+''};
const toB=v=>{if(typeof v=='boolean')return v;if(isE(v))return v;if(v==null)return false;if(typeof v=='number')return v!=0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:E1};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{a??=typeof b=='number'?0:typeof b=='string'?'':false;b??=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const ty=(a,b)=>a!=null&&b!=null&&!isE(a)&&!isE(b)&&rk(a)==rk(b);
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const fin=x=>isFinite(x)?x:E5,W=(a,i)=>Math.trunc(th(toN(ev(a[i])))),RQ=a=>th(rc(a)??E1);
const get=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.y)return E6;if(x.v==undefined)try{x.v=ev(x.a)??0}catch(e){x.v=isE(e)?e:E1}return x.v};
const all=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of all(q)){th(v);if(typeof v=='number')o.push(v)}}else o.push(th(toN(ev(n))))}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!ty(x,v))continue;const o=ord(x,v);if(t==0&&o==0)return k;if(t!=0&&(t==1?o<=0:o>=0))f=k;else if(t!=0)break}return f};
const sm=x=>x.reduce((s,y)=>s+y,0);
const agg=(a,k)=>{const x=nums(a);if(k==0)return fin(sm(x));if(k==1)return x.length?fin(sm(x)/x.length):E0;let m=x.length?x[0]:0;for(const y of x)if(k==2?y<m:y>m)m=y;return m};
const side=(a,l)=>{const t=th(toT(ev(a[0]))),n=a.length==2?W(a,1):1;if(n<0)return E1;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{let n=th(toN(ev(a[0])));n=fl(n);if(n<61||n>2958465)return E5;const t=new Date(EM+n*D);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const F={SUM:a=>agg(a,0),AVERAGE:a=>agg(a,1),MIN:a=>agg(a,2),MAX:a=>agg(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of all(q))if(typeof v=='number')n++}else{let v;try{v=ev(x)}catch(e){continue}if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!isE(toN(v)))n++}}return n},
IF:a=>{const c=th(toB(ev(a[0])));return c?ev(a[1]):ev(a[2])},
VLOOKUP:a=>{const v=th(ev(a[0]));if(v==null)return E4;const q=RQ(a[1]),c=W(a,2),p=a.length==4?th(toB(ev(a[3]))):true;if(c<1)return E1;if(c>q[3]-q[1]+1)return E2;q[3]=q[1];const k=look(v,all(q),p?1:0);return k<0?E4:get(q[1]+c-1,q[2]+k)},
INDEX:a=>{const q=RQ(a[0]);let r=W(a,1),c=1;if(a.length==3)c=W(a,2);if(r<1||c<1)return E1;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E2;return get(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const v=th(ev(a[0]));if(v==null)return E4;const q=RQ(a[1]);let t=1;if(a.length==3)t=Math.sign(W(a,2));if(q[2]!=q[4]&&q[1]!=q[3])return E4;const k=look(v,all(q),t);return k<0?E4:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?all(q):[ev(x)])s+=th(toT(v))}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>th(toT(ev(a[0]))).length,
DATE:a=>{const y=W(a,0),m=W(a,1),d=W(a,2);if(y<1900||y>9999)return E5;const t=y*12+m-1,yy=fl(t/12),mo=t-yy*12,s=(Date.UTC(yy,mo,1)-EM)/D+d-1;return s>=61&&s<=2958465?s:E5},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function bn(op,A,B){const a=A();if(isE(a))return a;const b=B();if(isE(b))return b;if(op=='&')return toT(a)+toT(b);if('<=>'.includes(op[0])){const o=ord(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=th(toN(a)),y=th(toN(b));if(op=='/')return y==0?E0:fin(x/y);if(op!='^')return fin(op=='+'?x+y:op=='-'?x-y:x*y);if(x==0&&y==0)return E5;if(x==0&&y<0)return E0;const p=Math.pow(x,y);return isNaN(p)?E5:fin(p)}
function ev(n){switch(n[0]){case'l':return n[1];case'r':return get(n[1],n[2]);case'g':return E1;case'x':return E3;case'u':{const x=th(toN(ev(n[2])));return x==0?0:-x}case'p':{const x=th(toN(ev(n[1])));return x/100}case'f':{const f=F[n[1]];return f?f(n[2]):E3}case'b':return bn(n[1],()=>ev(n[2]),()=>ev(n[3]))}}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?'"'+v+'"':''+v;
return Fs.map(x=>`${x.ref}\t${fmt(get(x.c,x.r))}\n`).join('')}
for(const id of readdirSync(I)){const p=O+'/'+id;mkdirSync(p,{recursive:true});writeFileSync(p+'/values.txt',workbook(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
