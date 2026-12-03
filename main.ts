import*as fs from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const T=Date.UTC(1899,11,30);
const A=["#N/A"],V=["#VALUE!"],R=["#REF!"],M=["#NUM!"],H=["#DIV/0!"],Y=["#NAME?"],G=["#CIRC!"];
const Z=v=>Array.isArray(v)&&typeof v[0]=="string";
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let ts,i,m;
const U=v=>v===+v?v:v===null?0:Z(v)?v:typeof v=="boolean"?+v:(m=N.exec(v))?m[2]?+m[1]/100:+m[1]:V;
const W=v=>v===v+""?v:v===null?"":Z(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":""+(+v.toPrecision(15));
const B=v=>typeof v=="boolean"?v:Z(v)?v:v===null?false:+v===v?v!==0:(v=v.toUpperCase())=="TRUE"?true:v=="FALSE"?false:V;
const K=v=>v===+v?0:typeof v=="string"?1:2;
const C=(a,b)=>{if(a===null)a=typeof b=="number"?0:typeof b=="string"?"":false;if(b===null)b=typeof a=="number"?0:typeof a=="string"?"":false;let r=K(a),s=K(b);if(r!==s)return r<s?-1:1;if(r==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const tu=a=>(x=>Z(x)?x:Math.trunc(x))(U(ev(a)));
const fi=x=>isFinite(x)?x:M;
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tk=s=>{let o=[],a=0,h;X.lastIndex=0;while(a<s.length){if(!(h=X.exec(s)))break;a=X.lastIndex;o.push(h[1]?[0,+h[1]]:h[2]?[0,h[2].slice(1,-1).replaceAll('""','"')]:h[3]?[2,h[3].replaceAll("$","")]:h[4]?[3,h[4].toUpperCase()]:[4,h[5]])}return o};
const io=v=>ts[i]&&ts[i][0]==4&&ts[i][1]==v;
const cf=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const pr=()=>{let t=ts[i++];if(!t)throw 0;if(t[0]==0)return[0,t[1]];if(t[0]==2){let p=t[1].split(":");if(p.length==1)return[1,p[0].charCodeAt(0)-64,+p[0].slice(1)];let a=cf(p[0]),b=cf(p[1]),g=Math.min,j=Math.max;return[2,g(a[0],b[0]),g(a[1],b[1]),j(a[0],b[0]),j(a[1],b[1])]}if(t[0]==3){if(io("(")){i++;let A=[];while(!io(")")){A.push(P(0));if(io(","))i++}if(!io(")"))throw 0;i++;return[6,t[1],A]}if(t[1]=="TRUE"||t[1]=="FALSE")return[0,t[1]=="TRUE"];return[3,t[1]]}if(t[1]=="("){let e=P(0);if(!io(")"))throw 0;i++;return e}throw 0};
const un=()=>io("-")||io("+")?[4,ts[i++][1],un()]:pr();
const pc=()=>{let a=un();while(io("%"))a=[5,a],i++;return a};
const P=p=>{let a=pc(),o,q;while(ts[i]&&ts[i][0]==4&&((q="=<>".includes((o=ts[i][1])[0])?1:o=="&"?2:o=="+"||o=="-"?3:o=="*"||o=="/"?4:o=="^"?5:0)>p)){i++,a=[7,o,a,P(q)]}return a};
const pf=s=>(ts=tk(s),i=0,P(0));
function ev(n){if(!n)return V;let k=n[0];if(k==0)return n[1];if(k==1)return cv(n[1],n[2]);if(k==2||k==3)return k==2?V:Y;if(k==4){let v=ev(n[2]);if(n[1]=="+")return v;let x=U(v);return Z(x)?x:-x||0}if(k==5){let x=U(ev(n[1]));return Z(x)?x:x/100}if(k==6){let f=F[n[1]];return f?f(n[2]):Y}return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){if(o=="&"){let s=W(a),t=W(b);return Z(s)?s:Z(t)?t:s+t}if(o.includes("=")||o=="<>"||o=="<"||o==">"){if(Z(a))return a;if(Z(b))return b;let c=C(a,b);return{"=":c==0,"<>":c!=0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[o]}let x=U(a),y=U(b);if(Z(x))return x;if(Z(y))return y;if(o=="/")return y==0?H:fi(x/y);if(o!="^")return fi(o=="+"?x+y:o=="-"?x-y:x*y);if(!x&&!y)return M;if(!x&&y<0)return H;let p=Math.pow(x,y);return p!=p?M:fi(p)}
const rc=n=>!n?null:n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null;
const cs=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||Z(x)||K(x)!=K(v))continue;let o=C(x,v);if(t==0?o==0:t==1?o<=0:o>=0){if(t==0)return k;f=k}else if(t)break}return f};
const ns=a=>{let o=[];for(let q of a){let r=rc(q);if(r)for(let v of cs(r)){if(Z(v))return v;v===+v&&o.push(v)}else{let v=U(ev(q));if(Z(v))return v;o.push(v)}}return o};
const sd=(a,l)=>{let t=W(ev(a[0]));if(Z(t))return t;let m=a[1]?tu(a[1]):1;if(Z(m))return m;if(m<0)return V;return l?t.slice(0,m):t.slice(t.length-m)};
const pt=(a,k)=>{let n=U(ev(a[0]));if(Z(n))return n;n=Math.floor(n);if(n<61||n>2958465)return M;let s=new Date(T+n*864e5).toISOString();return[+s.slice(0,4),+s.slice(5,7),+s.slice(8,10)][k]};
const sm=(a,f)=>(x=>Z(x)?x:f(x))(ns(a));
const F={
SUM(a){return sm(a,x=>fi(x.reduce((s,v)=>s+v,0)))},
AVERAGE(a){return sm(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):H)},
MIN(a){return sm(a,x=>x.length?Math.min(...x):0)},
MAX(a){return sm(a,x=>x.length?Math.max(...x):0)},
COUNT(a){let t=0;for(let q of a){let r=rc(q);if(r){for(let v of cs(r))if(v===+v)t++}else{let v=ev(q);if(v===+v||typeof v=="boolean")t++;else if(typeof v=="string"&&!Z(U(v)))t++}}return t},
IF(a){let c=B(ev(a[0]));if(Z(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP(a){let v=ev(a[0]),q=rc(a[1]);if(Z(v))return v;if(v===null)return A;if(!q)return V;let c=tu(a[2]);if(Z(c))return c;let p=a[3]?B(ev(a[3])):true;if(Z(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;let k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:cv(q[0]+c-1,q[1]+k)},
INDEX(a){let q=rc(a[0]);if(!q)return V;let r=tu(a[1]);if(Z(r))return r;let c=a[2]?tu(a[2]):q[1]==q[3]&&q[2]>q[0]?r:1;if(Z(c))return c;if(!a[2]&&q[1]==q[3]&&q[2]>q[0])r=1;if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return cv(q[0]+c-1,q[1]+r-1)},
MATCH(a){let v=ev(a[0]),q=rc(a[1]);if(Z(v))return v;if(v===null)return A;if(!q)return V;let t=1;if(a[2]){t=tu(a[2]);if(Z(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;let k=lk(v,cs(q),t);return k<0?A:k+1},
CONCAT(a){let s="";for(let q of a){let r=rc(q);for(let v of r?cs(r):[ev(q)]){let t=W(v);if(Z(t))return t;s+=t}}return s},
LEFT(a){return sd(a,1)},
RIGHT(a){return sd(a,0)},
LEN(a){let t=W(ev(a[0]));return Z(t)?t:t.length},
DATE(a){if(a.length!=3)return V;let p=a.map(tu);for(let x of p)if(Z(x))return x;if(p[0]<1900||p[0]>9999)return M;let n=p[0]*12+p[1]-1,y=Math.floor(n/12),s=(Date.UTC(y,n-y*12,1)+(p[2]-1)*864e5-T)/864e5;return s<61||s>2958465?M:s},
YEAR(a){return pt(a,0)},
MONTH(a){return pt(a,1)},
DAY(a){return pt(a,2)}};
let at,fm,ci;
function cv(c,r){let x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.v!==undefined)return x.v;if(ci.has(x))return G;ci.add(x);if((x.v=ev(x.a))===null)x.v=0;ci.delete(x);return x.v}
for(let id of fs.readdirSync(I).sort()){at=new Map();fm=[];ci=new Set();for(let l of fs.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n")){if(!l)continue;let y=l.split("\t"),s=y[1],x={c:y[0].charCodeAt(0)-64,r:+y[0].slice(1),f:s[0]=="=",ref:y[0]};if(x.f){x.a=pf(s.slice(1));fm.push(x)}else x.v=s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;at.set(x.r*32+x.c,x)}let o="",p=O+"/"+id;for(let x of fm){let v=cv(x.c,x.r);o+=x.ref+"\t"+(Z(v)?v[0]:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):""+v)+"\n"}fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+"/values.txt",o)}
