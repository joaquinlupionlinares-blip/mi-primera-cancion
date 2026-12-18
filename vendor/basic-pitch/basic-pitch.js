var I$=Object.create;var Pd=Object.defineProperty;var N$=Object.getOwnPropertyDescriptor;var v$=Object.getOwnPropertyNames;var k$=Object.getPrototypeOf,E$=Object.prototype.hasOwnProperty;var ar=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},kt=(r,t)=>{for(var e in t)Pd(r,e,{get:t[e],enumerable:!0})},$$=(r,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of v$(t))!E$.call(r,n)&&n!==e&&Pd(r,n,{get:()=>t[n],enumerable:!(o=N$(t,n))||o.enumerable});return r};var Ld=(r,t,e)=>(e=r!=null?I$(k$(r)):{},$$(t||!r||!r.__esModule?Pd(e,"default",{value:r,enumerable:!0}):e,r));var ob=ar((CU,rb)=>{rb.exports=Ht;var ir=null;try{ir=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function Ht(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}Ht.prototype.__isLong__;Object.defineProperty(Ht.prototype,"__isLong__",{value:!0});function ze(r){return(r&&r.__isLong__)===!0}Ht.isLong=ze;var Ky={},Xy={};function ja(r,t){var e,o,n;return t?(r>>>=0,(n=0<=r&&r<256)&&(o=Xy[r],o)?o:(e=qt(r,(r|0)<0?-1:0,!0),n&&(Xy[r]=e),e)):(r|=0,(n=-128<=r&&r<128)&&(o=Ky[r],o)?o:(e=qt(r,r<0?-1:0,!1),n&&(Ky[r]=e),e))}Ht.fromInt=ja;function pr(r,t){if(isNaN(r))return t?Xa:lr;if(t){if(r<0)return Xa;if(r>=Qy)return eb}else{if(r<=-Yy)return Ge;if(r+1>=Yy)return tb}return r<0?pr(-r,t).neg():qt(r%fp|0,r/fp|0,t)}Ht.fromNumber=pr;function qt(r,t,e){return new Ht(r,t,e)}Ht.fromBits=qt;var fu=Math.pow;function Xd(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return lr;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return Xd(r.substring(1),t,e).neg();for(var n=pr(fu(e,8)),s=lr,a=0;a<r.length;a+=8){var i=Math.min(8,r.length-a),p=parseInt(r.substring(a,a+i),e);if(i<8){var l=pr(fu(e,i));s=s.mul(l).add(pr(p))}else s=s.mul(n),s=s.add(pr(p))}return s.unsigned=t,s}Ht.fromString=Xd;function vr(r,t){return typeof r=="number"?pr(r,t):typeof r=="string"?Xd(r,t):qt(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}Ht.fromValue=vr;var jy=65536,i2=1<<24,fp=jy*jy,Qy=fp*fp,Yy=Qy/2,Zy=ja(i2),lr=ja(0);Ht.ZERO=lr;var Xa=ja(0,!0);Ht.UZERO=Xa;var mp=ja(1);Ht.ONE=mp;var Jy=ja(1,!0);Ht.UONE=Jy;var Kd=ja(-1);Ht.NEG_ONE=Kd;var tb=qt(-1,2147483647,!1);Ht.MAX_VALUE=tb;var eb=qt(-1,-1,!0);Ht.MAX_UNSIGNED_VALUE=eb;var Ge=qt(0,-2147483648,!1);Ht.MIN_VALUE=Ge;var tt=Ht.prototype;tt.toInt=function(){return this.unsigned?this.low>>>0:this.low};tt.toNumber=function(){return this.unsigned?(this.high>>>0)*fp+(this.low>>>0):this.high*fp+(this.low>>>0)};tt.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Ge)){var e=pr(t),o=this.div(e),n=o.mul(e).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=pr(fu(t,6),this.unsigned),a=this,i="";;){var p=a.div(s),l=a.sub(p.mul(s)).toInt()>>>0,c=l.toString(t);if(a=p,a.isZero())return c+i;for(;c.length<6;)c="0"+c;i=""+c+i}};tt.getHighBits=function(){return this.high};tt.getHighBitsUnsigned=function(){return this.high>>>0};tt.getLowBits=function(){return this.low};tt.getLowBitsUnsigned=function(){return this.low>>>0};tt.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Ge)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};tt.isZero=function(){return this.high===0&&this.low===0};tt.eqz=tt.isZero;tt.isNegative=function(){return!this.unsigned&&this.high<0};tt.isPositive=function(){return this.unsigned||this.high>=0};tt.isOdd=function(){return(this.low&1)===1};tt.isEven=function(){return(this.low&1)===0};tt.equals=function(t){return ze(t)||(t=vr(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};tt.eq=tt.equals;tt.notEquals=function(t){return!this.eq(t)};tt.neq=tt.notEquals;tt.ne=tt.notEquals;tt.lessThan=function(t){return this.comp(t)<0};tt.lt=tt.lessThan;tt.lessThanOrEqual=function(t){return this.comp(t)<=0};tt.lte=tt.lessThanOrEqual;tt.le=tt.lessThanOrEqual;tt.greaterThan=function(t){return this.comp(t)>0};tt.gt=tt.greaterThan;tt.greaterThanOrEqual=function(t){return this.comp(t)>=0};tt.gte=tt.greaterThanOrEqual;tt.ge=tt.greaterThanOrEqual;tt.compare=function(t){if(ze(t)||(t=vr(t)),this.eq(t))return 0;var e=this.isNegative(),o=t.isNegative();return e&&!o?-1:!e&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};tt.comp=tt.compare;tt.negate=function(){return!this.unsigned&&this.eq(Ge)?Ge:this.not().add(mp)};tt.neg=tt.negate;tt.add=function(t){ze(t)||(t=vr(t));var e=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,a=t.high>>>16,i=t.high&65535,p=t.low>>>16,l=t.low&65535,c=0,u=0,m=0,f=0;return f+=s+l,m+=f>>>16,f&=65535,m+=n+p,u+=m>>>16,m&=65535,u+=o+i,c+=u>>>16,u&=65535,c+=e+a,c&=65535,qt(m<<16|f,c<<16|u,this.unsigned)};tt.subtract=function(t){return ze(t)||(t=vr(t)),this.add(t.neg())};tt.sub=tt.subtract;tt.multiply=function(t){if(this.isZero())return lr;if(ze(t)||(t=vr(t)),ir){var e=ir.mul(this.low,this.high,t.low,t.high);return qt(e,ir.get_high(),this.unsigned)}if(t.isZero())return lr;if(this.eq(Ge))return t.isOdd()?Ge:lr;if(t.eq(Ge))return this.isOdd()?Ge:lr;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(Zy)&&t.lt(Zy))return pr(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,a=this.low&65535,i=t.high>>>16,p=t.high&65535,l=t.low>>>16,c=t.low&65535,u=0,m=0,f=0,d=0;return d+=a*c,f+=d>>>16,d&=65535,f+=s*c,m+=f>>>16,f&=65535,f+=a*l,m+=f>>>16,f&=65535,m+=n*c,u+=m>>>16,m&=65535,m+=s*l,u+=m>>>16,m&=65535,m+=a*p,u+=m>>>16,m&=65535,u+=o*c+n*l+s*p+a*i,u&=65535,qt(f<<16|d,u<<16|m,this.unsigned)};tt.mul=tt.multiply;tt.divide=function(t){if(ze(t)||(t=vr(t)),t.isZero())throw Error("division by zero");if(ir){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?ir.div_u:ir.div_s)(this.low,this.high,t.low,t.high);return qt(e,ir.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Xa:lr;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return Xa;if(t.gt(this.shru(1)))return Jy;s=Xa}else{if(this.eq(Ge)){if(t.eq(mp)||t.eq(Kd))return Ge;if(t.eq(Ge))return mp;var a=this.shr(1);return o=a.div(t).shl(1),o.eq(lr)?t.isNegative()?mp:Kd:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq(Ge))return this.unsigned?Xa:lr;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=lr}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var i=Math.ceil(Math.log(o)/Math.LN2),p=i<=48?1:fu(2,i-48),l=pr(o),c=l.mul(t);c.isNegative()||c.gt(n);)o-=p,l=pr(o,this.unsigned),c=l.mul(t);l.isZero()&&(l=mp),s=s.add(l),n=n.sub(c)}return s};tt.div=tt.divide;tt.modulo=function(t){if(ze(t)||(t=vr(t)),ir){var e=(this.unsigned?ir.rem_u:ir.rem_s)(this.low,this.high,t.low,t.high);return qt(e,ir.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};tt.mod=tt.modulo;tt.rem=tt.modulo;tt.not=function(){return qt(~this.low,~this.high,this.unsigned)};tt.and=function(t){return ze(t)||(t=vr(t)),qt(this.low&t.low,this.high&t.high,this.unsigned)};tt.or=function(t){return ze(t)||(t=vr(t)),qt(this.low|t.low,this.high|t.high,this.unsigned)};tt.xor=function(t){return ze(t)||(t=vr(t)),qt(this.low^t.low,this.high^t.high,this.unsigned)};tt.shiftLeft=function(t){return ze(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?qt(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):qt(0,this.low<<t-32,this.unsigned)};tt.shl=tt.shiftLeft;tt.shiftRight=function(t){return ze(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?qt(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):qt(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};tt.shr=tt.shiftRight;tt.shiftRightUnsigned=function(t){if(ze(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var o=this.low;return qt(o>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?qt(e,0,this.unsigned):qt(e>>>t-32,0,this.unsigned)};tt.shru=tt.shiftRightUnsigned;tt.shr_u=tt.shiftRightUnsigned;tt.toSigned=function(){return this.unsigned?qt(this.low,this.high,!1):this};tt.toUnsigned=function(){return this.unsigned?this:qt(this.low,this.high,!0)};tt.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};tt.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};tt.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};Ht.fromBytes=function(t,e,o){return o?Ht.fromBytesLE(t,e):Ht.fromBytesBE(t,e)};Ht.fromBytesLE=function(t,e){return new Ht(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};Ht.fromBytesBE=function(t,e){return new Ht(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});var Lb=ar(()=>{});var Mb=ar(()=>{});var w0=ar((T0,hg)=>{(function(r,t,e){function o(i){var p=this,l=a();p.next=function(){var c=2091639*p.s0+p.c*23283064365386963e-26;return p.s0=p.s1,p.s1=p.s2,p.s2=c-(p.c=c|0)},p.c=1,p.s0=l(" "),p.s1=l(" "),p.s2=l(" "),p.s0-=l(i),p.s0<0&&(p.s0+=1),p.s1-=l(i),p.s1<0&&(p.s1+=1),p.s2-=l(i),p.s2<0&&(p.s2+=1),l=null}function n(i,p){return p.c=i.c,p.s0=i.s0,p.s1=i.s1,p.s2=i.s2,p}function s(i,p){var l=new o(i),c=p&&p.state,u=l.next;return u.int32=function(){return l.next()*4294967296|0},u.double=function(){return u()+(u()*2097152|0)*11102230246251565e-32},u.quick=u,c&&(typeof c=="object"&&n(c,l),u.state=function(){return n(l,{})}),u}function a(){var i=4022871197,p=function(l){l=String(l);for(var c=0;c<l.length;c++){i+=l.charCodeAt(c);var u=.02519603282416938*i;i=u>>>0,u-=i,u*=i,i=u>>>0,u-=i,i+=u*4294967296}return(i>>>0)*23283064365386963e-26};return p}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(T0,typeof hg=="object"&&hg,typeof define=="function"&&define)});var I0=ar((S0,gg)=>{(function(r,t,e){function o(a){var i=this,p="";i.x=0,i.y=0,i.z=0,i.w=0,i.next=function(){var c=i.x^i.x<<11;return i.x=i.y,i.y=i.z,i.z=i.w,i.w^=i.w>>>19^c^c>>>8},a===(a|0)?i.x=a:p+=a;for(var l=0;l<p.length+64;l++)i.x^=p.charCodeAt(l)|0,i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i}function s(a,i){var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(typeof l=="object"&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(S0,typeof gg=="object"&&gg,typeof define=="function"&&define)});var v0=ar((N0,xg)=>{(function(r,t,e){function o(a){var i=this,p="";i.next=function(){var c=i.x^i.x>>>2;return i.x=i.y,i.y=i.z,i.z=i.w,i.w=i.v,(i.d=i.d+362437|0)+(i.v=i.v^i.v<<4^(c^c<<1))|0},i.x=0,i.y=0,i.z=0,i.w=0,i.v=0,a===(a|0)?i.x=a:p+=a;for(var l=0;l<p.length+64;l++)i.x^=p.charCodeAt(l)|0,l==p.length&&(i.d=i.x<<10^i.x>>>4),i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i.v=a.v,i.d=a.d,i}function s(a,i){var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(typeof l=="object"&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(N0,typeof xg=="object"&&xg,typeof define=="function"&&define)});var E0=ar((k0,yg)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var l=i.x,c=i.i,u,m,f;return u=l[c],u^=u>>>7,m=u^u<<24,u=l[c+1&7],m^=u^u>>>10,u=l[c+3&7],m^=u^u>>>3,u=l[c+4&7],m^=u^u<<7,u=l[c+7&7],u=u^u<<13,m^=u^u<<9,l[c]=m,i.i=c+1&7,m};function p(l,c){var u,m,f=[];if(c===(c|0))m=f[0]=c;else for(c=""+c,u=0;u<c.length;++u)f[u&7]=f[u&7]<<15^c.charCodeAt(u)+f[u+1&7]<<13;for(;f.length<8;)f.push(0);for(u=0;u<8&&f[u]===0;++u);for(u==8?m=f[7]=-1:m=f[u],l.x=f,l.i=0,u=256;u>0;--u)l.next()}p(i,a)}function n(a,i){return i.x=a.x.slice(),i.i=a.i,i}function s(a,i){a==null&&(a=+new Date);var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(l.x&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(k0,typeof yg=="object"&&yg,typeof define=="function"&&define)});var R0=ar(($0,bg)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var l=i.w,c=i.X,u=i.i,m,f;return i.w=l=l+1640531527|0,f=c[u+34&127],m=c[u=u+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=c[u]=f^m,i.i=u,f+(l^l>>>16)|0};function p(l,c){var u,m,f,d,h,g=[],x=128;for(c===(c|0)?(m=c,c=null):(c=c+"\0",m=0,x=Math.max(x,c.length)),f=0,d=-32;d<x;++d)c&&(m^=c.charCodeAt((d+32)%c.length)),d===0&&(h=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,d>=0&&(h=h+1640531527|0,u=g[d&127]^=m+h,f=u==0?f+1:0);for(f>=128&&(g[(c&&c.length||0)&127]=-1),f=127,d=512;d>0;--d)m=g[f+34&127],u=g[f=f+1&127],m^=m<<13,u^=u<<17,m^=m>>>15,u^=u>>>12,g[f]=m^u;l.w=h,l.X=g,l.i=f}p(i,a)}function n(a,i){return i.i=a.i,i.w=a.w,i.X=a.X.slice(),i}function s(a,i){a==null&&(a=+new Date);var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(l.X&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})($0,typeof bg=="object"&&bg,typeof define=="function"&&define)});var D0=ar((A0,Cg)=>{(function(r,t,e){function o(a){var i=this,p="";i.next=function(){var c=i.b,u=i.c,m=i.d,f=i.a;return c=c<<25^c>>>7^u,u=u-m|0,m=m<<24^m>>>8^f,f=f-c|0,i.b=c=c<<20^c>>>12^u,i.c=u=u-m|0,i.d=m<<16^u>>>16^f,i.a=f-c|0},i.a=0,i.b=0,i.c=-1640531527,i.d=1367130551,a===Math.floor(a)?(i.a=a/4294967296|0,i.b=a|0):p+=a;for(var l=0;l<p.length+20;l++)i.b^=p.charCodeAt(l)|0,i.next()}function n(a,i){return i.a=a.a,i.b=a.b,i.c=a.c,i.d=a.d,i}function s(a,i){var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(typeof l=="object"&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(A0,typeof Cg=="object"&&Cg,typeof define=="function"&&define)});var F0=ar(()=>{});var O0=ar((_0,Bu)=>{(function(r,t,e){var o=256,n=6,s=52,a="random",i=e.pow(o,n),p=e.pow(2,s),l=p*2,c=o-1,u;function m(w,S,k){var $=[];S=S==!0?{entropy:!0}:S||{};var A=g(h(S.entropy?[w,b(t)]:w==null?x():w,3),$),D=new f($),_=function(){for(var O=D.g(n),L=i,M=0;O<p;)O=(O+M)*o,L*=o,M=D.g(1);for(;O>=l;)O/=2,L/=2,M>>>=1;return(O+M)/L};return _.int32=function(){return D.g(4)|0},_.quick=function(){return D.g(4)/4294967296},_.double=_,g(b(D.S),t),(S.pass||k||function(O,L,M,B){return B&&(B.S&&d(B,D),O.state=function(){return d(D,{})}),M?(e[a]=O,L):O})(_,A,"global"in S?S.global:this==e,S.state)}function f(w){var S,k=w.length,$=this,A=0,D=$.i=$.j=0,_=$.S=[];for(k||(w=[k++]);A<o;)_[A]=A++;for(A=0;A<o;A++)_[A]=_[D=c&D+w[A%k]+(S=_[A])],_[D]=S;($.g=function(O){for(var L,M=0,B=$.i,G=$.j,V=$.S;O--;)L=V[B=c&B+1],M=M*o+V[c&(V[B]=V[G=c&G+L])+(V[G]=L)];return $.i=B,$.j=G,M})(o)}function d(w,S){return S.i=w.i,S.j=w.j,S.S=w.S.slice(),S}function h(w,S){var k=[],$=typeof w,A;if(S&&$=="object")for(A in w)try{k.push(h(w[A],S-1))}catch{}return k.length?k:$=="string"?w:w+"\0"}function g(w,S){for(var k=w+"",$,A=0;A<k.length;)S[c&A]=c&($^=S[c&A]*19)+k.charCodeAt(A++);return b(S)}function x(){try{var w;return u&&(w=u.randomBytes)?w=w(o):(w=new Uint8Array(o),(r.crypto||r.msCrypto).getRandomValues(w)),b(w)}catch{var S=r.navigator,k=S&&S.plugins;return[+new Date,r,k,r.screen,b(t)]}}function b(w){return String.fromCharCode.apply(0,w)}if(g(e.random(),t),typeof Bu=="object"&&Bu.exports){Bu.exports=m;try{u=F0()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+a]=m})(typeof self!="undefined"?self:_0,[],Math)});var Tg=ar((Ert,P0)=>{var NF=w0(),vF=I0(),kF=v0(),EF=E0(),$F=R0(),RF=D0(),Ii=O0();Ii.alea=NF;Ii.xor128=vF;Ii.xorwow=kF;Ii.xorshift7=EF;Ii.xor4096=$F;Ii.tychei=RF;P0.exports=Ii});var $d={};kt($d,{Abs:()=>is,Acos:()=>Ho,Acosh:()=>qo,AdadeltaOptimizer:()=>qn,AdagradOptimizer:()=>Kn,AdamOptimizer:()=>Xn,AdamaxOptimizer:()=>jn,Add:()=>ho,AddN:()=>ps,All:()=>tp,Any:()=>ep,ArgMax:()=>ls,ArgMin:()=>cs,Asin:()=>Ko,Asinh:()=>Xo,Atan:()=>jo,Atan2:()=>Zo,Atanh:()=>Yo,AvgPool:()=>us,AvgPool3D:()=>ms,AvgPool3DGrad:()=>sl,AvgPoolGrad:()=>nl,BatchMatMul:()=>fs,BatchToSpaceND:()=>ds,Bincount:()=>hs,BroadcastArgs:()=>gs,BroadcastTo:()=>Y$,Cast:()=>go,Ceil:()=>Qo,ClipByValue:()=>Jo,Complex:()=>xs,ComplexAbs:()=>ys,Concat:()=>bs,Conv2D:()=>Cs,Conv2DBackpropFilter:()=>Ts,Conv2DBackpropInput:()=>ws,Conv3D:()=>Ss,Conv3DBackpropFilterV2:()=>al,Conv3DBackpropInputV2:()=>Is,Cos:()=>Ns,Cosh:()=>tn,CropAndResize:()=>Es,Cumprod:()=>vs,Cumsum:()=>ks,DataStorage:()=>Wo,DenseBincount:()=>$s,DepthToSpace:()=>Rs,DepthwiseConv2dNative:()=>As,DepthwiseConv2dNativeBackpropFilter:()=>Ds,DepthwiseConv2dNativeBackpropInput:()=>Fs,Diag:()=>_s,Dilation2D:()=>Os,Dilation2DBackpropFilter:()=>uu,Dilation2DBackpropInput:()=>cu,ENV:()=>lu,Einsum:()=>Ps,Elu:()=>Ls,EluGrad:()=>il,Environment:()=>Ji,Equal:()=>rn,Erf:()=>Ms,Exp:()=>Bs,ExpandDims:()=>Vs,Expm1:()=>on,FFT:()=>rp,Fill:()=>Gs,FlipLeftRight:()=>zs,Floor:()=>nn,FloorDiv:()=>sn,FromPixels:()=>pp,FusedBatchNorm:()=>Ws,FusedConv2D:()=>Ln,FusedDepthwiseConv2D:()=>Mn,GatherNd:()=>Hs,GatherV2:()=>Us,GraphModel:()=>kp,Greater:()=>an,GreaterEqual:()=>pn,IFFT:()=>qs,Identity:()=>xo,Imag:()=>Ks,IsFinite:()=>ln,IsInf:()=>cn,IsNan:()=>un,KernelBackend:()=>zr,LRN:()=>op,LRNGrad:()=>pl,LeakyRelu:()=>Xs,Less:()=>mn,LessEqual:()=>fn,LinSpace:()=>js,Log:()=>Ys,Log1p:()=>dn,LogSoftmax:()=>Q$,LogicalAnd:()=>hn,LogicalNot:()=>gn,LogicalOr:()=>xn,LogicalXor:()=>Z$,LowerBound:()=>J$,Max:()=>np,MaxPool:()=>Zs,MaxPool3D:()=>Qs,MaxPool3DGrad:()=>cl,MaxPoolGrad:()=>ll,MaxPoolWithArgmax:()=>Js,Maximum:()=>yn,Mean:()=>ta,Min:()=>sp,Minimum:()=>bn,MirrorPad:()=>ea,Mod:()=>ra,MomentumOptimizer:()=>Yn,Multinomial:()=>oa,Multiply:()=>Cn,Neg:()=>ap,NonMaxSuppressionV3:()=>na,NonMaxSuppressionV4:()=>sa,NonMaxSuppressionV5:()=>aa,NotEqual:()=>Tn,OP_SCOPE_SUFFIX:()=>bu,OneHot:()=>pa,OnesLike:()=>ia,Optimizer:()=>ve,OptimizerConstructors:()=>dr,Pack:()=>la,PadV2:()=>ca,Pool:()=>t2,Pow:()=>ua,Prelu:()=>ma,Prod:()=>fa,RMSPropOptimizer:()=>Zn,RaggedGather:()=>da,RaggedTensorToTensor:()=>ha,Range:()=>ga,Rank:()=>xu,Real:()=>xa,RealDiv:()=>en,Reciprocal:()=>wn,Reduction:()=>Kt,Relu:()=>Sn,Relu6:()=>In,Reshape:()=>ya,ResizeBilinear:()=>Ca,ResizeBilinearGrad:()=>ml,ResizeNearestNeighbor:()=>ba,ResizeNearestNeighborGrad:()=>ul,Reverse:()=>Ta,RotateWithOffset:()=>Ka,Round:()=>Nn,Rsqrt:()=>vn,SGDOptimizer:()=>no,ScatterNd:()=>wa,SearchSorted:()=>Sa,Select:()=>Ia,Selu:()=>kn,Sigmoid:()=>Rn,Sign:()=>$n,Sin:()=>va,Sinh:()=>En,Slice:()=>Na,Softmax:()=>$a,Softplus:()=>An,SpaceToBatchND:()=>ka,SparseFillEmptyRows:()=>Ra,SparseReshape:()=>Aa,SparseSegmentMean:()=>Da,SparseSegmentSum:()=>Fa,SparseToDense:()=>_a,SplitV:()=>Ea,Sqrt:()=>Dn,Square:()=>fl,SquaredDifference:()=>Fn,Step:()=>On,StridedSlice:()=>Oa,StringNGrams:()=>Pa,StringSplit:()=>La,StringToHashBucketFast:()=>Ma,Sub:()=>Ba,Sum:()=>ip,Tan:()=>Va,Tanh:()=>_n,Tensor:()=>Et,TensorBuffer:()=>At,Tile:()=>yo,TopK:()=>Ga,Transform:()=>za,Transpose:()=>bo,Unique:()=>Wa,Unpack:()=>Ua,UnsortedSegmentSum:()=>Ha,UpperBound:()=>e2,Variable:()=>qr,ZerosLike:()=>qa,_FusedMatMul:()=>Pn,abs:()=>oe,acos:()=>$l,acosh:()=>Rl,add:()=>ot,addN:()=>_h,all:()=>Al,any:()=>Dl,argMax:()=>Fl,argMin:()=>_l,asin:()=>Ol,asinh:()=>Pl,atan:()=>Ll,atan2:()=>Ml,atanh:()=>Bl,avgPool:()=>si,avgPool3d:()=>Mh,backend:()=>hR,backend_util:()=>N,basicLSTMCell:()=>Bh,batchNorm:()=>Ar,batchNorm2d:()=>Vh,batchNorm3d:()=>Gh,batchNorm4d:()=>zh,batchToSpaceND:()=>ai,bincount:()=>Vl,booleanMaskAsync:()=>L0,broadcastArgs:()=>Wh,broadcastTo:()=>Dr,broadcast_util:()=>Rr,browser:()=>Nh,buffer:()=>rt,cast:()=>dt,ceil:()=>Gl,clipByValue:()=>zl,clone:()=>Oe,complex:()=>$e,concat:()=>Ot,concat1d:()=>Wl,concat2d:()=>Uh,concat3d:()=>Hh,concat4d:()=>qh,conv1d:()=>Ul,conv2d:()=>_r,conv2dTranspose:()=>Hl,conv3d:()=>Kh,conv3dTranspose:()=>Xh,copyRegisteredKernels:()=>a2,cos:()=>ql,cosh:()=>Kl,cosineWindow:()=>Ip,cumprod:()=>Xl,cumsum:()=>jl,customGrad:()=>Ne,denseBincount:()=>jh,deprecationWarn:()=>Kb,depthToSpace:()=>Yl,depthwiseConv2d:()=>No,deregisterOp:()=>UC,device_util:()=>Co,diag:()=>Yh,dilation2d:()=>Zl,disableDeprecationWarnings:()=>nR,dispose:()=>te,disposeVariables:()=>sR,div:()=>Ct,divNoNan:()=>Ql,dot:()=>Jl,dropout:()=>U0,einsum:()=>Zh,elu:()=>pi,enableDebugMode:()=>oR,enableProdMode:()=>rR,enclosingPowerOfTwo:()=>Uu,engine:()=>$r,env:()=>F,equal:()=>ii,erf:()=>tc,euclideanNorm:()=>ec,exp:()=>Le,expandDims:()=>qe,expm1:()=>rc,eye:()=>oc,fft:()=>$o,fill:()=>Fr,findBackend:()=>fR,findBackendFactory:()=>dR,floor:()=>li,floorDiv:()=>ei,fused:()=>Hu,gather:()=>ci,gatherND:()=>z0,gather_util:()=>vh,getBackend:()=>uR,getGradient:()=>mu,getKernel:()=>cp,getKernelsForBackend:()=>hl,grad:()=>x0,grads:()=>y0,greater:()=>to,greaterEqual:()=>ui,ifft:()=>oo,imag:()=>So,image:()=>_C,inTopKAsync:()=>H0,io:()=>Yr,irfft:()=>Ei,isFinite:()=>nc,isInf:()=>sc,isNaN:()=>ac,keep:()=>Ue,kernel_impls:()=>he,leakyRelu:()=>mi,less:()=>ic,lessEqual:()=>ko,linalg:()=>OC,linspace:()=>Jh,loadGraphModel:()=>bm,loadGraphModelSync:()=>TT,localResponseNormalization:()=>pc,log:()=>ur,log1p:()=>fi,logSigmoid:()=>lc,logSoftmax:()=>cc,logSumExp:()=>hi,logicalAnd:()=>eo,logicalNot:()=>gi,logicalOr:()=>xi,logicalXor:()=>uc,losses:()=>PC,lowerBound:()=>tg,matMul:()=>It,math:()=>Ih,max:()=>tr,maxPool:()=>yi,maxPool3d:()=>eg,maxPoolWithArgmax:()=>rg,maximum:()=>bi,mean:()=>ro,memory:()=>aR,meshgrid:()=>og,min:()=>Hn,minimum:()=>Ci,mirrorPad:()=>mc,mod:()=>fc,moments:()=>ng,movingAverage:()=>M0,mul:()=>X,multiRNNCell:()=>sg,multinomial:()=>ag,neg:()=>fe,nextFrame:()=>tm,norm:()=>Jr,notEqual:()=>Ti,oneHot:()=>Wn,ones:()=>Pr,onesLike:()=>dc,op:()=>I,outerProduct:()=>ig,pad:()=>er,pad1d:()=>pg,pad2d:()=>lg,pad3d:()=>cg,pad4d:()=>ug,pool:()=>hc,pow:()=>cr,prelu:()=>Si,print:()=>Sl,prod:()=>gc,profile:()=>iR,raggedGather:()=>mg,raggedTensorToTensor:()=>fg,rand:()=>dg,randomGamma:()=>wg,randomNormal:()=>xc,randomStandardNormal:()=>Sg,randomUniform:()=>yc,range:()=>Eo,ready:()=>cR,real:()=>Zr,reciprocal:()=>bc,registerBackend:()=>vl,registerGradient:()=>o2,registerKernel:()=>up,registerOp:()=>WC,relu:()=>Lr,relu6:()=>vi,removeBackend:()=>mR,reshape:()=>P,reverse:()=>Ae,reverse1d:()=>Ig,reverse2d:()=>Ng,reverse3d:()=>vg,reverse4d:()=>kg,rfft:()=>Ro,round:()=>ki,rsqrt:()=>Cc,scalar:()=>it,scatterND:()=>B0,scatter_util:()=>Du,searchSorted:()=>Sp,selu:()=>Tc,separableConv2d:()=>wc,serialization:()=>$h,setBackend:()=>lR,setPlatform:()=>gR,setdiff1dAsync:()=>Eg,sigmoid:()=>Je,sign:()=>Sc,signal:()=>Ju,sin:()=>Ic,sinh:()=>Nc,slice:()=>yt,slice1d:()=>$g,slice2d:()=>Rg,slice3d:()=>Ag,slice4d:()=>Dg,slice_util:()=>ie,softmax:()=>vc,softplus:()=>di,spaceToBatchND:()=>wi,sparse:()=>LC,sparseToDense:()=>G0,spectral:()=>FC,split:()=>mr,sqrt:()=>be,square:()=>ne,squaredDifference:()=>$i,squeeze:()=>Ao,stack:()=>de,step:()=>Ri,stridedSlice:()=>kc,string:()=>MC,sub:()=>lt,sum:()=>Nt,sumOutType:()=>Gn,tan:()=>Ec,tanh:()=>Un,tensor:()=>me,tensor1d:()=>Ce,tensor2d:()=>Do,tensor3d:()=>kl,tensor4d:()=>Fg,tensor5d:()=>_g,tensor6d:()=>Og,tensor_util:()=>nh,test_util:()=>Fh,tidy:()=>ht,tile:()=>Or,time:()=>pR,topk:()=>$c,train:()=>IO,transpose:()=>Io,truncatedNormal:()=>Pg,unique:()=>Rc,unregisterGradient:()=>s2,unregisterKernel:()=>n2,unsortedSegmentSum:()=>Ac,unstack:()=>De,upcastType:()=>Zt,upperBound:()=>Lg,util:()=>y,valueAndGrad:()=>b0,valueAndGrads:()=>C0,variable:()=>Mg,variableGrads:()=>Pu,version_converter:()=>wT,version_core:()=>c0,where:()=>He,whereAsync:()=>Dc,zeros:()=>Me,zerosLike:()=>Qt});var Wo=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},zr=class{refCount(t){return Ze("refCount")}incRef(t){return Ze("incRef")}timerAvailable(){return!0}time(t){return Ze("time")}read(t){return Ze("read")}readSync(t){return Ze("readSync")}readToGPU(t,e){return Ze("readToGPU")}numDataIds(){return Ze("numDataIds")}disposeData(t,e){return Ze("disposeData")}write(t,e,o){return Ze("write")}move(t,e,o,n,s){return Ze("move")}memory(){return Ze("memory")}floatPrecision(){return Ze("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return Ze("dispose")}};function Ze(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function Vy(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,iu(r,t,e)}function R$(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,o=0;for(;e>0;)o=Math.random()*e|0,e--,iu(r,e,o),iu(t,e,o)}function ji(r,t,e){return Math.max(r,Math.min(t,e))}function A$(r){return r%2===0?r:r+1}function iu(r,t,e){let o=r[t];r[t]=r[e],r[e]=o}function D$(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function F$(r,t){let e=Math.random();return t*e+(1-e)*r}function _$(r,t){let e=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(t[o]);e+=n*n}return e}function E(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function Mt(r,t,e=""){E(Ve(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function Qe(r){E(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function Ir(r,t=[],e=!1){if(t==null&&(t=[]),Array.isArray(r)||ae(r)&&!e)for(let o=0;o<r.length;++o)Ir(r[o],t,e);else t.push(r);return t}function St(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function O$(r){return r.length===0}function Ve(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function fo(r){return r%1===0}function P$(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function L$(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function M$(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return Vy(t),t}function as(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function B$(r,t=n=>0,e,o=setTimeout){return new Promise((n,s)=>{let a=0,i=()=>{if(r()){n();return}a++;let p=t(a);if(e!=null&&a>=e){s();return}o(i,p)};i()})}function V$(r,t){let e=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=r.slice();return n[o]=t/e,n}function Uo(r,t){let e=t.length;return r=r==null?t.map((o,n)=>n):[].concat(r),E(r.every(o=>o>=-e&&o<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),E(r.every(o=>fo(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?e+o:o)}function Md(r,t){let e=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:Uo(t,r).sort(),a=0;for(let i=0;i<r.length;++i){if(s!=null){if(s[a]===i&&r[i]!==1)throw new Error(`Can't squeeze axis ${i} since its dim '${r[i]}' is not 1`);(s[a]==null||s[a]>i)&&r[i]===1&&(e.push(r[i]),o.push(i)),s[a]<=i&&a++}r[i]!==1&&(e.push(r[i]),o.push(i))}return{newShape:e,keptDims:o}}function Bd(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else throw new Error(`Unknown data type ${r}`);return e}function Vd(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function Gd(r,t){for(let e=0;e<r.length;e++){let o=r[e];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function zd(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function G$(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function ae(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}function pu(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function Wd(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function Nr(r){return typeof r=="string"||r instanceof String}function Gy(r){return typeof r=="boolean"}function zy(r){return typeof r=="number"}function Yi(r){return Array.isArray(r)?Yi(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":zy(r)?"float32":Nr(r)?"string":Gy(r)?"bool":"float32"}function Wr(r){return!!(r&&r.constructor&&r.call&&r.apply)}function Zi(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function Ur(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let o=t-3;o>=0;--o)e[o]=e[o+1]*r[o+1];return e}function Wy(r,t,e,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let a=0;a<s;a++)n[a]=e[r+a]}else{let s=t[0],a=t.slice(1),i=a.reduce((p,l)=>p*l)*(o?2:1);for(let p=0;p<s;p++)n[p]=Wy(r+p*i,a,e,o)}return n}function ss(r,t,e=!1){if(r.length===0)return t[0];let o=r.reduce((n,s)=>n*s)*(e?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return Wy(0,r,t,e)}function tl(r,t){let e=Qi(r,t);for(let o=0;o<e.length;o++)e[o]=1;return e}function Qi(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function z$(r,t){let e=r.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return ss(r,new Float32Array(e));if(t==="int32")return ss(r,new Int32Array(e));if(t==="bool")return ss(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function el(r){r.forEach(t=>{E(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function W$(r,t,e){if(t===0)return 0;if(t===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=e[n]*r[n];return o}function U$(r,t,e){if(t===0)return[];if(t===1)return[r];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/e[n]),r-=o[n]*e[n];return o[o.length-1]=r,o}function rl(r){return r&&r.then&&typeof r.then=="function"}var Uy="tfjsflags",Ji=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=q$,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(F().getBool("IS_TEST")||F().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,o){if(this.flagRegistry[t]={evaluationFn:e,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];F().getBool("IS_TEST")||F().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(rl(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global=="undefined"||typeof this.global.location=="undefined"||typeof this.global.location.search=="undefined")return;let t=this.getQueryParams(this.global.location.search);Uy in t&&t[Uy].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=X$(n,s)})}};function q$(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...o)=>(K$(t,o[0],o[1]),o.join("="))),t}function K$(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function X$(r,t){if(t=t.toLowerCase(),t==="true"||t==="false")return t==="true";if(`${+t}`===t)return+t;throw new Error(`Could not parse value flag value ${t} for flag ${r}.`)}function F(){return lu}var lu=null;function Hy(r){lu=r}var Ud;function Hd(){if(Ud==null){let r;if(typeof window!="undefined")r=window;else if(typeof globalThis!="undefined")r=globalThis;else if(typeof process!="undefined")r=process;else if(typeof self!="undefined")r=self;else throw new Error("Could not find a global object");Ud=r}return Ud}function j$(){let r=Hd();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function ol(r,t){let e=j$();if(e.has(r))return e.get(r);{let o=t();return e.set(r,o),e.get(r)}}var is="Abs",Ho="Acos",qo="Acosh",ho="Add",ps="AddN",tp="All",ep="Any",ls="ArgMax",cs="ArgMin",Ko="Asin",Xo="Asinh",jo="Atan",Yo="Atanh",Zo="Atan2",us="AvgPool",nl="AvgPoolGrad",ms="AvgPool3D",sl="AvgPool3DGrad",fs="BatchMatMul",ds="BatchToSpaceND",hs="Bincount",Y$="BroadcastTo",gs="BroadcastArgs",go="Cast",Qo="Ceil",Jo="ClipByValue",xs="Complex",ys="ComplexAbs",bs="Concat",Cs="Conv2D",Ts="Conv2DBackpropFilter",ws="Conv2DBackpropInput",Ss="Conv3D",al="Conv3DBackpropFilterV2",Is="Conv3DBackpropInputV2",Ns="Cos",tn="Cosh",vs="Cumprod",ks="Cumsum",Es="CropAndResize",$s="DenseBincount",Rs="DepthToSpace",As="DepthwiseConv2dNative",Ds="DepthwiseConv2dNativeBackpropFilter",Fs="DepthwiseConv2dNativeBackpropInput",_s="Diag",Os="Dilation2D",cu="Dilation2DBackpropInput",uu="Dilation2DBackpropFilter",en="RealDiv",Ps="Einsum",Ls="Elu",il="EluGrad",Ms="Erf",rn="Equal",Bs="Exp",Vs="ExpandDims",on="Expm1",rp="FFT",Gs="Fill",zs="FlipLeftRight",nn="Floor",sn="FloorDiv",Ws="FusedBatchNorm",Us="GatherV2",Hs="GatherNd",an="Greater",pn="GreaterEqual",xo="Identity",qs="IFFT",Ks="Imag",ln="IsFinite",cn="IsInf",un="IsNan",Xs="LeakyRelu",mn="Less",fn="LessEqual",js="LinSpace",Ys="Log",dn="Log1p",hn="LogicalAnd",gn="LogicalNot",xn="LogicalOr",Z$="LogicalXor",Q$="LogSoftmax",J$="LowerBound",op="LRN",pl="LRNGrad",np="Max",yn="Maximum",Zs="MaxPool",ll="MaxPoolGrad",Qs="MaxPool3D",cl="MaxPool3DGrad",Js="MaxPoolWithArgmax",ta="Mean",sp="Min",bn="Minimum",ea="MirrorPad",ra="Mod",oa="Multinomial",Cn="Multiply",ap="Neg",Tn="NotEqual",na="NonMaxSuppressionV3",sa="NonMaxSuppressionV4",aa="NonMaxSuppressionV5",ia="OnesLike",pa="OneHot",la="Pack",ca="PadV2",t2="Pool",ua="Pow",ma="Prelu",fa="Prod",da="RaggedGather",ha="RaggedTensorToTensor",ga="Range",xa="Real",wn="Reciprocal",Sn="Relu",ya="Reshape",ba="ResizeNearestNeighbor",ul="ResizeNearestNeighborGrad",Ca="ResizeBilinear",ml="ResizeBilinearGrad",In="Relu6",Ta="Reverse",Nn="Round",vn="Rsqrt",wa="ScatterNd",Sa="SearchSorted",Ia="Select",kn="Selu",Na="Slice",va="Sin",En="Sinh",$n="Sign",Rn="Sigmoid",An="Softplus",Dn="Sqrt",ip="Sum",ka="SpaceToBatchND",Ea="SplitV",$a="Softmax",Ra="SparseFillEmptyRows",Aa="SparseReshape",Da="SparseSegmentMean",Fa="SparseSegmentSum",_a="SparseToDense",Fn="SquaredDifference",fl="Square",Oa="StridedSlice",Pa="StringNGrams",La="StringSplit",Ma="StringToHashBucketFast",Ba="Sub",Va="Tan",_n="Tanh",yo="Tile",Ga="TopK",za="Transform",bo="Transpose",Wa="Unique",Ua="Unpack",Ha="UnsortedSegmentSum",e2="UpperBound",qa="ZerosLike",On="Step",pp="FromPixels",Ka="RotateWithOffset",Pn="_FusedMatMul",Ln="FusedConv2D",Mn="FusedDepthwiseConv2D";function Hr(...r){F().getBool("IS_TEST")||F().getBool("PROD")||console.warn(...r)}function r2(...r){F().getBool("IS_TEST")||F().getBool("PROD")||console.log(...r)}var lp=ol("kernelRegistry",()=>new Map),dl=ol("gradRegistry",()=>new Map);function cp(r,t){let e=qd(r,t);return lp.get(e)}function mu(r){return dl.get(r)}function hl(r){let t=lp.entries(),e=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,a]=n,[i]=s.split("_");i===r&&e.push(a)}return e}function up(r){let{kernelName:t,backendName:e}=r,o=qd(t,e);lp.has(o)&&Hr(`The kernel '${t}' for backend '${e}' is already registered`),lp.set(o,r)}function o2(r){let{kernelName:t}=r;dl.has(t)&&F().getBool("DEBUG")&&Hr(`Overriding the gradient for '${t}'`),dl.set(t,r)}function n2(r,t){let e=qd(r,t);if(!lp.has(e))throw new Error(`The kernel '${r}' for backend '${t}' is not registered`);lp.delete(e)}function s2(r){if(!dl.has(r))throw new Error(`The gradient '${r}' for backend is not registered`);dl.delete(r)}function a2(r,t){hl(r).forEach(o=>{let n=Object.assign({},o,{backendName:t});up(n)})}function qd(r,t){return`${t}_${r}`}var y={};kt(y,{arraysEqual:()=>Ve,assert:()=>E,assertNonNegativeIntegerDimensions:()=>el,assertNonNull:()=>Qe,assertShapesMatch:()=>Mt,bytesFromStringArray:()=>Wd,bytesPerElement:()=>pu,checkConversionForErrors:()=>Gd,clamp:()=>ji,computeStrides:()=>Ur,createScalarValue:()=>f2,createShuffledIndices:()=>M$,decodeString:()=>hp,distSquared:()=>_$,encodeString:()=>Vn,fetch:()=>h2,fingerPrint64:()=>m2,flatten:()=>Ir,getArrayFromDType:()=>Vd,getTypedArrayFromDType:()=>Bd,hasEncodingLoss:()=>G$,hexToLong:()=>gl,indexToLoc:()=>U$,inferDtype:()=>Yi,inferFromImplicitShape:()=>V$,isBoolean:()=>Gy,isFunction:()=>Wr,isInt:()=>fo,isNumber:()=>zy,isPromise:()=>rl,isScalarShape:()=>O$,isString:()=>Nr,isTypedArray:()=>ae,isValidDtype:()=>zd,locToIndex:()=>W$,makeOnesTypedArray:()=>tl,makeZerosNestedTypedArray:()=>z$,makeZerosTypedArray:()=>Qi,nearestDivisor:()=>Zi,nearestLargerEven:()=>A$,now:()=>Qa,parseAxisParam:()=>Uo,randUniform:()=>F$,repeatedTry:()=>B$,rightPad:()=>as,shuffle:()=>Vy,shuffleCombo:()=>R$,sizeFromShape:()=>St,sizeToSquarishShape:()=>L$,squeezeShape:()=>Md,sum:()=>D$,swap:()=>iu,tanh:()=>P$,toNestedArray:()=>ss,toTypedArray:()=>dp});var Yd=Ld(ob());var Za=Yd.default||Yd;function gl(r){return Za.fromString(r,!0,16)}var sb=gl("c3a5c85c97cb3127"),Ya=gl("b492b66fbe98f273"),Ee=gl("9ae16a3b2f90404f");function jd(r){return r.xor(r.shru(47))}function ab(r,t,e){let o=r.slice(t,t+e);return Za.fromBytes(Array.from(o),!0,!0)}function Gt(r,t){return ab(r,t,8)}function nb(r,t){return ab(r,t,4)}function ue(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function Bn(r,t,e=gl("9ddfea08eb382d69")){let o=r.xor(t).mul(e);o=o.xor(o.shru(47));let n=t.xor(o).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function p2(r,t,e,o,n,s){n=n.add(r),s=ue(s.add(n).add(o),21);let a=n;return n=n.add(t),n=n.add(e),s=s.add(ue(n,44)),[n.add(o),s.add(a)]}function du(r,t,e,o){return p2(Gt(r,t),Gt(r,t+8),Gt(r,t+16),Gt(r,t+24),e,o)}function l2(r,t=r.length){if(t>=8){let e=Ee.add(t*2),o=Gt(r,0).add(Ee),n=Gt(r,t-8),s=ue(n,37).mul(e).add(o),a=ue(o,25).add(n).mul(e);return Bn(s,a,e)}if(t>=4){let e=Ee.add(t*2),o=nb(r,0);return Bn(o.shl(3).add(t),nb(r,t-4),e)}if(t>0){let e=r[0],o=r[t>>1],n=r[t-1],s=e+(o<<8),a=t+(n<<2);return jd(Ee.mul(s).xor(sb.mul(a))).mul(Ee)}return Ee}function c2(r,t=r.length){let e=Ee.add(t*2),o=Gt(r,0).mul(Ya),n=Gt(r,8),s=Gt(r,t-8).mul(e),a=Gt(r,t-16).mul(Ee);return Bn(ue(o.add(n),43).add(ue(s,30)).add(a),o.add(ue(n.add(Ee),18)).add(s),e)}function u2(r,t=r.length){let e=Ee.add(t*2),o=Gt(r,0).mul(Ee),n=Gt(r,8),s=Gt(r,t-8).mul(e),a=Gt(r,t-16).mul(Ee),i=ue(o.add(n),43).add(ue(s,30)).add(a),p=Bn(i,o.add(ue(n.add(Ee),18)).add(s),e),l=Gt(r,16).mul(e),c=Gt(r,24),u=i.add(Gt(r,t-32)).mul(e),m=p.add(Gt(r,t-24)).mul(e);return Bn(ue(l.add(c),43).add(ue(u,30)).add(m),l.add(ue(c.add(o),18)).add(u),e)}function m2(r,t=r.length){let e=Za.fromNumber(81,!0);if(t<=32)return t<=16?l2(r,t):c2(r,t);if(t<=64)return u2(r,t);let o=e,n=e.mul(Ya).add(113),s=jd(n.mul(Ee).add(113)).mul(Ee),a=[Za.UZERO,Za.UZERO],i=[Za.UZERO,Za.UZERO];o=o.mul(Ee).add(Gt(r,0));let p=0,l=(t-1>>6)*64,c=l+(t-1&63)-63;do o=ue(o.add(n).add(a[0]).add(Gt(r,p+8)),37).mul(Ya),n=ue(n.add(a[1]).add(Gt(r,p+48)),42).mul(Ya),o=o.xor(i[1]),n=n.add(a[0]).add(Gt(r,p+40)),s=ue(s.add(i[0]),33).mul(Ya),a=du(r,p,a[1].mul(Ya),o.add(i[0])),i=du(r,p+32,s.add(i[1]),n.add(Gt(r,p+16))),[s,o]=[o,s],p+=64;while(p!==l);let u=Ya.add(s.and(255).shl(1));return p=c,i[0]=i[0].add(t-1&63),a[0]=a[0].add(i[0]),i[0]=i[0].add(a[0]),o=ue(o.add(n).add(a[0]).add(Gt(r,p+8)),37).mul(u),n=ue(n.add(a[1]).add(Gt(r,p+48)),42).mul(u),o=o.xor(i[1].mul(9)),n=n.add(a[0].mul(9).add(Gt(r,p+40))),s=ue(s.add(i[0]),33).mul(u),a=du(r,p,a[1].mul(u),o.add(i[0])),i=du(r,p+32,s.add(i[1]),n.add(Gt(r,p+16))),[s,o]=[o,s],Bn(Bn(a[0],i[0],u).add(jd(n).mul(sb)).add(s),Bn(a[1],i[1],u).add(o),u)}function f2(r,t){return t==="string"?Vn(r):dp([r],t)}function d2(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function dp(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=Ir(r)),F().getBool("DEBUG")&&Gd(r,t),d2(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let o=0;o<e.length;++o)Math.round(r[o])!==0&&(e[o]=1);return e}else throw new Error(`Unknown data type ${t}`)}function Qa(){return F().platform.now()}function h2(r,t){return F().platform.fetch(r,t)}function Vn(r,t="utf-8"){return t=t||"utf-8",F().platform.encode(r,t)}function hp(r,t="utf-8"){return t=t||"utf-8",F().platform.decode(r,t)}var hu=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new Zd)}profileKernel(t,e,o){let n,s=()=>{n=o()},a,i=Qa();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let l of n)l.dataSync();a=Promise.resolve({kernelMs:Qa()-i})}if(F().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let l=0;l<n.length;l++){let c=n[l];c.data().then(u=>{g2(u,c.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:a.then(l=>l.kernelMs),extraInfo:a.then(l=>l.getExtraProfileInfo!=null?l.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:o,timeMs:n,inputs:s,extraInfo:a}=t;o.forEach(i=>{Promise.all([i.data(),n,a]).then(p=>{this.logger.logKernelProfile(e,i,p[0],p[1],s,p[2])})})}};function g2(r,t,e){if(t!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var Zd=class{logKernelProfile(t,e,o,n,s,a){let i=typeof n=="number"?as(`${n}ms`,9):n.error,p=as(t,25),l=e.rank,c=e.size,u=as(e.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let h=d.shape||e.shape,g=h.length;m+=`${f}: ${g}D ${g>0?h:""} `}}console.log(`%c${p}	%c${i}	%c${l}D ${u}	%c${c}	%c${m}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function ib(r,t,e){let o={},n={};for(let p=0;p<t.length;p++)o[t[p].id]=!0;for(let p=0;p<r.length;p++){let l=r[p],c=l.inputs;for(let u in c){let m=c[u],f=!1;for(let d=0;d<t.length;d++)if(o[m.id]){l.outputs.forEach(h=>o[h.id]=!0),f=!0,n[l.id]=!0;break}if(f)break}}let s={};s[e.id]=!0;let a={};for(let p=r.length-1;p>=0;p--){let l=r[p],c=l.inputs;for(let u=0;u<l.outputs.length;u++)if(s[l.outputs[u].id]){for(let m in c)s[c[m].id]=!0,a[l.id]=!0;break}}let i=[];for(let p=0;p<r.length;p++){let l=r[p];if(n[l.id]&&a[l.id]){let c={};for(let m in l.inputs){let f=l.inputs[m];o[f.id]&&(c[m]=f)}let u=Object.assign({},l);u.inputs=c,u.outputs=l.outputs,i.push(u)}}return i}function pb(r,t,e,o){for(let n=t.length-1;n>=0;n--){let s=t[n],a=[];if(s.outputs.forEach(p=>{let l=r[p.id];l!=null?a.push(l):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let i=s.gradient(a);for(let p in s.inputs){if(!(p in i))throw new Error(`Cannot backprop through input ${p}. Available gradients found: ${Object.keys(i)}.`);let l=e(()=>i[p]());if(l.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${p} must have 'float32' dtype, but has '${l.dtype}'`);let c=s.inputs[p];if(!Ve(l.shape,c.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${p}' has shape '${l.shape}', which does not match the shape of the input '${c.shape}'`);if(r[c.id]==null)r[c.id]=l;else{let u=r[c.id];r[c.id]=o(u,l),u.dispose()}}}}var lb=20,xl=3,Qd=7;function cb(r,t,e,o){let n=Ur(t),s=x2(r,t,e,n),a=t.length,i=gu(r,t,e,n,s),p=["Tensor"];return o&&(p.push(`  dtype: ${e}`),p.push(`  rank: ${a}`),p.push(`  shape: [${t}]`),p.push("  values:")),p.push(i.map(l=>"    "+l).join(`
`)),p.join(`
`)}function x2(r,t,e,o){let n=St(t),s=o[o.length-1],a=new Array(s).fill(0),i=t.length,p=e==="complex64"?bl(r):r;if(i>1)for(let l=0;l<n/s;l++){let c=l*s;for(let u=0;u<s;u++)a[u]=Math.max(a[u],yl(p[c+u],0,e).length)}return a}function yl(r,t,e){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(Qd))} + ${parseFloat(r[1].toFixed(Qd))}j`:Nr(r)?o=`'${r}'`:e==="bool"?o=ub(r):o=parseFloat(r.toFixed(Qd)).toString(),as(o,t)}function ub(r){return r===0?"false":"true"}function gu(r,t,e,o,n,s=!0){let a=e==="complex64"?2:1,i=t[0],p=t.length;if(p===0){if(e==="complex64"){let h=bl(r);return[yl(h[0],0,e)]}return e==="bool"?[ub(r[0])]:[r[0].toString()]}if(p===1){if(i>lb){let g=xl*a,x=Array.from(r.slice(0,g)),b=Array.from(r.slice((i-xl)*a,i*a));return e==="complex64"&&(x=bl(x),b=bl(b)),["["+x.map((w,S)=>yl(w,n[S],e)).join(", ")+", ..., "+b.map((w,S)=>yl(w,n[i-xl+S],e)).join(", ")+"]"]}return["["+(e==="complex64"?bl(r):Array.from(r)).map((g,x)=>yl(g,n[x],e)).join(", ")+"]"]}let l=t.slice(1),c=o.slice(1),u=o[0]*a,m=[];if(i>lb){for(let h=0;h<xl;h++){let g=h*u,x=g+u;m.push(...gu(r.slice(g,x),l,e,c,n,!1))}m.push("...");for(let h=i-xl;h<i;h++){let g=h*u,x=g+u;m.push(...gu(r.slice(g,x),l,e,c,n,h===i-1))}}else for(let h=0;h<i;h++){let g=h*u,x=g+u;m.push(...gu(r.slice(g,x),l,e,c,n,h===i-1))}let f=p===2?",":"";m[0]="["+m[0]+f;for(let h=1;h<m.length-1;h++)m[h]=" "+m[h]+f;let d=`,
`;for(let h=2;h<p;h++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function bl(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var At=class{constructor(t,e,o){if(this.dtype=e,this.shape=t.slice(),this.size=St(t),o!=null){let n=o.length;E(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||Vd(e,this.size),this.strides=Ur(t)}set(t,...e){e.length===0&&(e=[0]),E(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let o=this.locToIndex(e);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let o=0;o<t.length-1;++o)e+=this.strides[o]*t[o];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let o=0;o<e.length-1;++o)e[o]=Math.floor(t/this.strides[o]),t-=e[o]*this.strides[o];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return kr().makeTensor(this.values,this.shape,this.dtype)}},kr=null,gp=null,y2=null;function mb(r){kr=r}function fb(r){gp=r}function db(r){y2=r}var Et=class{constructor(t,e,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=St(t),this.strides=Ur(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return gp.buffer(this.shape,this.dtype,t)}bufferSync(){return gp.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return ss(this.shape,t,this.dtype==="complex64")}arraySync(){return ss(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=kr().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(o=>hp(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),kr().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=kr().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>hp(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await kr().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(kr().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return gp.print(this,t)}clone(){return this.throwIfDisposed(),gp.clone(this)}toString(t=!1){let e=this.dataSync();return cb(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),gp.cast(this,t)}variable(t=!0,e,o){return this.throwIfDisposed(),kr().makeVariable(this,t,e,o)}};Object.defineProperty(Et,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function R(){return ol("Tensor",()=>Et)}R();var qr=class extends Et{constructor(t,e,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!Ve(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);kr().disposeTensor(this),this.dataId=t.dataId,kr().incRef(this,null)}dispose(){kr().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(qr,Symbol.hasInstance,{value:r=>r instanceof Et&&r.assign!=null&&r.assign instanceof Function});var nh={};kt(nh,{assertTypesMatch:()=>oh,getTensorsInContainer:()=>Cl,isTensorInList:()=>C2,makeTypesMatch:()=>xt});var xu;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(xu||(xu={}));var Jd;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(Jd||(Jd={}));var th;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(th||(th={}));var eh;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(eh||(eh={}));var rh;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(rh||(rh={}));var b2={float32:eh,int32:Jd,bool:th,complex64:rh};function Zt(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return b2[r][t]}function Gn(r){return Zt(r,"int32")}function xt(r,t){if(r.dtype===t.dtype)return[r,t];let e=Zt(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function oh(r,t){E(r.dtype===t.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${t.dtype}) input must match`)}function C2(r,t){return t.some(e=>e.id===r.id)}function Cl(r){let t=[];return hb(r,t,new Set),t}function hb(r,t,e){if(r==null)return;if(r instanceof Et){t.push(r);return}if(!T2(r))return;let o=r;for(let n in o){let s=o[n];e.has(s)||(e.add(s),hb(s,t,e))}}function T2(r){return Array.isArray(r)||typeof r=="object"}function sh(r){return r.kernelName!=null}var yu=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},Tl=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new yu}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,o=1){return t in this.registryFactory?(Hr(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:o}=this.initializeBackend(t);if(!(o?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new hu(this.backendInstance),!0}setupRegisteredKernels(){hl(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){hl(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=e.factory();if(o&&!(o instanceof zr)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(a=>n<this.pendingBackendInitId?!1:(this.registry[t]=a,this.pendingBackendInit=null,!0)).catch(a=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,Hr(`Initialization of backend ${t} failed`),Hr(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return Hr(`Initialization of backend ${t} failed`),Hr(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let o=this.state.tensorInfo.get(e),n=o.backend,s=this.readSync(e),a=n.refCount(e);n.disposeData(e,!0),o.backend=t,t.move(e,s,o.shape,o.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let o=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,o){t();try{let n=o();return e(),n}catch(n){throw e(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=v.runKernel(xo,{x:t}),o={x:t},n=a=>({x:()=>{let i="float32",p={x:a},l={dtype:i};return v.runKernel(go,p,l)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[e],n,s,{}),e}runKernel(t,e,o){if(this.backendName==null&&this.backend,!(cp(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,o){let n=this.backend.numDataIds(),s=0;o.forEach(p=>{s+=p.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],i=n-e-s-a;if(i>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${i} data ids) after running '${t}'`)}runKernelFunc(t){let e,o=[],n=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let i;this.backendName==null&&this.backend;let p,l=sh(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(sh(t)){let{kernelName:d,inputs:h,attrs:g}=t;this.backendName==null&&this.backend;let x=cp(d,this.backendName);E(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),i=()=>{let b=this.backend.numDataIds();p=x.kernelFunc({inputs:h,attrs:g,backend:this.backend});let w=Array.isArray(p)?p:[p];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,b,w);let S=w.map(k=>k.rank!=null?k:this.makeTensorFromTensorInfo(k));if(n){let k=this.getTensorsForGradient(d,h,S);o=this.saveTensorsForBackwardMode(k)}return S}}else{let{forwardFunc:d}=t,h=g=>{n&&(o=g.map(x=>this.keep(this.clone(x))))};i=()=>{let g=this.backend.numDataIds();p=this.tidy(()=>d(this.backend,h));let x=Array.isArray(p)?p:[p];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(l,g,x),x}}let{inputs:c,attrs:u}=t,m=sh(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=i():(f=this.profiler.profileKernel(l,c,()=>i()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),e=f.outputs)}),n&&this.addTapeNode(l,c,e,m,o,u),this.state.profiling&&this.state.activeProfile.kernels.push({name:l,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(c).map(d=>c[d]!=null?c[d].shape:null),outputShapes:e.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(p)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,e,o){let n=mu(t);if(n!=null){let s=n.inputsToSave||[],a=n.outputsToSave||[],i;n.saveAllInputs?(E(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),i=Object.keys(e).map(l=>e[l])):i=s.map(l=>e[l]);let p=o.filter((l,c)=>a[c]);return i.concat(p)}return[]}makeTensor(t,e,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&Nr(t[0])&&(s=t.map(p=>Vn(p)));let a=n.write(s,e,o),i=new Et(e,o,a,this.nextTensorId());if(this.trackTensor(i,n),o==="string"){let p=this.state.tensorInfo.get(a),l=Wd(s);this.state.numBytes+=l-p.bytes,p.bytes=l}return i}makeTensorFromDataId(t,e,o,n){o=o||"float32";let s={dataId:t,shape:e,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:o,shape:n,dtype:s}=t,a=new Et(n,s,o,this.nextTensorId());return this.trackTensor(a,e),a}makeVariable(t,e=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new qr(t,e,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*pu(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof qr||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*pu(t.dtype);this.state.numBytes-=o}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,o,n,s,a){let i={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:o,saved:s},p=mu(t);p!=null&&(n=p.gradFunc),n!=null&&(i.gradient=l=>(l=l.map((c,u)=>{if(c==null){let m=o[u],f=Qi(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return c}),n(l.length>1?l:l[0],s,a))),this.state.activeTape.push(i)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=Cl(t),o=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!o.has(a.id)&&a.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,o,n=!1){if(E(e.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));E(s instanceof Et,()=>"The result y returned by f() must be a tensor.");let a=ib(this.state.activeTape,e,s);if(!n&&a.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let i={};i[s.id]=o==null?w2(s.shape):o,pb(i,a,l=>this.tidy(l),S2);let p=e.map(l=>i[l.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(l=>{for(let c of l.saved)c.dispose()}),this.state.activeTape=null),{value:s,grads:p}})}customGrad(t){return E(Wr(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{E(e.every(i=>i instanceof Et),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};e.forEach((i,p)=>{n[p]=i});let s=(i,p)=>(o=t(...e,p),E(o.value instanceof Et,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),E(Wr(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),a=(i,p)=>{let l=o.gradFunc(i,p),c=Array.isArray(l)?l:[l];E(c.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),E(c.every(m=>m instanceof Et),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let u={};return c.forEach((m,f)=>{u[f]=()=>m}),u};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=Qa(),o=await this.backend.time(t);return o.wallMs=Qa()-e,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new yu;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};Tl.nextTensorId=0;Tl.nextVariableId=0;function w2(r){let t=tl(St(r),"float32");return v.makeTensor(t,r,"float32")}function ah(){let r=Hd();if(r._tfengine==null){let t=new Ji(r);r._tfengine=new Tl(t)}return Hy(r._tfengine.ENV),mb(()=>r._tfengine),r._tfengine}var v=ah();function S2(r,t){let e={a:r,b:t};return v.runKernel("Add",e)}var Co={};kt(Co,{isBrowser:()=>ph,isMobile:()=>v2,mockIsMobile:()=>N2});function I2(){return typeof navigator!="undefined"&&navigator!=null}var ih;function N2(r){ih=r}function v2(r){if(ih!==void 0)return ih;if(r||I2()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof window!="undefined"?window.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function ph(){return typeof window!="undefined"&&window.document!=null||typeof WorkerGlobalScope!="undefined"}var We=F();We.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});We.registerFlag("IS_BROWSER",()=>ph());We.registerFlag("IS_NODE",()=>typeof process!="undefined"&&typeof process.versions!="undefined"&&typeof process.versions.node!="undefined");We.registerFlag("IS_CHROME",()=>typeof navigator!="undefined"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));We.registerFlag("PROD",()=>!1);We.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>We.getBool("DEBUG"));We.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);We.registerFlag("IS_TEST",()=>!1);We.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>!0);We.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);We.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);We.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);We.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function ye(r,t){let e=r;if(ae(r))return t==="string"?[]:[r.length];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(e)||ae(e)&&t!=="string";)o.push(e.length),e=e[0];return Array.isArray(r)&&F().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&xb(r,o,[]),o}function xb(r,t,e){if(e=e||[],!Array.isArray(r)&&!ae(r)){E(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}E(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),E(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let o=t.slice(1);for(let n=0;n<r.length;++n)xb(r[n],o,e.concat(n))}function gb(r,t,e,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${o}' must be ${r} tensor, but got ${t} tensor`)}}function T(r,t,e,o="numeric"){if(r instanceof Et)return gb(o,r.dtype,t,e),r;let n=Yi(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),gb(o,n,t,e),r==null||!ae(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let p=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${p}'`)}let s=ye(r,n);!ae(r)&&!Array.isArray(r)&&(r=[r]);let i=n!=="string"?dp(r,n):Ir(r,[],!0);return v.makeTensor(i,s,n)}function To(r,t,e,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>T(s,`${t}[${a}]`,e,o))}var bu="__op";function I(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],o=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+bu;let n=(...s)=>{v.startScope(e);try{let a=o(...s);return rl(a)&&console.error("Cannot return a Promise inside of tidy."),v.endScope(a),a}catch(a){throw v.endScope(null),a}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}function k2(r,t){let e=T(r,"real","complex"),o=T(t,"imag","complex");Mt(e.shape,o.shape,`real and imag shapes, ${e.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:e,imag:o};return v.runKernel(xs,n)}var $e=I({complex_:k2});function Re(r,t,e,o){if(o==null&&(o=Yi(r)),o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(!ae(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){el(t);let n=St(t),s=St(e);E(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let a=0;a<e.length;++a){let i=e[a],p=a===e.length-1?i!==St(t.slice(a)):!0;E(e[a]===t[a]||!p,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!ae(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=o!=="string"?dp(r,o):Ir(r,[],!0),v.makeTensor(r,t,o)}function me(r,t,e){let o=ye(r,e);return Re(r,t,o,e)}var wl={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var Cu=4;async function bb(r,t){let e=[],o=[],n=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<n.length;++a){let i=n[a],p=Array.isArray(r)?r[a].tensor:r[i];if(p.dtype!=="float32"&&p.dtype!=="int32"&&p.dtype!=="bool"&&p.dtype!=="string"&&p.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${i}': ${p.dtype}`);let l={name:i,shape:p.shape,dtype:p.dtype};if(p.dtype==="string"){let c=new Promise(async u=>{let m=await p.bytes(),f=m.reduce((g,x)=>g+x.length,0)+Cu*m.length,d=new Uint8Array(f),h=0;for(let g=0;g<m.length;g++){let x=m[g],b=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(b,h),h+=Cu,d.set(x,h),h+=x.length}u(d)});o.push(c)}else o.push(p.data());t!=null&&(l.group=t),e.push(l)}let s=await Promise.all(o);return{data:E2(s),specs:e}}function Tu(r,t){let e={},o,n=0;for(let s of t){let a=s.name,i=s.dtype,p=s.shape,l=St(p),c;if("quantization"in s){let u=s.quantization;if(u.dtype==="uint8"||u.dtype==="uint16"){if(!("min"in u&&"scale"in u))throw new Error(`Weight ${s.name} with quantization ${u.dtype} doesn't have corresponding metadata min and scale.`)}else if(u.dtype==="float16"){if(i!=="float32")throw new Error(`Weight ${s.name} is quantized with ${u.dtype} which only supports weights of type float32 not ${i}.`)}else throw new Error(`Weight ${s.name} has unknown quantization dtype ${u.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let m=wl[u.dtype],f=r.slice(n,n+l*m),d=u.dtype==="uint8"?new Uint8Array(f):new Uint16Array(f);if(i==="float32")if(u.dtype==="uint8"||u.dtype==="uint16"){c=new Float32Array(d.length);for(let h=0;h<d.length;h++){let g=d[h];c[h]=g*u.scale+u.min}}else if(u.dtype==="float16")o===void 0&&(o=D2()),c=o(d);else throw new Error(`Unsupported quantization type ${u.dtype} for weight type float32.`);else if(i==="int32"){if(u.dtype!=="uint8"&&u.dtype!=="uint16")throw new Error(`Unsupported quantization type ${u.dtype} for weight type int32.`);c=new Int32Array(d.length);for(let h=0;h<d.length;h++){let g=d[h];c[h]=Math.round(g*u.scale+u.min)}}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=l*m}else if(i==="string"){let u=St(s.shape);c=[];for(let m=0;m<u;m++){let f=new Uint32Array(r.slice(n,n+Cu))[0];n+=Cu;let d=new Uint8Array(r.slice(n,n+f));c.push(d),n+=f}}else{let u=wl[i],m=r.slice(n,n+l*u);if(i==="float32")c=new Float32Array(m);else if(i==="int32")c=new Int32Array(m);else if(i==="bool")c=new Uint8Array(m);else if(i==="complex64"){c=new Float32Array(m);let f=new Float32Array(c.length/2),d=new Float32Array(c.length/2);for(let x=0;x<f.length;x++)f[x]=c[x*2],d[x]=c[x*2+1];let h=me(f,p,"float32"),g=me(d,p,"float32");e[a]=$e(h,g),h.dispose(),g.dispose()}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=l*u}i!=="complex64"&&(e[a]=me(c,p,i))}return e}function E2(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let o=new Uint8Array(t),n=0;return e.forEach(s=>{o.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),o.buffer}var lh=typeof Buffer!="undefined"&&(typeof Blob=="undefined"||typeof atob=="undefined"||typeof btoa=="undefined");function yb(r){return lh?Buffer.byteLength(r):new Blob([r]).size}function Cb(r){if(lh)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let o=0,n=t.length;o<n;o++)e+=String.fromCharCode(t[o]);return btoa(e)}function Tb(r){if(lh){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<t.length;++o)e.set([t.charCodeAt(o)],o);return e.buffer}function xp(r){if(r.length===1)return r[0];let t=0;r.forEach(n=>{t+=n.byteLength});let e=new Uint8Array(t),o=0;return r.forEach(n=>{e.set(new Uint8Array(n),o),o+=n.byteLength}),e.buffer}function ch(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let e=r.split("/");return e[e.length-1]}function wu(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function uh(r,t,e){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=e}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),o}async function yp(r,t){let e,o;return r.weightsManifest!=null&&([e,o]=await t(r.weightsManifest)),uh(r,e,o)}function Kr(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:yb(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:yb(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:r.weightData.byteLength}}function Su(r){let t=[];for(let e of r)t.push(...e.weights);return t}function $2(){let r=e=>{let o=e<<13,n=0;for(;(o&8388608)===0;)n-=8388608,o<<=1;return o&=-8388609,n+=947912704,o|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function R2(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function A2(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function D2(){let r=$2(),t=R2(),e=A2();return o=>{let n=new ArrayBuffer(4*o.length),s=new Uint32Array(n);for(let a=0;a<o.length;a++){let i=o[a],p=r[e[i>>10]+(i&1023)]+t[i>>10];s[a]=p}return new Float32Array(n)}}var ce=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,o){let n=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let i=a(t,o);i!==null&&n.push(i)}),n}},wb=r=>ce.registerSaveRouter(r),Sb=r=>ce.registerLoadRouter(r),Ib=r=>ce.getSaveHandlers(r),Nb=(r,t)=>ce.getLoadHandlers(r,t);var mh="tensorflowjs",fh=1,Ja="models_store",zn="model_info_store";function vb(){if(!F().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window=="undefined"?self:window,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function dh(r){let t=r.result;t.createObjectStore(Ja,{keyPath:"modelPath"}),t.createObjectStore(zn,{keyPath:"modelPath"})}var Xr=class{constructor(t){if(this.indexedDB=vb(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((o,n)=>{let s=this.indexedDB.open(mh,fh);s.onupgradeneeded=()=>dh(s),s.onsuccess=()=>{let a=s.result;if(e==null){let i=a.transaction(Ja,"readonly"),l=i.objectStore(Ja).get(this.modelPath);l.onsuccess=()=>{if(l.result==null)return a.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(l.result.modelArtifacts)},l.onerror=c=>(a.close(),n(l.error)),i.oncomplete=()=>a.close()}else{let i=Kr(e),p=a.transaction(zn,"readwrite"),l=p.objectStore(zn),c=l.put({modelPath:this.modelPath,modelArtifactsInfo:i}),u;c.onsuccess=()=>{u=a.transaction(Ja,"readwrite");let f=u.objectStore(Ja).put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:i});f.onsuccess=()=>o({modelArtifactsInfo:i}),f.onerror=d=>{l=p.objectStore(zn);let h=l.delete(this.modelPath);h.onsuccess=()=>(a.close(),n(f.error)),h.onerror=g=>(a.close(),n(f.error))}},c.onerror=m=>(a.close(),n(c.error)),p.oncomplete=()=>{u==null?a.close():u.oncomplete=()=>a.close()}}},s.onerror=a=>n(s.error)})}};Xr.URL_SCHEME="indexeddb://";var kb=r=>F().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Xr.URL_SCHEME)?F2(r.slice(Xr.URL_SCHEME.length)):null;ce.registerSaveRouter(kb);ce.registerLoadRouter(kb);function F2(r){return new Xr(r)}function _2(r){return r.startsWith(Xr.URL_SCHEME)?r.slice(Xr.URL_SCHEME.length):r}var Iu=class{constructor(){this.indexedDB=vb()}async listModels(){return new Promise((t,e)=>{let o=this.indexedDB.open(mh,fh);o.onupgradeneeded=()=>dh(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(zn,"readonly"),i=s.objectStore(zn).getAll();i.onsuccess=()=>{let p={};for(let l of i.result)p[l.modelPath]=l.modelArtifactsInfo;t(p)},i.onerror=p=>(n.close(),e(i.error)),s.oncomplete=()=>n.close()},o.onerror=n=>e(o.error)})}async removeModel(t){return t=_2(t),new Promise((e,o)=>{let n=this.indexedDB.open(mh,fh);n.onupgradeneeded=()=>dh(n),n.onsuccess=()=>{let s=n.result,a=s.transaction(zn,"readwrite"),i=a.objectStore(zn),p=i.get(t),l;p.onsuccess=()=>{if(p.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let c=i.delete(t),u=()=>{l=s.transaction(Ja,"readwrite");let f=l.objectStore(Ja).delete(t);f.onsuccess=()=>e(p.result.modelArtifactsInfo),f.onerror=d=>o(p.error)};c.onsuccess=u,c.onerror=m=>(u(),s.close(),o(p.error))}},p.onerror=c=>(s.close(),o(p.error)),a.oncomplete=()=>{l==null?s.close():l.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}};var wo="/",bp="tensorflowjs_models",Eb="info",O2="model_topology",P2="weight_specs",L2="weight_data",M2="model_metadata";function $b(r){return{info:[bp,r,Eb].join(wo),topology:[bp,r,O2].join(wo),weightSpecs:[bp,r,P2].join(wo),weightData:[bp,r,L2].join(wo),modelMetadata:[bp,r,M2].join(wo)}}function Rb(r){for(let t of Object.values(r))window.localStorage.removeItem(t)}function B2(r){let t=r.split(wo);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(wo)}function V2(r){return r.startsWith(jr.URL_SCHEME)?r.slice(jr.URL_SCHEME.length):r}var jr=class{constructor(t){if(!F().getBool("IS_BROWSER")||typeof window=="undefined"||typeof window.localStorage=="undefined")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=$b(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=Kr(t);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,Cb(t.weightData));let s={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(s)),{modelArtifactsInfo:n}}catch{throw Rb(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let i=JSON.parse(s);e.format=i.format,e.generatedBy=i.generatedBy,e.convertedBy=i.convertedBy,i.signature!=null&&(e.signature=i.signature),i.userDefinedMetadata!=null&&(e.userDefinedMetadata=i.userDefinedMetadata),i.modelInitializer!=null&&(e.modelInitializer=i.modelInitializer),i.trainingConfig!=null&&(e.trainingConfig=i.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=Tb(a),e}};jr.URL_SCHEME="localstorage://";var Ab=r=>F().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(jr.URL_SCHEME)?G2(r.slice(jr.URL_SCHEME.length)):null;ce.registerSaveRouter(Ab);ce.registerLoadRouter(Ab);function G2(r){return new jr(r)}var Nu=class{constructor(){E(F().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),E(typeof window=="undefined"||typeof window.localStorage!="undefined",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=bp+wo,o=wo+Eb;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(o)){let a=B2(s);t[a]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=V2(t);let e=$b(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(e.info));return Rb(e),o}};var Cp="://",Er=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){E(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(Cp)&&(t=t.slice(0,t.indexOf(Cp))),E(t.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();E(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}};function vu(r){if(r.indexOf(Cp)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${Er.getSchemes().join(",")}`);return{scheme:r.split(Cp)[0],path:r.split(Cp)[1]}}async function Db(r,t,e=!1){E(r!==t,()=>`Old path and new path are the same: '${r}'`);let o=ce.getLoadHandlers(r);E(o.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),E(o.length<2,()=>`Copying failed because more than one (${o.length}) load handlers for source URL ${r}.`);let n=o[0],s=ce.getSaveHandlers(t);E(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),E(s.length<2,()=>`Copying failed because more than one (${o.length}) save handlers for destination URL ${t}.`);let a=s[0],i=vu(r).scheme,p=vu(r).path,l=i===vu(r).scheme,c=await n.load();e&&l&&await Er.getManager(i).removeModel(p);let u=await a.save(c);return e&&!l&&await Er.getManager(i).removeModel(p),u.modelArtifactsInfo}async function Fb(){let r=Er.getSchemes(),t={};for(let e of r){let o=await Er.getManager(e).listModels();for(let n in o){let s=e+Cp+n;t[s]=o[n]}}return t}async function _b(r){let t=vu(r);return Er.getManager(t.scheme).removeModel(t.path)}async function Ob(r,t){return Db(r,t,!1)}async function Pb(r,t){return Db(r,t,!0)}var hh=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(!window||!F().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}};if(F().get("IS_BROWSER")){F().setPlatform("browser",new hh);try{Er.registerManager(jr.URL_SCHEME,new Nu)}catch{}try{Er.registerManager(Xr.URL_SCHEME,new Iu)}catch{}}var z2={importFetch:()=>Lb()},gh;var xh=class{constructor(){this.util=Mb(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return F().global.fetch!=null?F().global.fetch(t,e):(gh==null&&(gh=z2.importFetch()),gh(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}};F().get("IS_NODE")&&!F().get("IS_BROWSER")&&F().setPlatform("node",new xh);function rt(r,t="float32",e){return t=t||"float32",el(r),new At(r,t,e)}function W2(r,t){let e=T(r,"x","cast");if(!zd(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:e},n={dtype:t};return v.runKernel(go,o,n)}var dt=I({cast_:W2});function U2(r){let e={x:T(r,"x","clone","string_or_numeric")};return v.runKernel(xo,e)}var Oe=I({clone_:U2});function Sl(r,t=!1){console.log(r.toString(t))}ah();var H2={buffer:rt,cast:dt,clone:Oe,print:Sl};fb(H2);var Yr={};kt(Yr,{browserFiles:()=>Vb,browserHTTPRequest:()=>Wb,concatenateArrayBuffers:()=>xp,copyModel:()=>Ob,decodeWeights:()=>Tu,encodeWeights:()=>bb,fromMemory:()=>Ub,fromMemorySync:()=>Sh,getLoadHandlers:()=>Nb,getModelArtifactsForJSON:()=>yp,getModelArtifactsForJSONSync:()=>uh,getModelArtifactsInfoForJSON:()=>Kr,getSaveHandlers:()=>Ib,getWeightSpecs:()=>Su,http:()=>Eu,isHTTPScheme:()=>ku,listModels:()=>Fb,loadWeights:()=>Gb,moveModel:()=>Pb,registerLoadRouter:()=>Sb,registerSaveRouter:()=>wb,removeModel:()=>_b,weightsLoaderFactory:()=>Th,withSaveHandler:()=>Hb,withSaveHandlerSync:()=>qb});var q2="model",K2=".json",X2=".weights.bin";function Bb(r){return new Promise(t=>setTimeout(t)).then(r)}var Tp=class r{constructor(t){if(!F().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=q2),this.modelJsonFileName=t+K2,this.weightDataFileName=t+X2}async save(t){if(typeof document=="undefined")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=window.URL.createObjectURL(new Blob([t.weightData],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],n=wu(t,o),s=window.URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=s,await Bb(()=>a.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let i=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;i.download=this.weightDataFileName,i.href=e,await Bb(()=>i.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:Kr(t)}}}};Tp.URL_SCHEME="downloads://";var yh=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let o=new FileReader;o.onload=n=>{let s=JSON.parse(n.target.result),a=s.modelTopology;if(a==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:a});return}let p=yp(s,l=>this.loadWeights(l));t(p)},o.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),o.readAsText(this.jsonFile)})}loadWeights(t){let e=[],o=[];for(let a of t)e.push(...a.weights),o.push(...a.paths);let n=this.checkManifestAndWeightFiles(t),s=o.map(a=>this.loadWeightsFile(a,n[a]));return Promise.all(s).then(a=>[e,xp(a)])}loadWeightsFile(t,e){return new Promise((o,n)=>{let s=new FileReader;s.onload=a=>{let i=a.target.result;o(i)},s.onerror=a=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],o=this.weightsFiles.map(s=>ch(s.name)),n={};for(let s of t)s.paths.forEach(a=>{let i=ch(a);if(e.indexOf(i)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${i}'`);if(e.push(i),o.indexOf(i)===-1)throw new Error(`Weight file with basename '${i}' is not provided.`);n[a]=this.weightsFiles[o.indexOf(i)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},j2=r=>F().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Tp.URL_SCHEME)?Y2(r.slice(Tp.URL_SCHEME.length)):null;ce.registerSaveRouter(j2);function Y2(r="model"){return new Tp(r)}function Vb(r){return new yh(r)}function bh(r,t,e,o){a(r),e=e==null?0:e,o=o==null?1:o,i(e,o);let n=0,s=p=>(p.then(l=>{let c=e+ ++n/r.length*(o-e);return t(c),l}),p);function a(p){E(p!=null&&Array.isArray(p)&&p.length>0,()=>"promises must be a none empty array")}function i(p,l){E(p>=0&&p<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${p}`),E(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${l}`),E(l>=p,()=>`startFraction must be no more than endFraction, but got startFraction ${p} and endFraction ${l}`)}return Promise.all(r.map(s))}async function Ch(r,t){t==null&&(t={});let e=t.fetchFunc==null?F().platform.fetch:t.fetchFunc,o=r.map(u=>e(u,t.requestInit,{isBinary:!0})),i=(t.onProgress==null?await Promise.all(o):await bh(o,t.onProgress,0,.5)).map(u=>u.arrayBuffer());return t.onProgress==null?await Promise.all(i):await bh(i,t.onProgress,.5,1)}async function Gb(r,t="",e,o){return Th(a=>Ch(a,{requestInit:o}))(r,t,e)}function Th(r){return async(t,e="",o)=>{let n=t.map(()=>!1),s={},a=o!=null?o.map(()=>!1):[],i=[];if(t.forEach((f,d)=>{let h=0;f.weights.forEach(g=>{let x="quantization"in g?g.quantization.dtype:g.dtype,b=wl[x]*St(g.shape),w=()=>{n[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:g,groupOffset:h,sizeBytes:b})};o!=null?o.forEach((S,k)=>{S===g.name&&(w(),a[k]=!0)}):w(),i.push(g.name),h+=b})}),!a.every(f=>f)){let f=o.filter((d,h)=>!a[h]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${i.join(", ")}.`)}let p=n.reduce((f,d,h)=>(d&&f.push(h),f),[]),l=[];p.forEach(f=>{t[f].paths.forEach(d=>{let h=e+(e.endsWith("/")?"":"/")+d;l.push(h)})});let c=await r(l),u={},m=0;return p.forEach(f=>{let d=t[f].paths.length,h=0;for(let S=0;S<d;S++)h+=c[m+S].byteLength;let g=new ArrayBuffer(h),x=new Uint8Array(g),b=0;for(let S=0;S<d;S++){let k=new Uint8Array(c[m+S]);x.set(k,b),b+=k.byteLength}s[f].forEach(S=>{let k=g.slice(S.groupOffset,S.groupOffset+S.sizeBytes),$=Tu(k,[S.manifestEntry]);for(let A in $)u[A]=$[A]}),m+=d}),u}}var Z2="application/octet-stream",Q2="application/json",Il=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.onProgress=e.onProgress,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(E(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=F().platform.fetch,E(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&E(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{}}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=wu(t,o);e.body.append("model.json",new Blob([JSON.stringify(n)],{type:Q2}),"model.json"),t.weightData!=null&&e.body.append("model.weights.bin",new Blob([t.weightData],{type:Z2}),"model.weights.bin");let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:Kr(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async load(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let o=e.modelTopology,n=e.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return yp(e,s=>this.loadWeights(s))}async loadWeights(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=J2(e),s=this.weightPathPrefix||o,a=Su(t),i=[],p=[];for(let c of t)for(let u of c.paths)this.weightUrlConverter!=null?p.push(this.weightUrlConverter(u)):i.push(s+u+n);this.weightUrlConverter&&i.push(...await Promise.all(p));let l=await Ch(i,{requestInit:this.requestInit,fetchFunc:this.fetch,onProgress:this.onProgress});return[a,xp(l)]}};Il.URL_SCHEME_REGEX=/^https?:\/\//;function J2(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),o=r.substring(0,t),n=e>t?r.substring(e):"";return[o+"/",n]}function ku(r){return r.match(Il.URL_SCHEME_REGEX)!=null}var zb=(r,t)=>{if(typeof fetch=="undefined"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(o=>ku(o)):e=ku(r),e)return Eu(r,t)}return null};ce.registerSaveRouter(zb);ce.registerLoadRouter(zb);function Eu(r,t){return new Il(r,t)}function Wb(r,t){return Eu(r,t)}var Nl=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},$u=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},wh=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}};function Ub(r,t,e,o){let n=arguments;return new wh(Sh(...n))}function Sh(r,t,e,o){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new Nl(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Nl({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Nl({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:o}))}function Hb(r){return new $u(r)}function qb(r){return new $u(r)}var Ih={};kt(Ih,{confusionMatrix:()=>Xb});function tR(r,t,e=!1,o=!1){let n=T(r,"a","matMul"),s=T(t,"b","matMul");[n,s]=xt(n,s);let a={a:n,b:s},i={transposeA:e,transposeB:o};return v.runKernel(fs,a,i)}var It=I({matMul_:tR});function eR(r,t,e=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let a={indices:T(r,"indices","oneHot","int32")},i={dtype:n,depth:t,onValue:e,offValue:o};return v.runKernel(pa,a,i)}var Wn=I({oneHot_:eR});function rR(){F().set("PROD",!0)}function oR(){F().set("DEBUG",!0)}function nR(){F().set("DEPRECATION_WARNINGS_ENABLED",!1),console.warn("TensorFlow.js deprecation warnings have been disabled.")}function Kb(r){F().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}db(Kb);function sR(){v.disposeVariables()}function $r(){return v}function aR(){return v.memory()}function iR(r){return v.profile(r)}function ht(r,t){return v.tidy(r,t)}function te(r){Cl(r).forEach(e=>e.dispose())}function Ue(r){return v.keep(r)}function pR(r){return v.time(r)}function lR(r){return v.setBackend(r)}function cR(){return v.ready()}function uR(){return v.backendName}function mR(r){v.removeBackend(r)}function fR(r){return v.findBackend(r)}function dR(r){return v.findBackendFactory(r)}function vl(r,t,e=1){return v.registerBackend(r,t,e)}function hR(){return v.backend}function gR(r,t){F().setPlatform(r,t)}function xR(r){let e={input:T(r,"input","imag")};return v.runKernel(Ks,e)}var So=I({imag_:xR});function yR(r){let e={x:T(r,"x","neg")};return v.runKernel("Neg",e)}var fe=I({neg_:yR});function bR(r){let e={input:T(r,"input","real")};return v.runKernel(xa,e)}var Zr=I({real_:bR});function CR(r,t,e){let o=T(r,"x","transpose");if(t==null&&(t=o.shape.map((a,i)=>i).reverse()),E(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(a=>{E(a>=0&&a<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?ht(()=>{let a=Zr(o),i=So(o);return a=v.runKernel(bo,{x:a},s),i=v.runKernel(bo,{x:i},s),e&&(i=fe(i)),$e(a,i)}):v.runKernel(bo,n,s)}var Io=I({transpose_:CR});function TR(r,t,e){let o=T(r,"labels","confusionMatrix"),n=T(t,"predictions","confusionMatrix");E(e==null||e>0&&Number.isInteger(e),()=>`If provided, numClasses must be a positive integer, but got ${e}`),E(o.rank===1,()=>`Expected the rank of labels to be 1, but got ${o.rank}`),E(n.rank===1,()=>`Expected the rank of predictions to be 1, but got ${n.rank}`),E(o.shape[0]===n.shape[0],()=>`Mismatch in the number of examples: ${o.shape[0]} vs. ${n.shape[0]}. Labels and predictions should have the same number of elements.`),E(e>0&&Number.isInteger(e),()=>`numClasses is required to be a positive integer, but got ${e}`);let s=Wn(dt(o,"int32"),e),a=Wn(dt(n,"int32"),e),i=Io(s),p=It(i,a);return dt(p,"int32")}var Xb=I({confusionMatrix_:TR});var Rr={};kt(Rr,{assertAndGetBroadcastShape:()=>Rt,getBroadcastDims:()=>jb,getReductionAxes:()=>Ru});function jb(r,t){let e=r.length,o=[];for(let n=0;n<e;n++){let s=e-1-n,a=r[s]||1;(t[t.length-1-n]||1)>1&&a===1&&o.unshift(s)}return o}function Ru(r,t){let e=[];for(let o=0;o<t.length;o++){let n=r[r.length-o-1],s=t.length-o-1,a=t[s];(n==null||n===1&&a>1)&&e.unshift(s)}return e}function Rt(r,t){let e=[],o=Math.max(r.length,t.length);for(let n=0;n<o;n++){let s=r[r.length-n-1];s==null&&(s=1);let a=t[t.length-n-1];if(a==null&&(a=1),s===1)e.unshift(a);else if(a===1)e.unshift(s);else if(s!==a){let i=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(i)}else e.unshift(s)}return e}var Nh={};kt(Nh,{fromPixels:()=>ER,fromPixelsAsync:()=>vR,toPixels:()=>kR});function kl(r,t,e){if(Qe(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=ye(r,e);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Re(r,t,o,e)}var ti;function Yb(r,t=3){if(t>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let e=!1,o=!1,n=!1,s=!1,a=!1,i=!1;if(r.data instanceof Uint8Array)e=!0;else if(typeof ImageData!="undefined"&&r instanceof ImageData)o=!0;else if(typeof HTMLVideoElement!="undefined"&&r instanceof HTMLVideoElement)n=!0;else if(typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)a=!0;else if(typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap)i=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(cp(pp,v.backendName)!=null){let d={pixels:r},h={numChannels:t};return v.runKernel(pp,d,h)}let[l,c]=n?[r.videoWidth,r.videoHeight]:[r.width,r.height],u;if(a)u=r.getContext("2d").getImageData(0,0,l,c).data;else if(o||e)u=r.data;else if(s||n||i){if(ti==null)if(typeof document=="undefined")if(typeof OffscreenCanvas!="undefined"&&typeof OffscreenCanvasRenderingContext2D!="undefined")ti=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else ti=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});ti.canvas.width=l,ti.canvas.height=c,ti.drawImage(r,0,0,l,c),u=ti.getImageData(0,0,l,c).data}let m;if(t===4)m=new Int32Array(u);else{let d=l*c;m=new Int32Array(d*t);for(let h=0;h<d;h++)for(let g=0;g<t;++g)m[h*t+g]=u[h*4+g]}return kl(m,[c,l,t],"int32")}function wR(r){return r!=null&&r.data instanceof Uint8Array}function SR(){return typeof window!="undefined"&&typeof ImageBitmap!="undefined"&&window.hasOwnProperty("createImageBitmap")}function IR(r){return r!=null&&r.width!==0&&r.height!==0}function NR(r){return SR()&&!(r instanceof ImageBitmap)&&IR(r)&&!wR(r)}async function vR(r,t=3){let e=null;if(F().getBool("WRAP_TO_IMAGEBITMAP")&&NR(r)){let o;try{o=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{o=null}o!=null&&o.width===r.width&&o.height===r.height?e=o:e=r}else e=r;return Yb(e,t)}async function kR(r,t){let e=T(r,"img","toPixels");if(!(r instanceof Et)){let l=e;e=dt(l,"int32"),l.dispose()}if(e.rank!==2&&e.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${e.rank}.`);let[o,n]=e.shape.slice(0,2),s=e.rank===2?1:e.shape[2];if(s>4||s===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${s}`);if(e.dtype!=="float32"&&e.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${e.dtype}. Please use float32 or int32 tensors.`);let a=await e.data(),i=e.dtype==="float32"?255:1,p=new Uint8ClampedArray(n*o*4);for(let l=0;l<o*n;++l){let c=[0,0,0,255];for(let m=0;m<s;m++){let f=a[l*s+m];if(e.dtype==="float32"){if(f<0||f>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${f}.`)}else if(e.dtype==="int32"&&(f<0||f>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${f}.`);s===1?(c[0]=f*i,c[1]=f*i,c[2]=f*i):c[m]=f*i}let u=l*4;p[u+0]=Math.round(c[0]),p[u+1]=Math.round(c[1]),p[u+2]=Math.round(c[2]),p[u+3]=Math.round(c[3])}if(t!=null){t.width=n,t.height=o;let l=t.getContext("2d"),c=new ImageData(p,n,o);l.putImageData(c,0,0)}return e!==r&&e.dispose(),p}var ER=I({fromPixels_:Yb});var vh={};kt(vh,{prepareAndValidate:()=>Zb});function Zb(r,t){let e=r.shape.length,o=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${e}`);if(St(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=t.shape,s=n[n.length-1],a=1;for(let u=0;u<n.length-1;++u)a*=n[u];let i=r.shape,p=n.slice();p.pop();let l=1;for(let u=s;u<e;++u)l*=i[u],p.push(i[u]);let c=[...Ur(r.shape).map(u=>u/l),1].slice(0,s);return[p,a,l,c]}var Du={};kt(Du,{calculateShapes:()=>Qb,validateInput:()=>Au,validateUpdateShape:()=>kh});function kh(r,t,e){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(e.rank-n))throw new Error(s+` Output shape length < ${o+(e.rank-n)}`);if(e.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let a=0;a<n;++a)if(e.shape[a]!==t.shape[a])throw new Error(s+` updates.shape[${a}] (${e.shape[a]}) != indices.shape[${a}] (${t.shape[a]}).`);for(let a=0;a<e.rank-n;++a)if(e.shape[a+n]!==r[a+o])throw new Error(s+` updates.shape[${a+n}] (${e.shape[a+n]}) != shape[${a+n}] (${r[a+n]})`)}function Au(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}kh(e,t,r)}function Qb(r,t,e){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=e.length,a=1;for(let u=n;u<s;++u)a*=e[u];let i=n<1?1:n,p=St(t.shape)/i,l=[...Ur(e.slice(0,n)),1],c=St(e);return{sliceRank:n,numUpdates:p,sliceSize:a,strides:l,outputSize:c}}var ie={};kt(ie,{assertParamsValid:()=>RR,computeFlatOffset:()=>OR,computeOutShape:()=>DR,getNormalizedAxes:()=>FR,isSliceContinous:()=>_R,maskToAxes:()=>AR,parseSliceParams:()=>PR,sliceInfo:()=>LR,startForAxis:()=>a0,startIndicesWithElidedDims:()=>o0,stopForAxis:()=>i0,stopIndicesWithElidedDims:()=>n0,stridesForAxis:()=>s0,stridesWithElidedDims:()=>t0});var Eh=-2,$R=-1;function RR(r,t,e){let o=r.shape.length;E(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),E(o===e.length,()=>`Error in slice${o}D: Length of size ${e} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)E(t[n]+e[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function AR(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function DR(r,t,e){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((t[n]-r[n])/e[n]);return o}function t0(r,t,e,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function e0(r,t,e){return e<=r?e:e-(t-1)}function r0(r,t){let e=[];for(let o=0;o<r;o++)e.push(t+o);return e}function FR(r,t,e,o,n,s,a,i,p){let l=r.length,c=new Array(l),u=new Array(l),m=new Array(l);if(t.length&&e>0){let f=t[0],d=e+1;c=o0(a,f,d,o,r),u=n0(i,f,d,n,r),m=t0(s,f,d,r)}else for(let f=0;f<l;f++)c[f]=a0(a,o,s,r,f,p),u[f]=i0(i,n,s,r,f,p),m[f]=s0(s,f,p);return{begin:c,end:u,strides:m}}function o0(r,t,e,o,n){let s=[...n],a=r0(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=0;else{let p=e0(t,e,i),l=o[p];r&1<<p&&(l=0),s[i]=l}return s}function n0(r,t,e,o,n){let s=[...n],a=r0(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=Number.MAX_SAFE_INTEGER;else{let p=e0(t,e,i),l=o[p];r&1<<p&&(l=Number.MAX_SAFE_INTEGER),s[i]=l}for(let i=0;i<s.length;i++){let p=n[i];s[i]<0&&(s[i]+=p),s[i]=ji(0,s[i],n[i])}return s}function s0(r,t,e){let o=r[t];return(e&1<<t||o==null)&&(o=1),o}function a0(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let p=o[n];return a<0&&(a+=p),a=ji(0,a,p-1),a}function i0(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let p=o[n];return a<0&&(a+=p),i>0?a=ji(0,a,p):a=ji(-1,a,p-1),a}function _R(r,t,e){let o=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){o=n;break}for(let n=o+1;n<e.length;n++)if(t[n]>0||e[n]!==r[n])return!1;return!0}function OR(r,t){let e=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)e+=r[o]*t[o];return e}function PR(r,t,e){let o,n=r.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(a=>{E(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((a,i)=>a>=0?a:(E(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${i}.`),r.shape[i]-o[i])),[o,s]}function LR(r,t,e,o,n,s,a,i,p){let l;if(o==null?(l=new Array(t.length),l.fill(1)):l=o,a!=null&&(a&a-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let c=!1,u={dims:l.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:l.slice(),beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:p};for(let w=0;w<u.dims;w++)c&&(1<<w&i)!==0&&u.numAddAxisAfterEllipsis++,1<<w&a&&(c=!0);c||(u.ellipsisMask|=1<<u.dims,u.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};MR(u,m);let f=!0,d=!0,h=!0,g=[],x=[];for(let w=0;w<r.length;++w){if(m.strides[w]===0)throw Error(`strides[${w}] must be non-zero`);let S=!!(m.shrinkAxisMask&1<<w),k=r[w];if(k===-1){g.push(S?1:-1);continue}let $=[m.beginMask&1<<w,m.endMask&1<<w],A=[m.strides[w]>0?0:-1,m.strides[w]>0?k:k-1];if(S&&m.strides[w]<=0)throw Error("only stride 1 allowed on non-range indexing.");h=h&&m.strides[w]===1;let D=!!(m.beginMask&1<<w&&m.endMask&1<<w);if(m.beginValid&&m.endValid){if(S){let M=m.begin[w]<0?k+m.begin[w]:m.begin[w];if(m.begin[w]=M,m.end[w]=m.begin[w]+1,M<0||M>=k)throw Error(`slice index ${m.begin[w]} of dimension ${w} out of bounds.`)}else m.begin[w]=Jb(m.begin[w],0,m.strides[w],k,$,A),m.end[w]=Jb(m.end[w],1,m.strides[w],k,$,A);let L=m.strides[w]===1&&m.begin[w]===0&&m.end[w]===k;f=f&&L,d=d&&(w===0&&m.strides[w]===1||L)}else f=f&&m.strides[w]===1&&D,d=d&&(w===0&&m.strides[w]===1||D);let _,O=!1;if(m.beginValid&&m.endValid?(_=m.end[w]-m.begin[w],O=!0):S?(_=1,O=!0):D&&k>=0&&(m.strides[w]<0?_=-k:_=k,O=!0),O){let L;_===0||_<0!=m.strides[w]<0?L=0:L=Math.trunc(_/m.strides[w])+(_%m.strides[w]!==0?1:0),g.push(L)}else g.push(-1)}for(let w=0;w<m.finalShapeGatherIndices.length;++w){let S=m.finalShapeGatherIndices[w];S>=0?x.push(g[S]):S===Eh&&x.push(1)}return{finalShapeSparse:x.filter((w,S)=>m.finalShapeGatherIndices[S]!==Eh),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:h,begin:m.begin,end:m.end,strides:m.strides}}function MR(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(t.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=o}else if(1<<o&r.newAxisMask)t.finalShapeGatherIndices.push(Eh),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[o]),r.end!=null&&(t.end[e]=r.end[o]),t.strides[e]=r.strides[o],r.beginMask&1<<o&&(t.beginMask|=1<<e),r.endMask&1<<o&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push($R),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[e]=o,e++}}function Jb(r,t,e,o,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let a=r<0?o+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}var $h={};kt($h,{Serializable:()=>El,SerializationMap:()=>Fu,registerClass:()=>Pe});var El=class{getClassName(){return this.constructor.className}static fromConfig(t,e){return new t(e)}},Fu=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(t){r.getMap().classNameMap[t.className]=[t,t.fromConfig]}};function Pe(r){E(r.className!=null,()=>"Class being registered does not have the static className property defined."),E(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),E(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),Fu.register(r)}var Fh={};kt(Fh,{TEST_EPSILON_FLOAT16:()=>p0,createVideoElement:()=>qR,encodeStrings:()=>l0,expectArrayBuffersEqual:()=>HR,expectArraysClose:()=>VR,expectArraysEqual:()=>zR,expectNumbersClose:()=>WR,expectPromiseToFail:()=>GR,expectValuesInRange:()=>UR,play:()=>KR,testEpsilon:()=>Ah});var BR=.001,p0=.1;function VR(r,t,e){return e==null&&(e=Ah()),Rh(r,t,(o,n)=>Dh(o,n,e))}function Ah(){return v.backend.floatPrecision()===32?BR:p0}function Rh(r,t,e){let o=!0;if((ae(r)||ae(t))&&(o=!1),ae(r)&&ae(t)&&(o=!0),o){let a=r.constructor.name,i=t.constructor.name;if(a!==i)throw new Error(`Arrays are of different type. Actual: ${a}. Expected: ${i}`)}if(Array.isArray(r)&&Array.isArray(t)){let a=ye(r),i=ye(t);if(!Ve(a,i))throw new Error(`Arrays have different shapes. Actual: [${a}]. Expected: [${i}]`)}let n=ae(r)?r:Ir(r),s=ae(t)?t:Ir(t);if(n.length!==s.length)throw new Error(`Arrays have different lengths actual: ${n.length} vs expected: ${s.length}.
Actual:   ${n}.
Expected: ${s}.`);for(let a=0;a<s.length;++a){let i=n[a],p=s[a];if(!e(i,p))throw new Error(`Arrays differ: actual[${a}] = ${i}, expected[${a}] = ${p}.
Actual:   ${n}.
Expected: ${s}.`)}typeof expect!="undefined"&&expect().nothing()}function GR(r,t){r().then(()=>t.fail(),()=>t()),typeof expect!="undefined"&&expect().nothing()}function zR(r,t){let e=typeof t=="string"||typeof t=="number"||typeof t=="boolean"?[t]:t;return Nr(r)||Nr(r[0])||Nr(t)||Nr(t[0])?Rh(r,e,(o,n)=>o==n):Rh(r,t,(o,n)=>Dh(o,n,0))}function WR(r,t,e){if(e==null&&(e=Ah()),!Dh(r,t,e))throw new Error(`Numbers differ: actual === ${r}, expected === ${t}`);typeof expect!="undefined"&&expect().nothing()}function Dh(r,t,e){return!isFinite(r)&&!isFinite(t)?!0:!(isNaN(r)||isNaN(t)||Math.abs(r-t)>e)}function UR(r,t,e){for(let o=0;o<r.length;o++)if(r[o]<t||r[o]>e)throw new Error(`Value out of range:${r[o]} low: ${t}, high: ${e}`)}function HR(r,t){let e=new Float32Array(r),o=new Float32Array(t);if(e.length!==o.length)throw new Error(`Expected ArrayBuffer to be of length ${o.length}, but it was ${e.length}`);for(let n=0;n<o.length;n++)if(e[n]!==o[n])throw new Error(`Expected ArrayBuffer value at ${n} to be ${o[n]} but got ${e[n]} instead`)}function l0(r){for(let t=0;t<r.length;t++){let e=r[t];Array.isArray(e)?l0(e):r[t]=Vn(e)}return r}function qR(r){let t=document.createElement("video");return"playsInline"in t&&(t.playsInline=!0),t.muted=!0,t.loop=!0,t.style.position="fixed",t.style.left="0px",t.style.top="0px",t.preload="auto",t.appendChild(r),new Promise(e=>{t.addEventListener("loadeddata",o=>e(t)),t.load()})}async function KR(r){await r.play(),"requestVideoFrameCallback"in r&&await new Promise(t=>{r.requestVideoFrameCallback(t)})}var c0="3.21.0";function XR(r,t){let e=T(r,"a","add"),o=T(t,"b","add");[e,o]=xt(e,o);let n={a:e,b:o};return v.runKernel("Add",n)}var ot=I({add_:XR});function jR(r,t){let e=T(r,"a","floorDiv"),o=T(t,"b","floorDiv");[e,o]=xt(e,o);let n={a:e,b:o};return v.runKernel(sn,n)}var ei=I({floorDiv_:jR});function YR(r,t){let e=T(r,"a","div"),o=T(t,"b","div");if([e,o]=xt(e,o),e.dtype==="int32"&&o.dtype==="int32")return ei(e,o);let n={a:e,b:o},s={};return v.runKernel(en,n,s)}var Ct=I({div_:YR});function ZR(r,t){let e=T(r,"a","mul"),o=T(t,"b","mul");[e,o]=xt(e,o);let n={a:e,b:o};return v.runKernel(Cn,n)}var X=I({mul_:ZR});function QR(r){let t=T(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return v.runKernel(ys,e)}else{let e={x:t};return v.runKernel("Abs",e)}}var oe=I({abs_:QR});function JR(r){let e={x:T(r,"x","acos")};return v.runKernel(Ho,e)}var $l=I({acos_:JR});function tA(r){let e={x:T(r,"x","acosh")};return v.runKernel(qo,e)}var Rl=I({acosh_:tA});function eA(r){E(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),E(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let t=r.map((n,s)=>T(n,`tensors${s}`,"addN")),e=t[0];t.forEach(n=>{if(n.dtype!==e.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),t.forEach(n=>{if(!Ve(n.shape,e.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let o=t;return v.runKernel(ps,o)}var _h=I({addN_:eA});function rA(r,t=null,e=!1){let n={x:T(r,"x","all","bool")},s={axis:t,keepDims:e};return v.runKernel("All",n,s)}var Al=I({all_:rA});function oA(r,t=null,e=!1){let n={x:T(r,"x","any","bool")},s={axis:t,keepDims:e};return v.runKernel("Any",n,s)}var Dl=I({any_:oA});function nA(r,t=0){let o={x:T(r,"x","argMax")},n={axis:t};return v.runKernel(ls,o,n)}var Fl=I({argMax_:nA});function sA(r,t=0){let o={x:T(r,"x","argMin")},n={axis:t};return v.runKernel(cs,o,n)}var _l=I({argMin_:sA});function aA(r){let e={x:T(r,"x","asin")};return v.runKernel(Ko,e)}var Ol=I({asin_:aA});function iA(r){let e={x:T(r,"x","asinh")};return v.runKernel(Xo,e)}var Pl=I({asinh_:iA});function pA(r){let e={x:T(r,"x","atan")};return v.runKernel(jo,e)}var Ll=I({atan_:pA});function lA(r,t){let e=T(r,"a","atan2"),o=T(t,"b","atan2");[e,o]=xt(e,o);let n={a:e,b:o};return v.runKernel(Zo,n)}var Ml=I({atan2_:lA});function cA(r){let e={x:T(r,"x","atanh")};return v.runKernel(Yo,e)}var Bl=I({atanh_:cA});function uA(r,t,e,o,n="NHWC",s){let a=r[3],i=[...t,a],p=m0(n);return ni(r,i,e,s,o,null,null,p)}function Ph(r,t,e,o,n,s,a="channelsLast"){let[i,p]=_u(t),l;if(a==="channelsLast")l=[i,p,r[3],r[3]];else if(a==="channelsFirst")l=[i,p,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return ni(r,l,e,o,n,s,!1,a)}function mA(r,t,e,o,n,s,a="NDHWC"){let[i,p,l]=Oh(t),c,u;if(a==="NDHWC")u="channelsLast",c=[i,p,l,r[4],r[4]];else if(a==="NCDHW")u="channelsFirst",c=[i,p,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return u0(r,c,e,o,n,!1,u,s)}function ni(r,t,e,o,n,s,a=!1,i="channelsLast"){let[p,l,c,u]=[-1,-1,-1,-1];if(i==="channelsLast")[p,l,c,u]=r;else if(i==="channelsFirst")[p,u,l,c]=r;else throw new Error(`Unknown dataFormat ${i}`);let[m,f,,d]=t,[h,g]=_u(e),[x,b]=_u(o),w=wp(m,x),S=wp(f,b),{padInfo:k,outHeight:$,outWidth:A}=hA(n,l,c,h,g,w,S,s,i),D=a?d*u:d,_;return i==="channelsFirst"?_=[p,D,$,A]:i==="channelsLast"&&(_=[p,$,A,D]),{batchSize:p,dataFormat:i,inHeight:l,inWidth:c,inChannels:u,outHeight:$,outWidth:A,outChannels:D,padInfo:k,strideHeight:h,strideWidth:g,filterHeight:m,filterWidth:f,effectiveFilterHeight:w,effectiveFilterWidth:S,dilationHeight:x,dilationWidth:b,inShape:r,outShape:_,filterShape:t}}function u0(r,t,e,o,n,s=!1,a="channelsLast",i){let[p,l,c,u,m]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[p,l,c,u,m]=r;else if(a==="channelsFirst")[p,m,l,c,u]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,d,h,,g]=t,[x,b,w]=Oh(e),[S,k,$]=Oh(o),A=wp(f,S),D=wp(d,k),_=wp(h,$),{padInfo:O,outDepth:L,outHeight:M,outWidth:B}=gA(n,l,c,u,x,b,w,A,D,_,i),G=s?g*m:g,V;return a==="channelsFirst"?V=[p,G,L,M,B]:a==="channelsLast"&&(V=[p,L,M,B,G]),{batchSize:p,dataFormat:a,inDepth:l,inHeight:c,inWidth:u,inChannels:m,outDepth:L,outHeight:M,outWidth:B,outChannels:G,padInfo:O,strideDepth:x,strideHeight:b,strideWidth:w,filterDepth:f,filterHeight:d,filterWidth:h,effectiveFilterDepth:A,effectiveFilterHeight:D,effectiveFilterWidth:_,dilationDepth:S,dilationHeight:k,dilationWidth:$,inShape:r,outShape:V,filterShape:t}}function fA(r,t,e,o,n){o==null&&(o=Lh(r,t,e));let s=r[0],a=r[1],i=ri((s-t+2*o)/e+1,n),p=ri((a-t+2*o)/e+1,n);return[i,p]}function dA(r,t,e,o,n,s){n==null&&(n=Lh(r,t,o));let a=r[0],i=r[1],p=r[2],l=ri((a-t+2*n)/o+1,s),c=ri((i-t+2*n)/o+1,s),u=ri((p-t+2*n)/o+1,s);return[l,c,u,e]}function Lh(r,t,e,o=1){let n=wp(t,o);return Math.floor((r[0]*(e-1)-e+n)/2)}function _u(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function Oh(r){return typeof r=="number"?[r,r,r]:r}function wp(r,t){return t<=1?r:r+(r-1)*(t-1)}function hA(r,t,e,o,n,s,a,i,p){let l,c,u;if(typeof r=="number"){l={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=fA([t,e],s,o,r,i);c=f[0],u=f[1]}else if(r==="same"){c=Math.ceil(t/o),u=Math.ceil(e/n);let m=Math.max(0,(c-1)*o+s-t),f=Math.max(0,(u-1)*n+a-e),d=Math.floor(m/2),h=m-d,g=Math.floor(f/2),x=f-g;l={top:d,bottom:h,left:g,right:x,type:"SAME"}}else if(r==="valid")l={top:0,bottom:0,left:0,right:0,type:"VALID"},c=Math.ceil((t-s+1)/o),u=Math.ceil((e-a+1)/n);else if(typeof r=="object"){let m=p==="channelsLast"?r[1][0]:r[2][0],f=p==="channelsLast"?r[1][1]:r[2][1],d=p==="channelsLast"?r[2][0]:r[3][0],h=p==="channelsLast"?r[2][1]:r[3][1];l={top:m,bottom:f,left:d,right:h,type:m===0&&f===0&&d===0&&h===0?"VALID":"EXPLICIT"},c=ri((t-s+m+f)/o+1,i),u=ri((e-a+d+h)/n+1,i)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:l,outHeight:c,outWidth:u}}function gA(r,t,e,o,n,s,a,i,p,l,c){let u,m,f,d;if(typeof r=="number"){u={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let g=dA([t,e,o,1],i,1,n,r,c);m=g[0],f=g[1],d=g[2]}else if(r==="same"){m=Math.ceil(t/n),f=Math.ceil(e/s),d=Math.ceil(o/a);let h=(m-1)*n+i-t,g=(f-1)*s+p-e,x=(d-1)*a+l-o,b=Math.floor(h/2),w=h-b,S=Math.floor(g/2),k=g-S,$=Math.floor(x/2),A=x-$;u={top:S,bottom:k,left:$,right:A,front:b,back:w,type:"SAME"}}else if(r==="valid")u={top:0,bottom:0,left:0,right:0,front:0,back:0,type:"VALID"},m=Math.ceil((t-i+1)/n),f=Math.ceil((e-p+1)/s),d=Math.ceil((o-l+1)/a);else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:u,outDepth:m,outHeight:f,outWidth:d}}function ri(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function oi(r){let[t,e,o]=_u(r);return t===1&&e===1&&o===1}function Ie(r,t){return oi(r)||oi(t)}function m0(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function ee(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")E(fo(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{E(fo(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}function xA(r,t){let o={x:T(r,"x","reshape","string_or_numeric")},n={shape:t};return v.runKernel(ya,o,n)}var P=I({reshape_:xA});function yA(r,t,e,o,n){let s=T(r,"x","avgPool","float32"),a=1;E(Ie(e,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`);let i=s,p=!1;s.rank===3&&(p=!0,i=P(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${i.rank}.`),ee("avgPool",o,n);let l={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n},u=v.runKernel(us,l,c);return u=dt(u,s.dtype),p?P(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var si=I({avgPool_:yA});function bA(r,t,e,o,n,s="NDHWC"){let a=T(r,"x","avgPool3d","float32"),i=a,p=!1;a.rank===4&&(p=!0,i=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),ee("avgPool3d",o,n);let l={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},u=v.runKernel(ms,l,c);return u=dt(u,i.dtype),p?P(u,[u.shape[1],u.shape[2],u.shape[3],u.shape[4]]):u}var Mh=I({avgPool3d_:bA});function CA(r,t=0){E(r.length>=1,()=>"Pass at least one tensor to concat");let e=To(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return Oe(e[0]);let o=e,n={axis:t};return v.runKernel(bs,o,n)}var Ot=I({concat_:CA});function TA(r){let e={x:T(r,"x","sigmoid","float32")};return v.runKernel(Rn,e)}var Je=I({sigmoid_:TA});function wA(r,t,e){let o=T(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:e};return v.runKernel(Na,n,s)}var yt=I({slice_:wA});function SA(r){let e={x:T(r,"x","tanh","float32")};return v.runKernel(_n,e)}var Un=I({tanh_:SA});function IA(r,t,e,o,n,s){let a=T(r,"forgetBias","basicLSTMCell"),i=T(t,"lstmKernel","basicLSTMCell"),p=T(e,"lstmBias","basicLSTMCell"),l=T(o,"data","basicLSTMCell"),c=T(n,"c","basicLSTMCell"),u=T(s,"h","basicLSTMCell"),m=Ot([l,u],1),f=It(m,i),d=ot(f,p),h=d.shape[0],g=d.shape[1]/4,x=[h,g],b=yt(d,[0,0],x),w=yt(d,[0,g],x),S=yt(d,[0,g*2],x),k=yt(d,[0,g*3],x),$=ot(X(Je(b),Un(w)),X(c,Je(ot(a,S)))),A=X(Un($),Je(k));return[$,A]}var Bh=I({basicLSTMCell_:IA});function NA(r,t,e){let o=T(r,"x","batchToSpaceND"),n=t.reduce((i,p)=>i*p);E(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),E(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),E(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},a={blockShape:t,crops:e};return v.runKernel(ds,s,a)}var ai=I({batchToSpaceND_:NA});function f0(r){let t;return r.rank===0||r.rank===1?t=P(r,[1,1,1,r.size]):r.rank===2?t=P(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}function vA(r,t,e,o,n,s){s==null&&(s=.001);let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),p=T(e,"variance","batchNorm"),l;n!=null&&(l=T(n,"scale","batchNorm"));let c;o!=null&&(c=T(o,"offset","batchNorm")),E(i.rank===p.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),E(c==null||i.rank===c.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),E(l==null||i.rank===l.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:f0(a),scale:l,offset:c,mean:i,variance:p},f={varianceEpsilon:s},d=v.runKernel(Ws,m,f);return P(d,a.shape)}var Ar=I({batchNorm_:vA});function kA(r,t,e,o,n,s){let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),p=T(e,"variance","batchNorm"),l;n!=null&&(l=T(n,"scale","batchNorm"));let c;return o!=null&&(c=T(o,"offset","batchNorm")),E(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),E(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${i.rank}.`),E(p.rank===2||p.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${p.rank}.`),l!=null&&E(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${l.rank}.`),c!=null&&E(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${c.rank}.`),Ar(a,i,p,c,l,s)}var Vh=I({batchNorm2d_:kA});function EA(r,t,e,o,n,s){let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),p=T(e,"variance","batchNorm"),l;n!=null&&(l=T(n,"scale","batchNorm"));let c;return o!=null&&(c=T(o,"offset","batchNorm")),E(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),E(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${i.rank}.`),E(p.rank===3||p.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${p.rank}.`),l!=null&&E(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${l.rank}.`),c!=null&&E(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${c.rank}.`),Ar(a,i,p,c,l,s)}var Gh=I({batchNorm3d_:EA});function $A(r,t,e,o,n,s){let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),p=T(e,"variance","batchNorm"),l;n!=null&&(l=T(n,"scale","batchNorm"));let c;return o!=null&&(c=T(o,"offset","batchNorm")),E(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),E(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${i.rank}.`),E(p.rank===4||p.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${p.rank}.`),l!=null&&E(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${l.rank}.`),c!=null&&E(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${c.rank}.`),Ar(a,i,p,c,l,s)}var zh=I({batchNorm4d_:$A});function RA(r,t,e){let o=T(r,"x","bincount"),n=T(t,"weights","bincount");E(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},a={size:e};return v.runKernel(hs,s,a)}var Vl=I({bincount_:RA});function AA(r,t){let e=T(r,"s0","broadcastArgs","int32"),o=T(t,"s1","broadcastArgs","int32");if(e.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${e.rank}`);if(o.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${o.rank}`);let n={s0:e,s1:o};return v.runKernel(gs,n)}var Wh=I({broadcastArgs_:AA});function DA(r,t){let e=T(r,"broadcastTo","x"),o=e.shape;if(t.some(l=>!(l>0)||l%1!==0))throw new Error(`broadcastTo(): Invalid broadcast shape [${t}].`);if(t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let l=e.shape.slice();for(;l.length<t.length;)l.unshift(1);e=P(e,l)}let n=e.shape,s=Array.from(t);for(let l=t.length-1;l>=0;l--)if(n[l]===t[l])s[l]=1;else if(e.shape[l]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((l,c)=>l>1?c:-1).filter(l=>l>=0).length===0)return Oe(e);let i={x:e},p={reps:s};return v.runKernel(yo,i,p)}var Dr=I({broadcastTo_:DA});function FA(r){let e={x:T(r,"x","ceil","float32")};return v.runKernel(Qo,e)}var Gl=I({ceil_:FA});function Fr(r,t,e){let o={shape:r,value:t,dtype:e};return v.runKernel(Gs,{},o)}function _A(r,t,e){let o=T(r,"x","clipByValue");if(E(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return Fr(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:e};return v.runKernel(Jo,n,s)}var zl=I({clipByValue_:_A});function OA(r){return Ot(r,0)}var Wl=I({concat1d_:OA});function PA(r,t){return Ot(r,t)}var Uh=I({concat2d_:PA});function LA(r,t){return Ot(r,t)}var Hh=I({concat3d_:LA});function MA(r,t){return Ot(r,t)}var qh=I({concat4d_:MA});function BA(r,t,e,o,n="NHWC",s=[1,1],a){let i=T(r,"x","conv2d","float32"),p=T(t,"filter","conv2d","float32"),l=i,c=!1;i.rank===3&&(c=!0,l=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(l.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${l.rank}.`),E(p.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${p.rank}.`),ee("conv2d",o,a);let u=n==="NHWC"?l.shape[3]:l.shape[1];E(u===p.shape[2],()=>`Error in conv2d: depth of input (${u}) must match input depth for filter ${p.shape[2]}.`),E(Ie(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let m={x:l,filter:p},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=v.runKernel(Cs,m,f);return c?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var _r=I({conv2d_:BA});function VA(r,t,e,o,n="NWC",s=1,a){let i=T(r,"x","conv1d"),p=T(t,"filter","conv1d"),l=i,c=!1;i.rank===2&&(c=!0,l=P(i,[1,i.shape[0],i.shape[1]])),E(l.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${l.rank}.`),E(p.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${p.rank}.`),ee("conv1d",o,a),E(l.shape[2]===p.shape[1],()=>`Error in conv1d: depth of input (${l.shape[2]}) must match input depth for filter ${p.shape[1]}.`),E(Ie(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),E(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let u=P(p,[1,p.shape[0],p.shape[1],p.shape[2]]),m=P(l,[l.shape[0],1,l.shape[1],l.shape[2]]),g=_r(m,u,[1,e],o,"NHWC",[1,s],a);return c?P(g,[g.shape[2],g.shape[3]]):P(g,[g.shape[0],g.shape[2],g.shape[3]])}var Ul=I({conv1d_:VA});function GA(r,t,e,o,n,s="NHWC",a){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let i=r,p=t,l=!1;t.rank===3&&(l=!0,p=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]),i=[1,r[0],r[1],r[2]]),E(i.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${i.length}.`),E(p.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${p.rank}`),E(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let c=s==="NHWC"?i[3]:i[1],u=s==="NHWC"?p.shape[3]:p.shape[1];E(c===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${c}) must match input depth for filter ${e.shape[2]}.`),E(u===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${u}) must match output depth for filter ${e.shape[3]}.`),ee("conv2dDerInput",n,a);let m={dy:p,filter:e},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,inputShape:i},d=v.runKernel(ws,m,f);return l?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Ou=I({conv2DBackpropInput_:GA});function zA(r,t,e,o,n,s){let a=T(r,"x","conv2dTranspose"),i=T(t,"filter","conv2dTranspose");return Ou(e,a,i,o,n,"NHWC",s)}var Hl=I({conv2dTranspose_:zA});function WA(r,t,e,o,n="NDHWC",s=[1,1,1]){let a=T(r,"x","conv3d"),i=T(t,"filter","conv3d"),p=a,l=!1;a.rank===4&&(l=!0,p=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(p.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${p.rank}.`),E(i.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${i.rank}.`),E(p.shape[4]===i.shape[3],()=>`Error in conv3d: depth of input (${p.shape[4]}) must match input depth for filter ${i.shape[3]}.`),E(Ie(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),E(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`);let c={x:p,filter:i},u={strides:e,pad:o,dataFormat:n,dilations:s},m=v.runKernel(Ss,c,u);return l?P(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var Kh=I({conv3d_:WA});function UA(r,t,e,o,n){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,a=t,i=!1;t.rank===4&&(i=!0,a=P(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let p=s[4],l=a.shape[4];E(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),E(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),E(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),E(p===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${p}) must match input depth for filter ${e.shape[3]}.`),E(l===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${l}) must match output depth for filter ${e.shape[4]}.`);let c={dy:a,filter:e},u={pad:n,strides:o,inputShape:s},m=v.runKernel(Is,c,u);return i?P(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var d0=I({conv3DBackpropInput_:UA});function HA(r,t,e,o,n){let s=T(r,"x","conv3dTranspose"),a=T(t,"filter","conv3dTranspose");return d0(e,s,a,o,n)}var Xh=I({conv3dTranspose_:HA});function qA(r){let e={x:T(r,"x","cos","float32")};return v.runKernel("Cos",e)}var ql=I({cos_:qA});function KA(r){let e={x:T(r,"x","cosh","float32")};return v.runKernel(tn,e)}var Kl=I({cosh_:KA});function XA(r,t=0,e=!1,o=!1){let s={x:T(r,"x","cumprod")},a={axis:t,exclusive:e,reverse:o};return v.runKernel(vs,s,a)}var Xl=I({cumprod_:XA});function jA(r,t=0,e=!1,o=!1){let s={x:T(r,"x","cumsum")},a={axis:t,exclusive:e,reverse:o};return v.runKernel(ks,s,a)}var jl=I({cumsum_:jA});function YA(r,t,e,o=!1){let n=T(r,"x","denseBincount"),s=T(t,"weights","denseBincount");E(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),E(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let a={x:n,weights:s},i={size:e,binaryOutput:o};return v.runKernel($s,a,i)}var jh=I({denseBincount_:YA});function ZA(r,t,e="NHWC"){let o=T(r,"x","depthToSpace","float32"),n=e==="NHWC"?o.shape[1]:o.shape[2],s=e==="NHWC"?o.shape[2]:o.shape[3],a=e==="NHWC"?o.shape[3]:o.shape[1];E(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),E(n*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${t}  for depthToSpace with input shape
    ${o.shape}`),E(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${o.shape}`),E(a%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${a} for depthToSpace with input shape ${o.shape}`);let i={x:o},p={blockSize:t,dataFormat:e};return v.runKernel(Rs,i,p)}var Yl=I({depthToSpace_:ZA});function QA(r,t,e,o,n="NHWC",s=[1,1],a){let i=T(r,"x","depthwiseConv2d","float32"),p=T(t,"filter","depthwiseConv2d","float32"),l=i,c=!1;i.rank===3&&(c=!0,l=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(l.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${l.rank}.`),E(p.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${p.rank}.`);let u=n==="NHWC"?l.shape[3]:l.shape[1];E(u===p.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${u}) must match the inChannels dimension in filter ${p.shape[2]}.`),ee("depthwiseConv2d",o,a);let m={x:l,filter:p},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=v.runKernel(As,m,f);return c?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var No=I({depthwiseConv2d_:QA});function JA(r){let e={x:T(r,"x","diag")};return v.runKernel(_s,e)}var Yh=I({diag_:JA});function tD(r,t,e,o,n=[1,1],s="NHWC"){let a=T(r,"x","dilation2d"),i=T(t,"filter","dilation2d");E(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),E(i.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${i.rank}.`),E(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let p=a,l=!1;a.rank===3&&(p=P(a,[1,a.shape[0],a.shape[1],a.shape[2]]),l=!0);let c={x:p,filter:i},u={strides:e,pad:o,dilations:n},m=v.runKernel(Os,c,u);return l?P(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var Zl=I({dilation2d_:tD});function eD(r,t){let e=T(r,"a","equal","string_or_numeric"),o=T(t,"b","equal","string_or_numeric");[e,o]=xt(e,o),Rt(e.shape,o.shape);let n={a:e,b:o};return v.runKernel(rn,n)}var ii=I({equal_:eD});function rD(r,t,e){let o=T(t,"a","where"),n=T(e,"b","where"),s=T(r,"condition","where","bool"),a=Rt(Rt(s.shape,o.shape),n.shape),i=Dr(s,a),p=Dr(o,a),l=Dr(n,a),c={condition:i,t:p,e:l};return v.runKernel(Ia,c)}var He=I({where_:rD});function oD(r){let e={x:T(r,"x","zerosLike")};return v.runKernel(qa,e)}var Qt=I({zerosLike_:oD});function nD(r,t){let e=T(r,"a","div"),o=T(t,"b","div");[e,o]=xt(e,o);let n=Ct(e,o),s=Qt(n),a=ii(o,s);return He(a,s,n)}var Ql=I({divNoNan_:nD});function sD(r,t){let e=T(r,"t1","dot"),o=T(t,"t2","dot");E((e.rank===1||e.rank===2)&&(o.rank===1||o.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${o.rank}.`);let n=e.rank===1?e.size:e.shape[1],s=o.rank===1?o.size:o.shape[0];if(E(n===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${n} and ${s}.`),e.rank===1&&o.rank===1){let a=P(e,[1,-1]),i=P(o,[-1,1]),p=It(a,i);return P(p,[])}else if(e.rank===1&&o.rank===2){let a=P(e,[1,-1]),i=P(o,[o.shape[0],o.shape[1]]),p=It(a,i);return P(p,[p.size])}else if(e.rank===2&&o.rank===1){let a=P(o,[-1,1]),i=It(e,a);return P(i,[i.size])}else{let a=P(o,[o.shape[0],o.shape[1]]);return It(e,a)}}var Jl=I({dot_:sD});function aD(r,...t){let e=t.map((n,s)=>T(n,`tensors${s}`,"einsum")),o={equation:r};return v.runKernel(Ps,e,o)}var Zh=I({einsum_:aD});function iD(r){let e={x:T(r,"x","elu","float32")};return v.runKernel("Elu",e)}var pi=I({elu_:iD});function pD(r){let t=T(r,"x","erf");E(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=dt(t,"float32"));let e={x:t};return v.runKernel("Erf",e)}var tc=I({erf_:pD});function Qh(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function h0(r,t,e){let o=r.length+t.length,n=[],s=0,a=0;for(let i=0;i<o;i++)e.indexOf(i)===-1?n.push(r[s++]):n.push(t[a++]);return n}function lD(r,t){let e=[],o=r.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&e.push(r[s]);let n=t.map(s=>r[s]);return[e,n]}function vo(r,t){let e=t.map(o=>1);return h0(r,e,t)}function cD(r,t,e){E(Qh(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function uD(r,t){if(Qh(r,t))return null;let e=[];for(let o=0;o<t;++o)r.indexOf(o)===-1&&e.push(o);return r.forEach(o=>e.push(o)),e}function mD(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function fD(r,t){let e=[];for(let o=t-r;o<t;++o)e.push(o);return e}function hD(r,t=null,e=!1){let n={x:T(r,"x","max")},s={reductionIndices:t,keepDims:e};return v.runKernel("Max",n,s)}var tr=I({max_:hD});function gD(r,t=null,e=!1){let n={x:T(r,"x","min")},s={axis:t,keepDims:e};return v.runKernel("Min",n,s)}var Hn=I({min_:gD});function xD(r,t){let e=T(r,"base","pow"),o=T(t,"exp","pow");[e,o]=xt(e,o);let n={a:e,b:o};return v.runKernel("Pow",n)}var cr=I({pow_:xD});function it(r,t){if((ae(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&ae(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Re(r,[],[],t)}function yD(r){let e={x:T(r,"x","sqrt","float32")};return v.runKernel(Dn,e)}var be=I({sqrt_:yD});function bD(r){let t=T(r,"x","square"),e={};return v.runKernel("Square",{x:t},e)}var ne=I({square_:bD});function CD(r,t=null,e=!1){let o=T(r,"x","sum");o.dtype==="bool"&&(o=dt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return v.runKernel("Sum",n,s)}var Nt=I({sum_:CD});function TD(r,t="euclidean",e=null,o=!1){r=T(r,"x","norm");let n=g0(r,t,e),s=n.shape;if(o){let a=Uo(e,r.shape);s=vo(n.shape,a)}return P(n,s)}function g0(r,t,e=null){if(r.rank===0)return oe(r);if(r.rank!==1&&e===null)return g0(P(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return Nt(oe(r),e);if(t===1/0)return tr(oe(r),e);if(t===-1/0)return Hn(oe(r),e);if(t==="euclidean"||t===2)return be(Nt(cr(oe(r),it(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return tr(Nt(oe(r),e[0]),e[1]-1);if(t===1/0)return tr(Nt(oe(r),e[1]),e[0]);if(t===-1/0)return Hn(Nt(oe(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return be(Nt(ne(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var Jr=I({norm_:TD});function wD(r,t=null,e=!1){return Jr(r,"euclidean",t,e)}var ec=I({euclideanNorm_:wD});function SD(r){let e={x:T(r,"x","exp")};return v.runKernel("Exp",e)}var Le=I({exp_:SD});function ID(r,t=0){let e=T(r,"x","expandDims","string_or_numeric");E(t<=e.rank,()=>"Axis must be <= rank of the tensor");let o={input:e},n={dim:t};return v.runKernel(Vs,o,n)}var qe=I({expandDims_:ID});function ND(r){let e={x:T(r,"x","expm1")};return v.runKernel(on,e)}var rc=I({expm1_:ND});function vD(r,t){let e=T(r,"x","tile","string_or_numeric");E(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let o={x:e},n={reps:t};return v.runKernel(yo,o,n)}var Or=I({tile_:vD});function kD(r,t,e,o="float32"){t==null&&(t=r);let n=rt([r,t],o),s=r<=t?r:t;for(let i=0;i<s;++i)n.set(1,i,i);let a=P(n.toTensor(),[r,t]);if(e==null)return a;if(e.length===1)return Or(qe(a,0),[e[0],1,1]);if(e.length===2)return Or(qe(qe(a,0),0),[e[0],e[1],1,1]);if(e.length===3)return Or(qe(qe(qe(a,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var oc=I({eye_:kD});function ED(r){let e={x:T(r,"x","floor","float32")};return v.runKernel(nn,e)}var li=I({floor_:ED});function $D(r,t,e=0,o=0){let n=T(r,"x","gather"),s=T(t,"indices","gather","int32"),a={x:n,indices:s},i={axis:e,batchDims:o};return v.runKernel(Us,a,i)}var ci=I({gather_:$D});function RD(r,t){let e=T(r,"a","greater","string_or_numeric"),o=T(t,"b","greater","string_or_numeric");[e,o]=xt(e,o),Rt(e.shape,o.shape);let n={a:e,b:o};return v.runKernel(an,n)}var to=I({greater_:RD});function AD(r,t){let e=T(r,"a","greaterEqual","string_or_numeric"),o=T(t,"b","greaterEqual","string_or_numeric");[e,o]=xt(e,o),Rt(e.shape,o.shape);let n={a:e,b:o};return v.runKernel(pn,n)}var ui=I({greaterEqual_:AD});function DD(r){let e={x:T(r,"x","isFinite")};return v.runKernel(ln,e)}var nc=I({isFinite_:DD});function FD(r){let e={x:T(r,"x","isInf")};return v.runKernel(cn,e)}var sc=I({isInf_:FD});function _D(r){let e={x:T(r,"x","isNaN")};return v.runKernel(un,e)}var ac=I({isNaN_:_D});function OD(r,t=.2){let o={x:T(r,"x","leakyRelu")},n={alpha:t};return v.runKernel(Xs,o,n)}var mi=I({leakyRelu_:OD});function PD(r,t){let e=T(r,"a","less","string_or_numeric"),o=T(t,"b","less","string_or_numeric");[e,o]=xt(e,o),Rt(e.shape,o.shape);let n={a:e,b:o};return v.runKernel(mn,n)}var ic=I({less_:PD});function LD(r,t){let e=T(r,"a","lessEqual","string_or_numeric"),o=T(t,"b","lessEqual","string_or_numeric");[e,o]=xt(e,o),Rt(e.shape,o.shape);let n={a:e,b:o};return v.runKernel(fn,n)}var ko=I({lessEqual_:LD});function Jh(r,t,e){if(e<=0)throw new Error("The number of values should be positive.");let o={start:r,stop:t,num:e};return v.runKernel(js,{},o)}function MD(r,t=5,e=1,o=1,n=.5){let s=T(r,"x","localResponseNormalization");E(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),E(fo(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let a=s,i=!1;s.rank===3&&(i=!0,a=P(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let p={x:a},l={depthRadius:t,bias:e,alpha:o,beta:n},c=v.runKernel("LRN",p,l);return i?P(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var pc=I({localResponseNormalization_:MD});function BD(r){let e={x:T(r,"x","log","float32")};return v.runKernel("Log",e)}var ur=I({log_:BD});function VD(r){let e={x:T(r,"x","log1p")};return v.runKernel(dn,e)}var fi=I({log1p_:VD});function x0(r){return E(Wr(r),()=>"The f passed in grad(f) must be a function"),(t,e)=>{let o=T(t,"x","tf.grad","string_or_numeric"),n=e!=null?T(e,"dy","tf.grad"):null;return v.tidy(()=>{let{value:s,grads:a}=v.gradients(()=>r(o),[o],n);return n!=null&&Mt(s.shape,n.shape,"The shape of dy passed in grad(f)(x, dy) must match the shape returned by f(x)"),Lu(a),a[0]})}}function y0(r){return E(Wr(r),()=>"The f passed in grads(f) must be a function"),(t,e)=>{E(Array.isArray(t),()=>"The args passed in grads(f)(args) must be an array of `Tensor`s or `TensorLike`s");let o=To(t,"args","tf.grads","string_or_numeric"),n=e!=null?T(e,"dy","tf.grads"):null;return v.tidy(()=>{let{value:s,grads:a}=v.gradients(()=>r(...o),o,n);return n!=null&&Mt(s.shape,n.shape,"The shape of dy passed in grads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),Lu(a),a})}}function b0(r){return E(Wr(r),()=>"The f passed in valueAndGrad(f) must be a function"),(t,e)=>{E(t instanceof Et,()=>"The x passed in valueAndGrad(f)(x) must be a tensor"),E(e==null||e instanceof Et,()=>"The dy passed in valueAndGrad(f)(x, dy) must be a tensor");let{grads:o,value:n}=v.gradients(()=>r(t),[t],e);return Lu(o),{grad:o[0],value:n}}}function C0(r){return E(Wr(r),()=>"The f passed in valueAndGrads(f) must be a function"),(t,e)=>{E(Array.isArray(t)&&t.every(n=>n instanceof Et),()=>"The args passed in valueAndGrads(f)(args) must be array of tensors"),E(e==null||e instanceof Et,()=>"The dy passed in valueAndGrads(f)(args, dy) must be a tensor");let o=v.gradients(()=>r(...t),t,e);return e!=null&&Mt(o.value.shape,e.shape,"The shape of dy passed in valueAndGrads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),Lu(o.grads),o}}function Pu(r,t){E(Wr(r),()=>"The f passed in variableGrads(f) must be a function"),E(t==null||Array.isArray(t)&&t.every(l=>l instanceof qr),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let e=t!=null;if(!e){t=[];for(let l in v.registeredVariables)t.push(v.registeredVariables[l])}let o=e?t.filter(l=>!l.trainable):null,n=t.length;t=t.filter(l=>l.trainable),E(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${n} variables is trainable.`);let s=!0,{value:a,grads:i}=v.gradients(r,t,null,s);E(i.some(l=>l!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),E(a.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${a.rank} tensor`);let p={};return t.forEach((l,c)=>{i[c]!=null&&(p[l.name]=i[c])}),o!=null&&o.forEach(l=>p[l.name]=null),{value:a,grads:p}}function Ne(r){return v.customGrad(r)}function Lu(r){if(r.filter(e=>e==null).length>0)throw new Error(`Cannot compute gradient of y=f(x) with respect to x. Make sure that
    the f you passed encloses all operations that lead from x to y.`)}function GD(r){let e={x:T(r,"x","softplus")};return v.runKernel(An,e)}var di=I({softplus_:GD});function zD(r){let t=T(r,"x","logSigmoid");return Ne(o=>({value:fe(di(fe(o))),gradFunc:a=>X(a,Je(fe(o)))}))(t)}var lc=I({logSigmoid_:zD});function WD(r,t){let e=T(r,"a","sub"),o=T(t,"b","sub");[e,o]=xt(e,o);let n={a:e,b:o};return v.runKernel("Sub",n)}var lt=I({sub_:WD});function UD(r,t=-1){let e=T(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return Ne((n,s)=>{let i=tr(n,t,!0),p=lt(n,i),l=lt(dt(p,"float32"),ur(Nt(Le(p),t,!0)));return s([l]),{value:l,gradFunc:(u,m)=>{let[f]=m,d=!0,h=Le(f);return lt(u,X(Nt(u,t,d),h))}}})(e)}var cc=I({logSoftmax_:UD});function HD(r,t=null,e=!1){let o=T(r,"x","logSumExp"),n=Uo(t,o.shape),s=tr(o,n,!0),a=lt(o,s),i=Le(a),p=Nt(i,n),l=ur(p),c=ot(P(s,l.shape),l);if(e){let u=vo(c.shape,n);return P(c,u)}return c}var hi=I({logSumExp_:HD});function qD(r,t){let e=T(r,"a","logicalAnd","bool"),o=T(t,"b","logicalAnd","bool");Rt(e.shape,o.shape);let n={a:e,b:o};return v.runKernel(hn,n)}var eo=I({logicalAnd_:qD});function KD(r){let e={x:T(r,"x","logicalNot","bool")};return v.runKernel(gn,e)}var gi=I({logicalNot_:KD});function XD(r,t){let e=T(r,"a","logicalOr","bool"),o=T(t,"b","logicalOr","bool");Rt(e.shape,o.shape);let n={a:e,b:o};return v.runKernel(xn,n)}var xi=I({logicalOr_:XD});function jD(r,t){let e=T(r,"a","logicalXor","bool"),o=T(t,"b","logicalXor","bool");return Rt(e.shape,o.shape),eo(xi(r,t),gi(eo(r,t)))}var uc=I({logicalXor_:jD});var Mu=2147483648;function YD(r,t,e="left"){let o=T(r,"sortedSequence","searchSorted"),n=T(t,"values","searchSorted"),s=o.shape[o.shape.length-1],a=n.shape[n.shape.length-1],i=P(o,[-1,s]),p=P(n,[-1,a]);if(i.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(i.shape[0]!==p.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(St(p.shape)>=Mu)throw new Error(`values tensor size must less than ${Mu}`);if(i.shape[1]>=Mu)throw new Error(`trailing dim_size must less than ${Mu} for int32 output type, was ${i.shape[1]}`);let l={sortedSequence:i,values:p},c={side:e};return v.runKernel(Sa,l,c)}var Sp=I({searchSorted_:YD});function tg(r,t){return Sp(r,t,"left")}function ZD(r,t,e,o,n){let s=T(r,"x","maxPool"),a=1,i=s,p=!1;s.rank===3&&(p=!0,i=P(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${i.rank}.`),E(Ie(e,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`),ee("maxPool",o,n);let l={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n},u=v.runKernel(Zs,l,c);return p?P(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var yi=I({maxPool_:ZD});function QD(r,t=[1,1,1],e,o,n,s="NDHWC"){let a=T(r,"x","maxPool3d"),i=a,p=!1;a.rank===4&&(p=!0,i=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),ee("maxPool3d",o,n);let l={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},u=v.runKernel(Qs,l,c);return p?P(u,[u.shape[1],u.shape[2],u.shape[3],u.shape[4]]):u}var eg=I({maxPool3d_:QD});function JD(r,t,e,o,n=!1){let a={x:T(r,"x","maxPoolWithArgmax")},i={filterSize:t,strides:e,pad:o,includeBatchInIndex:n},p=v.runKernel(Js,a,i);return{result:p[0],indexes:p[1]}}var rg=I({maxPoolWithArgmax_:JD});function tF(r,t){let e=T(r,"a","maximum"),o=T(t,"b","maximum");[e,o]=xt(e,o),e.dtype==="bool"&&(e=dt(e,"int32"),o=dt(o,"int32")),Rt(e.shape,o.shape);let n={a:e,b:o};return v.runKernel(yn,n)}var bi=I({maximum_:tF});function eF(r,t=null,e=!1){let n={x:T(r,"x","mean")},s={axis:t,keepDims:e};return v.runKernel(ta,n,s)}var ro=I({mean_:eF});function Me(r,t="float32"){if(t==="complex64"){let o=Me(r,"float32"),n=Me(r,"float32");return $e(o,n)}let e=Qi(St(r),t);return v.makeTensor(e,r,t)}function Pr(r,t="float32"){if(t==="complex64"){let o=Pr(r,"float32"),n=Me(r,"float32");return $e(o,n)}let e=tl(St(r),t);return v.makeTensor(e,r,t)}function og(r,t,{indexing:e="xy"}={}){if(e!=="xy"&&e!=="ij")throw new TypeError(`${e} is not a valid third argument to meshgrid`);if(r===void 0)return[];let o=T(r,"x","meshgrid",r instanceof Et?r.dtype:"float32");if(t===void 0)return[o];let n=T(t,"y","meshgrid",t instanceof Et?t.dtype:"float32"),s=St(o.shape),a=St(n.shape);return e==="xy"?(o=P(o,[1,-1]),n=P(n,[-1,1]),[It(Pr([a,1],o.dtype),o),It(n,Pr([1,s],n.dtype))]):(o=P(o,[-1,1]),n=P(n,[1,-1]),[It(o,Pr([1,a],o.dtype)),It(Pr([s,1],n.dtype),n)])}function rF(r,t){let e=T(r,"a","minimum"),o=T(t,"b","minimum");[e,o]=xt(e,o),e.dtype==="bool"&&(e=dt(e,"int32"),o=dt(o,"int32")),Rt(e.shape,o.shape);let n={a:e,b:o};return v.runKernel(bn,n)}var Ci=I({minimum_:rF});function oF(r,t,e){E(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);let o=T(r,"x","mirrorPad");if(o.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");E(t.length===o.rank,()=>`Padding doesn't match input. Must be ${o.rank}. Got ${t.length}.`);let n=e==="reflect"?1:0;for(let i=0;i<o.rank;i++)E(t[i].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),E(t[i][0]>=0&&t[i][0]<=o.shape[i]-n&&t[i][1]>=0&&t[i][1]<=o.shape[i]-n,()=>`Padding in dimension ${i} cannot be greater than or equal to ${o.shape[i]-n} or less than 0 for input of shape ${o.shape}`);let s={paddings:t,mode:e},a={x:o};return v.runKernel(ea,a,s)}var mc=I({mirrorPad_:oF});function nF(r,t){let e=T(r,"a","mod"),o=T(t,"b","mod");[e,o]=xt(e,o);let n={a:e,b:o};return v.runKernel("Mod",n)}var fc=I({mod_:nF});function sF(r,t=null,e=!1){r=T(r,"x","moments");let o=Uo(t,r.shape),n=ro(r,o,e),s=n.shape;e||(s=vo(n.shape,o));let a=ne(lt(dt(r,"float32"),P(n,s))),i=ro(a,o,e);return{mean:n,variance:i}}var ng=I({moments_:sF});function aF(r,t,e,o){let n=T(t,"data","multiRNNCell"),s=To(e,"c","multiRNNCell"),a=To(o,"h","multiRNNCell"),i=n,p=[];for(let u=0;u<r.length;u++){let m=r[u](i,s[u],a[u]);p.push(m[0]),p.push(m[1]),i=m[1]}let l=[],c=[];for(let u=0;u<p.length;u+=2)l.push(p[u]),c.push(p[u+1]);return[l,c]}var sg=I({multiRNNCell_:aF});function iF(r,t,e,o=!1){let n=T(r,"logits","multinomial"),s=n.size,a=n.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);e=e||Math.random();let p={logits:a===1?P(n,[1,-1]):n},l={numSamples:t,seed:e,normalized:o},c=v.runKernel(oa,p,l);return a===1?P(c,[c.size]):c}var ag=I({multinomial_:iF});function pF(r,t){let e=T(r,"a","notEqual","string_or_numeric"),o=T(t,"b","notEqual","string_or_numeric");[e,o]=xt(e,o),Rt(e.shape,o.shape);let n={a:e,b:o};return v.runKernel(Tn,n)}var Ti=I({notEqual_:pF});function lF(r){let e={x:T(r,"x","onesLike")};return v.runKernel(ia,e)}var dc=I({onesLike_:lF});function cF(r,t){let e=T(r,"v1","outerProduct"),o=T(t,"v2","outerProduct");E(e.rank===1&&o.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${e.rank} and ${o.rank}.`);let n=P(e,[-1,1]),s=P(o,[1,-1]);return It(n,s)}var ig=I({outerProduct_:cF});function uF(r,t,e=0){let o=T(r,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:o};return v.runKernel(ca,s,n)}var er=I({pad_:uF});function mF(r,t,e=0){return E(t.length===2,()=>"Invalid number of paddings. Must be length of 2."),er(r,[t],e)}var pg=I({pad1d_:mF});function fF(r,t,e=0){return E(t.length===2&&t[0].length===2&&t[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),er(r,t,e)}var lg=I({pad2d_:fF});function dF(r,t,e=0){return E(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),er(r,t,e)}var cg=I({pad3d_:dF});function hF(r,t,e=0){return E(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),er(r,t,e)}var ug=I({pad4d_:hF});function gF(r,t,e){let o=T(r,"x","spaceToBatchND");E(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),E(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),E(o.shape.reduce((a,i,p)=>p>0&&p<=t.length?a&&(i+e[p-1][0]+e[p-1][1])%t[p-1]===0:a,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:e};return v.runKernel(ka,n,s)}var wi=I({spaceToBatchND_:gF});function xF(r,t,e,o,n,s,a){n==null&&(n=[1,1]),s==null&&(s=1),o===0&&(o="valid");let i=T(r,"x","maxPool"),p=i,l=!1;i.rank===3&&(l=!0,p=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(Ie(s,n),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${n}'`);let c=Ph(p.shape,t,s,n,o),u=[c.dilationHeight,c.dilationWidth],m;o==="same"?m=bF([c.filterHeight,c.filterWidth],u):m=[[0,0],[0,0]];let f=u[0]===1&&u[1]===1,[d,h]=yF([c.inHeight,c.inWidth],u,m),g=f?o:"valid",x=f?p:wi(p,u,d),w=(e==="avg"?()=>si(x,t,s,g,a):()=>yi(x,t,s,g,a))(),S=f?w:ai(w,u,h);return l?P(S,[S.shape[1],S.shape[2],S.shape[3]]):S}function yF(r,t,e){let o=e.map(c=>c[0]),n=e.map(c=>c[1]),s=r.concat(o,n),a=t.map((c,u)=>(c-s[u]%c)%c),i=n.map((c,u)=>c+a[u]),p=t.map((c,u)=>[o[u],i[u]]),l=t.map((c,u)=>[0,a[u]]);return[p,l]}function bF(r,t){let o=r.map((a,i)=>a+(a-1)*(t[i]-1)).map(a=>a-1),n=o.map(a=>Math.floor(a/2)),s=o.map((a,i)=>a-n[i]);return o.map((a,i)=>[n[i],s[i]])}var hc=I({pool_:xF});function CF(r,t){let e=T(r,"x","prelu"),o=T(t,"alpha","prelu"),n={x:e,alpha:o};return v.runKernel(ma,n)}var Si=I({prelu_:CF});function TF(r,t=null,e=!1){let o=T(r,"x","prod");o.dtype==="bool"&&(o=dt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return v.runKernel(fa,n,s)}var gc=I({prod_:TF});function wF(r,t,e,o){let n=r.map((c,u)=>T(c,`tensors${u}`,"raggedGather","int32")),s=T(t,"paramsDenseValues","raggedGather"),a=T(e,"indices","raggedGather","int32"),i={paramsNestedSplits:n,paramsDenseValues:s,indices:a},p={outputRaggedRank:o},l=v.runKernel(da,i,p);return{outputNestedSplits:l.slice(0,l.length-1),outputDenseValues:l[l.length-1]}}var mg=I({raggedGather_:wF});function SF(r,t,e,o,n){let s=T(r,"shape","raggedTensorToTensor","int32"),a=T(t,"values","raggedTensorToTensor"),i=T(e,"defaultValue","raggedTensorToTensor",a.dtype),p=o.map((u,m)=>T(u,`tensors${m}`,"raggedTensorToTensor","int32")),l={shape:s,values:a,defaultValue:i,rowPartitionTensors:p},c={rowPartitionTypes:n};return v.runKernel(ha,l,c)}var fg=I({raggedTensorToTensor_:SF});function IF(r,t,e){let o=St(r),n=null;if(e==null||e==="float32")n=new Float32Array(o);else if(e==="int32")n=new Int32Array(o);else if(e==="bool")n=new Uint8Array(o);else throw new Error(`Unknown data type ${e}`);for(let s=0;s<o;s++)n[s]=t();return v.makeTensor(n,r,e)}var dg=I({rand_:IF});var zu=Ld(Tg());var Ni=class{constructor(t,e,o,n,s){this.mean=t,this.stdDev=e,this.dtype=o,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=zu.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,o=!1;for(;!o;){let n,s,a;do n=2*this.random()-1,s=2*this.random()-1,a=n*n+s*s;while(a>=1||a===0);let i=Math.sqrt(-2*Math.log(a)/a);t=this.mean+this.stdDev*n*i,e=this.mean+this.stdDev*s*i,(!this.truncated||this.isValidTruncated(t))&&(o=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}},Vu=class{constructor(t,e,o,n){this.alpha=t,this.beta=1/e,this.dtype=o;let s=n||Math.random();this.randu=zu.alea(s.toString()),this.randn=new Ni(0,1,o,!1,this.randu()),t<1?this.d=t+2/3:this.d=t-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let t,e,o,n,s,a;for(;;){do n=this.randn.nextValue(),a=1+this.c*n;while(a<=0);if(a*=a*a,t=n*n,e=1-.331*t*t,o=.5*t+this.d*(1-a+Math.log(a)),s=this.randu(),s<e||Math.log(s)<o)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(t){return this.dtype==="float32"?t:Math.round(t)}},Gu=class{constructor(t=0,e=1,o,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=o,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=zu.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function AF(r,t,e=1,o="float32",n){if(e==null&&(e=1),o==null&&(o="float32"),o!=="float32"&&o!=="int32")throw new Error(`Unsupported data type ${o}`);let s=new Vu(t,e,o,n),a=rt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var wg=I({randomGamma_:AF});function DF(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error(`Unsupported data type ${o}`);let s=new Ni(t,e,o,!1,n),a=rt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var xc=I({randomNormal_:DF});function FF(r,t,e){if(t!=null&&t==="bool")throw new Error(`Unsupported data type ${t}`);return xc(r,0,1,t,e)}var Sg=I({randomStandardNormal_:FF});function _F(r,t=0,e=1,o="float32",n){let s=rt(r,o),a=new Gu(t,e,null,n);for(let i=0;i<s.values.length;i++)s.values[i]=a.nextValue();return s.toTensor()}var yc=I({randomUniform_:_F});function Eo(r,t,e=1,o="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:t,step:e,dtype:o};return v.runKernel(ga,{},n)}function OF(r){let e={x:T(r,"x","reciprocal")};return v.runKernel(wn,e)}var bc=I({reciprocal_:OF});function PF(r){let e={x:T(r,"x","relu")};return v.runKernel(Sn,e)}var Lr=I({relu_:PF});function LF(r){let e={x:T(r,"x","relu6")};return v.runKernel(In,e)}var vi=I({relu6_:LF});function MF(r,t){let o={x:T(r,"x","reverse")},n={dims:t};return v.runKernel(Ta,o,n)}var Ae=I({reverse_:MF});function BF(r){let t=T(r,"x","reverse");return E(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),Ae(t,0)}var Ig=I({reverse1d_:BF});function VF(r,t){let e=T(r,"x","reverse");return E(e.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${e.rank}.`),Ae(e,t)}var Ng=I({reverse2d_:VF});function GF(r,t){let e=T(r,"x","reverse");return E(e.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${e.rank}.`),Ae(e,t)}var vg=I({reverse3d_:GF});function zF(r,t){let e=T(r,"x","reverse");return E(e.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${e.rank}.`),Ae(e,t)}var kg=I({reverse4d_:zF});function WF(r){let e={x:T(r,"x","round")};return v.runKernel(Nn,e)}var ki=I({round_:WF});function UF(r){let e={x:T(r,"x","rsqrt","float32")};return v.runKernel(vn,e)}var Cc=I({rsqrt_:UF});function HF(r){let e={x:T(r,"x","selu")};return v.runKernel(kn,e)}var Tc=I({selu_:HF});function qF(r,t,e,o,n,s=[1,1],a="NHWC"){let i=T(r,"x","separableConv2d"),p=T(t,"depthwiseFilter","separableConv2d"),l=T(e,"pointwiseFilter","separableConv2d"),c=i,u=!1;if(i.rank===3&&(u=!0,c=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");E(c.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${c.rank}.`),E(p.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${p.rank}.`),E(l.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${p.rank}.`),E(l.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${l.shape[0]}.`),E(l.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${l.shape[1]}.`);let m=p.shape[2],f=p.shape[3];E(l.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${l.shape[2]}.`);let d=No(c,p,o,n,a,s),g=_r(d,l,1,"valid",a);return u?P(g,[g.shape[1],g.shape[2],g.shape[3]]):g}var wc=I({separableConv2d_:qF});async function KF(r,t){let e=T(r,"x","setdiff1d"),o=T(t,"y","setdiff1d");E(e.dtype===o.dtype,()=>`x and y should have the same dtype, but got x (${e.dtype}) and y (${o.dtype}).`),E(e.rank===1,()=>`x should be 1D tensor, but got x (${e.shape}).`),E(o.rank===1,()=>`y should be 1D tensor, but got y (${o.shape}).`);let n=await e.data(),s=await o.data(),a=new Set(s),i=0;for(let c=0;c<n.length;c++)a.has(n[c])||i++;let p=new At([i],e.dtype),l=new At([i],"int32");for(let c=0,u=0;c<n.length;c++)a.has(n[c])||(p.values[u]=n[c],l.values[u]=c,u++);return[p.toTensor(),l.toTensor()]}var Eg=KF;function XF(r){let e={x:T(r,"x","sign")};return v.runKernel($n,e)}var Sc=I({sign_:XF});function jF(r){let e={x:T(r,"x","sin","float32")};return v.runKernel("Sin",e)}var Ic=I({sin_:jF});function YF(r){let e={x:T(r,"x","sinh")};return v.runKernel(En,e)}var Nc=I({sinh_:YF});function ZF(r,t,e){let o=T(r,"x","slice1d");return E(o.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${o.rank} tensor`),yt(o,[t],[e])}var $g=I({slice1d_:ZF});function QF(r,t,e){let o=T(r,"x","slice2d");return E(o.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${o.rank} tensor`),yt(o,t,e)}var Rg=I({slice2d_:QF});function JF(r,t,e){let o=T(r,"x","slice3d");return E(o.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${o.rank} tensor`),yt(o,t,e)}var Ag=I({slice3d_:JF});function t_(r,t,e){let o=T(r,"x","slice4d");return E(o.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${o.rank} tensor`),yt(o,t,e)}var Dg=I({slice4d_:t_});function e_(r,t=-1){let e=T(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let o={logits:e},n={dim:t};return v.runKernel($a,o,n)}var vc=I({softmax_:e_});function r_(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let t={input:r};return v.runKernel("FFT",t)}var $o=I({fft_:r_});function o_(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let t={input:r};return v.runKernel(qs,t)}var oo=I({ifft_:o_});function n_(r){let t=r.shape[r.shape.length-1],e=r.size/t,o;if(t<=2){let n=P(r,[e,t]);o=oo(n)}else{let n=[e,2*(t-1)],s=P(Zr(r),[e,t]),a=P(So(r),[e,t]),i=Ae(yt(s,[0,1],[e,t-2]),1),p=X(Ae(yt(a,[0,1],[e,t-2]),1),it(-1)),l=Ot([s,i],1),c=Ot([a,p],1),u=P($e(l,c),[n[0],n[1]]);o=oo(u)}if(o=Zr(o),r.rank===3&&r.shape[0]!==0){let n=o,s=r.shape[0];o=P(o,[s,o.shape[0]/s,o.shape[1]]),n.dispose()}return o}var Ei=I({irfft_:n_});function s_(r,t,e=0){let n={x:T(r,"x","split")},s={numOrSizeSplits:t,axis:e};return v.runKernel(Ea,n,s)}var mr=I({split_:s_});function a_(r,t){E(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let e=r.shape[r.shape.length-1],o=r.size/e,n;if(t!=null&&t<e){let d=r.shape.map(g=>0),h=r.shape.map(g=>g);h[r.shape.length-1]=t,n=yt(r,d,h),e=t}else if(t!=null&&t>e){let d=r.shape.map(h=>h);d[r.shape.length-1]=t-e,n=Ot([r,Me(d)],r.shape.length-1),e=t}else n=r;let s=Qt(n),a=P($e(n,s),[o,e]),i=$o(a),p=Math.floor(e/2)+1,l=Zr(i),c=So(i),u=mr(l,[p,e-p],l.shape.length-1),m=mr(c,[p,e-p],c.shape.length-1),f=n.shape.slice();return f[n.shape.length-1]=p,P($e(u[0],m[0]),f)}var Ro=I({rfft_:a_});function i_(r,t){let e=T(r,"a","squaredDifference"),o=T(t,"b","squaredDifference");[e,o]=xt(e,o),Rt(e.shape,o.shape);let n={a:e,b:o},s={};return v.runKernel(Fn,n,s)}var $i=I({squaredDifference_:i_});function p_(r,t){let e=T(r,"x","squeeze","string_or_numeric");return P(e,Md(e.shape,t).newShape)}var Ao=I({squeeze_:p_});function l_(r,t=0){let e=To(r,"tensors","stack","string_or_numeric");E(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&E(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let o=e,n={axis:t};return v.runKernel(la,o,n)}var de=I({stack_:l_});function c_(r,t=0){let o={x:T(r,"x","step")},n={alpha:t};return v.runKernel(On,o,n)}var Ri=I({step_:c_});function u_(r,t,e,o,n=0,s=0,a=0,i=0,p=0){let c={x:T(r,"x","stridedSlice","string_or_numeric")},u={begin:t,end:e,strides:o,beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:p};return v.runKernel(Oa,c,u)}var kc=I({stridedSlice_:u_});function m_(r){let e={x:T(r,"x","tan","float32")};return v.runKernel("Tan",e)}var Ec=I({tan_:m_});function Ce(r,t){Qe(r);let e=ye(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Re(r,null,e,t)}function Do(r,t,e){if(Qe(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let o=ye(r,e);if(o.length!==2&&o.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Re(r,t,o,e)}function Fg(r,t,e){if(Qe(r),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let o=ye(r,e);if(o.length!==4&&o.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return Re(r,t,o,e)}function _g(r,t,e){if(Qe(r),t!=null&&t.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let o=ye(r,e);if(o.length!==5&&o.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return Re(r,t,o,e)}function Og(r,t,e){if(Qe(r),t!=null&&t.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let o=ye(r,e);if(o.length!==6&&o.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return t=t||o,Re(r,t,o,e)}function f_(r,t=1,e=!0){let o=T(r,"x","topk");if(o.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let n=o.shape[o.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>n)throw new Error(`'k' passed to topk() must be <= the last dimension (${n}) but got ${t}`);let s={x:o},a={k:t,sorted:e},[i,p]=v.runKernel(Ga,s,a);return{values:i,indices:p}}var $c=I({topk_:f_});function d_(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new Ni(t,e,o,!0,n),a=rt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var Pg=I({truncatedNormal_:d_});function h_(r,t=0){let e=T(r,"x","unique","string_or_numeric");E(e.rank>0,()=>"The input tensor must be at least 1D");let o={x:e},n={axis:t},[s,a]=v.runKernel(Wa,o,n);return{values:s,indices:a}}var Rc=I({unique_:h_});function g_(r,t,e){let o=T(r,"x","unsortedSegmentSum"),n=T(t,"segmentIds","unsortedSegmentSum","int32");E(fo(e),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},a={numSegments:e};return v.runKernel(Ha,s,a)}var Ac=I({unsortedSegmentSum_:g_});function x_(r,t=0){let e=T(r,"x","unstack","string_or_numeric");E(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let o={value:e},n={axis:t};return v.runKernel(Ua,o,n)}var De=I({unstack_:x_});function Lg(r,t){return Sp(r,t,"right")}function Mg(r,t=!0,e,o){return v.makeVariable(r,t,e,o)}function Wu(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let o=rt(r,"int32"),n=rt([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let a=o.indexToLoc(e[s]),i=s*r.length;n.values.set(a,i)}return n.toTensor()}async function y_(r){let t=T(r,"condition","whereAsync","bool"),e=await t.data(),o=Wu(t.shape,e);return r!==t&&t.dispose(),o}var Dc=y_;async function b_(r,t,e){let o=T(r,"tensor","boolMask"),n=T(t,"mask","boolMask","bool"),s=e==null?0:e,a=n.rank,i=o.shape;E(a>0,()=>"mask cannot be scalar"),Mt(i.slice(s,s+a),n.shape,"mask's shape must match the first K dimensions of tensor's shape,");let p=1;for(let h=s;h<s+a;h++)p*=i[h];let l=i.slice(0,s).concat([p],i.slice(s+a)),c=P(o,l),u=P(n,[-1]),m=await Dc(u),f=Ao(m,[1]),d=ci(c,f,s);return r!==o&&o.dispose(),t!==n&&n.dispose(),f.dispose(),c.dispose(),u.dispose(),m.dispose(),d}var L0=b_;function C_(r,t,e,o,n=!0){let s=T(r,"v","movingAverage"),a=T(t,"x","movingAverage"),i=T(e,"decay","movingAverage");oh(s,a),E(Ve(s.shape,a.shape),()=>"Shape mismatch in v and x");let p=it(1),l=lt(p,i),c=X(lt(a,s),l);if(n){E(o!=null,()=>"When using zeroDebias: true, step is required.");let u=T(o,"step","movingAverage");c=Ct(c,lt(p,cr(i,u)))}return ot(s,c)}var M0=I({movingAverage_:C_});function T_(r,t,e){let o=T(r,"indices","scatterND","int32"),n=T(t,"updates","scatterND");Au(n,o,e);let s={indices:o,updates:n},a={shape:e};return v.runKernel(wa,s,a)}var B0=I({scatterND_:T_});function V0(r,t,e,o){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let n=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(e.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${e.length}, should be: ${s}.`);let a=t.size;if(!(t.rank===0||t.rank===1&&a===n))throw new Error(`sparseValues has incorrect shape ${t.shape}, should be [] or [${n}]`);if(t.dtype!==o.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}function S_(r,t,e,o=0){let n=T(r,"sparseIndices","sparseToDense","int32"),s=T(t,"sparseValues","sparseToDense","string_or_numeric"),a=T(o,"defaultValue","sparseToDense",s.dtype);V0(n,s,e,a);let i={sparseIndices:n,sparseValues:s,defaultValue:a},p={outputShape:e};return v.runKernel(_a,i,p)}var G0=I({sparseToDense_:S_});function I_(r,t){let e=T(t,"indices","gatherND","int32"),n={params:T(r,"x","gatherND","string_or_numeric"),indices:e};return v.runKernel(Hs,n)}var z0=I({gatherND_:I_});function W0(r,t){if(t==null)return r.shape.slice();if(Ve(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let o=0;o<r.shape.length;o++)t[o]==null&&r.shape[o]!=null?e.push(r.shape[o]):e.push(t[o]);return e}return t}function N_(r,t,e,o){let n=T(r,"x","dropout");if(E(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),E(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof Et?n.clone():n;let s=W0(n,e),a=1-t,i=Ct(li(ot(yc(s,0,1,"float32",o),a)),a);return X(n,i)}var U0=I({dropout_:N_});function Uu(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function Ip(r,t,e){let o=1-r%2,n=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+o-1);n[s]=t-e*Math.cos(a)}return Ce(n,"float32")}async function v_(r,t,e=1){let o=T(r,"predictions","inTopK"),n=T(t,"targets","inTopK");E(o.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${o.rank}`),E(o.rank-1===n.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${o.rank} and targets rank ${n.rank}`),Mt(o.shape.slice(0,o.shape.length-1),n.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=o.shape[o.shape.length-1];E(e>0&&e<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${e}`);let a=await o.data(),i=await n.data(),[p,l]=[a.length/s,s],c=Bd("bool",p);for(let u=0;u<p;u++){let m=u*l,f=a.subarray(m,m+l),d=[];for(let h=0;h<f.length;h++)d.push({value:f[h],index:h});d.sort((h,g)=>g.value-h.value),c[u]=0;for(let h=0;h<e;h++)if(d[h].index===i[u]){c[u]=1;break}}return r!==o&&o.dispose(),t!==n&&n.dispose(),me(c,n.shape,"bool")}var H0=v_;var Hu={};kt(Hu,{conv2d:()=>K0,depthwiseConv2d:()=>Y0,matMul:()=>Z0});function k_(r,t,e,o,n,s="NHWC",a){let i=r;r.rank===3&&(i=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=P(t,[1,t.shape[0],t.shape[1],t.shape[2]])),E(i.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${i.shape}.`),E(p.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${p.shape}.`),E(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let l=s==="NHWC"?i.shape[3]:i.shape[1],c=s==="NHWC"?p.shape[3]:p.shape[1];E(l===e[2],()=>`Error in conv2dDerFilter: depth of input ${l}) must match input depth in filter (${e[2]}.`),E(c===e[3],()=>`Error in conv2dDerFilter: depth of dy (${c}) must match output depth for filter (${e[3]}).`),ee("conv2dDerFilter",n,a);let u={x:i,dy:p},m={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,filterShape:e};return v.runKernel(Ts,u,m)}var q0=I({conv2DBackpropFilter_:k_});function Ai(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return X(r,Ri(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function Di(r,t){let e=t,o=Ru(r.shape,t.shape);return o.length>0&&(e=Nt(e,o)),P(e,r.shape)}function Fi(r,t,e,o){if(t==="linear")return r;if(t==="relu")return Lr(r);if(t==="elu")return pi(r);if(t==="relu6")return vi(r);if(t==="prelu")return Si(r,e);if(t==="leakyrelu")return mi(r,o);if(t==="sigmoid")return Je(r);throw new Error(`Unknown fused activation ${t}.`)}var _i=(r,t)=>!(r>0)||t==="linear";function E_({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:p="linear",preluActivationWeights:l,leakyreluAlpha:c}){if(p=p||"linear",_i(v.state.gradientDepth,p)===!1){E(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let $=_r(r,t,e,o,n,s,a);return i!=null&&($=ot($,i)),Fi($,p,l,c)}let u=T(r,"x","conv2d","float32"),m=T(t,"filter","conv2d","float32"),f=u,d=!1;u.rank===3&&(d=!0,f=P(u,[1,u.shape[0],u.shape[1],u.shape[2]])),E(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),ee("fused conv2d",o,a);let h=n==="NHWC"?f.shape[3]:f.shape[1];E(m.shape[2]===h,()=>`Error in conv2d: depth of input (${h}) must match input depth for filter ${m.shape[2]}.`),E(Ie(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let g=ni(f.shape,m.shape,e,s,o,a),x;i!=null&&(x=T(i,"bias","fused conv2d"),[x]=xt(x,u),n==="NHWC"?Rt(g.outShape,x.shape):(E(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),E(x.shape.length===0||x.shape[0]===g.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${g.outChannels})`)));let b;if(l!=null){let $=l.shape;if(E($.length<=1||$.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${$.length}.`),$.length===1)E($[0]===1||$[0]===g.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${$}) is not compatible with the number of output channels (${g.outChannels}).`);else if($.length===3)try{Rt($,g.outShape)}catch{let D=`Error in fused conv2d: PReLU activation weights (${$}) is not compatible with the output shape of the conv2d (${g.outShape}).`;throw Error(D)}b=T(l,"prelu weights","fused conv2d")}let w=($,A)=>{E(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[D,_,O,L]=A,M=Ai($,O,p);E(oi(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let B=Ou(_.shape,M,D,e,o),G=q0(_,M,D.shape,e,o),V=[B,G];if(L!=null){let U=Di(L,M);V.push(U)}return V},S={x:f,filter:m,bias:x,preluActivationWeights:b},k={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:c};return i==null?Ne((A,D,_)=>{let O=v.runKernel(Ln,S,k);return _([D,A,O]),d&&(O=P(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:w}})(f,m):Ne((A,D,_,O)=>{let L=v.runKernel(Ln,S,k);return O([D,A,L,_]),d&&(L=P(L,[L.shape[1],L.shape[2],L.shape[3]])),{value:L,gradFunc:w}})(f,m,x)}var K0=I({fusedConv2d_:E_});function $_(r,t,e,o,n,s=[1,1],a){let i=r;r.rank===3&&(i=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={x:i,dy:p},c={strides:o,pad:n,dimRoundingMode:a,dilations:s,filterShape:e};return v.runKernel(Ds,l,c)}var X0=I({depthwiseConv2dNativeBackpropFilter_:$_});function R_(r,t,e,o,n,s=[1,1],a){let i=t,p=!1;t.rank===3&&(p=!0,i=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={dy:i,filter:e},c={strides:o,pad:n,dimRoundingMode:a,dilations:s,inputShape:r},u=v.runKernel(Fs,l,c);return p?P(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var j0=I({depthwiseConv2dNativeBackpropInput_:R_});function A_({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:p="linear",preluActivationWeights:l,leakyreluAlpha:c}){if(_i(v.state.gradientDepth,p)===!1){let k=No(r,t,e,o,n,s,a);return i!=null&&(k=ot(k,i)),Fi(k,p,l,c)}let u=T(r,"x","depthwiseConv2d","float32"),m=T(t,"filter","depthwiseConv2d","float32"),f=u,d=!1;u.rank===3&&(d=!0,f=P(u,[1,u.shape[0],u.shape[1],u.shape[2]])),E(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),E(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),E(Ie(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),ee("fused depthwiseConv2d",o,a);let h=ni(f.shape,m.shape,e,s,o,a,!0),g;i!=null&&(g=T(i,"bias","fused conv2d"),[g]=xt(g,u),Rt(h.outShape,g.shape));let x;l!=null&&(x=T(l,"prelu weights","fused depthwiseConv2d"));let b=(k,$)=>{E(oi(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[A,D,_,O]=$,L=Ai(k,_,p),M=j0(D.shape,L,A,e,o,s,a),B=X0(D,L,A.shape,e,o,s,a);if(O!=null){let G=Di(g,L);return[M,B,G]}return[M,B]},w={x:f,filter:m,bias:g,preluActivationWeights:x},S={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:c};return i==null?Ne(($,A,D)=>{let _=v.runKernel(Mn,w,S);return D([A,$,_]),d&&(_=P(_,[_.shape[1],_.shape[2],_.shape[3]])),{value:_,gradFunc:b}})(f,m):Ne(($,A,D,_)=>{let O=v.runKernel(Mn,w,S);return _([A,$,O,D]),d&&(O=P(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:b}})(f,m,g)}var Y0=I({fusedDepthwiseConv2d_:A_});function D_({a:r,b:t,transposeA:e=!1,transposeB:o=!1,bias:n,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:i=.2}){if(_i(v.state.gradientDepth,s)===!1){let L=It(r,t,e,o);return n!=null&&(L=ot(L,n)),Fi(L,s,a,i)}let p=T(r,"a","fused matMul"),l=T(t,"b","fused matMul");[p,l]=xt(p,l);let c=e?p.shape[p.rank-2]:p.shape[p.rank-1],u=o?l.shape[l.rank-1]:l.shape[l.rank-2],m=e?p.shape[p.rank-1]:p.shape[p.rank-2],f=o?l.shape[l.rank-2]:l.shape[l.rank-1],d=p.shape.slice(0,-2),h=l.shape.slice(0,-2),g=St(d),x=St(h);E(c===u,()=>`Error in fused matMul: inner shapes (${c}) and (${u}) of Tensors with shapes ${p.shape} and ${l.shape} and transposeA=${e} and transposeB=${o} must match.`);let w=Rt(p.shape.slice(0,-2),l.shape.slice(0,-2)).concat([m,f]),S=e?P(p,[g,c,m]):P(p,[g,m,c]),k=o?P(l,[x,f,u]):P(l,[x,u,f]),$;n!=null&&($=T(n,"bias","fused matMul"),[$]=xt($,p),Rt(w,$.shape));let A;a!=null&&(A=T(a,"prelu weights","fused matMul"));let D=(L,M)=>{let[B,G,V,U]=M,H=Ai(P(L,V.shape),V,s),z,q;if(!e&&!o?(z=It(H,G,!1,!0),q=It(B,H,!0,!1)):!e&&o?(z=It(H,G,!1,!1),q=It(H,B,!0,!1)):e&&!o?(z=It(G,H,!1,!0),q=It(B,H,!1,!1)):(z=It(G,H,!0,!0),q=It(H,B,!0,!0)),n!=null){let j=Di(U,H);return[z,q,j]}else return[z,q]},_={a:S,b:k,bias:$,preluActivationWeights:A},O={transposeA:e,transposeB:o,activation:s,leakyreluAlpha:i};return n==null?Ne((M,B,G)=>{let V=v.runKernel(Pn,_,O);return G([M,B,V]),{value:P(V,w),gradFunc:D}})(S,k):Ne((M,B,G,V)=>{let U=v.runKernel(Pn,_,O);return V([M,B,U,G]),{value:P(U,w),gradFunc:D}})(S,k,$)}var Z0=I({fusedMatMul_:D_});function F_(r){return Ip(r,.54,.46)}var Q0=I({hammingWindow_:F_});function __(r){return Ip(r,.5,.5)}var qu=I({hannWindow_:__});function O_(r,t,e,o=!1,n=0){let s=0,a=[];for(;s+t<=r.size;)a.push(yt(r,s,t)),s+=e;if(o)for(;s<r.size;){let i=s+t-r.size,p=Ot([yt(r,s,t-i),Fr([i],n)]);a.push(p),s+=e}return a.length===0?Do([],[0,t]):P(Ot(a),[a.length,t])}var Ku=I({frame_:O_});function P_(r,t,e,o,n=qu){o==null&&(o=Uu(t));let s=Ku(r,t,e),a=X(s,n(t));return Ro(a,o)}var J0=I({stft_:P_});function L_(r,t,e,o,n="bilinear",s=0){let a=T(r,"image","cropAndResize"),i=T(t,"boxes","cropAndResize","float32"),p=T(e,"boxInd","cropAndResize","int32"),l=i.shape[0];E(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&i.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${l},4] but had shape ${i.shape}.`),E(p.rank===1&&p.shape[0]===l,()=>`Error in cropAndResize: boxInd must be have size [${l}] but had shape ${i.shape}.`),E(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),E(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),E(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let c={image:a,boxes:i,boxInd:p},u={method:n,extrapolationValue:s,cropSize:o};return v.runKernel(Es,c,u)}var tC=I({cropAndResize_:L_});function M_(r){let t=T(r,"image","flipLeftRight","float32");E(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return v.runKernel(zs,e,{})}var eC=I({flipLeftRight_:M_});function B_(r){let t=T(r,"image","grayscaleToRGB"),e=t.rank-1,o=t.shape[e];E(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),E(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,Or(t,n)}var rC=I({grayscaleToRGB_:B_});function V_(r,t,e=0,o=.5){let n=T(r,"image","rotateWithOffset","float32");E(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},a={radians:t,fillValue:e,center:o};return v.runKernel(Ka,s,a)}var oC=I({rotateWithOffset_:V_});function fr(r,t,e,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return e=Math.min(e,a),E(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),E(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),E(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),E(t.rank===1,()=>"scores must be a 1D tensor"),E(t.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${t.shape[0]}`),E(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}function G_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=T(r,"boxes","nonMaxSuppression","float32"),a=T(t,"scores","nonMaxSuppression","float32"),i=fr(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let p={maxOutputSize:e,iouThreshold:o,scoreThreshold:n};return v.runKernel(na,{boxes:s,scores:a},p)}var nC=I({nonMaxSuppression_:G_});function sC(r,t,e){let o=z_(r,t,e),n=o<0?-(o+1):o;r.splice(n,0,t)}function z_(r,t,e){return U_(r,t,e||W_)}function W_(r,t){return r>t?1:r<t?-1:0}function U_(r,t,e){let o=0,n=r.length,s=0,a=!1;for(;o<n;){s=o+(n-o>>>1);let i=e(t,r[s]);i>0?o=s+1:(n=s,a=!i)}return a?o:-o-1}function Xu(r,t,e,o,n){return Bg(r,t,e,o,n,0)}function ju(r,t,e,o,n,s){return Bg(r,t,e,o,n,0,!1,s,!0)}function Yu(r,t,e,o,n,s){return Bg(r,t,e,o,n,s,!0)}function Bg(r,t,e,o,n,s,a=!1,i=!1,p=!1){let l=[];for(let g=0;g<t.length;g++)t[g]>n&&l.push({score:t[g],boxIndex:g,suppressBeginIndex:0});l.sort(aC);let c=s>0?-.5/s:0,u=[],m=[];for(;u.length<e&&l.length>0;){let g=l.pop(),{score:x,boxIndex:b,suppressBeginIndex:w}=g;if(x<n)break;let S=!1;for(let k=u.length-1;k>=w;--k){let $=H_(r,b,u[k]);if($>=o){S=!0;break}if(g.score=g.score*q_(o,c,$),g.score<=n)break}g.suppressBeginIndex=u.length,S||(g.score===x?(u.push(b),m.push(g.score)):g.score>n&&sC(l,g,aC))}let f=u.length,d=e-f;i&&d>0&&(u.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let h={selectedIndices:u};return a&&(h.selectedScores=m),p&&(h.validOutputs=f),h}function H_(r,t,e){let o=r.subarray(t*4,t*4+4),n=r.subarray(e*4,e*4+4),s=Math.min(o[0],o[2]),a=Math.min(o[1],o[3]),i=Math.max(o[0],o[2]),p=Math.max(o[1],o[3]),l=Math.min(n[0],n[2]),c=Math.min(n[1],n[3]),u=Math.max(n[0],n[2]),m=Math.max(n[1],n[3]),f=(i-s)*(p-a),d=(u-l)*(m-c);if(f<=0||d<=0)return 0;let h=Math.max(s,l),g=Math.max(a,c),x=Math.min(i,u),b=Math.min(p,m),w=Math.max(x-h,0)*Math.max(b-g,0);return w/(f+d-w)}function q_(r,t,e){let o=Math.exp(t*e*e);return e<=r?o:0}function aC(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}async function K_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=T(r,"boxes","nonMaxSuppressionAsync"),a=T(t,"scores","nonMaxSuppressionAsync"),i=fr(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let p=await Promise.all([s.data(),a.data()]),l=p[0],c=p[1],{selectedIndices:u}=Xu(l,c,e,o,n);return s!==r&&s.dispose(),a!==t&&a.dispose(),Ce(u,"int32")}var iC=K_;function X_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=T(r,"boxes","nonMaxSuppression"),i=T(t,"scores","nonMaxSuppression"),p=fr(a,i,e,o,n,s);e=p.maxOutputSize,o=p.iouThreshold,n=p.scoreThreshold,s=p.softNmsSigma;let l={boxes:a,scores:i},c={maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},u=v.runKernel(aa,l,c);return{selectedIndices:u[0],selectedScores:u[1]}}var pC=I({nonMaxSuppressionWithScore_:X_});async function j_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=T(r,"boxes","nonMaxSuppressionAsync"),i=T(t,"scores","nonMaxSuppressionAsync"),p=fr(a,i,e,o,n,s);e=p.maxOutputSize,o=p.iouThreshold,n=p.scoreThreshold,s=p.softNmsSigma;let l=await Promise.all([a.data(),i.data()]),c=l[0],u=l[1],{selectedIndices:m,selectedScores:f}=Yu(c,u,e,o,n,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:Ce(m,"int32"),selectedScores:Ce(f)}}var lC=j_;function Y_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=T(r,"boxes","nonMaxSuppression"),i=T(t,"scores","nonMaxSuppression"),p=fr(a,i,e,o,n,null),l=p.maxOutputSize,c=p.iouThreshold,u=p.scoreThreshold,m={boxes:a,scores:i},f={maxOutputSize:l,iouThreshold:c,scoreThreshold:u,padToMaxOutputSize:s},d=v.runKernel(sa,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var cC=I({nonMaxSuppressionPadded_:Y_});async function Z_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=T(r,"boxes","nonMaxSuppressionAsync"),i=T(t,"scores","nonMaxSuppressionAsync"),p=fr(a,i,e,o,n,null),l=p.maxOutputSize,c=p.iouThreshold,u=p.scoreThreshold,[m,f]=await Promise.all([a.data(),i.data()]),{selectedIndices:d,validOutputs:h}=ju(m,f,l,c,u,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:Ce(d,"int32"),validOutputs:it(h,"int32")}}var uC=Z_;function Q_(r,t,e=!1,o=!1){let n=T(r,"images","resizeBilinear");E(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),E(o===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=P(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},p={alignCorners:e,halfPixelCenters:o,size:t},l=v.runKernel(Ca,i,p);return a?P(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Zu=I({resizeBilinear_:Q_});function J_(r,t,e=!1,o=!1){let n=T(r,"images","resizeNearestNeighbor");E(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),E(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),E(o===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=P(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},p={alignCorners:e,halfPixelCenters:o,size:t},l=v.runKernel(ba,i,p);return a?P(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Qu=I({resizeNearestNeighbor_:J_});function tO(r,t="binary",e=!1,o=.5){let n=T(r,"image","threshold"),s=.2989,a=.587,i=.114,p=n.shape[0]*n.shape[1],l=X(Ce([o]),255),c,u,m,f;if(E(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),E(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),E(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),E(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[c,u,m]=mr(n,[1,1,1],-1);let g=X(c,s),x=X(u,a),b=X(m,i);f=ot(ot(g,x),b)}else f=r;if(t==="otsu"){let g=Vl(dt(ki(f),"int32"),me([]),256);l=eO(g,p)}let d=e?ko(f,l):to(f,l);return dt(X(d,255),"int32")}function eO(r,t){let e=Ce([-1]),o=Ce([0]),n=Ce([0]),s,a,i,p,l,c;for(let u=0;u<r.size-1;u++){s=yt(r,0,u+1),a=yt(r,u+1),l=Ct(Nt(s),t),c=Ct(Nt(a),t);let m=Nt(X(s,Eo(0,s.size)));i=Ct(m,Nt(s));let f=Fr(a.shape,s.size),d=ot(Eo(0,a.size),f),h=X(a,d);p=Ct(Nt(h),Nt(a));let g=lt(i,p),x=lt(i,p),b=X(l,c);n=X(X(b,g),x);let w=to(n,o);o=He(w,n,o),e=He(w,Ce([u]),e)}return e}var mC=I({threshold_:tO});function rO(r,t,e="nearest",o="constant",n=0,s){let a=T(r,"image","transform","float32"),i=T(t,"transforms","transform","float32");E(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&(i.shape[0]===a.shape[0]||i.shape[0]===1)&&i.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),E(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let p={image:a,transforms:i},l={interpolation:e,fillMode:o,fillValue:n,outputShape:s};return v.runKernel(za,p,l)}var fC=I({transform_:rO});function oO(r,t,e){E(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),E(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`);let o=T(r,"a","bandPart");E(o.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${o.rank}.`);let n=o.shape,[s,a]=o.shape.slice(-2);if(!(t<=s))throw new Error(`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`);if(!(e<=a))throw new Error(`bandPart(): numUpper (${e}) must not be greater than the number of columns (${a}).`);t<0&&(t=s),e<0&&(e=a);let i=P(Eo(0,s,1,"int32"),[-1,1]),p=Eo(0,a,1,"int32"),l=lt(i,p),c=eo(ko(l,it(+t,"int32")),ui(l,it(-e,"int32"))),u=Me([s,a],o.dtype);return P(de(De(P(o,[-1,s,a])).map(m=>He(c,m,u))),n)}var dC=I({bandPart_:oO});function nO(r){let t;if(Array.isArray(r)){t=!1,E(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=r[0].shape[0];for(let s=1;s<r.length;++s)E(r[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${n})`)}else t=!0,r=mr(r,r.shape[0],0).map(n=>Ao(n,[0]));E(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],o=r;for(let n=0;n<r.length;++n)e.push(v.tidy(()=>{let s=o[n];if(n>0)for(let a=0;a<n;++a){let i=X(Nt(X(e[a],s)),e[a]);s=lt(s,i)}return Ct(s,Jr(s,"euclidean"))}));return t?de(e,0):e}var hC=I({gramSchmidt_:nO});function sO(r,t=!1){if(E(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return gC(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((p,l)=>p*l),o=De(P(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),n=[],s=[];o.forEach(p=>{let[l,c]=gC(p,t);n.push(l),s.push(c)});let a=P(de(n,0),r.shape),i=P(de(s,0),r.shape);return[a,i]}}function gC(r,t=!1){return v.tidy(()=>{E(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],o=r.shape[1],n=oc(e),s=Oe(r),a=Do([[1]],[1,1]),i=Oe(a),p=e>=o?o:e;for(let l=0;l<p;++l){let c=s,u=i,m=n;[i,s,n]=v.tidy(()=>{let f=yt(s,[l,l],[e-l,1]),d=Jr(f),h=yt(s,[l,l],[1,1]),g=He(to(h,0),Do([[-1]]),Do([[1]])),x=lt(h,X(g,d)),b=Ct(f,x);b.shape[0]===1?i=Oe(a):i=Ot([a,yt(b,[1,0],[b.shape[0]-1,b.shape[1]])],0);let w=fe(Ct(It(g,x),d)),S=yt(s,[l,0],[e-l,o]),k=X(w,i),$=Io(i);if(l===0)s=lt(S,It(k,It($,S)));else{let _=lt(S,It(k,It($,S)));s=Ot([yt(s,[0,0],[l,o]),_],0)}let A=Io(k),D=yt(n,[0,l],[e,n.shape[1]-l]);if(l===0)n=lt(D,It(It(D,i),A));else{let _=lt(D,It(It(D,i),A));n=Ot([yt(n,[0,0],[e,l]),_],1)}return[i,s,n]}),te([c,u,m])}return!t&&e>o&&(n=yt(n,[0,0],[e,o]),s=yt(s,[0,0],[o,o])),[n,s]})}var xC=I({qr_:sO});var Kt;(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(Kt||(Kt={}));function aO(r,t,e=Kt.SUM_BY_NONZERO_WEIGHTS){let o=T(r,"losses","computeWeightedLoss"),n=null;t!=null&&(n=T(t,"weights","computeWeightedLoss"));let s=n==null?o:X(o,n);if(e===Kt.NONE)return s;if(e===Kt.SUM)return Nt(s);if(e===Kt.MEAN){if(n==null)return ro(s);{let a=o.size/n.size,i=Ct(Nt(s),Nt(n));return a>1?Ct(i,it(a)):i}}if(e===Kt.SUM_BY_NONZERO_WEIGHTS){if(n==null)return Ct(Nt(s),it(o.size));{let a=X(n,Pr(o.shape)),i=dt(Nt(Ti(a,it(0))),"float32");return Ct(Nt(s),i)}}throw Error(`Unknown reduction: ${e}`)}var Te=I({computeWeightedLoss_:aO});function iO(r,t,e,o=Kt.SUM_BY_NONZERO_WEIGHTS){let n=T(r,"labels","absoluteDifference"),s=T(t,"predictions","absoluteDifference"),a=null;e!=null&&(a=T(e,"weights","absoluteDifference")),Mt(n.shape,s.shape,"Error in absoluteDifference: ");let i=oe(lt(n,s));return Te(i,a,o)}var yC=I({absoluteDifference_:iO});function pO(r,t,e,o,n=Kt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"labels","cosineDistance"),a=T(t,"predictions","cosineDistance"),i=null;o!=null&&(i=T(o,"weights","cosineDistance")),Mt(s.shape,a.shape,"Error in cosineDistance: ");let p=it(1),l=lt(p,Nt(X(s,a),e,!0));return Te(l,i,n)}var bC=I({cosineDistance_:pO});function lO(r,t,e,o=Kt.SUM_BY_NONZERO_WEIGHTS){let n=T(r,"labels","hingeLoss"),s=T(t,"predictions","hingeLoss"),a=null;e!=null&&(a=T(e,"weights","hingeLoss")),Mt(n.shape,s.shape,"Error in hingeLoss: ");let i=it(1);n=lt(X(it(2),n),i);let p=Lr(lt(i,X(n,s)));return Te(p,a,o)}var CC=I({hingeLoss_:lO});function cO(r,t,e,o=1,n=Kt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"labels","huberLoss"),a=T(t,"predictions","huberLoss"),i=null;e!=null&&(i=T(e,"weights","huberLoss")),Mt(s.shape,a.shape,"Error in huberLoss: ");let p=it(o),l=oe(lt(a,s)),c=Ci(l,p),u=lt(l,c),m=ot(X(it(.5),ne(c)),X(p,u));return Te(m,i,n)}var TC=I({huberLoss_:cO});function uO(r,t,e,o=1e-7,n=Kt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"labels","logLoss"),a=T(t,"predictions","logLoss"),i=null;e!=null&&(i=T(e,"weights","logLoss")),Mt(s.shape,a.shape,"Error in logLoss: ");let p=it(1),l=it(o),c=fe(X(s,ur(ot(a,l)))),u=X(lt(p,s),ur(ot(lt(p,a),l))),m=lt(c,u);return Te(m,i,n)}var wC=I({logLoss_:uO});function mO(r,t,e,o=Kt.SUM_BY_NONZERO_WEIGHTS){let n=T(r,"labels","meanSquaredError"),s=T(t,"predictions","meanSquaredError"),a=null;e!=null&&(a=T(e,"weights","meanSquaredError")),Mt(n.shape,s.shape,"Error in meanSquaredError: ");let i=$i(n,s);return Te(i,a,o)}var SC=I({meanSquaredError_:mO});function fO(r,t){let e=T(r,"labels","sigmoidCrossEntropyWithLogits"),o=T(t,"logits","sigmoidCrossEntropyWithLogits");Mt(e.shape,o.shape,"Error in sigmoidCrossEntropyWithLogits: ");let n=Lr(o),s=X(o,e),a=fi(Le(fe(oe(o))));return ot(lt(n,s),a)}function dO(r,t,e,o=0,n=Kt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"multiClassLabels","sigmoidCrossEntropy"),a=T(t,"logits","sigmoidCrossEntropy"),i=null;if(e!=null&&(i=T(e,"weights","sigmoidCrossEntropy")),Mt(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),o>0){let l=it(o),c=it(1),u=it(.5);s=ot(X(s,lt(c,l)),X(u,l))}let p=fO(s,a);return Te(p,i,n)}var IC=I({sigmoidCrossEntropy_:dO});function hO(r,t,e=-1){if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${e}`);return Ne((n,s,a)=>{let p=hi(s,[e],!0),l=lt(dt(s,"float32"),p);a([n,l]);let c=fe(X(l,n));return{value:Nt(c,[e]),gradFunc:(f,d)=>{let[h,g]=d,x=vo(f.shape,[e]);return[X(P(f,x),lt(dt(h,"float32"),Le(g))),X(P(f,x),lt(Le(g),dt(h,"float32")))]}}})(r,t)}function gO(r,t,e,o=0,n=Kt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"onehotLabels","softmaxCrossEntropy"),a=T(t,"logits","softmaxCrossEntropy"),i=null;if(e!=null&&(i=T(e,"weights","softmaxCrossEntropy")),Mt(s.shape,a.shape,"Error in softmaxCrossEntropy: "),o>0){let l=it(o),c=it(1),u=it(s.shape[1]);s=ot(X(s,lt(c,l)),Ct(l,u))}let p=hO(s,a);return Te(p,i,n)}var NC=I({softmaxCrossEntropy_:gO});function xO(r,t,e,o){let n=T(r,"indices","sparseFillEmptyRows","int32"),s=T(t,"values","sparseFillEmptyRows"),a=T(e,"denseShape","sparseFillEmptyRows","int32"),i=T(o,"defaultValue","sparseFillEmptyRows",s.dtype);if(n.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${n.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(i.rank!==0)throw new Error(`Default value should be a scalar but received shape ${i.shape}`);let p={indices:n,values:s,denseShape:a,defaultValue:i},l=v.runKernel(Ra,p);return{outputIndices:l[0],outputValues:l[1],emptyRowIndicator:l[2],reverseIndexMap:l[3]}}var vC=I({sparseFillEmptyRows_:xO});function yO(r,t,e){let o=T(r,"inputIndices","sparseReshape","int32"),n=T(t,"inputShape","sparseReshape","int32"),s=T(e,"newShape","sparseReshape","int32");if(o.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${o.shape}`);if(n.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${n.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:o,inputShape:n,newShape:s},i=v.runKernel(Aa,a);return{outputIndices:i[0],outputShape:i[1]}}var kC=I({sparseReshape_:yO});function bO(r,t,e){let o=T(r,"data","sparseSegmentMean"),n=T(t,"indices","sparseSegmentMean","int32"),s=T(e,"segmentIds","sparseSegmentMean","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return v.runKernel(Da,a)}var EC=I({sparseSegmentMean_:bO});function CO(r,t,e){let o=T(r,"data","sparseSegmentSum"),n=T(t,"indices","sparseSegmentSum","int32"),s=T(e,"segmentIds","sparseSegmentSum","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return v.runKernel(Fa,a)}var $C=I({sparseSegmentSum_:CO});function TO(r,t,e,o,n,s,a,i){let p=T(r,"data","stringNGrams","string");if(p.dtype!=="string")throw new Error("Data must be of datatype string");if(p.shape.length!==1)throw new Error(`Data must be a vector, saw: ${p.shape}`);let l=T(t,"dataSplits","stringNGrams");if(l.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let c={separator:e,nGramWidths:o,leftPad:n,rightPad:s,padWidth:a,preserveShortSequences:i},u={data:p,dataSplits:l},m=v.runKernel(Pa,u,c);return{nGrams:m[0],nGramsSplits:m[1]}}var RC=I({stringNGrams_:TO});function wO(r,t,e=!0){let o=T(r,"input","stringSplit","string"),n=T(t,"delimiter","stringSplit","string");if(o.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${o.shape}`);if(n.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${n.shape}`);let s={skipEmpty:e},a={input:o,delimiter:n},i=v.runKernel(La,a,s);return{indices:i[0],values:i[1],shape:i[2]}}var AC=I({stringSplit_:wO});function SO(r,t){let e=T(r,"input","stringToHashBucketFast","string"),o={numBuckets:t};if(t<=0)throw new Error("Number of buckets must be at least 1");let n={input:e};return v.runKernel(Ma,n,o)}var DC=I({stringToHashBucketFast_:SO});var FC={fft:$o,ifft:oo,rfft:Ro,irfft:Ei},Ju={hammingWindow:Q0,hannWindow:qu,frame:Ku,stft:J0},_C={flipLeftRight:eC,grayscaleToRGB:rC,resizeNearestNeighbor:Qu,resizeBilinear:Zu,rotateWithOffset:oC,cropAndResize:tC,nonMaxSuppression:nC,nonMaxSuppressionAsync:iC,nonMaxSuppressionWithScore:pC,nonMaxSuppressionWithScoreAsync:lC,nonMaxSuppressionPadded:cC,nonMaxSuppressionPaddedAsync:uC,threshold:mC,transform:fC},OC={bandPart:dC,gramSchmidt:hC,qr:xC},PC={absoluteDifference:yC,computeWeightedLoss:Te,cosineDistance:bC,hingeLoss:CC,huberLoss:TC,logLoss:wC,meanSquaredError:SC,sigmoidCrossEntropy:IC,softmaxCrossEntropy:NC},LC={sparseFillEmptyRows:vC,sparseReshape:kC,sparseSegmentMean:EC,sparseSegmentSum:$C},MC={stringNGrams:RC,stringSplit:AC,stringToHashBucketFast:DC};var ve=class extends El{minimize(t,e=!1,o){let{value:n,grads:s}=this.computeGradients(t,o);if(o!=null){let a=o.map(i=>({name:i.name,tensor:s[i.name]}));this.applyGradients(a)}else this.applyGradients(s);return te(s),e?n:(n.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,e){return Pu(t,e)}dispose(){this.iterations_!=null&&te(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:it(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}};Object.defineProperty(ve,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var qn=class extends ve{constructor(t,e,o=null){super(),this.learningRate=t,this.rho=e,this.epsilon=o,this.accumulatedGrads=[],this.accumulatedUpdates=[],o==null&&(this.epsilon=v.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=v.registeredVariables[o],a=!1;this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accum_grad`,variable:ht(()=>Qt(s).variable(a))}),this.accumulatedUpdates[n]==null&&(this.accumulatedUpdates[n]={originalName:`${o}/accum_var`,variable:ht(()=>Qt(s).variable(a))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let p=this.accumulatedGrads[n].variable,l=this.accumulatedUpdates[n].variable;ht(()=>{let c=ot(X(p,this.rho),X(ne(i),1-this.rho)),u=X(Ct(be(ot(l,this.epsilon)),be(ot(p,this.epsilon))),i),m=ot(X(l,this.rho),X(ne(u),1-this.rho));p.assign(c),l.assign(m);let f=ot(X(u,-this.learningRate),s);s.assign(f)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(te(this.accumulatedGrads.map(t=>t.variable)),te(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){let t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=t.length/2,o=!1;this.accumulatedGrads=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedUpdates=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.rho,e.epsilon)}};qn.className="Adadelta";Pe(qn);var Kn=class extends ve{constructor(t,e=.1){super(),this.learningRate=t,this.initialAccumulatorValue=e,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=v.registeredVariables[o];this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accumulator`,variable:ht(()=>Fr(s.shape,this.initialAccumulatorValue).variable(!1))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let i=this.accumulatedGrads[n].variable;ht(()=>{let p=ot(i,ne(a));i.assign(p);let l=ot(X(Ct(a,be(ot(p,v.backend.epsilon()))),-this.learningRate),s);s.assign(l)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&te(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulatedGrads=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,e){return new t(e.learningRate,e.initialAccumulatorValue)}};Kn.className="Adagrad";Pe(Kn);var Xn=class extends ve{constructor(t,e,o,n=null){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],ht(()=>{this.accBeta1=it(e).variable(),this.accBeta2=it(o).variable()}),n==null&&(this.epsilon=v.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);ht(()=>{let o=lt(1,this.accBeta1),n=lt(1,this.accBeta2);e.forEach((s,a)=>{let i=v.registeredVariables[s],p=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:ht(()=>Qt(i).variable(p))}),this.accumulatedSecondMoment[a]==null&&(this.accumulatedSecondMoment[a]={originalName:`${s}/v`,variable:ht(()=>Qt(i).variable(p))});let l=Array.isArray(t)?t[a].tensor:t[s];if(l==null)return;let c=this.accumulatedFirstMoment[a].variable,u=this.accumulatedSecondMoment[a].variable,m=ot(X(c,this.beta1),X(l,1-this.beta1)),f=ot(X(u,this.beta2),X(ne(l),1-this.beta2)),d=Ct(m,o),h=Ct(f,n);c.assign(m),u.assign(f);let g=ot(X(Ct(d,ot(be(h),this.epsilon)),-this.learningRate),i);i.assign(g)}),this.accBeta1.assign(X(this.accBeta1,this.beta1)),this.accBeta2.assign(X(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&te(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&te(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t),ht(()=>{this.accBeta1.assign(cr(this.beta1,this.iterations_+1)),this.accBeta2.assign(cr(this.beta2,this.iterations_+1))});let e=t.length/2,o=!1;this.accumulatedFirstMoment=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedSecondMoment=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)}};Xn.className="Adam";Pe(Xn);var jn=class extends ve{constructor(t,e,o,n=null,s=0){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],ht(()=>{this.iteration=it(0).variable(),this.accBeta1=it(e).variable()}),n==null&&(this.epsilon=v.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);ht(()=>{let o=lt(1,this.accBeta1),n=Ct(-this.learningRate,ot(X(this.iteration,this.decay),1));e.forEach((s,a)=>{let i=v.registeredVariables[s],p=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:Qt(i).variable(p)}),this.accumulatedWeightedInfNorm[a]==null&&(this.accumulatedWeightedInfNorm[a]={originalName:`${s}/v`,variable:Qt(i).variable(p)});let l=Array.isArray(t)?t[a].tensor:t[s];if(l==null)return;let c=this.accumulatedFirstMoment[a].variable,u=this.accumulatedWeightedInfNorm[a].variable,m=ot(X(c,this.beta1),X(l,1-this.beta1)),f=X(u,this.beta2),d=oe(l),h=bi(f,d);c.assign(m),u.assign(h);let g=ot(X(Ct(n,o),Ct(m,ot(h,this.epsilon))),i);i.assign(g)}),this.iteration.assign(ot(this.iteration,1)),this.accBeta1.assign(X(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&te(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&te(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)}};jn.className="Adamax";Pe(jn);var no=class extends ve{constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=Array.isArray(t)?t[n].tensor:t[o];if(s==null)return;let a=v.registeredVariables[o];ht(()=>{let i=ot(X(this.c,s),a);a.assign(i)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=Ue(it(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,e){return new t(e.learningRate)}};no.className="SGD";Pe(no);var Yn=class extends no{constructor(t,e,o=!1){super(t),this.learningRate=t,this.momentum=e,this.useNesterov=o,this.accumulations=[],this.m=it(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=v.registeredVariables[o];this.accumulations[n]==null&&(this.accumulations[n]={originalName:`${o}/momentum`,variable:ht(()=>Qt(s).variable(!1))});let a=this.accumulations[n].variable,i=Array.isArray(t)?t[n].tensor:t[o];i!=null&&ht(()=>{let p,l=ot(X(this.m,a),i);this.useNesterov?p=ot(X(this.c,ot(i,X(l,this.m))),s):p=ot(X(this.c,l),s),a.assign(l),s.assign(p)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&te(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulations=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)}};Yn.className="Momentum";Pe(Yn);var Zn=class extends ve{constructor(t,e=.9,o=0,n=null,s=!1){if(super(),this.learningRate=t,this.decay=e,this.momentum=o,this.epsilon=n,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,n==null&&(this.epsilon=v.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=v.registeredVariables[o],a=!1;this.accumulatedMeanSquares[n]==null&&(this.accumulatedMeanSquares[n]={originalName:`${o}/rms`,variable:ht(()=>Qt(s).variable(a))}),this.accumulatedMoments[n]==null&&(this.accumulatedMoments[n]={originalName:`${o}/momentum`,variable:ht(()=>Qt(s).variable(a))}),this.accumulatedMeanGrads[n]==null&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${o}/mg`,variable:ht(()=>Qt(s).variable(a))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let p=this.accumulatedMeanSquares[n].variable,l=this.accumulatedMoments[n].variable;ht(()=>{let c=ot(X(p,this.decay),X(ne(i),1-this.decay));if(this.centered){let u=this.accumulatedMeanGrads[n].variable,m=ot(X(u,this.decay),X(i,1-this.decay)),f=Ct(X(i,this.learningRate),be(lt(c,ot(ne(m),this.epsilon)))),d=ot(X(l,this.momentum),f);p.assign(c),u.assign(m),l.assign(d);let h=lt(s,d);s.assign(h)}else{let u=ot(X(p,this.decay),X(ne(i),1-this.decay)),m=ot(X(l,this.momentum),Ct(X(i,this.learningRate),be(ot(u,this.epsilon))));p.assign(u),l.assign(m);let f=lt(s,m);s.assign(f)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&te(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&te(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&te(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=this.centered?t.length/3:t.length/2,o=!1;this.accumulatedMeanSquares=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedMoments=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.centered&&(this.accumulatedMeanGrads=t.slice(e*2,e*3).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)}};Zn.className="RMSProp";Pe(Zn);var dr=class{static sgd(t){return new no(t)}static momentum(t,e,o=!1){return new Yn(t,e,o)}static rmsprop(t,e=.9,o=0,n=null,s=!1){return new Zn(t,e,o,n,s)}static adam(t=.001,e=.9,o=.999,n=null){return new Xn(t,e,o,n)}static adadelta(t=.001,e=.95,o=null){return new qn(t,e,o)}static adamax(t=.002,e=.9,o=.999,n=null,s=0){return new jn(t,e,o,n,s)}static adagrad(t,e=.1){return new Kn(t,e)}};var IO={sgd:dr.sgd,momentum:dr.momentum,adadelta:dr.adadelta,adagrad:dr.adagrad,rmsprop:dr.rmsprop,adamax:dr.adamax,adam:dr.adam};var NO=typeof requestAnimationFrame!="undefined"?requestAnimationFrame:typeof setImmediate!="undefined"?setImmediate:r=>r();function tm(){return new Promise(r=>NO(()=>r()))}var N={};kt(N,{ERF_A1:()=>zO,ERF_A2:()=>WO,ERF_A3:()=>UO,ERF_A4:()=>HO,ERF_A5:()=>qO,ERF_P:()=>GO,PARALLELIZE_THRESHOLD:()=>em,RowPartitionType:()=>so,SELU_SCALE:()=>VO,SELU_SCALEALPHA:()=>BO,applyActivation:()=>Fi,assertAndGetBroadcastShape:()=>Rt,assertAxesAreInnerMostDims:()=>cD,assertParamsConsistent:()=>vO,assignToTypedArray:()=>QO,axesAreInnerMostDims:()=>Qh,calculateShapes:()=>Qb,checkEinsumDimSizes:()=>nP,checkPadOnDimRoundingMode:()=>ee,combineLocations:()=>h0,combineRaggedTensorToTensorShapes:()=>EO,complexWithEvenIndex:()=>jO,complexWithOddIndex:()=>YO,computeConv2DInfo:()=>ni,computeConv3DInfo:()=>u0,computeDefaultPad:()=>Lh,computeDilation2DInfo:()=>uA,computeOptimalWindowSize:()=>DO,computeOutAndReduceShapes:()=>lD,computeOutShape:()=>kO,computePool2DInfo:()=>Ph,computePool3DInfo:()=>mA,convertConv2DDataFormat:()=>m0,decodeEinsumEquation:()=>rP,eitherStridesOrDilationsAreOne:()=>Ie,expandShapeToKeepDim:()=>vo,exponent:()=>tP,exponents:()=>JO,fromStringArrayToUint8:()=>NP,fromUint8ToStringArray:()=>IP,getAxesPermutation:()=>uD,getBroadcastDims:()=>jb,getComplexWithIndex:()=>ZO,getEinsumComputePath:()=>sP,getEinsumPermutation:()=>oP,getFusedBiasGradient:()=>Di,getFusedDyActivation:()=>Ai,getImageCenter:()=>FO,getInnerMostAxes:()=>fD,getPermuted:()=>OO,getRaggedRank:()=>RO,getReductionAxes:()=>Ru,getReshaped:()=>_O,getReshapedPermuted:()=>PO,getRowPartitionTypesHelper:()=>$O,getSliceBeginCoords:()=>LO,getSliceSize:()=>MO,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>lP,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>cP,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>uP,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>dP,getSparseReshapeInputOutputMismatchErrorMessage:()=>gP,getSparseReshapeInputOutputMultipleErrorMessage:()=>hP,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>mP,getSparseReshapeNegativeOutputDimErrorMessage:()=>fP,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>CP,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>xP,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>yP,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>bP,getUndoAxesPermutation:()=>mD,isIdentityPermutation:()=>aP,log:()=>r2,mergeRealAndImagArrays:()=>KO,prepareAndValidate:()=>Zb,prepareSplitSize:()=>pP,segment_util:()=>Gg,shouldFuse:()=>_i,slice_util:()=>ie,splitRealAndImagArrays:()=>XO,tupleValuesAreOne:()=>oi,upcastType:()=>Zt,validateDefaultValueShape:()=>AO,validateInput:()=>Au,validateUpdateShape:()=>kh,warn:()=>Hr});function vO(r,t){let e=r[0].length;r.forEach((n,s)=>{E(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),E(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let o=r[0];r.forEach((n,s)=>{for(let a=0;a<e;a++)E(a===t||n[a]===o[a],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function kO(r,t){let e=r[0].slice();for(let o=1;o<r.length;o++)e[t]+=r[o][t];return e}var so;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(so||(so={}));function EO(r,t,e){let o=new Array;if(e==null&&t==null)return o;if(t==null)for(;o.length<r+e.length;)o.push(-1);else o=t.slice();if(e==null)return o;if(r+e.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${o.length}`);for(let n=1;n<e.length;++n){let s=e[n],a=o[o.length-e.length+n],i=o[a];if(s>=0)if(i>=0){if(i!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${i}`)}else o[a]=s}return o}function $O(r){let t={FIRST_DIM_SIZE:so.FIRST_DIM_SIZE,VALUE_ROWIDS:so.VALUE_ROWIDS,ROW_LENGTHS:so.ROW_LENGTHS,ROW_SPLITS:so.ROW_SPLITS,ROW_LIMITS:so.ROW_LIMITS,ROW_STARTS:so.ROW_STARTS},e=[];for(let o of r)if(o in t)e.push(t[o]);else break;return e}function RO(r){return r.length===0?0:r[0]===so.FIRST_DIM_SIZE?r.length-1:r.length}function AO(r,t){if(r==null||t==null)return;let e=r.length,o=t.length;if(e>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(e,o-1);++n){let s=r[n],a=t[n+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${a}`)}}var em=30;function DO(r){return r<=em?r:Zi(r,Math.floor(Math.sqrt(r)))}function FO(r,t,e){let o=e*(typeof r=="number"?r:r[0]),n=t*(typeof r=="number"?r:r[1]);return[o,n]}function _O(r,t,e,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(r[0]/e),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=t.length;for(let a=0;a<s;++a)n=n.concat([r[a+1]/t[a],t[a]]);n=n.concat(r.slice(s+1))}return n}function OO(r,t,e=!0){let o=[];if(e){o.push(t);for(let n=t+1;n<r;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let a=1;a<r;++a)a>=t*2+1||a%2===1?s.push(a):n.push(a);o.push(...n),o.push(0),o.push(...s)}return o}function PO(r,t,e,o=!0){let n=[];o?n.push(r[0]/e):n.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?o?n.push(t[s-1]*r[s]):n.push(r[s]/t[s-1]):n.push(r[s]);return n}function LO(r,t){let e=[0];for(let o=0;o<t;++o)e.push(r[o][0]);return e}function MO(r,t,e){let o=r.slice(0,1);for(let n=0;n<e;++n)o.push(r[n+1]-t[n][0]-t[n][1]);return o}var BO=1.7580993408473768,VO=1.0507009873554805;var GO=.3275911,zO=.254829592,WO=-.284496736,UO=1.421413741,HO=-1.453152027,qO=1.061405429;function KO(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let o=0;o<e.length;o+=2)e[o]=r[o/2],e[o+1]=t[o/2];return e}function XO(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)t[o/2]=r[o],e[o/2]=r[o+1];return{real:t,imag:e}}function jO(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function YO(r){let t=Math.floor(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function ZO(r,t){let e=r[t*2],o=r[t*2+1];return{real:e,imag:o}}function QO(r,t,e,o){r[o*2]=t,r[o*2+1]=e}function JO(r,t){let e=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(t?2:-2)*Math.PI*(n/r);e[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:e,imag:o}}function tP(r,t,e){let o=(e?2:-2)*Math.PI*(r/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var Vg="->",eP=/->/g,BC=",",VC="...";function rP(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(eP,"").length)/Vg.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${Vg}").`);let[o,n]=r.split(Vg);E(o.indexOf(VC)===-1,()=>`The ellipsis notation ("${VC}") is not supported yet.`);let s=o.split(BC),a=s.length;if(t!==a)throw new Error(`Expected ${a} input tensors, received ${t}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let i=[];for(let m=0;m<n.length;++m){let f=n[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);i.indexOf(f)===-1&&i.push(f)}for(let m=0;m<o.length;++m){let f=o[m];i.indexOf(f)===-1&&f!==BC&&i.push(f)}let p=new Array(s.length);for(let m=0;m<a;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);p[m]=[];for(let f=0;f<s[m].length;++f)p[m].push(i.indexOf(s[m][f]))}let l=i.length,c=n.length,u=[];for(let m=c;m<l;++m)u.push(m);return{allDims:i,summedDims:u,idDims:p}}function oP(r,t){let e=new Array(r);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let o=[];for(let n=0;n<r;++n)e[n]===-1&&o.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:o}}function nP(r,t,e){let o=new Array(r);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let a=0;a<t[n].length;++a)o[t[n][a]]===void 0?o[t[n][a]]=s[a]:E(o[t[n][a]]===s[a],()=>`Expected dimension ${o[t[n][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function sP(r,t){let e=r,o=[],n=0;r.length===0&&e.push(-1),n=r.length+1;for(let a=0;a<n;++a)o.push([]);let s=[];for(let a=0;a<e.length;++a){let i=e[a],p=iP(t,i);for(let l of p)s.indexOf(l)===-1&&(o[a].push(l),s.push(l))}return{path:e,steps:o}}function aP(r){return r.every((t,e)=>t===e)}function iP(r,t){let e=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(t)!==-1||t===-1)&&e.push(o);return e}function pP(r,t,e=0){let o=[];if(typeof t=="number")E(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(r.shape[e]/t);else{let n=t.reduce((a,i)=>(i===-1&&(a+=1),a),0);E(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let a=t.reduce((i,p)=>p>0?i+p:i);t[s]=r.shape[e]-a}E(r.shape[e]===t.reduce((a,i)=>a+i),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}function lP(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function cP(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function uP(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}function mP(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function fP(r,t){return`size ${r} must be non-negative, not ${t}`}function dP(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function hP(r,t){let e=St(r),o=St(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${t}`}function gP(r,t){let e=St(r),o=St(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${t}`}function xP(){return"segment ids must be >= 0"}function yP(){return"segment ids are not increasing"}function bP(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function CP(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var Gg={};kt(Gg,{collectGatherOpShapeInfo:()=>SP,computeOutShape:()=>wP,segOpComputeOptimalWindowSize:()=>TP});function TP(r,t){let e=!1,o;for(r<=em?(o=r,e=!0):o=Zi(r,Math.floor(Math.sqrt(r)));!e;)o>t||o===r?e=!0:o=Zi(r,o+1);return o}function wP(r,t,e){let o=[],n=r.length;for(let s=0;s<n;s++)s!==t?o.push(r[s]):o.push(e);return o}function SP(r,t,e,o){let n=t.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(e<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${e}).`);for(let u=0;u<o;++u)if(r.shape[u]!==t.shape[u])throw new Error(`x.shape[${u}]: ${r.shape[u]} should be equal to indices.shape[${u}]: ${t.shape[u]}.`);let a=r.shape[e],i=[],p=1,l=1,c=1;for(let u=0;u<o;++u)i.push(r.shape[u]),p*=r.shape[u];for(let u=o;u<e;u++)i.push(r.shape[u]),l*=r.shape[u];for(let u=o;u<n;u++)i.push(t.shape[u]);for(let u=e+1;u<s;u++)i.push(r.shape[u]),c*=r.shape[u];return{batchSize:p,sliceSize:c,outerSize:l,dimSize:a,outputShape:i}}function IP(r){try{return r.map(t=>hp(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function NP(r){return r.map(t=>Vn(t))}var he={};kt(he,{nonMaxSuppressionV3Impl:()=>Xu,nonMaxSuppressionV4Impl:()=>ju,nonMaxSuppressionV5Impl:()=>Yu,whereImpl:()=>Wu});var vP=F();vP.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});var rr;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(rr||(rr={}));var zC;(function(r){let t;(function(e){e[e.LEGACY=0]="LEGACY",e[e.V1=1]="V1",e[e.V2=2]="V2"})(t=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(zC||(zC={}));var zg={};function WC(r,t){let e={tfOpName:r,category:"custom",inputs:[],attrs:[],customExecutor:t};zg[r]=e}function rm(r){return zg[r]}function UC(r){delete zg[r]}function C(r,t,e,o,n){let s=t.inputParams[r];if(s&&s.inputIndexStart!==void 0){let i=s.inputIndexStart,p=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?i+1:s.inputIndexEnd;if(s.type==="tensor")return pe(t.inputNames[s.inputIndexStart],e,o,n);if(s.type==="tensors")return t.inputNames.slice(i,p).map(m=>pe(m,e,o,n));let l=pe(t.inputNames.slice(i)[0],e,o,n),c=l.dataSync();return s.type==="number"?c[0]:y.toNestedArray(l.shape,c)}let a=t.attrParams[r];return a&&a.value}function pe(r,t,e,o){let[n,s]=Fe(r);if(o!=null){let i=o.getHashTableHandleByName(n);if(i!=null)return i}let a=e.currentContextIds.find(i=>!!t[om(n,i)]);return a!==void 0?t[om(n,a)][s]:void 0}function HC(r,t,e){return t[om(r,e.currentContextId)]}function hr(r,t){let[e,o,n]=Fe(r);return[om(e,t&&t.currentContextId),o,n]}function om(r,t){return t?`${r}-${t}`:r}function Fe(r){let t=r.split(":");if(t.length===1)return[r,0,void 0];let e=t[0],o=t.length===3?t[1]:void 0,n=Number(t[t.length-1]);return[e,n,o]}function Fc(r,t,e){let o=C("pad",r,t,e);if(o==="explicit"){o=C("explicitPaddings",r,t,e);let n=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)n[s][0]=o[s*2],n[s][1]=o[s*2+1];return n}return o}function Mr(r){return r.kept?r:Oe(r)}var Wg={};kt(Wg,{json:()=>EP});var EP=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Ug={};kt(Ug,{json:()=>$P});var $P=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Prod",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axes",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Hg={};kt(Hg,{json:()=>RP});var RP=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}];var qg={};kt(qg,{json:()=>AP});var AP=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}];var Kg={};kt(Kg,{json:()=>DP});var DP=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}];var Xg={};kt(Xg,{json:()=>FP});var FP=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var jg={};kt(jg,{json:()=>_P});var _P=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}];var Yg={};kt(Yg,{json:()=>OP});var OP=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}];var Zg={};kt(Zg,{json:()=>PP});var PP=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]}];var Qg={};kt(Qg,{json:()=>LP});var LP=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}];var Jg={};kt(Jg,{json:()=>MP});var MP=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var tx={};kt(tx,{json:()=>BP});var BP=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]}];var ex={};kt(ex,{json:()=>VP});var VP=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"SparseToDense",category:"normalization",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!0,notSupported:!0}]}];var rx={};kt(rx,{json:()=>GP});var GP=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}];var ox={};kt(ox,{json:()=>zP});var zP=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]}];var nx={};kt(nx,{json:()=>WP});var WP=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}];var sx={};kt(sx,{json:()=>UP});var UP=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}];var ax={};kt(ax,{json:()=>HP});var HP=[{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}];var ix={};kt(ix,{json:()=>qP});var qP=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}];var _c=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let t=[Wg,Ug,Hg,qg,Kg,Xg,jg,Yg,Zg,Qg,Jg,tx,ex,rx,ox,nx,sx,ax,ix],e=[].concat(...t.map(o=>o.json));this.opMappers=e.reduce((o,n)=>(o[n.tfOpName]=n,o),{})}transformGraph(t,e={}){let o=t.node,n=[],s=[],a=[],i=o.reduce((h,g)=>(h[g.name]=this.mapNode(g),g.op.startsWith("Placeholder")?n.push(h[g.name]):g.op==="Const"?s.push(h[g.name]):(g.input==null||g.input.length===0)&&a.push(h[g.name]),h),{}),p=[],l=[],c={},u={};e!=null&&(c=this.mapSignatureEntries(e.inputs),u=this.mapSignatureEntries(e.outputs));let m=Object.keys(i);m.forEach(h=>{let g=i[h];g.inputNames.forEach((x,b)=>{let[w,,S]=hr(x),k=i[w];if(k.outputs!=null){let $=k.outputs.indexOf(S);if($!==-1){let A=`${w}:${$}`;g.inputNames[b]=A}}g.inputs.push(k),k.children.push(g)})}),Object.keys(u).length===0?m.forEach(h=>{let g=i[h];g.children.length===0&&l.push(g)}):Object.keys(u).forEach(h=>{let[g]=hr(h),x=i[g];x!=null&&(x.signatureKey=u[h],l.push(x))}),Object.keys(c).length>0?Object.keys(c).forEach(h=>{let[g]=hr(h),x=i[g];x&&(x.signatureKey=c[h],p.push(x))}):p=n;let f={};t.library!=null&&t.library.function!=null&&(f=t.library.function.reduce((h,g)=>(h[g.signature.name]=this.mapFunction(g),h),{}));let d={nodes:i,inputs:p,outputs:l,weights:s,placeholders:n,signature:e,functions:f};return a.length>0&&(d.initNodes=a),d}mapSignatureEntries(t){return Object.keys(t||{}).reduce((e,o)=>(e[t[o].name]=o,e),{})}mapNode(t){let e=rm(t.op)||this.opMappers[t.op]||{};t.attr==null&&(t.attr={});let o={name:t.name,op:t.op,category:e.category,inputNames:(t.input||[]).map(n=>n.startsWith("^")?n.slice(1):n),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:t.attr,outputs:e.outputs};return e.inputs!=null&&(o.inputParams=e.inputs.reduce((n,s)=>(n[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},n),{})),e.attrs!=null&&(o.attrParams=e.attrs.reduce((n,s)=>{let a=s.type,i;switch(s.type){case"string":i=nm(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=nm(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":i=um(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=um(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":i=am(t.attr,s.tfName,s.defaultValue||0),i===void 0&&s.tfDeprecatedName&&(i=am(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":i=cm(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=cm(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":i=sm(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=sm(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":i=fm(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=fm(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":i=lm(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=lm(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":i=mm(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=mm(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":i=im(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=im(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":i=pm(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=pm(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":i=qC(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=qC(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${t.op}`)}return n[s.name]={value:i,type:a},n},{})),o}mapFunction(t){let e=t.nodeDef,o=[],n=[],s={};e!=null&&(s=e.reduce((u,m)=>(u[m.name]=this.mapNode(m),m.op==="Const"&&n.push(u[m.name]),u),{}));let a=[],i=[];t.signature.inputArg.forEach(u=>{let[m]=hr(u.name),f={name:m,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:px(u.type),type:"dtype"}},children:[]};f.signatureKey=u.name,a.push(f),s[m]=f}),Object.keys(s).forEach(u=>{let m=s[u];m.inputNames.forEach((f,d)=>{let[h,,g]=hr(f),x=s[h];if(x.outputs!=null){let b=x.outputs.indexOf(g);if(b!==-1){let w=`${h}:${b}`;m.inputNames[d]=w}}m.inputs.push(x),x.children.push(m)})});let l=t.ret;t.signature.outputArg.forEach(u=>{let[m,f]=hr(l[u.name]),d=s[m];d!=null&&(d.defaultOutput=f,i.push(d))});let c=this.mapArgsToSignature(t);return{nodes:s,inputs:a,outputs:i,weights:n,placeholders:o,signature:c}}mapArgsToSignature(t){return{methodName:t.signature.name,inputs:t.signature.inputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o),e),{}),outputs:t.signature.outputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o,t.ret),e),{})}}mapArgToTensorInfo(t,e){let o=t.name;return e!=null&&(o=e[o]),{name:o,dtype:t.type}}};function KP(r){let t=F().global;if(typeof t.atob!="undefined")return t.atob(r);if(typeof Buffer!="undefined")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function KC(r,t){let e=Array.isArray(r)?String.fromCharCode.apply(null,r):KP(r);return t?e:e.toLowerCase()}function nm(r,t,e,o=!1){let n=r[t];return n!=null?KC(n.s,o):e}function sm(r,t,e){let o=r[t];return o?o.b:e}function am(r,t,e){let o=r[t]||{},n=o.i!=null?o.i:o.f!=null?o.f:e;return typeof n=="number"?n:parseInt(n,10)}function px(r){switch(typeof r=="string"&&(r=rr[r]),r){case rr.DT_FLOAT:case rr.DT_HALF:return"float32";case rr.DT_INT32:case rr.DT_INT64:case rr.DT_INT8:case rr.DT_UINT8:return"int32";case rr.DT_BOOL:return"bool";case rr.DT_DOUBLE:return"float32";case rr.DT_STRING:return"string";default:return null}}function qC(r,t,e){let o=r[t];return o&&o.func?o.func.name:e}function im(r,t,e){let o=r[t];return o&&o.type?px(o.type):e}function pm(r,t,e){let o=r[t];return o&&o.list&&o.list.type?o.list.type.map(n=>px(n)):e}function XC(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(t=>typeof t.size=="number"?t.size:parseInt(t.size,10)):[]}function lm(r,t,e){let o=r[t];return o&&o.shape?XC(o.shape):e}function cm(r,t,e){let o=r[t];return o?((o.list.f&&o.list.f.length?o.list.f:o.list.i)||[]).map(n=>typeof n=="number"?n:parseInt(n,10)):e}function um(r,t,e,o=!1){let n=r[t];return n&&n.list&&n.list.s?n.list.s.map(s=>KC(s,o)):e}function mm(r,t,e){let o=r[t];return o&&o.list&&o.list.shape?o.list.shape.map(n=>XC(n)):e}function fm(r,t,e){let o=r[t];return o&&o.list&&o.list.b?o.list.b:e}var dm=class{constructor(t,e,o){this.node=t,this.tensorMap=e,this.context=o,this.inputs=[],this.attrs={},this.inputs=t.inputNames.map(n=>this.getInput(n)),t.rawAttrs!=null&&(this.attrs=Object.keys(t.rawAttrs).reduce((n,s)=>(n[s]=this.getAttr(s),n),{}))}getInput(t){return pe(t,this.tensorMap,this.context)}getAttr(t,e){let o=this.node.rawAttrs[t];if(o.tensor!=null)return pe(t,this.tensorMap,this.context);if(o.i!=null||o.f!=null)return am(this.node.rawAttrs,t,e);if(o.s!=null)return nm(this.node.rawAttrs,t,e);if(o.b!=null)return sm(this.node.rawAttrs,t,e);if(o.shape!=null)return lm(this.node.rawAttrs,t,e);if(o.type!=null)return im(this.node.rawAttrs,t,e);if(o.list!=null){if(o.list.i!=null||o.list.f!=null)return cm(this.node.rawAttrs,t,e);if(o.list.s!=null)return um(this.node.rawAttrs,t,e);if(o.list.shape!=null)return mm(this.node.rawAttrs,t,e);if(o.list.b!=null)return fm(this.node.rawAttrs,t,e);if(o.list.type!=null)return pm(this.node.rawAttrs,t,e)}return e}};var Dt={};kt(Dt,{OP_SCOPE_SUFFIX:()=>bu,abs:()=>oe,acos:()=>$l,acosh:()=>Rl,add:()=>ot,addN:()=>_h,all:()=>Al,any:()=>Dl,argMax:()=>Fl,argMin:()=>_l,asin:()=>Ol,asinh:()=>Pl,atan:()=>Ll,atan2:()=>Ml,atanh:()=>Bl,avgPool:()=>si,avgPool3d:()=>Mh,basicLSTMCell:()=>Bh,batchNorm:()=>Ar,batchNorm2d:()=>Vh,batchNorm3d:()=>Gh,batchNorm4d:()=>zh,batchToSpaceND:()=>ai,bincount:()=>Vl,booleanMaskAsync:()=>L0,broadcastArgs:()=>Wh,broadcastTo:()=>Dr,buffer:()=>rt,cast:()=>dt,ceil:()=>Gl,clipByValue:()=>zl,clone:()=>Oe,complex:()=>$e,concat:()=>Ot,concat1d:()=>Wl,concat2d:()=>Uh,concat3d:()=>Hh,concat4d:()=>qh,conv1d:()=>Ul,conv2d:()=>_r,conv2dTranspose:()=>Hl,conv3d:()=>Kh,conv3dTranspose:()=>Xh,cos:()=>ql,cosh:()=>Kl,cosineWindow:()=>Ip,cumprod:()=>Xl,cumsum:()=>jl,denseBincount:()=>jh,depthToSpace:()=>Yl,depthwiseConv2d:()=>No,diag:()=>Yh,dilation2d:()=>Zl,div:()=>Ct,divNoNan:()=>Ql,dot:()=>Jl,dropout:()=>U0,einsum:()=>Zh,elu:()=>pi,enclosingPowerOfTwo:()=>Uu,equal:()=>ii,erf:()=>tc,euclideanNorm:()=>ec,exp:()=>Le,expandDims:()=>qe,expm1:()=>rc,eye:()=>oc,fft:()=>$o,fill:()=>Fr,floor:()=>li,floorDiv:()=>ei,fused:()=>Hu,gather:()=>ci,gatherND:()=>z0,greater:()=>to,greaterEqual:()=>ui,ifft:()=>oo,imag:()=>So,image:()=>_C,inTopKAsync:()=>H0,irfft:()=>Ei,isFinite:()=>nc,isInf:()=>sc,isNaN:()=>ac,leakyRelu:()=>mi,less:()=>ic,lessEqual:()=>ko,linalg:()=>OC,linspace:()=>Jh,localResponseNormalization:()=>pc,log:()=>ur,log1p:()=>fi,logSigmoid:()=>lc,logSoftmax:()=>cc,logSumExp:()=>hi,logicalAnd:()=>eo,logicalNot:()=>gi,logicalOr:()=>xi,logicalXor:()=>uc,losses:()=>PC,lowerBound:()=>tg,matMul:()=>It,max:()=>tr,maxPool:()=>yi,maxPool3d:()=>eg,maxPoolWithArgmax:()=>rg,maximum:()=>bi,mean:()=>ro,meshgrid:()=>og,min:()=>Hn,minimum:()=>Ci,mirrorPad:()=>mc,mod:()=>fc,moments:()=>ng,movingAverage:()=>M0,mul:()=>X,multiRNNCell:()=>sg,multinomial:()=>ag,neg:()=>fe,norm:()=>Jr,notEqual:()=>Ti,oneHot:()=>Wn,ones:()=>Pr,onesLike:()=>dc,op:()=>I,outerProduct:()=>ig,pad:()=>er,pad1d:()=>pg,pad2d:()=>lg,pad3d:()=>cg,pad4d:()=>ug,pool:()=>hc,pow:()=>cr,prelu:()=>Si,print:()=>Sl,prod:()=>gc,raggedGather:()=>mg,raggedTensorToTensor:()=>fg,rand:()=>dg,randomGamma:()=>wg,randomNormal:()=>xc,randomStandardNormal:()=>Sg,randomUniform:()=>yc,range:()=>Eo,real:()=>Zr,reciprocal:()=>bc,relu:()=>Lr,relu6:()=>vi,reshape:()=>P,reverse:()=>Ae,reverse1d:()=>Ig,reverse2d:()=>Ng,reverse3d:()=>vg,reverse4d:()=>kg,rfft:()=>Ro,round:()=>ki,rsqrt:()=>Cc,scalar:()=>it,scatterND:()=>B0,searchSorted:()=>Sp,selu:()=>Tc,separableConv2d:()=>wc,setdiff1dAsync:()=>Eg,sigmoid:()=>Je,sign:()=>Sc,signal:()=>Ju,sin:()=>Ic,sinh:()=>Nc,slice:()=>yt,slice1d:()=>$g,slice2d:()=>Rg,slice3d:()=>Ag,slice4d:()=>Dg,softmax:()=>vc,softplus:()=>di,spaceToBatchND:()=>wi,sparse:()=>LC,sparseToDense:()=>G0,spectral:()=>FC,split:()=>mr,sqrt:()=>be,square:()=>ne,squaredDifference:()=>$i,squeeze:()=>Ao,stack:()=>de,step:()=>Ri,stridedSlice:()=>kc,string:()=>MC,sub:()=>lt,sum:()=>Nt,tan:()=>Ec,tanh:()=>Un,tensor:()=>me,tensor1d:()=>Ce,tensor2d:()=>Do,tensor3d:()=>kl,tensor4d:()=>Fg,tensor5d:()=>_g,tensor6d:()=>Og,tile:()=>Or,topk:()=>$c,transpose:()=>Io,truncatedNormal:()=>Pg,unique:()=>Rc,unsortedSegmentSum:()=>Ac,unstack:()=>De,upperBound:()=>Lg,variable:()=>Mg,where:()=>He,whereAsync:()=>Dc,zeros:()=>Me,zerosLike:()=>Qt});var jC=(r,t,e,o=Dt)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[o.add(C("a",r,t,e),C("b",r,t,e))];case"AddN":return[o.addN(C("tensors",r,t,e))];case"FloorMod":case"Mod":return[o.mod(C("a",r,t,e),C("b",r,t,e))];case"Mul":return[o.mul(C("a",r,t,e),C("b",r,t,e))];case"RealDiv":case"Div":return[o.div(C("a",r,t,e),C("b",r,t,e))];case"DivNoNan":return[o.divNoNan(C("a",r,t,e),C("b",r,t,e))];case"FloorDiv":return[o.floorDiv(C("a",r,t,e),C("b",r,t,e))];case"Sub":return[o.sub(C("a",r,t,e),C("b",r,t,e))];case"Minimum":return[o.minimum(C("a",r,t,e),C("b",r,t,e))];case"Maximum":return[o.maximum(C("a",r,t,e),C("b",r,t,e))];case"Pow":return[o.pow(C("a",r,t,e),C("b",r,t,e))];case"SquaredDifference":return[o.squaredDifference(C("a",r,t,e),C("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var YC=(r,t,e,o=Dt)=>{switch(r.op){case"Abs":case"ComplexAbs":return[o.abs(C("x",r,t,e))];case"Acos":return[o.acos(C("x",r,t,e))];case"Acosh":return[o.acosh(C("x",r,t,e))];case"Asin":return[o.asin(C("x",r,t,e))];case"Asinh":return[o.asinh(C("x",r,t,e))];case"Atan":return[o.atan(C("x",r,t,e))];case"Atan2":return[o.atan2(C("x",r,t,e),C("y",r,t,e))];case"Atanh":return[o.atanh(C("x",r,t,e))];case"Ceil":return[o.ceil(C("x",r,t,e))];case"Complex":return[o.complex(C("real",r,t,e),C("imag",r,t,e))];case"Cos":return[o.cos(C("x",r,t,e))];case"Cosh":return[o.cosh(C("x",r,t,e))];case"Elu":return[o.elu(C("x",r,t,e))];case"Erf":return[o.erf(C("x",r,t,e))];case"Exp":return[o.exp(C("x",r,t,e))];case"Expm1":return[o.expm1(C("x",r,t,e))];case"Floor":return[o.floor(C("x",r,t,e))];case"Log":return[o.log(C("x",r,t,e))];case"Log1p":return[o.log1p(C("x",r,t,e))];case"Imag":return[o.imag(C("x",r,t,e))];case"Neg":return[o.neg(C("x",r,t,e))];case"Reciprocal":return[o.reciprocal(C("x",r,t,e))];case"Real":return[o.real(C("x",r,t,e))];case"Relu":return[o.relu(C("x",r,t,e))];case"Round":return[o.round(C("x",r,t,e))];case"Selu":return[o.selu(C("x",r,t,e))];case"Sigmoid":return[o.sigmoid(C("x",r,t,e))];case"Sin":return[o.sin(C("x",r,t,e))];case"Sign":return[o.sign(C("x",r,t,e))];case"Sinh":return[o.sinh(C("x",r,t,e))];case"Softplus":return[o.softplus(C("x",r,t,e))];case"Sqrt":return[o.sqrt(C("x",r,t,e))];case"Square":return[o.square(C("x",r,t,e))];case"Tanh":return[o.tanh(C("x",r,t,e))];case"Tan":return[o.tan(C("x",r,t,e))];case"ClipByValue":return[o.clipByValue(C("x",r,t,e),C("clipValueMin",r,t,e),C("clipValueMax",r,t,e))];case"Relu6":return[o.relu6(C("x",r,t,e))];case"Rsqrt":return[o.rsqrt(pe(r.inputNames[0],t,e))];case"Prod":return[o.prod(C("x",r,t,e),C("axes",r,t,e))];case"LeakyRelu":return[o.leakyRelu(C("x",r,t,e),C("alpha",r,t,e))];case"Prelu":return[o.prelu(C("x",r,t,e),C("alpha",r,t,e))];case"IsNan":return[o.isNaN(pe(r.inputNames[0],t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function Ke(r,t,e=""){if(!(typeof r=="number"||typeof t=="number")){y.assert(r.length===t.length,()=>e+` Shapes ${r} and ${t} must match`);for(let o=0;o<r.length;o++){let n=r[o],s=t[o];y.assert(n<0||s<0||n===s,()=>e+` Shapes ${r} and ${t} must match`)}}}function ZC(r){return!(typeof r=="number"||r.some(t=>t<0))}function Np(r,t,e){let o=hm(r,e),n=!ZC(o);if(n&&t.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${o}`);if(n&&t.forEach(s=>{o=hm(s.shape,o)}),!ZC(o))throw new Error(`Non-fully-defined elementShape: ${o}`);return o}function hm(r,t){if(typeof r=="number")return t;if(typeof t=="number")return r;if(r.length!==t.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${t}`);let e=[];for(let o=0;o<r.length;++o){let n=r[o],s=t[o];if(n>=0&&s>=0&&n!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${t}`);e[o]=n>=0?n:s}return e}var gm=class{constructor(t,e,o,n,s,a,i){this.name=t,this.dtype=e,this.maxSize=o,this.elementShape=n,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=i,this.tensors=[],this.closed_=!1,this.idTensor=it(0),Ue(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.tensor.id))&&e.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||t>=this.size())throw new Error(`Tried to read from index ${t}, but array size is: ${this.size()}`);let e=this.tensors[t];if(e.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${t} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(e.cleared=!0),e.read=!0,e.tensor}readMany(t){return t.map(e=>this.read(e))}write(t,e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||!this.dynamicSize&&t>=this.maxSize)throw new Error(`Tried to write to index ${t}, but array is not resizeable and size is: ${this.maxSize}`);let o=this.tensors[t]||{};if(e.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t},
          because the value dtype is ${e.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=e.shape),Ke(this.elementShape,e.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${t}.`),o.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been read.`);if(o.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been written.`);o.tensor=e,Ue(e),o.written=!0,this.tensors[t]=o}writeMany(t,e){if(t.length!==e.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${t.length} is not the same as tensors size: ${e.length}.`);t.forEach((o,n)=>this.write(o,e[n]))}gather(t,e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${e}`);if(t)t=t.slice(0,this.size());else{t=[];for(let n=0;n<this.size();n++)t.push(n)}if(t.length===0)return me([],[0].concat(this.elementShape));let o=this.readMany(t);return Ke(this.elementShape,o[0].shape,"TensorArray shape mismatch: "),de(o,0)}concat(t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${t}`);if(this.size()===0)return me([],[0].concat(this.elementShape));let e=[];for(let n=0;n<this.size();n++)e.push(n);let o=this.readMany(e);return Ke(this.elementShape,o[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${o[0].shape})`),Ot(o,0)}scatter(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);if(t.length!==e.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${e.shape[0]}`);let o=Math.max(...t);if(!this.dynamicSize&&o>=this.maxSize)throw new Error(`Max index must be < array size (${o}  vs. ${this.maxSize})`);this.writeMany(t,De(e,0))}split(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);let o=0,n=t.map(p=>(o+=p,o));if(o!==e.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${e.shape}`);if(!this.dynamicSize&&t.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${t.length}), and the TensorArray is not marked as dynamically resizeable`);let s=o===0?0:e.size/o,a=[];ht(()=>{e=P(e,[1,o,s]);for(let p=0;p<t.length;++p){let c=[0,p===0?0:n[p-1],0],u=[1,t[p],s];a[p]=P(yt(e,c,u),this.elementShape)}return a});let i=[];for(let p=0;p<t.length;p++)i[p]=p;this.writeMany(i,a)}};var vp=class r{constructor(t,e,o,n=-1){this.tensors=t,this.elementShape=e,this.elementDtype=o,t!=null&&t.forEach(s=>{if(o!==s.dtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${s.dtype}`);Ke(e,s.shape,"TensorList shape mismatch: "),Ue(s)}),this.idTensor=it(0),this.maxNumElements=n,Ue(this.idTensor)}get id(){return this.idTensor.id}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.id))&&e.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(t,e,o=-1){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(o!==-1&&this.tensors.length!==o)throw new Error(`Operation expected a list with ${o} elements but got a list with ${this.tensors.length} elements.`);Ke(t,this.elementShape,"TensorList shape mismatch: ");let n=Np(this.elementShape,this.tensors,t);return ht(()=>{let s=this.tensors.map(a=>P(a,n));return de(s,0)})}popBack(t,e){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let o=Np(this.elementShape,this.tensors,t),n=this.tensors.pop();return n.kept=!1,Ke(n.shape,t,"TensorList shape mismatch: "),P(n,o)}pushBack(t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(Ke(t.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");Ue(t),this.tensors.push(t)}resize(t){if(t<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${t}`);if(this.maxNumElements!==-1&&t>this.maxNumElements)throw new Error(`TensorListResize input size ${t} is greater maxNumElement ${this.maxNumElements}.`);let e=new r([],this.elementShape,this.elementDtype,this.maxNumElements);e.tensors.length=t;for(let o=0;o<Math.min(this.tensors.length,t);++o)e.tensors[o]=this.tensors[o];return e}getItem(t,e,o){if(o!==this.elementDtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${this.elementDtype}`);if(t<0||t>this.tensors.length)throw new Error(`Trying to access element ${t} in a list with ${this.tensors.length} elements.`);if(this.tensors[t]==null)throw new Error(`element at index ${t} is null.`);Ke(this.tensors[t].shape,e,"TensorList shape mismatch: ");let n=Np(this.elementShape,this.tensors,e);return P(this.tensors[t],n)}setItem(t,e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(t<0||this.maxNumElements!==-1&&t>=this.maxNumElements)throw new Error(`Trying to set element ${t} in a list with max ${this.maxNumElements} elements.`);Ke(this.elementShape,e.shape,"TensorList shape mismatch: "),Ue(e),this.tensors[t]!=null&&(this.tensors[t].kept=!1),this.tensors[t]=e}gather(t,e,o){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);Ke(this.elementShape,o,"TensorList shape mismatch: "),t=t.slice(0,this.size());let n=Np(this.elementShape,this.tensors,o);return t.length===0?me([],[0].concat(n)):ht(()=>{let s=t.map(a=>P(this.tensors[a],n));return de(s,0)})}concat(t,e){if(t&&t!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${t}`);Ke(this.elementShape,e,"TensorList shape mismatch: ");let o=Np(this.elementShape,this.tensors,e);return this.size()===0?me([],[0].concat(o)):ht(()=>{let n=this.tensors.map(s=>P(s,o));return Ot(n,0)})}};function QC(r,t,e){let o=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==e)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${e}`);let n=r.shape.slice(1);Ke(n,t,"TensorList shape mismatch: ");let s=De(r);return new vp(s,t,o)}function JC(r,t,e,o){return new vp([],r,t,o)}function tT(r,t,e,o){if(t.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${r.shape[0]}`);let n=Math.max(...t);if(o!=null&&o!==-1&&n>=o)throw new Error(`Max index must be < array size (${n}  vs. ${o})`);let s=new vp([],e,r.dtype,o),a=De(r,0);return t.forEach((i,p)=>{s.setItem(i,a[p])}),s}function eT(r,t,e){let o=0,n=t.map(c=>(o+=c,o));if(o!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=hm(s,e),i=o===0?0:r.size/o,p=ht(()=>{let c=[];r=P(r,[1,o,i]);for(let u=0;u<t.length;++u){let f=[0,u===0?0:n[u-1],0],d=[1,t[u],i];c[u]=P(yt(r,f,d),a)}return r.dispose(),c}),l=new vp([],e,r.dtype,t.length);for(let c=0;c<p.length;c++)l.setItem(c,p[c]);return l}var rT=async(r,t,e)=>{switch(r.op){case"If":case"StatelessIf":{let o=C("thenBranch",r,t,e),n=C("elseBranch",r,t,e),s=C("cond",r,t,e),a=C("args",r,t,e);return(await s.data())[0]?e.functionMap[o].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap):e.functionMap[n].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap)}case"While":case"StatelessWhile":{let o=C("body",r,t,e),n=C("cond",r,t,e),s=C("args",r,t,e),a=await e.functionMap[n].executeFunctionAsync(s,e.tensorArrayMap,e.tensorListMap),i=s.map(c=>c.id),p=await a[0].data();a.forEach(c=>{!c.kept&&i.indexOf(c.id)===-1&&c.dispose()});let l=s;for(;p[0];){let c=l;l=await e.functionMap[o].executeFunctionAsync(l,e.tensorArrayMap,e.tensorListMap);let u=l.map(f=>f.id);c.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&u.indexOf(f.id)===-1&&f.dispose()});let m=await e.functionMap[n].executeFunctionAsync(l,e.tensorArrayMap,e.tensorListMap);p=await m[0].data(),m.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&u.indexOf(f.id)===-1&&f.dispose()})}return l}case"LoopCond":{let o=C("pred",r,t,e);return[Mr(o)]}case"Switch":{let o=C("pred",r,t,e),n=C("data",r,t,e);return n.kept||(n=Mr(n)),(await o.data())[0]?[void 0,n]:[n,void 0]}case"Merge":{let o=r.inputNames.find(n=>pe(n,t,e)!==void 0);if(o){let n=pe(o,t,e);return[Mr(n)]}return}case"Enter":{let o=C("frameName",r,t,e),n=C("tensor",r,t,e);return e.enterFrame(o),[Mr(n)]}case"Exit":{let o=C("tensor",r,t,e);return e.exitFrame(),[Mr(o)]}case"NextIteration":{let o=C("tensor",r,t,e);return e.nextIteration(),[Mr(o)]}case"TensorArrayV3":{let o=C("size",r,t,e),n=C("dtype",r,t,e),s=C("elementShape",r,t,e),a=C("dynamicSize",r,t,e),i=C("clearAfterRead",r,t,e),p=C("identicalElementShapes",r,t,e),l=C("name",r,t,e),c=new gm(l,n,o,s,p,a,i);return e.addTensorArray(c),[c.idTensor,it(1)]}case"TensorArrayWriteV3":{let o=C("tensorArrayId",r,t,e),n=C("index",r,t,e),s=C("tensor",r,t,e),a=e.getTensorArray(o.id);return a.write(n,s),[a.idTensor]}case"TensorArrayReadV3":{let o=C("tensorArrayId",r,t,e),n=C("index",r,t,e);return[e.getTensorArray(o.id).read(n)]}case"TensorArrayGatherV3":{let o=C("tensorArrayId",r,t,e),n=C("indices",r,t,e),s=C("dtype",r,t,e);return[e.getTensorArray(o.id).gather(n,s)]}case"TensorArrayScatterV3":{let o=C("tensorArrayId",r,t,e),n=C("indices",r,t,e),s=C("tensor",r,t,e),a=e.getTensorArray(o.id);return a.scatter(n,s),[a.idTensor]}case"TensorArrayConcatV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id),s=C("dtype",r,t,e);return[n.concat(s)]}case"TensorArraySplitV3":{let o=C("tensorArrayId",r,t,e),n=C("tensor",r,t,e),s=C("lengths",r,t,e),a=e.getTensorArray(o.id);return a.split(s,n),[a.idTensor]}case"TensorArraySizeV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return[it(n.size(),"int32")]}case"TensorArrayCloseV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return n.clearAndClose(),[n.idTensor]}case"TensorListSetItem":{let o=C("tensorListId",r,t,e),n=C("index",r,t,e),s=C("tensor",r,t,e),a=e.getTensorList(o.id);return a.setItem(n,s),[a.idTensor]}case"TensorListGetItem":{let o=C("tensorListId",r,t,e),n=C("index",r,t,e),s=C("elementShape",r,t,e),a=C("elementDType",r,t,e);return[e.getTensorList(o.id).getItem(n,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let o=C("indices",r,t,e),n=C("tensor",r,t,e),s=C("elementShape",r,t,e),a=C("numElements",r,t,e),i=tT(n,o,s,a);return e.addTensorList(i),[i.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let o=C("elementShape",r,t,e),n=C("elementDType",r,t,e),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=C(s,r,t,e),i=r.op==="TensorListReserve"?-1:a,p=JC(o,n,a,i);return e.addTensorList(p),[p.idTensor]}case"TensorListGather":{let o=C("tensorListId",r,t,e),n=C("indices",r,t,e),s=C("elementShape",r,t,e),a=C("elementDType",r,t,e);return[e.getTensorList(o.id).gather(n,a,s)]}case"TensorListStack":{let o=C("tensorListId",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e),a=C("numElements",r,t,e);return[e.getTensorList(o.id).stack(n,s,a)]}case"TensorListFromTensor":{let o=C("tensor",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e),a=QC(o,n,s);return e.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let o=C("tensorListId",r,t,e),n=e.getTensorList(o.id),s=C("dtype",r,t,e),a=C("elementShape",r,t,e);return[n.concat(s,a)]}case"TensorListPushBack":{let o=C("tensorListId",r,t,e),n=C("tensor",r,t,e),s=e.getTensorList(o.id);return s.pushBack(n),[s.idTensor]}case"TensorListPopBack":{let o=C("tensorListId",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e);return[e.getTensorList(o.id).popBack(n,s)]}case"TensorListSplit":{let o=C("tensor",r,t,e),n=C("elementShape",r,t,e),s=C("lengths",r,t,e),a=eT(o,s,n);return e.addTensorList(a),[a.idTensor]}case"TensorListLength":{let o=C("tensorListId",r,t,e),n=e.getTensorList(o.id);return[it(n.size(),"int32")]}case"TensorListResize":{let o=C("tensorListId",r,t,e),n=C("size",r,t,e),a=e.getTensorList(o.id).resize(n);return e.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};function oT(r,t,e){let[o,n]=C("fusedOps",r,t,e),s=o==="biasadd",a=!s,i=n==="prelu",p=o==="fusedbatchnorm",l=C("numArgs",r,t,e);if(s){if(i&&l!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&s&&l!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(p)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let c=C("strides",r,t,e),u=Fc(r,t,e),m=C("dataFormat",r,t,e).toUpperCase(),f=C("dilations",r,t,e),[d,h]=C("args",r,t,e);a&&(h=d,d=void 0);let g=C("leakyreluAlpha",r,t,e);return{stride:c,pad:u,dataFormat:m,dilations:f,biasArg:d,preluArg:h,activationFunc:n,leakyreluAlpha:g}}var nT=(r,t,e,o=Dt)=>{switch(r.op){case"Conv1D":{let n=C("stride",r,t,e),s=C("pad",r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilation",r,t,e);return[o.conv1d(C("x",r,t,e),C("filter",r,t,e),n,s,a,i)]}case"Conv2D":{let n=C("strides",r,t,e),s=Fc(r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilations",r,t,e);return[o.conv2d(C("x",r,t,e),C("filter",r,t,e),[n[1],n[2]],s,a,[i[1],i[2]])]}case"_FusedConv2D":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:p,preluArg:l,activationFunc:c,leakyreluAlpha:u}=oT(r,t,e);return[o.fused.conv2d({x:C("x",r,t,e),filter:C("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:p,activation:c,preluActivationWeights:l,leakyreluAlpha:u})]}case"FusedDepthwiseConv2dNative":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:p,preluArg:l,activationFunc:c,leakyreluAlpha:u}=oT(r,t,e);return[o.fused.depthwiseConv2d({x:C("x",r,t,e),filter:C("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:p,activation:c,preluActivationWeights:l,leakyreluAlpha:u})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let n=C("outputShape",r,t,e),s=C("strides",r,t,e),a=Fc(r,t,e);return[o.conv2dTranspose(C("x",r,t,e),C("filter",r,t,e),n,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let n=C("strides",r,t,e),s=Fc(r,t,e),a=C("dilations",r,t,e),i=C("dataFormat",r,t,e).toUpperCase();return[o.depthwiseConv2d(C("input",r,t,e),C("filter",r,t,e),[n[1],n[2]],s,i,[a[1],a[2]])]}case"Conv3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilations",r,t,e);return[o.conv3d(C("x",r,t,e),C("filter",r,t,e),[n[1],n[2],n[3]],s,a,[i[1],i[2],i[3]])]}case"AvgPool":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.avgPool(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPool":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.maxPool(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPoolWithArgmax":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e),i=C("includeBatchInIndex",r,t,e),{result:p,indexes:l}=o.maxPoolWithArgmax(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s,i);return[p,l]}case"AvgPool3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.avgPool3d(C("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"MaxPool3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.maxPool3d(C("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"Dilation2D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("dilations",r,t,e),i=n[1],p=n[2],l=a[1],c=a[2];return[o.dilation2d(C("x",r,t,e),C("filter",r,t,e),[i,p],s,[l,c],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var sT=(r,t,e,o=Dt)=>{switch(r.op){case"Fill":{let n=C("shape",r,t,e),s=C("dtype",r,t,e),a=C("value",r,t,e);return[o.fill(n,a,s)]}case"LinSpace":{let n=C("start",r,t,e),s=C("stop",r,t,e),a=C("num",r,t,e);return[o.linspace(n,s,a)]}case"Multinomial":{let n=C("logits",r,t,e),s=C("numSamples",r,t,e),a=C("seed",r,t,e);return[o.multinomial(n,s,a)]}case"OneHot":{let n=C("indices",r,t,e),s=C("depth",r,t,e),a=C("onValue",r,t,e),i=C("offValue",r,t,e),p=C("dtype",r,t,e);return[o.oneHot(n,s,a,i,p)]}case"Ones":return[o.ones(C("shape",r,t,e),C("dtype",r,t,e))];case"OnesLike":return[o.onesLike(C("x",r,t,e))];case"RandomStandardNormal":return[o.randomStandardNormal(C("shape",r,t,e),C("dtype",r,t,e),C("seed",r,t,e))];case"RandomUniform":return[o.randomUniform(C("shape",r,t,e),C("minval",r,t,e),C("maxval",r,t,e),C("dtype",r,t,e))];case"Range":{let n=C("start",r,t,e),s=C("stop",r,t,e),a=C("step",r,t,e);return[o.range(n,s,a,C("dtype",r,t,e))]}case"TruncatedNormal":{let n=C("shape",r,t,e),s=C("mean",r,t,e),a=C("stdDev",r,t,e),i=C("seed",r,t,e);return[o.truncatedNormal(n,s,a,C("dtype",r,t,e),i)]}case"Zeros":return[o.zeros(C("shape",r,t,e),C("dtype",r,t,e))];case"ZerosLike":return[o.zerosLike(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function lx(r,t,e){let o=C("boxes",r,t,e),n=C("scores",r,t,e),s=C("maxOutputSize",r,t,e),a=C("iouThreshold",r,t,e),i=C("scoreThreshold",r,t,e),p=C("softNmsSigma",r,t,e);return{boxes:o,scores:n,maxOutputSize:s,iouThreshold:a,scoreThreshold:i,softNmsSigma:p}}var aT=async(r,t,e,o,n=Dt)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:l,softNmsSigma:c}=lx(r,t,e),u=await n.image.nonMaxSuppressionWithScoreAsync(s,a,i,p,l,c);return[u.selectedIndices,u.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:l}=lx(r,t,e),c=C("padToMaxOutputSize",r,t,e),u=await n.image.nonMaxSuppressionPaddedAsync(s,a,i,p,l,c);return[u.selectedIndices,u.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:l}=lx(r,t,e);return[await n.image.nonMaxSuppressionAsync(s,a,i,p,l)]}case"Where":{let s=n.cast(C("condition",r,t,e),"bool"),a=[await n.whereAsync(s)];return s.dispose(),a}case"ListDiff":return n.setdiff1dAsync(C("x",r,t,e),C("y",r,t,e));default:throw TypeError(`Node type ${r.op} is not implemented`)}};var iT=(r,t,e,o=Dt)=>{switch(r.op){case"LowerBound":{let n=C("sortedSequence",r,t,e),s=C("values",r,t,e);return[o.lowerBound(n,s)]}case"TopKV2":{let n=C("x",r,t,e),s=C("k",r,t,e),a=C("sorted",r,t,e),i=o.topk(n,s,a);return[i.values,i.indices]}case"UpperBound":{let n=C("sortedSequence",r,t,e),s=C("values",r,t,e);return[o.upperBound(n,s)]}case"Unique":{let n=C("x",r,t,e),s=o.unique(n);return[s.values,s.indices]}case"UniqueV2":{let n=C("x",r,t,e),s=C("axis",r,t,e),a=o.unique(n,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var pT=(r,t,e,o=Dt)=>{switch(r.op){case"Const":return t[r.name];case"PlaceholderWithDefault":let n=C("default",r,t,e);return[pe(r.name,t,e)||n];case"Placeholder":return[pe(r.name,t,e)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let c=C("x",r,t,e);return[Mr(c)]}case"IdentityN":return C("x",r,t,e).map(c=>Mr(c));case"Snapshot":let s=C("x",r,t,e);return[Mr(s)];case"Shape":return[o.tensor1d(C("x",r,t,e).shape,"int32")];case"ShapeN":return C("x",r,t,e).map(c=>o.tensor1d(c.shape));case"Size":return[o.scalar(C("x",r,t,e).size,"int32")];case"Rank":return[o.scalar(C("x",r,t,e).rank,"int32")];case"NoOp":return[o.scalar(1)];case"Print":let a=C("x",r,t,e),i=C("data",r,t,e),p=C("message",r,t,e),l=C("summarize",r,t,e);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(p);for(let c=0;c<i.length;c++)console.log(Array.prototype.slice.call(i[c].dataSync()).slice(0,l));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var xm=class{constructor(t,e){this.keyDType=t,this.valueDType=e,this.handle=it(0),this.tensorMap=new Map,Ue(this.handle)}get id(){return this.handle.id}clearAndClose(){this.tensorMap.forEach(t=>t.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return it(this.size(),"int32")}async import(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return this.tensorMap.forEach(n=>n.dispose()),this.tensorMap.clear(),ht(()=>{let n=De(e),s=o.length,a=n.length;y.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let i=0;i<s;i++){let p=o[i],l=n[i];Ue(l),this.tensorMap.set(p,l)}return this.handle})}async find(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return ht(()=>{let n=[];for(let s=0;s<o.length;s++){let a=o[s],i=this.findWithDefault(a,e);n.push(i)}return de(n)})}findWithDefault(t,e){let o=this.tensorMap.get(t);return o!=null?o:e}checkKeyAndValueTensor(t,e){if(t.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${t.dtype}`);if(e.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${e.dtype}`)}};var lT=async(r,t,e,o)=>{switch(r.op){case"HashTable":case"HashTableV2":{let n=C("keyDType",r,t,e),s=C("valueDType",r,t,e),a=new xm(n,s);return o.addHashTable(r.name,a),[a.handle]}case"LookupTableImport":case"LookupTableImportV2":{let n=C("tableHandle",r,t,e,o),s=C("keys",r,t,e),a=C("values",r,t,e);return[await o.getHashTableById(n.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let n=C("tableHandle",r,t,e,o),s=C("keys",r,t,e),a=C("defaultValue",r,t,e);return[await o.getHashTableById(n.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let n=C("tableHandle",r,t,e,o);return[o.getHashTableById(n.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var cT=(r,t,e,o=Dt)=>{switch(r.op){case"ResizeBilinear":{let n=C("images",r,t,e),s=C("size",r,t,e),a=C("alignCorners",r,t,e),i=C("halfPixelCenters",r,t,e);return[o.image.resizeBilinear(n,[s[0],s[1]],a,i)]}case"ResizeNearestNeighbor":{let n=C("images",r,t,e),s=C("size",r,t,e),a=C("alignCorners",r,t,e),i=C("halfPixelCenters",r,t,e);return[o.image.resizeNearestNeighbor(n,[s[0],s[1]],a,i)]}case"CropAndResize":{let n=C("image",r,t,e),s=C("boxes",r,t,e),a=C("boxInd",r,t,e),i=C("cropSize",r,t,e),p=C("method",r,t,e),l=C("extrapolationValue",r,t,e);return[o.image.cropAndResize(n,s,a,i,p,l)]}case"ImageProjectiveTransformV3":{let n=C("images",r,t,e),s=C("transforms",r,t,e),a=C("outputShape",r,t,e),i=C("fillValue",r,t,e),p=C("interpolation",r,t,e),l=C("fillMode",r,t,e);return[o.image.transform(n,s,p.toLowerCase(),l.toLowerCase(),i,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var uT=(r,t,e,o=Dt)=>{switch(r.op){case"Equal":return[o.equal(C("a",r,t,e),C("b",r,t,e))];case"NotEqual":return[o.notEqual(C("a",r,t,e),C("b",r,t,e))];case"Greater":return[o.greater(C("a",r,t,e),C("b",r,t,e))];case"GreaterEqual":return[o.greaterEqual(C("a",r,t,e),C("b",r,t,e))];case"Less":return[o.less(C("a",r,t,e),C("b",r,t,e))];case"LessEqual":return[o.lessEqual(C("a",r,t,e),C("b",r,t,e))];case"LogicalAnd":return[o.logicalAnd(C("a",r,t,e),C("b",r,t,e))];case"LogicalNot":return[o.logicalNot(C("a",r,t,e))];case"LogicalOr":return[o.logicalOr(C("a",r,t,e),C("b",r,t,e))];case"Select":case"SelectV2":return[o.where(C("condition",r,t,e),C("a",r,t,e),C("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var mT=(r,t,e,o=Dt)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[o.matMul(C("a",r,t,e),C("b",r,t,e),C("transposeA",r,t,e),C("transposeB",r,t,e))];case"Einsum":return[o.einsum(C("equation",r,t,e),...C("tensors",r,t,e))];case"Transpose":return[o.transpose(C("x",r,t,e),C("perm",r,t,e))];case"_FusedMatMul":let[n,s]=C("fusedOps",r,t,e),a=n==="biasadd",i=s==="prelu",p=C("numArgs",r,t,e),l=C("leakyreluAlpha",r,t,e);if(a){if(i&&p!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&p!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[c,u]=C("args",r,t,e);return[o.fused.matMul({a:C("a",r,t,e),b:C("b",r,t,e),transposeA:C("transposeA",r,t,e),transposeB:C("transposeB",r,t,e),bias:c,activation:s,preluActivationWeights:u,leakyreluAlpha:l})];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var fT=(r,t,e,o=Dt)=>{switch(r.op){case"EuclideanNorm":return[o.euclideanNorm(C("x",r,t,e),C("axis",r,t,e),C("keepDims",r,t,e))];case"FusedBatchNorm":case"FusedBatchNormV2":return[o.batchNorm(C("x",r,t,e),C("mean",r,t,e),C("variance",r,t,e),C("offset",r,t,e),C("scale",r,t,e),C("epsilon",r,t,e))];case"FusedBatchNormV3":return[o.batchNorm(C("x",r,t,e),C("mean",r,t,e),C("variance",r,t,e),C("offset",r,t,e),C("scale",r,t,e),C("epsilon",r,t,e))];case"LRN":return[o.localResponseNormalization(C("x",r,t,e),C("radius",r,t,e),C("bias",r,t,e),C("alpha",r,t,e),C("beta",r,t,e))];case"Softmax":return[o.softmax(C("x",r,t,e))];case"LogSoftmax":return[o.logSoftmax(C("x",r,t,e))];case"SparseToDense":return[o.sparseToDense(C("sparseIndices",r,t,e),C("outputShape",r,t,e),C("sparseValues",r,t,e),C("defaultValue",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var dT=(r,t,e,o=Dt)=>{switch(r.op){case"Max":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.max(C("x",r,t,e),i,p)]}case"Mean":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.mean(C("x",r,t,e),i,p)]}case"Min":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.min(C("x",r,t,e),i,p)]}case"Sum":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.sum(C("x",r,t,e),i,p)]}case"All":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.all(C("x",r,t,e),i,p)]}case"Any":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.any(C("x",r,t,e),i,p)]}case"ArgMax":{let i=C("axis",r,t,e);return[o.argMax(C("x",r,t,e),i)]}case"ArgMin":{let i=C("axis",r,t,e);return[o.argMin(C("x",r,t,e),i)]}case"Prod":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.prod(C("x",r,t,e),i,p)]}case"Cumprod":{let i=C("axis",r,t,e),p=C("exclusive",r,t,e),l=C("reverse",r,t,e);return[o.cumprod(C("x",r,t,e),i,p,l)]}case"Cumsum":{let i=C("axis",r,t,e),p=C("exclusive",r,t,e),l=C("reverse",r,t,e);return[o.cumsum(C("x",r,t,e),i,p,l)]}case"Bincount":let n=C("x",r,t,e),s=C("weights",r,t,e),a=C("size",r,t,e);return[o.bincount(n,s,a)];case"DenseBincount":{let i=C("x",r,t,e),p=C("weights",r,t,e),l=C("size",r,t,e),c=C("binaryOutput",r,t,e);return[o.denseBincount(i,p,l,c)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var hT=(r,t,e,o=Dt)=>{switch(r.op){case"ConcatV2":case"Concat":{let n=C("n",r,t,e),s=C("axis",r,t,e),a=C("tensors",r,t,e);return a=a.slice(0,n),[o.concat(a,s)]}case"Gather":{let n=C("x",r,t,e),s=C("indices",r,t,e);return[o.gather(n,o.cast(s,"int32"),0)]}case"GatherV2":{let n=C("axis",r,t,e),s=C("batchDims",r,t,e),a=C("x",r,t,e),i=C("indices",r,t,e);return[o.gather(a,o.cast(i,"int32"),n,s)]}case"Reverse":{let n=C("dims",r,t,e),s=[];for(let i=0;i<n.length;i++)n[i]&&s.push(i);let a=C("x",r,t,e);return[o.reverse(a,s)]}case"ReverseV2":{let n=C("axis",r,t,e),s=C("x",r,t,e);return[o.reverse(s,n)]}case"Slice":{let n=C("begin",r,t,e),s=C("size",r,t,e);return[o.slice(C("x",r,t,e),n,s)]}case"StridedSlice":{let n=C("begin",r,t,e),s=C("end",r,t,e),a=C("strides",r,t,e),i=C("beginMask",r,t,e),p=C("endMask",r,t,e),l=C("ellipsisMask",r,t,e),c=C("newAxisMask",r,t,e),u=C("shrinkAxisMask",r,t,e),m=C("x",r,t,e);return[o.stridedSlice(m,n,s,a,i,p,l,c,u)]}case"Pack":return ht(()=>{let n=C("axis",r,t,e),s=C("tensors",r,t,e),a=s[0].shape,i=o.squeeze(s[0]).shape,p=s.map(l=>{let c=y.arraysEqual(l.shape,a);if(!c&&!y.arraysEqual(o.squeeze(l).shape,i))throw new Error("the input tensors shape does not match");return c?l:o.reshape(l,a)});return[o.stack(p,n)]});case"Unpack":{let n=C("axis",r,t,e),s=C("tensor",r,t,e);return o.unstack(s,n)}case"Tile":{let n=C("reps",r,t,e);return[o.tile(C("x",r,t,e),n)]}case"Split":case"SplitV":{let n=C("axis",r,t,e),s=C("numOrSizeSplits",r,t,e),a=C("x",r,t,e);return o.split(a,s,n)}case"ScatterNd":{let n=C("indices",r,t,e),s=C("values",r,t,e),a=C("shape",r,t,e);return[o.scatterND(n,s,a)]}case"GatherNd":{let n=C("x",r,t,e),s=C("indices",r,t,e);return[o.gatherND(n,s)]}case"SparseToDense":{let n=C("sparseIndices",r,t,e),s=C("outputShape",r,t,e),a=C("sparseValues",r,t,e),i=C("defaultValue",r,t,e);return[o.sparseToDense(n,a,s,a.dtype===i.dtype?i:o.cast(i,a.dtype))]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var gT=(r,t,e,o=Dt)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:n,outputValues:s,emptyRowIndicator:a,reverseIndexMap:i}=o.sparse.sparseFillEmptyRows(C("indices",r,t,e),C("values",r,t,e),C("denseShape",r,t,e),C("defaultValue",r,t,e));return[n,s,a,i]}case"SparseReshape":{let{outputIndices:n,outputShape:s}=o.sparse.sparseReshape(C("inputIndices",r,t,e),C("inputShape",r,t,e),C("newShape",r,t,e));return[n,s]}case"SparseSegmentMean":return[o.sparse.sparseSegmentMean(C("data",r,t,e),C("indices",r,t,e),C("segmentIds",r,t,e))];case"SparseSegmentSum":return[o.sparse.sparseSegmentSum(C("data",r,t,e),C("indices",r,t,e),C("segmentIds",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var xT=(r,t,e,o=Dt)=>{switch(r.op){case"FFT":return[o.fft(C("x",r,t,e))];case"IFFT":return[o.ifft(C("x",r,t,e))];case"RFFT":return[o.rfft(C("x",r,t,e))];case"IRFFT":return[o.irfft(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var yT=(r,t,e,o=Dt)=>{switch(r.op){case"StringNGrams":{let{nGrams:n,nGramsSplits:s}=o.string.stringNGrams(C("data",r,t,e),C("dataSplits",r,t,e),C("separator",r,t,e),C("nGramWidths",r,t,e),C("leftPad",r,t,e),C("rightPad",r,t,e),C("padWidth",r,t,e),C("preserveShortSequences",r,t,e));return[n,s]}case"StringSplit":{let{indices:n,values:s,shape:a}=o.string.stringSplit(C("input",r,t,e),C("delimiter",r,t,e),C("skipEmpty",r,t,e));return[n,s,a]}case"StringToHashBucketFast":return[o.string.stringToHashBucketFast(C("input",r,t,e),C("numBuckets",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var bT=(r,t,e,o=Dt)=>{switch(r.op){case"Cast":return[o.cast(C("x",r,t,e),C("dtype",r,t,e))];case"ExpandDims":{let n=C("axis",r,t,e);return[o.expandDims(C("x",r,t,e),n)]}case"Squeeze":{let n=C("axis",r,t,e);return[o.squeeze(C("x",r,t,e),n)]}case"Reshape":return[o.reshape(C("x",r,t,e),C("shape",r,t,e))];case"MirrorPad":return[o.mirrorPad(C("x",r,t,e),C("padding",r,t,e),C("mode",r,t,e))];case"PadV2":case"Pad":return[o.pad(C("x",r,t,e),C("padding",r,t,e),C("constantValue",r,t,e))];case"SpaceToBatchND":{let n=C("blockShape",r,t,e),s=C("paddings",r,t,e);return[o.spaceToBatchND(C("x",r,t,e),n,s)]}case"BatchToSpaceND":{let n=C("blockShape",r,t,e),s=C("crops",r,t,e);return[o.batchToSpaceND(C("x",r,t,e),n,s)]}case"DepthToSpace":{let n=C("blockSize",r,t,e),s=C("dataFormat",r,t,e).toUpperCase();return[o.depthToSpace(C("x",r,t,e),n,s)]}case"BroadcastTo":return[o.broadcastTo(C("x",r,t,e),C("shape",r,t,e))];case"BroadcastArgs":return[o.broadcastArgs(C("s0",r,t,e),C("s1",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function cx(r,t,e,o,n=ht){let s=((a,i,p)=>{switch(a.category){case"arithmetic":return n(()=>jC(a,i,p));case"basic_math":return n(()=>YC(a,i,p));case"control":return rT(a,i,p);case"convolution":return n(()=>nT(a,i,p));case"creation":return n(()=>sT(a,i,p));case"dynamic":return aT(a,i,p);case"evaluation":return n(()=>iT(a,i,p));case"image":return n(()=>cT(a,i,p));case"graph":return n(()=>pT(a,i,p));case"logical":return n(()=>uT(a,i,p));case"matrices":return n(()=>mT(a,i,p));case"normalization":return n(()=>fT(a,i,p));case"reduction":return n(()=>dT(a,i,p));case"slice_join":return n(()=>hT(a,i,p));case"sparse":return n(()=>gT(a,i,p));case"spectral":return n(()=>xT(a,i,p));case"string":return n(()=>yT(a,i,p));case"transformation":return n(()=>bT(a,i,p));case"hash_table":return lT(a,i,p,o);case"custom":let l=rm(a.op);if(l&&l.customExecutor)return l.customExecutor(new dm(a,i,p));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,t,e);return y.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}var Oc=class{constructor(t={},e={},o={},n={}){this.weightMap=t,this.tensorArrayMap=e,this.tensorListMap=o,this.functionMap=n,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(t,e){return{id:t,frameName:e,iterationId:0}}set currentContext(t){this.contexts!==t&&(this.contexts=t,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let t=[];for(let e=0;e<this.contexts.length-1;e++){let o=this.contexts.slice(0,this.contexts.length-e);t.push(this.contextIdforContexts(o))}t.push(""),this._currentContextIds=t}contextIdforContexts(t){return t?t.map(e=>e.id===0&&e.iterationId===0?"":`${e.frameName}-${e.iterationId}`).join("/"):""}enterFrame(t){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,t)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let t=Object.assign({},this.contexts[this.contexts.length-1]);t.iterationId+=1,t.id=this.lastId,this.contexts.splice(-1,1,t),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(t){return this.weightMap[t]}addTensorArray(t){this.tensorArrayMap[t.id]=t}getTensorArray(t){return this.tensorArrayMap[t]}addTensorList(t){this.tensorListMap[t.id]=t}getTensorList(t){return this.tensorListMap[t]}dispose(t){for(let e in this.tensorArrayMap)this.tensorArrayMap[e].clearAndClose(t);for(let e in this.tensorListMap)this.tensorListMap[e].clearAndClose(t)}};function ux(r,t,e,o){let n=new Set,s=[],a=null,i=null,p=new Set,l=Object.keys(r).map(m=>Fe(m)[0]),c=[];o!=null&&(c=o.map(m=>Fe(m.name)[0]));let u=[...t];for(;u.length>0;){let m=u.pop();if((mx(m)||gL(m)||xL(m))&&a==null&&(a=m,i=a.children.map(f=>f.name).filter(f=>n.has(f))),n.add(m.name),e[m.name]==null&&l.indexOf(m.name)===-1&&c.indexOf(m.name)===-1){if(m.inputs.length===0){s.push(m.name);continue}m.inputs.forEach(f=>{p.has(f.name)||(p.add(f.name),u.push(f))})}}return{inputs:r,outputs:t,usedNodes:n,missingInputs:s,dynamicNode:a,syncInputs:i}}function CT(r,t,e){let{usedNodes:o,inputs:n}=e,s=[],a=Object.keys(n).map(c=>Fe(c)[0]).map(c=>r.nodes[c]),i=r.initNodes;a.forEach(c=>{o.has(c.name)&&s.push(c)}),r.weights.forEach(c=>{o.has(c.name)&&s.push(c)}),i!=null&&i.forEach(c=>{o.has(c.name)&&s.push(c)});let p=new Set,l=[];for(;s.length>0;){let c=s.pop();p.add(c.name),t[c.name]||l.push(c),c.children.forEach(u=>{!p.has(u.name)&&o.has(u.name)&&u.inputs.every(m=>p.has(m.name))&&s.push(u)})}return l}var fL=["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"],dL=["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"],hL=["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"];function mx(r){return fL.indexOf(r.op)>=0}function gL(r){return dL.indexOf(r.op)>=0}function xL(r){return hL.indexOf(r.op)>=0}var Pc=class r{constructor(t,e){this.graph=t,this.parent=e,this.compiledMap=new Map,this._weightMap={},this.SEPERATOR=",",this._functions={},this._functionExecutorMap={},this.intermediateTensors={},this.keepTensorForDebug=!1,this._outputs=t.outputs,this._inputs=t.inputs,this._initNodes=t.initNodes,this._signature=t.signature,this._functions=t.functions,t.functions!=null&&Object.keys(t.functions).forEach(o=>{this._functionExecutorMap[o]=new r(t.functions[o],this)})}get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(t){let e=Object.keys(t).map(o=>t[o].map(n=>n.id));this._weightIds=[].concat(...e),this._weightMap=t}set resourceManager(t){this._resourceManager=t}get inputs(){return this._inputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(t=>t.signatureKey||t.name)}get outputNodes(){return this._outputs.map(t=>{let e=t.signatureKey||t.name;return t.defaultOutput?`${e}:${t.defaultOutput}`:e})}get functions(){return Object.keys(this._functions).reduce((t,e)=>(t[e]=this._functions[e].signature,t),{})}getCompilationKey(t,e){let o=t.map(s=>s.name).sort(),n=e.map(s=>s.name).sort();return o.join(this.SEPERATOR)+"--"+n.join(this.SEPERATOR)}compile(t,e){let o=ux(t,e,this.weightMap,this._initNodes),{missingInputs:n,dynamicNode:s,syncInputs:a}=o;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(n.length>0){let i=e.map(l=>l.name),p=Object.keys(t);throw new Error(`Cannot compute the outputs [${i}] from the provided inputs [${p}]. Missing the following inputs: [${n}]`)}return CT(this.graph,this.weightMap,o)}execute(t,e){t=this.mapInputs(t);let o=Object.keys(t).sort();this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e);let n=o.map(u=>this.graph.nodes[Fe(u)[0]]),s=e.map(u=>Fe(u)[0]),a=s.map(u=>this.graph.nodes[u]);this.resetIntermediateTensors(),a.length===0&&(a=this._outputs);let i=this.getCompilationKey(n,a),p=this.compiledMap.get(i);p==null&&(p=this.compile(t,a),this.compiledMap.set(i,p));let l={},c={};return ht(()=>{let u=new Oc(this.weightMap,l,c,this.functionExecutorMap),m=Object.assign({},this.weightMap);Object.keys(t).forEach(h=>{let[g,x]=Fe(h),b=[];b[x]=t[h],m[g]=b});let f=this.getFrozenTensorIds(m),d={};for(let h=0;h<p.length;h++){let g=p[h];if(!m[g.name]){let x=cx(g,m,u,this._resourceManager);if(y.isPromise(x))throw new Error(`The execution of the op '${g.op}' returned a promise. Please use model.executeAsync() instead.`);m[g.name]=x,this.checkTensorForDisposal(g.name,g,m,u,f,s,d)}}return this.parent==null&&u.dispose(f),e.map(h=>pe(h,m,u))})}getFrozenTensorIds(t){let e=[].concat.apply([],Object.keys(t).map(o=>t[o]).map(o=>o.map(n=>n.id)));return new Set(e)}checkTensorForDisposal(t,e,o,n,s,a,i){e.category==="control"||a.indexOf(t)!==-1||(o[t].forEach(p=>{p!=null&&(i[p.id]=(i[p.id]||0)+e.children.length)}),e.inputs.forEach(p=>{if(p.category!=="control"){let l=HC(p.name,o,n);l!=null&&l.forEach(c=>{if(c&&!c.kept&&!s.has(c.id)){let u=i[c.id];if(u===1){if(!this.keepTensorForDebug)c.dispose();else{let[m,f]=hr(e.name,n);this.intermediateTensors[m]?this.intermediateTensors[m][f]=c:(this.intermediateTensors[m]=[],this.intermediateTensors[m][f]=c)}delete i[c.id]}else u!=null&&i[c.id]--}})}}))}async executeAsync(t,e){return this._executeAsync(t,e)}disposeIntermediateTensors(){this.intermediateTensors&&(Object.keys(this.intermediateTensors).forEach(t=>this.intermediateTensors[t].forEach(e=>e.dispose())),this.disposeTensorsMap())}disposeTensorsMap(){this.tensorsMap&&Object.keys(this.tensorsMap).forEach(t=>{this.tensorsMap[t].forEach(o=>{o&&!o.kept&&!o.isDisposed&&!this.keepIds.has(o.id)&&o.dispose()})})}getIntermediateTensors(){return this.tensorsMap}resetIntermediateTensors(){for(let t in this.intermediateTensors)this.intermediateTensors[t].forEach(e=>e.dispose()),delete this.intermediateTensors[t]}async _executeAsync(t,e,o=!1,n={},s={}){o||(t=this.mapInputs(t),this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e));try{this.keepTensorForDebug=F().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(c){console.warn(c.message)}this.resetIntermediateTensors();let a=new Oc(this.weightMap,n,s,this.functionExecutorMap);this.tensorsMap=await this.executeWithControlFlow(t,a,e,o);let i=e.map(c=>pe(c,this.tensorsMap,a)),p=i.map(c=>c.id),l=Object.keys(t).map(c=>t[c].id);return this.keepIds=new Set([...p,...l,...this.weightIds]),this.keepTensorForDebug||this.disposeTensorsMap(),this.parent==null&&a.dispose(this.keepIds),i}async executeFunctionAsync(t,e,o){let n=t.reduce((s,a,i)=>(s[this.inputs[i].name]=a,s),{});return this._executeAsync(n,this.outputNodes,!0,e,o)}async executeWithControlFlow(t,e,o,n){let s=Object.keys(t),a=s.map(w=>this.graph.nodes[Fe(w)[0]]),i=o.map(w=>Fe(w)[0]),p=i.map(w=>this.graph.nodes[w]);p.length===0&&(p=this._outputs);let{usedNodes:l,missingInputs:c,dynamicNode:u,syncInputs:m}=ux(t,p,this.weightMap,this._initNodes),f=[...a,...this.graph.weights,...this._initNodes||[]].map(w=>({node:w,contexts:e.currentContext})),d=Object.assign({},this.weightMap);Object.keys(t).forEach(w=>{let[S,k]=Fe(w),$=[];$[k]=t[w],d[S]=$});let h={},g=this.getFrozenTensorIds(d),x={};for(;f.length>0;){let w=this.processStack(a,f,e,d,x,g,i,h,l);await Promise.all(w)}u==null&&!n&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let b=p.filter(w=>!mx(w)&&!pe(w.name,d,e)).map(w=>w.name);if(b.length>0){let w="";throw u!=null&&(w=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${m}]`),new Error(`Cannot compute the outputs [${b}] from the provided inputs [${s}]. Consider providing the following inputs: [${c}]. ${w}`)}return d}processStack(t,e,o,n,s,a,i,p,l){let c=[];for(;e.length>0;){let u=e.pop();o.currentContext=u.contexts;let m="";if(u.node.op==="Enter"&&C("isConstant",u.node,n,o)&&([m]=hr(u.node.name,o)),n[u.node.name]==null){let f=cx(u.node,n,o,this._resourceManager);m||([m]=hr(u.node.name,o));let d=o.currentContext;y.isPromise(f)?c.push(f.then(h=>(n[m]=h,o.currentContext=d,this.checkTensorForDisposal(m,u.node,n,o,a,i,p),this.processChildNodes(u.node,e,o,n,s,l),h))):(n[m]=f,this.checkTensorForDisposal(m,u.node,n,o,a,i,p),this.processChildNodes(u.node,e,o,n,s,l))}else this.processChildNodes(u.node,e,o,n,s,l)}return c}processChildNodes(t,e,o,n,s,a){t.children.forEach(i=>{let[p]=hr(i.name,o);s[p]||!a.has(i.name)||(i.op==="Merge"?i.inputNames.some(l=>!!pe(l,n,o))&&(s[p]=!0,e.push({contexts:o.currentContext,node:i})):i.inputNames.every(l=>!!pe(l,n,o))&&(s[p]=!0,e.push({contexts:o.currentContext,node:i})))})}dispose(){Object.keys(this.weightMap).forEach(t=>this.weightMap[t].forEach(e=>e.dispose()))}checkInputShapeAndType(t){Object.keys(t).forEach(e=>{let o=t[e],[n]=Fe(e),s=this.graph.nodes[n];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,i=a.length===o.shape.length&&o.shape.every((p,l)=>a[l]===-1||a[l]===p);y.assert(i,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${o.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&y.assert(o.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${o.dtype}`)})}mapInputs(t){let e={};for(let o in t)if(this._signature!=null&&this._signature.inputs!=null&&this._signature.inputs[o]!=null){let n=this._signature.inputs[o];e[n.name]=t[o]}else e[o]=t[o];return e}checkInputs(t){let e=Object.keys(t).filter(o=>{let[n]=Fe(o);return this.graph.nodes[n]==null});if(e.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${e}] that are not part of graph`)}mapOutputs(t){return t.map(e=>this._signature!=null&&this._signature.outputs!=null&&this._signature.outputs[e]!=null?this._signature.outputs[e].name:e,{})}checkOutputs(t){t.forEach(e=>{let[o]=Fe(e);if(!this.graph.nodes[o])throw new Error(`The output '${e}' is not found in the graph`)})}};var ym=class{constructor(t={},e={}){this.hashTableNameToHandle=t,this.hashTableMap=e}addHashTable(t,e){this.hashTableNameToHandle[t]=e.handle,this.hashTableMap[e.id]=e}getHashTableHandleByName(t){return this.hashTableNameToHandle[t]}getHashTableById(t){return this.hashTableMap[t]}dispose(){for(let t in this.hashTableMap)this.hashTableMap[t].clearAndClose(),delete this.hashTableMap[t];for(let t in this.hashTableNameToHandle)this.hashTableNameToHandle[t].dispose(),delete this.hashTableNameToHandle[t]}};var yL="?tfjs-format=file",bL="model.json",kp=class{constructor(t,e={},o=Yr){this.modelUrl=t,this.loadOptions=e,this.version="n/a",this.io=o,e==null&&(this.loadOptions={}),this.resourceManager=new ym}get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}findIOHandler(){let t=this.modelUrl;if(t.load!=null)this.handler=t;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(t,this.loadOptions);else{let e=this.io.getLoadHandlers(t,this.loadOptions);if(e.length===0)e.push(this.io.browserHTTPRequest(t,this.loadOptions));else if(e.length>1)throw new Error(`Found more than one (${e.length}) load handlers for URL '${[t]}'`);this.handler=e[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let t=this.handler.load();return y.isPromise(t)?t.then(e=>this.loadSync(e)):this.loadSync(t)}loadSync(t){this.artifacts=t;let e=this.artifacts.modelTopology,o=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(o=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}this.signature=o,this.version=`${e.versions.producer}.${e.versions.minConsumer}`;let n=this.io.decodeWeights(this.artifacts.weightData,this.artifacts.weightSpecs);if(this.executor=new Pc(_c.Instance.transformGraph(e,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(n),this.executor.resourceManager=this.resourceManager,t.modelInitializer!=null&&t.modelInitializer.node!=null){let s=_c.Instance.transformGraph(t.modelInitializer);this.initializer=new Pc(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializer.executeAsync({},[])}return!0}async save(t,e){if(typeof t=="string"){let o=this.io.getSaveHandlers(t);if(o.length===0)throw new Error(`Cannot find any save handlers for URL '${t}'`);if(o.length>1)throw new Error(`Found more than one (${o.length}) save handlers for URL '${t}'`);t=o[0]}if(t.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return t.save(this.artifacts)}predict(t,e){let o=this.execute(t,this.outputNodes);if(this.structuredOutputKeys){let n=o instanceof Et?[o]:o,s={};return n.forEach((a,i)=>s[this.structuredOutputKeys[i]]=a),s}return o}normalizeInputs(t){if(!(t instanceof Et)&&!Array.isArray(t))return t;if(t=Array.isArray(t)?t:[t],t.length!==this.inputNodes.length)throw new Error(`Input tensor count mismatch,the graph model has ${this.inputNodes.length} placeholders, while there are ${t.length} input tensors.`);return this.inputNodes.reduce((e,o,n)=>(e[o]=t[n],e),{})}normalizeOutputs(t){return t=t||this.outputNodes,Array.isArray(t)?t:[t]}execute(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=this.executor.execute(t,e);return o.length>1?o:o[0]}async executeAsync(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=await this.executor.executeAsync(t,e);return o.length>1?o:o[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(t){return Object.keys(t).reduce((e,o)=>(e[o]=[t[o]],e),{})}dispose(){this.executor.dispose(),this.initializer&&this.initializer.dispose(),this.resourceManager.dispose()}};async function bm(r,t={},e=Yr){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");t==null&&(t={}),t.fromTFHub&&typeof r=="string"&&(r=CL(r));let o=new kp(r,t,e);return await o.load(),o}function TT(r){if(r==null)throw new Error("modelUrl in loadGraphModelSync() cannot be null. Please provide model artifacts or an IOHandler that loads the model");let t;if(r instanceof Array){let[o,n]=r;if(!o)throw new Error("modelJSON must be the first element of the array");if(!n||!(n instanceof ArrayBuffer))throw new Error("An ArrayBuffer of weights must be the second element of the array");if(!("modelTopology"in o))throw new Error("Model JSON is missing 'modelTopology'");if(!("weightsManifest"in o))throw new Error("Model JSON is missing 'weightsManifest'");let s=Yr.getWeightSpecs(o.weightsManifest),a=Yr.getModelArtifactsForJSONSync(o,s,n);t=Yr.fromMemorySync(a)}else if("load"in r)t=r;else if("modelTopology"in r&&"weightSpecs"in r&&"weightData"in r)t=Yr.fromMemorySync(r);else throw new Error("Unknown model format");let e=new kp(t);return e.load(),e}function CL(r){return r.endsWith("/")||(r=r+"/"),`${r}${bL}${yL}`}var wT="3.21.0";var Oi={},Cm={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function ST(r,t){Oi[r]=t}function Xe(r,t){if(!(r in Oi)||t!=null){let o=wL(r,t);if(o!==null)Oi[r]=o;else return console.log("Could not get context for WebGL version",r),null}let e=Oi[r];return e==null||e.isContextLost()?(delete Oi[r],Xe(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),Oi[r])}function TL(r){if(typeof OffscreenCanvas!="undefined"&&r===2)return new OffscreenCanvas(300,150);if(typeof document!="undefined")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function wL(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t==null?TL(r):t;return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete Oi[r]},!1),F().getBool("SOFTWARE_WEBGL_ENABLED")&&(Cm.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",Cm)||e.getContext("experimental-webgl",Cm):e.getContext("webgl2",Cm)}var Qn;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Qn||(Qn={}));var we;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(we||(we={}));var ge;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(ge||(ge={}));function Pi(r,t){return[t,r]}function IT(r,t){return r*t}function Lc(r){let t=y.sizeFromShape(r),e=Math.ceil(t/4);return y.sizeToSquarishShape(e)}function ao(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function NT(r,t){let[e,o]=ao(r,t);return e*o*4}function Mc(r,t){let e=r,o,n,s,a,i,p,l,c,u,m;return F().getNumber("WEBGL_VERSION")===2?(o=e.R32F,n=e.R16F,s=e.RGBA16F,a=e.RGBA32F,i=e.RED,l=4,c=1,u=e.HALF_FLOAT,m=e.FLOAT,p=e.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,a=e.RGBA,i=r.RGBA,l=4,c=4,u=t!=null?t.HALF_FLOAT_OES:null,m=r.FLOAT,p=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:i,downloadTextureFormat:p,downloadUnpackNumChannels:l,defaultNumChannels:c,textureTypeHalfFloat:u,textureTypeFloat:m}}function at(r,t){let e=t();return F().getBool("DEBUG")&&SL(r),e}function SL(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+vL(r,t))}var IL=596e-10,NL=65504;function vT(r){return!!(F().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||IL<Math.abs(r)&&Math.abs(r)<NL)}function vL(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function Bc(r,t){return Fo(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function kT(r,t){let e=Fo(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(at(r,()=>r.shaderSource(e,t)),at(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function ET(r,t){let e=Fo(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(at(r,()=>r.shaderSource(e,t)),at(r,()=>r.compileShader(e)),F().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw xx(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var kL=/ERROR: [0-9]+:([0-9]+):/g;function xx(r,t){let e=kL.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let o=+e[1],n=r.split(`
`),s=n.length.toString().length+2,a=n.map((u,m)=>y.rightPad((m+1).toString(),s)+u),i=0;for(let u=0;u<a.length;u++)i=Math.max(a[u].length,i);let p=a.slice(0,o-1),l=a.slice(o-1,o),c=a.slice(o);console.log(p.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${y.rightPad(l[0],i)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(c.join(`
`))}function $T(r){return Fo(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function RT(r,t){if(at(r,()=>r.linkProgram(t)),!F().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function wm(r,t){if(at(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function AT(r,t){let e=Fo(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return at(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),at(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function DT(r,t){let e=Fo(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return at(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),at(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function FT(r){return Fo(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function _T(r,t){let e=F().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let o=`[${r}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>e||t>e){let o=`[${r}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function OT(r){return Fo(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function yx(r,t,e,o,n,s,a){let i=r.getAttribLocation(t,e);return i===-1?!1:(at(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),at(r,()=>r.vertexAttribPointer(i,n,r.FLOAT,!1,s,a)),at(r,()=>r.enableVertexAttribArray(i)),!0)}function EL(r,t,e){RL(r,e),at(r,()=>r.activeTexture(r.TEXTURE0+e)),at(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function PT(r,t,e){return Fo(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function LT(r,t,e){return r.getUniformLocation(t,e)}function MT(r,t,e,o){at(r,()=>EL(r,t,o)),at(r,()=>r.uniform1i(e,o))}function Sm(r,t,e){at(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),at(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function bx(r,t){at(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),at(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function Vc(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+$L(r,t))}function $L(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function Fo(r,t,e){let o=at(r,()=>t());if(o==null)throw new Error(e);return o}function RL(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+r.TEXTURE0;if(o<r.TEXTURE0||o>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function Jn(r,t=2){return y.sizeFromShape(r.slice(0,r.length-t))}function ts(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function Im(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[Jn(r),...ts(r)]),t}function BT(r,t=!1){let e=F().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=F().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&F().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=e/2),t&&(e=e*2,o=o*2,r=r.map((i,p)=>p>=r.length-2?y.nearestLargerEven(r[p]):r[p]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=y.squeezeShape(r).newShape);let n=y.sizeFromShape(r),s=null;r.length<=1&&n<=e?s=[1,n]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||a)if(t){let i=Jn(r),p=2,l=2;r.length&&([p,l]=ts(r)),n=i*(p/2)*(l/2),s=y.sizeToSquarishShape(n).map(c=>c*2)}else s=y.sizeToSquarishShape(n);return s}function Tm(r){return r%2===0}function Li(r,t){if(r=r.slice(-2),t=t.slice(-2),y.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r.slice(-1)[0],o=t.slice(-1)[0];if(e===o||Tm(e)&&Tm(o)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&Tm(r[0])&&Tm(t[0])}var dx,hx;function VT(r){if(dx==null){let t=Xe(r);dx=t.getParameter(t.MAX_TEXTURE_SIZE)}return dx}function GT(r){if(hx==null){let t=Xe(r);hx=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,hx)}function zT(r){if(r===0)return 0;let t,e=Xe(r);return or(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:or(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function or(r,t){return r.getExtension(t)!=null}function Cx(r){try{if(Xe(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function WT(r){if(r===0)return!1;let t=Xe(r);if(r===1){if(!or(t,"OES_texture_float"))return!1}else if(!or(t,"EXT_color_buffer_float"))return!1;return gx(t)}function UT(r){if(r===0)return!1;let t=Xe(r);if(r===1){if(!or(t,"OES_texture_float")||!or(t,"WEBGL_color_buffer_float"))return!1}else{if(or(t,"EXT_color_buffer_float"))return gx(t);let o="EXT_color_buffer_half_float";if(or(t,o)){let n=t.getExtension(o);return AL(t,n)}return!1}return gx(t)}function gx(r){let t=Mc(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),a}function AL(r,t){let e=Mc(r,t),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(a),i}function HT(r){return r!==2?!1:Xe(r).fenceSync!=null}function io(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var ct=F();ct.registerFlag("HAS_WEBGL",()=>ct.getNumber("WEBGL_VERSION")>0);ct.registerFlag("WEBGL_VERSION",()=>Cx(2)?2:Cx(1)?1:0);ct.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);ct.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>ct.get("WEBGL_VERSION")===2);ct.registerFlag("WEBGL_CPU_FORWARD",()=>!0);ct.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);ct.registerFlag("WEBGL_PACK",()=>ct.getBool("HAS_WEBGL"));ct.registerFlag("WEBGL_PACK_NORMALIZATION",()=>ct.getBool("WEBGL_PACK"));ct.registerFlag("WEBGL_PACK_CLIP",()=>ct.getBool("WEBGL_PACK"));ct.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>ct.getBool("WEBGL_PACK"));ct.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>ct.getBool("WEBGL_PACK"));ct.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>ct.getBool("WEBGL_PACK"));ct.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>ct.getBool("WEBGL_PACK"));ct.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>ct.getBool("WEBGL_PACK"));ct.registerFlag("WEBGL_PACK_REDUCE",()=>ct.getBool("WEBGL_PACK"));ct.registerFlag("WEBGL_LAZILY_UNPACK",()=>ct.getBool("WEBGL_PACK"));ct.registerFlag("WEBGL_CONV_IM2COL",()=>ct.getBool("WEBGL_PACK"));ct.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>VT(ct.getNumber("WEBGL_VERSION")));ct.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>GT(ct.getNumber("WEBGL_VERSION")));ct.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=ct.getNumber("WEBGL_VERSION");return r===0?0:zT(r)});ct.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>ct.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!Co.isMobile());ct.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>WT(ct.getNumber("WEBGL_VERSION")));ct.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>ct.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:ct.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));ct.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>UT(ct.getNumber("WEBGL_VERSION")));ct.registerFlag("WEBGL_FENCE_API_ENABLED",()=>HT(ct.getNumber("WEBGL_VERSION")));ct.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>ct.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);ct.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});ct.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>Co.isMobile()?1:-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});ct.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);ct.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);ct.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);ct.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);ct.registerFlag("WEBGL_EXP_CONV",()=>!1);ct.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>ct.getBool("IS_TEST"));ct.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);ct.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);ct.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);function zt(){let r,t,e,o,n,s,a,i,p,l;return F().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",o="in",n="texture",s="outputColor",a="out vec4 outputColor;",i=F().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",p="",l=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",t="attribute",e="varying",o="varying",n="texture2D",s="gl_FragColor",a="",i=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,p=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,l=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:t,varyingVs:e,varyingFs:o,texture2D:n,output:s,defineOutput:a,defineSpecialNaN:i,defineSpecialInf:p,defineRound:l}}function Br(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / ${n}`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${a}; ${i};`}).join("")}function Mi(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${i};`}).join("")}function DL(r,t){let e=r.length,o=r.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=o[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function qT(r,t,e="index"){let o=r.map((s,a)=>a),n=DL(o,t);return n.map((s,a)=>{let i=`int ${r[a]} = ${e} / ${n[a]}`,p=a===n.length-1?`int ${r[a+1]} = ${e} - ${r[a]} * ${n[a]}`:`index -= ${r[a]} * ${n[a]}`;return`${i}; ${p};`}).join("")}function Ep(r){let t=y.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function $p(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var vm=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:KT}=N;function XT(r,t,e){let o=[];if(r.forEach(f=>{let d=y.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?o.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(o.push(`uniform sampler2D ${f.name};`),o.push(`uniform int offset${f.name};`)),e.enableShapeUniforms){let{uniformShape:h}=km(e.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(h.length){case 1:o.push(`uniform int ${f.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${f.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(f=>{o.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(f=>FL(f,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),a=t.texShape,i=zt(),p=PL(i),l,c,u=BL(i);return t.isPacked?(l=_L(t.logicalShape,a,e.enableShapeUniforms),c=ML(i)):(l=OL(t.logicalShape,a,e.enableShapeUniforms),c=LL(i)),e.packedInputs&&(u+=WL),[u,p,c,n,l,s,e.userCode].join(`
`)}function Ap(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return e3(r,t);case 1:return o3(r,t);case 2:return s3(r,t);case 3:return i3(r,t);case 4:return l3(r,t);case 5:return c3(r);case 6:return u3(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function jT(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return t3(r);case 1:return r3(r,t);case 2:return n3(r,t);case 3:return a3(r,t);default:return p3(r,t)}}function FL(r,t,e=!1,o){let n="";e?n+=jT(r,o):n+=Ap(r,o);let s=r.shapeInfo.logicalShape,a=t.logicalShape;return s.length<=a.length&&(e?n+=m3(r,t):n+=f3(r,t)),n}function _L(r,t,e){switch(r.length){case 0:return YT();case 1:return UL(r,t,e);case 2:return QL(r,t,e);case 3:return qL(r,t,e);default:return XL(r,t,e)}}function OL(r,t,e){switch(r.length){case 0:return YT();case 1:return HL(r,t,e);case 2:return JL(r,t,e);case 3:return KL(r,t,e);case 4:return jL(r,t,e);case 5:return YL(r,t);case 6:return ZL(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function PL(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function LL(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function ML(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function BL(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${VL}
    ${GL}
    ${zL}
  `}var VL=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,GL=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,zL=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,WL=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function YT(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function UL(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function HL(r,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function qL(r,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[2]/2),s=n*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function KL(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${Mi(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=Br(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function XL(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[r.length-1]/2),s=n*Math.ceil(r[r.length-2]/2),a=s,i="",p="b, r, c";for(let l=2;l<r.length-1;l++)a*=r[r.length-l-1],i=`
      int b${l} = index / ${a};
      index -= b${l} * ${a};
    `+i,p=`b${l}, `+p;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${i}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${r.length}(${p});
    }
  `}function jL(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${Mi(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=Br(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function YL(r,t){let e=Br(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function ZL(r,t){let e=Br(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function QL(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(y.arraysEqual(r,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(r[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function JL(r,t,e){return y.arraysEqual(r,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:r[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function Bi(r){return`offset${r}`}function t3(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),o=zt();return`
    vec4 ${e}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function e3(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${e};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=Bi(e);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${a});
      return sampleTexture(${e}, uv);
    }
  `;let[i,p]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${i}, ${p}, ${a});
      return sampleTexture(${e}, uv);
    }
  `}function r3(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=r.shapeInfo.texShape,s=zt();if(t)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let a=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${a[0]}, ${a[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function o3(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${Dp(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],a=n[1];if(a===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=Bi(e);return a===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / ${a}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${i});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${a}, index + ${i});
      return sampleTexture(${e}, uv);
    }
  `}function n3(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=s[0],i=s[1],p=zt();if(s!=null&&y.arraysEqual(e,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${p.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${i}.0, ${a}.0);

        return ${p.texture2D}(${o}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${p.texture2D}(${o}, uv);
    }
  `;let l=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],c=Math.ceil(e[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${c}, ${l[0]}, ${l[1]}, row, col);
      return ${p.texture2D}(${o}, uv);
    }
  `}function s3(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&y.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:a,keptDims:i}=y.squeezeShape(e),p=a;if(p.length<e.length){let m=Fp(r,p),f=["row","col"];return`
      ${Ap(m,t)}
      float ${n}(int row, int col) {
        return ${n}(${_p(f,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${Dp(r)}
      }
    `;let l=s[0],c=s[1],u=Bi(o);return c===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${u}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${u}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${l}.0);
      return sampleTexture(${o}, uv);
    }
  `:l===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${u}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${u}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${c}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${u};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${u};
    vec2 uv = uvFromFlat(${l}, ${c}, index);
    return sampleTexture(${o}, uv);
  }
`}function a3(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let m=e.slice(1),f=[1,2],d=Fp(r,m),h=["b","row","col"];return`
        ${jT(d,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${_p(h,f)});
        }
      `}let i=zt();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `;let p=a[0],l=a[1],c=Math.ceil(e[2]/2),u=c*Math.ceil(e[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${p}, ${l}, ${u}, ${c}, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `}function i3(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[1]*e[2],a=e[2],{newShape:i,keptDims:p}=y.squeezeShape(e),l=i;if(l.length<e.length){let h=Fp(r,l),g=["row","col","depth"];return`
        ${Ap(h,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${_p(g,p)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${Dp(r)}
      }
    `;let c=r.shapeInfo.texShape,u=c[0],m=c[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${a}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${u}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(m===a&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${u}.0);
      return sampleTexture(${o}, uv);
    }
  `;let d=Bi(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${d};
        vec2 uv = uvFromFlat(${u}, ${m}, index);
        return sampleTexture(${o}, uv);
      }
  `}function p3(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=zt();if(t)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${e}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,a=s.length,i=r.shapeInfo.texShape,p=[Math.ceil(i[0]/2),Math.ceil(i[1]/2)],l=p[0],c=p[1],u=Math.ceil(s[a-1]/2),m=u*Math.ceil(s[a-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${u} + (col / 2)`;for(let h=2;h<a-1;h++)f=`int b${h}, `+f,m*=s[a-h-1],d=`b${h} * ${m} + `+d;return`
    vec4 ${o}(${f}) {
      int index = ${d};
      int texR = index / ${c};
      int texC = index - texR * ${c};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${c}, ${l});
      return ${n.texture2D}(${e}, uv);
    }
  `}function l3(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[3],a=e[2]*s,i=e[1]*a,{newShape:p,keptDims:l}=y.squeezeShape(e);if(p.length<e.length){let b=Fp(r,p),w=["row","col","depth","depth2"];return`
      ${Ap(b,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${_p(w,l)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${i}, ${a}, ${s}, 1)));
        ${Dp(r)}
      }
    `;let c=r.shapeInfo.flatOffset,u=r.shapeInfo.texShape,m=u[0],f=u[1],d=`int stride2 = ${o}Shape[3];`,h=`int stride1 = ${o}Shape[2] * stride2;`,g=`int stride0 = ${o}Shape[1] * stride1;`;if(f===i&&c==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${h}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${a}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(f===s&&c==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;let x=Bi(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${h}
      ${g}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${x});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${o}, uv);
    }
  `}function c3(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,a=t[2]*s,i=t[1]*a,{newShape:p,keptDims:l}=y.squeezeShape(t);if(p.length<t.length){let h=Fp(r,p),g=["row","col","depth","depth2","depth3"];return`
      ${Ap(h)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${_p(g,l)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${i}, ${a}, ${s}, ${n})) +
          depth3;
        ${Dp(r)}
      }
    `;let c=r.shapeInfo.flatOffset,u=r.shapeInfo.texShape,m=u[0],f=u[1];if(f===i&&c==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(f===n&&c==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let d=Bi(e);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${e}, uv);
    }
  `}function u3(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=y.squeezeShape(t);if(n.length<t.length){let g=Fp(r,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${Ap(g)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${_p(x,s)});
      }
    `}let a=t[5],i=t[4]*a,p=t[3]*i,l=t[2]*p,c=t[1]*l;if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${c}, ${l}, ${p}, ${i})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${Dp(r)}
      }
    `;let u=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1];if(d===c&&u==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${l}, ${p}, ${i}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(d===a&&u==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let h=Bi(e);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${c} + col * ${l} + depth * ${p} +
          depth2 * ${i} + depth3 * ${a} + depth4 + ${h};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${e}, uv);
    }
  `}function Dp(r){let t=r.name,e=y.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function m3(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=t.logicalShape.length,i=KT(r.shapeInfo.logicalShape,t.logicalShape),p=gt(a),l=a-s,c,u=["x","y","z","w","u","v"];s===0?c="":a<2&&i.length>=1?c="coords = 0;":c=i.map(b=>`coords.${u[b+l]} = 0;`).join(`
`);let m="";a<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((b,w)=>`coords.${u[w+l]}`).join(", ");let f="return outputValue;",h=y.sizeFromShape(r.shapeInfo.logicalShape)===1,x=y.sizeFromShape(t.logicalShape)===1;if(s===1&&!h&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(h&&!x)a===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(i.length){let b=s-2,w=s-1;i.indexOf(b)>-1&&i.indexOf(w)>-1?f="return vec4(outputValue.x);":i.indexOf(b)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":i.indexOf(w)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${p} coords = getOutputCoords();
      ${c}
      vec4 outputValue = get${o}(${m});
      ${f}
    }
  `}function f3(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,a=r.shapeInfo.texShape,i=r.shapeInfo.logicalShape.length,p=t.logicalShape.length;if(!r.shapeInfo.isUniform&&i===p&&r.shapeInfo.flatOffset==null&&y.arraysEqual(a,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let l=gt(p),c=KT(r.shapeInfo.logicalShape,t.logicalShape),u=p-i,m,f=["x","y","z","w","u","v"];i===0?m="":p<2&&c.length>=1?m="coords = 0;":m=c.map(h=>`coords.${f[h+u]} = 0;`).join(`
`);let d="";return p<2&&i>0?d="coords":d=r.shapeInfo.logicalShape.map((h,g)=>`coords.${f[g+u]}`).join(", "),`
    float ${n}() {
      ${l} coords = getOutputCoords();
      ${m}
      return get${o}(${d});
    }
  `}function gt(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function km(r,t,e){let{newShape:o,keptDims:n}=y.squeezeShape(t),s=t.length,a=r&&s===3&&t[0]===1,i=a?t.slice(1):o,p=!r&&s>1&&!y.arraysEqual(t,e)&&o.length<s||a;return{useSqueezeShape:p,uniformShape:p?i:t,keptDims:n}}function Fp(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function _p(r,t){return t.map(e=>r[e]).join(", ")}function QT(r,t,e,o){let n=e.map((c,u)=>{let m={logicalShape:c.shape,texShape:c.isUniform?null:c.texData.texShape,isUniform:c.isUniform,isPacked:c.isUniform?!1:c.texData.isPacked,flatOffset:null};return c.texData!=null&&c.texData.slice!=null&&c.texData.slice.flatOffset>0&&(m.flatOffset=c.texData.slice.flatOffset),{name:t.variableNames[u],shapeInfo:m}}),s=n.map(c=>c.shapeInfo),a={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},i=XT(n,a,t),p=ET(r.gl,i),l=r.createProgram(p);return F().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:p,source:i,webGLProgram:l,inShapeInfos:s,outShapeInfo:a,uniformLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,inShapesLocations:null,inTexShapesLocations:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:Object.assign({program:t,fragmentShader:p,source:i,webGLProgram:l,inShapeInfos:s,outShapeInfo:a},Tx(r,t,l))}function Tx(r,t,e){let o={},n={},s={},a=[],i,p,l,c=null,u=null;u=r.getUniformLocation(e,"NAN",!1),F().getNumber("WEBGL_VERSION")===1&&(c=r.getUniformLocation(e,"INFINITY",!1));let m=!1;for(let f=0;f<t.variableNames.length;f++){let d=t.variableNames[f];o[d]=r.getUniformLocation(e,d,m),o[`offset${d}`]=r.getUniformLocation(e,`offset${d}`,m),t.enableShapeUniforms&&(n[`${d}Shape`]=r.getUniformLocation(e,`${d}Shape`,m),s[`${d}TexShape`]=r.getUniformLocation(e,`${d}TexShape`,m))}return t.enableShapeUniforms&&(i=r.getUniformLocation(e,"outShape",m),l=r.getUniformLocation(e,"outShapeStrides",m),p=r.getUniformLocation(e,"outTexShape",m)),t.customUniforms&&t.customUniforms.forEach((f,d)=>{a[d]=r.getUniformLocation(e,f.name,m)}),{uniformLocations:o,customUniformLocations:a,infLoc:c,nanLoc:u,inShapesLocations:n,inTexShapesLocations:s,outShapeLocation:i,outShapeStridesLocation:l,outTexShapeLocation:p}}function ZT(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,o)=>{let n=e.logicalShape,s=t[o],a=s.shape;if(!y.arraysEqual(n,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${a} must match`);if(e.isUniform&&s.isUniform)return;let i=e.texShape,p=s.isUniform?null:s.texData.texShape;if(!y.arraysEqual(i,p))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${i} and ${p} must match`)})}function JT(r,t,e,o,n){t.program.enableShapeUniforms||(ZT(t.inShapeInfos,e),ZT([t.outShapeInfo],[o]));let s=o.texData.texture,a=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(t.webGLProgram),F().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN),e.forEach((p,l)=>{let c=t.program.variableNames[l],u=t.uniformLocations[c],m=t.uniformLocations[`offset${c}`],f=t.inShapesLocations[`${c}Shape`],d=t.inTexShapesLocations[`${c}TexShape`];if(f){let{uniformShape:h}=km(t.program.packedInputs,p.shape,p.texData.texShape);switch(h.length){case 1:r.gl.uniform1iv(f,new Int32Array(h));break;case 2:r.gl.uniform2iv(f,new Int32Array(h));break;case 3:r.gl.uniform3iv(f,new Int32Array(h));break;case 4:r.gl.uniform4iv(f,new Int32Array(h));break;default:break}}if(d&&r.gl.uniform2i(d,p.texData.texShape[0],p.texData.texShape[1]),u!=null){if(p.isUniform){if(y.sizeFromShape(p.shape)<2)r.gl.uniform1f(u,p.uniformValues[0]);else{let h=p.uniformValues;h instanceof Float32Array||(h=new Float32Array(h)),r.gl.uniform1fv(u,h)}return}p.texData.slice!=null&&m!=null&&r.gl.uniform1i(m,p.texData.slice.flatOffset),r.setInputMatrixTexture(p.texData.texture.texture,u,l)}});let i=t.outShapeLocation;if(i)switch(o.shape.length){case 1:r.gl.uniform1iv(i,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(i,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(i,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(i,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let p=y.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(p));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(p));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(p));break;default:break}}t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n&&t.program.customUniforms.forEach((p,l)=>{let c=t.customUniformLocations[l],u=n[l];if(p.type==="float")r.gl.uniform1fv(c,u);else if(p.type==="vec2")r.gl.uniform2fv(c,u);else if(p.type==="vec3")r.gl.uniform3fv(c,u);else if(p.type==="vec4")r.gl.uniform4fv(c,u);else if(p.type==="int")r.gl.uniform1iv(c,u);else if(p.type==="ivec2")r.gl.uniform2iv(c,u);else if(p.type==="ivec3")r.gl.uniform3iv(c,u);else if(p.type==="ivec4")r.gl.uniform4iv(c,u);else throw Error(`uniform type ${p.type} is not supported yet.`)}),r.executeProgram()}function tw(r,t,e){let o="";t.concat(e).forEach(a=>{let i=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let p=a.texData.texShape,{useSqueezeShape:l,uniformShape:c,keptDims:u}=km(r.packedInputs,a.shape,p),m="",f="",d="";if(c.length===1&&r.packedInputs){let k=[Math.ceil(p[0]/2),Math.ceil(p[1]/2)];m=`${k[0]>1}_${k[1]>1}`}else if(c.length===2&&!r.packedInputs)f=`${c[0]>1}_${c[1]>1}`;else if(c.length>2&&!r.packedInputs){let k=y.computeStrides(c);d=`${k[0]===p[1]}_${k[k.length-1]===p[1]}`}let h=a.shape.length,g=c.length===2&&y.arraysEqual(a.shape,p),x=y.sizeFromShape(a.shape)===1,b=N.getBroadcastDims(a.shape,e.shape),w=!r.packedInputs&&h===e.shape.length&&y.arraysEqual(p,e.texData.texShape),S=r.packedInputs||c.length>2?"":`${p[0]>1}_${p[1]>1}`;o+=`${h}_${w}_${l?u:""}_${c.length}_${x}_${b}_${g}_${m}_${f}_${d}_${S}_${i}`}else{let p=a.isUniform?"uniform":a.texData.texShape;o+=`${a.shape}_${p}_${i}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${F().getNumber("WEBGL_VERSION")}`,s}function _t(r){return F().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var Em=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Qn.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=zt();this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Mi(["r","c","d"],t):Br(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}};var $m=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Qn.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=zt();this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Mi(["r","c","d"],t):Br(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}};var Rm=class{constructor(t){this.variableNames=["A"],this.outTexUsage=we.DOWNLOAD;let e=zt();this.outputShape=t,this.userCode=`
      ${vm}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var Am=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=we.DOWNLOAD;let e=zt();this.outputShape=t,this.userCode=`
      ${vm}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var Dm=class{constructor(t,e=!1){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=zt();this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length);let n="result";e&&(n="floor(result * 255. + 0.5)"),this.userCode=`
      ${this.enableShapeUniforms?$p():Ep(t)}

      void main() {
        ivec3 coords = getOutputCoords();

        int flatIndex = getFlatIndex(coords);
        int offset = imod(flatIndex, 4);

        flatIndex = idiv(flatIndex, 4, 1.);

        int r = flatIndex / texShape[1];
        int c = imod(flatIndex, texShape[1]);
        vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
        vec4 values = ${o.texture2D}(A, uv);

        float result;

        if(offset == 0) {
          result = values[0];
        } else if(offset == 1) {
          result = values[1];
        } else if(offset == 2) {
          result = values[2];
        } else {
          result = values[3];
        }

        ${o.output} = vec4(${n}, 0., 0., 0.);
      }
    `}};var Fm=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=zt();this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let i=0;i<=1;i++){let p=a*2+i;n+=`
          localCoords = coords;
          if(localCoords[2] + ${i} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${i};
          if (localCoords[1] + ${a} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${a};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${p}] = values[0];
            } else if (offset == 1) {
              result[${p}] = values[1];
            } else if (offset == 2) {
              result[${p}] = values[2];
            } else {
              result[${p}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?$p():Ep(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}};function ew(r){let t=zt(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return kT(r,e)}function rw(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return AT(r,t)}function ow(r){let t=new Uint16Array([0,1,2,2,1,3]);return DT(r,t)}function Gc(r,t,e,o,n,s){_T(t,e);let a=FT(r),i=r.TEXTURE_2D;return at(r,()=>r.bindTexture(i,a)),at(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),at(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),at(r,()=>r.texParameteri(i,r.TEXTURE_MIN_FILTER,r.NEAREST)),at(r,()=>r.texParameteri(i,r.TEXTURE_MAG_FILTER,r.NEAREST)),F().getNumber("WEBGL_VERSION")===1?at(r,()=>r.texImage2D(i,0,o,t,e,0,n,s,null)):at(r,()=>r.texStorage2D(i,1,o,t,e)),at(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[e,t]}}function wx(r){return r.internalFormatFloat}function nw(r,t,e,o){let[n,s]=Pi(t,e);return Gc(r,n,s,wx(o),o.textureFormatFloat,r.FLOAT)}function Sx(r){return r.internalFormatHalfFloat}function sw(r,t,e,o){let[n,s]=Pi(t,e);return Gc(r,n,s,Sx(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function Ix(r){return r.downloadTextureFormat}function aw(r,t,e,o){let[n,s]=Pi(t,e);return Gc(r,n,s,Ix(o),r.RGBA,r.UNSIGNED_BYTE)}function Nx(r){return r.internalFormatPackedFloat}function iw(r,t,e,o){let[n,s]=ao(t,e);return Gc(r,n,s,Nx(o),r.RGBA,r.FLOAT)}function vx(r){return r.internalFormatPackedHalfFloat}function pw(r,t,e,o){let[n,s]=ao(t,e);return Gc(r,n,s,vx(o),r.RGBA,o.textureTypeHalfFloat)}function lw(r,t,e){return at(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),yx(r,t,"clipSpacePos",e,3,20,0)&&yx(r,t,"uv",e,2,20,12)}function cw(r,t,e,o,n,s){at(r,()=>r.bindTexture(r.TEXTURE_2D,t));let a,i,p;n instanceof Uint8Array?(a=new Uint8Array(e*o*4),i=r.UNSIGNED_BYTE,p=r.RGBA):(a=new Float32Array(e*o*4),i=r.FLOAT,p=s.internalFormatPackedFloat),a.set(n),F().getNumber("WEBGL_VERSION")===2?at(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,o,r.RGBA,i,a)):at(r,()=>r.texImage2D(r.TEXTURE_2D,0,p,e,o,0,r.RGBA,i,a)),at(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function uw(r,t,e){at(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?F().getNumber("WEBGL_VERSION")===2?at(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):at(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):F().getNumber("WEBGL_VERSION")===2?at(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):at(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),at(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function mw(r,t,e,o){let n=r.createBuffer();at(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let i=4*4*t*e;return at(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,i,r.STREAM_READ)),at(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),at(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function fw(r,t,e){let o=r,n=new Float32Array(e);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function dw(r,t,e,o){let[n,s]=Pi(t,e),a=4,i=new Uint8Array(IT(t*e,a));return at(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,i)),new Float32Array(i.buffer)}function hw(r,t,e,o,n,s,a,i){let p=r,l=new Float32Array(NT(s,a));return p.bindBuffer(p.PIXEL_PACK_BUFFER,t),p.getBufferSubData(p.PIXEL_PACK_BUFFER,0,l),p.bindBuffer(p.PIXEL_PACK_BUFFER,null),l}function gw(r,t,e){let o=new Float32Array(t*e*4);return at(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,o)),o}var Op=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.vertexAttrsAreBound=!1,this.itemsToPoll=[];let e=F().getNumber("WEBGL_VERSION");t!=null?(this.gl=t,ST(e,t)):this.gl=Xe(e);let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),F().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=Bc(this.gl,s),or(this.gl,a))this.textureHalfFloatExtension=Bc(this.gl,a);else if(F().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),or(this.gl,n))this.colorBufferHalfFloatExtension=Bc(this.gl,n);else if(F().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",or(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(or(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=rw(this.gl),this.indexBuffer=ow(this.gl),this.framebuffer=OT(this.gl),this.textureConfig=Mc(this.gl,this.textureHalfFloatExtension)}get debug(){return F().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;at(t,()=>t.finish()),at(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),at(t,()=>t.deleteFramebuffer(this.framebuffer)),at(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),at(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),at(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),nw(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),sw(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),aw(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),uw(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,o,n){this.throwIfDisposed(),cw(this.gl,t,e,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),pw(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),iw(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(bx(this.gl,this.framebuffer),this.outputTexture=null),at(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,o){return this.downloadMatrixDriver(t,()=>dw(this.gl,e,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,o,n,s,a){return hw(this.gl,t,e,o,n,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return fw(this.gl,t,e)}createBufferFromTexture(t,e,o){this.bindTextureToFrameBuffer(t);let n=mw(this.gl,e,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,o;if(F().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let a=n.clientWaitSync(s,0,0);return a===n.ALREADY_SIGNALED||a===n.CONDITION_SATISFIED},e=s}else F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(e,F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:e,isFencePassed:o}}downloadMatrixFromPackedTexture(t,e,o){return this.downloadMatrixDriver(t,()=>gw(this.gl,e,o))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=ew(e));let o=$T(e);return at(e,()=>e.attachShader(o,this.vertexShader)),at(e,()=>e.attachShader(o,t)),RT(e,o),this.debug&&wm(e,o),this.vertexAttrsAreBound||(this.setProgram(o),this.vertexAttrsAreBound=lw(e,this.program,this.vertexBuffer)),o}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&at(this.gl,()=>this.gl.deleteProgram(t))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&wm(this.gl,this.program),at(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,o=!0){return this.throwIfDisposed(),o?PT(this.gl,t,e):LT(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),at(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,o){this.throwIfDisposed(),this.throwIfNoProgram(),MT(this.gl,t,e,o)}setOutputMatrixTexture(t,e,o){this.setOutputMatrixTextureDriver(t,o,e)}setOutputPackedMatrixTexture(t,e,o){this.throwIfDisposed();let[n,s]=ao(e,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&wm(this.gl,this.program),Vc(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;this.debug&&this.debugValidate(),at(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),at(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=Bc(this.gl,F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,o=this.getQueryTimerExtensionWebGL2();e.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await y.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=x3(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:o}=this.itemsToPoll[e];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in F().platform&&(o=F().platform.setTimeoutCustom.bind(F().platform)),y.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),Sm(this.gl,t,this.framebuffer),this.debug&&Vc(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(Sm(this.gl,this.outputTexture,this.framebuffer),this.debug&&Vc(this.gl)):bx(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let o=e();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,e,o){this.throwIfDisposed();let n=this.gl;Sm(n,t,this.framebuffer),this.debug&&Vc(n),this.outputTexture=t,at(n,()=>n.viewport(0,0,e,o)),at(n,()=>n.scissor(0,0,e,o))}setOutputMatrixWriteRegionDriver(t,e,o,n){this.throwIfDisposed(),at(this.gl,()=>this.gl.scissor(t,e,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function x3(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var ty={};kt(ty,{addImpl:()=>$x,bincountImpl:()=>Mp,bincountReduceImpl:()=>_m,castImpl:()=>Ex,ceilImpl:()=>Rx,concatImpl:()=>Om,equalImpl:()=>Ax,expImpl:()=>Fx,expm1Impl:()=>Ox,floorImpl:()=>Px,gatherNdImpl:()=>Pm,gatherV2Impl:()=>Lm,greaterEqualImpl:()=>Mx,greaterImpl:()=>Lx,lessEqualImpl:()=>Vx,lessImpl:()=>Bx,linSpaceImpl:()=>Mm,logImpl:()=>Gx,maxImpl:()=>Bm,maximumImpl:()=>zx,minimumImpl:()=>Wx,multiplyImpl:()=>zc,negImpl:()=>Ux,notEqualImpl:()=>Hx,prodImpl:()=>qx,raggedGatherImpl:()=>Vm,raggedTensorToTensorImpl:()=>Gm,rangeImpl:()=>zm,rsqrtImpl:()=>Xx,scatterImpl:()=>_o,sigmoidImpl:()=>Uw,simpleAbsImpl:()=>kx,sliceImpl:()=>Yx,sparseFillEmptyRowsImpl:()=>Wm,sparseReshapeImpl:()=>Um,sparseSegmentReductionImpl:()=>Vp,sqrtImpl:()=>Kw,squaredDifferenceImpl:()=>Zx,stridedSliceImpl:()=>Hm,stringNGramsImpl:()=>qm,stringSplitImpl:()=>Km,stringToHashBucketFastImpl:()=>Xm,subImpl:()=>Jx,tileImpl:()=>jm,topKImpl:()=>Ym,transposeImpl:()=>Bp,uniqueImpl:()=>Zm});function W(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}function kx(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}var y3=r=>{let{x:t}=r.inputs,e=r.backend;W(t,"abs");let o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return o=kx(n),e.makeOutput(o,t.shape,t.dtype)},xw={kernelName:"Abs",backendName:"cpu",kernelFunc:y3};function wt(r){return(t,e,o,n,s)=>{let a=N.assertAndGetBroadcastShape(t,e),i=a.length,p=y.computeStrides(a),l=y.sizeFromShape(a),c=y.getTypedArrayFromDType(s,l),u=t.length,m=e.length,f=y.computeStrides(t),d=y.computeStrides(e),h=N.getBroadcastDims(t,a),g=N.getBroadcastDims(e,a);if(h.length+g.length===0)for(let x=0;x<c.length;++x)c[x]=r(o[x%o.length],n[x%n.length]);else for(let x=0;x<c.length;++x){let b=y.indexToLoc(x,i,p),w=b.slice(-u);h.forEach(A=>w[A]=0);let S=y.locToIndex(w,u,f),k=b.slice(-m);g.forEach(A=>k[A]=0);let $=y.locToIndex(k,m,d);c[x]=r(o[S],n[$])}return[c,a]}}function le(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=e.makeTensorInfo(o.shape,"complex64"),p=e.data.get(i.dataId);return p.complexTensorInfos={real:e.makeTensorInfo(o.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",a)},i}var yw={kernelName:xs,backendName:"cpu",kernelFunc:le};function Pp(r,t,e="float32"){if(e==="complex64"){let n=Pp(r,t,"float32"),s=Pp(r,t,"float32");return le({inputs:{real:n,imag:s},backend:r})}let o=y.makeZerosTypedArray(y.sizeFromShape(t),e);return r.makeTensorInfo(t,e,o)}function Se(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var bw={kernelName:xo,backendName:"cpu",kernelFunc:Se};function gr(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var Cw={kernelName:xa,backendName:"cpu",kernelFunc:gr};function Ex(r,t,e,o){if(o==="int32"){let n=Int32Array.from(r);return[t,"int32",n]}if(o==="bool"){let n=y.toTypedArray([0],e),[s,a]=wt((i,p)=>i!==p?1:0)(t,[],r,n,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${o}`)}function xr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return Se({inputs:{x:n},backend:e});let c=Pp(e,n.shape,n.dtype),u=xr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),m=le({inputs:{real:u,imag:c},backend:e});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),m}if(n.dtype==="complex64"){let c=gr({inputs:{input:n},backend:e}),u=xr({inputs:{x:c},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(c),u}if(!y.hasEncodingLoss(n.dtype,s)){let c=Se({inputs:{x:n},backend:e});return{dataId:c.dataId,shape:c.shape,dtype:s}}let a=e.data.get(n.dataId).values,[i,p,l]=Ex(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,p,l)}var Tw={kernelName:go,backendName:"cpu",kernelFunc:xr};function $t(r,t,e,o){return e==null?({inputs:n,backend:s})=>{let{a,b:i}=n,p=s;W([a,i],r);let l=p.data.get(a.dataId).values,c=p.data.get(i.dataId).values,u=a.dtype==="string"?N.fromUint8ToStringArray(l):l,m=a.dtype==="string"?N.fromUint8ToStringArray(c):c,f=o||a.dtype,[d,h]=t(a.shape,i.shape,u,m,f);return p.makeTensorInfo(h,f,d)}:({inputs:n,backend:s})=>{let{a,b:i}=n,p=s;if(a.dtype==="complex64"||i.dtype==="complex64"){let l=xr({inputs:{x:a},backend:p,attrs:{dtype:"complex64"}}),c=p.data.get(l.dataId),u=c.complexTensorInfos.real,m=c.complexTensorInfos.imag,f=p.data.get(u.dataId).values,d=p.data.get(m.dataId).values,h=xr({inputs:{x:i},backend:p,attrs:{dtype:"complex64"}}),g=p.data.get(h.dataId),x=g.complexTensorInfos.real,b=g.complexTensorInfos.imag,w=p.data.get(x.dataId).values,S=p.data.get(b.dataId).values,[k,$,A]=e(a.shape,i.shape,f,d,w,S),D=p.makeTensorInfo(A,"float32",k),_=p.makeTensorInfo(A,"float32",$),O=le({inputs:{real:D,imag:_},backend:p});return p.disposeIntermediateTensorInfo(l),p.disposeIntermediateTensorInfo(h),p.disposeIntermediateTensorInfo(D),p.disposeIntermediateTensorInfo(_),O}else{let l=p.data.get(a.dataId).values,c=p.data.get(i.dataId).values,u=o||a.dtype,[m,f]=t(a.shape,i.shape,l,c,u);return p.makeTensorInfo(f,u,m)}}}function Lp(r){return(t,e,o,n,s,a)=>{let i=N.assertAndGetBroadcastShape(t,e),p=y.sizeFromShape(i),l=i.length,c=y.computeStrides(i),u=y.getTypedArrayFromDType("float32",p),m=y.getTypedArrayFromDType("float32",p),f=N.getBroadcastDims(t,i),d=N.getBroadcastDims(e,i),h=N.mergeRealAndImagArrays(o,n),g=N.mergeRealAndImagArrays(s,a),x=t.length,b=y.computeStrides(t),w=e.length,S=y.computeStrides(e);if(f.length+d.length===0)for(let k=0;k<u.length;k++){let $=k%h.length,A=k%g.length,D=r(h[$*2],h[$*2+1],g[A*2],g[A*2+1]);u[k]=D.real,m[k]=D.imag}else for(let k=0;k<u.length;k++){let $=y.indexToLoc(k,l,c),A=$.slice(-x);f.forEach(M=>A[M]=0);let D=y.locToIndex(A,x,b),_=$.slice(-w);d.forEach(M=>_[M]=0);let O=y.locToIndex(_,w,S),L=r(h[D*2],h[D*2+1],g[O*2],g[O*2+1]);u[k]=L.real,m[k]=L.imag}return[u,m,i]}}var $x=wt(((r,t)=>r+t)),b3=Lp(((r,t,e,o)=>({real:r+e,imag:t+o}))),po=$t("Add",$x,b3),ww={kernelName:"Add",backendName:"cpu",kernelFunc:po};function Mp(r,t,e,o,n){let s=y.sizeFromShape(o),a=y.makeZerosTypedArray(n,e);for(let i=0;i<r.length;i++){let p=r[i];if(p<0)throw new Error("Input x must be non-negative!");p>=n||(s>0?a[p]+=t[i]:a[p]+=1)}return a}function _m(r,t,e,o=!1){let n=r.shape[0],s=r.shape[1],a=rt([n,e],t.dtype);for(let i=0;i<n;i++)for(let p=0;p<s;p++){let l=r.get(i,p);if(l<0)throw new Error("Input x must be non-negative!");l>=e||(o?a.set(1,i,l):t.size>0?a.set(a.get(i,l)+t.get(i,p),i,l):a.set(a.get(i,l)+1,i,l))}return a}function _e(r){return(t,e,o)=>{let n=y.getTypedArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=r(t[s],o);return n}}function ut(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(W(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,p=i.data.get(a.dataId).values,l=y.sizeFromShape(a.shape),c=e||a.dtype,u=y.getArrayFromDType(c,l);for(let m=0;m<l;++m)u[m]=t(p[m],n);return i.makeTensorInfo(a.shape,c,u)}}function yr(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(W(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,p=i.data.get(a.dataId).values,l=e||a.dtype,c=t(p,l,n);return i.makeTensorInfo(a.shape,l,c)}}var Rx=_e(r=>Math.ceil(r)),C3=yr(Qo,Rx),Sw={kernelName:Qo,backendName:"cpu",kernelFunc:C3};function Om(r,t,e,o){let n=y.getArrayFromDType(e,y.sizeFromShape(t));if(o&&e!=="string"){let s=0;r.forEach(a=>{let i=y.sizeFromShape(a.shape);n.set(a.vals,s),s+=i})}else{let s=0;r.forEach(a=>{let i=e==="string"?N.fromUint8ToStringArray(a.vals):a.vals,p=0;for(let l=0;l<a.shape[0];++l){let c=l*t[1]+s;for(let u=0;u<a.shape[1];++u)n[c+u]=i[p++]}s+=a.shape[1]})}return n}var Ax=wt((r,t)=>r===t?1:0),Dx=$t(rn,Ax,null,"bool"),Iw={kernelName:rn,backendName:"cpu",kernelFunc:Dx};var Fx=_e(r=>Math.exp(r)),_x=yr("Exp",Fx,"float32"),Nw={kernelName:"Exp",backendName:"cpu",kernelFunc:_x};var Ox=_e(r=>Math.expm1(r)),T3=yr(on,Ox),vw={kernelName:on,backendName:"cpu",kernelFunc:T3};var Px=_e(r=>Math.floor(r)),w3=yr(nn,Px),kw={kernelName:nn,backendName:"cpu",kernelFunc:w3};function Pm(r,t,e,o,n,s,a,i,p){let l=rt([o,s],e);for(let c=0;c<o;c++){let u=[],m=0;for(let f=0;f<n;f++){let d=r[c*n+f];m+=d*a[f],u.push(d)}if(m<0||m>=p/s)throw new Error(`Invalid indices: ${u} does not index into ${i}`);for(let f=0;f<s;f++)l.values[c*s+f]=t.get(...t.indexToLoc(m*s+f))}return l}function Lm(r,t,e){let o=rt(e,r.dtype);for(let n=0;n<o.size;++n){let a=o.indexToLoc(n).slice(),i=a[0],p=a[2],l=t.locToIndex([i,p]);a[2]=t.values[l];let c=r.locToIndex(a);0<=c&&c<r.values.length&&(o.values[n]=r.values[c])}return o}var Lx=wt((r,t)=>r>t?1:0),S3=$t(an,Lx,null,"bool"),Ew={kernelName:an,backendName:"cpu",kernelFunc:S3};var Mx=wt((r,t)=>r>=t?1:0),I3=$t(pn,Mx,null,"bool"),$w={kernelName:pn,backendName:"cpu",kernelFunc:I3};var Bx=wt((r,t)=>r<t?1:0),N3=$t(mn,Bx,null,"bool"),Rw={kernelName:mn,backendName:"cpu",kernelFunc:N3};var Vx=wt((r,t)=>r<=t?1:0),v3=$t(fn,Vx,null,"bool"),Aw={kernelName:fn,backendName:"cpu",kernelFunc:v3};function Mm(r,t,e){let o=(t-r)/(e-1),n=y.makeZerosTypedArray(e,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var Gx=_e(r=>Math.log(r)),k3=yr("Log",Gx),Dw={kernelName:"Log",backendName:"cpu",kernelFunc:k3};function Bm(r,t,e,o){let n=y.getTypedArrayFromDType(o,y.sizeFromShape(e));for(let s=0;s<n.length;++s){let a=s*t,i=r[a];for(let p=0;p<t;++p){let l=r[a+p];(Number.isNaN(l)||l>i)&&(i=l)}n[s]=i}return n}var zx=wt(((r,t)=>Math.max(r,t))),E3=$t(yn,zx),Fw={kernelName:yn,backendName:"cpu",kernelFunc:E3};var Wx=wt(((r,t)=>Math.min(r,t))),$3=$t(bn,Wx),_w={kernelName:bn,backendName:"cpu",kernelFunc:$3};var zc=wt(((r,t)=>r*t)),R3=Lp(((r,t,e,o)=>({real:r*e-t*o,imag:r*o+t*e}))),Vi=$t(Cn,zc,R3),Ow={kernelName:Cn,backendName:"cpu",kernelFunc:Vi};function Ux(r,t,e){let o=y.createScalarValue(-1,e);return zc([],t,o,r,e)}function A3(r){let{inputs:t,backend:e}=r,{x:o}=t;W(o,"neg");let n=e.data.get(o.dataId).values,[s,a]=Ux(n,o.shape,o.dtype);return e.makeTensorInfo(a,o.dtype,s)}var Pw={kernelName:"Neg",backendName:"cpu",kernelFunc:A3};var Hx=wt(((r,t)=>r!==t?1:0)),D3=$t(Tn,Hx,null,"bool"),Lw={kernelName:Tn,backendName:"cpu",kernelFunc:D3};function Bp(r,t,e,o,n){let s=t.length,a=y.sizeFromShape(t),i=y.computeStrides(t),p=y.computeStrides(n),l=y.getTypedArrayFromDType(e,y.sizeFromShape(n));for(let c=0;c<a;++c){let u=y.indexToLoc(c,s,i),m=new Array(u.length);for(let d=0;d<m.length;d++)m[d]=u[o[d]];let f=y.locToIndex(m,s,p);l[f]=r[c]}return l}function Wt(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{perm:s}=e;W(n,"transpose");let a=n.shape.length,i=new Array(a);for(let u=0;u<i.length;u++)i[u]=n.shape[s[u]];let p=o.data.get(n.dataId).values,l=Bp(p,n.shape,n.dtype,s,i);return{dataId:o.write(l,i,n.dtype),shape:i,dtype:n.dtype}}var Mw={kernelName:bo,backendName:"cpu",kernelFunc:Wt};function qx(r,t,e,o){let[n,s]=N.computeOutAndReduceShapes(r,o),a=Zt(t,"int32"),i=y.makeZerosTypedArray(y.sizeFromShape(n),a),p=y.sizeFromShape(s);for(let l=0;l<i.length;++l){let c=l*p,u=1;for(let m=0;m<p;++m)u*=e[c+m];i[l]=u}return{outVals:i,outShape:n,outDtype:a}}function F3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;W(n,"prod");let i=n.shape.length,p=y.parseAxisParam(s,n.shape),l=N.getAxesPermutation(p,i),c=p,u=n,m=[];l!=null&&(u=Wt({inputs:{x:n},backend:e,attrs:{perm:l}}),m.push(u),c=N.getInnerMostAxes(c.length,i));let f=e.data.get(u.dataId).values,{outVals:d,outShape:h,outDtype:g}=qx(u.shape,u.dtype,f,c),x=h;return a&&(x=N.expandShapeToKeepDim(h,p)),m.forEach(b=>e.disposeIntermediateTensorInfo(b)),e.makeTensorInfo(x,g,d)}var Bw={kernelName:fa,backendName:"cpu",kernelFunc:F3};function _3(r,t,e){r.forEach((o,n)=>{if(o<0||o>=e){let s=y.indexToLoc(n,t.length,y.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${e})`)}})}function O3(r,t){for(let e=0;e<r.length;++e){let o=r[e],n=e===r.length-1?t:r[e+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function P3(r,t,e,o){let n=[],s=0,a=t.length-1+e.length,i=new Array(a).fill(null).map(()=>[0]);O3(e,o);let p=1;for(let l=0;l<t.length-1;++l){p*=t[l];let c=t[l+1];for(let u=1;u<p+1;++u)i[l].push(u*c)}for(let l=0;l<r.length;++l){let c=r[l],u=r[l]+1;for(let m=0;m<e.length;++m){let f=e[m],d=m+t.length-1;if(d>=0){let h=i[d],g=h[h.length-1]-f[c];for(let x=c;x<u;++x)i[d].push(f[x+1]+g)}c=f[c],u=f[u]}u!==c&&(n.push([c,u]),s+=u-c)}return{outSplits:i,valueSlices:n,numValues:s}}function L3(r){let t=[];for(let e=0;e<r.length;++e){let o=r[e].length,n=y.getArrayFromDType("int32",o);t.push(n),r[e].forEach((s,a)=>n[a]=s)}return t}function Vw(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let o=t;o<r.length;o++)e[t-1]*=r[o];return e}function M3(r,t,e,o,n,s){let a=Vw(t,2)[1],i=Vw(s,2)[1],p=0;for(let l of e)for(let c=l[0];c<l[1];++c){for(let u=0;u<o;++u)n[p*i+u]=r[c*a+u];++p}}function B3(r,t,e,o,n){let s=t.slice();s[0]=n;let a=y.getArrayFromDType(e,y.sizeFromShape(s)),i=r.length,p=i===0?0:i/t[0];return M3(r,t,o,p,a,s),[a,s]}function Vm(r,t,e,o,n,s,a,i){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let p=t[0][0]-1;if(_3(s,a,p),o.length===0)throw new Error("params.rank must be nonzero");let l=o[0],{outSplits:c,valueSlices:u,numValues:m}=P3(s,a,r,l),f=L3(c),d=B3(e,o,n,u,m);return[f,d[0],d[1]]}var br=N.RowPartitionType,Kx=class r{constructor(t,e,o,n,s,a,i,p,l,c){this.shape=t,this.shapeShape=e,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=i,this.rowPartitionValues=p,this.rowPartitionValuesShapes=l,this.rowPartitionTypes=N.getRowPartitionTypesHelper(c),this.raggedRank=N.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===br.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===br.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case br.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case br.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${br[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let o=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let o=0,n=t[0],s=0;for(let a=1;a<e;++a){let i=t[a];i!==n&&(n=i,s=Math.max(a-o,s),o=a)}return Math.max(e-o,s)}tensorShapeFromTensor(t,e,o=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return zw(t,o)}calculateOutputSize(t){let e=this.valuesShape,o=this.defaultValueShape;N.validateDefaultValueShape(o,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=N.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);a[0]<0&&(a[0]=t);for(let i=1;i<=this.raggedRank;++i)a[i]<0&&(a[i]=this.getMaxWidth(i));return a}calculateFirstParentOutputIndex(t,e,o){let n=Math.min(t,o),s=[],a=0;for(let i=0;i<n;++i,a+=e)s.push(a);for(let i=n;i<t;++i)s.push(-1);return y.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,o,n){let s=t.length,a=[];for(let i=0;i<s-1;++i){let p=t[i+1]-t[i],l=Math.min(n,p),c=e[i];c===-1&&(l=0);for(let u=0;u<l;++u)a.push(c),c+=o;for(let u=0;u<p-l;++u)a.push(-1)}if(s>0&&a.length!==t[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(t,e,o,n){let s=t.length,a=[];if(s===0)return[];let i=0,p=t[0];if(p>=e.length)throw new Error(`Got currentValueRowId=${p}, which is not less than ${e.length}`);let l=e[p];a.push(l);for(let c=1;c<s;++c){let u=t[c];if(u===p)l>=0&&(++i,i<n?l+=o:l=-1);else{if(i=0,p=u,u>=e.length)throw new Error(`Got nextValueRowId=${u} which is not less than ${e.length}`);l=e[u]}a.push(l)}if(a.length!==t.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(t,e,o,n){let s=this.getRowPartitionTensor(t),a=this.getRowPartitionTypeByDimension(t);switch(a){case br.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,o,n);case br.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,o,n);default:throw new Error(`Unsupported partition type: ${br[a]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case br.FIRST_DIM_SIZE:return t[0];case br.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case br.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${br[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),o=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let p=n.length-2;p>=0;--p)n[p]=n[p+1]*o[p+1];let s=zw(o,!1),a=y.getArrayFromDType(this.valuesDType,y.sizeFromShape(s));if(n[0]*o[0]>0){let p=this.calculateFirstParentOutputIndex(e,n[0],o[0]);for(let l=1;l<=this.raggedRank;++l)p=this.calculateOutputIndex(l-1,p,n[l],o[l]);this.setOutput(this.raggedRank,p,a,s)}return[s,a]}setOutput(t,e,o,n){if(o.length===0)return;let s=this.values,a=o,i=n.slice();i=i.slice(t+1);let p=y.sizeFromShape(i),l=e.length,c=this.defaultValue;if(c.length!==p&&c.length!==1){let d=this.defaultValueShape;ht(()=>{let h=P(c,d);c=Dr(h,i).dataSync()})}let u=0,m=0,f=0;for(let d=0;d<=l;++d){let h=d<l?e[d]:-1;if(h===f){++f;continue}if(m<f){let g=s.subarray(u*p),x=a.subarray(m*p),b=(f-m)*p;Gw(x,g,b)}if(d>=l){let g=o.length;h=Math.floor(g/p)}if(h>f)if(this.defaultValue.length===1)a.subarray(f*p,h*p).fill(this.defaultValue[0]),f=h;else for(;h>f;){let g=a.slice(f*p);Gw(g,c,p),++f}h<0?(u=d+1,m=f):(u=d,m=f,f=m+1)}}};function Gw(r,t,e){for(let o=0;o<e;o++)r[o]=t[o]}function zw(r,t){let e=[];for(let o of r){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}e.push(o)}return e}function Gm(r,t,e,o,n,s,a,i,p,l){return new Kx(r,t,e,o,n,s,a,i,p,l).compute()}function zm(r,t,e,o){let n=r===t,s=r<t&&e<0,a=t<r&&e>1;if(n||s||a)return y.makeZerosTypedArray(0,o);let i=Math.abs(Math.ceil((t-r)/e)),p=y.makeZerosTypedArray(i,o);t<r&&e===1&&(e=-1),p[0]=r;for(let l=1;l<p.length;l++)p[l]=p[l-1]+e;return p}var Xx=_e(r=>1/Math.sqrt(r)),V3=yr(vn,Xx),Ww={kernelName:vn,backendName:"cpu",kernelFunc:V3};function _o(r,t,e,o,n,s,a,i,p,l){let c=[o/n,n],u=r.values,m=t.values;if(o===0)return rt(e,t.dtype);let f=rt(c,t.dtype);typeof p=="string"||typeof p=="number"?f.values.fill(p):typeof p=="boolean"&&f.values.fill(+p);for(let d=0;d<s;d++){let h=[],g=0;for(let x=0;x<a;x++){let b=u[d*a+x];h.push(b),g+=b*i[x]}if(g<0||g>=o/n)throw new Error(`Invalid indices: ${h} does not index into ${e}`);for(let x=0;x<n;x++)l?f.values[g*n+x]+=m[d*n+x]:f.values[g*n+x]=t.rank===0?m[0]:m[d*n+x]}return f}var Uw=_e(r=>1/(1+Math.exp(-r))),jx=ut(Rn,r=>1/(1+Math.exp(-r))),Hw={kernelName:Rn,backendName:"cpu",kernelFunc:jx};function Yx(r,t,e,o,n){let s=ie.isSliceContinous(o,t,e),a=y.sizeFromShape(e),i=y.computeStrides(o);if(s){let u=ie.computeFlatOffset(t,i);return n==="string"?r.slice(u,u+a):r.subarray(u,u+a)}let p=n==="string"?N.fromUint8ToStringArray(r):r,l=rt(o,n,p),c=rt(e,n);for(let u=0;u<c.size;++u){let m=c.indexToLoc(u),f=m.map((d,h)=>d+t[h]);c.set(l.get(...f),...m)}return n==="string"?N.fromStringArrayToUint8(c.values):c.values}function Cr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o;W(n,"slice");let[i,p]=ie.parseSliceParams(n,s,a);ie.assertParamsValid(n,i,p);let l=e.data.get(n.dataId).values,c=Yx(l,i,p,n.shape,n.dtype);return e.makeTensorInfo(p,n.dtype,c)}var qw={kernelName:Na,backendName:"cpu",kernelFunc:Cr};function Wm(r,t,e,o,n,s,a){let i=t[0],p=s[0],l=new Array(p),c=new Array(i),u=t[1];if(p===0){if(i!==0)throw new Error(N.getSparseFillEmptyRowsIndicesDenseShapeMismatch(i));let g=y.getArrayFromDType(e,0),x=y.getArrayFromDType(n,0);return[g,[0,u],x,l,c]}let m=!0,f=0,d=new Array(p).fill(0);for(let g=0;g<i;++g){let x=r[g*u];if(x<0)throw new Error(N.getSparseFillEmptyRowsNegativeIndexErrorMessage(g,x));if(x>=p)throw new Error(N.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(g,x,p));++d[x],m=m&&x>=f,f=x}let h=!0;for(let g=0;g<p;++g){let x=d[g]===0;l[g]=x,h=h&&!x,d[g]=Math.max(d[g],1),g>0&&(d[g]+=d[g-1])}if(h&&m){let g=r,x=o;for(let b=0;b<i;++b)c[b]=b;return[g,[i,u],x,l,c]}else{let g=d[p-1],x=y.getArrayFromDType(e,g*u),b=y.getArrayFromDType(n,g),w=new Array(p).fill(0);for(let S=0;S<i;++S){let k=r[S*u],$=w[k],A=(k===0?0:d[k-1])+$;w[k]++;for(let D=0;D<u;++D)x[A*u+D]=r[S*u+D];b[A]=o[S],c[S]=A}for(let S=0;S<p;++S)if(w[S]===0){let $=S===0?0:d[S-1];x[$*u+0]=S;for(let A=1;A<u;++A)x[$*u+A]=0;b[$]=a}return[x,[g,u],b,l,c]}}function Um(r,t,e,o,n){let s=y.sizeFromShape(o),a=t[0],i=n.length,p=[],l=1,c=-1;for(let g=0;g<i;++g){let x=n[g];if(x===-1){if(c!==-1)throw new Error(N.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(c,g));c=g,p.push(1)}else{if(x<0)throw new Error(N.getSparseReshapeNegativeOutputDimErrorMessage(g,x));l*=x,p.push(x)}}if(c!==-1){if(l<=0)throw new Error(N.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let g=Math.trunc(s/l);if(l*g!==s)throw new Error(N.getSparseReshapeInputOutputMultipleErrorMessage(o,p));p[c]=g}if(y.sizeFromShape(p)!==s)throw new Error(N.getSparseReshapeInputOutputMismatchErrorMessage(o,p));let m=o.length,f=[];if(m>0){f[m-1]=1;for(let g=m-2;g>=0;--g)f[g]=f[g+1]*o[g+1]}let d=[];if(i>0){d[i-1]=1;for(let g=i-2;g>=0;--g)d[g]=d[g+1]*p[g+1]}let h=y.getArrayFromDType(e,a*i);for(let g=0;g<a;++g){let x=0;for(let b=0;b<m;++b)x+=r[g*m+b]*f[b];for(let b=0;b<i;++b)h[g*i+b]=Math.trunc(x/d[b]),x%=d[b]}return[h,[a,i],p]}function Vp(r,t,e,o,n,s=!1,a=0){let i=o.length,p=[t[0],r.length/t[0]],l=p[1],u=i>0?n[i-1]+1:0;if(u<0)throw new Error(N.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=u;let f=m.reduce((w,S)=>w*S,1),d=y.getArrayFromDType(e,f);if(i===0)return u>0&&d.fill(a),[d,m];if(u<=0)throw new Error(N.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let h=0,g=1,x=0,b=n[h];for(;;){let w=0;if(g<i){if(w=n[g],b===w){++g;continue}if(b>=w)throw new Error(N.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(b<0||b>=u)throw new Error(N.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(b,u));b>x&&d.fill(a,x*l,b*l);for(let S=h;S<g;++S){let k=o[S];if(k<0||k>=p[0])throw new Error(N.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(S,o[S],p[0]));for(let $=0;$<l;$++)d[b*l+$]+=r[k*l+$]}if(s)for(let S=0;S<l;S++)d[b*l+S]/=g-h;if(h=g,++g,x=b+1,b=w,g>i)break}return x<u&&d.fill(a,x*l,u*l),[d,m]}var Kw=_e(r=>Math.sqrt(r)),G3=ut(Dn,r=>Math.sqrt(r)),Xw={kernelName:Dn,backendName:"cpu",kernelFunc:G3};var Zx=wt(((r,t)=>{let e=r-t;return e*e})),z3=$t(Fn,Zx),jw={kernelName:Fn,backendName:"cpu",kernelFunc:z3};function Hm(r,t,e,o){let n=rt(r,t.dtype);for(let s=0;s<n.size;s++){let a=n.indexToLoc(s),i=new Array(a.length);for(let p=0;p<i.length;p++)i[p]=a[p]*e[p]+o[p];n.set(t.get(...i),...a)}return n}var Qx=class{constructor(t,e,o,n,s,a){this.separator=y.encodeString(t),this.nGramWidths=e,this.leftPad=y.encodeString(o),this.rightPad=y.encodeString(n),this.padWidth=s,this.preserveShort=a}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let o=this.getPadWidth(e);return Math.max(0,t+2*o-e+1)}createNGrams(t,e,o,n,s,a){for(let i=0;i<s;++i){let p=this.getPadWidth(a),l=Math.max(0,p-i),c=Math.max(0,p-(s-(i+1))),u=a-(l+c),m=e+(l>0?0:i-p),f=0;f+=l*this.leftPad.length;for(let b=0;b<u;++b)f+=t[m+b].length;f+=c*this.rightPad.length;let d=l+c+u-1;f+=d*this.separator.length,o[n+i]=new Uint8Array(f);let h=o[n+i],g=0,x=b=>b.forEach(w=>h[g++]=w);for(let b=0;b<l;++b)x(this.leftPad),x(this.separator);for(let b=0;b<u-1;++b)x(t[m+b]),x(this.separator);if(u>0){x(t[m+u-1]);for(let b=0;b<c;++b)x(this.separator),x(this.rightPad)}else{for(let b=0;b<c-1;++b)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let o=t.length,n=e.length;if(n>0){let p=e[0];if(p!==0)throw new Error(`First split value must be 0, got ${p}`);for(let l=1;l<n;++l){let c=e[l]>=p;if(c=c&&e[l]<=o,!c)throw new Error(`Invalid split value ${e[l]}, must be in [${p}, ${o}]`);p=e[l]}if(p!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${p}`)}let s=n-1,a=y.getArrayFromDType("int32",n);if(o===0||n===0){let p=new Array(o);for(let l=0;l<=s;++l)a[l]=0;return[p,a]}a[0]=0;for(let p=1;p<=s;++p){let l=e[p]-e[p-1],c=0;this.nGramWidths.forEach(u=>{c+=this.getNumNGrams(l,u)}),this.preserveShort&&l>0&&c===0&&(c=1),a[p]=a[p-1]+c}let i=new Array(a[s]);for(let p=0;p<s;++p){let l=e[p],c=a[p];if(this.nGramWidths.forEach(u=>{let m=e[p+1]-e[p],f=this.getNumNGrams(m,u);this.createNGrams(t,l,i,c,f,u),c+=f}),this.preserveShort&&c===a[p]){let u=e[p+1]-e[p];if(u===0)continue;let m=u+2*this.padWidth;this.createNGrams(t,l,i,c,1,m)}}return[i,a]}};function qm(r,t,e,o,n,s,a,i){return new Qx(e,o,n,s,a,i).compute(r,t)}function W3(r,t,e,o){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],a=r.indexOf(s);for(;a!==-1;){let i=r.subarray(0,a);(!e||i.length!==0)&&o.push(i),r=r.subarray(a+1),a=r.indexOf(s)}(!e||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let a=r.subarray(n,s);(!e||a.length!==0)&&o.push(a),n=s+1}}function Km(r,t,e){let o=r.length,n=[],s=0,a=0,i=new Array(o);for(let m=0;m<o;++m){let f=n.length;W3(r[m],t,e,n);let d=n.length-f;i[m]=d,s+=d,a=Math.max(a,d)}let p=y.getArrayFromDType("int32",s*2),l=new Array(s),c=[o,a],u=0;for(let m=0;m<o;++m)for(let f=0;f<i[m];++f)p[u*2]=m,p[u*2+1]=f,l[u]=n[u],++u;return[p,l,c]}function Xm(r,t){let e=y.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)e[o]=y.fingerPrint64(r[o]).modulo(t).getLowBitsUnsigned();return e}var Jx=wt(((r,t)=>r-t)),U3=Lp(((r,t,e,o)=>({real:r-e,imag:t-o}))),Wc=$t("Sub",Jx,U3),Yw={kernelName:"Sub",backendName:"cpu",kernelFunc:Wc};function jm(r,t){let e=new Array(r.rank);for(let n=0;n<e.length;n++)e[n]=r.shape[n]*t[n];let o=rt(e,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),a=new Array(r.rank);for(let p=0;p<a.length;p++)a[p]=s[p]%r.shape[p];let i=r.locToIndex(a);o.values[n]=r.values[i]}return o}var Uc=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e};function Zw(r,t,e=0,o=r.length-1){for(;o>e;){if(o-e>600){let i=o-e+1,p=t-e+1,l=Math.log(i),c=.5*Math.exp(2*l/3),u=.5*Math.sqrt(l*c*(i-c)/i)*Math.sign(p-i/2),m=Math.max(e,Math.floor(t-p*c/i+u)),f=Math.min(o,Math.floor(t+(i-p)*c/i+u));Zw(r,t,m,f)}let n=r[t],s=e,a=o;for(y.swap(r,e,t),Uc(r[o],n)>0&&y.swap(r,e,o);s<a;){for(y.swap(r,s,a),s++,a--;Uc(r[s],n)<0;)s=s+1;for(;Uc(r[a],n)>0;)a=a-1}Uc(r[e],n)===0?y.swap(r,e,a):(a=a+1,y.swap(r,a,o)),a<=t&&(e=a+1),t<=a&&(o=a-1)}}function Ym(r,t,e,o,n){let s=t[t.length-1],[a,i]=[r.length/s,s],p=y.getTypedArrayFromDType(e,a*o),l=y.getTypedArrayFromDType("int32",a*o);for(let u=0;u<a;u++){let m=u*i,f=r.subarray(m,m+i),d=new Array(f.length);f.forEach((b,w)=>d[w]={value:b,index:w}),o<d.length&&(Zw(d,o),d=d.slice(0,o)),n&&d.sort(Uc);let h=u*o,g=p.subarray(h,h+o),x=l.subarray(h,h+o);for(let b=0;b<o;b++)g[b]=d[b].value,x[b]=d[b].index}let c=t.slice();return c[c.length-1]=o,[rt(c,e,p),rt(c,"int32",l)]}function Zm(r,t,e,o){let n=y.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let d=0;d<n;d++)s[0]*=e[d];s[1]=e[n];for(let d=n+1;d<e.length;d++)s[2]*=e[d];let a={},i=new Int32Array(e[n]),p=new At(s,o,r),l=[],c=s[0]===1&&s[2]===1;for(let d=0;d<e[n];d++){let h;if(c)h=r[d].toString();else{let g=[];for(let x=0;x<s[0];x++)for(let b=0;b<s[2];b++)g.push(p.get(x,d,b));h=g.join(",")}if(a[h]!==void 0)i[d]=a[h];else{let g=Object.keys(a).length;a[h]=g,i[d]=g,l.push(d)}}let u=s.slice();u[1]=Object.keys(a).length;let m=new At(u,o);l.forEach((d,h)=>{for(let g=0;g<s[0];g++)for(let x=0;x<s[2];x++)m.set(p.get(g,d,x),g,h,x)});let f=e.slice();return f[n]=u[1],{outputValues:m.values,outputShape:f,indices:i}}var{addImpl:Qw,bincountImpl:Qm,bincountReduceImpl:Jw,castImpl:tS,ceilImpl:eS,concatImpl:rS,equalImpl:oS,expImpl:nS,expm1Impl:sS,floorImpl:aS,gatherNdImpl:iS,gatherV2Impl:pS,greaterImpl:lS,greaterEqualImpl:cS,lessImpl:uS,lessEqualImpl:mS,linSpaceImpl:fS,logImpl:dS,maxImpl:hS,maximumImpl:gS,minimumImpl:xS,multiplyImpl:yS,negImpl:bS,notEqualImpl:CS,prodImpl:TS,raggedGatherImpl:wS,raggedTensorToTensorImpl:SS,rangeImpl:IS,rsqrtImpl:NS,scatterImpl:vS,sigmoidImpl:kS,simpleAbsImpl:Jm,sliceImpl:ES,sparseFillEmptyRowsImpl:$S,sparseReshapeImpl:RS,sparseSegmentReductionImpl:tf,sqrtImpl:AS,stridedSliceImpl:DS,stringNGramsImpl:FS,stringSplitImpl:_S,stringToHashBucketFastImpl:OS,subImpl:PS,tileImpl:LS,topKImpl:MS,transposeImpl:Gi,uniqueImpl:BS}=ty;function ey(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function jt(r,t){return t===1?[r]:ey(r,t)}function VS(r,t){if(r===1)return"rc";let e="";for(let o=0;o<r;o++)e+=t[o],o<r-1&&(e+=",");return e}var ef=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=_t(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=jt("rc",this.rank),o=gt(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),a=this.getOutput(e);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${a}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let a=2;a<this.rank;a++)s=`${t[t.length-1-a]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let o=this.rank-2;o<this.rank;o++)e+=`${t[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var Gp=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${H3(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?$p():Ep(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}};function H3(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?qT(["r","c","d"],"inputShape"):Br(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var rf=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.logEnabled=!1,this.usedTextures={}}acquireTexture(t,e,o){let n=zS(e,o),s=WS(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=GS(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let p=this.freeTextures[s].shift();return this.usedTextures[s].push(p),p}let i;return n===ge.PACKED_2X2_FLOAT32?i=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===ge.PACKED_2X2_FLOAT16?i=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===ge.UNPACKED_FLOAT32?i=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===ge.UNPACKED_FLOAT16?i=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===ge.PACKED_4X1_UNSIGNED_BYTE&&(i=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(i),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),i}releaseTexture(t,e,o,n){if(this.freeTextures==null)return;let s=zS(o,n),a=WS(e,s,n);a in this.freeTextures||(this.freeTextures[a]=[]);let i=GS(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),p=F().get("WEBGL_DELETE_TEXTURE_THRESHOLD");p!==-1&&this._numBytesAllocated>p?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=i):(this.freeTextures[a].push(t),this.numFreeTextures++,this._numBytesFree+=i),this.numUsedTextures--;let l=this.usedTextures[a],c=l.indexOf(t);if(c<0)throw new Error("Cannot release a texture that was never provided by this texture manager");l.splice(c,1),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function q3(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function GS(r,t,e,o,n){let s=K3(t,o),a;if(n){let[p,l]=ao(r[0],r[1]);a=p*l}else{let[p,l]=Pi(r[0],r[1]);a=p*l}let i=q3(e,s);return a*i}function K3(r,t){switch(r){case ge.PACKED_2X2_FLOAT32:return Nx(t);case ge.PACKED_2X2_FLOAT16:return vx(t);case ge.UNPACKED_FLOAT32:return wx(t);case ge.UNPACKED_FLOAT16:return Sx(t);case ge.PACKED_4X1_UNSIGNED_BYTE:return Ix(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function X3(r){return F().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?ge.PACKED_2X2_FLOAT32:ge.UNPACKED_FLOAT32:r?ge.PACKED_2X2_FLOAT16:ge.UNPACKED_FLOAT16}function zS(r,t){if(r===we.UPLOAD)return ge.PACKED_2X2_FLOAT32;if(r===we.RENDER||r==null)return X3(t);if(r===we.DOWNLOAD||r===we.PIXELS)return ge.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function WS(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var ke=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},se="if (isnan(x)) return x;",US="return x;",ry="return abs(x);";var HS="return (x >= 0.0) ? x : (exp(x) - 1.0);",qS=se+`
  return (x < 0.0) ? 0.0 : x;
`,KS=se+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,zi="return x;",XS="return 1.0 / (1.0 + exp(-1.0 * x));";var YS="return x;",ZS=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,QS=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,JS=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,tI="return 1.0 / (1.0 + exp(-1.0 * x));",nr=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var of=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length);let e=t.length,o=jt("rc",e),n=gt(e),s=VS(e,o),a=o.slice(-2),i=e<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${i}));
      }
    `}};var Y3=he.whereImpl,Z3=1e-7,Q3=1e-4,nf={};function J3(r){return r in nf||(nf[r]={}),nf[r]}var tM=F().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),eM=600;function rM(){return F().global.screen==null?1024:F().global.screen.height*F().global.screen.width*window.devicePixelRatio*eM/1024/1024}var Hc=class r extends zr{constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!F().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof Op)e=t;else{let o=Xe(F().getNumber("WEBGL_VERSION"),t);e=new Op(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=Xe(F().getNumber("WEBGL_VERSION"));e=new Op(o),this.binaryCache=J3(F().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new rf(this.gpgpu),this.numMBBeforeWarning=rM(),this.texData=new Wo(this,$r())}nextDataId(){return r.nextDataId++}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}write(t,e,o){if((F().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||F().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:o,values:t,usage:we.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,o,n,s){if(F().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:e,usage:we.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:a,shape:i,isPacked:p}=e;if(a!=null){let m;p?m=new nr(i,zi):m=new ke(i,zi);let f=this.runWebGLProgram(m,[{dataId:t,shape:i,dtype:n}],n),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let l=this.activeTimers!=null,c;l&&(c=y.now());let u;if(n==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);u=N.mergeRealAndImagArrays(m,f)}else u=this.getValuesFromTexture(t);return l&&(this.downloadWaitMs+=y.now()-c),this.convertAndCacheOnCPU(t,u)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(h=>d.push(h))}let e=this.texData.get(t),{values:o,shape:n,slice:s,dtype:a,complexTensorInfos:i,isPacked:p}=e;if(s!=null){let d;p?d=new nr(n,zi):d=new ke(n,zi);let h=this.runWebGLProgram(d,[{dataId:t,shape:n,dtype:a}],a),g=this.read(h.dataId);return this.disposeIntermediateTensorInfo(h),g}if(o!=null)return this.convertAndCacheOnCPU(t);if(F().getBool("DEBUG")&&!F().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&F().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let l=null,c;if(a!=="complex64"&&F().get("WEBGL_BUFFER_SUPPORTED")){c=this.decode(t);let d=this.texData.get(c.dataId);l=this.gpgpu.createBufferFromTexture(d.texture.texture,...Lc(n))}this.pendingRead.set(t,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let u;if(a==="complex64"){let d=await Promise.all([this.read(i.real.dataId),this.read(i.imag.dataId)]),h=d[0],g=d[1];u=N.mergeRealAndImagArrays(h,g)}else if(l==null)u=this.getValuesFromTexture(t);else{let d=y.sizeFromShape(n);u=this.gpgpu.downloadFloat32MatrixFromBuffer(l,d)}if(c!=null&&this.disposeIntermediateTensorInfo(c),l!=null){let d=this.gpgpu.gl;at(d,()=>d.deleteBuffer(l))}let m=this.convertAndCacheOnCPU(t,u),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(d=>d(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&$r().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,e={}){let o=this.texData.get(t),{values:n,shape:s,slice:a,dtype:i,isPacked:p,texture:l}=o;if(i==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let f;p?f=new nr(s,zi):f=new ke(s,zi);let d=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:i}],i),h=this.readToGPU(d,e);return this.disposeIntermediateTensorInfo(d),h}if(l==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let c=this.decode(t,e.customTexShape),u=$r().makeTensorFromTensorInfo(c),m=this.texData.get(c.dataId);return Object.assign({tensorRef:u},m.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return rt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return rt(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let o=t[e];if(!vT(o))throw F().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:o,isPacked:n}=this.texData.get(t),s=y.sizeFromShape(e);if(F().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...Lc(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let a=F().getBool("WEBGL_PACK")&&n===!0,i=a?Im(e):e,p=a?new Am(i):new Rm(i),l=this.runWebGLProgram(p,[{shape:i,dtype:o,dataId:t}],"float32"),c=this.texData.get(l.dataId),u=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(c.texture.texture,c.texShape[0],c.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(l),u}timerAvailable(){return F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=y.flatten(this.activeTimers.map(p=>p.query)).filter(p=>p!=null),a=y.flatten(this.activeTimers.map(p=>p.name)).filter(p=>p!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let i={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let p=await Promise.all(s);i.kernelMs=y.sum(p),i.getExtraProfileInfo=()=>p.map((l,c)=>({name:a[c],ms:l})).map(l=>`${l.name}: ${l.ms}`).join(", ")}else i.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,i})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:y.now(),endMs:null}}endTimer(t){return F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=y.now(),t)}async getQueryTime(t){if(F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,e),this.disposeData(o.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:o,texShape:n,usage:s,isPacked:a,slice:i}=this.texData.get(t),p=i&&i.origDataId||t,l=this.dataRefCount.get(p);l>1?this.dataRefCount.set(p,l-1):(this.dataRefCount.delete(p),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(e,n,s,a)));let c=this.texData.get(t);c.texture=null,c.texShape=null,c.isPacked=!1,c.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=tM){return F().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&y.sizeFromShape(o.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){N.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return Y3(t.shape,e)}packedUnaryOp(t,e,o){let n=new nr(t.shape,e),s=this.compileAndRun(n,[t],o);return $r().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=Jm(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(F().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,ry,t.dtype);let e=new ke(t.shape,ry),o=this.compileAndRun(e,[t]);return $r().makeTensorFromTensorInfo(o)}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,o){return $r().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,o),this)}unpackTensor(t){let e=new of(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new ef(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let o=[Jn(t.shape),...ts(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[Jn(e),...ts(e)],a=new Gp(s,o),i=!0,p=[o],l=this.runWebGLProgram(a,[n],t.dtype,p,i);return{dataId:l.dataId,shape:e,dtype:l.dtype}}decode(t,e){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:a}=o;if(e!=null){let m=y.sizeFromShape(s),f=e[0]*e[1]*4;y.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let i=Im(s),p;n?p=new $m(i):p=new Em(i);let l=!0,c=[e!=null?e:Lc(i)],u=this.runWebGLProgram(p,[{shape:i,dtype:a,dataId:t}],a,c,l,e);return{dtype:a,shape:s,dataId:u.dataId}}runWebGLProgram(t,e,o,n,s=!1,a){let i=this.makeTensorInfo(t.outputShape,o),p=this.texData.get(i.dataId);if(t.packedOutput&&(p.isPacked=!0),t.outPackingScheme===Qn.DENSE){let x=a!=null?a:Lc(t.outputShape);p.texShape=x.map(b=>b*2)}if(t.outTexUsage!=null&&(p.usage=t.outTexUsage),y.sizeFromShape(i.shape)===0)return p.values=y.getTypedArrayFromDType(i.dtype,0),i;let l=[],c=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let b=this.texData.get(x.dataId);if(b.texture==null){if(!t.packedInputs&&y.sizeFromShape(x.shape)<=F().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:b.values};t.packedInputs&&(b.isPacked=!0,b.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!b.isPacked!=!!t.packedInputs)x=b.isPacked?this.unpackTensor(x):this.packTensor(x),l.push(x),b=this.texData.get(x.dataId);else if(b.isPacked&&!Li(b.shape,x.shape)){let w=x,S=x.shape;x.shape=b.shape,x=this.packedReshape(x,S),l.push(x),b=this.texData.get(x.dataId),w.shape=S}return{shape:x.shape,texData:b,isUniform:!1}});this.uploadToGPU(i.dataId);let u={shape:i.shape,texData:p,isUniform:!1},m=tw(t,c,u),f=this.getAndSaveBinary(m,()=>QT(this.gpgpu,t,c,u)),d=this.activeTimers!=null,h;d&&(h=this.startTimer()),F().get("ENGINE_COMPILE_ONLY")||JT(this.gpgpu,f,c,u,n),l.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(h=this.endTimer(h),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(h)}));let g=F().get("WEBGL_FLUSH_THRESHOLD");if(g>0){let x=y.now();x-this.lastGlFlushTime>g&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!F().getBool("WEBGL_LAZILY_UNPACK")&&p.isPacked&&s===!1){let x=this.unpackTensor(i);return this.disposeIntermediateTensorInfo(i),x}return i}compileAndRun(t,e,o,n,s=!1){return o=o||e[0].dtype,this.runWebGLProgram(t,e,o,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(F().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement!="undefined"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=ht(()=>{if(!F().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=F().getBool("DEBUG");F().set("DEBUG",!1);let e=this.abs(it(1e-8)).dataSync()[0];if(F().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?Z3:Q3}uploadToGPU(t){let e=this.texData.get(t),{shape:o,dtype:n,values:s,texture:a,usage:i,isPacked:p}=e;if(a!=null)return;let l=this.activeTimers!=null,c;l&&(c=y.now());let u=e.texShape;if(u==null&&(u=BT(o,p),e.texShape=u),s!=null){let m=Im(o),f,d=u[1],h=u[0],g=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(p||!g)&&([d,h]=ao(u[0],u[1])),p?f=new Fm(m,g):f=new Dm(m,g);let x=g?[h,d]:u,b=this.makeTensorInfo(x,n),w=this.texData.get(b.dataId);g?w.usage=we.PIXELS:w.usage=we.UPLOAD,w.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(b.dataId),d,h,s);let S=[[h,d]],$=this.runWebGLProgram(f,[b],n,S,!0),A=this.texData.get($.dataId);e.texShape=A.texShape,e.isPacked=A.isPacked,e.usage=A.usage,F().get("ENGINE_COMPILE_ONLY")?this.disposeData($.dataId):(e.texture=A.texture,e.values=null,this.texData.delete($.dataId)),this.disposeIntermediateTensorInfo(b),l&&(this.uploadWaitMs+=y.now()-c)}else{let m=this.acquireTexture(u,i,n,p);e.texture=m}}convertAndCacheOnCPU(t,e){let o=this.texData.get(t),{dtype:n}=o;return this.releaseGPUData(t),e!=null&&(o.values=oM(e,n)),o.values}acquireTexture(t,e,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*y.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await tm(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(xx(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let[,t]of Object.entries(this.binaryCache)){let{uniformLocations:e,customUniformLocations:o,infLoc:n,nanLoc:s,inShapesLocations:a,inTexShapesLocations:i,outShapeLocation:p,outShapeStridesLocation:l,outTexShapeLocation:c}=Tx(this.gpgpu,t.program,t.webGLProgram);t.uniformLocations=e,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.inShapesLocations=a,t.inTexShapesLocations=i,t.outShapeLocation=p,t.outShapeStridesLocation=l,t.outTexShapeLocation=c}}};Hc.nextDataId=0;function oM(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<e.length;++o)e[o]=Math.round(r[o]);return e}else throw new Error(`Unknown dtype ${t}`)}Co.isBrowser()&&vl("webgl",()=>new Hc,2);var zp=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var sr=class{constructor(t,e,o){this.variableNames=["A","B"],this.outputShape=N.assertAndGetBroadcastShape(e,o),this.enableShapeUniforms=_t(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var lo=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var Tr=class{constructor(t,e,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=N.assertAndGetBroadcastShape(e,o);let s=this.outputShape.length;this.enableShapeUniforms=_t(s);let a="";if(n)if(s===0||y.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${gt(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let p=jt("coords",s);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}};function Yt(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var eI={kernelName:xo,backendName:"webgl",kernelFunc:Yt};function Be(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.makeTensorInfo(o.shape,"complex64"),a=e.texData.get(s.dataId),i=Yt({inputs:{x:o},backend:e}),p=Yt({inputs:{x:n},backend:e});return a.complexTensorInfos={real:i,imag:p},s}var rI={kernelName:xs,backendName:"webgl",kernelFunc:Be};var oy="return (a < 0.) ? b * a : a;",ny=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function nM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o,a=e.makeTensorInfo([],"float32",y.createScalarValue(s,"float32")),i=F().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Tr(ny,n.shape,a.shape):new sr(oy,n.shape,a.shape),p=e.runWebGLProgram(i,[n,a],"float32");return e.disposeIntermediateTensorInfo(a),p}var oI={kernelName:Xs,backendName:"webgl",kernelFunc:nM};var sy="return (a < 0.) ? b * a : a;",ay=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function sM(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=F().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Tr(ay,o.shape,n.shape):new sr(sy,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],"float32")}var nI={kernelName:ma,backendName:"webgl",kernelFunc:sM};var wr="if (isnan(x)) return x;";function st({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:o}){return({inputs:n,backend:s})=>{let{x:a}=n,i=s,p=o||a.dtype;if(i.shouldExecuteOnCPU([a])&&e!=null){let u=i.texData.get(a.dataId),m=e(u.values,p);return i.makeTensorInfo(a.shape,p,m)}let l=F().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,c;return l?c=new nr(a.shape,t):c=new ke(a.shape,r),i.runWebGLProgram(c,[a],p)}}function Ft({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:a,backend:i})=>{let{a:p,b:l}=a,c=i;if(o&&p.dtype==="complex64"){let d=c.texData.get(p.dataId),h=c.texData.get(l.dataId),[g,x]=[[d.complexTensorInfos.real,h.complexTensorInfos.real],[d.complexTensorInfos.imag,h.complexTensorInfos.imag]].map(w=>{let[S,k]=w,$={dataId:S.dataId,dtype:S.dtype,shape:p.shape},A={dataId:k.dataId,dtype:k.dtype,shape:l.shape},D=new sr(r,p.shape,l.shape);return c.runWebGLProgram(D,[$,A],Zt(S.dtype,k.dtype))}),b=Be({inputs:{real:g,imag:x},backend:c});return c.disposeIntermediateTensorInfo(g),c.disposeIntermediateTensorInfo(x),b}let u=s||Zt(p.dtype,l.dtype);if((p.dtype==="string"||l.dtype==="string"||c.shouldExecuteOnCPU([p,l]))&&n!=null){let d=c.texData.get(p.dataId).values,h=c.texData.get(l.dataId).values,g=p.dtype==="string"?N.fromUint8ToStringArray(d):d,x=p.dtype==="string"?N.fromUint8ToStringArray(h):h,[b,w]=n(p.shape,l.shape,g,x,u),S=c.makeTensorInfo(w,u),k=c.texData.get(S.dataId);return k.values=b,S}let m=F().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new Tr(t,p.shape,l.shape,e):f=new sr(r,p.shape,l.shape),c.runWebGLProgram(f,[p,l],u)}}function Oo(r,t=!1){if(r==="linear")return t?YS:US;if(r==="relu")return t?QS:qS;if(r==="elu")return t?ZS:HS;if(r==="relu6")return t?JS:KS;if(r==="prelu")return t?ay:sy;if(r==="leakyrelu")return t?ny:oy;if(r==="sigmoid")return t?tI:XS;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var Wp=class{constructor(t,e,o,n=!1,s=!1,a=!1,i=null,p=!1,l=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=_t(this.outputShape.length);let c=n?t[1]:t[2],u=Math.ceil(c/2),m=n?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],h=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],g="",x="";i&&(p?g=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${i}
        }`:l?g=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${i}
        }`:g=`vec4 activation(vec4 x) {
          ${i}
        }`,x="result = activation(result);");let b=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),p&&this.variableNames.push("preluActivationWeights"),l&&this.variableNames.push("leakyreluAlpha");let w="rc.x",S="rc.x";t[0]<e[0]?w=`int(min(float(rc.x), ${t[0]-1}.))`:e[0]<t[0]&&(S=`int(min(float(rc.x), ${e[0]-1}.))`),this.userCode=`
      ${g}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${u}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        for (int i = 0; i < ${u}; i++) {
          int batchA = ${w};
          int batchB = ${S};
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${h[0]});
          result += (${d[1]} * ${h[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${b}

        ${x}

        setOutput(result);
      }
    `}};var iy={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},qc=class{constructor(t,e,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=N.assertAndGetBroadcastShape(e,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var sI="return a * b;";function Kc(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=N.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let i=e.texData.get(o.dataId),p=e.texData.get(n.dataId),l=new qc(iy.REAL,o.shape,n.shape),c=new qc(iy.IMAG,o.shape,n.shape),u=[{dataId:i.complexTensorInfos.real.dataId,dtype:i.complexTensorInfos.real.dtype,shape:o.shape},{dataId:i.complexTensorInfos.imag.dataId,dtype:i.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:p.complexTensorInfos.real.dataId,dtype:p.complexTensorInfos.real.dtype,shape:n.shape},{dataId:p.complexTensorInfos.imag.dataId,dtype:p.complexTensorInfos.imag.dtype,shape:n.shape}],m=e.runWebGLProgram(l,u,"float32"),f=e.runWebGLProgram(c,u,"float32"),d=Be({inputs:{real:m,imag:f},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}if(e.shouldExecuteOnCPU([o,n])){let i=e.texData.get(o.dataId),p=e.texData.get(n.dataId),[l,c]=yS(o.shape,n.shape,i.values,p.values,s),u=e.makeTensorInfo(c,s),m=e.texData.get(u.dataId);return m.values=l,u}let a;return F().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new Tr(sI,o.shape,n.shape):a=new sr(sI,o.shape,n.shape),e.runWebGLProgram(a,[o,n],s)}var aI={kernelName:Cn,backendName:"webgl",kernelFunc:Kc};function iI(r,t,e){let o=[Jn(r.shape),...ts(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[Jn(t),...ts(t)],a=new Gp(s,o),i=!0,p=[o],l=e.runWebGLProgram(a,[n],r.dtype,p,i);return{dataId:l.dataId,shape:t,dtype:l.dtype}}function K(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=e,i=y.sizeFromShape(n.shape),p=y.inferFromImplicitShape(s,i),l=y.sizeFromShape(p);y.assert(i===l,()=>`The new shape (${p}) has ${l} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`);let c=a.texData.get(n.dataId);return c.isPacked&&!Li(n.shape,p)&&!(c.texture!==null&&Li(c.shape,p))?iI(n,p,a):(a.incRef(n.dataId),{dataId:n.dataId,shape:p,dtype:n.dtype})}var pI={kernelName:ya,backendName:"webgl",kernelFunc:K};var Xc=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i=Math.floor(o/4)*4,p=o%4,l="sumValue += dot(values, ones);";if(e!=null){let u=1/e;l=`sumValue += dot(values * ${y.isInt(u)?u.toPrecision(2):u}, ones);`}let c="";s%o>0&&(c=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${c}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${i}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${l}
        }

        int inIdx = inOffset + ${i};
        if (${p===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${l}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${l}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${l}
        }
        setOutput(sumValue);
      }
    `}};var sf=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i="0.0",p="";e==="prod"?i="1.0":e==="min"?(i="1.0 / 1e-20",p="min"):e==="max"&&(i="-1.0 / 1e-20",p="max");let l=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?l="sumValue":e==="prod"?l="prodValue":e==="all"?l="allValue":e==="any"&&(l="anyValue");let c=Math.floor(o/4)*4,u=o%4,m=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${p}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${p}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";e==="all"?(i="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):e==="any"&&(i="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${i};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${i});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${u===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${u===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${u===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${l});
      }
    `}};function iM(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],o=N.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:o,outSize:Math.ceil(e/o)})}return t}function je(r,t,e,o){let n=iM(r.shape),s=r;for(let a=0;a<n.length;a++){let{inSize:i,windowSize:p,outSize:l}=n[a],c,u;e==="mean"?c=a===0?new Xc({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:l},i):new Xc({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:l}):c=new sf({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:l},e),u=s,s=o.runWebGLProgram(c,[s],t),u.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(u)}return s}var af=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[e[a]];this.outputShape=o,this.rank=o.length;let n=gt(this.rank),s=pM(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function pM(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<r.length;n++)o[r[n]]=e[n];return o.join()}var pf=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let c=0;c<o.length;c++)o[c]=t[e[c]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=gt(this.rank),s=ey("rc",this.rank),a=new Array(this.rank);for(let c=0;c<e.length;c++)a[e[c]]=s[c];let i=`vec2(${a.slice(-2).join()})`,p=`++${s[this.rank-1]} < ${o[this.rank-1]}`,l=`getChannel(getA(${a.join()}), ${i})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${l};
      if(${p}) {
        result[1] = ${l};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${l};
        if(${p}) {
          result[3] = ${l};
        }
      }
      setOutput(result);
    }
    `}};function es(r,t,e){let o=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new pf(r.shape,t):new af(r.shape,t);return e.runWebGLProgram(o,[r],r.dtype)}function lI(r,t,e,o){let n=t,s=r.shape.length,a=y.parseAxisParam(n,r.shape),i=a,p=N.getAxesPermutation(i,s),l=p!=null,c=r;l&&(c=es(r,p,o),i=N.getInnerMostAxes(i.length,s)),N.assertAxesAreInnerMostDims("sum",i,s);let[u,m]=N.computeOutAndReduceShapes(c.shape,i),f=u;e&&(f=N.expandShapeToKeepDim(u,a));let d=y.sizeFromShape(m),g=y.sizeFromShape(r.shape)/d,x=K({inputs:{x:c},attrs:{shape:[g,d]},backend:o}),b=Gn(r.dtype),w=je(x,b,"sum",o),S=K({inputs:{x:w},attrs:{shape:f},backend:o});return o.disposeIntermediateTensorInfo(x),o.disposeIntermediateTensorInfo(w),l&&o.disposeIntermediateTensorInfo(c),S}function Wi(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;return lI(n,s,a,e)}var cI={kernelName:"Sum",backendName:"webgl",kernelFunc:Wi};function Bt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{perm:s}=o,a=e,i=n.shape.length,p=new Array(i);for(let c=0;c<p.length;c++)p[c]=n.shape[s[c]];let l;if(a.shouldExecuteOnCPU([n])){let u=a.texData.get(n.dataId).values,m=Gi(u,n.shape,n.dtype,s,p);l=a.makeTensorInfo(p,n.dtype);let f=a.texData.get(l.dataId);f.values=m}else l=es(n,s,a);return l}var uI={kernelName:bo,backendName:"webgl",kernelFunc:Bt};var py=1e3;function Ui({a:r,b:t,transposeA:e,transposeB:o,backend:n,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:i=0,activation:p=null}){let l=r.shape.length,c=t.shape.length,u=e?r.shape[l-2]:r.shape[l-1],m=o?t.shape[c-1]:t.shape[c-2],f=e?r.shape[l-1]:r.shape[l-2],d=o?t.shape[c-2]:t.shape[c-1],h=r.shape.slice(0,-2),g=t.shape.slice(0,-2),x=y.sizeFromShape(h),b=y.sizeFromShape(g),S=Rr.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,d]);y.assert(u===m,()=>`Error in matMul: inner shapes (${u}) and (${m}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${o} must match.`);let k=e?[x,u,f]:[x,f,u],$=o?[b,d,m]:[b,m,d],A=K({inputs:{x:r},backend:n,attrs:{shape:k}}),D=K({inputs:{x:t},backend:n,attrs:{shape:$}}),_=[A,D],O=Math.max(x,b),L=e?A.shape[1]:A.shape[2],M=s!=null,B=a!=null,G=p==="leakyrelu",V=p!=null?Oo(p,!0):null,U=M||B||G||V!=null,H;if((f===1||d===1)&&L>py&&U===!1){let q=A,j=D;e&&(q=Bt({inputs:{x:A},backend:n,attrs:{perm:[0,2,1]}}),_.push(q)),o&&(j=Bt({inputs:{x:D},backend:n,attrs:{perm:[0,2,1]}}),_.push(j));let Y=d!==1,J=d===1,Z=q;Y&&(Z=K({inputs:{x:q},backend:n,attrs:{shape:[O,L,1]}}),_.push(Z));let et=d===1?2:1,Q=j;J&&(Q=K({inputs:{x:j},backend:n,attrs:{shape:[O,1,L]}}),_.push(Q));let nt=Kc({inputs:{a:Z,b:Q},backend:n});H=Wi({inputs:{x:nt},backend:n,attrs:{axis:et,keepDims:!0}}),_.push(nt)}else{let q=Zt(r.dtype,t.dtype),j=new Wp(k,$,[O,f,d],e,o,M,V,B,G),Y=[A,D];if(s!=null&&Y.push(s),B&&Y.push(a),G){let J=n.makeTensorInfo([],"float32",y.createScalarValue(i,"float32"));Y.push(J),_.push(J)}H=n.runWebGLProgram(j,Y,q)}let z=K({inputs:{x:H},backend:n,attrs:{shape:S}});_.push(H);for(let q of _)n.disposeIntermediateTensorInfo(q);return z}function lM(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:p,transposeB:l,activation:c,leakyreluAlpha:u}=o;return Ui({a:n,b:s,transposeA:p,transposeB:l,backend:e,bias:a,preluActivationWeights:i,leakyreluAlpha:u,activation:c})}var mI={kernelName:Pn,backendName:"webgl",kernelFunc:lM};var fI="return abs(x);";function cM(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=e.texData.get(o.dataId),a=Jm(s.values);return e.makeTensorInfo(o.shape,o.dtype,a)}let n;return F().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new nr(o.shape,fI):n=new ke(o.shape,fI),e.runWebGLProgram(n,[o],o.dtype)}var dI={kernelName:"Abs",backendName:"webgl",kernelFunc:cM};var uM=se+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,mM=st({opSnippet:uM}),hI={kernelName:Ho,backendName:"webgl",kernelFunc:mM};var fM=se+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,dM=st({opSnippet:fM}),gI={kernelName:qo,backendName:"webgl",kernelFunc:dM};var xI="return a + b;",hM=Ft({opSnippet:xI,packedOpSnippet:xI,supportsComplex:!0,cpuKernelImpl:Qw}),yI={kernelName:"Add",backendName:"webgl",kernelFunc:hM};var lf=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var cf=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function uf(r){let{inputs:t,backend:e}=r,o=t;if(o.length===1)return Yt({inputs:{x:o[0]},backend:e});if(o.length>F().get("WEBGL_MAX_TEXTURES_IN_SHADER")){let p=Math.floor(o.length/2),l=uf({inputs:o.slice(0,p),backend:e}),c=uf({inputs:o.slice(p),backend:e});return uf({inputs:[l,c],backend:e})}let n=o.map(p=>p.dtype).reduce((p,l)=>Zt(p,l)),s=o.map(p=>p.shape),i=F().getBool("WEBGL_PACK")?new cf(o[0].shape,s):new lf(o[0].shape,s);return e.runWebGLProgram(i,o,n)}var bI={kernelName:ps,backendName:"webgl",kernelFunc:uf};function gM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),l=p,c=N.getAxesPermutation(l,i),u=n;c!=null&&(u=Bt({inputs:{x:n},backend:e,attrs:{perm:c}}),l=N.getInnerMostAxes(l.length,i)),N.assertAxesAreInnerMostDims("all",l,i);let[m,f]=N.computeOutAndReduceShapes(u.shape,l),d=y.sizeFromShape(f),h=K({inputs:{x:u},backend:e,attrs:{shape:[-1,d]}}),g=je(h,h.dtype,"all",e),x;if(a){let b=N.expandShapeToKeepDim(m,p);x=K({inputs:{x:g},backend:e,attrs:{shape:b}})}else x=K({inputs:{x:g},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),c!=null&&e.disposeIntermediateTensorInfo(u),x}var CI={kernelName:"All",backendName:"webgl",kernelFunc:gM};function xM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),l=p,c=N.getAxesPermutation(l,i),u=n;c!=null&&(u=Bt({inputs:{x:n},backend:e,attrs:{perm:c}}),l=N.getInnerMostAxes(l.length,i)),N.assertAxesAreInnerMostDims("any",l,i);let[m,f]=N.computeOutAndReduceShapes(u.shape,l),d=y.sizeFromShape(f),h=K({inputs:{x:u},backend:e,attrs:{shape:[-1,d]}}),g=je(h,h.dtype,"any",e),x;if(a){let b=N.expandShapeToKeepDim(m,p);x=K({inputs:{x:g},backend:e,attrs:{shape:b}})}else x=K({inputs:{x:g},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),c!=null&&e.disposeIntermediateTensorInfo(u),x}var TI={kernelName:"Any",backendName:"webgl",kernelFunc:xM};var mf=class{constructor(t,e,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:a}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let i=e==="max"?">":"<",p=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${p};
          float candidate = getA(batch, inIdx);
          if (candidate ${i} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var ff=class{constructor(t,e,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,y.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],a=Math.ceil(s/e);this.outputShape=t.slice(0,-1),a>1&&this.outputShape.push(a),n||this.variableNames.push("bestIndicesA");let i=this.outputShape,p=i.length,l=gt(p),c=jt("coords",p),u,m;if(a===1){m=p+1;let D=gt(m);u=`
        ${D} sourceLocR = ${D}(${c.join()}, 0);
        ++${c[p-1]};
        ${D} sourceLocG = ${D}(${c.join()}, 0);
        ++${c[p-2]};
        ${D} sourceLocA = ${D}(${c.join()}, 0);
        --${c[p-1]};
        ${D} sourceLocB = ${D}(${c.join()}, 0);
        --${c[p-2]};`}else m=p,u=`
        ${l} sourceLocR = coords;
        ++${c[p-1]};
        ${l} sourceLocG = coords;
        ++${c[p-2]};
        ${l} sourceLocA = coords;
        --${c[p-1]};
        ${l} sourceLocB = coords;
        --${c[p-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],h=f.map(D=>"int "+D),g=jt("sourceLocR",m-1).concat("inIdx.r"),x=jt("sourceLocG",m-1).concat("inIdx.g"),b=jt("sourceLocB",m-1).concat("inIdx.b"),w=jt("sourceLocA",m-1).concat("inIdx.a"),S=o==="max"?"greaterThan":"lessThan",k=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${g.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${b.join()}),
                             getBestIndicesAChannel(${w.join()})));`,$=`vec4(
            getAChannel(${g.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${b.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${w.join()}) : 0.)`,A=n?"":`
      float getBestIndicesAChannel(${h.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${h.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${A}
      void main() {
        ${l} coords = getOutputCoords();
        bool hasNextCol = ${c[p-1]} < ${i[p-1]-1};
        bool hasNextRow = ${c[p-2]} < ${i[p-2]-1};
        ${u}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${$};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${k}
          vec4 candidate = ${$};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${S}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function wI(r,t,e,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let a=N.computeOptimalWindowSize(s),i={windowSize:a,inSize:s,batchSize:n,outSize:Math.ceil(s/a)},p=new mf(i,e,o==null),l=[t];o!=null&&l.push(o);let c=r.runWebGLProgram(p,l,"int32");if(c.shape[1]===1)return c;let u=wI(r,t,e,c);return r.disposeIntermediateTensorInfo(c),u}function SI(r,t,e,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],a=N.computeOptimalWindowSize(s),i=new ff(n,a,e,o==null),p=o==null?[t]:[t,o],l=r.runWebGLProgram(i,p,"int32");if(l.shape.length===t.shape.length){let c=SI(r,t,e,l);return r.disposeIntermediateTensorInfo(l),c}return l}function df(r,t,e,o){let n=[e];if(N.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!F().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],a=r.texData.get(t.dataId),i=a!==null&&a.isPacked,p=t;i&&(p=r.unpackTensor(t),s.push(p));let[l,c]=N.computeOutAndReduceShapes(p.shape,n),u=y.sizeFromShape(c),m=K({inputs:{x:p},backend:r,attrs:{shape:[-1,u]}});s.push(m);let f=wI(r,m,o);s.push(f);let d=K({inputs:{x:f},backend:r,attrs:{shape:l}});return s.forEach(h=>r.disposeIntermediateTensorInfo(h)),d}return SI(r,t,o)}function yM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=N.getAxesPermutation(a,n.shape.length),p=n,l=[];i!=null&&(p=Bt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(p),a=N.getInnerMostAxes(a.length,p.shape.length)),N.assertAxesAreInnerMostDims("argMax",[a[0]],p.shape.length);let c=df(e,p,a[0],"max");return l.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var II={kernelName:ls,backendName:"webgl",kernelFunc:yM};function bM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=N.getAxesPermutation(a,n.shape.length),p=n,l=[];i!=null&&(p=Bt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(p),a=N.getInnerMostAxes(a.length,p.shape.length)),N.assertAxesAreInnerMostDims("argMin",[a[0]],p.shape.length);let c=df(e,p,a[0],"min");return l.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var NI={kernelName:cs,backendName:"webgl",kernelFunc:bM};var CM=se+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,TM=st({opSnippet:CM}),vI={kernelName:Ko,backendName:"webgl",kernelFunc:TM};var wM=se+"return log(x + sqrt(x * x + 1.0));",SM=st({opSnippet:wM}),kI={kernelName:Xo,backendName:"webgl",kernelFunc:SM};var IM=se+`
  return atan(x);
`,NM=st({opSnippet:IM}),EI={kernelName:jo,backendName:"webgl",kernelFunc:NM};var vM=zp+`
  return atan(a, b);
`,kM=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+lo+`
  return result;
`,EM=Ft({opSnippet:vM,packedOpSnippet:kM}),$I={kernelName:Zo,backendName:"webgl",kernelFunc:EM};var $M=se+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,RM=st({opSnippet:$M}),RI={kernelName:Yo,backendName:"webgl",kernelFunc:RM};var Vr=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideHeight,p=t.strideWidth,l=t.dilationHeight,c=t.dilationWidth,u=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let h=e==="avg",g=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,b="0.0";if(h||(b="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${i}, ${p});
        const ivec2 pads = ivec2(${f}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${u};
              wR += ${l}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${c}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?g:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let w="max",S=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(S="avgValue / count");let k=Math.floor(a/4)*4,$=a%4,A=`
      if (${h}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${w}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${i}, ${p});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${b};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${b});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${u};
            wR += ${l}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${k}; wC += 4) {
            int xC = xCCorner + wC * ${c};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              getValue(batch, xR, xC + 3 * ${c}, d)
            );

            ${A}
          }

          int xC = xCCorner + ${k};
          if (${$===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${A}
          } else if (${$===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              initializationValue,
              initializationValue
            );

            ${A}
          } else if (${$===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              initializationValue
            );

            ${A}
          }
        }
        setOutput(${S});
      }
    `}},rs=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideDepth,p=t.strideHeight,l=t.strideWidth,c=t.dilationDepth,u=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,d=t.effectiveFilterHeight,h=t.effectiveFilterWidth,g=t.padInfo.front,x=t.padInfo.top,b=t.padInfo.left;this.outputShape=t.outShape;let w=e==="avg",S="0.0";if(w||(S="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${i}, ${p}, ${l});
        const ivec3 pads = ivec3(${g}, ${x}, ${b});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${c}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${u}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${h};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${h} +
                      wR * ${h} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let k="max",$=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&($="avgValue / count");let A=Math.floor(a/4)*4,D=a%4,_=`
      if (${w}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${k}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${i}, ${p}, ${l});
      const ivec3 pads = ivec3(${g}, ${x}, ${b});
      const float initializationValue = ${S};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${S});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${c}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${u}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${A}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${_}
            }

            int xC = xCCorner + ${A};
            if (${D===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${_}
            } else if (${D===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${_}
            } else if (${D===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${_}
            }
          }
          setOutput(${$});
        }
      }
    `}};function AM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;io(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,l=1;y.assert(N.eitherStridesOrDilationsAreOne(a,l),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=N.computePool2DInfo(n.shape,s,a,l,i,p);if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))return Yt({inputs:{x:n},backend:e});let u=new Vr(c,"avg",!1);return e.runWebGLProgram(u,[n],"float32")}var AI={kernelName:us,backendName:"webgl",kernelFunc:AM};function DM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:l}=o,c=[1,1,1],u=N.computePool3DInfo(n.shape,s,a,c,i,p,l),m=new rs(u,"avg",!1);return e.runWebGLProgram(m,[n],"float32")}var DI={kernelName:ms,backendName:"webgl",kernelFunc:DM};var hf=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dilationHeight,i=t.dilationWidth,p=t.effectiveFilterHeight,l=t.effectiveFilterWidth,c=p-1-t.padInfo.top,u=l-1-t.padInfo.left,m=1/(e*o);this.userCode=`
      const ivec2 pads = ivec2(${c}, ${u});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${p};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${l};
            wC+= ${i}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},gf=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=t.dilationDepth,l=t.dilationHeight,c=t.dilationWidth,u=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,d=u-1-t.padInfo.front,h=m-1-t.padInfo.top,g=f-1-t.padInfo.left,x=1/(e*o*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${h}, ${g});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${u};
            wD += ${p}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${l}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${c}) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function FM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:p,pad:l,dimRoundingMode:c}=o,u=[1,1,1],m=N.computePool3DInfo(a.shape,i,p,u,l,c),f=new gf(m);return e.runWebGLProgram(f,[n],a.dtype)}var FI={kernelName:sl,backendName:"webgl",kernelFunc:FM};function _M(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;io([n,s],"avgPoolGrad");let{filterSize:i,strides:p,pad:l}=o,c=N.computePool2DInfo(a.shape,i,p,1,l),u=new hf(c);return e.runWebGLProgram(u,[n],a.dtype)}var _I={kernelName:nl,backendName:"webgl",kernelFunc:_M};function OM(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;return Ui({a:n,b:s,transposeA:a,transposeB:i,backend:e})}var OI={kernelName:fs,backendName:"webgl",kernelFunc:OM};var xf=class{constructor(t,e,o,n,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],N.assertAndGetBroadcastShape(t,e),N.assertAndGetBroadcastShape(t,o);let i="0.0";n!=null&&(N.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let p="1.0";s!=null&&(N.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${i};
        float scale = ${p};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var yf=class{constructor(t,e,o,n,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],N.assertAndGetBroadcastShape(t,e),N.assertAndGetBroadcastShape(t,o);let i="vec4(0.0)";n!=null&&(N.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let p="vec4(1.0)";s!=null&&(N.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${i};
        vec4 scale = ${p};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var PM=({inputs:r,backend:t,attrs:e})=>{let{x:o,mean:n,variance:s,offset:a,scale:i}=r;y.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:p}=e;p==null&&(p=.001);let l=[o,n,s],c=null;a!=null&&(c=a.shape,l.push(a));let u=null;i!=null&&(u=i.shape,l.push(i));let m=F().getBool("WEBGL_PACK_NORMALIZATION")?new yf(o.shape,n.shape,s.shape,c,u,p):new xf(o.shape,n.shape,s.shape,c,u,p);return t.runWebGLProgram(m,l,l[0].dtype)},PI={kernelName:Ws,backendName:"webgl",kernelFunc:PM};var bf=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=gt(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=LM(this.rank),n,s=t.map((a,i)=>`sourceLoc.${ly[i]} = start[${i}] + coords.${ly[i]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},ly=["x","y","z","w","u","v"];function LM(r){if(r===1)return"sourceLoc";if(r<=6)return ly.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var Cf=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=gt(this.rank),o=jt("coords",this.rank),n=jt("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,a=`getChannel(getSource(${n.join()}), ${s})`,i=`
      result.x = ${a};
      if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${a};
        --${n[this.rank-1]};
      }
    `,p=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${a};
        if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${a};
        }
      }
    `,l=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((c,u)=>`start[${u}]`).join()});`:t.map((c,u)=>`${n[u]} = ${o[u]} + start[${u}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${l}
        vec4 result = vec4(0.);
        ${i}
        ${p}
        setOutput(result);
      }
    `}};function MM(r,t,e,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(e,r.dtype),a=o.texData.get(s.dataId);Object.assign(a,n),a.refCount=1,a.shape=e,a.dtype=r.dtype;let i=ie.computeFlatOffset(t,y.computeStrides(r.shape));n.slice&&(i+=n.slice.flatOffset),a.slice={flatOffset:i,origDataId:n.slice&&n.slice.origDataId||r.dataId};let p=o.dataRefCount.get(a.slice.origDataId)||1;return o.dataRefCount.set(a.slice.origDataId,p+1),s}function Gr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o,[i,p]=ie.parseSliceParams(n,s,a);if(ie.assertParamsValid(n,i,p),y.sizeFromShape(p)===0)return e.makeTensorInfo(p,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let u=e.texData.get(n.dataId),m=ES(u.values,i,p,n.shape,n.dtype);return e.makeTensorInfo(p,n.dtype,m)}let{isPacked:l}=e.texData.get(n.dataId),c=ie.isSliceContinous(n.shape,i,p);if(l||!c){let u=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Cf(p):new bf(p),m=[i];return e.runWebGLProgram(u,[n],n.dtype,m)}return e.uploadToGPU(n.dataId),MM(n,i,p,e)}var LI={kernelName:Na,backendName:"webgl",kernelFunc:Gr};var BM=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;y.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((b,w)=>b*w),p=N.getReshaped(n.shape,s,i),l=N.getPermuted(p.length,s.length),c=N.getReshapedPermuted(n.shape,s,i),u=N.getSliceBeginCoords(a,s.length),m=N.getSliceSize(c,a,s.length),f=[],d=K({inputs:{x:n},backend:e,attrs:{shape:p}}),h=Bt({inputs:{x:d},backend:e,attrs:{perm:l}}),g=K({inputs:{x:h},backend:e,attrs:{shape:c}}),x=Gr({inputs:{x:g},backend:e,attrs:{begin:u,size:m}});return f.push(d),f.push(h),f.push(g),f.forEach(b=>e.disposeIntermediateTensorInfo(b)),x},MI={kernelName:ds,backendName:"webgl",kernelFunc:BM};function VM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.readSync(n.dataId),p=e.readSync(s.dataId),l=Qm(i,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}var BI={kernelName:hs,backendName:"webgl",kernelFunc:VM};function GM(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.readSync(o.dataId),a=e.readSync(n.dataId),i=N.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var VI={kernelName:gs,backendName:"webgl",kernelFunc:GM};var zM="return float(a != b);",cy=Ft({opSnippet:zM,cpuKernelImpl:CS,dtype:"bool"}),GI={kernelName:Tn,backendName:"webgl",kernelFunc:cy};function Po(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return Yt({inputs:{x:n.complexTensorInfos.real},backend:e})}var zI={kernelName:xa,backendName:"webgl",kernelFunc:Po};var WM="return float(int(x));";function WI(r,t){let e=new ke(r.shape,WM),o=t.runWebGLProgram(e,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function uy(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return Yt({inputs:{x:n},backend:e});let a=Me(n.shape),i=uy({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),p=Be({inputs:{real:i,imag:a},backend:e});return a.dispose(),e.disposeIntermediateTensorInfo(i),p}if(n.dtype==="complex64"){let a=Po({inputs:{input:n},backend:e}),i=uy({inputs:{x:a},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(a),i}if(!y.hasEncodingLoss(n.dtype,s)){let a=Yt({inputs:{x:n},backend:e});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let a=e.texData.get(n.dataId).values,[i,p,l]=tS(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,p,l)}if(s==="int32")return WI(n,e);if(s==="bool"){let a=e.makeTensorInfo([],"bool",y.getTypedArrayFromDType("bool",1)),p=cy({inputs:{a:n,b:a},backend:e});return e.disposeIntermediateTensorInfo(a),p}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var UI={kernelName:go,backendName:"webgl",kernelFunc:uy};var HI="return ceil(x);",UM=st({opSnippet:HI,packedOpSnippet:HI,cpuKernelImpl:eS}),qI={kernelName:Qo,backendName:"webgl",kernelFunc:UM};var Tf=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var wf=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function HM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:a}=o,i;F().getBool("WEBGL_PACK_CLIP")?i=new wf(n.shape):i=new Tf(n.shape);let p=[[s],[a]];return e.runWebGLProgram(i,[n],n.dtype,p)}var KI={kernelName:Jo,backendName:"webgl",kernelFunc:HM};var Sf=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function XI(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function qM(r){let{inputs:t,backend:e}=r,{x:o}=t,n=e.texData.get(o.dataId),s=new Sf(o.shape),a=[XI(o,n.complexTensorInfos.real),XI(o,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,a,a[0].dtype)}var jI={kernelName:ys,backendName:"webgl",kernelFunc:qM};var If=class{constructor(t){this.outputShape=[],this.outputShape=N.computeOutShape(t,1),this.variableNames=t.map((a,i)=>`T${i}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let a=1;a<e.length;a++)e[a]=e[a-1]+t[a][1];let o=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<e.length;a++){let i=e[a-1];o.push(`else if (yC < ${e[a]}) setOutput(getT${a}(yR, yC-${i}));`)}let n=e.length,s=e[e.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};var vf=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=N.computeOutShape(t,e);let o=this.outputShape,n=o.length,s=gt(n),a=jt("coords",n),i=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((h,g)=>`T${g}`);let p=new Array(t.length-1);p[0]=t[0][e];for(let h=1;h<p.length;h++)p[h]=p[h-1]+t[h][e];let l=i[e],c=i.slice(-2),u=i.join(),m=`if (${l} < ${p[0]}) {
        return getChannel(
            getT0(${u}), vec2(${c.join()}));
        }`;for(let h=1;h<p.length;h++){let g=p[h-1];m+=`
        if (${l} < ${p[h]}  && ${l} >= ${p[h-1]}) {
          return getChannel(
            getT${h}(${Nf(i,l,g)}),
            vec2(${Nf(c,l,g)}));
        }`}let f=p.length,d=p[p.length-1];m+=`
        return getChannel(
          getT${f}(${Nf(i,l,d)}),
          vec2(${Nf(c,l,d)}));`,this.userCode=`
      float getValue(${i.map(h=>"int "+h)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[n-1]} = ${a[n-1]} + 1;
        if (${a[n-1]} < ${o[n-1]}) {
          result.g = getValue(${a});
        }

        ${a[n-2]} = ${a[n-2]} + 1;
        if (${a[n-2]} < ${o[n-2]}) {
          result.a = getValue(${a});
        }

        ${a[n-1]} = ${a[n-1]} - 1;
        if (${a[n-2]} < ${o[n-2]} &&
            ${a[n-1]} < ${o[n-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}};function Nf(r,t,e){let o=r.indexOf(t);return r.map((s,a)=>a===o?`${s} - ${e}`:s).join()}function Hi(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return Yt({inputs:{x:n.complexTensorInfos.imag},backend:e})}var YI={kernelName:Ks,backendName:"webgl",kernelFunc:Hi};function Up(r,t,e){let o=r[0].dtype;if(o==="complex64"){let u=r.map(g=>Po({inputs:{input:g},backend:e})),m=r.map(g=>Hi({inputs:{input:g},backend:e})),f=Up(u,t,e),d=Up(m,t,e),h=Be({inputs:{real:f,imag:d},backend:e});return u.forEach(g=>e.disposeIntermediateTensorInfo(g)),m.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),h}let n=e.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let u=r.map(b=>{let S=[-1,y.sizeFromShape(b.shape.slice(t))];return K({inputs:{x:b},backend:e,attrs:{shape:S}})}),m=u.map(b=>({vals:e.readSync(b.dataId),shape:b.shape})),f=N.computeOutShape(u.map(b=>b.shape),1),d=u[0].shape[0]===1,h=rS(m,f,o,d),g=N.computeOutShape(r.map(b=>b.shape),t),x=e.makeTensorInfo(g,o,h);return u.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}let s=F().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(r.length>s){let u=[];for(let f=0;f<r.length;f+=s){let d=r.slice(f,f+s);u.push(Up(d,t,e))}let m=Up(u,t,e);for(let f of u)e.disposeIntermediateTensorInfo(f);return m}if(F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&r[0].shape.length>1){let u=new vf(r.map(m=>m.shape),t);return e.runWebGLProgram(u,r,o)}let{tensors2D:a,outShape:i}=KM(r,t,e),p=new If(a.map(u=>u.shape)),l=e.runWebGLProgram(p,a,o);a.forEach(u=>e.disposeIntermediateTensorInfo(u));let c=K({inputs:{x:l},attrs:{shape:i},backend:e});return e.disposeIntermediateTensorInfo(l),c}function KM(r,t,e){let o=N.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>K({inputs:{x:s},attrs:{shape:[-1,y.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:o}}function my(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(l=>l.shape);N.assertParamsConsistent(a,s);let i=N.computeOutShape(t.map(l=>l.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let p=t.filter(l=>y.sizeFromShape(l.shape)>0);return p.length===1?Yt({inputs:{x:p[0]},backend:e}):Up(p,s,e)}var ZI={kernelName:bs,backendName:"webgl",kernelFunc:my};var Hp=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let a=t.padInfo.top,i=t.padInfo.left,p=t.strideHeight,l=t.strideWidth,c=t.dilationHeight,u=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,h=t.inChannels%4,g=t.dataFormat==="channelsLast",x=g?1:2,b=g?2:3,w=g?3:1,S="",k="";o&&(n?S=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?S=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:S=`
          float activation(float x) {
            ${o}
          }
        `,k="result = activation(result);");let $=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${S}

      const ivec2 strides = ivec2(${p}, ${l});
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${w}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${b}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${c};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${u};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${g}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${h===1}) {

              if (${g}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${h===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${g}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${h===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${g}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${$}
        ${k}
        setOutput(result);
      }
    `}},kf=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=t.dilationDepth,l=t.dilationHeight,c=t.dilationWidth,u=t.filterDepth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,h=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${a}, ${i});
      const ivec3 pads = ivec3(${e}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${u}; wF++) {
          int xF = xFCorner + wF * ${p};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${l};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${c};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${h===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${h===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${h===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var qp=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=_t(this.outputShape.length);let a=t.padInfo.left,i=t.strideWidth,p=t.dilationWidth,l=t.filterHeight,c=t.filterWidth,u=c,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let g=0;g<c;g++)m+=`
           vec4 xTexelC${g*2};
           int xTexelC${g*2}Ready;
           vec4 xTexelC${g*2+1};
           int xTexelC${g*2+1}Ready;
           vec4 xC${g};`;m+=`
     for (int r = 0; r < ${l}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let g=0;g<c;g++)m+=`
           xTexelC${g*2} = vec4(0.0);
           xTexelC${g*2}Ready = 0;
           xTexelC${g*2+1} = vec4(0.0);
           xTexelC${g*2+1}Ready = 0;
           xC${g} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let g=0;g<(u+1)/2;g++){let x=g*2;if(m+=`
           xC = xCCorner + ${x*p};
           `,i===1){if(x<c&&(a%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,p===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<c)){let b=a%2===0?y.nearestLargerEven(p):p;p%2===0&&a%2===1||p%2!==0&&a%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${b};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,p>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):b===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${b};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<c&&(a%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<c&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<c&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<c&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<c&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";o&&(n?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:f=`vec4 activation(vec4 x) {
           ${o}
         }`,d="result = activation(result);");let h=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${h}
         ${d}
         setOutput(result);
       }
     `}};var Ef=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length);let{dataFormat:o}=e,n=zt(),s=o==="channelsLast",a=s?1:2,i=s?2:3,p=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,l="";for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)l+=`
          blockIndex = rc.z + ${u};
          pos = rc.y + ${c};

          ${p}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${i}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${c*2+u}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${c*2+u}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${l}

        ${n.output} = result;
      }
    `}};function $f(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function Rf({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let p=r.shape,l=o.texData.get(r.dataId),c=e.inChannels,u=p[0]*p[1]*p[2],m=e.outChannels,f=e.dataFormat==="channelsLast",d=!1,h=!1,g,x=[];if(s!=null){let S=$f(s.shape,f);S!=null&&(s=K({inputs:{x:s},backend:o,attrs:{shape:S}}),x.push(s))}if(n!=null){let S=$f(n.shape,f);S!=null&&(n=K({inputs:{x:n},backend:o,attrs:{shape:S}}),x.push(n))}if(!((u===1||m===1)&&c>py)&&l.isPacked&&f&&l.texture!=null&&p[2]%2!==0&&y.arraysEqual(l.shape.slice(-3),p.slice(-3))){let S=p[0]*p[1]*(p[2]+1),k={dataId:r.dataId,shape:[1,S,e.inChannels],dtype:r.dtype},$=l.shape;l.shape=l.shape.slice(),l.shape[l.shape.length-2]++,y.assert(Li(l.shape,k.shape),()=>`packed reshape ${l.shape} to ${k.shape} isn't free`);let A=K({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push(A);let D=Ui({a:k,b:A,backend:o,transposeA:d,transposeB:h,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a}),_=o.texData.get(D.dataId);y.assert(_.isPacked,()=>"batchMatMul result is expected to be packed"),l.shape=$,_.shape=e.outShape,g=Yt({inputs:{x:D},backend:o}),g.shape=e.outShape,x.push(D)}else{let S=e.outHeight*e.outWidth,k=K({inputs:{x:r},backend:o,attrs:{shape:f?[e.batchSize,S,e.inChannels]:[e.batchSize,e.inChannels,S]}}),$=K({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}}),A=Ui({a:f?k:$,b:f?$:k,transposeA:!f,transposeB:h,backend:o,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a});g=K({inputs:{x:A},backend:o,attrs:{shape:e.outShape}}),x.push(k),x.push($),x.push(A)}for(let S of x)o.disposeIntermediateTensorInfo(S);return g}function Af({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let{filterWidth:p,filterHeight:l,inChannels:c,outWidth:u,outHeight:m,dataFormat:f}=e,d=f==="channelsLast",h=p*l*c,g=m*u,x=[e.batchSize,h,g],b=!0,w=!1,S=[];if(s!=null){let z=$f(s.shape,d);z!=null&&(s=K({inputs:{x:s},backend:o,attrs:{shape:z}}),S.push(s))}if(n!=null){let z=$f(n.shape,d);z!=null&&(n=K({inputs:{x:n},backend:o,attrs:{shape:z}}),S.push(n))}let k=K({inputs:{x:t},backend:o,attrs:{shape:[1,h,y.sizeFromShape(t.shape)/h]}});S.push(k);let $=new Ef(x,e),A=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],D=o.runWebGLProgram($,[r],"float32",A),_=K({inputs:{x:D},backend:o,attrs:{shape:x}});S.push(D),S.push(_);let O=n!=null,L=s!=null,M=i==="leakyrelu",B=i?Oo(i,!0):null,G=new Wp(d?_.shape:k.shape,d?k.shape:_.shape,d?[e.batchSize,g,e.outChannels]:[e.batchSize,e.outChannels,g],b,w,O,B,L,M),V=d?[_,k]:[k,_];if(n&&V.push(n),L&&V.push(s),M){let z=o.makeTensorInfo([],"float32",y.createScalarValue(a,"float32"));V.push(z),S.push(z)}let U=o.runWebGLProgram(G,V,"float32"),H=K({inputs:{x:U},backend:o,attrs:{shape:e.outShape}});S.push(U);for(let z of S)o.disposeIntermediateTensorInfo(z);return H}function XM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:p,dilations:l,dimRoundingMode:c}=o,u=N.convertConv2DDataFormat(p),m=N.computeConv2DInfo(n.shape,s.shape,a,l,i,c,!1,u),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=Rf({x:n,filter:s,convInfo:m,backend:e});else if(m.strideWidth<=2&&u==="channelsLast"&&F().getBool("WEBGL_EXP_CONV")){let h=new qp(m),g=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=e.runWebGLProgram(h,[n,s],"float32",g)}else if(F().getBool("WEBGL_CONV_IM2COL"))f=Af({x:n,filter:s,convInfo:m,backend:e});else{let h=new Hp(m);f=e.runWebGLProgram(h,[n,s],"float32")}let d=K({inputs:{x:f},backend:e,attrs:{shape:m.outShape}});return e.disposeIntermediateTensorInfo(f),d}var QI={kernelName:Cs,backendName:"webgl",kernelFunc:XM};var Df=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              if (${a}) {
                float dyValue = getDy(b, yR, yC, d2);
                float xValue = getX(b, xR, xC, d1);
                dotProd += (xValue * dyValue);
              } else {
                float dyValue = getDy(b, d2, yR, yC);
                float xValue = getX(b, d1, xR, xC);
                dotProd += (xValue * dyValue);
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},Ff=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dataFormat==="channelsLast",i=e-1-t.padInfo.top,p=o-1-t.padInfo.left,l=a?1:2,c=a?2:3,u=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${u}];

        ivec2 dyCorner = ivec2(coords[${l}], coords[${c}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},_f=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,a=t.padInfo.top,i=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${a};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${i};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Of=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=e-1-t.padInfo.front,l=o-1-t.padInfo.top,c=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${l}, ${c});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function jM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:p,dimRoundingMode:l,filterShape:c}=o,u=N.convertConv2DDataFormat(p),m=N.computeConv2DInfo(n.shape,c,a,1,i,l,!1,u),f=new Df(m);return e.runWebGLProgram(f,[n,s],"float32")}var JI={kernelName:Ts,backendName:"webgl",kernelFunc:jM};function YM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:p,dataFormat:l,dimRoundingMode:c}=o,u=N.convertConv2DDataFormat(l),m=N.computeConv2DInfo(a,s.shape,i,1,p,c,!1,u),f=new Ff(m);return e.runWebGLProgram(f,[n,s],"float32")}var tN={kernelName:ws,backendName:"webgl",kernelFunc:YM};function ZM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o,l=N.computeConv3DInfo(n.shape,s.shape,a,p,i),c=new kf(l);return e.runWebGLProgram(c,[n,s],"float32")}var eN={kernelName:Ss,backendName:"webgl",kernelFunc:ZM};function QM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o,l=N.computeConv3DInfo(n.shape,p,a,1,i),c=new _f(l);return e.runWebGLProgram(c,[n,s],"float32")}var rN={kernelName:al,backendName:"webgl",kernelFunc:QM};function JM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o,l=N.computeConv3DInfo(p,s.shape,i,1,a),c=new Of(l);return e.runWebGLProgram(c,[n,s],"float32")}var oN={kernelName:Is,backendName:"webgl",kernelFunc:JM};var tB=wr+`
  return cos(x);
`,eB=st({opSnippet:tB}),nN={kernelName:"Cos",backendName:"webgl",kernelFunc:eB};var rB=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,oB=st({opSnippet:rB}),sN={kernelName:tn,backendName:"webgl",kernelFunc:oB};var Pf=class{constructor(t,e,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,i,p,l]=t,[c]=e,[u,m]=o;this.outputShape=[c,u,m,l];let f=n==="bilinear"?1:0,[d,h]=[`${i-1}.0`,`${p-1}.0`],[g,x,b]=u>1?[`${(i-1)/(u-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[w,S,k]=m>1?[`${(p-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${h} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${h}`];this.userCode=`
      const float height_ratio = float(${g});
      const float width_ratio = float(${w});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${S};

        float in_y = ${b};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${k};
        if( in_x < 0.0 || in_x > ${h} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var nB=r=>{let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:p,extrapolationValue:l}=o,c=new Pf(n.shape,s.shape,i,p,l);return e.runWebGLProgram(c,[n,s,a],"float32")},aN={kernelName:Es,backendName:"webgl",kernelFunc:nB};var qi;(function(r){r.Prod="*",r.Sum="+"})(qi||(qi={}));var jc=class{constructor(t,e,o,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===qi.Prod?"1.0":"0.0",i=o?a:`getX(${iN(s,"coords",this.op)})`,p=this.outputShape[this.outputShape.length-1],l="",c="";o?(l=n?`end != ${p-1}`:"end != 0",c=n?"end + 1":"end - 1"):(l=n?`end + pow2 < ${p}`:"end >= pow2",c=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${gt(s)} coords = getOutputCoords();
        int end = ${pN(s,"coords",this.op)};
        float val = ${i};
        int pow2 = int(pow(2.0, index));
        if (${l}) {
          int idx = ${c};
          ${pN(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${iN(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function iN(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function pN(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function Lf(r,t,e,o,n,s){let a=t.shape.length,i=N.getAxesPermutation([o],a),p=t;i!=null&&(p=Bt({inputs:{x:t},backend:e,attrs:{perm:i}}));let l=N.getInnerMostAxes(1,a)[0];if(l!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let c=p.shape[l],u=Yt({inputs:{x:p},backend:e});for(let m=0;m<=Math.ceil(Math.log2(c))-1;m++){let f=new jc(r,p.shape,!1,s),d=[[m]],h=u;u=e.runWebGLProgram(f,[u],u.dtype,d),e.disposeIntermediateTensorInfo(h)}if(n){let m=new jc(r,p.shape,n,s),f=u;u=e.runWebGLProgram(m,[u],u.dtype),e.disposeIntermediateTensorInfo(f)}if(i!=null){let m=N.getUndoAxesPermutation(i),f=Bt({inputs:{x:u},backend:e,attrs:{perm:m}});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),f}return u}function sB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return Lf(qi.Prod,n,e,s,a,i)}var lN={kernelName:vs,backendName:"webgl",kernelFunc:sB};function aB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return Lf(qi.Sum,n,e,s,a,i)}var cN={kernelName:ks,backendName:"webgl",kernelFunc:aB};function iB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let p=e.readSync(n.dataId),l=e.readSync(s.dataId),c=Qm(p,l,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,c)}else if(n.shape.length===2){let p=e.bufferSync(n),l=e.bufferSync(s),c=Jw(p,l,a,i);return e.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var uN={kernelName:$s,backendName:"webgl",kernelFunc:iB};var Mf=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function pB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o,i=n.shape[0],p=a==="NHWC"?n.shape[1]:n.shape[2],l=a==="NHWC"?n.shape[2]:n.shape[3],c=a==="NHWC"?n.shape[3]:n.shape[1],u=p*s,m=l*s,f=c/(s*s),d=a==="NHWC"?[i,u,m,f]:[i,f,u,m],h=new Mf(d,s,a);return e.runWebGLProgram(h,[n],n.dtype)}var mN={kernelName:Rs,backendName:"webgl",kernelFunc:pB};var Kp=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=_t(this.outputShape.length);let a=t.filterHeight,i=t.filterWidth,p=t.outChannels/t.inChannels,l="",c="";o&&(n?l=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?l=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:l=`
          float activation(float x) {
            ${o}
          }
        `,c="result = activation(result);");let u=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${l}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${p};
        int q = d2 - d1 * ${p};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${i}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${u}
        ${c}
        setOutput(result);
      }
    `}};var Xp=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=_t(this.outputShape.length);let a=t.outChannels/t.inChannels,i=t.padInfo.left,p=t.strideWidth,l=t.dilationWidth,c=t.filterHeight,u=t.filterWidth,m=u,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<u;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${c}; r++) {
      `;for(let x=0;x<u;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let b=x*2;if(f+=`
          xC = xCCorner + ${b*l};
          `,p===1){if(b<u&&(i%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }
              `,l===1&&b>0?f+=`
                xC${b} = vec4(xTexelC${b-2}.zw, xTexelC${b}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${b} = vec4(previous.zw, xTexelC${b}.xy);
                  } else {
                    xC${b} = vec4(0.0, 0.0, xTexelC${b}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xC${b} = xTexelC${b};
                `,b+1<u)){let w=i%2===0?y.nearestLargerEven(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${w};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                    xTexelC${b+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${b+1}.zw = vec2(0.0);
                    }
                    xTexelC${b+1}Ready = 1;
                  }
                  `,l>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${b+1} = vec4(previous.zw, xTexelC${b+1}.xy);
                    } else {
                     xC${b+1} = vec4(0.0, 0.0, xTexelC${b+1}.xy);
                    }
                    `:f+=`
                    xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.xy);
                    `):w===1?f+=`
                    xC${b+1} = xTexelC${b};
                    `:f+=`
                    xCOffset = xC + ${w};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                      xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${b+1}.zw = vec2(0.0);
                      }
                      xTexelC${b+1}Ready = 1;
                    }

                    xC${b+1} = xTexelC${b+1};
                    `}}else b<u&&(i%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.0);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
              `,b+1<u&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${b+1} = vec4(xTexelC${b+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(
                  xTexelC${b}.xy, xTexelC${b+1}.xy);
              `,b+1<u&&(f+=`
                  xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
                `)));b<u&&(f+=`
            wTexel = getW(r, ${b}, d1, q);
            dotProd += xC${b} * vec4(wTexel.xz, wTexel.xz);
          `,b+1<u&&(f+=`
              wTexel = getW(r, ${b+1}, d1, q);
              dotProd += xC${b+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let d="",h="";o&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:d=`vec4 activation(vec4 x) {
          ${o}
        }`,h="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${g}
        ${h}
        setOutput(result);
      }
    `}};function lB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p,dimRoundingMode:l}=o,c=p;c==null&&(c=[1,1]),y.assert(N.eitherStridesOrDilationsAreOne(a,c),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${c}'`);let u=N.computeConv2DInfo(n.shape,s.shape,a,c,i,l,!0),m;F().getBool("WEBGL_PACK_DEPTHWISECONV")&&u.strideWidth<=2&&u.outChannels/u.inChannels===1?m=new Xp(u):m=new Kp(u);let f=[[u.padInfo.top,u.padInfo.left],[u.strideHeight,u.strideWidth],[u.dilationHeight,u.dilationWidth],[u.inHeight,u.inWidth]];return e.runWebGLProgram(m,[n,s],"float32",f)}var fN={kernelName:As,backendName:"webgl",kernelFunc:lB};var Bf=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Vf=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=e-1-t.padInfo.top,i=o-1-t.padInfo.left,p=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${p}; dm++) {
              int d2 = d1 * ${p} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function cB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:l,filterShape:c}=o,u=N.computeConv2DInfo(n.shape,c,a,i,p,l,!0),m=new Bf(u);return e.runWebGLProgram(m,[n,s],"float32")}var dN={kernelName:Ds,backendName:"webgl",kernelFunc:cB};function uB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:l,inputShape:c}=o,u=N.computeConv2DInfo(c,s.shape,a,i,p,l,!0),m=new Vf(u);return e.runWebGLProgram(m,[n,s],"float32")}var hN={kernelName:Fs,backendName:"webgl",kernelFunc:uB};var Gf=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function mB(r){let{inputs:t,backend:e}=r,{x:o}=t,n=[...o.shape,...o.shape],s=y.sizeFromShape(o.shape),a=K({inputs:{x:o},backend:e,attrs:{shape:[s]}}),i=new Gf(s),p=e.runWebGLProgram(i,[a],a.dtype),l=K({inputs:{x:p},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(p),l}var gN={kernelName:_s,backendName:"webgl",kernelFunc:mB};var zf=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:o,padInfo:n,strideHeight:s,strideWidth:a,filterHeight:i,filterWidth:p,dilationHeight:l,dilationWidth:c}=t,{top:u,left:m}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${u}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${i}; h++) {
          int hIn = hBeg + h * ${l};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${p}; w++) {
              int wIn = wBeg + w * ${c};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function fB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o,l=N.computeDilation2DInfo(n.shape,s.shape,a,i,"NHWC",p),c,u=new zf(l);c=e.runWebGLProgram(u,[n,s],"float32");let m=K({inputs:{x:c},backend:e,attrs:{shape:l.outShape}});return e.disposeIntermediateTensorInfo(c),m}var xN={kernelName:Os,backendName:"webgl",kernelFunc:fB};function dB(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:p}=N.decodeEinsumEquation(n,s.length);N.checkEinsumDimSizes(a.length,p,s);let{path:l,steps:c}=N.getEinsumComputePath(i,p),u=c.length,m=null,f=a.length,d=[];for(let h=0;h<u;++h){for(let g of c[h]){let{permutationIndices:x,expandDims:b}=N.getEinsumPermutation(f,p[g]),w;N.isIdentityPermutation(x)?w=s[g]:(w=Bt({inputs:{x:s[g]},backend:e,attrs:{perm:x}}),d.push(w));let S=w.shape.slice();for(let k=0;k<b.length;++k)S.splice(b[k],0,1);y.arraysEqual(w.shape,S)||(w=K({inputs:{x:w},backend:e,attrs:{shape:S}}),d.push(w)),m===null?m=w:(m=Kc({inputs:{a:w,b:m},backend:e}),d.push(m))}h<u-1&&(l[h]>=0&&(m=Wi({inputs:{x:m},backend:e,attrs:{axis:l[h]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let h of d)h!==m&&e.disposeIntermediateTensorInfo(h);return m}var yN={kernelName:Ps,backendName:"webgl",kernelFunc:dB};var hB="return (x >= 0.0) ? x : (exp(x) - 1.0);",gB=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,xB=st({opSnippet:hB,packedOpSnippet:gB}),bN={kernelName:"Elu",backendName:"webgl",kernelFunc:xB};var yB="return (b >= 1.0) ? a : a * (b + 1.0);",bB=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,CB=r=>{let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=F().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Tr(bB,o.shape,n.shape):new sr(yB,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],o.dtype)},CN={kernelName:il,backendName:"webgl",kernelFunc:CB};var TB=`
  return vec4(equal(a, b));
`,wB="return float(a == b);",SB=Ft({opSnippet:wB,packedOpSnippet:TB,dtype:"bool",cpuKernelImpl:oS}),TN={kernelName:rn,backendName:"webgl",kernelFunc:SB};var IB=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${N.ERF_P};
  float a1 = ${N.ERF_A1};
  float a2 = ${N.ERF_A2};
  float a3 = ${N.ERF_A3};
  float a4 = ${N.ERF_A4};
  float a5 = ${N.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,NB=st({opSnippet:IB}),wN={kernelName:"Erf",backendName:"webgl",kernelFunc:NB};var vB=wr+`
  return exp(x);
`,kB=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,fy=st({opSnippet:vB,packedOpSnippet:kB,cpuKernelImpl:nS,dtype:"float32"}),SN={kernelName:"Exp",backendName:"webgl",kernelFunc:fy};function Wf(r){let{inputs:t,attrs:e,backend:o}=r,{dim:n}=e,{input:s}=t,a=s.shape.length,i=s.shape.slice(),p=n;return n<0&&(y.assert(-(a+1)<=n,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+n+1),i.splice(p,0,1),K({inputs:{x:s},backend:o,attrs:{shape:i}})}var IN={kernelName:Vs,backendName:"webgl",kernelFunc:Wf};var NN="return exp(x) - 1.0;",EB=st({opSnippet:NN,packedOpSnippet:NN,cpuKernelImpl:sS}),vN={kernelName:on,backendName:"webgl",kernelFunc:EB};var Yc=class{constructor(t,e,o){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=o?`${n}.0`:"1.0",i;if(t==="real")i="return real * expR - imag * expI;";else if(t==="imag")i="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${i}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function Uf(r,t,e){let o=e.texData.get(r.dataId),n=y.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=n/s,i=K({inputs:{x:r},backend:e,attrs:{shape:[a,s]}}),p=i.shape,l=new Yc("real",p,t),c=new Yc("imag",p,t),u=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:p},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:p}],m=e.runWebGLProgram(l,u,"float32"),f=e.runWebGLProgram(c,u,"float32"),d=Be({inputs:{real:m,imag:f},backend:e});e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f);let h=K({inputs:{x:d},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(d),h}function $B(r){let{inputs:t,backend:e}=r,{input:o}=t;return Uf(o,!1,e)}var kN={kernelName:"FFT",backendName:"webgl",kernelFunc:$B};var Hf=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Lo(r){let{backend:t,attrs:e}=r,{shape:o,value:n}=e,{dtype:s}=e;if(s=s||y.inferDtype(n),s==="string"){let a=y.getArrayFromDType(s,y.sizeFromShape(o));return a.fill(n),t.makeTensorInfo(o,s,a)}else{let a=new Hf(o,n),i=[[n]];return t.runWebGLProgram(a,[],s,i)}}var EN={kernelName:Gs,backendName:"webgl",kernelFunc:Lo};var qf=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var $N={kernelName:zs,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,o=t,n=new qf(e.shape);return o.runWebGLProgram(n,[e],e.dtype)}};var RN="return floor(x);",RB=st({opSnippet:RN,packedOpSnippet:RN,cpuKernelImpl:aS}),AN={kernelName:nn,backendName:"webgl",kernelFunc:RB};var AB=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,DB=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,FB=Ft({opSnippet:AB,packedOpSnippet:DB,dtype:"int32"}),DN={kernelName:sn,backendName:"webgl",kernelFunc:FB};var Kf=class{constructor(t){this.variableNames=["A"];let e=zt(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var Xf=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=zt(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}};var FN={kernelName:pp,backendName:"webgl",kernelFunc:_B},jp,dy=F().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function _B(r){let{inputs:t,backend:e,attrs:o}=r,{pixels:n}=t,{numChannels:s}=o,a=typeof HTMLVideoElement!="undefined"&&n instanceof HTMLVideoElement,i=typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement,[p,l]=a?[n.videoWidth,n.videoHeight]:[n.width,n.height],c=[l,p],u=[l,p,s];if(i||a){let h=F().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(jp==null||h!==dy)&&(dy=h,jp=document.createElement("canvas").getContext("2d",{willReadFrequently:dy})),jp.canvas.width=p,jp.canvas.height=l,jp.drawImage(n,0,0,p,l),n=jp.canvas}let m=e.makeTensorInfo(c,"int32");e.texData.get(m.dataId).usage=we.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(m.dataId),n);let f=F().getBool("WEBGL_PACK")?new Xf(u):new Kf(u),d=e.runWebGLProgram(f,[m],"int32");return e.disposeData(m.dataId),d}function OB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,h=N.convertConv2DDataFormat(c),g=N.computeConv2DInfo(n.shape,s.shape,p,u,l,m,!1,h),x,b=[],w=a!=null,S=i!=null,k=f==="leakyrelu",$=()=>{let D=[n,s],_=(O,L)=>{if(L==="NCHW"&&O.shape.length===1&&O.shape[0]!==1){let M=K({inputs:{x:O},backend:e,attrs:{shape:[O.shape[0],1,1]}});return b.push(M),M}return O};if(w&&D.push(_(a,c)),S&&D.push(_(i,c)),k){let O=e.makeTensorInfo([],"float32",y.createScalarValue(d,"float32"));D.push(O),b.push(O)}return D};if(g.filterHeight===1&&g.filterWidth===1&&g.dilationHeight===1&&g.dilationWidth===1&&g.strideHeight===1&&g.strideWidth===1&&(g.padInfo.type==="SAME"||g.padInfo.type==="VALID"))x=Rf({x:n,filter:s,convInfo:g,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else if(g.strideWidth<=2&&h==="channelsLast"&&F().getBool("WEBGL_EXP_CONV")){let D=f?Oo(f,!0):null,_=new qp(g,w,D,S,k),O=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],L=$();x=e.runWebGLProgram(_,L,"float32",O)}else if(F().getBool("WEBGL_CONV_IM2COL"))x=Af({x:n,filter:s,convInfo:g,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else{let D=f?Oo(f,!1):null,_=new Hp(g,w,D,S,k),O=$();x=e.runWebGLProgram(_,O,"float32")}let A=K({inputs:{x},backend:e,attrs:{shape:g.outShape}});return b.push(x),b.forEach(D=>e.disposeIntermediateTensorInfo(D)),A}var _N={kernelName:Ln,backendName:"webgl",kernelFunc:OB};function PB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:l,dilations:c,dimRoundingMode:u,activation:m,leakyreluAlpha:f}=o,d=[],h=c;h==null&&(h=[1,1]),y.assert(N.eitherStridesOrDilationsAreOne(p,h),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${p} and dilations '${h}'`);let g=N.computeConv2DInfo(n.shape,s.shape,p,h,l,u,!0),x=F().getBool("WEBGL_PACK_DEPTHWISECONV")&&g.strideWidth<=2&&g.outChannels/g.inChannels===1,b=m?Oo(m,x):null,w=[n,s],S=a!=null,k=i!=null,$=m==="leakyrelu";if(S&&w.push(a),k&&w.push(i),$){let O=e.makeTensorInfo([],"float32",y.createScalarValue(f,"float32"));w.push(O),d.push(O)}let A;x?A=new Xp(g,S,b,k,$):A=new Kp(g,S,b,k,$);let D=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],_=e.runWebGLProgram(A,w,"float32",D);return d.forEach(O=>e.disposeIntermediateTensorInfo(O)),_}var ON={kernelName:Mn,backendName:"webgl",kernelFunc:PB};var jf=class{constructor(t,e,o,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=gt(o.length),a=`
    int index;`;for(let i=0;i<this.sliceDim;i++)a+=`
          index = round(getIndices(coords[0], ${i}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[i]};
          flattenIndex += index * ${this.strides[i]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function LB(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=n.shape,a=s[s.length-1],i=y.sizeFromShape(o.shape),[p,l,c,u]=N.prepareAndValidate(o,n),m=K({inputs:{x:n},backend:e,attrs:{shape:[l,a]}}),f=K({inputs:{x:o},backend:e,attrs:{shape:[y.sizeFromShape(o.shape)/c,c]}});if(e.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let x=e.readSync(n.dataId),b=e.bufferSync(o),w=iS(x,b,o.dtype,l,a,c,u,o.shape,i);return e.makeTensorInfo(p,o.dtype,w.values)}let d=new jf(a,u,[l,c],o.shape),h=e.runWebGLProgram(d,[f,m],f.dtype),g=K({inputs:{x:h},backend:e,attrs:{shape:p}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),g}var PN={kernelName:Hs,backendName:"webgl",kernelFunc:LB};var Yf=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let o=gt(this.rank),n=MB(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function MB(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${e[n]}`);return o.join()}function hy(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o,p=y.parseAxisParam(a,n.shape)[0];if(F().get("DEBUG")){let b=e.readSync(s.dataId),w=n.shape[p];for(let S=0;S<b.length;++S){let k=b[S];y.assert(k<=w-1&&k>=0,()=>`GatherV2: the index value ${k} is not in [0, ${w-1}]`)}}let l=N.segment_util.collectGatherOpShapeInfo(n,s,p,i),c=y.sizeFromShape(s.shape),u=[],m=K({inputs:{x:n},backend:e,attrs:{shape:[l.batchSize,l.outerSize,l.dimSize,l.sliceSize]}}),f=K({inputs:{x:s},backend:e,attrs:{shape:[l.batchSize,c/l.batchSize]}});u.push(m),u.push(f);let d=[l.batchSize,l.outerSize,c/l.batchSize,l.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let b=e.bufferSync(f),w=e.bufferSync(m),S=pS(w,b,d);return u.forEach(k=>e.disposeIntermediateTensorInfo(k)),e.makeTensorInfo(l.outputShape,S.dtype,S.values)}let h=new Yf(m.shape,d),g=e.runWebGLProgram(h,[m,f],m.dtype);u.push(g);let x=K({inputs:{x:g},backend:e,attrs:{shape:l.outputShape}});return u.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}var LN={kernelName:Us,backendName:"webgl",kernelFunc:hy};var BB="return float(a > b);",VB=`
  return vec4(greaterThan(a, b));
`,GB=Ft({opSnippet:BB,packedOpSnippet:VB,cpuKernelImpl:lS,dtype:"bool"}),MN={kernelName:an,backendName:"webgl",kernelFunc:GB};var zB="return float(a >= b);",WB=`
  return vec4(greaterThanEqual(a, b));
`,UB=Ft({opSnippet:zB,packedOpSnippet:WB,dtype:"bool",cpuKernelImpl:cS}),BN={kernelName:pn,backendName:"webgl",kernelFunc:UB};function HB(r){let{inputs:t,backend:e}=r,{input:o}=t;return Uf(o,!0,e)}var VN={kernelName:qs,backendName:"webgl",kernelFunc:HB};var qB="return float(!isnan(x) && !isinf(x));",KB=st({opSnippet:qB,dtype:"bool"}),GN={kernelName:ln,backendName:"webgl",kernelFunc:KB};var XB="return float(isinf(x));",jB=st({opSnippet:XB,dtype:"bool"}),zN={kernelName:cn,backendName:"webgl",kernelFunc:jB};var YB="return float(isnan(x));",ZB=st({opSnippet:YB,dtype:"bool"}),WN={kernelName:un,backendName:"webgl",kernelFunc:ZB};var QB="return float(a < b);",JB=`
  return vec4(lessThan(a, b));
`,tV=Ft({opSnippet:QB,packedOpSnippet:JB,cpuKernelImpl:uS,dtype:"bool"}),UN={kernelName:mn,backendName:"webgl",kernelFunc:tV};var eV="return float(a <= b);",rV=`
  return vec4(lessThanEqual(a, b));
`,oV=Ft({opSnippet:eV,packedOpSnippet:rV,cpuKernelImpl:mS,dtype:"bool"}),HN={kernelName:fn,backendName:"webgl",kernelFunc:oV};function nV(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=fS(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var qN={kernelName:js,backendName:"webgl",kernelFunc:nV};var sV=wr+`
  return x < 0.0 ? 0./0. : log(x);
`,aV=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,iV=st({opSnippet:sV,packedOpSnippet:aV,cpuKernelImpl:dS}),KN={kernelName:"Log",backendName:"webgl",kernelFunc:iV};var pV=wr+`
  return log(1.0 + x);
`,lV=st({opSnippet:pV}),XN={kernelName:dn,backendName:"webgl",kernelFunc:lV};var cV="return float(a >= 1.0 && b >= 1.0);",uV=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,mV=Ft({opSnippet:cV,packedOpSnippet:uV,dtype:"bool"}),jN={kernelName:hn,backendName:"webgl",kernelFunc:mV};var fV="return float(!(x >= 1.0));",dV=st({opSnippet:fV}),YN={kernelName:gn,backendName:"webgl",kernelFunc:dV};var hV="return float(a >= 1.0 || b >= 1.0);",gV=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,xV=Ft({opSnippet:hV,packedOpSnippet:gV,dtype:"bool"}),ZN={kernelName:xn,backendName:"webgl",kernelFunc:xV};var Zf=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[];let a=e,i=t[3]-1;this.outputShape=t;let p,l=`float(${o}) + float(${n}) * sum`;s===.5?p=`inversesqrt(${l})`:s===1?p=`1.0/(${l})`:p=`exp(log(${l}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${a}; j <= ${a}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${i}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${p};
        setOutput(val);
      }
    `}};var Qf=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=e,i=t[3]-1;this.outputShape=t;let p,l=`float(${o}) + float(${n}) * sum`;s===.5?p=`inversesqrt(${l})`:s===1?p=`1.0/(${l})`:p=`exp(log(${l}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${a};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${a}; j <= ${a}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${i}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${p};
        setOutput(result);
      }
    `}};var yV=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o,l=F().getBool("WEBGL_PACK_NORMALIZATION")?new Qf(n.shape,s,a,i,p):new Zf(n.shape,s,a,i,p);return e.runWebGLProgram(l,[n],n.dtype)},QN={kernelName:"LRN",backendName:"webgl",kernelFunc:yV};var Jf=class{constructor(t,e,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b ,r ,c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var bV=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:l,beta:c}=o,u=new Jf(n.shape,i,p,l,c);return e.runWebGLProgram(u,[n,s,a],n.dtype)},JN={kernelName:pl,backendName:"webgl",kernelFunc:bV};function t1(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=K({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),p=je(i,r.dtype,"max",o),l=K({inputs:{x:p},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(p),l}function gy(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),l=p,c=N.getAxesPermutation(l,i),u=c!=null,m=e.shouldExecuteOnCPU([n]),f=n;if(u){if(m){let w=e.texData.get(f.dataId).values,S=new Array(i);for(let A=0;A<S.length;A++)S[A]=n.shape[c[A]];let k=Gi(w,n.shape,n.dtype,c,S);f=e.makeTensorInfo(S,n.dtype);let $=e.texData.get(f.dataId);$.values=k}else f=es(n,c,e);l=N.getInnerMostAxes(l.length,i)}N.assertAxesAreInnerMostDims("max",l,i);let[d,h]=N.computeOutAndReduceShapes(f.shape,l),g=d;a&&(g=N.expandShapeToKeepDim(d,p));let x;if(m){let w=e.texData.get(f.dataId).values,S=hS(w,y.sizeFromShape(h),g,n.dtype);x=e.makeTensorInfo(g,n.dtype);let k=e.texData.get(x.dataId);k.values=S}else x=t1(f,h,g,e);return u&&e.disposeIntermediateTensorInfo(f),x}var e1={kernelName:"Max",backendName:"webgl",kernelFunc:gy};var CV=zp+`
  return max(a, b);
`,TV=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+lo+`
  return result;
`,wV=Ft({opSnippet:CV,packedOpSnippet:TV,cpuKernelImpl:gS}),r1={kernelName:yn,backendName:"webgl",kernelFunc:wV};function SV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;io(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,l=1;y.assert(N.eitherStridesOrDilationsAreOne(a,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=N.computePool2DInfo(n.shape,s,a,l,i,p);if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))return Yt({inputs:{x:n},backend:e});let u=new Vr(c,"max",!1);return e.runWebGLProgram(u,[n],n.dtype)}var o1={kernelName:Zs,backendName:"webgl",kernelFunc:SV};function IV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dataFormat:p,dimRoundingMode:l}=o,c=[1,1,1],u=N.computePool3DInfo(n.shape,s,a,c,i,l,p),m=new rs(u,"max",!1);return e.runWebGLProgram(m,[n],n.dtype)}var n1={kernelName:Qs,backendName:"webgl",kernelFunc:IV};var td=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,a=t.effectiveFilterWidth,i=s-1-t.padInfo.top,p=a-1-t.padInfo.left,l=s*a-1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${l} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},ed=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,a=t.dilationHeight,i=t.dilationWidth,p=t.effectiveFilterDepth,l=t.effectiveFilterHeight,c=t.effectiveFilterWidth,u=p-1-t.padInfo.front,m=l-1-t.padInfo.top,f=c-1-t.padInfo.left,d=p*l*c-1;this.userCode=`
      const ivec3 pads = ivec3(${u}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${l};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${c};
                wC += ${i}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${l} * ${c} +
                  wR * ${c} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function NV(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:p,pad:l,dimRoundingMode:c}=o,u=[1,1,1],m=N.computePool3DInfo(a.shape,i,p,u,l,c),f=new rs(m,"max",!0),d=e.runWebGLProgram(f,[a],a.dtype),h=new ed(m),g=e.runWebGLProgram(h,[n,d],a.dtype);return e.disposeIntermediateTensorInfo(d),g}var s1={kernelName:cl,backendName:"webgl",kernelFunc:NV};function vV(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;io([s,a],"maxPoolGrad");let{filterSize:p,strides:l,pad:c,dimRoundingMode:u}=o,m=N.computePool2DInfo(i.shape,p,l,1,c,u),f=!0,d=new Vr(m,"max",f),h=e.runWebGLProgram(d,[i],i.dtype),g=new td(m),x=e.runWebGLProgram(g,[n,h],i.dtype);return e.disposeIntermediateTensorInfo(h),x}var a1={kernelName:ll,backendName:"webgl",kernelFunc:vV};function i1(r,t,e,o){let n=new Vr(e,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new Vr(e,"max",!0,!0,t);let a=o.runWebGLProgram(n,[r],"float32");return[s,a]}var p1={kernelName:Js,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,p=e;y.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let l=[1,1];y.assert(N.eitherStridesOrDilationsAreOne(s,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${l}'`);let c=N.computePool2DInfo(o.shape,n,s,l,a),[u,m]=i1(o,i,c,p);return[u,m]}};function l1(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=K({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),p=je(i,"float32","mean",o),l=K({inputs:{x:p},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(p),l}var c1={kernelName:ta,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{keepDims:n,axis:s}=t,a=e,i=o.shape.length,p=y.parseAxisParam(s,o.shape),l=p,c=N.getAxesPermutation(l,i),u=c!=null,m=a.shouldExecuteOnCPU([o]),f=[],d=o;if(u){if(m){let S=a.texData.get(d.dataId).values,k=new Array(i);for(let D=0;D<k.length;D++)k[D]=o.shape[c[D]];let $=Gi(S,o.shape,o.dtype,c,k);d=a.makeTensorInfo(k,o.dtype);let A=a.texData.get(d.dataId);A.values=$}else d=es(o,c,a);f.push(d),l=N.getInnerMostAxes(l.length,i)}N.assertAxesAreInnerMostDims("sum",l,i);let[h,g]=N.computeOutAndReduceShapes(d.shape,l),x=h;n&&(x=N.expandShapeToKeepDim(h,p));let b=l1(d,g,x,a);for(let w of f)a.disposeIntermediateTensorInfo(w);return b}};function kV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),l=p,c=N.getAxesPermutation(l,i),u=n;c!=null&&(u=Bt({inputs:{x:n},backend:e,attrs:{perm:c}}),l=N.getInnerMostAxes(l.length,n.shape.length)),N.assertAxesAreInnerMostDims("min",l,i);let[m,f]=N.computeOutAndReduceShapes(u.shape,l),d=y.sizeFromShape(f),h=K({inputs:{x:u},backend:e,attrs:{shape:[-1,d]}}),g=je(h,h.dtype,"min",e),x;if(a){let b=N.expandShapeToKeepDim(m,p);x=K({inputs:{x:g},backend:e,attrs:{shape:b}})}else x=K({inputs:{x:g},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),c!=null&&e.disposeIntermediateTensorInfo(u),x}var u1={kernelName:"Min",backendName:"webgl",kernelFunc:kV};var EV=zp+`
  return min(a, b);
`,$V=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+lo+`
  return result;
`,RV=Ft({opSnippet:EV,packedOpSnippet:$V,cpuKernelImpl:xS}),m1={kernelName:bn,backendName:"webgl",kernelFunc:RV};var rd=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=e.map((c,u)=>c[0]+t[u]+c[1]);let n=t.length,s=gt(n),a=e.map(c=>c[0]).join(","),i=e.map((c,u)=>c[0]+t[u]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),l=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${l};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${l};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${l};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${l};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${p}));
      }
    `}};var od=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((d,h)=>d[0]+t[h]+d[1]);let n=t.length,s=gt(n),a=e.map(d=>d[0]).join(","),i=e.map((d,h)=>d[0]+t[h]).join(","),p=jt("rc",n),l=jt("source",n),c=`${p[n-1]} < ${this.outputShape[n-1]}`,u=n===1?"source":`vec2(${l.slice(-2).join()})`,m=o==="reflect"?0:1,f="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${l.join()}), ${u});
        ${p[n-1]} += 1;
        if(${c}) {
          ${d}
          result[1] = getChannel(getX(${l.join()}), ${u});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${l.join()}), ${u});
        ${p[n-1]} += 1;
        if(${c}) {
          ${d}
          result[1] = getChannel(getX(${l.join()}), ${u});
        }
        rc = outputLoc;
        ${p[n-2]} += 1;
        if(${p[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${l.join()}), ${u});
          ${p[n-1]} += 1;
          if(${c}) {
            ${d}
            result[3] = getChannel(getX(${l.join()}), ${u});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var AV=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{paddings:n,mode:s}=e,a=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new od(o.shape,n,s):new rd(o.shape,n,s);return t.runWebGLProgram(a,[o],o.dtype)},f1={kernelName:ea,backendName:"webgl",kernelFunc:AV};var DV=`if (b == 0.0) return NAN;
  return mod(a, b);`,FV=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+lo+`
  return result;
`,_V=Ft({opSnippet:DV,packedOpSnippet:FV}),d1={kernelName:"Mod",backendName:"webgl",kernelFunc:_V};var nd=class{constructor(t,e,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}};var OV=`
if (a == b) {
  return 1.0;
};
return a / b;`,PV=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,xy=Ft({opSnippet:OV,packedOpSnippet:PV,checkOutOfBounds:!0}),h1={kernelName:en,backendName:"webgl",kernelFunc:xy};var g1="return a - b;",yy=Ft({opSnippet:g1,packedOpSnippet:g1,supportsComplex:!0,cpuKernelImpl:PS}),x1={kernelName:"Sub",backendName:"webgl",kernelFunc:yy};function by(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=y.parseAxisParam([s],n.shape),i=gy({inputs:{x:n},backend:e,attrs:{reductionIndices:a,keepDims:!1}}),p=N.expandShapeToKeepDim(i.shape,a),l=K({inputs:{x:i},backend:e,attrs:{shape:p}}),c=yy({inputs:{a:n,b:l},backend:e}),u=fy({inputs:{x:c},backend:e}),m=Wi({inputs:{x:u},backend:e,attrs:{axis:a,keepDims:!1}}),f=K({inputs:{x:m},backend:e,attrs:{shape:p}}),d=xy({inputs:{a:u,b:f},backend:e});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}var y1={kernelName:$a,backendName:"webgl",kernelFunc:by};function LV(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o,p=i?n:by({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),l=p.shape[0],c=p.shape[1],u=new nd(l,c,s),m=[[a]],f=e.runWebGLProgram(u,[p],"int32",m);return i||e.disposeIntermediateTensorInfo(p),f}var b1={kernelName:oa,backendName:"webgl",kernelFunc:LV};var MV=se+`
  return -x;
`,BV=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function VV(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])){let s=e.texData.get(o.dataId),[a,i]=bS(s.values,o.shape,o.dtype);return e.makeTensorInfo(i,o.dtype,a)}let n;return F().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new nr(o.shape,BV):n=new ke(o.shape,MV),e.runWebGLProgram(n,[o],o.dtype)}var C1={kernelName:"Neg",backendName:"webgl",kernelFunc:VV};var GV=he.nonMaxSuppressionV3Impl;function zV(r){N.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p}=o,l=e.readSync(n.dataId),c=e.readSync(s.dataId),{selectedIndices:u}=GV(l,c,a,i,p);return e.makeTensorInfo([u.length],"int32",new Int32Array(u))}var T1={kernelName:na,backendName:"webgl",kernelFunc:zV};var WV=he.nonMaxSuppressionV4Impl;function UV(r){N.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:l}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=WV(c,u,a,i,p,l);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var w1={kernelName:sa,backendName:"webgl",kernelFunc:UV};var HV=he.nonMaxSuppressionV5Impl;function qV(r){N.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,softNmsSigma:l}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),m=a,f=i,d=p,h=l,{selectedIndices:g,selectedScores:x}=HV(c,u,m,f,d,h);return[e.makeTensorInfo([g.length],"int32",new Int32Array(g)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var S1={kernelName:aa,backendName:"webgl",kernelFunc:qV};var sd=class{constructor(t,e,o,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var KV=r=>{let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o,l=y.sizeFromShape(n.shape),c=new sd(l,a,i,p),u=K({inputs:{x:n},backend:e,attrs:{shape:[l]}}),m=e.runWebGLProgram(c,[u],s);e.disposeIntermediateTensorInfo(u);let f=[...n.shape,a],d=K({inputs:{x:m},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(m),d},I1={kernelName:pa,backendName:"webgl",kernelFunc:KV};function Zc(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="complex64"){let n=Po({inputs:{input:o},backend:e}),s=Zc({inputs:{x:n},backend:e}),a=Hi({inputs:{input:o},backend:e}),i=Zc({inputs:{x:a},backend:e}),p=Be({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return Lo({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:e})}var N1={kernelName:qa,backendName:"webgl",kernelFunc:Zc};function v1(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=Po({inputs:{input:o},backend:e}),s=v1({inputs:{x:n},backend:e}),a=Hi({inputs:{input:o},backend:e}),i=Zc({inputs:{x:a},backend:e}),p=Be({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return Lo({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:e})}var k1={kernelName:ia,backendName:"webgl",kernelFunc:v1};function XV(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Wf({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(c=>{y.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(c=>{let u=Wf({inputs:{input:c},backend:e,attrs:{dim:n}});return i.push(u),u}),l=my({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(c=>e.disposeIntermediateTensorInfo(c)),l}var E1={kernelName:la,backendName:"webgl",kernelFunc:XV};var ad=class{constructor(t,e,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((l,c)=>l[0]+t[c]+l[1]);let n=t.length,s=gt(n),a=e.map(l=>l[0]).join(","),i=e.map((l,c)=>l[0]+t[c]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${p}));
        }
      }
    `}};var id=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((h,g)=>h[0]+t[g]+h[1]);let n=t.length,s=gt(n),a=e.map(h=>h[0]).join(","),i=e.map((h,g)=>h[0]+t[g]).join(","),p=jt("rc",n),l=jt("source",n),c=`${p[n-1]} < ${this.outputShape[n-1]}`,u=n===1?"source":`vec2(${l.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${p[n-1]} += 1;
       if(${c}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${p[n-2]} += 1;
       if(${p[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${p[n-1]} += 1;
         if(${c}) {`],f=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let h=0,g=n===1?2:4;h<g;h++)d+=`
        ${m[h]}
        if (${f}) {
          result[${h}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${h}] = getChannel(getX(${l.join()}), ${u});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var Cy=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;if(y.sizeFromShape(n.shape)===0){let l=s.map((c,u)=>c[0]+n.shape[u]+c[1]);return Lo({backend:e,attrs:{shape:l,value:a,dtype:n.dtype}})}let i=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new id(n.shape,s,a):new ad(n.shape,s,a),p=[[a]];return e.runWebGLProgram(i,[n],n.dtype,p)},$1={kernelName:ca,backendName:"webgl",kernelFunc:Cy};var jV=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,YV=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+lo+`
  return result;
`,ZV=Ft({opSnippet:jV,packedOpSnippet:YV}),R1={kernelName:"Pow",backendName:"webgl",kernelFunc:ZV};function QV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=[],l=y.parseAxisParam(s,n.shape),c=l,u=N.getAxesPermutation(c,i),m=n;u!=null&&(m=Bt({inputs:{x:n},backend:e,attrs:{perm:u}}),c=N.getInnerMostAxes(c.length,i),p.push(m)),N.assertAxesAreInnerMostDims("prod",c,i);let f;if(e.shouldExecuteOnCPU([m])){let d=e.texData.get(m.dataId).values,{outVals:h,outShape:g,outDtype:x}=TS(m.shape,m.dtype,d,c);f=e.makeTensorInfo(g,x,h)}else{let[d,h]=N.computeOutAndReduceShapes(m.shape,c),g=y.sizeFromShape(h),x=K({inputs:{x:m},backend:e,attrs:{shape:[-1,g]}}),b=Gn(n.dtype),w=je(x,b,"prod",e);f=K({inputs:{x:w},backend:e,attrs:{shape:d}}),p.push(x),p.push(w)}if(a){p.push(f);let d=N.expandShapeToKeepDim(f.shape,l);f=K({inputs:{x:f},backend:e,attrs:{shape:d}})}return p.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var A1={kernelName:fa,backendName:"webgl",kernelFunc:QV};function JV(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,p=n.map(x=>e.readSync(x.dataId)),l=n.map(x=>x.shape),c=e.readSync(s.dataId),u=e.readSync(a.dataId),[m,f,d]=wS(p,l,c,s.shape,s.dtype,u,a.shape,i),h=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),g=e.makeTensorInfo(d,s.dtype,f);return h.concat([g])}var D1={kernelName:da,backendName:"webgl",kernelFunc:JV};function tG(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:p}=o,l=e.readSync(n.dataId),c=e.readSync(s.dataId),u=e.readSync(a.dataId),m=i.map(g=>e.readSync(g.dataId)),f=i.map(g=>g.shape),[d,h]=SS(l,n.shape,c,s.shape,s.dtype,u,a.shape,m,f,p);return e.makeTensorInfo(d,s.dtype,h)}var F1={kernelName:ha,backendName:"webgl",kernelFunc:tG};var Ty=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:a}=e,i=IS(o,n,s,a);return t.makeTensorInfo([i.length],a,i)},_1={kernelName:ga,backendName:"webgl",kernelFunc:Ty};var eG="return 1.0 / x;",rG=st({opSnippet:eG}),O1={kernelName:wn,backendName:"webgl",kernelFunc:rG};var oG=se+`
  return (x < 0.0) ? 0.0 : x;
`,nG=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,sG=st({opSnippet:oG,packedOpSnippet:nG}),P1={kernelName:Sn,backendName:"webgl",kernelFunc:sG};var aG=se+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,iG=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,pG=st({opSnippet:aG,packedOpSnippet:iG}),L1={kernelName:In,backendName:"webgl",kernelFunc:pG};var pd=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,p,l]=t;this.outputShape=[a,e,o,l];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],u=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/u[0]},
          ${c[1]/u[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var ld=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,p,l]=t;this.outputShape=[a,e,o,l];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],u=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/u[0]},
          ${c[1]/u[1]},
          ${c[1]/u[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function lG(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,l]=i,c=F().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new ld(n.shape,p,l,s,a):new pd(n.shape,p,l,s,a);return e.runWebGLProgram(c,[n],"float32")}var M1={kernelName:Ca,backendName:"webgl",kernelFunc:lG};var cd=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,p=[o&&a>1?n-1:n,o&&i>1?s-1:s],l=[o&&a>1?a-1:a,o&&i>1?i-1:i],c=p[0]/l[0],u=p[1]/l[1],m=1/c,f=1/u,d=Math.ceil(m)*2+2,h=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${u});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function cG(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new cd(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var B1={kernelName:ml,backendName:"webgl",kernelFunc:cG};var ud=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,p,l]=t;this.outputShape=[a,e,o,l];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],u=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/u[0]},
          ${c[1]/u[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var md=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,p,l]=t;this.outputShape=[a,e,o,l];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],u=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/u[0]},
          ${c[1]/u[1]},
          ${c[1]/u[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function uG(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,l]=i,c=F().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new md(n.shape,p,l,s,a):new ud(n.shape,p,l,s,a);return e.runWebGLProgram(c,[n],n.dtype)}var V1={kernelName:ba,backendName:"webgl",kernelFunc:uG};var fd=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,p=[o&&a>1?n-1:n,o&&i>1?s-1:s],l=[o&&a>1?a-1:a,o&&i>1?i-1:i],c=p[0]/l[0],u=p[1]/l[1],m=1/c,f=1/u,d=Math.ceil(m)*2+2,h=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${u});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float sourceFracRow =
              float(${p[0]}) *
                (float(dyR) / float(${l[0]}));

            float sourceFracCol =
                float(${p[1]}) *
                  (float(dyC) / float(${l[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function mG(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new fd(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var G1={kernelName:ul,backendName:"webgl",kernelFunc:mG};var dd=class{constructor(t,e){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=i=>e.indexOf(i)!==-1&&t[i]!==1?`${t[i]} - coords[${i}] - 1`:`coords[${i}]`,s=t.map((i,p)=>n(p)).join(","),a=gt(o);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var hd=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=jt("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,a=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,i=gt(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${i} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${p(n.slice())};
          if(${s}){
            result.g = ${l(n.slice())};
          }
          if(${a}) {
            result.b = ${c(n.slice())};
            if(${s}) {
              result.a = ${u(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function p(d){return m(d)}function l(d){return d[o-1]="("+d[o-1]+" + 1)",m(d)}function c(d){return d[o-2]="("+d[o-2]+" + 1)",m(d)}function u(d){return d[o-1]="("+d[o-1]+" + 1)",d[o-2]="("+d[o-2]+" + 1)",m(d)}function m(d){let h=t.map((b,w)=>f(w,d)),g=h.join(","),x=h.slice(-2).join(",");return`getChannel(getX(${g}), vec2(${x}))`}function f(d,h){return e.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${h[d]} - 1`:`${h[d]}`}}};function fG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return Yt({inputs:{x:n},backend:e});let p=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new hd(n.shape,i):new dd(n.shape,i);return e.runWebGLProgram(p,[n],n.dtype)}var z1={kernelName:Ta,backendName:"webgl",kernelFunc:fG};var gd=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var W1={kernelName:Ka,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,p=new gd(o.shape,s),[l,c]=N.getImageCenter(a,o.shape[1],o.shape[2]),u=[[l,c,Math.sin(n),Math.cos(n)]];return i.runWebGLProgram(p,[o],o.dtype,u)}};var dG=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,hG=st({opSnippet:dG}),U1={kernelName:Nn,backendName:"webgl",kernelFunc:hG};var gG="return inversesqrt(x);",xG=st({opSnippet:gG,cpuKernelImpl:NS}),H1={kernelName:vn,backendName:"webgl",kernelFunc:xG};var Yp=class{constructor(t,e,o,n,s,a,i=!0){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let p=gt(s.length),l=gt(a.length),c="";o===1?c="i":o===2&&(c="i, j");let u=`getIndices(${c})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let f=`getUpdates(${m})`,d=e>1?"strides[j]":"strides";this.userCode=`
        ${p} strides = ${p}(${s});

        void main() {
          ${l} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${u});
              flattenedIndex += index * ${d};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${f};
              found = true;
            }
          }
          setOutput(mix(getDefaultValue(), sum, float(found)));
        }
      `}};function yG(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:p,sliceSize:l,strides:c,outputSize:u}=N.calculateShapes(s,n,a),m=[u/l,l];if(u===0)return e.makeTensorInfo(a,n.dtype);let f=K({inputs:{x:n},backend:e,attrs:{shape:[p,i]}}),d=K({inputs:{x:s},backend:e,attrs:{shape:[p,l]}}),h=e.makeTensorInfo([],"float32",new Float32Array([0])),g=new Yp(p,i,f.shape.length,d.shape.length,c,m),x=e.runWebGLProgram(g,[d,f,h],d.dtype),b=K({inputs:{x},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(h),b}var q1={kernelName:wa,backendName:"webgl",kernelFunc:yG};var xd=class{constructor(t,e,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,i=F().getNumber("WEBGL_VERSION")===2?s:a,p=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${i}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${p} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function bG(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=new xd(n.shape[0],n.shape[1],s.shape[1],a),p=[[n.shape[1]]];return e.runWebGLProgram(i,[n,s],"int32",p)}var K1={kernelName:Sa,backendName:"webgl",kernelFunc:bG};var yd=class{constructor(t,e,o){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let i=["resRC.x","resRC.y","resRC.z","resRC.w"],p=[],l=[];for(let c=0;c<e.length;c++)l.push(`${i[c]}`),c<t&&p.push(`${i[c]}`);n=p.join(),s=l.join()}let a=gt(o);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function CG(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,a=new yd(o.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(a,[o,n,s],Zt(n.dtype,s.dtype))}var X1={kernelName:Ia,backendName:"webgl",kernelFunc:CG};var TG=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${N.SELU_SCALEALPHA};
  float scale = ${N.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,wG=st({opSnippet:TG}),j1={kernelName:kn,backendName:"webgl",kernelFunc:wG};var SG=wr+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,IG=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,NG=st({opSnippet:SG,packedOpSnippet:IG,cpuKernelImpl:kS}),Y1={kernelName:Rn,backendName:"webgl",kernelFunc:NG};var vG=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,kG=st({opSnippet:vG}),Z1={kernelName:$n,backendName:"webgl",kernelFunc:kG};var EG=wr+`
  return sin(x);
`,$G=st({opSnippet:EG}),Q1={kernelName:"Sin",backendName:"webgl",kernelFunc:$G};var RG=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,AG=st({opSnippet:RG}),J1={kernelName:En,backendName:"webgl",kernelFunc:AG};var DG=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,FG=st({opSnippet:DG}),tv={kernelName:An,backendName:"webgl",kernelFunc:FG};var _G=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;y.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((x,b)=>x*b),p=[[0,0]];p.push(...a);for(let x=1+s.length;x<n.shape.length;++x)p.push([0,0]);let l=[],c=Cy({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),u=N.getReshaped(c.shape,s,i,!1),m=N.getPermuted(u.length,s.length,!1),f=N.getReshapedPermuted(c.shape,s,i,!1),d=K({inputs:{x:c},backend:e,attrs:{shape:u}}),h=Bt({inputs:{x:d},backend:e,attrs:{perm:m}}),g=K({inputs:{x:h},backend:e,attrs:{shape:f}});return l.push(c),l.push(d),l.push(h),l.forEach(x=>e.disposeIntermediateTensorInfo(x)),g},ev={kernelName:ka,backendName:"webgl",kernelFunc:_G};function OG(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.readSync(o.dataId),p=e.readSync(n.dataId),l=e.readSync(s.dataId),c=e.readSync(a.dataId)[0],[u,m,f,d,h]=$S(i,o.shape,o.dtype,p,n.dtype,l,c);return[e.makeTensorInfo(m,o.dtype,u),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(g=>Number(g)))),e.makeTensorInfo([h.length],o.dtype,new Int32Array(h))]}var rv={kernelName:Ra,backendName:"webgl",kernelFunc:OG};function PG(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.readSync(n.dataId)),i=e.readSync(o.dataId),p=Array.from(e.readSync(s.dataId)),[l,c,u]=RS(i,o.shape,o.dtype,a,p);return[e.makeTensorInfo(c,o.dtype,l),e.makeTensorInfo([u.length],s.dtype,new Int32Array(u))]}var ov={kernelName:Aa,backendName:"webgl",kernelFunc:PG};function LG(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[l,c]=tf(a,o.shape,o.dtype,i,p,!0);return e.makeTensorInfo(c,o.dtype,l)}var nv={kernelName:Da,backendName:"webgl",kernelFunc:LG};function MG(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[l,c]=tf(a,o.shape,o.dtype,i,p);return e.makeTensorInfo(c,o.dtype,l)}var sv={kernelName:Fa,backendName:"webgl",kernelFunc:MG};function BG(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:p,numUpdates:l,sliceSize:c,strides:u,outputSize:m}=N.calculateShapes(s,n,i),f=!1;if(s.dtype==="string"){let x=e.bufferSync(n),b=e.bufferSync(s),w=y.decodeString(e.readSync(a.dataId)[0]),S=vS(x,b,i,m,c,l,p,u,w,f);return e.makeTensorInfo(i,S.dtype,S.values)}let d=new Yp(l,p,n.shape.length,s.shape.length,u,[m,1],f),h=e.runWebGLProgram(d,[s,n,a],s.dtype),g=K({inputs:{x:h},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(h),g}var av={kernelName:_a,backendName:"webgl",kernelFunc:BG};function VG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],p=N.prepareSplitSize(n,s,i),l=n.shape.length,c=new Array(l).fill(0),u=n.shape.slice();return p.map(m=>{let f=[...u];f[i]=m;let d=Gr({inputs:{x:n},backend:e,attrs:{begin:c,size:f}});return c[i]+=m,d})}var iv={kernelName:Ea,backendName:"webgl",kernelFunc:VG};var pv="return sqrt(x);",GG=st({opSnippet:pv,packedOpSnippet:pv,cpuKernelImpl:AS}),lv={kernelName:Dn,backendName:"webgl",kernelFunc:GG};var zG="return x * x;",WG=st({opSnippet:zG}),cv={kernelName:fl,backendName:"webgl",kernelFunc:WG};var uv="return (a - b) * (a - b);",UG=Ft({opSnippet:uv,packedOpSnippet:uv}),mv={kernelName:Fn,backendName:"webgl",kernelFunc:UG};function HG({inputs:r,attrs:t,backend:e}){let{x:o}=r,n=se+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new ke(o.shape,n);return e.runWebGLProgram(s,[o],o.dtype)}var fv={kernelName:On,backendName:"webgl",kernelFunc:HG};var bd=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=gt(o.length),a=gt(o.length),i="";if(n===1)i="coords * strides + begin";else{let p=0;i=o.map((l,c)=>(p++,o.length===1?`coords * strides[${c}] + begin[${c}]`:`coords[${p-1}] * strides[${c}] + begin[${c}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${i}));
      }
    `}};function qG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:p,endMask:l,ellipsisMask:c,newAxisMask:u,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:b,end:w,strides:S}=ie.sliceInfo(n.shape,s,a,i,p,l,c,u,m),k;if(h)k=K({inputs:{x:n},backend:e,attrs:{shape:d}});else if(g||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let A=ie.computeOutShape(b,w,S),D=Gr({inputs:{x:n},backend:e,attrs:{begin:b,size:A}});k=K({inputs:{x:D},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(D)}else if(e.shouldExecuteOnCPU([n])){let D=e.readSync(n.dataId),_=rt(n.shape,n.dtype,D),O=DS(f,_,S,b);k=e.makeTensorInfo(d,n.dtype,O.values)}else{let D=new bd(b,S,f);k=e.runWebGLProgram(D,[n],n.dtype)}let $=K({inputs:{x:k},backend:e,attrs:{shape:d}});return e.disposeIntermediateTensorInfo(k),$}var dv={kernelName:Oa,backendName:"webgl",kernelFunc:qG};function KG(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:p,preserveShortSequences:l}=o,{data:c,dataSplits:u}=t,m=e.readSync(c.dataId),f=e.readSync(u.dataId),[d,h]=FS(m,f,n,s,a,i,p,l);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(u.shape,"int32",h)]}var hv={kernelName:Pa,backendName:"webgl",kernelFunc:KG};function XG(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.readSync(s.dataId),p=e.readSync(a.dataId)[0],[l,c,u]=_S(i,p,n),m=c.length;return[e.makeTensorInfo([m,2],"int32",l),e.makeTensorInfo([m],"string",c),e.makeTensorInfo([2],"int32",new Int32Array(u))]}var gv={kernelName:La,backendName:"webgl",kernelFunc:XG};function jG(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.readSync(s.dataId),i=OS(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var xv={kernelName:Ma,backendName:"webgl",kernelFunc:jG};var YG="return tan(x);",ZG=st({opSnippet:YG}),yv={kernelName:"Tan",backendName:"webgl",kernelFunc:ZG};var QG=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,JG=st({opSnippet:QG}),bv={kernelName:_n,backendName:"webgl",kernelFunc:JG};var Cd=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[a]*e[a];this.outputShape=o,this.rank=o.length;let n=gt(this.rank),s=tz(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function tz(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${e[n]}, ${r[n]})`);return o.join()}function wy(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let p=e.readSync(n.dataId),l=n.dtype==="string"?p.map(m=>y.decodeString(m)):p,c=rt(n.shape,n.dtype,l),u=LS(c,s);return e.makeTensorInfo(u.shape,u.dtype,u.values)}let a=new Cd(n.shape,s);return e.runWebGLProgram(a,[n],n.dtype)}var Cv={kernelName:yo,backendName:"webgl",kernelFunc:wy};var Td=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},wd=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function Ki(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function Tv(r){let t=1;for(;t<r;)t*=2;return t}function ez(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o,i=F().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),p=F().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),l=n.shape,c=l[l.length-1];if(e.shouldExecuteOnCPU([n])||c<i||s>p){let O=e.readSync(n.dataId),[L,M]=MS(O,l,n.dtype,s,a);return[e.makeTensorInfo(L.shape,L.dtype,L.values),e.makeTensorInfo(M.shape,M.dtype,M.values)]}if(s===0)return l[l.length-1]=0,[e.makeTensorInfo(l,n.dtype,[]),e.makeTensorInfo(l,"int32",[])];if(c===1)return[n,Lo({attrs:{shape:l,dtype:"int32",value:0},backend:e})];let u=e.texData.get(n.dataId),m=u!==null&&u.isPacked,f=m?e.unpackTensor(n):n,h=y.sizeFromShape(l)/c,g=K({inputs:{x:f},attrs:{shape:[h,c]},backend:e});m&&Ki(e,f);let x=Tv(s),b=Tv(c),w=null,S=()=>w===null?[g,g]:[g,w],k=(O,L,M)=>{let B=S(),G=new Td(M),U=[[c],[w===null?1:0],[Number.NEGATIVE_INFINITY],[O],[L]],H=w;w=e.runWebGLProgram(G,B,"int32",U),Ki(e,H)};for(let O=1;O<x;O*=2){let L=O*2;for(let M=O;M>=1;M/=2)k(L,M,[h,b])}for(let O=b;O>x;O/=2){let L=S(),M=new wd([h,O/2]),G=[[c],[w===null?1:0],[x]],V=w;w=e.runWebGLProgram(M,L,"int32",G),Ki(e,V);let U=x/2,H=U*2;for(let z=U;z>=1;z/=2)k(H,z,w.shape)}let $=w;w=Gr({inputs:{x:w},backend:e,attrs:{begin:0,size:[h,s]}}),Ki(e,$);let A=hy({inputs:{x:g,indices:w},backend:e,attrs:{axis:1,batchDims:1}});Ki(e,g);let D=l.slice(0,-1);D.push(s),$=w,w=K({inputs:{x:w},attrs:{shape:D},backend:e}),Ki(e,$);let _=A;return A=K({inputs:{x:A},attrs:{shape:D},backend:e}),Ki(e,_),[A,w]}var wv={kernelName:Ga,backendName:"webgl",kernelFunc:ez};var Sd=class{constructor(t,e,o,n,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let i=o==="nearest"?1:2,p;switch(n){case"constant":p=1;break;case"reflect":p=2;break;case"wrap":p=3;break;case"nearest":p=4;break;default:p=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${p} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${i} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function rz(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:p,outputShape:l}=o,[c,u,m,f]=n.shape,[d,h]=l!=null?l:[u,m],g=[c,d,h,f],x=new Sd(u,m,a,i,p,g);return e.runWebGLProgram(x,[n,s],"float32")}var Sv={kernelName:za,backendName:"webgl",kernelFunc:rz};function oz(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;io(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=o.readSync(s.dataId),{outputValues:i,outputShape:p,indices:l}=BS(a,n,s.shape,s.dtype);return[o.makeTensorInfo(p,s.dtype,i),o.makeTensorInfo([l.length],"int32",l)]}var Iv={kernelName:Wa,backendName:"webgl",kernelFunc:oz};function nz(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n,i=a.shape.length,p=n.shape[s],l=new Array(i-1),c=0;for(let h=0;h<i;h++)h!==s&&(l[c++]=a.shape[h]);let u=[],m=new Array(i).fill(0),f=a.shape.slice();f[s]=1;let d=new Array(p);for(let h=0;h<d.length;h++){m[s]=h;let g=Gr({inputs:{x:a},backend:e,attrs:{begin:m,size:f}}),x=K({inputs:{x:g},backend:e,attrs:{shape:l}});d[h]=x,u.push(g)}return u.forEach(h=>e.disposeIntermediateTensorInfo(h)),d}var Nv={kernelName:Ua,backendName:"webgl",kernelFunc:nz};var Id=class{constructor(t,e){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,a=t.numSegments,i=a*Math.ceil(s/o);this.outputShape=[n,i];let p="0.0",l="sumValue",c=Math.floor(o/4)*4,u=o%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%o>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${p};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${u===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${u===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${u===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${l});
      }
    `}};function sz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o,i=n.shape.length,p=[],l=0,c=N.getAxesPermutation([l],i),u=n;c!=null&&(u=Bt({inputs:{x:n},backend:e,attrs:{perm:c}}),p.push(u),l=N.getInnerMostAxes(1,i)[0]);let m=N.segment_util.computeOutShape(u.shape,l,a),f=y.sizeFromShape([u.shape[l]]),d=K({inputs:{x:u},backend:e,attrs:{shape:[-1,f]}});p.push(d);let h=Gn(n.dtype),g=(S,k,$,A,D)=>{let _=S.shape[0],O=S.shape[1],L=N.segment_util.segOpComputeOptimalWindowSize(O,D),M={windowSize:L,inSize:O,batchSize:_,numSegments:D},B=new Id(M,k),G=e.compileAndRun(B,[S,$],A);if(p.push(G),G.shape[1]===D)return G;let V=Ty({backend:e,attrs:{start:0,stop:D,step:1,dtype:"float32"}}),U=wy({inputs:{x:V},backend:e,attrs:{reps:[O/L]}});return p.push(V),p.push(U),g(G,k,U,A,D)},x=g(d,"unsortedSegmentSum",s,h,a),b=K({inputs:{x},backend:e,attrs:{shape:m}}),w=b;if(c!=null){p.push(b);let S=N.getUndoAxesPermutation(c);w=Bt({inputs:{x:w},backend:e,attrs:{perm:S}})}return p.forEach(S=>e.disposeIntermediateTensorInfo(S)),w}var vv={kernelName:Ha,backendName:"webgl",kernelFunc:sz};var az=[mI,dI,hI,gI,yI,bI,CI,TI,II,NI,vI,kI,EI,$I,RI,AI,DI,FI,_I,OI,PI,MI,BI,VI,UI,qI,KI,rI,jI,ZI,QI,JI,tN,eN,rN,oN,nN,sN,aN,lN,cN,uN,mN,fN,dN,hN,gN,xN,yN,bN,CN,TN,wN,SN,IN,vN,kN,EN,$N,AN,DN,FN,_N,ON,PN,LN,MN,BN,eI,VN,YI,GN,zN,WN,oI,UN,HN,qN,KN,XN,jN,YN,ZN,QN,JN,e1,r1,o1,n1,s1,a1,p1,c1,u1,m1,f1,d1,b1,aI,C1,T1,w1,S1,GI,I1,k1,E1,$1,R1,nI,A1,D1,F1,_1,zI,h1,O1,P1,L1,pI,M1,B1,V1,G1,z1,W1,U1,H1,q1,K1,X1,j1,Y1,Z1,Q1,J1,LI,y1,tv,ev,rv,ov,nv,sv,av,iv,lv,cv,mv,fv,dv,hv,gv,xv,x1,cI,yv,bv,Cv,wv,Sv,uI,Iv,Nv,vv,N1];for(let r of az)up(r);var iz=he.whereImpl,Qc=class r extends zr{constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new Wo(this,$r())}nextDataId(){return r.nextDataId++}write(t,e,o){this.firstUse&&(this.firstUse=!1,F().get("IS_NODE")&&N.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:o,refCount:1}),n}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,o,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:o}=this.data.get(t);if(e==="complex64"){let n=this.readSync(o.real.dataId),s=this.readSync(o.imag.dataId);return N.mergeRealAndImagArrays(n,s)}return this.data.get(t).values}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return rt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return rt(t.shape,t.dtype,e)}makeOutput(t,e,o){return $r().makeTensorFromTensorInfo(this.makeTensorInfo(e,o,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:o}=this.data.get(t);o!=null&&(this.disposeData(o.real.dataId,!0),this.disposeData(o.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=y.now();return t(),{kernelMs:y.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){W([t],"where");let e=this.readSync(t.dataId);return iz(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};Qc.nextDataId=0;vl("cpu",()=>new Qc,1);var Sy=ut("Elu",r=>r>=0?r:Math.exp(r)-1),kv={kernelName:"Elu",backendName:"cpu",kernelFunc:Sy};function Iy(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o;W([n],"leakyRelu");let a=y.sizeFromShape(n.shape),i=e.data.get(n.dataId).values,p=y.getTypedArrayFromDType("float32",a);for(let l=0;l<i.length;l++)p[l]=i[l]<0?s*i[l]:i[l];return e.makeTensorInfo(n.shape,"float32",p)}var Ev={kernelName:Xs,backendName:"cpu",kernelFunc:Iy};var pz=wt((r,t)=>r<0?t*r:r);function Ny(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t;W([o,n],"prelu");let s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,[i,p]=pz(o.shape,n.shape,s,a,"float32");return e.makeTensorInfo(p,"float32",i)}var $v={kernelName:ma,backendName:"cpu",kernelFunc:Ny};var vy=ut(Sn,r=>Math.max(0,r)),Rv={kernelName:Sn,backendName:"cpu",kernelFunc:vy};var ky=ut(In,r=>Math.min(Math.max(0,r),6)),Av={kernelName:In,backendName:"cpu",kernelFunc:ky};function Xi(r,t,e,o,n){if(e==="linear")return Se({inputs:{x:t},backend:r});if(e==="relu")return vy({inputs:{x:t},backend:r});if(e==="elu")return Sy({inputs:{x:t},backend:r});if(e==="relu6")return ky({inputs:{x:t},backend:r});if(e==="prelu")return Ny({inputs:{x:t,alpha:o},backend:r});if(e==="leakyrelu")return Iy({inputs:{x:t},backend:r,attrs:{alpha:n}});if(e==="sigmoid")return jx({inputs:{x:t},backend:r});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}function bt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=y.sizeFromShape(n.shape),i=y.inferFromImplicitShape(s,a),p=y.sizeFromShape(i);y.assert(a===p,()=>`The new shape (${i}) has ${p} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let l=e.data.get(n.dataId);if(l.complexTensorInfos!=null){let c=l.complexTensorInfos.real,u=l.complexTensorInfos.imag;c.shape=i,u.shape=i}return{dataId:n.dataId,shape:i,dtype:n.dtype}}var Dv={kernelName:ya,backendName:"cpu",kernelFunc:bt};function Ey(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;W([n,s],"matMul");let p=n.shape.length,l=s.shape.length,c=a?n.shape[p-2]:n.shape[p-1],u=i?s.shape[l-1]:s.shape[l-2],m=a?n.shape[p-1]:n.shape[p-2],f=i?s.shape[l-2]:s.shape[l-1],d=n.shape.slice(0,-2),h=s.shape.slice(0,-2),g=y.sizeFromShape(d),x=y.sizeFromShape(h),w=Rr.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);y.assert(c===u,()=>`Error in matMul: inner shapes (${c}) and (${u}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${a} and transposeB=${i} must match.`);let S=a?[g,c,m]:[g,m,c],k=i?[x,f,u]:[x,u,f],$=bt({inputs:{x:n},backend:e,attrs:{shape:S}}),A=bt({inputs:{x:s},backend:e,attrs:{shape:k}}),D=a?$.shape[1]:$.shape[2],_=a?$.shape[2]:$.shape[1],O=i?A.shape[1]:A.shape[2],L=Math.max(g,x),M=e.data.get($.dataId).values,B=e.data.get(A.dataId).values,G=y.computeStrides($.shape),V=y.computeStrides(A.shape),[U,H,z]=a?[G[0],1,G[1]]:[G[0],G[1],1],[q,j,Y]=i?[1,V[1],V[0]]:[V[1],1,V[0]],J=_*O,Z=rt([L,_,O],$.dtype),et=Z.values,Q=e.blockSize;for(let nt=0;nt<L;nt++)for(let pt=0;pt<_;pt+=Q)for(let mt=0;mt<O;mt+=Q)for(let ft=0;ft<D;ft+=Q){let Tt=Math.min(pt+Q,_),vt=Math.min(mt+Q,O),Pt=Math.min(ft+Q,D);for(let Vt=pt;Vt<Tt;Vt++)for(let Ut=mt;Ut<vt;Ut++){let Xt=0;for(let Lt=ft;Lt<Pt;Lt++){let Jt=Math.min(nt,g-1)*U,re=Math.min(nt,x-1)*Y,uo=M[Jt+Vt*H+Lt*z],xe=B[Lt*q+Ut*j+re];Xt+=uo*xe}et[nt*J+(Vt*O+Ut)]+=Xt}}return e.disposeIntermediateTensorInfo($),e.disposeIntermediateTensorInfo(A),e.makeTensorInfo(w,Z.dtype,Z.values)}var Fv={kernelName:fs,backendName:"cpu",kernelFunc:Ey};function lz(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:p,transposeB:l,activation:c,leakyreluAlpha:u}=o,m,f,d,h=[];m=Ey({inputs:{a:n,b:s},attrs:{transposeA:p,transposeB:l},backend:e}),a&&(f=po({inputs:{a:m,b:a},backend:e}),h.push(m),m=f),c&&(d=Xi(e,m,c,i,u),h.push(m),m=d);for(let x of h)e.disposeIntermediateTensorInfo(x);return m}var _v={kernelName:Pn,backendName:"cpu",kernelFunc:lz};var cz=ut(Ho,r=>Math.acos(r)),Ov={kernelName:Ho,backendName:"cpu",kernelFunc:cz};var uz=ut(qo,r=>Math.acosh(r)),Pv={kernelName:qo,backendName:"cpu",kernelFunc:uz};function mz(r){let{inputs:t,backend:e}=r,o=t;W(t,"addN");let n=o.map(i=>e.data.get(i.dataId).values),s=rt(o[0].shape,o[0].dtype),a=s.values;for(let i=0;i<o.length;i++){let p=n[i];for(let l=0;l<a.length;l++)a[l]+=p[l]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var Lv={kernelName:ps,backendName:"cpu",kernelFunc:mz};function fz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;W(n,"all");let i=y.parseAxisParam(s,n.shape),p=i,l=N.getAxesPermutation(p,n.shape.length),c=n;l!=null&&(c=Wt({inputs:{x:n},backend:e,attrs:{perm:l}}),p=N.getInnerMostAxes(p.length,n.shape.length)),N.assertAxesAreInnerMostDims("all",p,c.shape.length);let[u,m]=N.computeOutAndReduceShapes(c.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(u),c.dtype),h=e.data.get(c.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,w=h[b];for(let S=0;S<f;++S){let k=h[b+S];w=w&&k}d[x]=w}l!=null&&e.disposeIntermediateTensorInfo(c);let g=e.makeTensorInfo(u,c.dtype,d);if(a){let x=N.expandShapeToKeepDim(u,i),b=bt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),b}return g}var Mv={kernelName:"All",backendName:"cpu",kernelFunc:fz};function dz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;W(n,"any");let i=y.parseAxisParam(s,n.shape),p=i,l=N.getAxesPermutation(p,n.shape.length),c=n;l!=null&&(c=Wt({inputs:{x:n},backend:e,attrs:{perm:l}}),p=N.getInnerMostAxes(p.length,n.shape.length)),N.assertAxesAreInnerMostDims("any",p,c.shape.length);let[u,m]=N.computeOutAndReduceShapes(c.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(u),c.dtype),h=e.data.get(c.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,w=h[b];for(let S=0;S<f;++S){let k=h[b+S];w=w||k}d[x]=w}l!=null&&e.disposeIntermediateTensorInfo(c);let g=e.makeTensorInfo(u,c.dtype,d);if(a){let x=N.expandShapeToKeepDim(u,i),b=bt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),b}return g}var Bv={kernelName:"Any",backendName:"cpu",kernelFunc:dz};function hz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;W(n,"argMax");let a=y.parseAxisParam(s,n.shape),i=N.getAxesPermutation(a,n.shape.length),p=n,l=[];i!=null&&(p=Wt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(p),a=N.getInnerMostAxes(a.length,p.shape.length)),a=[a[0]],N.assertAxesAreInnerMostDims("argMax",a,p.shape.length);let[c,u]=N.computeOutAndReduceShapes(p.shape,a),m=y.sizeFromShape(c),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(u),h=e.data.get(p.dataId).values;for(let g=0;g<f.length;++g){let x=g*d,b=h[x],w=0;for(let S=0;S<d;++S){let k=h[x+S];k>b&&(b=k,w=S)}f[g]=w}return l.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.makeTensorInfo(c,"int32",f)}var Vv={kernelName:ls,backendName:"cpu",kernelFunc:hz};function gz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;W(n,"argMin");let a=y.parseAxisParam(s,n.shape),i=N.getAxesPermutation(a,n.shape.length),p=n,l=[];i!=null&&(p=Wt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(p),a=N.getInnerMostAxes(a.length,p.shape.length)),a=[a[0]],N.assertAxesAreInnerMostDims("argMin",a,p.shape.length);let[c,u]=N.computeOutAndReduceShapes(p.shape,a),m=y.sizeFromShape(c),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(u),h=e.data.get(p.dataId).values;for(let g=0;g<f.length;++g){let x=g*d,b=h[x],w=0;for(let S=0;S<d;++S){let k=h[x+S];k<b&&(b=k,w=S)}f[g]=w}return l.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.makeTensorInfo(c,"int32",f)}var Gv={kernelName:cs,backendName:"cpu",kernelFunc:gz};var xz=ut(Ko,r=>Math.asin(r)),zv={kernelName:Ko,backendName:"cpu",kernelFunc:xz};var yz=ut(Xo,r=>Math.asinh(r)),Wv={kernelName:Xo,backendName:"cpu",kernelFunc:yz};var bz=ut(jo,r=>Math.atan(r)),Uv={kernelName:jo,backendName:"cpu",kernelFunc:bz};var Cz=wt((r,t)=>Math.atan2(r,t)),Tz=$t(Zo,Cz),Hv={kernelName:Zo,backendName:"cpu",kernelFunc:Tz};var wz=ut(Yo,r=>Math.atanh(r)),qv={kernelName:Yo,backendName:"cpu",kernelFunc:wz};function Zp(r,t,e,o,n,s){let a=n.strideHeight,i=n.strideWidth,p=n.dilationHeight,l=n.dilationWidth,c=n.effectiveFilterHeight,u=n.effectiveFilterWidth,m=n.padInfo.top,f=n.padInfo.left,d=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,h=rt(n.outShape,e),g=h.values,x=n.outShape[1]*n.outShape[2]*n.outShape[3],b=n.outShape[2]*n.outShape[3],w=n.outShape[3];for(let S=0;S<n.batchSize;++S){let k=S*x,$=S*o[0];for(let A=0;A<n.inChannels;++A)for(let D=0;D<n.outHeight;++D){let _=D*a-m,O=Math.max(0,_),L=Math.min(n.inHeight,c+_),M=k+D*b;for(let B=0;B<n.outWidth;++B){let G=B*i-f,V=Math.max(0,G),U=Math.min(n.inWidth,u+G),H=d,z=0,q=0;for(let Y=O;Y<L;Y+=p){let J=$+Y*o[1];for(let Z=V;Z<U;Z+=l){let et=J+Z*o[2],Q=r[et+A];s==="max"&&Q>H?H=Q:s==="avg"&&(z+=Q,q++)}if(isNaN(H))break}let j=M+B*w+A;g[j]=s==="avg"?z/q:H}}}return h}function Nd(r,t,e,o,n=!1,s=!1){let a=rt(o.outShape,"int32"),i=o.strideHeight,p=o.strideWidth,l=o.dilationHeight,c=o.dilationWidth,u=o.effectiveFilterHeight,m=o.effectiveFilterWidth,f=o.padInfo.top,d=o.padInfo.left,h=rt(t,e,r);for(let g=0;g<o.batchSize;++g)for(let x=0;x<o.inChannels;++x)for(let b=0;b<o.outHeight;++b){let w=b*i-f,S=w;for(;S<0;)S+=l;let k=Math.min(o.inHeight,u+w);for(let $=0;$<o.outWidth;++$){let A=$*p-d,D=A;for(;D<0;)D+=c;let _=Math.min(o.inWidth,m+A),O=Number.NEGATIVE_INFINITY,L=-1;for(let M=S;M<k;M+=l){let B=M-w;for(let G=D;G<_;G+=c){let V=G-A,U=h.get(g,M,G,x);U>O&&(O=U,n?L=s?((g*o.inHeight+M)*o.inWidth+G)*o.inChannels+x:(M*o.inWidth+G)*o.inChannels+x:L=B*m+V)}}a.set(L,g,b,$,x)}}return a}function vd(r,t,e,o,n,s){let a=n.strideDepth,i=n.strideHeight,p=n.strideWidth,l=n.dilationDepth,c=n.dilationHeight,u=n.dilationWidth,m=n.effectiveFilterDepth,f=n.effectiveFilterHeight,d=n.effectiveFilterWidth,h=n.padInfo.front,g=n.padInfo.top,x=n.padInfo.left,b=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,w=rt(n.outShape,e),S=w.values,k=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],$=n.outShape[2]*n.outShape[3]*n.outShape[4],A=n.outShape[3]*n.outShape[4],D=n.outShape[4];for(let _=0;_<n.batchSize;++_){let O=_*k,L=_*o[0];for(let M=0;M<n.inChannels;++M)for(let B=0;B<n.outDepth;++B){let G=B*a-h,V=G;for(;V<0;)V+=l;let U=Math.min(n.inDepth,m+G),H=O+B*$;for(let z=0;z<n.outHeight;++z){let q=z*i-g,j=q;for(;j<0;)j+=c;let Y=Math.min(n.inHeight,f+q),J=H+z*A;for(let Z=0;Z<n.outWidth;++Z){let et=Z*p-x,Q=et;for(;Q<0;)Q+=u;let nt=Math.min(n.inWidth,d+et),pt=J+Z*D,mt=b,ft=0,Tt=0;for(let Pt=V;Pt<U;Pt+=l){let Vt=L+Pt*o[1];for(let Ut=j;Ut<Y;Ut+=c){let Xt=Vt+Ut*o[2];for(let Lt=Q;Lt<nt;Lt+=u){let Jt=Xt+Lt*o[3],re=r[Jt+M];if(s==="max"&&re>mt?mt=re:s==="avg"&&(ft+=re,Tt++),isNaN(mt))break}if(isNaN(mt))break}if(isNaN(mt))break}let vt=pt+M;S[vt]=s==="avg"?ft/Tt:mt}}}}return w}function Kv(r,t){let e=rt(t.outShape,"int32"),o=t.strideDepth,n=t.strideHeight,s=t.strideWidth,a=t.dilationDepth,i=t.dilationHeight,p=t.dilationWidth,l=t.effectiveFilterDepth,c=t.effectiveFilterHeight,u=t.effectiveFilterWidth,m=t.padInfo.front,f=t.padInfo.top,d=t.padInfo.left;for(let h=0;h<t.batchSize;++h)for(let g=0;g<t.inChannels;++g)for(let x=0;x<t.outDepth;++x){let b=x*o-m,w=b;for(;w<0;)w+=a;let S=Math.min(t.inDepth,l+b);for(let k=0;k<t.outHeight;++k){let $=k*n-f,A=$;for(;A<0;)A+=i;let D=Math.min(t.inHeight,c+$);for(let _=0;_<t.outWidth;++_){let O=_*s-d,L=O;for(;L<0;)L+=p;let M=Math.min(t.inWidth,u+O),B=Number.NEGATIVE_INFINITY,G=-1;for(let V=w;V<S;V+=a){let U=V-b;for(let H=A;H<D;H+=i){let z=H-$;for(let q=L;q<M;q+=p){let j=q-O,Y=r.get(h,V,H,q,g);Y>=B&&(B=Y,G=U*c*u+z*c+j)}}}e.set(G,h,x,k,_,g)}}}return e}function Sz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;W(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,l=1;y.assert(N.eitherStridesOrDilationsAreOne(a,l),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=N.computePool2DInfo(n.shape,s,a,l,i,p),u;if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))u=Se({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=Zp(m,n.shape,n.dtype,f,c,"avg");u=e.makeTensorInfo(c.outShape,n.dtype,d.values)}return u}var Xv={kernelName:us,backendName:"cpu",kernelFunc:Sz};function Iz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:l}=o;W(n,"avgPool3d");let c=N.computePool3DInfo(n.shape,s,a,1,i,p,l),u=e.data.get(n.dataId).values,m=vd(u,n.shape,n.dtype,y.computeStrides(n.shape),c,"avg");return e.makeTensorInfo(m.shape,"float32",m.values)}var jv={kernelName:ms,backendName:"cpu",kernelFunc:Iz};function Nz(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:l}=o;W([n,s],"avgPool3DGrad");let c=N.computePool3DInfo(s.shape,a,i,1,p,l),u=c.strideDepth,m=c.strideHeight,f=c.strideWidth,d=c.filterDepth,h=c.filterHeight,g=c.filterWidth,x=c.dilationDepth,b=c.dilationHeight,w=c.dilationWidth,S=c.effectiveFilterDepth,k=c.effectiveFilterHeight,$=c.effectiveFilterWidth,A=S-1-c.padInfo.front,D=$-1-c.padInfo.left,_=k-1-c.padInfo.top,O=rt(s.shape,"float32"),L=1/(d*h*g),M=e.bufferSync(n);for(let B=0;B<c.batchSize;++B)for(let G=0;G<c.inChannels;++G)for(let V=0;V<c.inDepth;++V)for(let U=0;U<c.inHeight;++U)for(let H=0;H<c.inWidth;++H){let z=V-A,q=U-_,j=H-D,Y=0;for(let J=0;J<S;J+=x){let Z=(z+J)/u;if(!(Z<0||Z>=c.outDepth||Math.floor(Z)!==Z))for(let et=0;et<k;et+=b){let Q=(q+et)/m;if(!(Q<0||Q>=c.outHeight||Math.floor(Q)!==Q))for(let nt=0;nt<$;nt+=w){let pt=(j+nt)/f;if(pt<0||pt>=c.outWidth||Math.floor(pt)!==pt)continue;let mt=M.get(B,Z,Q,pt,G);Y+=mt}}}O.set(Y*L,B,V,U,H,G)}return e.makeTensorInfo(O.shape,O.dtype,O.values)}var Yv={kernelName:sl,backendName:"cpu",kernelFunc:Nz};function vz(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;W([n,s],"avgPoolGrad");let{filterSize:i,strides:p,pad:l}=o,c=N.computePool2DInfo(a.shape,i,p,1,l),u=c.strideHeight,m=c.strideWidth,f=c.filterHeight,d=c.filterWidth,h=c.dilationHeight,g=c.dilationWidth,x=c.effectiveFilterHeight,b=c.effectiveFilterWidth,w=b-1-c.padInfo.left,S=x-1-c.padInfo.top,k=rt(a.shape,"float32"),$=1/(f*d),A=e.data.get(n.dataId).values,D=rt(n.shape,"float32",A);for(let _=0;_<c.batchSize;++_)for(let O=0;O<c.inChannels;++O)for(let L=0;L<c.inHeight;++L)for(let M=0;M<c.inWidth;++M){let B=L-S,G=M-w,V=0;for(let U=0;U<x;U+=h){let H=(B+U)/u;if(!(H<0||H>=c.outHeight||Math.floor(H)!==H))for(let z=0;z<b;z+=g){let q=(G+z)/m;if(q<0||q>=c.outWidth||Math.floor(q)!==q)continue;let j=D.get(_,H,q,O);V+=j}}k.set(V*$,_,L,M,O)}return e.makeTensorInfo(k.shape,k.dtype,k.values)}var Zv={kernelName:nl,backendName:"cpu",kernelFunc:vz};function kz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,scale:s,offset:a,mean:i,variance:p}=t;y.assert(i.shape.length===p.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||i.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(s==null||i.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),W([n,i,p,s,a],"batchNorm");let{varianceEpsilon:l}=o;l==null&&(l=.001);let c=e.data.get(n.dataId).values,u=e.data.get(i.dataId).values,m=e.data.get(p.dataId).values,f=s?e.data.get(s.dataId).values:new Float32Array([1]),d=a?e.data.get(a.dataId).values:new Float32Array([0]),h=new Float32Array(c.length),g=d.length,x=f.length,b=m.length,w=u.length,S=0,k=0,$=0,A=0;for(let D=0;D<c.length;++D)h[D]=d[S++]+(c[D]-u[k++])*f[$++]/Math.sqrt(m[A++]+l),S>=g&&(S=0),k>=w&&(k=0),$>=x&&($=0),A>=b&&(A=0);return e.makeTensorInfo(n.shape,n.dtype,h)}var Qv={kernelName:Ws,backendName:"cpu",kernelFunc:kz};function Ez(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;W([n],"batchToSpaceND");let i=s.reduce((x,b)=>x*b),p=N.getReshaped(n.shape,s,i),l=N.getPermuted(p.length,s.length),c=N.getReshapedPermuted(n.shape,s,i),u=N.getSliceBeginCoords(a,s.length),m=N.getSliceSize(c,a,s.length),f=bt({inputs:{x:n},backend:e,attrs:{shape:p}}),d=Wt({inputs:{x:f},backend:e,attrs:{perm:l}}),h=bt({inputs:{x:d},backend:e,attrs:{shape:c}}),g=Cr({inputs:{x:h},backend:e,attrs:{begin:u,size:m}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),g}var Jv={kernelName:ds,backendName:"cpu",kernelFunc:Ez};function $z(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,l=Mp(i,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}var tk={kernelName:hs,backendName:"cpu",kernelFunc:$z};function Rz(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=N.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var ek={kernelName:gs,backendName:"cpu",kernelFunc:Rz};var Az=ut(Jo,(r,t)=>{let e=t;return r>e.clipValueMax?e.clipValueMax:r<e.clipValueMin?e.clipValueMin:r}),rk={kernelName:Jo,backendName:"cpu",kernelFunc:Az};var Dz=r=>{let{x:t}=r.inputs,e=r.backend,o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,a=n.complexTensorInfos.imag,i=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values;for(let l=0;l<i.length;l++){let c=i[l],u=p[l];o[l]=Math.hypot(c,u)}return e.makeOutput(o,t.shape,"float32")},ok={kernelName:ys,backendName:"cpu",kernelFunc:Dz};function co(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var nk={kernelName:Ks,backendName:"cpu",kernelFunc:co};function os(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(h=>h.shape);N.assertParamsConsistent(a,s);let i=N.computeOutShape(t.map(h=>h.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let p=t.filter(h=>y.sizeFromShape(h.shape)>0);if(p.length===1)return Se({inputs:{x:p[0]},backend:e});if(p[0].dtype==="complex64"){let h=p.map(S=>gr({inputs:{input:S},backend:e})),g=p.map(S=>co({inputs:{input:S},backend:e})),x=os({inputs:h,backend:e,attrs:{axis:s}}),b=os({inputs:g,backend:e,attrs:{axis:s}}),w=le({inputs:{real:x,imag:b},backend:e});return h.forEach(S=>e.disposeIntermediateTensorInfo(S)),g.forEach(S=>e.disposeIntermediateTensorInfo(S)),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),w}let l=p.map(h=>{let x=[-1,y.sizeFromShape(h.shape.slice(s))];return bt({inputs:{x:h},backend:e,attrs:{shape:x}})}),c=l.map(h=>({vals:e.data.get(h.dataId).values,shape:h.shape}));i=N.computeOutShape(l.map(h=>h.shape),1);let u=l[0].shape[0]===1,m=Om(c,i,t[0].dtype,u),f=N.computeOutShape(p.map(h=>h.shape),s),d=e.makeTensorInfo(f,t[0].dtype,m);return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),d}var sk={kernelName:bs,backendName:"cpu",kernelFunc:os};function $y(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:p,dilations:l,dimRoundingMode:c}=o;W([n,s],"conv2d");let u=N.convertConv2DDataFormat(p),m=N.computeConv2DInfo(n.shape,s.shape,a,l,i,c,!1,u),f=m.filterHeight,d=m.filterWidth,h=m.dilationHeight,g=m.dilationWidth,x=m.padInfo.left,b=m.padInfo.top,w=m.dataFormat==="channelsLast",S=new At(m.outShape,n.dtype),k=y.computeStrides(n.shape),$=y.computeStrides(s.shape),A=k[0],D=w?k[1]:k[2],_=w?k[2]:1,O=w?1:k[1],L=S.strides[0],M=w?S.strides[1]:S.strides[2],B=w?S.strides[2]:1,G=w?1:S.strides[1],V=e.data.get(n.dataId).values,U=e.data.get(s.dataId).values,H=S.values;for(let z=0;z<m.batchSize;++z){let q=z*A,j=z*L;for(let Y=0;Y<m.outHeight;++Y){let J=j+Y*M,Z=Y*m.strideHeight-b;for(let et=0;et<f;++et){let Q=Z+et*h;if(Q<0||Q>=m.inHeight)continue;let nt=et*$[0],pt=q+Q*D;for(let mt=0;mt<m.outWidth;++mt){let ft=J+mt*B,Tt=mt*m.strideWidth-x;for(let vt=0;vt<d;++vt){let Pt=Tt+vt*g;if(Pt<0||Pt>=m.inWidth)continue;let Vt=nt+vt*$[1],Ut=pt+Pt*_,Xt=Vt;for(let Lt=0;Lt<m.inChannels;++Lt){let Jt=V[Ut+Lt*O];for(let re=0;re<m.outChannels;++re)H[ft+re*G]+=Jt*U[Xt+re];Xt+=m.outChannels}}}}}}return e.makeTensorInfo(S.shape,S.dtype,H)}var ak={kernelName:Cs,backendName:"cpu",kernelFunc:$y};function Fz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:p,dimRoundingMode:l,filterShape:c}=o;W([n,s],"conv2dBackpropFilter");let u=N.convertConv2DDataFormat(p),m=N.computeConv2DInfo(n.shape,c,a,1,i,l,!1,u),{strideHeight:f,strideWidth:d,filterHeight:h,filterWidth:g}=m,x=m.dataFormat==="channelsLast",b=new At(m.filterShape,"float32"),w=m.padInfo.left,S=m.padInfo.top,k=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,A=new At(n.shape,n.dtype,k),D=new At(s.shape,s.dtype,$);for(let _=0;_<h;++_){let O=Math.max(0,Math.ceil((S-_)/f)),L=Math.min(m.outHeight,(m.inHeight+S-_)/f);for(let M=0;M<g;++M){let B=Math.max(0,Math.ceil((w-M)/d)),G=Math.min(m.outWidth,(m.inWidth+w-M)/d);for(let V=0;V<m.inChannels;++V)for(let U=0;U<m.outChannels;++U){let H=0;for(let z=0;z<m.batchSize;++z)for(let q=O;q<L;++q){let j=_+q*f-S;for(let Y=B;Y<G;++Y){let J=M+Y*d-w;x?H+=A.get(z,j,J,V)*D.get(z,q,Y,U):H+=A.get(z,V,j,J)*D.get(z,U,q,Y)}}b.set(H,_,M,V,U)}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var ik={kernelName:Ts,backendName:"cpu",kernelFunc:Fz};function _z(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:p,dataFormat:l,dimRoundingMode:c}=o;W([n,s],"conv2dBackpropInput");let u=y.computeStrides(s.shape),m=y.computeStrides(n.shape),f=N.convertConv2DDataFormat(l),d=N.computeConv2DInfo(a,s.shape,i,1,p,c,!1,f),h=new At(d.inShape,"float32"),g=h.values,x=e.data.get(n.dataId).values,b=e.data.get(s.dataId).values,[w,S,k]=u,{batchSize:$,filterHeight:A,filterWidth:D,inChannels:_,inHeight:O,inWidth:L,outChannels:M,outHeight:B,outWidth:G,strideHeight:V,strideWidth:U}=d;f=d.dataFormat;let H=A-1-d.padInfo.top,z=D-1-d.padInfo.left,q=f==="channelsLast",j=h.strides[0],Y=q?h.strides[1]:h.strides[2],J=q?h.strides[2]:1,Z=q?1:h.strides[1],et=m[0],Q=q?m[1]:m[2],nt=q?m[2]:1,pt=q?1:m[1];for(let mt=0;mt<$;++mt)for(let ft=0;ft<_;++ft)for(let Tt=0;Tt<O;++Tt){let vt=Tt-H,Pt=Math.max(0,Math.ceil(vt/V)),Vt=Math.min(B,(A+vt)/V);for(let Ut=0;Ut<L;++Ut){let Xt=Ut-z,Lt=Math.max(0,Math.ceil(Xt/U)),Jt=Math.min(G,(D+Xt)/U),re=0;for(let xe=Pt;xe<Vt;++xe){let Bo=xe*V-vt;for(let Ye=Lt;Ye<Jt;++Ye){let ns=Ye*U-Xt,Sr=et*mt+Q*xe+nt*Ye,mo=w*(A-1-Bo)+S*(D-1-ns)+k*ft;for(let Vo=0;Vo<M;++Vo){let Go=x[Sr+pt*Vo],zo=b[mo+Vo];re+=Go*zo}}}let uo=j*mt+Y*Tt+J*Ut+Z*ft;g[uo]=re}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var pk={kernelName:ws,backendName:"cpu",kernelFunc:_z};function Oz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o;W([n,s],"conv3d");let l=N.computeConv3DInfo(n.shape,s.shape,a,p,i),{filterDepth:c,filterHeight:u,filterWidth:m,dilationDepth:f,dilationHeight:d,dilationWidth:h,padInfo:g}=l,x=g.front,b=g.left,w=g.top,S=new At(l.outShape,n.dtype),k=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,A=S.values,D=y.computeStrides(n.shape),_=y.computeStrides(s.shape);for(let O=0;O<l.batchSize;++O){let L=O*D[0],M=O*S.strides[0];for(let B=0;B<l.outDepth;++B){let G=M+B*S.strides[1],V=B*l.strideDepth-x;for(let U=0;U<c;++U){let H=V+U*f;if(H<0||H>=l.inDepth)continue;let z=U*_[0],q=L+H*D[1];for(let j=0;j<l.outHeight;++j){let Y=G+j*S.strides[2],J=j*l.strideHeight-w;for(let Z=0;Z<u;++Z){let et=J+Z*d;if(et<0||et>=l.inHeight)continue;let Q=z+Z*_[1],nt=q+et*D[2];for(let pt=0;pt<l.outWidth;++pt){let mt=Y+pt*l.outChannels,ft=pt*l.strideWidth-b;for(let Tt=0;Tt<m;++Tt){let vt=ft+Tt*h;if(vt<0||vt>=l.inWidth)continue;let Pt=Q+Tt*_[2],Vt=nt+vt*l.inChannels,Ut=Pt;for(let Xt=0;Xt<l.inChannels;++Xt){let Lt=k[Vt+Xt];for(let Jt=0;Jt<l.outChannels;++Jt)A[mt+Jt]+=Lt*$[Ut+Jt];Ut+=l.outChannels}}}}}}}}return e.makeTensorInfo(S.shape,S.dtype,S.values)}var lk={kernelName:Ss,backendName:"cpu",kernelFunc:Oz};function Pz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o;W([n,s],"conv3dBackpropFilterV2");let l=y.computeStrides(n.shape),c=y.computeStrides(s.shape),u=N.computeConv3DInfo(n.shape,p,a,1,i),m=u.strideDepth,f=u.strideHeight,d=u.strideWidth,h=u.filterDepth,g=u.filterHeight,x=u.filterWidth,b=new At(u.filterShape,"float32"),w=b.values,[S,k,$,A]=b.strides,D=e.data.get(s.dataId).values,[_,O,L,M]=c,B=e.data.get(n.dataId).values,[G,V,U,H]=l,z=u.padInfo.front,q=u.padInfo.left,j=u.padInfo.top;for(let Y=0;Y<h;++Y){let J=Math.max(0,Math.ceil((z-Y)/m)),Z=Math.min(u.outDepth,(u.inDepth+z-Y)/m),et=Y*S;for(let Q=0;Q<g;++Q){let nt=Math.max(0,Math.ceil((j-Q)/f)),pt=Math.min(u.outHeight,(u.inHeight+j-Q)/f),mt=Q*k+et;for(let ft=0;ft<x;++ft){let Tt=Math.max(0,Math.ceil((q-ft)/d)),vt=Math.min(u.outWidth,(u.inWidth+q-ft)/d),Pt=ft*$+mt;for(let Vt=0;Vt<u.inChannels;++Vt){let Ut=Vt*A+Pt;for(let Xt=0;Xt<u.outChannels;++Xt){let Lt=0;for(let Jt=0;Jt<u.batchSize;++Jt){let re=Jt*G,uo=Jt*_;for(let xe=J;xe<Z;++xe){let Ye=(Y+xe*m-z)*V+re,ns=xe*O+uo;for(let Sr=nt;Sr<pt;++Sr){let Vo=(Q+Sr*f-j)*U+Ye,Go=Sr*L+ns;for(let zo=Tt;zo<vt;++zo){let _d=(ft+zo*d-q)*H+Vo,Od=zo*M+Go;Lt+=B[_d+Vt]*D[Od+Xt]}}}}w[Ut+Xt]=Lt}}}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var ck={kernelName:al,backendName:"cpu",kernelFunc:Pz};function Lz(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o;W([n],"conv3dBackpropInputV2");let l=y.computeStrides(n.shape),c=y.computeStrides(s.shape),u=N.computeConv3DInfo(p,s.shape,i,1,a),m=new At(u.inShape,"float32"),f=m.values,[d,h,g,x]=m.strides,b=e.data.get(n.dataId).values,[w,S,k,$]=l,A=e.data.get(s.dataId).values,[D,_,O,L]=c,{batchSize:M,filterDepth:B,filterHeight:G,filterWidth:V,inChannels:U,inDepth:H,inHeight:z,inWidth:q,outChannels:j,outDepth:Y,outHeight:J,outWidth:Z,strideDepth:et,strideHeight:Q,strideWidth:nt}=u,pt=B-1-u.padInfo.front,mt=G-1-u.padInfo.top,ft=V-1-u.padInfo.left;for(let Tt=0;Tt<M;++Tt)for(let vt=0;vt<U;++vt)for(let Pt=0;Pt<H;++Pt){let Vt=Pt-pt,Ut=Math.max(0,Math.ceil(Vt/et)),Xt=Math.min(Y,(B+Vt)/et);for(let Lt=0;Lt<z;++Lt){let Jt=Lt-mt,re=Math.max(0,Math.ceil(Jt/Q)),uo=Math.min(J,(G+Jt)/Q);for(let xe=0;xe<q;++xe){let Bo=xe-ft,Ye=Math.max(0,Math.ceil(Bo/nt)),ns=Math.min(Z,(V+Bo)/nt),Sr=0;for(let mo=Ut;mo<Xt;++mo){let Vo=mo*et-Vt;for(let Go=re;Go<uo;++Go){let zo=Go*Q-Jt;for(let Jp=Ye;Jp<ns;++Jp){let _d=Jp*nt-Bo,Od=w*Tt+S*mo+k*Go+$*Jp,T$=D*(B-1-Vo)+_*(G-1-zo)+O*(V-1-_d)+L*vt;for(let au=0;au<j;++au){let w$=b[Od+au],S$=A[T$+au];Sr+=w$*S$}}}}f[d*Tt+h*Pt+g*Lt+x*xe+vt]=Sr}}}return e.makeTensorInfo(m.shape,m.dtype,m.values)}var uk={kernelName:Is,backendName:"cpu",kernelFunc:Lz};var Mz=ut("Cos",r=>Math.cos(r)),mk={kernelName:"Cos",backendName:"cpu",kernelFunc:Mz};var Bz=ut(tn,r=>Math.cosh(r)),fk={kernelName:tn,backendName:"cpu",kernelFunc:Bz};function Vz(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:p,extrapolationValue:l}=o,[c,u,m,f]=n.shape,d=s.shape[0],[h,g]=i,x=rt([d,h,g,f],"float32"),b=e.data.get(s.dataId).values,w=e.data.get(a.dataId).values,S=e.data.get(n.dataId).values,k=y.computeStrides(n.shape),$=y.computeStrides(x.shape);for(let A=0;A<d;A++){let D=A*4,_=b[D],O=b[D+1],L=b[D+2],M=b[D+3],B=w[A];if(B>=c)continue;let G=h>1?(L-_)*(u-1)/(h-1):0,V=g>1?(M-O)*(m-1)/(g-1):0;for(let U=0;U<h;U++){let H=h>1?_*(u-1)+U*G:.5*(_+L)*(u-1);if(H<0||H>u-1){for(let z=0;z<g;z++)for(let q=0;q<f;q++){let j=q+z*$[2]+U*$[1]+A*$[0];x.values[j]=l}continue}if(p==="bilinear"){let z=Math.floor(H),q=Math.ceil(H),j=H-z;for(let Y=0;Y<g;Y++){let J=g>1?O*(m-1)+Y*V:.5*(O+M)*(m-1);if(J<0||J>m-1){for(let nt=0;nt<f;nt++){let pt=nt+Y*$[2]+U*$[1]+A*$[0];x.values[pt]=l}continue}let Z=Math.floor(J),et=Math.ceil(J),Q=J-Z;for(let nt=0;nt<f;nt++){let pt=nt+Z*k[2]+z*k[1]+B*k[0],mt=S[pt];pt=nt+et*k[2]+z*k[1]+B*k[0];let ft=S[pt];pt=nt+Z*k[2]+q*k[1]+B*k[0];let Tt=S[pt];pt=nt+et*k[2]+q*k[1]+B*k[0];let vt=S[pt],Pt=mt+(ft-mt)*Q,Vt=Tt+(vt-Tt)*Q;pt=nt+Y*$[2]+U*$[1]+A*$[0],x.values[pt]=Pt+(Vt-Pt)*j}}}else for(let z=0;z<g;++z){let q=g>1?O*(m-1)+z*V:.5*(O+M)*(m-1);if(q<0||q>m-1){for(let J=0;J<f;J++){let Z=J+z*$[2]+U*$[1]+A*$[0];x.values[Z]=l}continue}let j=Math.round(q),Y=Math.round(H);for(let J=0;J<f;J++){let Z=J+j*k[2]+Y*k[1]+B*k[0],et=J+z*$[2]+U*$[1]+A*$[0];x.values[et]=S[Z]}}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var dk={kernelName:Es,backendName:"cpu",kernelFunc:Vz};function Gz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;W(n,"cumprod");let p=N.getAxesPermutation([s],n.shape.length),l=n;p!=null&&(l=Wt({inputs:{x:n},backend:e,attrs:{perm:p}}));let c=N.getInnerMostAxes(1,n.shape.length)[0];if(c!==l.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${c}`);let u=Zt(l.dtype,"int32"),m=y.makeOnesTypedArray(y.sizeFromShape(l.shape),u),f=e.data.get(l.dataId).values,d=l.shape[l.shape.length-1],h=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let w=h(x,b);if(b===0)m[w]=a?1:f[w];else{let S=h(x,b-1);m[w]=a?f[S]*m[S]:f[w]*m[S]}}let g=e.makeTensorInfo(l.shape,u,m);if(p!=null){let x=N.getUndoAxesPermutation(p),b=Wt({inputs:{x:g},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(l),b}return g}var hk={kernelName:vs,backendName:"cpu",kernelFunc:Gz};function zz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;W(n,"cumsum");let p=N.getAxesPermutation([s],n.shape.length),l=n;p!=null&&(l=Wt({inputs:{x:n},backend:e,attrs:{perm:p}}));let c=N.getInnerMostAxes(1,n.shape.length)[0];if(c!==l.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${c}`);let u=Zt(l.dtype,"int32"),m=y.makeZerosTypedArray(y.sizeFromShape(l.shape),u),f=e.data.get(l.dataId).values,d=l.shape[l.shape.length-1],h=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let w=h(x,b);if(b===0)m[w]=a?0:f[w];else{let S=h(x,b-1);m[w]=a?f[S]+m[S]:f[w]+m[S]}}let g=e.makeTensorInfo(l.shape,u,m);if(p!=null){let x=N.getUndoAxesPermutation(p),b=Wt({inputs:{x:g},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(l),b}return g}var gk={kernelName:ks,backendName:"cpu",kernelFunc:zz};function Wz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let p=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=Mp(p,l,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,c)}else if(n.shape.length===2){let p=e.bufferSync(n),l=e.bufferSync(s),c=_m(p,l,a,i);return e.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var xk={kernelName:$s,backendName:"cpu",kernelFunc:Wz};function Uz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o;y.assert(a==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${a}`);let i=n.shape[0],p=n.shape[1],l=n.shape[2],c=n.shape[3],u=p*s,m=l*s,f=c/(s*s),d=e.data.get(n.dataId).values,h=new Float32Array(i*u*m*f),g=0;for(let x=0;x<i;++x)for(let b=0;b<u;++b){let w=Math.floor(b/s),S=b%s;for(let k=0;k<m;++k){let $=Math.floor(k/s),A=k%s,D=(S*s+A)*f;for(let _=0;_<f;++_){let L=_+D+c*($+l*(w+p*x));h[g++]=d[L]}}}return e.makeTensorInfo([i,u,m,f],n.dtype,h)}var yk={kernelName:Rs,backendName:"cpu",kernelFunc:Uz};function Ry(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p,dimRoundingMode:l}=o;W([n,s],"depthwiseConv2DNative");let c=y.computeStrides(n.shape),u=y.computeStrides(s.shape),m=p;m==null&&(m=[1,1]),y.assert(N.eitherStridesOrDilationsAreOne(a,m),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${m}'`);let f=N.computeConv2DInfo(n.shape,s.shape,a,m,i,l,!0),{filterHeight:d,filterWidth:h,dilationHeight:g,dilationWidth:x,padInfo:b}=f,w=b.left,S=b.top,k=f.outChannels/f.inChannels,$=new At(f.outShape,n.dtype),A=e.data.get(n.dataId).values,D=e.data.get(s.dataId).values,_=$.values;for(let O=0;O<f.batchSize;++O){let L=O*c[0],M=O*$.strides[0];for(let B=0;B<f.outHeight;++B){let G=M+B*$.strides[1],V=B*f.strideHeight-S;for(let U=0;U<d;++U){let H=V+U*g;if(H<0||H>=f.inHeight)continue;let z=U*u[0],q=L+H*c[1];for(let j=0;j<f.outWidth;++j){let Y=G+j*$.strides[2],J=j*f.strideWidth-w;for(let Z=0;Z<h;++Z){let et=J+Z*x;if(et<0||et>=f.inWidth)continue;let Q=z+Z*u[1],nt=q+et*f.inChannels,pt=Y,mt=Q;for(let ft=0;ft<f.inChannels;++ft){let Tt=A[nt+ft];for(let vt=0;vt<k;++vt)_[pt+vt]+=Tt*D[mt+vt];pt+=k,mt+=k}}}}}}return e.makeTensorInfo($.shape,$.dtype,$.values)}var bk={kernelName:As,backendName:"cpu",kernelFunc:Ry};function Hz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:l,filterShape:c}=o;W([n,s],"depthwiseConv2dNativeBackpropFilter");let u=N.computeConv2DInfo(n.shape,c,a,i,p,l,!0),{strideHeight:m,strideWidth:f,filterHeight:d,filterWidth:h}=u,g=new At(u.filterShape,"float32"),x=u.padInfo.left,b=u.padInfo.top,w=u.outChannels/u.inChannels,S=e.data.get(n.dataId).values,k=new At(n.shape,n.dtype,S),$=e.data.get(s.dataId).values,A=new At(s.shape,s.dtype,$);for(let D=0;D<d;++D){let _=Math.max(0,Math.ceil((b-D)/m)),O=Math.min(u.outHeight,(u.inHeight+b-D)/m);for(let L=0;L<h;++L){let M=Math.max(0,Math.ceil((x-L)/f)),B=Math.min(u.outWidth,(u.inWidth+x-L)/f);for(let G=0;G<u.outChannels;++G){let V=Math.trunc(G/w),U=G%w,H=0;for(let z=0;z<u.batchSize;++z)for(let q=_;q<O;++q){let j=D+q*m-b;for(let Y=M;Y<B;++Y){let J=L+Y*f-x;H+=k.get(z,j,J,V)*A.get(z,q,Y,G)}}g.set(H,D,L,V,U)}}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var Ck={kernelName:Ds,backendName:"cpu",kernelFunc:Hz};function qz(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:l,inputShape:c}=o;W([n,s],"depthwiseConv2DNativeBackpropInput");let u=y.computeStrides(n.shape),m=y.computeStrides(s.shape),f=N.computeConv2DInfo(c,s.shape,a,i,p,l,!0),d=new At(f.inShape,"float32"),h=d.values,[g,x,b]=d.strides,w=e.data.get(n.dataId).values,[S,k,$]=u,A=e.data.get(s.dataId).values,[D,_,O]=m,{batchSize:L,filterHeight:M,filterWidth:B,inChannels:G,inHeight:V,inWidth:U,outChannels:H,outHeight:z,outWidth:q,strideHeight:j,strideWidth:Y}=f,J=M-1-f.padInfo.top,Z=B-1-f.padInfo.left,et=H/G;for(let Q=0;Q<L;++Q)for(let nt=0;nt<G;++nt)for(let pt=0;pt<V;++pt){let mt=pt-J,ft=Math.max(0,Math.ceil(mt/j)),Tt=Math.min(z,(M+mt)/j);for(let vt=0;vt<U;++vt){let Pt=vt-Z,Vt=Math.max(0,Math.ceil(Pt/Y)),Ut=Math.min(q,(B+Pt)/Y),Xt=0;for(let Lt=ft;Lt<Tt;++Lt){let Jt=Lt*j-mt;for(let re=Vt;re<Ut;++re){let uo=re*Y-Pt,xe=S*Q+k*Lt+$*re,Bo=D*(M-1-Jt)+_*(B-1-uo)+O*nt;for(let Ye=0;Ye<et;++Ye){let ns=nt*et+Ye,Sr=w[xe+ns],mo=A[Bo+Ye];Xt+=Sr*mo}}}h[g*Q+x*pt+b*vt+nt]=Xt}}return e.makeTensorInfo(d.shape,d.dtype,d.values)}var Tk={kernelName:Fs,backendName:"cpu",kernelFunc:qz};function Kz(r){let{inputs:t,backend:e}=r,{x:o}=t,n=y.sizeFromShape(o.shape),s=e.data.get(o.dataId).values,a=rt([n,n],o.dtype),i=a.values;for(let l=0;l<s.length;l++)i[l*n+l]=s[l];let p=[...o.shape,...o.shape];return e.makeTensorInfo(p,a.dtype,a.values)}var wk={kernelName:_s,backendName:"cpu",kernelFunc:Kz};var Sk={kernelName:Os,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n}=r,{strides:s,pad:a,dilations:i}=e,p=t,l=p.data.get(o.dataId).values,c=o.shape.length,u=p.data.get(n.dataId).values,m=n.shape.length,{batchSize:f,inHeight:d,inWidth:h,inChannels:g,outHeight:x,outWidth:b,padInfo:w,strideHeight:S,strideWidth:k,filterHeight:$,filterWidth:A,dilationHeight:D,dilationWidth:_,outShape:O}=N.computeDilation2DInfo(o.shape,n.shape,s,a,"NHWC",i),L=y.sizeFromShape(O),M=O.length,B=y.getArrayFromDType(o.dtype,L);for(let V=0;V<f;++V)for(let U=0;U<x;++U){let H=U*S-w.top;for(let z=0;z<b;++z){let q=z*k-w.left;for(let j=0;j<g;++j){let Y=Number.MIN_SAFE_INTEGER;for(let Z=0;Z<$;++Z){let et=H+Z*D;if(et>=0&&et<d)for(let Q=0;Q<A;++Q){let nt=q+Q*_;if(nt>=0&&nt<h){let pt=y.locToIndex([V,et,nt,j],c,y.computeStrides(o.shape)),mt=y.locToIndex([Z,Q,j],m,y.computeStrides(n.shape)),ft=l[pt]+u[mt];ft>Y&&(Y=ft)}}}let J=y.locToIndex([V,U,z,j],M,y.computeStrides(O));B[J]=Y}}}return{dataId:p.write(y.toTypedArray(B,o.dtype),O,o.dtype),shape:O,dtype:o.dtype}}};var Ik={kernelName:uu,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:p}=e,l=t,c=y.toNestedArray(o.shape,l.data.get(o.dataId).values),u=y.toNestedArray(n.shape,l.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:h,outHeight:g,outWidth:x,padInfo:b,strideHeight:w,strideWidth:S,filterHeight:k,filterWidth:$,dilationHeight:A,dilationWidth:D,outShape:_}=N.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",p);y.assert(s.rank===_.length,()=>`Error in ${uu}, dy must have the same rank as output ${_.length}, but got ${s.rank}`);let O=y.toNestedArray(_,l.data.get(s.dataId).values),L=y.makeZerosNestedTypedArray(n.shape,n.dtype);for(let B=0;B<m;++B)for(let G=0;G<g;++G){let V=G*w-b.top;for(let U=0;U<x;++U){let H=U*S-b.left;for(let z=0;z<h;++z){let q=Number.MIN_SAFE_INTEGER,j=0,Y=0;for(let J=0;J<k;++J){let Z=V+J*A;if(Z>=0&&Z<f)for(let et=0;et<$;++et){let Q=H+et*D;if(Q>=0&&Q<d){let nt=c[B][Z][Q][z]+u[J][et][z];nt>q&&(q=nt,j=J,Y=et)}}}L[j][Y][z]+=O[B][G][U][z]}}}return{dataId:l.write(y.toTypedArray(L,o.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};var Nk={kernelName:cu,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:p}=e,l=t,c=y.toNestedArray(o.shape,l.data.get(o.dataId).values),u=y.toNestedArray(n.shape,l.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:h,outHeight:g,outWidth:x,padInfo:b,strideHeight:w,strideWidth:S,filterHeight:k,filterWidth:$,dilationHeight:A,dilationWidth:D,outShape:_}=N.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",p);y.assert(s.rank===_.length,()=>`Error in ${cu}, dy must have the same rank as output ${_.length}, but got ${s.rank}`);let O=y.toNestedArray(_,l.data.get(s.dataId).values),L=y.makeZerosNestedTypedArray(o.shape,o.dtype);for(let B=0;B<m;++B)for(let G=0;G<g;++G){let V=G*w-b.top;for(let U=0;U<x;++U){let H=U*S-b.left;for(let z=0;z<h;++z){let q=Number.MIN_SAFE_INTEGER,j=V<0?0:V,Y=H<0?0:H;for(let J=0;J<k;++J){let Z=V+J*A;if(Z>=0&&Z<f)for(let et=0;et<$;++et){let Q=H+et*D;if(Q>=0&&Q<d){let nt=c[B][Z][Q][z]+u[J][et][z];nt>q&&(q=nt,j=Z,Y=Q)}}}L[B][j][Y][z]+=O[B][G][U][z]}}}return{dataId:l.write(y.toTypedArray(L,o.dtype),o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function Mo(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;W(n,"sum");let i;n.dtype==="bool"?i=xr({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):i=Se({inputs:{x:n},backend:e});let p=i.shape.length,l=y.parseAxisParam(s,i.shape),c=N.getAxesPermutation(l,p),u=l,m=i;c!=null&&(m=Wt({inputs:{x:i},backend:e,attrs:{perm:c}}),u=N.getInnerMostAxes(u.length,p)),N.assertAxesAreInnerMostDims("sum",u,m.shape.length);let[f,d]=N.computeOutAndReduceShapes(m.shape,u),h=N.upcastType(m.dtype,"int32"),g=Pp(e,f,h),x=y.sizeFromShape(d),b=e.data.get(g.dataId).values,w=e.data.get(m.dataId).values;for(let S=0;S<b.length;++S){let k=S*x,$=0;for(let A=0;A<x;++A)$+=w[k+A];b[S]=$}if(a){let S=N.expandShapeToKeepDim(g.shape,l),k=g;g=bt({inputs:{x:g},backend:e,attrs:{shape:S}}),e.disposeIntermediateTensorInfo(k)}return e.disposeIntermediateTensorInfo(i),c!=null&&e.disposeIntermediateTensorInfo(m),g}var vk={kernelName:"Sum",backendName:"cpu",kernelFunc:Mo};function Xz(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:p}=N.decodeEinsumEquation(n,s.length);N.checkEinsumDimSizes(a.length,p,s);let{path:l,steps:c}=N.getEinsumComputePath(i,p),u=c.length,m=null,f=a.length,d=[];for(let h=0;h<u;++h){for(let g of c[h]){let{permutationIndices:x,expandDims:b}=N.getEinsumPermutation(f,p[g]),w;N.isIdentityPermutation(x)?w=s[g]:(w=Wt({inputs:{x:s[g]},backend:e,attrs:{perm:x}}),d.push(w));let S=w.shape.slice();for(let k=0;k<b.length;++k)S.splice(b[k],0,1);y.arraysEqual(w.shape,S)||(w=bt({inputs:{x:w},backend:e,attrs:{shape:S}}),d.push(w)),m===null?m=w:(m=Vi({inputs:{a:w,b:m},backend:e}),d.push(m))}h<u-1&&(l[h]>=0&&(m=Mo({inputs:{x:m},backend:e,attrs:{axis:l[h]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let h of d)h!==m&&e.disposeIntermediateTensorInfo(h);return m}var kk={kernelName:Ps,backendName:"cpu",kernelFunc:Xz};function jz(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t;W([o,n],"eluGrad");let s=new Float32Array(y.sizeFromShape(n.shape)),a=e.data.get(n.dataId).values,i=e.data.get(o.dataId).values;for(let p=0;p<a.length;++p){let l=a[p];l>=1?s[p]=i[p]:s[p]=i[p]*(l+1)}return e.makeTensorInfo(n.shape,"float32",s)}var Ek={kernelName:il,backendName:"cpu",kernelFunc:jz};var Yz=N.ERF_P,Zz=N.ERF_A1,Qz=N.ERF_A2,Jz=N.ERF_A3,tW=N.ERF_A4,eW=N.ERF_A5,rW=ut("Erf",r=>{let t=Math.sign(r),e=Math.abs(r),o=1/(1+Yz*e);return t*(1-((((eW*o+tW)*o+Jz)*o+Qz)*o+Zz)*o*Math.exp(-e*e))}),$k={kernelName:"Erf",backendName:"cpu",kernelFunc:rW};function Qp(r){let{inputs:t,backend:e,attrs:o}=r,{input:n}=t,{dim:s}=o,a=n.shape.length,i=n.shape.slice(),p=s;return s<0&&(y.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+s+1),i.splice(p,0,1),bt({inputs:{x:n},backend:e,attrs:{shape:i}})}var Rk={kernelName:Vs,backendName:"cpu",kernelFunc:Qp};var oW=wt((r,t)=>r/t),Jc=$t(en,oW),tu={kernelName:en,backendName:"cpu",kernelFunc:Jc};function kd(r,t,e){let o=r.shape,n=o[0],s=o[1],a=e.data.get(r.dataId),i=a.complexTensorInfos.real,p=a.complexTensorInfos.imag,l=[n,s],c=y.sizeFromShape(l),u=y.getTypedArrayFromDType("float32",c),m=y.getTypedArrayFromDType("float32",c);for(let g=0;g<n;g++){let x=Cr({inputs:{x:i},backend:e,attrs:{begin:[g,0],size:[1,s]}}),b=Cr({inputs:{x:p},backend:e,attrs:{begin:[g,0],size:[1,s]}}),w=le({inputs:{real:x,imag:b},backend:e}),{real:S,imag:k}=nW(w,t,e),$=N.mergeRealAndImagArrays(S,k);for(let A=0;A<s;A++){let D=N.getComplexWithIndex($,A);u[g*s+A]=D.real,m[g*s+A]=D.imag}e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),e.disposeIntermediateTensorInfo(w)}let f=e.makeTensorInfo(l,"float32",u),d=e.makeTensorInfo(l,"float32",m),h=le({inputs:{real:f,imag:d},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),h}function nW(r,t,e){let o=y.sizeFromShape(r.shape),n=e.data.get(r.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,a=e.data.get(n.complexTensorInfos.imag.dataId).values;if(sW(o)){let i=Ay(s,a,o,t,e),p=[r.shape[0],r.shape[1]];if(t){let l=e.makeTensorInfo(p,"float32",i.real),c=e.makeTensorInfo(p,"float32",i.imag),u=e.makeTensorInfo([],"float32",y.createScalarValue(o,"float32")),m=Se({inputs:{x:u},backend:e}),f=tu.kernelFunc({inputs:{a:l,b:u},backend:e}),d=tu.kernelFunc({inputs:{a:c,b:m},backend:e}),h=e.data.get(f.dataId).values,g=e.data.get(d.dataId).values;return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),{real:h,imag:g}}return i}else{let i=N.mergeRealAndImagArrays(s,a),p=aW(i,o,t);return N.splitRealAndImagArrays(p)}}function sW(r){return(r&r-1)===0}function Ay(r,t,e,o,n){if(e===1)return{real:r,imag:t};let s=N.mergeRealAndImagArrays(r,t),a=e/2,i=N.complexWithEvenIndex(s),p=i.real,l=i.imag,c=[p.length],u=n.makeTensorInfo(c,"float32",p),m=n.makeTensorInfo(c,"float32",l),f=le({inputs:{real:u,imag:m},backend:n}),d=N.complexWithOddIndex(s),h=d.real,g=d.imag,x=[h.length],b=n.makeTensorInfo(x,"float32",h),w=n.makeTensorInfo(x,"float32",g),S=le({inputs:{real:b,imag:w},backend:n}),k=Ay(p,l,a,o,n),$=k.real,A=k.imag,D=[$.length],_=n.makeTensorInfo(D,"float32",$),O=n.makeTensorInfo(D,"float32",A),L=le({inputs:{real:_,imag:O},backend:n}),M=Ay(h,g,a,o,n),B=M.real,G=M.imag,V=[B.length],U=n.makeTensorInfo(V,"float32",B),H=n.makeTensorInfo(V,"float32",G),z=le({inputs:{real:U,imag:H},backend:n}),q=N.exponents(e,o),j=[q.real.length],Y=n.makeTensorInfo(j,"float32",q.real),J=n.makeTensorInfo(j,"float32",q.imag),Z=le({inputs:{real:Y,imag:J},backend:n}),et=Vi({inputs:{a:Z,b:z},backend:n}),Q=po({inputs:{a:L,b:et},backend:n}),nt=Wc({inputs:{a:L,b:et},backend:n}),pt=gr({inputs:{input:Q},backend:n}),mt=gr({inputs:{input:nt},backend:n}),ft=co({inputs:{input:Q},backend:n}),Tt=co({inputs:{input:nt},backend:n}),vt=os({inputs:[pt,mt],backend:n,attrs:{axis:0}}),Pt=os({inputs:[ft,Tt],backend:n,attrs:{axis:0}}),Vt=n.data.get(vt.dataId).values,Ut=n.data.get(Pt.dataId).values;return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(b),n.disposeIntermediateTensorInfo(w),n.disposeIntermediateTensorInfo(S),n.disposeIntermediateTensorInfo(_),n.disposeIntermediateTensorInfo(O),n.disposeIntermediateTensorInfo(L),n.disposeIntermediateTensorInfo(U),n.disposeIntermediateTensorInfo(H),n.disposeIntermediateTensorInfo(z),n.disposeIntermediateTensorInfo(Y),n.disposeIntermediateTensorInfo(J),n.disposeIntermediateTensorInfo(Z),n.disposeIntermediateTensorInfo(et),n.disposeIntermediateTensorInfo(Q),n.disposeIntermediateTensorInfo(nt),n.disposeIntermediateTensorInfo(pt),n.disposeIntermediateTensorInfo(ft),n.disposeIntermediateTensorInfo(mt),n.disposeIntermediateTensorInfo(Tt),n.disposeIntermediateTensorInfo(vt),n.disposeIntermediateTensorInfo(Pt),{real:Vt,imag:Ut}}function aW(r,t,e){let o=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,a=0;for(let i=0;i<t;i++){let p=N.exponent(n*i,t,e),l=N.getComplexWithIndex(r,i);s+=l.real*p.real-l.imag*p.imag,a+=l.real*p.imag+l.imag*p.real}e&&(s/=t,a/=t),N.assignToTypedArray(o,s,a,n)}return o}function iW(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=bt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),p=kd(i,!1,e),l=bt({inputs:{x:p},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(p),l}var Ak={kernelName:"FFT",backendName:"cpu",kernelFunc:iW};function eu(r){let{backend:t,attrs:e}=r,{shape:o,value:n,dtype:s}=e,a=s||y.inferDtype(n),i=y.getArrayFromDType(a,y.sizeFromShape(o));return pW(i,n,a),t.makeTensorInfo(o,a,i)}var Dk={kernelName:Gs,backendName:"cpu",kernelFunc:eu};function pW(r,t,e){r.fill(t)}var Fk={kernelName:zs,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,n=e,s=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[a,i,p,l]=o.shape,c=n.data.get(o.dataId).values;for(let m=0;m<a;m++){let f=m*p*i*l;for(let d=0;d<i;d++){let h=d*(p*l);for(let g=0;g<p;g++){let x=g*l;for(let b=0;b<l;b++){let w=Math.round(p-g-1),S=f+h+x+b,k=c[S];if(w>=0&&w<p){let $=w*l,A=f+h+$+b;k=c[A]}s[S]=k}}}}return{dataId:n.write(s,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var lW=wt((r,t)=>Math.floor(r/t)),cW=$t(sn,lW,null,"int32"),_k={kernelName:sn,backendName:"cpu",kernelFunc:cW};function uW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,h=$y({inputs:{x:n,filter:s},backend:e,attrs:{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m}});if(a){let g=h;if(c==="NCHW"&&a.shape.length===1&&a.shape[0]!==1){let x=bt({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});h=po({inputs:{a:h,b:x},backend:e}),e.disposeIntermediateTensorInfo(x)}else h=po({inputs:{a:h,b:a},backend:e});e.disposeIntermediateTensorInfo(g)}if(f){let g=h;if(c==="NCHW"&&f==="prelu"&&i.shape.length===1&&i.shape[0]!==1){let x=bt({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});h=Xi(e,h,f,x,d),e.disposeIntermediateTensorInfo(x)}else h=Xi(e,h,f,i,d);e.disposeIntermediateTensorInfo(g)}return h}var Ok={kernelName:Ln,backendName:"cpu",kernelFunc:uW};function mW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,h=Ry({inputs:{x:n,filter:s},backend:e,attrs:{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m}});if(a){let g=h;h=po({inputs:{a:h,b:a},backend:e}),e.disposeIntermediateTensorInfo(g)}if(f){let g=h;h=Xi(e,h,f,i,d),e.disposeIntermediateTensorInfo(g)}return h}var Pk={kernelName:Mn,backendName:"cpu",kernelFunc:mW};function fW(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=y.sizeFromShape(o.shape),a=n.shape,i=a[a.length-1],[p,l,c,u]=N.prepareAndValidate(o,n);if(l===0)return e.makeTensorInfo(p,o.dtype,[]);let m=e.data.get(n.dataId).values,f=e.bufferSync(o),d=Pm(m,f,o.dtype,l,i,c,u,o.shape,s);return e.makeTensorInfo(p,o.dtype,d.values)}var Lk={kernelName:Hs,backendName:"cpu",kernelFunc:fW};function dW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o;W([n,s],"gatherV2");let p=y.parseAxisParam(a,n.shape)[0],l=e.data.get(s.dataId).values,c=n.shape[p];for(let S=0;S<l.length;++S){let k=l[S];y.assert(k<=c-1&&k>=0,()=>`GatherV2: the index value ${k} is not in [0, ${c-1}]`)}let u=i;i==null&&(u=0);let m=y.sizeFromShape(s.shape),f=N.segment_util.collectGatherOpShapeInfo(n,s,p,u),d=bt({inputs:{x:n},backend:e,attrs:{shape:[f.batchSize,f.outerSize,f.dimSize,f.sliceSize]}}),h=bt({inputs:{x:s},backend:e,attrs:{shape:[f.batchSize,m/f.batchSize]}}),g=[f.batchSize,f.outerSize,m/f.batchSize,f.sliceSize],x=e.bufferSync(h),b=e.bufferSync(d),w=Lm(b,x,g);return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),e.makeTensorInfo(f.outputShape,w.dtype,w.values)}var Mk={kernelName:Us,backendName:"cpu",kernelFunc:dW};function hW(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=bt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),p=kd(i,!0,e),l=bt({inputs:{x:p},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(p),l}var Bk={kernelName:qs,backendName:"cpu",kernelFunc:hW};var gW=ut(ln,r=>Number.isFinite(r)?1:0,"bool"),Vk={kernelName:ln,backendName:"cpu",kernelFunc:gW};var xW=ut(cn,r=>Math.abs(r)===1/0?1:0,"bool"),Gk={kernelName:cn,backendName:"cpu",kernelFunc:xW};var yW=ut(un,r=>Number.isNaN(r)?1:0,"bool"),zk={kernelName:un,backendName:"cpu",kernelFunc:yW};function bW(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=Mm(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var Wk={kernelName:js,backendName:"cpu",kernelFunc:bW};var CW=ut(dn,r=>Math.log1p(r)),Uk={kernelName:dn,backendName:"cpu",kernelFunc:CW};var TW=wt((r,t)=>r&&t),wW=$t(hn,TW,null,"bool"),Hk={kernelName:hn,backendName:"cpu",kernelFunc:wW};var SW=ut(gn,r=>r?0:1,"bool"),qk={kernelName:gn,backendName:"cpu",kernelFunc:SW};var IW=wt((r,t)=>r||t),NW=$t(xn,IW,null,"bool"),Kk={kernelName:xn,backendName:"cpu",kernelFunc:NW};function vW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o;W(n,"LRN");let l=n.shape[3],c=l-1,u=e.data.get(n.dataId).values,m=y.sizeFromShape(n.shape),f=new Float32Array(m);function d(h){let g=h%l,x=h-g+Math.max(0,g-s),b=h-g+Math.min(g+s,c),w=0;for(;x<=b;x++){let S=u[x];w+=S*S}return w}for(let h=0;h<m;h++){let g=d(h),x=u[h]*Math.pow(a+i*g,-p);f[h]=x}return e.makeTensorInfo(n.shape,n.dtype,f)}var Xk={kernelName:"LRN",backendName:"cpu",kernelFunc:vW};function kW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:l,beta:c}=o;W(a,"LRNGrad");let u=y.sizeFromShape(a.shape),m=a.shape[3],f=e.data.get(a.dataId).values,d=e.data.get(n.dataId).values,h=e.data.get(s.dataId).values,g=new Float32Array(u),x=u;for(let b=0;b<x;b++){let w=b%m,S=b-w+Math.max(0,w-i),k=b-w+Math.min(m,w+i+1),$=0;for(let A=S;A<k;A++)$+=Math.pow(d[A],2);$=l*$+p;for(let A=S;A<k;A++){let D=-2*l*c*d[A]*h[b]/$;b===A&&(D+=Math.pow($,-c)),D*=f[b],g[A]+=D}}return e.makeTensorInfo(a.shape,n.dtype,g)}var jk={kernelName:pl,backendName:"cpu",kernelFunc:kW};function Dy(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=e,p=n.shape,l=p.length,c=y.parseAxisParam(s,p),u=c,m=N.getAxesPermutation(u,l),f=i.data.get(n.dataId).values;if(m!=null){let S=new Array(l);for(let k=0;k<S.length;k++)S[k]=p[m[k]];f=Bp(f,p,n.dtype,m,S),u=N.getInnerMostAxes(u.length,l),p=S}W(n,"max"),N.assertAxesAreInnerMostDims("max",u,l);let[d,h]=N.computeOutAndReduceShapes(p,u),g=y.sizeFromShape(h),x=Bm(f,g,d,n.dtype),b=i.write(x,d,n.dtype),w=d;return a&&(w=N.expandShapeToKeepDim(d,c)),{dataId:b,shape:w,dtype:n.dtype}}var Yk={kernelName:"Max",backendName:"cpu",kernelFunc:Dy};function EW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;W(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,l=1;y.assert(N.eitherStridesOrDilationsAreOne(a,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=N.computePool2DInfo(n.shape,s,a,l,i,p),u;if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))u=Se({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=Zp(m,n.shape,n.dtype,f,c,"max");u=e.makeTensorInfo(c.outShape,n.dtype,d.values)}return u}var Zk={kernelName:Zs,backendName:"cpu",kernelFunc:EW};function $W(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:l}=o;W(n,"maxPool3d");let c=N.computePool3DInfo(n.shape,s,a,1,i,p,l),u=e.data.get(n.dataId).values,m=vd(u,n.shape,n.dtype,y.computeStrides(n.shape),c,"max");return e.makeTensorInfo(m.shape,"float32",m.values)}var Qk={kernelName:Qs,backendName:"cpu",kernelFunc:$W};function RW(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:l}=o;W([n,s],"maxPool3DGrad");let c=N.computePool3DInfo(s.shape,a,i,1,p,l),u=e.bufferSync(s),m=Kv(u,c),f=c.strideDepth,d=c.strideHeight,h=c.strideWidth,g=c.dilationDepth,x=c.dilationHeight,b=c.dilationWidth,w=c.effectiveFilterDepth,S=c.effectiveFilterHeight,k=c.effectiveFilterWidth,$=w-1-c.padInfo.front,A=k-1-c.padInfo.left,D=S-1-c.padInfo.top,_=rt(s.shape,"float32"),O=e.bufferSync(n);for(let L=0;L<c.batchSize;++L)for(let M=0;M<c.inChannels;++M)for(let B=0;B<c.inDepth;++B)for(let G=0;G<c.inHeight;++G)for(let V=0;V<c.inWidth;++V){let U=B-$,H=G-D,z=V-A,q=0;for(let j=0;j<w;j+=g){let Y=(U+j)/f;if(!(Y<0||Y>=c.outDepth||Math.floor(Y)!==Y))for(let J=0;J<S;J+=x){let Z=(H+J)/d;if(!(Z<0||Z>=c.outHeight||Math.floor(Z)!==Z))for(let et=0;et<k;et+=b){let Q=(z+et)/h;if(Q<0||Q>=c.outWidth||Math.floor(Q)!==Q)continue;let nt=w*S*k-1-m.get(L,Y,Z,Q,M),pt=j*S*k+J*k+et,mt=nt===pt?1:0;if(mt===0)continue;let ft=O.get(L,Y,Z,Q,M);q+=ft*mt}}}_.set(q,L,B,G,V,M)}return e.makeTensorInfo(_.shape,_.dtype,_.values)}var Jk={kernelName:cl,backendName:"cpu",kernelFunc:RW};function AW(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;W([s,a],"maxPoolGrad");let{filterSize:p,strides:l,pad:c,dimRoundingMode:u}=o,m=N.computePool2DInfo(i.shape,p,l,1,c,u),f=e.data.get(i.dataId).values,d=rt(m.outShape,i.dtype,Nd(f,i.shape,i.dtype,m).values),h=m.strideHeight,g=m.strideWidth,x=m.dilationHeight,b=m.dilationWidth,w=m.effectiveFilterHeight,S=m.effectiveFilterWidth,k=S-1-m.padInfo.left,$=w-1-m.padInfo.top,A=rt(i.shape,"float32"),D=e.data.get(n.dataId).values,_=rt(n.shape,"float32",D);for(let O=0;O<m.batchSize;++O)for(let L=0;L<m.inChannels;++L)for(let M=0;M<m.inHeight;++M)for(let B=0;B<m.inWidth;++B){let G=M-$,V=B-k,U=0;for(let H=0;H<w;H+=x){let z=(G+H)/h;if(!(z<0||z>=m.outHeight||Math.floor(z)!==z))for(let q=0;q<S;q+=b){let j=(V+q)/g;if(j<0||j>=m.outWidth||Math.floor(j)!==j)continue;let Y=w*S-1-d.get(O,z,j,L),J=H*S+q,Z=Y===J?1:0;if(Z===0)continue;let et=_.get(O,z,j,L);U+=et*Z}}A.set(U,O,M,B,L)}return e.makeTensorInfo(A.shape,A.dtype,A.values)}var tE={kernelName:ll,backendName:"cpu",kernelFunc:AW};function eE(r,t,e,o,n){let s=y.computeStrides(t),a=Zp(r,t,e,s,n,"max"),i=Nd(r,t,e,n,!0,o);return[a.values,i.values]}var rE={kernelName:Js,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,p=e;W(o,"MaxPoolWithArgmax");let l=p.data.get(o.dataId).values,c=N.computePool2DInfo(o.shape,n,s,[1,1],a),[u,m]=eE(l,o.shape,o.dtype,i,c),f=p.write(u,c.outShape,o.dtype),d=p.write(m,c.outShape,o.dtype);return[{dataId:f,shape:c.outShape,dtype:o.dtype},{dataId:d,shape:c.outShape,dtype:"int32"}]}};function DW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=y.parseAxisParam(s,n.shape),l=N.computeOutAndReduceShapes(n.shape,i)[1],c=y.sizeFromShape(l),u=[],m=e.makeTensorInfo([],"float32",new Float32Array([c]));u.push(m);let f=xr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});u.push(f);let d=Jc({inputs:{a:f,b:m},backend:e});u.push(d);let h=Mo({inputs:{x:d},backend:e,attrs:{axis:s,keepDims:a}});return u.forEach(g=>e.disposeIntermediateTensorInfo(g)),h}var oE={kernelName:ta,backendName:"cpu",kernelFunc:DW};function FW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;W(n,"min");let i=y.parseAxisParam(s,n.shape),p=i,l=N.getAxesPermutation(p,n.shape.length),c=n;l!=null&&(c=Wt({inputs:{x:n},backend:e,attrs:{perm:l}}),p=N.getInnerMostAxes(p.length,n.shape.length)),N.assertAxesAreInnerMostDims("min",p,c.shape.length);let[u,m]=N.computeOutAndReduceShapes(c.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(u),c.dtype),h=e.data.get(c.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,w=h[b];for(let S=0;S<f;++S){let k=h[b+S];(Number.isNaN(k)||k<w)&&(w=k)}d[x]=w}l!=null&&e.disposeIntermediateTensorInfo(c);let g=e.makeTensorInfo(u,c.dtype,d);if(a){let x=N.expandShapeToKeepDim(u,i),b=bt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),b}return g}var nE={kernelName:"Min",backendName:"cpu",kernelFunc:FW};function _W(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,mode:a}=o;W(n,"mirrorPad");let i=s.map((w,S)=>w[0]+n.shape[S]+w[1]),p=s.map(w=>w[0]),l=s.map((w,S)=>w[0]+n.shape[S]),c=a==="reflect"?0:1,u=e.data.get(n.dataId).values,m=n.shape.length,f=y.computeStrides(n.shape),d=y.sizeFromShape(i),h=i.length,g=y.computeStrides(i),x=y.getTypedArrayFromDType(n.dtype,d);for(let w=0;w<d;w++){let S=y.indexToLoc(w,h,g);for(let $=0;$<h;$++)S[$]<p[$]?S[$]=p[$]*2-S[$]-c:S[$]>=l[$]&&(S[$]=(l[$]-1)*2-S[$]+c);S=S.map(($,A)=>$-p[A]);let k=y.locToIndex(S,m,f);x[w]=u[k]}return{dataId:e.write(x,i,n.dtype),shape:i,dtype:n.dtype}}var sE={kernelName:ea,backendName:"cpu",kernelFunc:_W};var OW=wt(((r,t)=>{let e=r%t;return r<0&&t<0||r>=0&&t>=0?e:(e+t)%t})),PW=$t("Mod",OW),aE={kernelName:"Mod",backendName:"cpu",kernelFunc:PW};var pE=Ld(Tg());function Fy(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=n.shape.length,i=s;if(i===-1&&(i=a-1),i!==a-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${a} and dim was ${i}`);let p=y.parseAxisParam([i],n.shape),l=Dy({inputs:{x:n},backend:e,attrs:{reductionIndices:p,keepDims:!1}}),c=N.expandShapeToKeepDim(l.shape,p),u=bt({inputs:{x:l},backend:e,attrs:{shape:c}}),m=Wc({inputs:{a:n,b:u},backend:e}),f=_x({inputs:{x:m},backend:e}),d=Mo({inputs:{x:f},backend:e,attrs:{axis:p,keepDims:!1}}),h=bt({inputs:{x:d},backend:e,attrs:{shape:c}}),g=Jc({inputs:{a:f,b:h},backend:e});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),g}var iE={kernelName:$a,backendName:"cpu",kernelFunc:Fy};function LW(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o;W(n,"multinomial");let p=i?n:Fy({inputs:{logits:n},backend:e,attrs:{dim:-1}}),l=p.shape[0],c=p.shape[1],u=e.data.get(p.dataId).values,m=[l,s],f=y.makeZerosTypedArray(y.sizeFromShape(m),"int32");for(let d=0;d<l;++d){let h=d*c,g=new Float32Array(c-1);g[0]=u[h];for(let w=1;w<g.length;++w)g[w]=g[w-1]+u[h+w];let x=pE.alea(a.toString()),b=d*s;for(let w=0;w<s;++w){let S=x();f[b+w]=g.length;for(let k=0;k<g.length;k++)if(S<g[k]){f[b+w]=k;break}}}return i||e.disposeIntermediateTensorInfo(p),e.makeTensorInfo(m,"int32",f)}var lE={kernelName:oa,backendName:"cpu",kernelFunc:LW};var MW=he.nonMaxSuppressionV3Impl;function BW(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p}=o;W(n,"NonMaxSuppression");let l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,{selectedIndices:u}=MW(l,c,a,i,p);return e.makeTensorInfo([u.length],"int32",new Int32Array(u))}var cE={kernelName:na,backendName:"cpu",kernelFunc:BW};var VW=he.nonMaxSuppressionV4Impl;function GW(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:l}=o;W(n,"NonMaxSuppressionPadded");let c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,{selectedIndices:m,validOutputs:f}=VW(c,u,a,i,p,l);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var uE={kernelName:sa,backendName:"cpu",kernelFunc:GW};var zW=he.nonMaxSuppressionV5Impl;function WW(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,softNmsSigma:l}=o;W(n,"NonMaxSuppressionWithScore");let c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,m=a,f=i,d=p,h=l,{selectedIndices:g,selectedScores:x}=zW(c,u,m,f,d,h);return[e.makeTensorInfo([g.length],"int32",new Int32Array(g)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var mE={kernelName:aa,backendName:"cpu",kernelFunc:WW};function UW(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o;W(n,"oneHot");let l=y.sizeFromShape(n.shape),c=new Float32Array(l*a);c.fill(p);let u=e.data.get(n.dataId).values;for(let m=0;m<l;++m)u[m]>=0&&u[m]<a&&(c[m*a+u[m]]=i);return e.makeTensorInfo([...n.shape,a],s,c)}var fE={kernelName:pa,backendName:"cpu",kernelFunc:UW};function ru(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(o.dtype==="complex64"){let n=gr({inputs:{input:o},backend:e}),s=ru({inputs:{x:n},backend:e}),a=co({inputs:{input:o},backend:e}),i=ru({inputs:{x:a},backend:e}),p=le({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return eu({backend:e,attrs:{shape:o.shape,value:0,dtype:o.dtype}})}var dE={kernelName:qa,backendName:"cpu",kernelFunc:ru};function hE(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(o.dtype==="complex64"){let n=gr({inputs:{input:o},backend:e}),s=hE({inputs:{x:n},backend:e}),a=co({inputs:{input:o},backend:e}),i=ru({inputs:{x:a},backend:e}),p=le({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return eu({backend:e,attrs:{shape:o.shape,value:1,dtype:o.dtype}})}var gE={kernelName:ia,backendName:"cpu",kernelFunc:hE};function _y(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Qp({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(c=>{y.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(c=>{let u=Qp({inputs:{input:c},backend:e,attrs:{dim:n}});return i.push(u),u}),l=os({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(c=>e.disposeIntermediateTensorInfo(c)),l}var xE={kernelName:la,backendName:"cpu",kernelFunc:_y};function HW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;W(n,"pad");let i=s.map((b,w)=>b[0]+n.shape[w]+b[1]),p=s.map(b=>b[0]),l=e.data.get(n.dataId).values,c=y.sizeFromShape(n.shape),u=n.shape.length,m=y.computeStrides(n.shape),f=y.sizeFromShape(i),d=i.length,h=y.computeStrides(i),g=y.getTypedArrayFromDType(n.dtype,f);a!==0&&g.fill(a);for(let b=0;b<c;b++){let S=y.indexToLoc(b,u,m).map(($,A)=>$+p[A]),k=y.locToIndex(S,d,h);g[k]=l[b]}return{dataId:e.write(g,i,n.dtype),shape:i,dtype:n.dtype}}var Ed={kernelName:ca,backendName:"cpu",kernelFunc:HW};var qW=wt((r,t)=>Math.pow(r,t)),KW=$t("Pow",qW),yE={kernelName:"Pow",backendName:"cpu",kernelFunc:KW};function XW(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,p=n.map(x=>e.data.get(x.dataId).values),l=n.map(x=>x.shape),c=e.data.get(s.dataId).values,u=e.data.get(a.dataId).values,[m,f,d]=Vm(p,l,c,s.shape,s.dtype,u,a.shape,i),h=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),g=e.makeTensorInfo(d,s.dtype,f);return h.concat([g])}var bE={kernelName:da,backendName:"cpu",kernelFunc:XW};function jW(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:p}=o,l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=e.data.get(a.dataId).values,m=i.map(g=>e.data.get(g.dataId).values),f=i.map(g=>g.shape),[d,h]=Gm(l,n.shape,c,s.shape,s.dtype,u,a.shape,m,f,p);return e.makeTensorInfo(d,s.dtype,h)}var CE={kernelName:ha,backendName:"cpu",kernelFunc:jW};function YW(r){let{backend:t,attrs:e}=r,{start:o,stop:n,dtype:s,step:a}=e,i=zm(o,n,a,s);return t.makeTensorInfo([i.length],s,i)}var TE={kernelName:ga,backendName:"cpu",kernelFunc:YW};var ZW=ut(wn,r=>1/r),wE={kernelName:wn,backendName:"cpu",kernelFunc:ZW};function QW(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;W(n,"resizeBilinear");let p=y.computeStrides(n.shape),[l,c]=i,[u,m,f,d]=n.shape,h=e.data.get(n.dataId).values,g=new Float32Array(y.sizeFromShape([u,l,c,d])),x=[s&&l>1?m-1:m,s&&c>1?f-1:f],b=[s&&l>1?l-1:l,s&&c>1?c-1:c],w=0,S=x[0]/b[0],k=x[1]/b[1];for(let $=0;$<u;$++)for(let A=0;A<l;A++){let D;a?D=S*(A+.5)-.5:D=S*A;let _=Math.max(0,Math.floor(D)),O=D-_,L=Math.min(m-1,Math.ceil(D)),M=$*p[0]+_*p[1],B=$*p[0]+L*p[1];for(let G=0;G<c;G++){let V;a?V=k*(G+.5)-.5:V=k*G;let U=Math.max(0,Math.floor(V)),H=V-U,z=Math.min(f-1,Math.ceil(V)),q=M+U*p[2],j=B+U*p[2],Y=M+z*p[2],J=B+z*p[2];for(let Z=0;Z<d;Z++){let et=h[q+Z],Q=h[j+Z],nt=h[Y+Z],pt=h[J+Z],mt=et+(nt-et)*H,ft=Q+(pt-Q)*H,Tt=mt+(ft-mt)*O;g[w++]=Tt}}}return e.makeTensorInfo([u,l,c,d],"float32",g)}var SE={kernelName:Ca,backendName:"cpu",kernelFunc:QW};function JW(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;W([s,n],"resizeBilinearGrad");let i=y.computeStrides(n.shape),[p,l,c,u]=n.shape,[,m,f]=s.shape,d=new Float32Array(p*l*c*u),h=[a&&m>1?l-1:l,a&&f>1?c-1:c],g=[a&&m>1?m-1:m,a&&f>1?f-1:f],x=h[0]/g[0],b=h[1]/g[1],w=e.data.get(s.dataId).values,S=0;for(let k=0;k<p;k++){let $=k*i[0];for(let A=0;A<m;A++){let D=A*x,_=Math.floor(D),O=Math.min(Math.ceil(D),l-1),L=$+_*i[1],M=$+O*i[1],B=D-_,G=1-B;for(let V=0;V<f;V++){let U=V*b,H=Math.floor(U),z=Math.min(Math.ceil(U),c-1),q=U-H,j=1-q,Y=L+H*i[2],J=L+z*i[2],Z=M+H*i[2],et=M+z*i[2],Q=G*j,nt=G*q,pt=B*j,mt=B*q;for(let ft=0;ft<u;ft++){let Tt=w[S++];d[Y+ft]+=Tt*Q,d[J+ft]+=Tt*nt,d[Z+ft]+=Tt*pt,d[et+ft]+=Tt*mt}}}}return e.makeTensorInfo([p,c,l,u],"float32",d)}var IE={kernelName:ml,backendName:"cpu",kernelFunc:JW};function t4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;W(n,"resizeNearestNeighbor");let p=y.computeStrides(n.shape),[l,c]=i,[u,m,f,d]=n.shape,h=e.data.get(n.dataId).values,g=new Float32Array(u*l*c*d),x=[s&&l>1?m-1:m,s&&c>1?f-1:f],b=[s&&l>1?l-1:l,s&&c>1?c-1:c],w=x[0]/b[0],S=x[1]/b[1],k=0;for(let $=0;$<u;$++){let A=$*p[0];for(let D=0;D<l;D++){let _=a?w*(D+.5):w*D,O=Math.min(m-1,s?Math.round(_):Math.floor(_));a&&(O=Math.max(0,O));let L=A+O*p[1];for(let M=0;M<c;M++){let B=a?S*(M+.5):S*M,G=Math.min(f-1,s?Math.round(B):Math.floor(B));a&&(G=Math.max(0,G));let V=L+G*p[2];for(let U=0;U<d;U++){let H=h[V+U];g[k++]=H}}}}return e.makeTensorInfo([u,l,c,d],n.dtype,g)}var NE={kernelName:ba,backendName:"cpu",kernelFunc:t4};function e4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;W([s,n],"resizeNearestNeighborGrad");let i=y.computeStrides(n.shape),p=y.computeStrides(s.shape),[l,c,u,m]=n.shape,[,f,d]=s.shape,h=new Float32Array(l*c*u*m),g=e.data.get(s.dataId).values,x=[a&&f>1?c-1:c,a&&d>1?u-1:u],b=[a&&f>1?f-1:f,a&&d>1?d-1:d],w=x[0]/b[0],S=x[1]/b[1],k=1/w,$=1/S,A=Math.ceil(k)*2+2,D=Math.ceil($)*2+2;for(let _=0;_<l;_++){let O=_*i[0];for(let L=0;L<c;L++){let M=O+L*i[1],B=Math.floor(L*k),G=Math.floor(B-A/2);for(let V=0;V<u;V++){let U=M+V*i[2],H=Math.floor(V*$),z=Math.floor(H-D/2);for(let q=0;q<m;q++){let j=0;for(let Y=0;Y<A;Y++){let J=Y+G;if(J<0||J>=f)continue;let Z=O+J*p[1],et=J*w,Q=Math.min(c-1,a?Math.round(et):Math.floor(et));if(L===Q)for(let nt=0;nt<D;nt++){let pt=nt+z;if(pt<0||pt>=d)continue;let mt=Z+pt*p[2],ft=pt*S,Tt=Math.min(u-1,a?Math.round(ft):Math.floor(ft));V===Tt&&(j+=g[mt+q])}}h[U+q]=j}}}}return e.makeTensorInfo(n.shape,n.dtype,h)}var vE={kernelName:ul,backendName:"cpu",kernelFunc:e4};function r4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o;W(n,"reverse");let a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return Se({inputs:{x:n},backend:e});let p=new At(n.shape,n.dtype),l=e.bufferSync(n);for(let c=0;c<p.size;c++){let u=p.indexToLoc(c),m=u.slice();i.forEach(f=>m[f]=n.shape[f]-1-m[f]),p.set(l.get(...m),...u)}return e.makeTensorInfo(p.shape,p.dtype,p.values)}var kE={kernelName:Ta,backendName:"cpu",kernelFunc:r4};var EE={kernelName:Ka,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,p=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[l,c,u,m]=o.shape,[f,d]=N.getImageCenter(a,c,u),h=255,g=Math.sin(n),x=Math.cos(n),b=i.data.get(o.dataId).values;for(let S=0;S<l;S++){let k=S*u*c*m;for(let $=0;$<c;$++){let A=$*(u*m);for(let D=0;D<u;D++){let _=D*m;for(let O=0;O<m;O++){let L=[l,$,D,O],M=L[2],B=L[1],G=(M-f)*x-(B-d)*g,V=(M-f)*g+(B-d)*x;G=Math.round(G+f),V=Math.round(V+d);let U=s;if(typeof s!="number"&&(O===3?U=h:U=s[O]),G>=0&&G<u&&V>=0&&V<c){let z=V*(u*m),q=G*m,j=k+z+q+O;U=b[j]}let H=k+A+_+O;p[H]=U}}}}return{dataId:i.write(p,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var o4=ut(Nn,r=>{let t=Math.floor(r);return r-t<.5?Math.floor(r):r-t>.5?Math.ceil(r):t%2===0?t:t+1}),$E={kernelName:Nn,backendName:"cpu",kernelFunc:o4};function n4(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:p,sliceSize:l,strides:c,outputSize:u}=N.calculateShapes(s,n,a),m=!0,f=e.bufferSync(n),d=e.bufferSync(s),h=_o(f,d,a,u,l,p,i,c,0,m);return e.makeTensorInfo(a,h.dtype,h.values)}var RE={kernelName:wa,backendName:"cpu",kernelFunc:n4};function s4(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<t?e=n+1:o=n;return o}function a4(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<=t?e=n+1:o=n;return o}function AE(r,t,e,o,n,s){let a=y.getArrayFromDType("int32",e*n);for(let i=0;i<e;++i){let p=r.slice(i*o,(i+1)*o),l=i*n;for(let c=0;c<n;++c)a[l+c]=s==="left"?s4(p,t[c+l]):a4(p,t[c+l])}return a}function i4(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,l=AE(i,p,n.shape[0],n.shape[1],s.shape[1],a);return e.makeTensorInfo(s.shape,"int32",l)}var DE={kernelName:Sa,backendName:"cpu",kernelFunc:i4};function p4(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t;W([o,n,s],"select");let a=o.shape.length,i=e.data.get(o.dataId).values,p=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=Zt(n.dtype,s.dtype),u=y.makeZerosTypedArray(y.sizeFromShape(n.shape),c),m=0,f=a===0||a>1||n.shape.length===1?1:y.sizeFromShape(n.shape.slice(1));for(let d=0;d<i.length;d++)for(let h=0;h<f;h++)i[d]===1?u[m++]=p[d]:u[m++]=l[d];return e.makeTensorInfo(n.shape,c,u)}var FE={kernelName:Ia,backendName:"cpu",kernelFunc:p4};var l4=N.SELU_SCALEALPHA,c4=N.SELU_SCALE,u4=ut(kn,r=>r>=0?c4*r:l4*(Math.exp(r)-1)),_E={kernelName:kn,backendName:"cpu",kernelFunc:u4};var m4=ut($n,r=>r<0?-1:r>0?1:0),OE={kernelName:$n,backendName:"cpu",kernelFunc:m4};var f4=ut("Sin",r=>Math.sin(r)),PE={kernelName:"Sin",backendName:"cpu",kernelFunc:f4};var d4=ut(En,r=>Math.sinh(r)),LE={kernelName:En,backendName:"cpu",kernelFunc:d4};var h4=11920928955078125e-23,ME=Math.log(h4)+2,g4=ut(An,r=>{let t=r>-ME,e=r<ME,o=Math.exp(r),n;return e?n=o:t?n=r:n=Math.log(1+o),n}),BE={kernelName:An,backendName:"cpu",kernelFunc:g4};function x4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;W([n],"spaceToBatchND");let i=y.sizeFromShape(s),p=[[0,0]];p.push(...a);for(let $=1+s.length;$<n.shape.length;++$)p.push([0,0]);let l=Ed.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),c=N.getReshaped(l.shape,s,i,!1),u=N.getPermuted(c.length,s.length,!1),m=N.getReshapedPermuted(l.shape,s,i,!1),h=bt({inputs:{x:l},backend:e,attrs:{shape:c}}),b=Wt({inputs:{x:h},backend:e,attrs:{perm:u}}),k=bt({inputs:{x:b},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(b),k}var VE={kernelName:ka,backendName:"cpu",kernelFunc:x4};function y4(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.data.get(o.dataId).values,p=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=e.data.get(a.dataId).values[0],[u,m,f,d,h]=Wm(i,o.shape,o.dtype,p,n.dtype,l,c);return[e.makeTensorInfo(m,o.dtype,u),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(g=>Number(g)))),e.makeTensorInfo([h.length],o.dtype,new Int32Array(h))]}var GE={kernelName:Ra,backendName:"cpu",kernelFunc:y4};function b4(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.data.get(n.dataId).values),i=e.data.get(o.dataId).values,p=Array.from(e.data.get(s.dataId).values),[l,c,u]=Um(i,o.shape,o.dtype,a,p);return[e.makeTensorInfo(c,o.dtype,l),e.makeTensorInfo([u.length],s.dtype,new Int32Array(u))]}var zE={kernelName:Aa,backendName:"cpu",kernelFunc:b4};function C4(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[l,c]=Vp(a,o.shape,o.dtype,i,p,!0);return e.makeTensorInfo(c,o.dtype,l)}var WE={kernelName:Da,backendName:"cpu",kernelFunc:C4};function T4(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[l,c]=Vp(a,o.shape,o.dtype,i,p);return e.makeTensorInfo(c,o.dtype,l)}var UE={kernelName:Fa,backendName:"cpu",kernelFunc:T4};function w4(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:p,numUpdates:l,sliceSize:c,strides:u,outputSize:m}=N.calculateShapes(s,n,i),f=!1,d=e.bufferSync(n),h;switch(s.dtype){case"bool":{let g=e.bufferSync(s),x=!!e.data.get(a.dataId).values[0];h=_o(d,g,i,m,c,l,p,u,x,f);break}case"float32":{let g=e.bufferSync(s),x=e.data.get(a.dataId).values[0];h=_o(d,g,i,m,c,l,p,u,x,f);break}case"int32":{let g=e.bufferSync(s),x=e.data.get(a.dataId).values[0];h=_o(d,g,i,m,c,l,p,u,x,f);break}case"string":{let g=e.bufferSync(s),x=y.decodeString(e.data.get(a.dataId).values[0]);h=_o(d,g,i,m,c,l,p,u,x,f);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(i,h.dtype,h.values)}var HE={kernelName:_a,backendName:"cpu",kernelFunc:w4};function S4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],p=N.prepareSplitSize(n,s,i),l=new Array(n.shape.length).fill(0),c=n.shape.slice();return p.map(u=>{let m=[...c];m[i]=u;let f=Cr({inputs:{x:n},backend:e,attrs:{begin:l,size:m}});return l[i]+=u,f})}var qE={kernelName:Ea,backendName:"cpu",kernelFunc:S4};var KE={kernelName:fl,backendName:"cpu",kernelFunc:({inputs:r,backend:t})=>{let{x:e}=r,o=t;W(e,"square");let n=o.data.get(e.dataId).values,s=new Float32Array(n.length);for(let i=0;i<n.length;++i){let p=n[i];s[i]=p*p}return{dataId:o.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}};var I4=ut(On,(r,t)=>{let e=t;return isNaN(r)?NaN:r>0?1:e.alpha}),XE={kernelName:On,backendName:"cpu",kernelFunc:I4};function N4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:p,endMask:l,ellipsisMask:c,newAxisMask:u,shrinkAxisMask:m}=o;W(n,"stridedSlice");let{finalShapeSparse:f,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:b,end:w,strides:S}=ie.sliceInfo(n.shape,s,a,i,p,l,c,u,m),k;if(h)k=bt({inputs:{x:n},backend:e,attrs:{shape:d}});else if(g||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let $=ie.computeOutShape(b,w,S),A=Cr({inputs:{x:n},backend:e,attrs:{begin:b,size:$}});k=bt({inputs:{x:A},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(A)}else{let $=e.bufferSync(n),A=Hm(f,$,S,b);k=e.makeTensorInfo(d,A.dtype,A.values)}return k}var jE={kernelName:Oa,backendName:"cpu",kernelFunc:N4};function v4(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:p,preserveShortSequences:l}=o,{data:c,dataSplits:u}=t,m=e.data.get(c.dataId).values,f=e.data.get(u.dataId).values,[d,h]=qm(m,f,n,s,a,i,p,l);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(u.shape,"int32",h)]}var YE={kernelName:Pa,backendName:"cpu",kernelFunc:v4};function k4(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values[0],[l,c,u]=Km(i,p,n),m=c.length;return[e.makeTensorInfo([m,2],"int32",l),e.makeTensorInfo([m],"string",c),e.makeTensorInfo([2],"int32",new Int32Array(u))]}var ZE={kernelName:La,backendName:"cpu",kernelFunc:k4};function E4(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.data.get(s.dataId).values,i=Xm(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var QE={kernelName:Ma,backendName:"cpu",kernelFunc:E4};var $4=ut("Tan",r=>Math.tan(r)),JE={kernelName:"Tan",backendName:"cpu",kernelFunc:$4};var R4=ut(_n,r=>Math.tanh(r)),t$={kernelName:_n,backendName:"cpu",kernelFunc:R4};function A4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;W(n,"tile");let a=jm(e.bufferSync(n),s);return e.makeTensorInfo(a.shape,a.dtype,a.values)}var e$={kernelName:yo,backendName:"cpu",kernelFunc:A4};function D4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o;W(n,"topk");let i=e.data.get(n.dataId).values,[p,l]=Ym(i,n.shape,n.dtype,s,a);return[e.makeTensorInfo(p.shape,p.dtype,p.values),e.makeTensorInfo(l.shape,l.dtype,l.values)]}var r$={kernelName:Ga,backendName:"cpu",kernelFunc:D4};function F4(r){let{inputs:t,attrs:e,backend:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:p,outputShape:l}=e,[c,u,m,f]=n.shape,[d,h]=l!=null?l:[u,m],g=[c,d,h,f],x=y.computeStrides(n.shape),b=x[0],w=x[1],S=x[2],k=y.computeStrides(g),$=k[0],A=k[1],D=k[2],_=y.getTypedArrayFromDType(n.dtype,y.sizeFromShape(g));_.fill(p);let O=o.data.get(n.dataId).values,L=o.data.get(s.dataId).values;for(let B=0;B<c;++B){let G=s.shape[0]===1?L:L.subarray(B*8,B*8+8);for(let V=0;V<d;++V)for(let U=0;U<h;++U)for(let H=0;H<f;++H){let z,q=G[6]*U+G[7]*V+1;if(q===0)continue;let j=(G[0]*U+G[1]*V+G[2])/q,Y=(G[3]*U+G[4]*V+G[5])/q,J=o$(j,m,i),Z=o$(Y,u,i);switch(a){case"nearest":z=M4(O,u,m,b,w,S,B,Z,J,H,p);break;case"bilinear":z=B4(O,u,m,b,w,S,B,Z,J,H,p);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${a}`)}let et=B*$+V*A+U*D+H;_[et]=z}return o.makeTensorInfo(g,n.dtype,_)}return{dataId:o.write(_,g,n.dtype),shape:n.shape,dtype:n.dtype}}var n$={kernelName:za,backendName:"cpu",kernelFunc:F4};function o$(r,t,e){switch(e){case"reflect":return _4(r,t);case"wrap":return O4(r,t);case"nearest":return L4(r,t);default:return P4(r,t)}}function _4(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=2*t;e<o&&(e=o*Math.trunc(-e/o)+e),e=e<-t?e+o:-e-1}else if(e>t-1)if(t<=1)e=0;else{let o=2*t;e-=o*Math.trunc(e/o),e>=t&&(e=o-e-1)}return y.clamp(0,e,t-1)}function O4(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=t-1;e+=t*(Math.trunc(-e/o)+1)}else if(e>t-1)if(t<=1)e=0;else{let o=t-1;e-=t*Math.trunc(e/o)}return y.clamp(0,e,t-1)}function P4(r,t){return r}function L4(r,t){return y.clamp(0,r,t-1)}function ou(r,t,e,o,n,s,a,i,p,l,c){let u=a*o+i*n+p*s+l;return 0<=i&&i<t&&0<=p&&p<e?r[u]:c}function M4(r,t,e,o,n,s,a,i,p,l,c){let u=Math.round(i),m=Math.round(p);return ou(r,t,e,o,n,s,a,u,m,l,c)}function B4(r,t,e,o,n,s,a,i,p,l,c){let u=Math.floor(i),m=Math.floor(p),f=u+1,d=m+1,h=(d-p)*ou(r,t,e,o,n,s,a,u,m,l,c)+(p-m)*ou(r,t,e,o,n,s,a,u,d,l,c),g=(d-p)*ou(r,t,e,o,n,s,a,f,m,l,c)+(p-m)*ou(r,t,e,o,n,s,a,f,d,l,c);return(f-i)*h+(i-u)*g}function V4(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;W(s,"unique");let a=o.data.get(s.dataId).values,{outputValues:i,outputShape:p,indices:l}=Zm(a,n,s.shape,s.dtype);return[o.makeTensorInfo(p,s.dtype,i),o.makeTensorInfo([l.length],"int32",l)]}var s$={kernelName:Wa,backendName:"cpu",kernelFunc:V4};function G4(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n.shape.length,i=n.shape[s],p=new Array(a-1),l=0;for(let f=0;f<a;f++)f!==s&&(p[l++]=n.shape[f]);let c=new Array(a).fill(0),u=n.shape.slice();u[s]=1;let m=new Array(i);for(let f=0;f<m.length;f++){c[s]=f;let d=Cr({inputs:{x:n},backend:e,attrs:{begin:c,size:u}});m[f]=bt({inputs:{x:d},backend:e,attrs:{shape:p}}),e.disposeIntermediateTensorInfo(d)}return m}var a$={kernelName:Ua,backendName:"cpu",kernelFunc:G4};function z4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o;W(n,"unsortedSegmentSum");let i=n.shape.length,p=s.shape.length,l=[],c=[],u=i-p,m=s;for(let d=0;d<u;++d){let h=Qp({inputs:{input:m},backend:e,attrs:{dim:d+1}});m=h,c.push(h)}for(let d=0;d<a;++d){let h=y.createScalarValue(d,"int32"),g=e.makeTensorInfo([],"int32",h),x=Dx({inputs:{a:g,b:m},backend:e}),b=xr({inputs:{x},backend:e,attrs:{dtype:"float32"}}),w=Vi({inputs:{a:b,b:n},backend:e}),S=Mo({inputs:{x:w},backend:e,attrs:{axis:0,keepDims:!1}});l.push(S),c.push(g),c.push(x),c.push(b),c.push(w),c.push(S)}let f=_y({inputs:l,backend:e,attrs:{axis:0}});return c.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var i$={kernelName:Ha,backendName:"cpu",kernelFunc:z4};var W4=[_v,xw,Ov,Pv,ww,Lv,Mv,Bv,Vv,Gv,zv,Wv,Uv,Hv,qv,Xv,jv,Yv,Zv,Fv,Qv,Jv,tk,ek,Tw,Sw,rk,yw,ok,sk,ak,ik,pk,lk,ck,uk,mk,fk,dk,hk,gk,xk,yk,bk,Ck,Tk,wk,Sk,Ik,Nk,kk,kv,Ek,Iw,$k,Nw,Rk,vw,Ak,Dk,Fk,kw,_k,Ok,Pk,Lk,Mk,Ew,$w,bw,Bk,nk,Vk,Gk,zk,Ev,Rw,Aw,Wk,Dw,Uk,Hk,qk,Kk,Xk,jk,Yk,Fw,Zk,Qk,Jk,tE,rE,oE,nE,_w,sE,aE,lE,Ow,Pw,cE,uE,mE,Lw,fE,gE,xE,Ed,yE,$v,Bw,bE,CE,TE,Cw,tu,wE,Rv,Av,Dv,SE,IE,NE,vE,kE,EE,$E,Ww,RE,DE,FE,_E,Hw,OE,PE,LE,qw,iE,BE,VE,GE,zE,WE,UE,HE,qE,Xw,KE,jw,XE,jE,YE,ZE,QE,Yw,vk,JE,t$,e$,r$,n$,Mw,s$,a$,i$,dE];for(let r of W4)up(r);R().prototype.abs=function(){return this.throwIfDisposed(),oe(this)};R().prototype.acos=function(){return this.throwIfDisposed(),$l(this)};R().prototype.acosh=function(){return this.throwIfDisposed(),Rl(this)};R().prototype.add=function(r){return this.throwIfDisposed(),ot(this,r)};R().prototype.all=function(r,t){return this.throwIfDisposed(),Al(this,r,t)};R().prototype.any=function(r,t){return this.throwIfDisposed(),Dl(this,r,t)};R().prototype.argMax=function(r){return this.throwIfDisposed(),Fl(this,r)};R().prototype.argMin=function(r){return this.throwIfDisposed(),_l(this,r)};R().prototype.asScalar=function(){return this.throwIfDisposed(),E(this.size===1,()=>"The array must have only 1 element."),P(this,[])};R().prototype.asType=function(r){return this.throwIfDisposed(),dt(this,r)};R().prototype.as1D=function(){return this.throwIfDisposed(),P(this,[this.size])};R().prototype.as2D=function(r,t){return this.throwIfDisposed(),P(this,[r,t])};R().prototype.as3D=function(r,t,e){return this.throwIfDisposed(),P(this,[r,t,e])};R().prototype.as4D=function(r,t,e,o){return this.throwIfDisposed(),P(this,[r,t,e,o])};R().prototype.as5D=function(r,t,e,o,n){return this.throwIfDisposed(),P(this,[r,t,e,o,n])};R().prototype.asin=function(){return this.throwIfDisposed(),Ol(this)};R().prototype.asinh=function(){return this.throwIfDisposed(),Pl(this)};R().prototype.atan=function(){return this.throwIfDisposed(),Ll(this)};R().prototype.atan2=function(r){return this.throwIfDisposed(),Ml(this,r)};R().prototype.atanh=function(){return this.throwIfDisposed(),Bl(this)};R().prototype.avgPool=function(r,t,e,o){return this.throwIfDisposed(),si(this,r,t,e,o)};R().prototype.batchToSpaceND=function(r,t){return this.throwIfDisposed(),ai(this,r,t)};R().prototype.batchNorm=function(r,t,e,o,n){return this.throwIfDisposed(),Ar(this,r,t,e,o,n)};R().prototype.broadcastTo=function(r){return this.throwIfDisposed(),Dr(this,r)};R().prototype.cast=function(r){return this.throwIfDisposed(),dt(this,r)};R().prototype.ceil=function(){return this.throwIfDisposed(),Gl(this)};R().prototype.clipByValue=function(r,t){return this.throwIfDisposed(),zl(this,r,t)};R().prototype.concat=function(r,t){return this.throwIfDisposed(),r instanceof Et&&(r=[r]),Ot([this,...r],t)};R().prototype.conv1d=function(r,t,e,o,n,s){return this.throwIfDisposed(),Ul(this,r,t,e,o,n,s)};R().prototype.conv2dTranspose=function(r,t,e,o,n){return this.throwIfDisposed(),Hl(this,r,t,e,o,n)};R().prototype.conv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),_r(this,r,t,e,o,n,s)};R().prototype.cos=function(){return this.throwIfDisposed(),ql(this)};R().prototype.cosh=function(){return this.throwIfDisposed(),Kl(this)};R().prototype.cumprod=function(r,t,e){return this.throwIfDisposed(),Xl(this,r,t,e)};R().prototype.cumsum=function(r,t,e){return this.throwIfDisposed(),jl(this,r,t,e)};R().prototype.depthToSpace=function(r,t){return this.throwIfDisposed(),Yl(this,r,t)};R().prototype.depthwiseConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),No(this,r,t,e,o,n,s)};R().prototype.dilation2d=function(r,t,e,o,n){return this.throwIfDisposed(),Zl(this,r,t,e,o,n)};R().prototype.divNoNan=function(r){return this.throwIfDisposed(),Ql(this,r)};R().prototype.div=function(r){return this.throwIfDisposed(),Ct(this,r)};R().prototype.dot=function(r){return this.throwIfDisposed(),Jl(this,r)};R().prototype.elu=function(){return this.throwIfDisposed(),pi(this)};R().prototype.equal=function(r){return this.throwIfDisposed(),ii(this,r)};R().prototype.erf=function(){return this.throwIfDisposed(),tc(this)};R().prototype.euclideanNorm=function(r,t){return this.throwIfDisposed(),ec(this,r,t)};R().prototype.exp=function(){return this.throwIfDisposed(),Le(this)};R().prototype.expandDims=function(r){return this.throwIfDisposed(),qe(this,r)};R().prototype.expm1=function(){return this.throwIfDisposed(),rc(this)};R().prototype.fft=function(){return this.throwIfDisposed(),$o(this)};R().prototype.flatten=function(){return this.throwIfDisposed(),P(this,[this.size])};R().prototype.floor=function(){return this.throwIfDisposed(),li(this)};R().prototype.floorDiv=function(r){return this.throwIfDisposed(),ei(this,r)};R().prototype.gather=function(r,t){return this.throwIfDisposed(),ci(this,r,t)};R().prototype.greaterEqual=function(r){return this.throwIfDisposed(),ui(this,r)};R().prototype.greater=function(r){return this.throwIfDisposed(),to(this,r)};R().prototype.ifft=function(){return this.throwIfDisposed(),oo(this)};R().prototype.irfft=function(){return this.throwIfDisposed(),Ei(this)};R().prototype.isFinite=function(){return this.throwIfDisposed(),nc(this)};R().prototype.isInf=function(){return this.throwIfDisposed(),sc(this)};R().prototype.isNaN=function(){return this.throwIfDisposed(),ac(this)};R().prototype.leakyRelu=function(r){return this.throwIfDisposed(),mi(this,r)};R().prototype.lessEqual=function(r){return this.throwIfDisposed(),ko(this,r)};R().prototype.less=function(r){return this.throwIfDisposed(),ic(this,r)};R().prototype.localResponseNormalization=function(r,t,e,o){return this.throwIfDisposed(),pc(this,r,t,e,o)};R().prototype.logSigmoid=function(){return this.throwIfDisposed(),lc(this)};R().prototype.logSoftmax=function(r){return this.throwIfDisposed(),cc(this,r)};R().prototype.logSumExp=function(r,t){return this.throwIfDisposed(),hi(this,r,t)};R().prototype.log=function(){return this.throwIfDisposed(),ur(this)};R().prototype.log1p=function(){return this.throwIfDisposed(),fi(this)};R().prototype.logicalAnd=function(r){return this.throwIfDisposed(),eo(this,r)};R().prototype.logicalNot=function(){return this.throwIfDisposed(),gi(this)};R().prototype.logicalOr=function(r){return this.throwIfDisposed(),xi(this,r)};R().prototype.logicalXor=function(r){return this.throwIfDisposed(),uc(this,r)};R().prototype.matMul=function(r,t,e){return this.throwIfDisposed(),It(this,r,t,e)};R().prototype.maxPool=function(r,t,e,o){return this.throwIfDisposed(),yi(this,r,t,e,o)};R().prototype.max=function(r,t){return this.throwIfDisposed(),tr(this,r,t)};R().prototype.maximum=function(r){return this.throwIfDisposed(),bi(this,r)};R().prototype.mean=function(r,t){return this.throwIfDisposed(),ro(this,r,t)};R().prototype.min=function(r,t){return this.throwIfDisposed(),Hn(this,r,t)};R().prototype.minimum=function(r){return this.throwIfDisposed(),Ci(this,r)};R().prototype.mirrorPad=function(r,t){return this.throwIfDisposed(),mc(this,r,t)};R().prototype.mod=function(r){return this.throwIfDisposed(),fc(this,r)};R().prototype.mul=function(r){return this.throwIfDisposed(),X(this,r)};R().prototype.neg=function(){return this.throwIfDisposed(),fe(this)};R().prototype.norm=function(r,t,e){return this.throwIfDisposed(),Jr(this,r,t,e)};R().prototype.notEqual=function(r){return this.throwIfDisposed(),Ti(this,r)};R().prototype.oneHot=function(r,t=1,e=0){return this.throwIfDisposed(),Wn(this,r,t,e)};R().prototype.onesLike=function(){return this.throwIfDisposed(),dc(this)};R().prototype.pad=function(r,t){return this.throwIfDisposed(),er(this,r,t)};R().prototype.pool=function(r,t,e,o,n,s){return this.throwIfDisposed(),hc(this,r,t,e,o,n,s)};R().prototype.pow=function(r){return this.throwIfDisposed(),cr(this,r)};R().prototype.prelu=function(r){return this.throwIfDisposed(),Si(this,r)};R().prototype.prod=function(r,t){return this.throwIfDisposed(),gc(this,r,t)};R().prototype.reciprocal=function(){return this.throwIfDisposed(),bc(this)};R().prototype.relu=function(){return this.throwIfDisposed(),Lr(this)};R().prototype.relu6=function(){return this.throwIfDisposed(),vi(this)};R().prototype.reshapeAs=function(r){return this.throwIfDisposed(),P(this,r.shape)};R().prototype.reshape=function(r){return this.throwIfDisposed(),P(this,r)};R().prototype.resizeBilinear=function(r,t,e){return this.throwIfDisposed(),Zu(this,r,t,e)};R().prototype.resizeNearestNeighbor=function(r,t,e){return this.throwIfDisposed(),Qu(this,r,t,e)};R().prototype.reverse=function(r){return this.throwIfDisposed(),Ae(this,r)};R().prototype.rfft=function(){return this.throwIfDisposed(),Ro(this)};R().prototype.round=function(){return this.throwIfDisposed(),ki(this)};R().prototype.rsqrt=function(){return this.throwIfDisposed(),Cc(this)};R().prototype.selu=function(){return this.throwIfDisposed(),Tc(this)};R().prototype.separableConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),wc(this,r,t,e,o,n,s)};R().prototype.sigmoid=function(){return this.throwIfDisposed(),Je(this)};R().prototype.sign=function(){return this.throwIfDisposed(),Sc(this)};R().prototype.sin=function(){return this.throwIfDisposed(),Ic(this)};R().prototype.sinh=function(){return this.throwIfDisposed(),Nc(this)};R().prototype.slice=function(r,t){return this.throwIfDisposed(),yt(this,r,t)};R().prototype.softmax=function(r){return this.throwIfDisposed(),vc(this,r)};R().prototype.softplus=function(){return this.throwIfDisposed(),di(this)};R().prototype.spaceToBatchND=function(r,t){return this.throwIfDisposed(),wi(this,r,t)};R().prototype.split=function(r,t){return this.throwIfDisposed(),mr(this,r,t)};R().prototype.sqrt=function(){return this.throwIfDisposed(),be(this)};R().prototype.square=function(){return this.throwIfDisposed(),ne(this)};R().prototype.squaredDifference=function(r){return this.throwIfDisposed(),$i(this,r)};R().prototype.squeeze=function(r){return this.throwIfDisposed(),Ao(this,r)};R().prototype.stack=function(r,t){this.throwIfDisposed();let e=r instanceof Et?[this,r]:[this,...r];return de(e,t)};R().prototype.step=function(r){return this.throwIfDisposed(),Ri(this,r)};R().prototype.stridedSlice=function(r,t,e,o,n,s,a,i){return this.throwIfDisposed(),kc(this,r,t,e,o,n,s,a,i)};R().prototype.sub=function(r){return this.throwIfDisposed(),lt(this,r)};R().prototype.sum=function(r,t){return this.throwIfDisposed(),Nt(this,r,t)};R().prototype.tan=function(){return this.throwIfDisposed(),Ec(this)};R().prototype.tanh=function(){return this.throwIfDisposed(),Un(this)};R().prototype.tile=function(r){return this.throwIfDisposed(),Or(this,r)};R().prototype.toBool=function(){return this.throwIfDisposed(),dt(this,"bool")};R().prototype.toFloat=function(){return this.throwIfDisposed(),dt(this,"float32")};R().prototype.toInt=function(){return this.throwIfDisposed(),dt(this,"int32")};R().prototype.topk=function(r,t){return this.throwIfDisposed(),$c(this,r,t)};R().prototype.transpose=function(r){return this.throwIfDisposed(),Io(this,r)};R().prototype.unique=function(r){return this.throwIfDisposed(),Rc(this,r)};R().prototype.unsortedSegmentSum=function(r,t){return this.throwIfDisposed(),Ac(this,r,t)};R().prototype.unstack=function(r){return this.throwIfDisposed(),De(this,r)};R().prototype.where=function(r,t){return this.throwIfDisposed(),He(r,this,t)};R().prototype.zerosLike=function(){return this.throwIfDisposed(),Qt(this)};var Oy={contours:"Identity",onsets:"Identity_2",frames:"Identity_1"},p$=1,nu=22050,Py=256,U4=Math.floor(nu/Py),H4=2,c$=nu*H4-Py,u$=30,l$=Math.floor(u$/2),Rd=u$*Py,q4=c$-Rd,Ad=class{constructor(t){if(Rd%2!==0)throw new Error(`OVERLAP_LENGTH_FRAMES is not divisible by 2! Is ${Rd}`);this.model=typeof t=="string"?bm(t):t}adjustNoteStart(t,e){return t.map(o=>({startTimeSeconds:o.startTimeSeconds+e,durationSeconds:o.durationSeconds,pitch_midi:o.pitchMidi,amplitude:o.amplitude,pitchBends:o.pitchBends}))}async evaluateSingleFrame(t,e){let o=await this.model,n=yt(t,e,1),s=o.execute(n,[Oy.frames,Oy.onsets,Oy.contours]);return[s[0],s[1],s[2]]}async prepareData(t){let e=Wl([Me([Math.floor(Rd/2)],"float32"),me(t)]);return[qe(Ju.frame(e,c$,q4,!0,0),-1),t.length]}unwrapOutput(t){let e=t;e=t.slice([0,l$,0],[-1,t.shape[1]-2*l$,-1]);let o=e.shape;return e.reshape([o[0]*o[1],o[2]])}async evaluateModel(t,e,o){let n;if(t instanceof Float32Array)n=t;else{if(t.sampleRate!==nu)throw new Error(`Input audio buffer is not at correct sample rate! Is ${t.sampleRate}. Should be ${nu}`);if(t.numberOfChannels!==p$)throw new Error(`Input audio buffer is not mono! Number of channels is ${t.numberOfChannels}. Should be ${p$}`);n=t.getChannelData(0)}let[s,a]=await this.prepareData(n),i=Math.floor(a*(U4/nu)),p=0;for(let l=0;l<s.shape[0];++l){o(l/s.shape[0]);let[c,u,m]=await this.evaluateSingleFrame(s,l),f=this.unwrapOutput(c),d=this.unwrapOutput(u),h=this.unwrapOutput(m),g=f.shape[0];if(!(p>=i)){if(g+p>=i){let x=i-p;f=f.slice([0,0],[x,-1]),d=d.slice([0,0],[x,-1]),h=h.slice([0,0],[x,-1])}p+=g,e(await f.array(),await d.array(),await h.array())}}o(1)}};var Dd=21,Fd=22050,d$=2,su=256,K4=Math.floor(Fd/su),h$=K4*d$,X4=Fd*d$-su,j4=su/Fd*(h$-X4/su)+.0018,Ly=87,g$=3,Y4=27.5,Z4=88,m$=Z4*g$,f$=r=>12*(Math.log2(r)-Math.log2(440))+69,Q4=r=>440*2**((r-69)/12),My=r=>r*su/Fd-j4*Math.floor(r/h$);function x$(r){return r.length===0?null:r.reduce((t,e,o)=>r[t]>e?t:o,-1)}var J4=r=>r.map(t=>x$(t));function tU(r,t){let e=[],o=[];for(let n=0;n<r.length;n++)for(let s=0;s<r[n].length;s++)r[n][s]>t&&(e.push(n),o.push(s));return[e,o]}function eU(r){let[t,e,o]=r.reduce((a,i)=>{let[p,l,c]=i.reduce((u,m)=>[u[0]+m,u[1]+m*m,u[2]+1],[0,0,0]);return[a[0]+p,a[1]+l,a[2]+c]},[0,0,0]),n=t/o,s=Math.sqrt(1/(o-1)*(e-t*t/o));return[n,s]}function By(r){return r.reduce((t,e)=>Math.max(t,...e),0)}function rU(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.min(t[o][n],r[e][o][n]);return t}function oU(r,t=1){let e=[];for(let o=0;o<r[0].length;++o)for(let n=0;n<r.length;++n){let s=!0;for(let a=Math.max(0,n-t);s&&a<=Math.min(r.length-1,n+t);++a)a!==n&&(s=s&&r[n][o]>r[a][o]);s&&e.push([n,o])}return e}function nU(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.max(t[o][n],r[e][o][n]);return t}function sU(r){return r!==null}function aU(r,t,e,o){if(e){let n=f$(e)-Dd;for(let s=0;s<r.length;s++)r[s].fill(0,n);for(let s=0;s<t.length;s++)t[s].fill(0,n)}if(o){let n=f$(o)-Dd;for(let s=0;s<r.length;s++)r[s].fill(0,0,n);for(let s=0;s<t.length;s++)t[s].fill(0,0,n)}}function iU(r,t,e=2){let o=Array.from(Array(e).keys()).map(i=>i+1).map(i=>{let p=Array(i).fill(Array(t[0].length).fill(0)).concat(t),l=p.slice(i),c=p.slice(0,-i);if(l.length!==c.length)throw new Error(`nPlus length !== minusN length: ${l.length} !== ${c.length}`);return l.map((u,m)=>u.map((f,d)=>f-c[m][d]))}),n=rU(o);n=n.map(i=>i.map(p=>Math.max(p,0))),n=n.map((i,p)=>p<e?i.fill(0):i);let s=By(r),a=By(n);return n=n.map(i=>i.map(p=>s*p/a)),nU([r,n])}function y$(r,t,e=.5,o=.3,n=5,s=!0,a=null,i=null,p=!0,l=11){let c=o;if(c===null){let[b,w]=eU(r);c=b+w}let u=r.length;aU(t,r,a,i);let m=t;s&&(m=iU(t,r));let f=m.map(b=>b.map(()=>0));oU(m).forEach(([b,w])=>{f[b][w]=m[b][w]});let[d,h]=tU(f,e);d.reverse(),h.reverse();let g=r.map(b=>b.slice()),x=d.map((b,w)=>{let S=h[w];if(b>=u-1)return null;let k=b+1,$=0;for(;k<u-1&&$<l;)g[k][S]<c?$+=1:$=0,k+=1;if(k-=$,k-b<=n)return null;for(let D=b;D<k;++D)g[D][S]=0,S<Ly&&(g[D][S+1]=0),S>0&&(g[D][S-1]=0);let A=r.slice(b,k).reduce((D,_)=>D+_[S],0)/(k-b);return{startFrame:b,durationFrames:k-b,pitchMidi:S+Dd,amplitude:A}}).filter(sU);if(p===!0)for(;By(g)>c;){let[b,w]=g.reduce((_,O,L)=>{let M=x$(O);return O[M]>g[_[0]][_[1]]?[L,M]:_},[0,0]);g[b][w]=0;let S=b+1,k=0;for(;S<u-1&&k<l;)g[S][w]<c?k+=1:k=0,g[S][w]=0,w<Ly&&(g[S][w+1]=0),w>0&&(g[S][w-1]=0),S+=1;let $=S-1-k;for(S=b-1,k=0;S>0&&k<l;)g[S][w]<c?k+=1:k=0,g[S][w]=0,w<Ly&&(g[S][w+1]=0),w>0&&(g[S][w-1]=0),S-=1;let A=S+1+k;if(A<0)throw new Error(`iStart is not positive! value: ${A}`);if($>=u)throw new Error(`iEnd is past end of times. (iEnd, times.length): (${$}, ${u})`);let D=r.slice(A,$).reduce((_,O)=>_+O[w],0)/($-A);$-A<=n||x.push({startFrame:A,durationFrames:$-A,pitchMidi:w+Dd,amplitude:D})}return x}var pU=(r,t)=>Array.from(Array(r).keys()).map(e=>Math.exp(-1*(e-(r-1)/2)**2/(2*t**2))),lU=r=>12*g$*Math.log2(Q4(r)/Y4);function b$(r,t,e=25){let o=e*2+1,n=pU(o,5);return t.map(s=>{let a=Math.floor(Math.round(lU(s.pitchMidi))),i=Math.max(a-e,0),p=Math.min(m$,a+e+1),l=n.slice(Math.max(0,e-a),o-Math.max(0,a-(m$-e-1))),c=r.slice(s.startFrame,s.startFrame+s.durationFrames).map(f=>f.slice(i,p).map((d,h)=>d*l[h])),u=e-Math.max(0,e-a),m=J4(c).map(f=>f-u);return Object.assign(Object.assign({},s),{pitchBends:m})})}var C$=r=>r.map(t=>({pitchMidi:t.pitchMidi,amplitude:t.amplitude,pitchBends:t.pitchBends,startTimeSeconds:My(t.startFrame),durationSeconds:My(t.startFrame+t.durationFrames)-My(t.startFrame)}));export{Ad as BasicPitch,b$ as addPitchBendsToNoteEvents,C$ as noteFramesToTime,y$ as outputToNotesPoly,$d as tf};
/*! Bundled license information:

@tensorflow/tfjs-core/dist/backends/backend.js:
@tensorflow/tfjs-core/dist/util_base.js:
@tensorflow/tfjs-core/dist/global_util.js:
@tensorflow/tfjs-core/dist/ops/complex.js:
@tensorflow/tfjs-core/dist/ops/clone.js:
@tensorflow/tfjs-core/dist/ops/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/one_hot.js:
@tensorflow/tfjs-core/dist/ops/imag.js:
@tensorflow/tfjs-core/dist/ops/real.js:
@tensorflow/tfjs-core/dist/ops/add.js:
@tensorflow/tfjs-core/dist/ops/floorDiv.js:
@tensorflow/tfjs-core/dist/ops/div.js:
@tensorflow/tfjs-core/dist/ops/mul.js:
@tensorflow/tfjs-core/dist/ops/add_n.js:
@tensorflow/tfjs-core/dist/ops/all.js:
@tensorflow/tfjs-core/dist/ops/any.js:
@tensorflow/tfjs-core/dist/ops/atan2.js:
@tensorflow/tfjs-core/dist/ops/conv_util.js:
@tensorflow/tfjs-core/dist/ops/reshape.js:
@tensorflow/tfjs-core/dist/ops/avg_pool.js:
@tensorflow/tfjs-core/dist/ops/avg_pool_3d.js:
@tensorflow/tfjs-core/dist/ops/concat.js:
@tensorflow/tfjs-core/dist/ops/basic_lstm_cell.js:
@tensorflow/tfjs-core/dist/ops/batch_to_space_nd.js:
@tensorflow/tfjs-core/dist/ops/batchnorm.js:
@tensorflow/tfjs-core/dist/ops/bincount.js:
@tensorflow/tfjs-core/dist/ops/broadcast_to.js:
@tensorflow/tfjs-core/dist/ops/fill.js:
@tensorflow/tfjs-core/dist/ops/conv2d.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/conv3d.js:
@tensorflow/tfjs-core/dist/ops/conv3d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/dense_bincount.js:
@tensorflow/tfjs-core/dist/ops/depth_to_space.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/diag.js:
@tensorflow/tfjs-core/dist/ops/dilation2d.js:
@tensorflow/tfjs-core/dist/ops/equal.js:
@tensorflow/tfjs-core/dist/ops/where.js:
@tensorflow/tfjs-core/dist/ops/div_no_nan.js:
@tensorflow/tfjs-core/dist/ops/dot.js:
@tensorflow/tfjs-core/dist/ops/elu.js:
@tensorflow/tfjs-core/dist/ops/max.js:
@tensorflow/tfjs-core/dist/ops/pow.js:
@tensorflow/tfjs-core/dist/ops/expand_dims.js:
@tensorflow/tfjs-core/dist/ops/tile.js:
@tensorflow/tfjs-core/dist/ops/eye.js:
@tensorflow/tfjs-core/dist/ops/greater.js:
@tensorflow/tfjs-core/dist/ops/greater_equal.js:
@tensorflow/tfjs-core/dist/ops/leaky_relu.js:
@tensorflow/tfjs-core/dist/ops/less.js:
@tensorflow/tfjs-core/dist/ops/less_equal.js:
@tensorflow/tfjs-core/dist/ops/local_response_normalization.js:
@tensorflow/tfjs-core/dist/ops/sub.js:
@tensorflow/tfjs-core/dist/ops/log_sum_exp.js:
@tensorflow/tfjs-core/dist/ops/logical_and.js:
@tensorflow/tfjs-core/dist/ops/logical_not.js:
@tensorflow/tfjs-core/dist/ops/logical_or.js:
@tensorflow/tfjs-core/dist/ops/logical_xor.js:
@tensorflow/tfjs-core/dist/ops/max_pool.js:
@tensorflow/tfjs-core/dist/ops/max_pool_3d.js:
@tensorflow/tfjs-core/dist/ops/maximum.js:
@tensorflow/tfjs-core/dist/ops/minimum.js:
@tensorflow/tfjs-core/dist/ops/mirror_pad.js:
@tensorflow/tfjs-core/dist/ops/mod.js:
@tensorflow/tfjs-core/dist/ops/moments.js:
@tensorflow/tfjs-core/dist/ops/multinomial.js:
@tensorflow/tfjs-core/dist/ops/not_equal.js:
@tensorflow/tfjs-core/dist/ops/pad.js:
@tensorflow/tfjs-core/dist/ops/space_to_batch_nd.js:
@tensorflow/tfjs-core/dist/ops/prelu.js:
@tensorflow/tfjs-core/dist/ops/prod.js:
@tensorflow/tfjs-core/dist/ops/rand.js:
@tensorflow/tfjs-core/dist/ops/random_gamma.js:
@tensorflow/tfjs-core/dist/ops/random_normal.js:
@tensorflow/tfjs-core/dist/ops/random_uniform.js:
@tensorflow/tfjs-core/dist/ops/relu.js:
@tensorflow/tfjs-core/dist/ops/relu6.js:
@tensorflow/tfjs-core/dist/ops/reverse_1d.js:
@tensorflow/tfjs-core/dist/ops/reverse_2d.js:
@tensorflow/tfjs-core/dist/ops/reverse_3d.js:
@tensorflow/tfjs-core/dist/ops/reverse_4d.js:
@tensorflow/tfjs-core/dist/ops/selu.js:
@tensorflow/tfjs-core/dist/ops/spectral/fft.js:
@tensorflow/tfjs-core/dist/ops/spectral/ifft.js:
@tensorflow/tfjs-core/dist/ops/split.js:
@tensorflow/tfjs-core/dist/ops/squared_difference.js:
@tensorflow/tfjs-core/dist/ops/squeeze.js:
@tensorflow/tfjs-core/dist/ops/stack.js:
@tensorflow/tfjs-core/dist/ops/truncated_normal.js:
@tensorflow/tfjs-core/dist/ops/unique.js:
@tensorflow/tfjs-core/dist/ops/unsorted_segment_sum.js:
@tensorflow/tfjs-core/dist/ops/unstack.js:
@tensorflow/tfjs-core/dist/ops/where_async.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/image/crop_and_resize.js:
@tensorflow/tfjs-core/dist/ops/image/flip_left_right.js:
@tensorflow/tfjs-core/dist/ops/image/rotate_with_offset.js:
@tensorflow/tfjs-core/dist/ops/nonmax_util.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_impl.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded_async.js:
@tensorflow/tfjs-core/dist/ops/image/resize_bilinear.js:
@tensorflow/tfjs-core/dist/ops/image/resize_nearest_neighbor.js:
@tensorflow/tfjs-core/dist/ops/linalg/band_part.js:
@tensorflow/tfjs-core/dist/ops/linalg/gram_schmidt.js:
@tensorflow/tfjs-core/dist/ops/linalg/qr.js:
@tensorflow/tfjs-core/dist/ops/loss_ops_utils.js:
@tensorflow/tfjs-core/dist/ops/losses/absolute_difference.js:
@tensorflow/tfjs-core/dist/ops/losses/huber_loss.js:
@tensorflow/tfjs-core/dist/ops/losses/log_loss.js:
@tensorflow/tfjs-core/dist/ops/losses/mean_squared_error.js:
@tensorflow/tfjs-core/dist/ops/losses/sigmoid_cross_entropy.js:
@tensorflow/tfjs-core/dist/ops/losses/softmax_cross_entropy.js:
@tensorflow/tfjs-core/dist/ops/ops.js:
@tensorflow/tfjs-core/dist/ops/rotate_util.js:
@tensorflow/tfjs-core/dist/backends/kernel_impls.js:
@tensorflow/tfjs-core/dist/ops/ops_for_converter.js:
@tensorflow/tfjs-converter/dist/executor/tensor_utils.js:
@tensorflow/tfjs-converter/dist/executor/tensor_list.js:
@tensorflow/tfjs-converter/dist/executor/hash_table.js:
@tensorflow/tfjs-converter/dist/operations/executors/hash_table_executor.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-cpu/dist/utils/zeros_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Real.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Add.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Less.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Scatter_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique_impl.js:
@tensorflow/tfjs-backend-cpu/dist/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/kernel_funcs_utils.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-webgl/dist/mean_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reduce.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Add.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/All.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Any.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/arg_min_max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Real.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/int.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-webgl/dist/flip_left_right_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Less.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Min.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Range.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-webgl/dist/rotate_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Round.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Select.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Step.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-webgl/dist/index.js:
@tensorflow/tfjs-backend-cpu/dist/base.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-cpu/dist/utils/fused_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/All.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Any.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-cpu/dist/utils/pool_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2DBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2DBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-cpu/dist/utils/fft_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Min.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Select.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-cpu/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-cpu/dist/index.js:
@tensorflow/tfjs-core/dist/public/chained_ops/abs.js:
@tensorflow/tfjs-core/dist/public/chained_ops/acos.js:
@tensorflow/tfjs-core/dist/public/chained_ops/acosh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/add.js:
@tensorflow/tfjs-core/dist/public/chained_ops/all.js:
@tensorflow/tfjs-core/dist/public/chained_ops/any.js:
@tensorflow/tfjs-core/dist/public/chained_ops/arg_max.js:
@tensorflow/tfjs-core/dist/public/chained_ops/arg_min.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as_scalar.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as_type.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as1d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as3d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as4d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as5d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/asin.js:
@tensorflow/tfjs-core/dist/public/chained_ops/asinh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/atan.js:
@tensorflow/tfjs-core/dist/public/chained_ops/atan2.js:
@tensorflow/tfjs-core/dist/public/chained_ops/atanh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/batch_to_space_nd.js:
@tensorflow/tfjs-core/dist/public/chained_ops/batchnorm.js:
@tensorflow/tfjs-core/dist/public/chained_ops/broadcast_to.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cast.js:
@tensorflow/tfjs-core/dist/public/chained_ops/ceil.js:
@tensorflow/tfjs-core/dist/public/chained_ops/clip_by_value.js:
@tensorflow/tfjs-core/dist/public/chained_ops/concat.js:
@tensorflow/tfjs-core/dist/public/chained_ops/conv1d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/conv2d_transpose.js:
@tensorflow/tfjs-core/dist/public/chained_ops/conv2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cos.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cosh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cumsum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/depth_to_space.js:
@tensorflow/tfjs-core/dist/public/chained_ops/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/dilation2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/div_no_nan.js:
@tensorflow/tfjs-core/dist/public/chained_ops/div.js:
@tensorflow/tfjs-core/dist/public/chained_ops/dot.js:
@tensorflow/tfjs-core/dist/public/chained_ops/elu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/equal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/erf.js:
@tensorflow/tfjs-core/dist/public/chained_ops/exp.js:
@tensorflow/tfjs-core/dist/public/chained_ops/expand_dims.js:
@tensorflow/tfjs-core/dist/public/chained_ops/expm1.js:
@tensorflow/tfjs-core/dist/public/chained_ops/fft.js:
@tensorflow/tfjs-core/dist/public/chained_ops/flatten.js:
@tensorflow/tfjs-core/dist/public/chained_ops/floor.js:
@tensorflow/tfjs-core/dist/public/chained_ops/floorDiv.js:
@tensorflow/tfjs-core/dist/public/chained_ops/gather.js:
@tensorflow/tfjs-core/dist/public/chained_ops/greater_equal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/greater.js:
@tensorflow/tfjs-core/dist/public/chained_ops/ifft.js:
@tensorflow/tfjs-core/dist/public/chained_ops/irfft.js:
@tensorflow/tfjs-core/dist/public/chained_ops/is_finite.js:
@tensorflow/tfjs-core/dist/public/chained_ops/is_inf.js:
@tensorflow/tfjs-core/dist/public/chained_ops/is_nan.js:
@tensorflow/tfjs-core/dist/public/chained_ops/leaky_relu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/less_equal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/less.js:
@tensorflow/tfjs-core/dist/public/chained_ops/local_response_normalization.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log_sigmoid.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log_softmax.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log_sum_exp.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log1p.js:
@tensorflow/tfjs-core/dist/public/chained_ops/logical_and.js:
@tensorflow/tfjs-core/dist/public/chained_ops/logical_not.js:
@tensorflow/tfjs-core/dist/public/chained_ops/logical_or.js:
@tensorflow/tfjs-core/dist/public/chained_ops/logical_xor.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mat_mul.js:
@tensorflow/tfjs-core/dist/public/chained_ops/max.js:
@tensorflow/tfjs-core/dist/public/chained_ops/maximum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mean.js:
@tensorflow/tfjs-core/dist/public/chained_ops/min.js:
@tensorflow/tfjs-core/dist/public/chained_ops/minimum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mirror_pad.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mod.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mul.js:
@tensorflow/tfjs-core/dist/public/chained_ops/neg.js:
@tensorflow/tfjs-core/dist/public/chained_ops/norm.js:
@tensorflow/tfjs-core/dist/public/chained_ops/not_equal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/one_hot.js:
@tensorflow/tfjs-core/dist/public/chained_ops/ones_like.js:
@tensorflow/tfjs-core/dist/public/chained_ops/pad.js:
@tensorflow/tfjs-core/dist/public/chained_ops/pow.js:
@tensorflow/tfjs-core/dist/public/chained_ops/prelu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/prod.js:
@tensorflow/tfjs-core/dist/public/chained_ops/reciprocal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/relu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/relu6.js:
@tensorflow/tfjs-core/dist/public/chained_ops/reshape_as.js:
@tensorflow/tfjs-core/dist/public/chained_ops/reshape.js:
@tensorflow/tfjs-core/dist/public/chained_ops/resize_bilinear.js:
@tensorflow/tfjs-core/dist/public/chained_ops/resize_nearest_neighbor.js:
@tensorflow/tfjs-core/dist/public/chained_ops/reverse.js:
@tensorflow/tfjs-core/dist/public/chained_ops/rfft.js:
@tensorflow/tfjs-core/dist/public/chained_ops/round.js:
@tensorflow/tfjs-core/dist/public/chained_ops/rsqrt.js:
@tensorflow/tfjs-core/dist/public/chained_ops/selu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/separable_conv2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sigmoid.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sign.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sin.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sinh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/slice.js:
@tensorflow/tfjs-core/dist/public/chained_ops/softmax.js:
@tensorflow/tfjs-core/dist/public/chained_ops/softplus.js:
@tensorflow/tfjs-core/dist/public/chained_ops/space_to_batch_nd.js:
@tensorflow/tfjs-core/dist/public/chained_ops/split.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sqrt.js:
@tensorflow/tfjs-core/dist/public/chained_ops/square.js:
@tensorflow/tfjs-core/dist/public/chained_ops/squared_difference.js:
@tensorflow/tfjs-core/dist/public/chained_ops/squeeze.js:
@tensorflow/tfjs-core/dist/public/chained_ops/stack.js:
@tensorflow/tfjs-core/dist/public/chained_ops/step.js:
@tensorflow/tfjs-core/dist/public/chained_ops/strided_slice.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sub.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/tan.js:
@tensorflow/tfjs-core/dist/public/chained_ops/tanh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/tile.js:
@tensorflow/tfjs-core/dist/public/chained_ops/to_bool.js:
@tensorflow/tfjs-core/dist/public/chained_ops/to_float.js:
@tensorflow/tfjs-core/dist/public/chained_ops/to_int.js:
@tensorflow/tfjs-core/dist/public/chained_ops/topk.js:
@tensorflow/tfjs-core/dist/public/chained_ops/transpose.js:
@tensorflow/tfjs-core/dist/public/chained_ops/unique.js:
@tensorflow/tfjs-core/dist/public/chained_ops/unsorted_segment_sum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/unstack.js:
@tensorflow/tfjs-core/dist/public/chained_ops/where.js:
@tensorflow/tfjs-core/dist/public/chained_ops/zeros_like.js:
@tensorflow/tfjs-core/dist/public/chained_ops/register_all_chained_ops.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/environment.js:
@tensorflow/tfjs-core/dist/util.js:
@tensorflow/tfjs-core/dist/tape.js:
@tensorflow/tfjs-core/dist/tensor.js:
@tensorflow/tfjs-core/dist/types.js:
@tensorflow/tfjs-core/dist/device_util.js:
@tensorflow/tfjs-core/dist/ops/broadcast_util.js:
@tensorflow/tfjs-core/dist/test_util.js:
@tensorflow/tfjs-core/dist/ops/axis_util.js:
@tensorflow/tfjs-core/dist/browser_util.js:
@tensorflow/tfjs-core/dist/ops/concat_util.js:
@tensorflow/tfjs-core/dist/ops/reduce_util.js:
@tensorflow/tfjs-core/dist/index.js:
@tensorflow/tfjs-backend-webgl/dist/tex_util.js:
@tensorflow/tfjs-backend-webgl/dist/webgl_util.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_math.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_util.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_context.js:
@tensorflow/tfjs-backend-webgl/dist/texture_manager.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/backend_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reduce_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pool_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/avg_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/crop_and_resize_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/dilation_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/gather_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/max_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/multinomial_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/onehot_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/select_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/strided_slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/tile_gpu.js:
  (**
   * @license
   * Copyright 2017 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/log.js:
@tensorflow/tfjs-core/dist/profiler.js:
@tensorflow/tfjs-core/dist/tensor_format.js:
@tensorflow/tfjs-core/dist/tensor_util.js:
@tensorflow/tfjs-core/dist/engine.js:
@tensorflow/tfjs-core/dist/tensor_util_env.js:
@tensorflow/tfjs-core/dist/ops/operation.js:
@tensorflow/tfjs-core/dist/ops/tensor_ops_util.js:
@tensorflow/tfjs-core/dist/ops/tensor.js:
@tensorflow/tfjs-core/dist/io/types.js:
@tensorflow/tfjs-core/dist/io/io_utils.js:
@tensorflow/tfjs-core/dist/io/router_registry.js:
@tensorflow/tfjs-core/dist/io/indexed_db.js:
@tensorflow/tfjs-core/dist/io/local_storage.js:
@tensorflow/tfjs-core/dist/io/model_management.js:
@tensorflow/tfjs-core/dist/io/browser_files.js:
@tensorflow/tfjs-core/dist/io/weights_loader.js:
@tensorflow/tfjs-core/dist/io/http.js:
@tensorflow/tfjs-core/dist/io/passthrough.js:
@tensorflow/tfjs-core/dist/io/io.js:
@tensorflow/tfjs-core/dist/globals.js:
@tensorflow/tfjs-core/dist/ops/neg.js:
@tensorflow/tfjs-core/dist/ops/transpose.js:
@tensorflow/tfjs-core/dist/ops/confusion_matrix.js:
@tensorflow/tfjs-core/dist/math.js:
@tensorflow/tfjs-core/dist/ops/tensor3d.js:
@tensorflow/tfjs-core/dist/serialization.js:
@tensorflow/tfjs-core/dist/ops/abs.js:
@tensorflow/tfjs-core/dist/ops/acos.js:
@tensorflow/tfjs-core/dist/ops/acosh.js:
@tensorflow/tfjs-core/dist/ops/asin.js:
@tensorflow/tfjs-core/dist/ops/asinh.js:
@tensorflow/tfjs-core/dist/ops/atan.js:
@tensorflow/tfjs-core/dist/ops/atanh.js:
@tensorflow/tfjs-core/dist/ops/sigmoid.js:
@tensorflow/tfjs-core/dist/ops/slice.js:
@tensorflow/tfjs-core/dist/ops/tanh.js:
@tensorflow/tfjs-core/dist/ops/ceil.js:
@tensorflow/tfjs-core/dist/ops/clip_by_value.js:
@tensorflow/tfjs-core/dist/ops/cos.js:
@tensorflow/tfjs-core/dist/ops/cosh.js:
@tensorflow/tfjs-core/dist/ops/cumsum.js:
@tensorflow/tfjs-core/dist/ops/zeros_like.js:
@tensorflow/tfjs-core/dist/ops/erf.js:
@tensorflow/tfjs-core/dist/ops/scalar.js:
@tensorflow/tfjs-core/dist/ops/sqrt.js:
@tensorflow/tfjs-core/dist/ops/sum.js:
@tensorflow/tfjs-core/dist/ops/norm.js:
@tensorflow/tfjs-core/dist/ops/exp.js:
@tensorflow/tfjs-core/dist/ops/expm1.js:
@tensorflow/tfjs-core/dist/ops/floor.js:
@tensorflow/tfjs-core/dist/ops/gather.js:
@tensorflow/tfjs-core/dist/ops/is_finite.js:
@tensorflow/tfjs-core/dist/ops/is_inf.js:
@tensorflow/tfjs-core/dist/ops/is_nan.js:
@tensorflow/tfjs-core/dist/ops/linspace.js:
@tensorflow/tfjs-core/dist/ops/log.js:
@tensorflow/tfjs-core/dist/ops/log1p.js:
@tensorflow/tfjs-core/dist/gradients.js:
@tensorflow/tfjs-core/dist/ops/softplus.js:
@tensorflow/tfjs-core/dist/ops/log_sigmoid.js:
@tensorflow/tfjs-core/dist/ops/max_pool_with_argmax.js:
@tensorflow/tfjs-core/dist/ops/zeros.js:
@tensorflow/tfjs-core/dist/ops/ones.js:
@tensorflow/tfjs-core/dist/ops/ones_like.js:
@tensorflow/tfjs-core/dist/ops/pool.js:
@tensorflow/tfjs-core/dist/ops/rand_util.js:
@tensorflow/tfjs-core/dist/ops/range.js:
@tensorflow/tfjs-core/dist/ops/reciprocal.js:
@tensorflow/tfjs-core/dist/ops/reverse.js:
@tensorflow/tfjs-core/dist/ops/round.js:
@tensorflow/tfjs-core/dist/ops/rsqrt.js:
@tensorflow/tfjs-core/dist/ops/sign.js:
@tensorflow/tfjs-core/dist/ops/sin.js:
@tensorflow/tfjs-core/dist/ops/sinh.js:
@tensorflow/tfjs-core/dist/ops/slice1d.js:
@tensorflow/tfjs-core/dist/ops/slice2d.js:
@tensorflow/tfjs-core/dist/ops/slice3d.js:
@tensorflow/tfjs-core/dist/ops/slice4d.js:
@tensorflow/tfjs-core/dist/ops/softmax.js:
@tensorflow/tfjs-core/dist/ops/spectral/irfft.js:
@tensorflow/tfjs-core/dist/ops/spectral/rfft.js:
@tensorflow/tfjs-core/dist/ops/step.js:
@tensorflow/tfjs-core/dist/ops/strided_slice.js:
@tensorflow/tfjs-core/dist/ops/tan.js:
@tensorflow/tfjs-core/dist/ops/tensor1d.js:
@tensorflow/tfjs-core/dist/ops/tensor2d.js:
@tensorflow/tfjs-core/dist/ops/tensor4d.js:
@tensorflow/tfjs-core/dist/ops/tensor5d.js:
@tensorflow/tfjs-core/dist/ops/tensor6d.js:
@tensorflow/tfjs-core/dist/ops/topk.js:
@tensorflow/tfjs-core/dist/ops/variable.js:
@tensorflow/tfjs-core/dist/backends/where_impl.js:
@tensorflow/tfjs-core/dist/ops/boolean_mask.js:
@tensorflow/tfjs-core/dist/ops/moving_average.js:
@tensorflow/tfjs-core/dist/ops/scatter_nd.js:
@tensorflow/tfjs-core/dist/ops/sparse_to_dense.js:
@tensorflow/tfjs-core/dist/ops/gather_nd.js:
@tensorflow/tfjs-core/dist/ops/dropout.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adadelta_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adagrad_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adam_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adamax_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/sgd_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/momentum_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/rmsprop_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer_constructors.js:
@tensorflow/tfjs-core/dist/train.js:
@tensorflow/tfjs-core/dist/ops/array_ops_util.js:
@tensorflow/tfjs-core/dist/ops/selu_util.js:
@tensorflow/tfjs-core/dist/ops/erf_util.js:
@tensorflow/tfjs-core/dist/backends/complex_util.js:
@tensorflow/tfjs-core/dist/ops/segment_util.js:
@tensorflow/tfjs-core/dist/backends/backend_util.js:
@tensorflow/tfjs-converter/dist/operations/executors/utils.js:
@tensorflow/tfjs-converter/dist/operations/operation_mapper.js:
@tensorflow/tfjs-converter/dist/operations/executors/arithmetic_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/basic_math_executor.js:
@tensorflow/tfjs-converter/dist/executor/tensor_array.js:
@tensorflow/tfjs-converter/dist/operations/executors/control_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/convolution_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/creation_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/dynamic_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/evaluation_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/graph_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/image_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/logical_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/matrices_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/normalization_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/reduction_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/slice_join_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/spectral_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/transformation_executor.js:
@tensorflow/tfjs-converter/dist/operations/operation_executor.js:
@tensorflow/tfjs-converter/dist/executor/graph_executor.js:
@tensorflow/tfjs-converter/dist/executor/graph_model.js:
@tensorflow/tfjs-converter/dist/index.js:
@tensorflow/tfjs-backend-webgl/dist/canvas_util.js:
@tensorflow/tfjs-backend-webgl/dist/glsl_version.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler_util.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/packing_util.js:
@tensorflow/tfjs-backend-webgl/dist/pack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reshape_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unpack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mulmat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_complex_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/complex_abs_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/depth_to_space_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/fft_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_grad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/segment_gpu.js:
  (**
   * @license
   * Copyright 2018 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/kernel_registry.js:
@tensorflow/tfjs-core/dist/flags.js:
@tensorflow/tfjs-core/dist/platforms/platform_browser.js:
@tensorflow/tfjs-core/dist/platforms/platform_node.js:
@tensorflow/tfjs-core/dist/io/progress.js:
@tensorflow/tfjs-core/dist/ops/browser.js:
@tensorflow/tfjs-core/dist/ops/square.js:
@tensorflow/tfjs-core/dist/ops/dropout_util.js:
@tensorflow/tfjs-core/dist/ops/signal_ops_util.js:
@tensorflow/tfjs-core/dist/ops/in_top_k.js:
@tensorflow/tfjs-core/dist/ops/fused_util.js:
@tensorflow/tfjs-core/dist/ops/fused/conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/fused_ops.js:
@tensorflow/tfjs-core/dist/ops/signal/hamming_window.js:
@tensorflow/tfjs-core/dist/ops/signal/hann_window.js:
@tensorflow/tfjs-core/dist/ops/signal/frame.js:
@tensorflow/tfjs-core/dist/ops/signal/stft.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_util.js:
@tensorflow/tfjs-converter/dist/operations/custom_op/register.js:
@tensorflow/tfjs-converter/dist/operations/custom_op/node_value_impl.js:
@tensorflow/tfjs-converter/dist/executor/model_analysis.js:
@tensorflow/tfjs-backend-webgl/dist/flags_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-cpu/dist/cpu_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile_impl.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/im2col_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/diag_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/fill_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Square.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Square.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/hash_util.js:
@tensorflow/tfjs-core/dist/ops/slice_util.js:
@tensorflow/tfjs-core/dist/ops/broadcast_args.js:
@tensorflow/tfjs-core/dist/ops/einsum.js:
@tensorflow/tfjs-core/dist/ops/meshgrid.js:
@tensorflow/tfjs-core/dist/ops/image/grayscale_to_rgb.js:
@tensorflow/tfjs-core/dist/ops/image/transform.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_mean.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_sum.js:
@tensorflow/tfjs-core/dist/ops/string/string_n_grams.js:
@tensorflow/tfjs-core/dist/ops/string/string_split.js:
@tensorflow/tfjs-core/dist/ops/string/string_to_hash_bucket_fast.js:
@tensorflow/tfjs-core/dist/backends/einsum_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_reduction_util.js:
@tensorflow/tfjs-converter/dist/flags.js:
@tensorflow/tfjs-converter/dist/operations/executors/sparse_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/string_executor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd_Impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentReduction_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-webgl/dist/transform_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transform.js:
@tensorflow/tfjs-backend-cpu/dist/backend_cpu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transform.js:
@tensorflow/tfjs-core/dist/public/chained_ops/euclidean_norm.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/buffer.js:
@tensorflow/tfjs-core/dist/ops/cast.js:
@tensorflow/tfjs-core/dist/ops/print.js:
@tensorflow/tfjs-core/dist/base_side_effects.js:
@tensorflow/tfjs-core/dist/ops/arg_max.js:
@tensorflow/tfjs-core/dist/ops/arg_min.js:
@tensorflow/tfjs-core/dist/ops/min.js:
@tensorflow/tfjs-core/dist/ops/log_softmax.js:
@tensorflow/tfjs-core/dist/ops/mean.js:
@tensorflow/tfjs-core/dist/ops/setdiff1d_async.js:
@tensorflow/tfjs-core/dist/base.js:
@tensorflow/tfjs-backend-webgl/dist/base.js:
  (**
   * @license
   * Copyright 2020 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/version.js:
@tensorflow/tfjs-converter/dist/version.js:
  (** @license See the LICENSE file. *)

@tensorflow/tfjs-core/dist/ops/cumprod.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cumprod.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the 'License');
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an 'AS IS' BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/euclidean_norm.js:
@tensorflow/tfjs-core/dist/ops/search_sorted.js:
@tensorflow/tfjs-core/dist/ops/lower_bound.js:
@tensorflow/tfjs-core/dist/ops/ragged_gather.js:
@tensorflow/tfjs-core/dist/ops/ragged_tensor_to_tensor.js:
@tensorflow/tfjs-core/dist/ops/random_standard_normal.js:
@tensorflow/tfjs-core/dist/ops/upper_bound.js:
@tensorflow/tfjs-core/dist/ops/ragged_to_dense_util.js:
@tensorflow/tfjs-converter/dist/operations/op_list/arithmetic.js:
@tensorflow/tfjs-converter/dist/operations/op_list/basic_math.js:
@tensorflow/tfjs-converter/dist/operations/op_list/control.js:
@tensorflow/tfjs-converter/dist/operations/op_list/convolution.js:
@tensorflow/tfjs-converter/dist/operations/op_list/creation.js:
@tensorflow/tfjs-converter/dist/operations/op_list/dynamic.js:
@tensorflow/tfjs-converter/dist/operations/op_list/evaluation.js:
@tensorflow/tfjs-converter/dist/operations/op_list/graph.js:
@tensorflow/tfjs-converter/dist/operations/op_list/hash_table.js:
@tensorflow/tfjs-converter/dist/operations/op_list/image.js:
@tensorflow/tfjs-converter/dist/operations/op_list/logical.js:
@tensorflow/tfjs-converter/dist/operations/op_list/matrices.js:
@tensorflow/tfjs-converter/dist/operations/op_list/normalization.js:
@tensorflow/tfjs-converter/dist/operations/op_list/reduction.js:
@tensorflow/tfjs-converter/dist/operations/op_list/slice_join.js:
@tensorflow/tfjs-converter/dist/operations/op_list/sparse.js:
@tensorflow/tfjs-converter/dist/operations/op_list/spectral.js:
@tensorflow/tfjs-converter/dist/operations/op_list/string.js:
@tensorflow/tfjs-converter/dist/operations/op_list/transformation.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor_impl.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-webgl/dist/search_sorted_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SearchSorted_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SearchSorted.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/image/threshold.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-converter/dist/data/compiled_api.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *
   * =============================================================================
   *)

@tensorflow/tfjs-backend-cpu/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unique.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Round.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Step.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an AS IS BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
*/
