// Tiny spreadsheet evaluator.
import{readdirSync as L,readFileSync as R,writeFileSync as W,mkdirSync as K}from'node:fs';
const A=process.env.MAKEFUN_INPUT_DIR??'/input',B=process.env.MAKEFUN_OUTPUT_DIR??'/output',G=Math.floor;
const $v='#VALUE!',$n='#NUM!',$d='#DIV/0!',$a='#N/A',$r='#REF!',$m='#NAME?',$c='#CIRC!';
const e=c=>{throw c},f=x=>Number.isFinite(x)?x:e($n),tr=Math.trunc;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function k(s){let o=[],a=0,m;while(a<s.length){T.lastIndex=a;m=T.exec(s);if(!m)break;a=T.lastIndex;let i=1;while(m[i]===undefined)i++;o.push(i==1?[0,+m[1]]:i==2?[0,m[2].slice(1,-1).replaceAll('""','"')]:i==3?[1,m[3].replaceAll('$','')]:i==4?[2,m[4].toUpperCase()]:[3,m[5]])}return o}
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){let t=k(s),n=0;const o=v=>t[n]&&t[n][0]==3&&t[n][1]==v,x=v=>{if(!o(v))throw 0;n++},B=(p,q)=>()=>{let a=p();while(t[n]&&t[n][0]==3&&q.includes(t[n][1]))a=[4,t[n++][1],a,p()];return a};function q(){let v=t[n++];if(!v)throw 0;if(v[0]==0)return[0,v[1]];if(v[0]==1){let p=v[1].split(':'),a=C(p[0]),b=p.length>1?C(p[1]):a;return p.length==1?[1,a[0],a[1]]:[2,a[0]<b[0]?a[0]:b[0],a[1]<b[1]?a[1]:b[1],a[0]>b[0]?a[0]:b[0],a[1]>b[1]?a[1]:b[1]]}if(v[0]==2){if(o('(')){n++;let g=[];if(!o(')')){g.push(z());while(o(',')){n++;g.push(z())}}x(')');return[5,v[1],g]}return v[1]=='TRUE'||v[1]=='FALSE'?[0,v[1]=='TRUE']:[6,v[1]]}if(v[1]=='('){let a=z();x(')');return a}throw 0}function u(){return o('-')||o('+')?[7,t[n++][1],u()]:q()}function w(){let a=u();while(o('%')){n++;a=[8,a]}return a}const z=B(B(B(B(B(w,'^'),'*/'),'+-'),'&'),'= <> < > <= >=');let r=z();if(t[n])throw 0;return r}
function U(y,m,d){y-=m<=2?1:0;let a=G(y/400),b=y-a*400;return a*146097+b*365+G(b/4)-G(b/100)+G((153*(m+(m>2?-3:9))+2)/5)+d-1-719468}
function V(z){z+=719468;let a=G(z/146097),b=z-a*146097,y=G((b-G(b/1460)+G(b/36524)-G(b/146096))/365),c=b-(365*y+G(y/4)-G(y/100)),p=G((5*c+2)/153),d=c-G((153*p+2)/5)+1,m=p+(p<10?3:-9);return[y+a*400+(m<=2?1:0),m,d]}
const H=U(1899,12,30);
function c(s){return s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
const Y=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function S(t){let a=[];
for(let l of t.split('\n')){if(!l)continue;let b=l.indexOf('\t'),y=/^([A-Z])([1-9]\d{0,2})$/.exec(l.slice(0,b));a.push({n:y[0],c:y[1].charCodeAt(0)-64,w:+y[2],t:l.slice(b+1)})}
let m=new Map();
for(let x of a){x.o=x.t[0]=='=';if(x.o)x.a=P(x.t.slice(1));if(!x.o)x.v=c(x.t);m.set(x.w*32+x.c,x)}
let F=[...m.values()].filter(x=>x.o),d=new Map();
function g(n,o){if(n[0]==1){let x=m.get(n[2]*32+n[1]);if(x&&x.o)o.add(x)}else if(n[0]==2){for(let x of F)if(x.c>=n[1]&&x.c<=n[3]&&x.w>=n[2]&&x.w<=n[4])o.add(x)}else if(n[0]==4){g(n[2],o);g(n[3],o)}else if(n[0]>6)g(n[n[0]==7?2:1],o);else if(n[0]==5)for(let v of n[2])g(v,o)}
for(let x of F){let o=new Set();g(x.a,o);d.set(x,o)}
let q=new Set();
for(let x of F){let s=new Set([x]),p=[x];while(p.length){let v=p.pop();for(let z of d.get(v))if(z==x){q.add(x);p=[];break}else if(!s.has(z)){s.add(z);p.push(z)}}}
function Z(c,w){let x=m.get(w*32+c);if(!x)return null;if(!x.o)return x.v;if(q.has(x))e($c);x.v??=(v=>v===null?0:v)(ev(x.a));return x.v}
function u(v){let g=typeof v=='string'?Y.exec(v):null;return typeof v=='number'?v:v===null?0:typeof v=='boolean'?(v?1:0):g?g[2]=='%'?+g[1]/100:+g[1]:e($v)}
function z(n){return n===0?'0':String(Number(n.toPrecision(15)))}
function x(v){return typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):z(v)}
function b(v){return typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:e($v)}
const _=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bv=v=>typeof v=='number'?0:typeof v=='string'?'':false;
function o(a,b){if(a===null)a=b===null?0:bv(b);if(b===null)b=bv(a);let r=_(a),s=_(b);if(r!=s)return r<s?-1:1;if(r==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a<b?-1:a>b?1:0}
function h(a,b){return a!==null&&b!==null&&_(a)==_(b)}
function l(v,a,t){let f=-1;for(let k=0;k<a.length;k++){let x=a[k];if(!h(x,v))continue;let d=o(x,v);if(t==0){if(d==0)return k}else if(t==1?d<=0:d>=0)f=k;else break}return f}
function r(n){return n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null}
function O(q,s){let o=[];for(let w=q[2];w<=q[4];w++)for(let c=q[1];c<=q[3];c++){try{o.push(Z(c,w))}catch(y){if(s)o.push(null);else throw y}}return o}
function n(a){let o=[];for(let x of a){let q=r(x);if(q)o.push(...O(q).filter(v=>typeof v=='number'));else o.push(u(ev(x)))}return o}
function p(a,b,c){return a.length>=b&&a.length<=c}
function D(a,l){if(!p(a,1,2))e($v);let t=x(ev(a[0]));let n=a.length==2?tr(u(ev(a[1]))):1;if(n<0)e($v);return l?t.slice(0,n):n==0?'':t.slice(-n)}
function j(a,k){if(!p(a,1,1))e($v);let n=G(u(ev(a[0])));if(n<61||n>2958465)e($n);return V(n+H)[k]}
const J=Object.create(null);
function ag(a,k){let s=n(a),t=0;for(let v of s)t+=v;return k==0?f(t):k==1?s.length?f(t/s.length):e($d):s.length?Math[k==2?'min':'max'](...s):0}
J.SUM=a=>ag(a,0);J.AVERAGE=a=>ag(a,1);J.MIN=a=>ag(a,2);J.MAX=a=>ag(a,3);
J.COUNT=a=>{let n=0;for(let x of a){let q=r(x);if(q){for(let v of O(q,1))if(typeof v=='number')n++;continue}try{let v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean')n++;else if(typeof v=='string'&&Y.test(v))n++}catch{}}return n};
J.IF=a=>{if(!p(a,2,3))e($v);let c=b(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false};
J.VLOOKUP=a=>{if(!p(a,3,4))e($v);let v=ev(a[0]);if(v===null)e($a);let q=r(a[1]);if(!q)e($v);let s=tr(u(ev(a[2]))),t=a.length==4?b(ev(a[3])):true;if(s<1)e($v);if(s>q[3]-q[1]+1)e($r);let k=l(v,O([2,q[1],q[2],q[1],q[4]],1),t?1:0);if(k<0)e($a);return Z(q[1]+s-1,q[2]+k)};
J.INDEX=a=>{if(!p(a,2,3))e($v);let q=r(a[0]);if(!q)e($v);let s=tr(u(ev(a[1]))),t=1;if(a.length==3)t=tr(u(ev(a[2])));else if(q[2]==q[4]&&q[3]>q[1]){t=s;s=1}if(s<1||t<1)e($v);if(s>q[4]-q[2]+1||t>q[3]-q[1]+1)e($r);return Z(q[1]+t-1,q[2]+s-1)};
J.MATCH=a=>{if(!p(a,2,3))e($v);let v=ev(a[0]);if(v===null)e($a);let q=r(a[1]);if(!q)e($v);let t=1;if(a.length==3)t=Math.sign(tr(u(ev(a[2]))));if(q[2]!=q[4]&&q[1]!=q[3])e($a);let k=l(v,O(q,1),t);return k<0?e($a):k+1};
J.CONCAT=a=>{let s='';for(let y of a){let q=r(y);for(let v of q?O(q):[ev(y)])s+=x(v)}return s};
J.LEFT=a=>D(a,true);J.RIGHT=a=>D(a,false);
J.LEN=a=>{if(!p(a,1,1))e($v);return x(ev(a[0])).length};
J.DATE=a=>{if(!p(a,3,3))e($v);let y=a.map(v=>tr(u(ev(v))));if(y[0]<1900||y[0]>9999)e($n);let m=y[0]*12+y[1]-1,s=G(m/12),t=U(s,m-s*12+1,1)+y[2]-1-H;if(t<61||t>2958465)e($n);return t};
J.YEAR=a=>j(a,0);J.MONTH=a=>j(a,1);J.DAY=a=>j(a,2);
function ev(n){switch(n[0]){case 0:return n[1];case 1:return Z(n[1],n[2]);case 2:e($v);case 6:e($m);case 7:{let v=ev(n[2]);if(n[1]=='+')return v;let x=u(v);return x===0?0:-x}case 8:return u(ev(n[1]))/100;case 5:{let v=J[n[1]];if(v===undefined)e($m);return v(n[2])}case 4:{let a=ev(n[2]),b;try{b=ev(n[3])}catch(y){if('+-*/^'.includes(n[1]))u(a);throw y}return N(n[1],a,b)}}}
function N(k,a,b){if(k=='&')return x(a)+x(b);if('= <> < > <= >='.includes(k)){let v=o(a,b);return k=='='?v==0:k=='<>'?v!=0:k=='<'?v<0:k=='>'?v>0:k=='<='?v<=0:v>=0}let s=u(a),t=u(b);if(k=='+')return f(s+t);if(k=='-')return f(s-t);if(k=='*')return f(s*t);if(k=='/')return t==0?e($d):f(s/t);if(s==0&&t==0)e($n);if(s==0&&t<0)e($d);let p=Math.pow(s,t);if(Number.isNaN(p))e($n);return f(p)}
function Q(v){return typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v)}
let s=[];for(let x of a){if(!x.o)continue;try{s.push(x.n+'\t'+Q(Z(x.c,x.w)))}catch(y){s.push(x.n+'\t'+y)}}return s.length?s.join('\n')+'\n':''}
for(let d of L(A).sort()){K(B+'/'+d,{recursive:true});W(B+'/'+d+'/values.txt',S(R(A+'/'+d+'/workbook.txt','utf8')))}
