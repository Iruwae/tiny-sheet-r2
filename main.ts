import{readFileSync as rf,writeFileSync as wf,mkdirSync as md,readdirSync as rd}from'node:fs';
let I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
let L,F,Z,C,RX=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)$/,tr=Math.trunc;
let q=(a,b)=>{a=a??(typeof b=='number'?0:typeof b=='string'?'':false);b=b??(typeof a=='number'?0:typeof a=='string'?'':false);if(typeof a!=typeof b)return typeof a=='number'||typeof a=='string'&&typeof b=='boolean'?-1:1;if(typeof a=='number')return a<b?-1:a>b?1:0;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a==b?0:a?1:-1};
let X=v=>v&&v.e?h.E(v.e):Array.isArray(v)?h.E('#VALUE!'):v;
let RC=s=>[s.charCodeAt(0)-65,+s.slice(1)];
let h={
E:c=>{throw c},
N:v=>{if(v==null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return+v;if(v&&v.e)throw v.e;if(Array.isArray(v))throw '#VALUE!';let m=RX.exec(v.trim());if(!m)throw '#VALUE!';return+m[1]*(m[2]?0.01:1)},
T:v=>v==null?'':typeof v=='string'?v:typeof v=='number'?String(Number(v.toPrecision(15))):typeof v=='boolean'?v?'TRUE':'FALSE':v&&v.e?h.E(v.e):h.E('#VALUE!'),
B:v=>typeof v=='boolean'?v:typeof v=='number'?v!=0:v==null?false:v&&v.e?h.E(v.e):typeof v=='string'?((v=v.toLowerCase())=='true'?true:v=='false'?false:h.E('#VALUE!')):h.E('#VALUE!'),
O:(a,b,o)=>{if(o=='&')return h.T(a)+h.T(b);a=h.N(a);b=h.N(b);let r;if(o=='+')r=a+b;else if(o=='-')r=a-b;else if(o=='*')r=a*b;else if(o=='/')r=b?a/b:h.E('#DIV/0!');else{if(!a&&!b)throw '#NUM!';if(!a&&b<0)throw '#DIV/0!';r=Math.pow(a,b);if(isNaN(r))throw '#NUM!'}if(!isFinite(r))throw '#NUM!';return r},
C:(a,b,o)=>{a=X(a);b=X(b);let d=q(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0},
U:(x,n)=>{x=h.N(x);return n==1?x===0?0:-x:x/100},
F:(c,t,f)=>{c=h.B(c);return c?t():f()},
A:(m,...a)=>{let s=0,n=0,i=1/0,j=-1/0;for(let x of a){if(Array.isArray(x)){for(let v of x){if(v&&v.e)throw v.e;if(typeof v!='number')continue;s+=v;n++;if(v<i)i=v;if(v>j)j=v}}else{let v=h.N(x);s+=v;n++;if(v<i)i=v;if(v>j)j=v}}if(m==0){if(!isFinite(s))throw '#NUM!';return s}if(m==1){if(!n)throw '#DIV/0!';let r=s/n;if(!isFinite(r))throw '#NUM!';return r}return m==2?n?i:0:n?j:0},
CT:(...a)=>{let n=0;for(let t of a){let x;try{x=t()}catch(_){continue}if(Array.isArray(x)){for(let v of x)if(typeof v=='number')n++}else if(typeof x=='number'||typeof x=='boolean')n++;else if(typeof x=='string'&&RX.exec(x.trim()))n++}return n},
CC:(...a)=>{let s='';for(let x of a){if(Array.isArray(x)){for(let v of x)s+=h.T(v)}else s+=h.T(x)}return s},
K:(v,l,y,w)=>{let r=-1;for(let i=0;i<l.length;i+=w||1){let c=l[i];if(c==null||c&&c.e||typeof c!=typeof v)continue;let d=q(c,v);if(!y){if(!d)return i}else if(y>0){if(d>0)break;r=i}else{if(d<0)break;r=i}}return r},
TB:(m,v,t,a,b)=>{if(m==1){t=t();if(!Array.isArray(t))throw '#VALUE!';let r=tr(h.N(a())),c=b===undefined?1:tr(h.N(b()));if(b===undefined&&t.h==1&&t.w>1){c=r;r=1}if(r<1||c<1)throw '#VALUE!';if(r>t.h||c>t.w)throw '#REF!';return t[(r-1)*t.w+c-1]}v=X(v);if(v==null)throw '#N/A';t=t();if(!Array.isArray(t))throw '#VALUE!';if(m==2){let y=Math.sign(tr(h.N(b())));if(t.h>1&&t.w>1)throw '#N/A';let r=h.K(v,t,y);if(r<0)throw '#N/A';return r+1}let c=tr(h.N(a())),p=h.B(b());if(c<1)throw '#VALUE!';if(c>t.w)throw '#REF!';let r=h.K(v,t,p?1:0,t.w);if(r<0)throw '#N/A';return t[r+c-1]},
Q:(k,v,n)=>{v=h.T(v);n=n===undefined?1:tr(h.N(n));if(n<0)throw '#VALUE!';return k?n?v.slice(-n):'':v.slice(0,n)},
J:v=>h.T(v).length,
D:(y,m,d)=>{y=tr(h.N(y));m=tr(h.N(m));d=tr(h.N(d));if(y<1900||y>9999)throw '#NUM!';let s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)throw '#NUM!';return s},
Y:(n,s)=>{s=Math.floor(h.N(s));if(s<61||s>2958465)throw '#NUM!';let d=new Date((s-25569)*864e5);return n==0?d.getUTCFullYear():n==1?d.getUTCMonth()+1:d.getUTCDate()},
G:r=>g(r),
R:s=>{let p=s.split(':'),a=RC(p[0]),b=RC(p[1]||p[0]),x=Math.min(a[0],b[0]),y=Math.min(a[1],b[1]),u=Math.max(a[0],b[0]),v=Math.max(a[1],b[1]),o=[];o.w=u-x+1;o.h=v-y+1;for(let j=y;j<=v;j++)for(let i=x;i<=u;i++)o.push(g(String.fromCharCode(65+i)+j));return o}
};
function g(r){if(r in Z)return Z[r];let f=F[r];if(!f)return L[r]??null;if(C.has(r))return{e:'#CIRC!'};let v;try{v=f(h)}catch(c){v={e:typeof c=='string'?c:'#VALUE!'}}Z[r]=v==null?0:v;return Z[r]}
let fmt=v=>typeof v=='number'?String(v||0):typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.e;
let T,P,RF,FR=t=>/^\$?[A-Za-z]\$?[0-9]+$/i.test(t),NR=t=>t.replace(/\$/g,'').toUpperCase();
let TK=s=>{let a=[],r=/\s*(\$?[A-Za-z]\$?\d+(?![A-Za-z0-9])|\d*\.?\d+|"(?:[^"]|"")*"|\w+|<=|>=|<>|[()&+\-*/^%,:=$<>])/y,n;while(n=r.exec(s))a.push(n[1]);return a};
let pk=()=>T[P],nx=()=>T[P++];
let BP=o=>'1112334456'['=<>&+-*/^%'.indexOf(o[0])]|0;
let ex=r=>{let t=nx(),l=nud(t);for(;;){let o=pk(),b=o&&BP(o);if(b==null||b<=r)return l;P++;if(o=='%'){l=`h.U(${l},2)`;continue}l=`h.${'=<>'.includes(o[0])?'C':'O'}(${l},${ex(b)},'${o}')`}return l};
let nud=t=>{if(t=='('){let l=ex(0);nx();return l}if(t[0]=='"')return JSON.stringify(t.slice(1,-1).replace(/""/g,'"'));if(t[0]>='.'&&t[0]<='9')return t;if(t=='-')return `h.U(${ex(6)},1)`;if(t=='+')return ex(6);let U=t.toUpperCase();if(U=='TRUE')return 'true';if(U=='FALSE')return 'false';if(FR(t)){let r=NR(t);if(pk()==':'){P++;RF.push(r+':'+NR(nx()));return V0}RF.push(r);return `h.G('${r}')`}if(pk()=='('){P++;let n=U,args=[];if(pk()!=')')for(;;){args.push(g2(n,args.length));if(pk()!=',')break;P++}nx();return call(n,args)}return `h.E('#NAME?')`};
let g2=(n,i)=>{let s=P,j=ex(0),rk=/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(n)||(n=='VLOOKUP'||n=='MATCH')&&i==1||n=='INDEX'&&i==0;if(!rk)return j;let a=s,b=P;while(T[a]=='('&&T[b-1]==')'){a++;b--}if(b-a==1&&FR(T[a]))return `h.R('${NR(T[a])}')`;if(b-a==3&&FR(T[a])&&T[a+1]==':'&&FR(T[a+2]))return `h.R('${NR(T[a])}:${NR(T[a+2])}')`;return j};
let V0=`h.E('#VALUE!')`;
let DT='SUM A 0 0 99|AVERAGE A 1 0 99|MIN A 2 0 99|MAX A 3 0 99|CONCAT CC - 0 99|LEFT Q 0 1 2|RIGHT Q 1 1 2|LEN J - 1 1|DATE D - 3 3|YEAR Y 0 1 1|MONTH Y 1 1 1|DAY Y 2 1 1';
let DM={};for(let e2 of DT.split('|')){let p=e2.split(' ');DM[p[0]]=p.slice(1)}
let call=(n,a)=>{if(Object.hasOwn(DM,n)){let p=DM[n];if(a.length<+p[2]||a.length>+p[3])return V0;return `h.${p[0]}(${p[1]=='-'?'':p[1]+','}${a})`}if(n=='COUNT')return `h.CT(${a.map(x=>'()=>'+x)})`;if(n=='IF')return a.length<2||a.length>3?V0:`h.F(${a[0]},()=>${a[1]},()=>${a[2]||'false'})`;if(n=='VLOOKUP')return a.length<3||a.length>4?V0:`h.TB(0,${a[0]},()=>${a[1]},()=>${a[2]},()=>${a[3]||'true'})`;if(n=='INDEX')return a.length<2||a.length>3?V0:`h.TB(1,0,()=>${a[0]},()=>${a[1]}${a[2]?`,()=>${a[2]}`:''})`;if(n=='MATCH')return a.length<2||a.length>3?V0:`h.TB(2,${a[0]},()=>${a[1]},0,()=>${a[2]||'1'})`;return `h.E('#NAME?')`};
let cmp2=s=>{RF=[];T=TK(s);P=0;try{let j=ex(0);return[new Function('h','return('+j+')'),RF]}catch(_){return[()=>{throw '#VALUE!'},[]]}};
for(let id of rd(I)){L={};F={};Z={};C=new Set();let S={},refs=[];
for(let ln of rf(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let y=ln.split('\t'),r=y[0],v=y[1];if(v[0]=='='){let z=cmp2(v.slice(1));F[r]=z[0];S[r]=z[1];refs.push(r)}else L[r]=v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(v)?+v:v}
let G2={};
for(let r of refs){let es=new Set();for(let x of S[r]){let y=x.split(':');if(y[1]){let p=RC(y[0]),q2=RC(y[1]),a=Math.min(p[0],q2[0]),b=Math.max(p[0],q2[0]),c2=Math.min(p[1],q2[1]),d=Math.max(p[1],q2[1]);for(let f2 of refs){let z=RC(f2);if(z[0]>=a&&z[0]<=b&&z[1]>=c2&&z[1]<=d)es.add(f2)}}else if(y[0] in F)es.add(y[0])}G2[r]=[...es]}
for(let r of refs){let s={},st=[...G2[r]];while(st.length){let n=st.pop();if(n==r){C.add(r);break}if(s[n])continue;s[n]=1;st.push(...G2[n])}}
md(O+'/'+id,{recursive:true});wf(O+'/'+id+'/values.txt',refs.map(r=>r+'\t'+fmt(g(r))).join('\n')+'\n')}
