(()=>{var Rm=Object.defineProperty;var Im=(i,e)=>{for(var t in e)Rm(i,t,{get:e[t],enumerable:!0})};var gf=0,Fh=1,bf=2;var Wa=1,xf=2,Us=3,mi=0,on=1,Lt=2,Bi=0,Ds=1,Oh=2,Bh=3,zh=4,yf=5;var ja=100,vf=101,_f=102,Mf=103,Sf=104,Ef=200,Af=201,Tf=202,wf=203,kh=204,Hh=205,Rf=206,If=207,Cf=208,Nf=209,Pf=210,Lf=211,Uf=212,Df=213,Ff=214,ic=0,ac=1,sc=2,ps=3,rc=4,oc=5,cc=6,lc=7,Uc=0,Of=1,Bf=2,gi=0,Vh=1,Gh=2,Wh=3,jh=4,Xh=5,qh=6,Kr=7,Sh="attached",zf="detached",Yh=300,zi=301,da=302,Jr=303,Zr=304,na=1e3,On=1001,ms=1002,Pt=1003,Fs=1004;var $r=1005;var zt=1006,Dc=1007;var bi=1008;var Sn=1009,Kh=1010,Jh=1011,Os=1012,Fc=1013,Qn=1014,fn=1015,En=1016,Oc=1017,Bc=1018,Xa=1020,Zh=35902,$h=35899,Qh=1021,ed=1022,Hn=1023,li=1026,xi=1027,Bs=1028,zc=1029,ua=1030,kc=1031;var Hc=1033,Qr=33776,eo=33777,to=33778,no=33779,Vc=35840,Gc=35841,Wc=35842,jc=35843,Xc=36196,qc=37492,Yc=37496,Kc=37488,Jc=37489,io=37490,Zc=37491,$c=37808,Qc=37809,el=37810,tl=37811,nl=37812,il=37813,al=37814,sl=37815,rl=37816,ol=37817,cl=37818,ll=37819,hl=37820,dl=37821,ul=36492,fl=36494,pl=36495,ml=36283,gl=36284,ao=36285,bl=36286,kf=2200,Hf=2201,Vf=2202,Ia=2300,Ca=2301,tc=2302,Eh=2303,wa=2400,Ra=2401,mr=2402,xl=2500,Gf=2501,td=0,so=1,zs=2,Wf=3200;var ro=0,jf=1,ki="",Ht="srgb",bn="srgb-linear",gr="linear",Tt="srgb";var nc=7680;var Xf=519,qf=512,Yf=513,Kf=514,nd=515,Jf=516,Zf=517,id=518,ad=519,sd=35044,rd=35048;var od="300 es",Bn=2e3,gs=2001;function Cm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Nm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nm.Float16Array=Float16Array);function Pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $f(){let i=bs("canvas");return i.style.display="block",i}var vu={},xs=null;function br(...i){let e="THREE."+i.shift();xs?xs("log",e,...i):console.log(e,...i)}function Qf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=Qf(i);let e="THREE."+i.shift();if(xs)xs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Qf(i);let e="THREE."+i.shift();if(xs)xs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zn(...i){let e=i.join(" ");e in vu||(vu[e]=!0,et(...i))}function ep(i,e,t){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var tp={[ic]:ic,[sc]:cc,[rc]:rc,[ps]:oc,[ac]:ac,[cc]:sc,[lc]:lc,[oc]:ps},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let a=n[e];if(a!==void 0){let s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_u=1234567,dr=Math.PI/180,Na=180/Math.PI;function ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function cd(i,e){return(i%e+e)%e}function Lm(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function Um(i,e,t){return i!==e?(t-i)/(e-i):0}function ur(i,e,t){return(1-t)*i+t*e}function Dm(i,e,t,n){return ur(i,e,1-Math.exp(-t*n))}function Fm(i,e=1){return e-Math.abs(cd(i,e*2)-e)}function Om(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function zm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function km(i,e){return i+Math.random()*(e-i)}function Hm(i){return i*(.5-Math.random())}function Vm(i){i!==void 0&&(_u=i);let e=_u+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gm(i){return i*dr}function Wm(i){return i*Na}function jm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Xm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function oo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function qm(i,e,t,n,a){let s=Math.cos,r=Math.sin,o=s(t/2),c=r(t/2),l=s((e+n)/2),h=r((e+n)/2),d=s((e-n)/2),f=r((e-n)/2),p=s((n-e)/2),u=r((n-e)/2);switch(a){case"XYX":i.set(o*h,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*u,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*u,o*l);break;case"ZYZ":i.set(c*u,c*p,o*h,o*l);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ld(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function hd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Kt={DEG2RAD:dr,RAD2DEG:Na,generateUUID:ei,clamp:ut,euclideanModulo:cd,mapLinear:Lm,inverseLerp:Um,lerp:ur,damp:Dm,pingpong:Fm,smoothstep:Om,smootherstep:Bm,randInt:zm,randFloat:km,randFloatSpread:Hm,seededRandom:Vm,degToRad:Gm,radToDeg:Wm,isPowerOfTwo:jm,ceilPowerOfTwo:Xm,floorPowerOfTwo:oo,setQuaternionFromProperEuler:qm,normalize:hd,denormalize:ld},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*a+e.x,this.y=s*a+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,s,r,o){let c=n[a+0],l=n[a+1],h=n[a+2],d=n[a+3],f=s[r+0],p=s[r+1],u=s[r+2],y=s[r+3];if(d!==y||c!==f||l!==p||h!==u){let m=c*f+l*p+h*u+d*y;m<0&&(f=-f,p=-p,u=-u,y=-y,m=-m);let x=1-o;if(m<.9995){let b=Math.acos(m),_=Math.sin(b);x=Math.sin(x*b)/_,o=Math.sin(o*b)/_,c=c*x+f*o,l=l*x+p*o,h=h*x+u*o,d=d*x+y*o}else{c=c*x+f*o,l=l*x+p*o,h=h*x+u*o,d=d*x+y*o;let b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,a,s,r){let o=n[a],c=n[a+1],l=n[a+2],h=n[a+3],d=s[r],f=s[r+1],p=s[r+2],u=s[r+3];return e[t]=o*u+h*d+c*p-l*f,e[t+1]=c*u+h*f+l*d-o*p,e[t+2]=l*u+h*p+o*f-c*d,e[t+3]=h*u-o*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(a/2),d=o(s/2),f=c(n/2),p=c(a/2),u=c(s/2);switch(r){case"XYZ":this._x=f*h*d+l*p*u,this._y=l*p*d-f*h*u,this._z=l*h*u+f*p*d,this._w=l*h*d-f*p*u;break;case"YXZ":this._x=f*h*d+l*p*u,this._y=l*p*d-f*h*u,this._z=l*h*u-f*p*d,this._w=l*h*d+f*p*u;break;case"ZXY":this._x=f*h*d-l*p*u,this._y=l*p*d+f*h*u,this._z=l*h*u+f*p*d,this._w=l*h*d-f*p*u;break;case"ZYX":this._x=f*h*d-l*p*u,this._y=l*p*d+f*h*u,this._z=l*h*u-f*p*d,this._w=l*h*d+f*p*u;break;case"YZX":this._x=f*h*d+l*p*u,this._y=l*p*d+f*h*u,this._z=l*h*u-f*p*d,this._w=l*h*d-f*p*u;break;case"XZY":this._x=f*h*d-l*p*u,this._y=l*p*d-f*h*u,this._z=l*h*u+f*p*d,this._w=l*h*d+f*p*u;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],a=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(r-a)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-l)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(r-a)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*o+a*l-s*c,this._y=a*h+r*c+s*o-n*l,this._z=s*h+r*l+n*c-a*o,this._w=r*h-n*o-a*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,s=-s,r=-r,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*a,this.y=s[1]*t+s[4]*n+s[7]*a,this.z=s[2]*t+s[5]*n+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,a=this.z,s=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*a-o*n),h=2*(o*t-s*a),d=2*(s*n-r*t);return this.x=t+c*l+r*d-o*h,this.y=n+c*h+o*l-s*d,this.z=a+c*d+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a,this.y=s[1]*t+s[5]*n+s[9]*a,this.z=s[2]*t+s[6]*n+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,a=e.y,s=e.z,r=t.x,o=t.y,c=t.z;return this.x=a*c-s*o,this.y=s*r-n*c,this.z=n*o-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yl.copy(this).projectOnVector(e),this.sub(Yl)}reflect(e){return this.sub(Yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new O,Mu=new xt,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,a,s,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,c,l)}set(e,t,n,a,s,r,o,c,l){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],u=n[8],y=a[0],m=a[3],x=a[6],b=a[1],_=a[4],v=a[7],S=a[2],M=a[5],g=a[8];return s[0]=r*y+o*b+c*S,s[3]=r*m+o*_+c*M,s[6]=r*x+o*v+c*g,s[1]=l*y+h*b+d*S,s[4]=l*m+h*_+d*M,s[7]=l*x+h*v+d*g,s[2]=f*y+p*b+u*S,s[5]=f*m+p*_+u*M,s[8]=f*x+p*v+u*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*s*h+n*o*c+a*s*l-a*r*c}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*r-o*l,f=o*c-h*s,p=l*s-r*c,u=t*d+n*f+a*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/u;return e[0]=d*y,e[1]=(a*l-h*n)*y,e[2]=(o*n-a*r)*y,e[3]=f*y,e[4]=(h*t-a*c)*y,e[5]=(a*s-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(r*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,s,r,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-a*l,a*c,-a*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kl.makeScale(e,t)),this}rotate(e){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kl.makeRotation(-e)),this}translate(e,t){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new ht,Su=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ym(){let i={enabled:!0,workingColorSpace:bn,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Tt&&(a.r=Ci(a.r),a.g=Ci(a.g),a.b=Ci(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Tt&&(a.r=fs(a.r),a.g=fs(a.g),a.b=fs(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ki?gr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bn]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:Su,fromXYZ:Eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Su,fromXYZ:Eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var gt=Ym();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qa,hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qa===void 0&&(Qa=bs("canvas")),Qa.width=e.width,Qa.height=e.height;let a=Qa.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=Qa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let a=n.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Ci(s[r]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Km=0,Pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Jl(a[r].image)):s.push(Jl(a[r]))}else s=Jl(a);n.url=s}return t||(e.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Jm=0,Zl=new O,qt=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,a=On,s=zt,r=bi,o=Hn,c=Sn,l=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=ei(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case na:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case ms:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case na:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case ms:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Yh;qt.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,a,s,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],u=c[9],y=c[2],m=c[6],x=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(u-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(u+m)<.1&&Math.abs(l+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(p+1)/2,S=(x+1)/2,M=(h+f)/4,g=(d+y)/4,E=(u+m)/4;return _>v&&_>S?_<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(_),a=M/n,s=g/n):v>S?v<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(v),n=M/a,s=E/a):S<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(S),n=g/s,a=E/s),this.set(n,a,s,t),this}let b=Math.sqrt((m-u)*(m-u)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-u)/b,this.y=(d-y)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let a=n.count;for(let s=0;s<a;s++)this.textures[s]=new qt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Pa(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends dc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends qt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uc=class extends qt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,a,s,r,o,c,l,h,d,f,p,u,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,c,l,h,d,f,p,u,y,m)}set(e,t,n,a,s,r,o,c,l,h,d,f,p,u,y,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=a,x[1]=s,x[5]=r,x[9]=o,x[13]=c,x[2]=l,x[6]=h,x[10]=d,x[14]=f,x[3]=p,x[7]=u,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,a=1/es.setFromMatrixColumn(e,0).length(),s=1/es.setFromMatrixColumn(e,1).length(),r=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,a=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(a),l=Math.sin(a),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=r*h,p=r*d,u=o*h,y=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+u*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=u+p*l,t[10]=r*c}else if(e.order==="YXZ"){let f=c*h,p=c*d,u=l*h,y=l*d;t[0]=f+y*o,t[4]=u*o-p,t[8]=r*l,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=p*o-u,t[6]=y+f*o,t[10]=r*c}else if(e.order==="ZXY"){let f=c*h,p=c*d,u=l*h,y=l*d;t[0]=f-y*o,t[4]=-r*d,t[8]=u+p*o,t[1]=p+u*o,t[5]=r*h,t[9]=y-f*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let f=r*h,p=r*d,u=o*h,y=o*d;t[0]=c*h,t[4]=u*l-p,t[8]=f*l+y,t[1]=c*d,t[5]=y*l+f,t[9]=p*l-u,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let f=r*c,p=r*l,u=o*c,y=o*l;t[0]=c*h,t[4]=y-f*d,t[8]=u*d+p,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+u,t[10]=f-y*d}else if(e.order==="XZY"){let f=r*c,p=r*l,u=o*c,y=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+y,t[5]=r*h,t[9]=p*d-u,t[2]=u*d-p,t[6]=o*h,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zm,e,$m)}lookAt(e,t,n){let a=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Zi.crossVectors(n,Rn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Zi.crossVectors(n,Rn)),Zi.normalize(),So.crossVectors(Rn,Zi),a[0]=Zi.x,a[4]=So.x,a[8]=Rn.x,a[1]=Zi.y,a[5]=So.y,a[9]=Rn.y,a[2]=Zi.z,a[6]=So.z,a[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],u=n[2],y=n[6],m=n[10],x=n[14],b=n[3],_=n[7],v=n[11],S=n[15],M=a[0],g=a[4],E=a[8],w=a[12],I=a[1],C=a[5],L=a[9],U=a[13],D=a[2],P=a[6],X=a[10],j=a[14],W=a[3],Q=a[7],z=a[11],ne=a[15];return s[0]=r*M+o*I+c*D+l*W,s[4]=r*g+o*C+c*P+l*Q,s[8]=r*E+o*L+c*X+l*z,s[12]=r*w+o*U+c*j+l*ne,s[1]=h*M+d*I+f*D+p*W,s[5]=h*g+d*C+f*P+p*Q,s[9]=h*E+d*L+f*X+p*z,s[13]=h*w+d*U+f*j+p*ne,s[2]=u*M+y*I+m*D+x*W,s[6]=u*g+y*C+m*P+x*Q,s[10]=u*E+y*L+m*X+x*z,s[14]=u*w+y*U+m*j+x*ne,s[3]=b*M+_*I+v*D+S*W,s[7]=b*g+_*C+v*P+S*Q,s[11]=b*E+_*L+v*X+S*z,s[15]=b*w+_*U+v*j+S*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],a=e[8],s=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],p=e[14],u=e[3],y=e[7],m=e[11],x=e[15],b=c*p-l*f,_=o*p-l*d,v=o*f-c*d,S=r*p-l*h,M=r*f-c*h,g=r*d-o*h;return t*(y*b-m*_+x*v)-n*(u*b-m*S+x*M)+a*(u*_-y*S+x*g)-s*(u*v-y*M+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],a=e[8],s=e[1],r=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(r*h-o*l)-n*(s*h-o*c)+a*(s*l-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],p=e[11],u=e[12],y=e[13],m=e[14],x=e[15],b=t*o-n*r,_=t*c-a*r,v=t*l-s*r,S=n*c-a*o,M=n*l-s*o,g=a*l-s*c,E=h*y-d*u,w=h*m-f*u,I=h*x-p*u,C=d*m-f*y,L=d*x-p*y,U=f*x-p*m,D=b*U-_*L+v*C+S*I-M*w+g*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/D;return e[0]=(o*U-c*L+l*C)*P,e[1]=(a*L-n*U-s*C)*P,e[2]=(y*g-m*M+x*S)*P,e[3]=(f*M-d*g-p*S)*P,e[4]=(c*I-r*U-l*w)*P,e[5]=(t*U-a*I+s*w)*P,e[6]=(m*v-u*g-x*_)*P,e[7]=(h*g-f*v+p*_)*P,e[8]=(r*L-o*I+l*E)*P,e[9]=(n*I-t*L-s*E)*P,e[10]=(u*M-y*v+x*b)*P,e[11]=(d*v-h*M-p*b)*P,e[12]=(o*w-r*C-c*E)*P,e[13]=(t*C-n*w+a*E)*P,e[14]=(y*_-u*S-m*b)*P,e[15]=(h*S-d*_+f*b)*P,this}scale(e){let t=this.elements,n=e.x,a=e.y,s=e.z;return t[0]*=n,t[4]*=a,t[8]*=s,t[1]*=n,t[5]*=a,t[9]*=s,t[2]*=n,t[6]*=a,t[10]*=s,t[3]*=n,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),a=Math.sin(t),s=1-n,r=e.x,o=e.y,c=e.z,l=s*r,h=s*o;return this.set(l*r+n,l*o-a*c,l*c+a*o,0,l*o+a*c,h*o+n,h*c-a*r,0,l*c-a*o,h*c+a*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,s,r){return this.set(1,n,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){let a=this.elements,s=t._x,r=t._y,o=t._z,c=t._w,l=s+s,h=r+r,d=o+o,f=s*l,p=s*h,u=s*d,y=r*h,m=r*d,x=o*d,b=c*l,_=c*h,v=c*d,S=n.x,M=n.y,g=n.z;return a[0]=(1-(y+x))*S,a[1]=(p+v)*S,a[2]=(u-_)*S,a[3]=0,a[4]=(p-v)*M,a[5]=(1-(f+x))*M,a[6]=(m+b)*M,a[7]=0,a[8]=(u+_)*g,a[9]=(m-b)*g,a[10]=(1-(f+y))*g,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=es.set(a[0],a[1],a[2]).length(),o=es.set(a[4],a[5],a[6]).length(),c=es.set(a[8],a[9],a[10]).length();s<0&&(r=-r),Xn.copy(this);let l=1/r,h=1/o,d=1/c;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,t.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=c,this}makePerspective(e,t,n,a,s,r,o=Bn,c=!1){let l=this.elements,h=2*s/(t-e),d=2*s/(n-a),f=(t+e)/(t-e),p=(n+a)/(n-a),u,y;if(c)u=s/(r-s),y=r*s/(r-s);else if(o===Bn)u=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(o===gs)u=-r/(r-s),y=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,s,r,o=Bn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-a),f=-(t+e)/(t-e),p=-(n+a)/(n-a),u,y;if(c)u=1/(r-s),y=r/(r-s);else if(o===Bn)u=-2/(r-s),y=-(r+s)/(r-s);else if(o===gs)u=-1/(r-s),y=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=u,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},es=new O,Xn=new tt,Zm=new O(0,0,0),$m=new O(1,1,1),Zi=new O,So=new O,Rn=new O,Au=new tt,Tu=new xt,hn=class i{constructor(e=0,t=0,n=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let a=e.elements,s=a[0],r=a[4],o=a[8],c=a[1],l=a[5],h=a[9],d=a[2],f=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ut(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qm=0,wu=new O,ts=new xt,Si=new tt,Eo=new O,er=new O,eg=new O,tg=new xt,Ru=new O(1,0,0),Iu=new O(0,1,0),Cu=new O(0,0,1),Nu={type:"added"},ng={type:"removed"},ns={type:"childadded",child:null},$l={type:"childremoved",child:null},Ql=!0,eh=!0,Ft=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new hn,n=new xt,a=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new tt},normalMatrix:{value:new ht}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=Ql,this.matrixWorldAutoUpdate=eh,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Ru,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Cu,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ru,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let a=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(er,Eo,this.up):Si.lookAt(Eo,er,this.up),this.quaternion.setFromRotationMatrix(Si),a&&(Si.extractRotation(a.matrixWorld),ts.setFromRotationMatrix(Si),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nu),ns.child=e,this.dispatchEvent(ns),ns.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ng),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nu),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,eg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,tg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*a,s[13]+=n-s[1]*t-s[5]*n-s[9]*a,s[14]+=a-s[2]*t-s[6]*n-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];a.animations.push(s(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),d=r(e.shapes),f=r(e.skeletons),p=r(e.animations),u=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),u.length>0&&(n.nodes=u)}return n.object=a,n;function r(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh=e}};Ft.DEFAULT_UP=new O(0,1,0);var Gt=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},ig={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,r=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),x=this._getHandJoint(l,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,u=.005;l.inputState.pinching&&f>p+u?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-u&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=gt.workingColorSpace){if(e=cd(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=th(r,s,e+1/3),this.g=th(r,s,e),this.b=th(r,s,e-1/3)}return gt.colorSpaceToWorking(this,a),this}setStyle(e,t=Ht){function n(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=np[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return gt.workingToColorSpace(ln.copy(this),e),Math.round(ut(ln.r*255,0,255))*65536+Math.round(ut(ln.g*255,0,255))*256+Math.round(ut(ln.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(ln.copy(this),t);let n=ln.r,a=ln.g,s=ln.b,r=Math.max(n,a,s),o=Math.min(n,a,s),c,l,h=(o+r)/2;if(o===r)c=0,l=0;else{let d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case n:c=(a-s)/d+(a<s?6:0);break;case a:c=(s-n)/d+2;break;case s:c=(n-a)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Ht){gt.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,a=ln.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(Ma),qn.s===0&&(qn.h=Ma.h),Ma.s===0&&(Ma.h=qn.h);let n=ur(qn.h,Ma.h,t),a=ur(qn.s,Ma.s,t),s=ur(qn.l,Ma.l,t);return this.setHSL(n,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*a,this.g=s[1]*t+s[4]*n+s[7]*a,this.b=s[2]*t+s[5]*n+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new He;He.NAMES=np;var vr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},La=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new O,Ei=new O,nh=new O,Ai=new O,is=new O,as=new O,Pu=new O,ih=new O,ah=new O,sh=new O,rh=new ft,oh=new ft,ch=new ft,_r=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),Yn.subVectors(e,t),a.cross(Yn);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,n,a,s){Yn.subVectors(a,t),Ei.subVectors(n,t),nh.subVectors(e,t);let r=Yn.dot(Yn),o=Yn.dot(Ei),c=Yn.dot(nh),l=Ei.dot(Ei),h=Ei.dot(nh),d=r*l-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,p=(l*c-o*h)*f,u=(r*h-o*c)*f;return s.set(1-p-u,u,p)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,a,s,r,o,c){return this.getBarycoord(e,t,n,a,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ai.x),c.addScaledVector(r,Ai.y),c.addScaledVector(o,Ai.z),c)}static getInterpolatedAttribute(e,t,n,a,s,r){return rh.setScalar(0),oh.setScalar(0),ch.setScalar(0),rh.fromBufferAttribute(e,t),oh.fromBufferAttribute(e,n),ch.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(rh,s.x),r.addScaledVector(oh,s.y),r.addScaledVector(ch,s.z),r}static isFrontFacing(e,t,n,a){return Yn.subVectors(n,t),Ei.subVectors(e,t),Yn.cross(Ei).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Yn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,a,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,a=this.b,s=this.c,r,o;is.subVectors(a,n),as.subVectors(s,n),ih.subVectors(e,n);let c=is.dot(ih),l=as.dot(ih);if(c<=0&&l<=0)return t.copy(n);ah.subVectors(e,a);let h=is.dot(ah),d=as.dot(ah);if(h>=0&&d<=h)return t.copy(a);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),t.copy(n).addScaledVector(is,r);sh.subVectors(e,s);let p=is.dot(sh),u=as.dot(sh);if(u>=0&&p<=u)return t.copy(s);let y=p*l-c*u;if(y<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(as,o);let m=h*u-p*d;if(m<=0&&d-h>=0&&p-u>=0)return Pu.subVectors(s,a),o=(d-h)/(d-h+(p-u)),t.copy(a).addScaledVector(Pu,o);let x=1/(m+y+f);return r=y*x,o=f*x,t.copy(n).addScaledVector(is,r).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Kn):Kn.fromBufferAttribute(s,r),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tr),To.subVectors(this.max,tr),ss.subVectors(e.a,tr),rs.subVectors(e.b,tr),os.subVectors(e.c,tr),!lh(ag,ss,rs,os,To)))return!1;$i.subVectors(rs,ss),Qi.subVectors(os,rs),Sa.subVectors(ss,os);let t=[0,-$i.z,$i.y,0,-Qi.z,Qi.y,0,-Sa.z,Sa.y,$i.z,0,-$i.x,Qi.z,0,-Qi.x,Sa.z,0,-Sa.x,-$i.y,$i.x,0,-Qi.y,Qi.x,0,-Sa.y,Sa.x,0];return lh(t,ss,rs,os,To)?(wo.crossVectors($i,Qi),t=[wo.x,wo.y,wo.z],lh(t,ss,rs,os,To)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new O,new O,new O,new O,new O,new O,new O,new O],Kn=new O,Ao=new Nn,ss=new O,rs=new O,os=new O,$i=new O,Qi=new O,Sa=new O,tr=new O,To=new O,wo=new O,Ea=new O,ag=[1,0,0,0,1,0,0,0,1];function lh(i,e,t,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){Ea.fromArray(i,s);let o=a.x*Math.abs(Ea.x)+a.y*Math.abs(Ea.y)+a.z*Math.abs(Ea.z),c=e.dot(Ea),l=t.dot(Ea),h=n.dot(Ea);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Xt=new O,Ro=new me,sg=0,wt=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sd,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?yl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ld(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hd(e,this.array)}};var vs=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},rg=new Nn,nr=new O,hh=new O,dn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rg.setFromPoints(e).getCenter(n);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(nr,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(hh)),this.expandByPoint(nr.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},og=0,Fn=new tt,dh=new Ft,cs=new O,In=new Nn,ir=new Nn,si=new O,Io=new O,Co=new O,vt=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cm(e)?ia:vs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ht().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let a=0,s=e.length;a<s;a++){let r=e[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let a=0;a<n;a++){let s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let s=t[n];In.setFromBufferAttribute(s),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,In.min),Co.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Io),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Io.addVectors(In.min,ir.min),Co.addVectors(In.max,ir.max),In.expandByPoint(Io),In.expandByPoint(Co)):(In.expandByPoint(ir.min),In.expandByPoint(ir.max))}In.getCenter(n);let a=0;for(let s=0,r=e.count;s<r;s++)si.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(si));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)si.fromBufferAttribute(o,l),c&&(cs.fromBufferAttribute(e,l),si.add(cs)),a=Math.max(a,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,a=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],c=[],l=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new O,c[w]=new O;let h=new O,d=new O,f=new O,p=new me,u=new me,y=new me,m=new O,x=new O;function b(w,I,C){l[w]=l[I]=l[C]=1,h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,I),f.fromBufferAttribute(n,C),p.fromBufferAttribute(s,w),u.fromBufferAttribute(s,I),y.fromBufferAttribute(s,C),d.sub(h),f.sub(h),u.sub(p),y.sub(p);let L=1/(u.x*y.y-y.x*u.y);isFinite(L)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(f,-u.y).multiplyScalar(L),x.copy(f).multiplyScalar(u.x).addScaledVector(d,-y.x).multiplyScalar(L),o[w].add(m),o[I].add(m),o[C].add(m),c[w].add(x),c[I].add(x),c[C].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let w=0,I=_.length;w<I;++w){let C=_[w],L=C.start,U=C.count;for(let D=L,P=Math.min(e.count,L+U);D<P;D+=3)b(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new O,S=new O,M=new O,g=new O;function E(w){M.fromBufferAttribute(a,w),g.copy(M);let I=o[w];v.copy(I),v.sub(M.multiplyScalar(M.dot(I))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),S.crossVectors(g,I);let L=S.dot(c[w])<0?-1:1;r.setXYZW(w,v.x,v.y,v.z,L)}for(let w=0,I=n.count;w<I;++w)l[w]&&E(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let a=new O,s=new O,r=new O,o=new O,c=new O,l=new O,h=new O,d=new O;if(e)for(let f=0,p=e.count;f<p;f+=3){let u=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);a.fromBufferAttribute(t,u),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,m),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),o.fromBufferAttribute(n,u),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)a.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),p=0,u=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*h;for(let x=0;x<h;x++)f[u++]=l[p++]}return new wt(f,h,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,a=this.attributes;for(let o in a){let c=a[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let a={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(a[c]=h,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let a=e.attributes;for(let l in a){let h=a[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_s=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sd,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[n+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new O,Ms=class i{constructor(e,t,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=a,this._normalizationScale=e!==void 0?yl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ld(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hd(e,this.data.array)}},uh=new O,cg=new O,lg=new ht,Cn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let a=uh.subVectors(n,t).cross(cg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let a=e.delta(uh),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lg.getNormalMatrix(e),a=this.coplanarPoint(uh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hg=0,un=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Ds,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=Hh,this.blendEquation=ja,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nc,this.stencilZFail=nc,this.stencilZPass=nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){let r=[];for(let o in s){let c=s[o];delete c.metadata,r.push(c)}return r}if(t){let s=a(e.textures),r=a(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let a=t.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wi=new O,fh=new O,No=new O,Po=new O,Ua=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){fh.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Po.copy(this.origin).sub(fh);let s=e.distanceTo(t)*.5,r=-this.direction.dot(No),o=Po.dot(this.direction),c=-Po.dot(No),l=Po.lengthSq(),h=Math.abs(1-r*r),d,f,p,u;if(h>0)if(d=r*c-o,f=r*o-c,u=s*h,d>=0)if(f>=-u)if(f<=u){let y=1/h;d*=y,f*=y,p=d*(d+r*f+2*o)+f*(r*d+f+2*c)+l}else f=s,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*c)+l;else f=-s,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-u?(d=Math.max(0,-(-r*s+o)),f=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+f*(f+2*c)+l):f<=u?(d=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(d=Math.max(0,-(r*s+o)),f=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+f*(f+2*c)+l);else f=r>0?-s:s,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(fh).addScaledVector(No,f),p}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),a=wi.dot(wi)-n*n,s=e.radius*e.radius;if(a>s)return null;let r=Math.sqrt(s-a),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,s,r,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,a=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,a=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>a)||((o>n||n!==n)&&(n=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,a,s){let r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-r.x,f=e.y-r.y,p=e.z-r.z,u=t.x-r.x,y=t.y-r.y,m=t.z-r.z,x=n.x-r.x,b=n.y-r.y,_=n.z-r.z,v=Math.abs(c),S=Math.abs(l),M=Math.abs(h),g,E,w,I,C,L,U,D,P,X,j,W;if(v>=S&&v>=M?(w=c,L=d,P=u,W=x,c>=0?(g=l,E=h,I=f,C=p,U=y,D=m,X=b,j=_):(g=h,E=l,I=p,C=f,U=m,D=y,X=_,j=b)):S>=M?(w=l,L=f,P=y,W=b,l>=0?(g=h,E=c,I=p,C=d,U=m,D=u,X=_,j=x):(g=c,E=h,I=d,C=p,U=u,D=m,X=x,j=_)):(w=h,L=p,P=m,W=_,h>=0?(g=c,E=l,I=d,C=f,U=u,D=y,X=x,j=b):(g=l,E=c,I=f,C=d,U=y,D=u,X=b,j=x)),w===0)return null;let Q=g/w,z=E/w,ne=1/w,oe=I-Q*L,ge=C-z*L,Y=U-Q*P,le=D-z*P,be=X-Q*W,Me=j-z*W,Se=be*le-Me*Y,Fe=oe*Me-ge*be,rt=Y*ge-le*oe;if(a){if(Se<0||Fe<0||rt<0)return null}else if((Se<0||Fe<0||rt<0)&&(Se>0||Fe>0||rt>0))return null;let Oe=Se+Fe+rt;if(Oe===0)return null;let je=ne*(Se*L+Fe*P+rt*W);return(Oe>0?je<0:je>0)?null:this.at(je/Oe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uu=new tt,Aa=new Ua,Lo=new dn,Du=new O,Uo=new O,Do=new O,Fo=new O,Fu=new O,Ou=new O,Bu=new O,Oo=new me,Bo=new me,zo=new me,ph=new ft,ko=new ft,zu=new O,Ho=new O,_t=class extends Ft{constructor(e=new vt,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let a=this.geometry,s=a.attributes[e],r=a.morphAttributes[e],o=a.morphTargetsRelative;n.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){ko.setScalar(0);for(let l=0,h=r.length;l<h;l++){let d=c[l];d!==0&&(ph.fromBufferAttribute(r[l],t),o?ko.addScaledVector(ph,d):ko.addScaledVector(ph.sub(n),d))}n.add(ko)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Aa.copy(e.ray).recast(e.near),!(Lo.containsPoint(Aa.origin)===!1&&(Aa.intersectSphere(Lo,Du)===null||Aa.origin.distanceToSquared(Du)>(e.far-e.near)**2))&&(Uu.copy(s).invert(),Aa.copy(e.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&Aa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Aa)))}_computeIntersections(e,t,n){let a,s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let u=0,y=f.length;u<y;u++){let m=f[u],x=r[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,S=_;v<S;v+=3){let M=o.getX(v),g=o.getX(v+1),E=o.getX(v+2);a=Vo(this,x,e,n,l,h,d,M,g,E),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let u=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=u,x=y;m<x;m+=3){let b=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);a=Vo(this,r,e,n,l,h,d,b,_,v),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(r))for(let u=0,y=f.length;u<y;u++){let m=f[u],x=r[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,S=_;v<S;v+=3){let M=v,g=v+1,E=v+2;a=Vo(this,x,e,n,l,h,d,M,g,E),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let u=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=u,x=y;m<x;m+=3){let b=m,_=m+1,v=m+2;a=Vo(this,r,e,n,l,h,d,b,_,v),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}};function dg(i,e,t,n,a,s,r,o){let c;if(e.side===on?c=n.intersectTriangle(r,s,a,!0,o):c=n.intersectTriangle(a,s,r,e.side===mi,o),c===null)return null;Ho.copy(o),Ho.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ho);return l<t.near||l>t.far?null:{distance:l,point:Ho.clone(),object:i}}function Vo(i,e,t,n,a,s,r,o,c,l){i.getVertexAttribute("position",o,Uo),i.getVertexAttribute("position",c,Do),i.getVertexAttribute("position",l,Fo);let h=dg(i,e,t,n,Uo,Do,Fo,zu);if(h){let d=new O;_r.getBarycoord(zu,Uo,Do,Fo,d),a&&(i.getVertexAttribute("uv",o,Oo),i.getVertexAttribute("uv",c,Bo),i.getVertexAttribute("uv",l,zo),h.uv=new me().addScaledVector(Oo,d.x).addScaledVector(Bo,d.y).addScaledVector(zo,d.z)),s&&(i.getVertexAttribute("uv1",o,Oo),i.getVertexAttribute("uv1",c,Bo),i.getVertexAttribute("uv1",l,zo),h.uv1=new me().addScaledVector(Oo,d.x).addScaledVector(Bo,d.y).addScaledVector(zo,d.z)),r&&(i.getVertexAttribute("normal",o,Fu),i.getVertexAttribute("normal",c,Ou),i.getVertexAttribute("normal",l,Bu),h.normal=new O().addScaledVector(Fu,d.x).addScaledVector(Ou,d.y).addScaledVector(Bu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new O,materialIndex:0};_r.getNormal(Uo,Do,Fo,f.normal),h.face=f,h.barycoord=d}return h}var ar=new ft,ku=new ft,Hu=new ft,Vu=new ft,sr=new ft,Go=new O,mh=new dn,Gu=new tt,gh=new Ua,Mr=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sh,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingBox.expandByPoint(Go)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingSphere.expandByPoint(Go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,a=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mh.copy(this.boundingSphere),mh.applyMatrix4(a),e.ray.intersectsSphere(mh)!==!1&&(Gu.copy(a).invert(),gh.copy(e.ray).applyMatrix4(Gu),!(this.boundingBox!==null&&gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(sr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,sr),n.x=sr.x,n.y=sr.y,n.z=sr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,a=t.count;n<a;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Sh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zf?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,a=this.geometry;ku.fromBufferAttribute(a.attributes.skinIndex,e),Hu.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(ar.copy(t),t.set(0,0,0,0)):(ar.set(t.x,t.y,t.z,1),t.set(0,0,0)),ar.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=Hu.getComponent(s);if(r!==0){let o=ku.getComponent(s);Vu.copy(ar).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Vu,r)}}return t.isVector4&&(t.w=ar.w),t.applyMatrix4(this.bindMatrixInverse)}},Ss=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},aa=class extends qt{constructor(e=null,t=1,n=1,a,s,r,o,c,l=Pt,h=Pt,d,f){super(null,r,o,c,l,h,a,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wu=new tt,ug=new tt,Sr=class i{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,a=this.bones.length;n<a;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,a=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:ug;Wu.multiplyMatrices(o,t[s]),Wu.toArray(n,s*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new aa(t,e,e,Hn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,a=e.bones.length;n<a;n++){let s=e.bones[n],r=t[s];r===void 0&&(et("Skeleton: No bone found with UUID:",s),r=new Ss),this.bones.push(r),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let a=0,s=t.length;a<s;a++){let r=t[a];e.bones.push(r.uuid);let o=n[a];e.boneInverses.push(o.toArray())}return e}},Ni=class extends wt{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ls=new tt,ju=new tt,Wo=[],Xu=new Nn,fg=new tt,rr=new _t,or=new dn,yn=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,fg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),Xu.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(Xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),or.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=a[r+o]}raycast(e,t){let n=this.matrixWorld,a=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),e.ray.intersectsSphere(or)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,ls),ju.multiplyMatrices(n,ls),rr.matrixWorld=ju,rr.raycast(e,Wo);for(let r=0,o=Wo.length;r<o;r++){let c=Wo[r];c.instanceId=s,c.object=this,t.push(c)}Wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(a*this.count),a,this.count,Bs,fn));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,c=a*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ta=new dn,pg=new me(.5,.5),jo=new O,hi=class{constructor(e=new Cn,t=new Cn,n=new Cn,a=new Cn,s=new Cn,r=new Cn){this.planes=[e,t,n,a,s,r]}set(e,t,n,a,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let a=this.planes,s=e.elements,r=s[0],o=s[1],c=s[2],l=s[3],h=s[4],d=s[5],f=s[6],p=s[7],u=s[8],y=s[9],m=s[10],x=s[11],b=s[12],_=s[13],v=s[14],S=s[15];if(a[0].setComponents(l-r,p-h,x-u,S-b).normalize(),a[1].setComponents(l+r,p+h,x+u,S+b).normalize(),a[2].setComponents(l+o,p+d,x+y,S+_).normalize(),a[3].setComponents(l-o,p-d,x-y,S-_).normalize(),n)a[4].setComponents(c,f,m,v).normalize(),a[5].setComponents(l-c,p-f,x-m,S-v).normalize();else if(a[4].setComponents(l-c,p-f,x-m,S-v).normalize(),t===Bn)a[5].setComponents(l+c,p+f,x+m,S+v).normalize();else if(t===gs)a[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ta.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ta.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ta)}intersectsSprite(e){Ta.center.set(0,0,0);let t=pg.distanceTo(e.center);return Ta.radius=.7071067811865476+t,Ta.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ta)}intersectsSphere(e){let t=this.planes,n=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let a=t[n];if(jo.x=a.normal.x>0?e.max.x:e.min.x,jo.y=a.normal.y>0?e.max.y:e.min.y,jo.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qu=new tt,fc=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let a=0;a<t.length;a++){let s=t[a];qu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[a]===void 0&&(n[a]=new hi),n[a].setFromProjectionMatrix(qu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new hi),t[a].copy(n[a]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Es=class extends un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pc=new O,mc=new O,Yu=new tt,cr=new Ua,Xo=new dn,bh=new O,Ku=new O,Da=class extends Ft{constructor(e=new vt,t=new Es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let a=1,s=t.count;a<s;a++)pc.fromBufferAttribute(t,a-1),mc.fromBufferAttribute(t,a),n[a]=n[a-1],n[a]+=pc.distanceTo(mc);e.setAttribute("lineDistance",new it(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(a),Xo.radius+=s,e.ray.intersectsSphere(Xo)===!1)return;Yu.copy(a).invert(),cr.copy(e.ray).applyMatrix4(Yu);let o=s/a.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let y=p,m=u-1;y<m;y+=l){let x=h.getX(y),b=h.getX(y+1),_=qo(this,e,cr,c,x,b,y);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(u-1),m=h.getX(p),x=qo(this,e,cr,c,y,m,u-1);x&&t.push(x)}}else{let p=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let y=p,m=u-1;y<m;y+=l){let x=qo(this,e,cr,c,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=qo(this,e,cr,c,u-1,p,u-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function qo(i,e,t,n,a,s,r){let o=i.geometry.attributes.position;if(pc.fromBufferAttribute(o,a),mc.fromBufferAttribute(o,s),t.distanceSqToSegment(pc,mc,bh,Ku)>n)return;bh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(bh);if(!(l<e.near||l>e.far))return{distance:l,point:Ku.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Ju=new O,Zu=new O,Er=class extends Da{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let a=0,s=t.count;a<s;a+=2)Ju.fromBufferAttribute(t,a),Zu.fromBufferAttribute(t,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+Ju.distanceTo(Zu);e.setAttribute("lineDistance",new it(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ar=class extends Da{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},sa=class extends un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$u=new tt,Ah=new Ua,Yo=new dn,Ko=new O,Zn=class extends Ft{constructor(e=new vt,t=new sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(a),Yo.radius+=s,e.ray.intersectsSphere(Yo)===!1)return;$u.copy(a).invert(),Ah.copy(e.ray).applyMatrix4($u);let o=s/a.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let u=f,y=p;u<y;u++){let m=l.getX(u);Ko.fromBufferAttribute(d,m),Qu(Ko,m,c,a,e,t,this)}}else{let f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let u=f,y=p;u<y;u++)Ko.fromBufferAttribute(d,u),Qu(Ko,u,c,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Qu(i,e,t,n,a,s,r){let o=Ah.distanceSqToPoint(i);if(o<t){let c=new O;Ah.closestPointToPoint(i,c),c.applyMatrix4(n);let l=a.ray.origin.distanceTo(c);if(l<a.near||l>a.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Tr=class extends qt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Pt,this.minFilter=Pt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Pa(Object.assign({},e.image)),this}};var wr=class extends qt{constructor(e=[],t=zi,n,a,s,r,o,c,l,h){super(e,t,n,a,s,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fa=class extends qt{constructor(e,t,n,a,s,r,o,c,l){super(e,t,n,a,s,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends qt{constructor(e,t,n=Qn,a,s,r,o=Pt,c=Pt,l,h=li,d=1){if(h!==li&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,a,s,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rr=class extends Pi{constructor(e,t=Qn,n=zi,a,s,r=Pt,o=Pt,c,l=li){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,a,s,r,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vn=class i extends vt{constructor(e=1,t=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};let o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);let c=[],l=[],h=[],d=[],f=0,p=0;u("z","y","x",-1,-1,n,t,e,r,s,0),u("z","y","x",1,-1,n,t,-e,r,s,1),u("x","z","y",1,1,e,n,t,a,r,2),u("x","z","y",1,-1,e,n,-t,a,r,3),u("x","y","z",1,-1,e,t,n,a,s,4),u("x","y","z",-1,-1,e,t,-n,a,s,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2));function u(y,m,x,b,_,v,S,M,g,E,w){let I=v/g,C=S/E,L=v/2,U=S/2,D=M/2,P=g+1,X=E+1,j=0,W=0,Q=new O;for(let z=0;z<X;z++){let ne=z*C-U;for(let oe=0;oe<P;oe++){let ge=oe*I-L;Q[y]=ge*b,Q[m]=ne*_,Q[x]=D,l.push(Q.x,Q.y,Q.z),Q[y]=0,Q[m]=0,Q[x]=M>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(oe/g),d.push(1-z/E),j+=1}}for(let z=0;z<E;z++)for(let ne=0;ne<g;ne++){let oe=f+ne+P*z,ge=f+ne+P*(z+1),Y=f+(ne+1)+P*(z+1),le=f+(ne+1)+P*z;c.push(oe,ge,le),c.push(ge,Y,le),W+=6}o.addGroup(p,W,w),p+=W,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Cr=class i extends vt{constructor(e=1,t=1,n=4,a=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:a,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),a=Math.max(3,Math.floor(a)),s=Math.max(1,Math.floor(s));let r=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,f=t,p=2*d+f,u=n*2+s,y=a+1,m=new O,x=new O;for(let b=0;b<=u;b++){let _=0,v=0,S=0,M=0;if(b<=n){let w=b/n,I=w*Math.PI/2;v=-h-e*Math.cos(I),S=e*Math.sin(I),M=-e*Math.cos(I),_=w*d}else if(b<=n+s){let w=(b-n)/s;v=-h+w*t,S=e,M=0,_=d+w*f}else{let w=(b-n-s)/n,I=w*Math.PI/2;v=h+e*Math.sin(I),S=e*Math.cos(I),M=e*Math.sin(I),_=d+f+w*d}let g=Math.max(0,Math.min(1,_/p)),E=0;b===0?E=-.5/a:b===u&&(E=.5/a);for(let w=0;w<=a;w++){let I=w/a,C=I*Math.PI*2,L=Math.sin(C),U=Math.cos(C);x.x=-S*U,x.y=v,x.z=S*L,o.push(x.x,x.y,x.z),m.set(-S*U,M,S*L),m.normalize(),c.push(m.x,m.y,m.z),l.push(I+E,g)}if(b>0){let w=(b-1)*y;for(let I=0;I<a;I++){let C=w+I,L=w+I+1,U=b*y+I,D=b*y+I+1;r.push(C,L,U),r.push(L,D,U)}}}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Oa=class i extends vt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);let s=[],r=[],o=[],c=[],l=new O,h=new me;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=n+d/t*a;l.x=e*Math.cos(p),l.y=e*Math.sin(p),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kn=class i extends vt{constructor(e=1,t=1,n=1,a=32,s=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c};let l=this;a=Math.floor(a),s=Math.floor(s);let h=[],d=[],f=[],p=[],u=0,y=[],m=n/2,x=0;b(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(p,2));function b(){let v=new O,S=new O,M=0,g=(t-e)/n;for(let E=0;E<=s;E++){let w=[],I=E/s,C=I*(t-e)+e;for(let L=0;L<=a;L++){let U=L/a,D=U*c+o,P=Math.sin(D),X=Math.cos(D);S.x=C*P,S.y=-I*n+m,S.z=C*X,d.push(S.x,S.y,S.z),v.set(P,g,X).normalize(),f.push(v.x,v.y,v.z),p.push(U,1-I),w.push(u++)}y.push(w)}for(let E=0;E<a;E++)for(let w=0;w<s;w++){let I=y[w][E],C=y[w+1][E],L=y[w+1][E+1],U=y[w][E+1];(e>0||w!==0)&&(h.push(I,C,U),M+=3),(t>0||w!==s-1)&&(h.push(C,L,U),M+=3)}l.addGroup(x,M,0),x+=M}function _(v){let S=u,M=new me,g=new O,E=0,w=v===!0?e:t,I=v===!0?1:-1;for(let L=1;L<=a;L++)d.push(0,m*I,0),f.push(0,I,0),p.push(.5,.5),u++;let C=u;for(let L=0;L<=a;L++){let D=L/a*c+o,P=Math.cos(D),X=Math.sin(D);g.x=w*X,g.y=m*I,g.z=w*P,d.push(g.x,g.y,g.z),f.push(0,I,0),M.x=P*.5+.5,M.y=X*.5*I+.5,p.push(M.x,M.y),u++}for(let L=0;L<a;L++){let U=S+L,D=C+L;v===!0?h.push(D,D+1,U):h.push(D+1,D,U),E+=3}l.addGroup(x,E,v===!0?1:2),x+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class i extends kn{constructor(e=1,t=1,n=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gc=class i extends vt{constructor(e=[],t=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:a};let s=[],r=[];o(a),l(n),h(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new O,v=new O,S=new O;for(let M=0;M<t.length;M+=3)p(t[M+0],_),p(t[M+1],v),p(t[M+2],S),c(_,v,S,b)}function c(b,_,v,S){let M=S+1,g=[];for(let E=0;E<=M;E++){g[E]=[];let w=b.clone().lerp(v,E/M),I=_.clone().lerp(v,E/M),C=M-E;for(let L=0;L<=C;L++)L===0&&E===M?g[E][L]=w:g[E][L]=w.clone().lerp(I,L/C)}for(let E=0;E<M;E++)for(let w=0;w<2*(M-E)-1;w++){let I=Math.floor(w/2);w%2===0?(f(g[E][I+1]),f(g[E+1][I]),f(g[E][I])):(f(g[E][I+1]),f(g[E+1][I+1]),f(g[E+1][I]))}}function l(b){let _=new O;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(b),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function h(){let b=new O;for(let _=0;_<s.length;_+=3){b.x=s[_+0],b.y=s[_+1],b.z=s[_+2];let v=m(b)/2/Math.PI+.5,S=x(b)/Math.PI+.5;r.push(v,1-S)}u(),d()}function d(){for(let b=0;b<r.length;b+=6){let _=r[b+0],v=r[b+2],S=r[b+4],M=Math.max(_,v,S),g=Math.min(_,v,S);M>.9&&g<.1&&(_<.2&&(r[b+0]+=1),v<.2&&(r[b+2]+=1),S<.2&&(r[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function p(b,_){let v=b*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function u(){let b=new O,_=new O,v=new O,S=new O,M=new me,g=new me,E=new me;for(let w=0,I=0;w<s.length;w+=9,I+=6){b.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),M.set(r[I+0],r[I+1]),g.set(r[I+2],r[I+3]),E.set(r[I+4],r[I+5]),S.copy(b).add(_).add(v).divideScalar(3);let C=m(S);y(M,I+0,b,C),y(g,I+2,_,C),y(E,I+4,v,C)}}function y(b,_,v,S){S<0&&b.x===1&&(r[_]=b.x-1),v.x===0&&v.z===0&&(r[_]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function x(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,a=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(a),t.push(s),a=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),a=0,s=n.length,r;t?r=t:r=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(a=Math.floor(o+(c-o)/2),l=n[a]-r,l<0)o=a+1;else if(l>0)c=a-1;else{c=a;break}if(a=c,n[a]===r)return a/(s-1);let h=n[a],f=n[a+1]-h,p=(r-h)/f;return(a+p)/(s-1)}getTangent(e,t){let a=e-1e-4,s=e+1e-4;a<0&&(a=0),s>1&&(s=1);let r=this.getPoint(a),o=this.getPoint(s),c=t||(r.isVector2?new me:new O);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,a=[],s=[],r=[],o=new O,c=new tt;for(let p=0;p<=e;p++){let u=p/e;a[p]=this.getTangentAt(u,new O)}s[0]=new O,r[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(a[0].x),d=Math.abs(a[0].y),f=Math.abs(a[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(a[p-1],a[p]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(ut(a[p-1].dot(a[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,u))}r[p].crossVectors(a[p],s[p])}if(t===!0){let p=Math.acos(ut(s[0].dot(s[e]),-1,1));p/=e,a[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let u=1;u<=e;u++)s[u].applyMatrix4(c.makeRotationAxis(a[u],p*u)),r[u].crossVectors(a[u],s[u])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},As=class extends Pn{constructor(e=0,t=0,n=1,a=1,s=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new me){let n=t,a=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*d+this.aX,l=f*d+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bc=class extends As{constructor(e,t,n,a,s,r){super(e,t,n,n,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function dd(){let i=0,e=0,t=0,n=0;function a(s,r,o,c){i=s,e=o,t=-3*s+3*r-2*o-c,n=2*s-2*r+o+c}return{initCatmullRom:function(s,r,o,c,l){a(r,o,l*(o-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,o,c,l,h,d){let f=(r-s)/l-(o-s)/(l+h)+(o-r)/h,p=(o-r)/h-(c-r)/(h+d)+(c-o)/d;f*=h,p*=h,a(r,o,f,p)},calc:function(s){let r=s*s,o=r*s;return i+e*s+t*r+n*o}}}var ef=new O,tf=new O,xh=new dd,yh=new dd,vh=new dd,xc=class extends Pn{constructor(e=[],t=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=a}getPoint(e,t=new O){let n=t,a=this.points,s=a.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=a[(o-1)%s]:(tf.subVectors(a[0],a[1]).add(a[0]),l=tf);let d=a[o%s],f=a[(o+1)%s];if(this.closed||o+2<s?h=a[(o+2)%s]:(ef.subVectors(a[s-1],a[s-2]).add(a[s-1]),h=ef),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,u=Math.pow(l.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),u<1e-4&&(u=y),m<1e-4&&(m=y),xh.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,u,y,m),yh.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,u,y,m),vh.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,u,y,m)}else this.curveType==="catmullrom"&&(xh.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),yh.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),vh.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(xh.calc(c),yh.calc(c),vh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(new O().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nf(i,e,t,n,a){let s=(n-e)*.5,r=(a-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+r)*c+(-3*t+3*n-2*s-r)*o+s*i+t}function mg(i,e){let t=1-i;return t*t*e}function gg(i,e){return 2*(1-i)*i*e}function bg(i,e){return i*i*e}function fr(i,e,t,n){return mg(i,e)+gg(i,t)+bg(i,n)}function xg(i,e){let t=1-i;return t*t*t*e}function yg(i,e){let t=1-i;return 3*t*t*i*e}function vg(i,e){return 3*(1-i)*i*i*e}function _g(i,e){return i*i*i*e}function pr(i,e,t,n,a){return xg(i,e)+yg(i,t)+vg(i,n)+_g(i,a)}var Nr=class extends Pn{constructor(e=new me,t=new me,n=new me,a=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new me){let n=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(pr(e,a.x,s.x,r.x,o.x),pr(e,a.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yc=class extends Pn{constructor(e=new O,t=new O,n=new O,a=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new O){let n=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(pr(e,a.x,s.x,r.x,o.x),pr(e,a.y,s.y,r.y,o.y),pr(e,a.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pr=class extends Pn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends Pn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends Pn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,a=this.v0,s=this.v1,r=this.v2;return n.set(fr(e,a.x,s.x,r.x),fr(e,a.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends Pn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,a=this.v0,s=this.v1,r=this.v2;return n.set(fr(e,a.x,s.x,r.x),fr(e,a.y,s.y,r.y),fr(e,a.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,a=this.points,s=(a.length-1)*e,r=Math.floor(s),o=s-r,c=a[r===0?r:r-1],l=a[r],h=a[r>a.length-2?a.length-1:r+1],d=a[r>a.length-3?a.length-1:r+2];return n.set(nf(o,c.x,l.x,h.x,d.x),nf(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(new me().fromArray(a))}return this}},Th=Object.freeze({__proto__:null,ArcCurve:bc,CatmullRomCurve3:xc,CubicBezierCurve:Nr,CubicBezierCurve3:yc,EllipseCurve:As,LineCurve:Pr,LineCurve3:vc,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:_c,SplineCurve:Ur}),Mc=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),a=this.getCurveLengths(),s=0;for(;s<a.length;){if(a[s]>=n){let r=a[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,a=this.curves.length;n<a;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let a=0,s=this.curves;a<s.length;a++){let r=s[a],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let a=e.curves[t];this.curves.push(new Th[a.type]().fromJSON(a))}return this.cacheLengths=null,this}},Ba=class extends Mc{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Pr(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,a){let s=new Lr(this.currentPoint.clone(),new me(e,t),new me(n,a));return this.curves.push(s),this.currentPoint.set(n,a),this}bezierCurveTo(e,t,n,a,s,r){let o=new Nr(this.currentPoint.clone(),new me(e,t),new me(n,a),new me(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,a,s,r){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,a,s,r),this}absarc(e,t,n,a,s,r){return this.absellipse(e,t,n,n,a,s,r),this}ellipse(e,t,n,a,s,r,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,a,s,r,o,c),this}absellipse(e,t,n,a,s,r,o,c){let l=new As(e,t,n,a,s,r,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ln=class extends Ba{constructor(e){super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,a=this.holes.length;n<a;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let a=e.holes[t];this.holes.push(new Ba().fromJSON(a))}return this}};function Mg(i,e,t=2){let n=e&&e.length,a=n?e[0]*t:i.length,s=ip(i,0,a,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,c,l;if(n&&(s=wg(i,e,s,t)),i.length>80*t){o=i[0],c=i[1];let h=o,d=c;for(let f=t;f<a;f+=t){let p=i[f],u=i[f+1];p<o&&(o=p),u<c&&(c=u),p>h&&(h=p),u>d&&(d=u)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Dr(s,r,t,o,c,l,0),r}function ip(i,e,t,n,a){let s;if(a===Bg(i,e,t,n)>0)for(let r=e;r<t;r+=n)s=af(r/n|0,i[r],i[r+1],s);else for(let r=t-n;r>=e;r-=n)s=af(r/n|0,i[r],i[r+1],s);return s&&Ts(s,s.next)&&(Or(s),s=s.next),s}function za(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ts(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Or(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Dr(i,e,t,n,a,s,r){if(!i)return;!r&&s&&Pg(i,n,a,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Eg(i,n,a,s):Sg(i)){e.push(c.i,i.i,l.i),Or(i),i=l.next,o=l.next;continue}if(i=l,i===o){r?r===1?(i=Ag(za(i),e),Dr(i,e,t,n,a,s,2)):r===2&&Tg(i,e,t,n,a,s):Dr(za(i),e,t,n,a,s,1);break}}}function Sg(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let a=e.x,s=t.x,r=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(a,s,r),d=Math.min(o,c,l),f=Math.max(a,s,r),p=Math.max(o,c,l),u=n.next;for(;u!==e;){if(u.x>=h&&u.x<=f&&u.y>=d&&u.y<=p&&lr(a,o,s,c,r,l,u.x,u.y)&&Dt(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Eg(i,e,t,n){let a=i.prev,s=i,r=i.next;if(Dt(a,s,r)>=0)return!1;let o=a.x,c=s.x,l=r.x,h=a.y,d=s.y,f=r.y,p=Math.min(o,c,l),u=Math.min(h,d,f),y=Math.max(o,c,l),m=Math.max(h,d,f),x=wh(p,u,e,t,n),b=wh(y,m,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=x&&v&&v.z<=b;){if(_.x>=p&&_.x<=y&&_.y>=u&&_.y<=m&&_!==a&&_!==r&&lr(o,h,c,d,l,f,_.x,_.y)&&Dt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=p&&v.x<=y&&v.y>=u&&v.y<=m&&v!==a&&v!==r&&lr(o,h,c,d,l,f,v.x,v.y)&&Dt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=x;){if(_.x>=p&&_.x<=y&&_.y>=u&&_.y<=m&&_!==a&&_!==r&&lr(o,h,c,d,l,f,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=p&&v.x<=y&&v.y>=u&&v.y<=m&&v!==a&&v!==r&&lr(o,h,c,d,l,f,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ag(i,e){let t=i;do{let n=t.prev,a=t.next.next;!Ts(n,a)&&sp(n,t,t.next,a)&&Fr(n,a)&&Fr(a,n)&&(e.push(n.i,t.i,a.i),Or(t),Or(t.next),t=i=a),t=t.next}while(t!==i);return za(t)}function Tg(i,e,t,n,a,s){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Dg(r,o)){let c=rp(r,o);r=za(r,r.next),c=za(c,c.next),Dr(r,e,t,n,a,s,0),Dr(c,e,t,n,a,s,0);return}o=o.next}r=r.next}while(r!==i)}function wg(i,e,t,n){let a=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*n,c=s<r-1?e[s+1]*n:i.length,l=ip(i,o,c,n,!1);l===l.next&&(l.steiner=!0),a.push(Ug(l))}a.sort(Rg);for(let s=0;s<a.length;s++)t=Ig(a[s],t);return t}function Rg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=n-a}return t}function Ig(i,e){let t=Cg(i,e);if(!t)return e;let n=rp(t,i);return za(n,n.next),za(t,t.next)}function Cg(i,e){let t=e,n=i.x,a=i.y,s=-1/0,r;if(Ts(i,t))return t;do{if(Ts(i,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,r=t.x<t.next.x?t:t.next,d===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,l=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ap(a<l?n:s,a,c,l,a<l?s:n,a,t.x,t.y)){let d=Math.abs(a-t.y)/(n-t.x);Fr(t,i)&&(d<h||d===h&&(t.x>r.x||t.x===r.x&&Ng(r,t)))&&(r=t,h=d)}t=t.next}while(t!==o);return r}function Ng(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function Pg(i,e,t,n){let a=i;do a.z===0&&(a.z=wh(a.x,a.y,e,t,n)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,Lg(a)}function Lg(i){let e,t=1;do{let n=i,a;i=null;let s=null;for(e=0;n;){e++;let r=n,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let c=t;for(;o>0||c>0&&r;)o!==0&&(c===0||!r||n.z<=r.z)?(a=n,n=n.nextZ,o--):(a=r,r=r.nextZ,c--),s?s.nextZ=a:i=a,a.prevZ=s,s=a;n=r}s.nextZ=null,t*=2}while(e>1);return i}function wh(i,e,t,n,a){return i=(i-t)*a|0,e=(e-n)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ug(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ap(i,e,t,n,a,s,r,o){return(a-r)*(e-o)>=(i-r)*(s-o)&&(i-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(a-r)*(n-o)}function lr(i,e,t,n,a,s,r,o){return!(i===r&&e===o)&&ap(i,e,t,n,a,s,r,o)}function Dg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fg(i,e)&&(Fr(i,e)&&Fr(e,i)&&Og(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||Ts(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ts(i,e){return i.x===e.x&&i.y===e.y}function sp(i,e,t,n){let a=Zo(Dt(i,e,t)),s=Zo(Dt(i,e,n)),r=Zo(Dt(t,n,i)),o=Zo(Dt(t,n,e));return!!(a!==s&&r!==o||a===0&&Jo(i,t,e)||s===0&&Jo(i,n,e)||r===0&&Jo(t,i,n)||o===0&&Jo(t,e,n))}function Jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Zo(i){return i>0?1:i<0?-1:0}function Fg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Fr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function Og(i,e){let t=i,n=!1,a=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&a<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function rp(i,e){let t=Rh(i.i,i.x,i.y),n=Rh(e.i,e.x,e.y),a=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=a,a.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function af(i,e,t,n){let a=Rh(i,e,t);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function Or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bg(i,e,t,n){let a=0;for(let s=e,r=t-n;s<t;s+=n)a+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return a}var Ih=class{static triangulate(e,t,n=2){return Mg(e,t,n)}},oi=class i{static area(e){let t=e.length,n=0;for(let a=t-1,s=0;s<t;a=s++)n+=e[a].x*e[s].y-e[s].x*e[a].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],a=[],s=[];sf(e),rf(n,e);let r=e.length;t.forEach(sf);for(let c=0;c<t.length;c++)a.push(r),r+=t[c].length,rf(n,t[c]);let o=Ih.triangulate(n,a);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function sf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ws=class i extends vt{constructor(e=new Ln([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,a=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];r(l)}this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(s,2)),this.computeVertexNormals();function r(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,u=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:zg,_,v=!1,S,M,g,E;if(x){_=x.getSpacedPoints(h),v=!0,f=!1;let se=x.isCatmullRomCurve3?x.closed:!1;S=x.computeFrenetFrames(h,se),M=new O,g=new O,E=new O}f||(m=0,p=0,u=0,y=0);let w=o.extractPoints(l),I=w.shape,C=w.holes;!oi.isClockWise(I)&&(I=I.reverse());for(let se=0,de=C.length;se<de;se++){let he=C[se];oi.isClockWise(he)&&(C[se]=he.reverse())}function U(se){let he=10000000000000001e-36,xe=se[0];for(let _e=1;_e<=se.length;_e++){let Ze=_e%se.length,Pe=se[Ze],Qe=Pe.x-xe.x,te=Pe.y-xe.y,Ye=Qe*Qe+te*te,F=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(xe.x),Math.abs(xe.y)),ie=he*F*F;if(Ye<=ie){se.splice(Ze,1),_e--;continue}xe=Pe}}U(I),C.forEach(U);let D=C.length,P=I;for(let se=0;se<D;se++){let de=C[se];I=I.concat(de)}function X(se,de,he){return de||ot("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(de,he)}let j=I.length;function W(se,de,he){let xe,_e,Ze,Pe=se.x-de.x,Qe=se.y-de.y,te=he.x-se.x,Ye=he.y-se.y,F=Pe*Pe+Qe*Qe,ie=Pe*Ye-Qe*te;if(Math.abs(ie)>Number.EPSILON){let Le=Math.sqrt(F),Ee=Math.sqrt(te*te+Ye*Ye),re=de.x-Qe/Le,$e=de.y+Pe/Le,Ce=he.x-Ye/Ee,Ue=he.y+te/Ee,A=((Ce-re)*Ye-(Ue-$e)*te)/(Pe*Ye-Qe*te);xe=re+Pe*A-se.x,_e=$e+Qe*A-se.y;let T=xe*xe+_e*_e;if(T<=2)return new me(xe,_e);Ze=Math.sqrt(T/2)}else{let Le=!1;Pe>Number.EPSILON?te>Number.EPSILON&&(Le=!0):Pe<-Number.EPSILON?te<-Number.EPSILON&&(Le=!0):Math.sign(Qe)===Math.sign(Ye)&&(Le=!0),Le?(xe=-Qe,_e=Pe,Ze=Math.sqrt(F)):(xe=Pe,_e=Qe,Ze=Math.sqrt(F/2))}return new me(xe/Ze,_e/Ze)}let Q=[];for(let se=0,de=P.length,he=de-1,xe=se+1;se<de;se++,he++,xe++)he===de&&(he=0),xe===de&&(xe=0),Q[se]=W(P[se],P[he],P[xe]);let z=[],ne,oe=Q.concat();for(let se=0,de=D;se<de;se++){let he=C[se];ne=[];for(let xe=0,_e=he.length,Ze=_e-1,Pe=xe+1;xe<_e;xe++,Ze++,Pe++)Ze===_e&&(Ze=0),Pe===_e&&(Pe=0),ne[xe]=W(he[xe],he[Ze],he[Pe]);z.push(ne),oe=oe.concat(ne)}let ge;if(m===0)ge=oi.triangulateShape(P,C);else{let se=[],de=[];for(let he=0;he<m;he++){let xe=he/m,_e=p*Math.cos(xe*Math.PI/2),Ze=u*Math.sin(xe*Math.PI/2)+y;for(let Pe=0,Qe=P.length;Pe<Qe;Pe++){let te=X(P[Pe],Q[Pe],Ze);Fe(te.x,te.y,-_e),xe===0&&se.push(te)}for(let Pe=0,Qe=D;Pe<Qe;Pe++){let te=C[Pe];ne=z[Pe];let Ye=[];for(let F=0,ie=te.length;F<ie;F++){let Le=X(te[F],ne[F],Ze);Fe(Le.x,Le.y,-_e),xe===0&&Ye.push(Le)}xe===0&&de.push(Ye)}}ge=oi.triangulateShape(se,de)}let Y=ge.length,le=u+y;for(let se=0;se<j;se++){let de=f?X(I[se],oe[se],le):I[se];v?(g.copy(S.normals[0]).multiplyScalar(de.x),M.copy(S.binormals[0]).multiplyScalar(de.y),E.copy(_[0]).add(g).add(M),Fe(E.x,E.y,E.z)):Fe(de.x,de.y,0)}for(let se=1;se<=h;se++)for(let de=0;de<j;de++){let he=f?X(I[de],oe[de],le):I[de];v?(g.copy(S.normals[se]).multiplyScalar(he.x),M.copy(S.binormals[se]).multiplyScalar(he.y),E.copy(_[se]).add(g).add(M),Fe(E.x,E.y,E.z)):Fe(he.x,he.y,d/h*se)}for(let se=m-1;se>=0;se--){let de=se/m,he=p*Math.cos(de*Math.PI/2),xe=u*Math.sin(de*Math.PI/2)+y;for(let _e=0,Ze=P.length;_e<Ze;_e++){let Pe=X(P[_e],Q[_e],xe);Fe(Pe.x,Pe.y,d+he)}for(let _e=0,Ze=C.length;_e<Ze;_e++){let Pe=C[_e];ne=z[_e];for(let Qe=0,te=Pe.length;Qe<te;Qe++){let Ye=X(Pe[Qe],ne[Qe],xe);v?Fe(Ye.x,Ye.y+_[h-1].y,_[h-1].x+he):Fe(Ye.x,Ye.y,d+he)}}}be(),Me();function be(){let se=a.length/3;if(f){let de=0,he=j*de;for(let xe=0;xe<Y;xe++){let _e=ge[xe];rt(_e[2]+he,_e[1]+he,_e[0]+he)}de=h+m*2,he=j*de;for(let xe=0;xe<Y;xe++){let _e=ge[xe];rt(_e[0]+he,_e[1]+he,_e[2]+he)}}else{for(let de=0;de<Y;de++){let he=ge[de];rt(he[2],he[1],he[0])}for(let de=0;de<Y;de++){let he=ge[de];rt(he[0]+j*h,he[1]+j*h,he[2]+j*h)}}n.addGroup(se,a.length/3-se,0)}function Me(){let se=a.length/3,de=0;Se(P,de),de+=P.length;for(let he=0,xe=C.length;he<xe;he++){let _e=C[he];Se(_e,de),de+=_e.length}n.addGroup(se,a.length/3-se,1)}function Se(se,de){let he=se.length;for(;--he>=0;){let xe=he,_e=he-1;_e<0&&(_e=se.length-1);for(let Ze=0,Pe=h+m*2;Ze<Pe;Ze++){let Qe=j*Ze,te=j*(Ze+1),Ye=de+xe+Qe,F=de+_e+Qe,ie=de+_e+te,Le=de+xe+te;Oe(Ye,F,ie,Le)}}}function Fe(se,de,he){c.push(se),c.push(de),c.push(he)}function rt(se,de,he){je(se),je(de),je(he);let xe=a.length/3,_e=b.generateTopUV(n,a,xe-3,xe-2,xe-1);qe(_e[0]),qe(_e[1]),qe(_e[2])}function Oe(se,de,he,xe){je(se),je(de),je(xe),je(de),je(he),je(xe);let _e=a.length/3,Ze=b.generateSideWallUV(n,a,_e-6,_e-3,_e-2,_e-1);qe(Ze[0]),qe(Ze[1]),qe(Ze[3]),qe(Ze[1]),qe(Ze[2]),qe(Ze[3])}function je(se){a.push(c[se*3+0]),a.push(c[se*3+1]),a.push(c[se*3+2])}function qe(se){s.push(se.x),s.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return kg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Th[a.type]().fromJSON(a)),new i(n,e.options)}},zg={generateTopUV:function(i,e,t,n,a){let s=e[t*3],r=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[a*3],h=e[a*3+1];return[new me(s,r),new me(o,c),new me(l,h)]},generateSideWallUV:function(i,e,t,n,a,s){let r=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[a*3],p=e[a*3+1],u=e[a*3+2],y=e[s*3],m=e[s*3+1],x=e[s*3+2];return Math.abs(o-h)<Math.abs(r-l)?[new me(r,1-c),new me(l,1-d),new me(f,1-u),new me(y,1-x)]:[new me(o,1-c),new me(h,1-d),new me(p,1-u),new me(m,1-x)]}};function kg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,a=i.length;n<a;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var di=class i extends gc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Br=class i extends vt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:a},t=Math.floor(t),a=ut(a,0,Math.PI*2);let s=[],r=[],o=[],c=[],l=[],h=1/t,d=new O,f=new me,p=new O,u=new O,y=new O,m=0,x=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,x=e[b+1].y-e[b].y,p.x=x*1,p.y=-m,p.z=x*0,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:m=e[b+1].x-e[b].x,x=e[b+1].y-e[b].y,p.x=x*1,p.y=-m,p.z=x*0,u.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(u)}for(let b=0;b<=t;b++){let _=n+b*h*a,v=Math.sin(_),S=Math.cos(_);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*v,d.y=e[M].y,d.z=e[M].x*S,r.push(d.x,d.y,d.z),f.x=b/t,f.y=M/(e.length-1),o.push(f.x,f.y);let g=c[3*M+0]*v,E=c[3*M+1],w=c[3*M+0]*S;l.push(g,E,w)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let v=_+b*e.length,S=v,M=v+e.length,g=v+e.length+1,E=v+1;s.push(S,M,E),s.push(g,E,M)}this.setIndex(s),this.setAttribute("position",new it(r,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ui=class i extends vt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};let s=e/2,r=t/2,o=Math.floor(n),c=Math.floor(a),l=o+1,h=c+1,d=e/o,f=t/c,p=[],u=[],y=[],m=[];for(let x=0;x<h;x++){let b=x*f-r;for(let _=0;_<l;_++){let v=_*d-s;u.push(v,-b,0),y.push(0,0,1),m.push(_/o),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let b=0;b<o;b++){let _=b+l*x,v=b+l*(x+1),S=b+1+l*(x+1),M=b+1+l*x;p.push(_,v,M),p.push(v,S,M)}this.setIndex(p),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Rs=class i extends vt{constructor(e=.5,t=1,n=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:a,thetaStart:s,thetaLength:r},n=Math.max(3,n),a=Math.max(1,a);let o=[],c=[],l=[],h=[],d=e,f=(t-e)/a,p=new O,u=new me;for(let y=0;y<=a;y++){for(let m=0;m<=n;m++){let x=s+m/n*r;p.x=d*Math.cos(x),p.y=d*Math.sin(x),c.push(p.x,p.y,p.z),l.push(0,0,1),u.x=(p.x/t+1)/2,u.y=(p.y/t+1)/2,h.push(u.x,u.y)}d+=f}for(let y=0;y<a;y++){let m=y*(n+1);for(let x=0;x<n;x++){let b=x+m,_=b,v=b+n+1,S=b+n+2,M=b+1;o.push(_,v,M),o.push(v,S,M)}}this.setIndex(o),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},oa=class i extends vt{constructor(e=new Ln([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],a=[],s=[],r=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(s,3)),this.setAttribute("uv",new it(r,2));function l(h){let d=a.length/3,f=h.extractPoints(t),p=f.shape,u=f.holes;oi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,x=u.length;m<x;m++){let b=u[m];oi.isClockWise(b)===!0&&(u[m]=b.reverse())}let y=oi.triangulateShape(p,u);for(let m=0,x=u.length;m<x;m++){let b=u[m];p=p.concat(b)}for(let m=0,x=p.length;m<x;m++){let b=p[m];a.push(b.x,b.y,0),s.push(0,0,1),r.push(b.x,b.y)}for(let m=0,x=y.length;m<x;m++){let b=y[m],_=b[0]+d,v=b[1]+d,S=b[2]+d;n.push(_,v,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Hg(t,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let r=t[e.shapes[a]];n.push(r)}return new i(n,e.curveSegments)}};function Hg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let a=i[t];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e}var ca=class i extends vt{constructor(e=1,t=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+o,Math.PI),l=0,h=[],d=new O,f=new O,p=[],u=[],y=[],m=[];for(let x=0;x<=n;x++){let b=[],_=x/n,v=r+_*o,S=e*Math.cos(v),M=Math.sqrt(e*e-S*S),g=0;x===0&&r===0?g=.5/t:x===n&&c===Math.PI&&(g=-.5/t);for(let E=0;E<=t;E++){let w=E/t,I=a+w*s;d.x=-M*Math.cos(I),d.y=S,d.z=M*Math.sin(I),u.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),m.push(w+g,1-_),b.push(l++)}h.push(b)}for(let x=0;x<n;x++)for(let b=0;b<t;b++){let _=h[x][b+1],v=h[x][b],S=h[x+1][b],M=h[x+1][b+1];(x!==0||r>0)&&p.push(_,v,M),(x!==n-1||c<Math.PI)&&p.push(v,S,M)}this.setIndex(p),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zr=class i extends vt{constructor(e=1,t=.4,n=12,a=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=new O,p=new O,u=new O;for(let y=0;y<=n;y++){let m=r+y/n*o;for(let x=0;x<=a;x++){let b=x/a*s;p.x=(e+t*Math.cos(m))*Math.cos(b),p.y=(e+t*Math.cos(m))*Math.sin(b),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),u.subVectors(p,f).normalize(),h.push(u.x,u.y,u.z),d.push(x/a),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=a;m++){let x=(a+1)*y+m-1,b=(a+1)*(y-1)+m-1,_=(a+1)*(y-1)+m,v=(a+1)*y+m;c.push(x,b,v),c.push(b,_,v)}this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var kr=class extends un{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new He(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function qa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let a=i[t][n];if(of(a))a.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(of(a[0])){let s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][n]=s}else e[t][n]=a.slice();else e[t][n]=a}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=qa(i[t]);for(let a in n)e[a]=n[a]}return e}function of(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ud(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var op={clone:qa,merge:pn},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qa(e.uniforms),this.uniformsGroups=Vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(a.value);break;case"v2":this.uniforms[n].value=new me().fromArray(a.value);break;case"v3":this.uniforms[n].value=new O().fromArray(a.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(a.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(a.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sc=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yt=class extends un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends Yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ka=class extends un{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Is=class extends un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ec=class extends un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ta(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function jg(i){function e(a,s){return i[a]-i[s]}let t=i.length,n=new Array(t);for(let a=0;a!==t;++a)n[a]=a;return n.sort(e),n}function cf(i,e,t){let n=i.length,a=new i.constructor(n);for(let s=0,r=0;r!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)a[r++]=i[o+c]}return a}function Xg(i,e,t,n){let a=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[a++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push(...r)),s=i[a++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=i[a++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=i[a++];while(s!==void 0)}var fi=class{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,a=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<a)){for(let o=n+2;;){if(a===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=a,a=t[++n],e<a)break t}r=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(a=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(a=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,a)}return this.interpolate_(n,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ac=class extends fi{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wa,endingEnd:wa}}intervalChanged_(e,t,n){let a=this.parameterPositions,s=e-2,r=e+1,o=a[s],c=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ra:s=e,o=2*t-n;break;case mr:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ra:r=e,c=2*n-t;break;case mr:r=1,c=n+a[1]-a[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,u=(n-t)/(a-t),y=u*u,m=y*u,x=-f*m+2*f*y-f*u,b=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*u+1,_=(-1-p)*m+(1.5+p)*y+.5*u,v=p*m-p*y;for(let S=0;S!==o;++S)s[S]=x*r[h+S]+b*r[l+S]+_*r[c+S]+v*r[d+S];return s}},Hr=class extends fi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(a-t),d=1-h;for(let f=0;f!==o;++f)s[f]=r[l+f]*d+r[c+f]*h;return s}},Tc=class extends fi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}},wc=class extends fi{interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let u=(n-t)/(a-t),y=1-u;for(let m=0;m!==o;++m)s[m]=r[l+m]*y+r[c+m]*u;return s}let f=o*2,p=e-1;for(let u=0;u!==o;++u){let y=r[l+u],m=r[c+u],x=p*f+u*2,b=d[x],_=d[x+1],v=e*f+u*2,S=h[v],M=h[v+1],g=Yg(n,t,b,S,a);s[u]=cp(g,y,_,M,m)}return s}};function cp(i,e,t,n,a){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*a}function qg(i,e,t,n,a){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(a-n)}function Yg(i,e,t,n,a){let s=(i-e)/(a-e);for(let r=0;r<8;r++){let o=cp(s,e,t,n,a)-i;if(Math.abs(o)<1e-10)break;let c=qg(s,e,t,n,a);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var Mn=class{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ta(t,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ta(e.times,Array),values:ta(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a),hr(e.settings)&&(n.settings={inTangents:ta(e.settings.inTangents,Array),outTangents:ta(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case Ca:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break;case Eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e;hr(this.settings)&&(lf(this.settings.inTangents,e),lf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e;hr(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,a=n.length,s=0,r=a-1;for(;s!==a&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,a=this.values,s=n.length;s===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ot("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){ot("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(a!==void 0&&Pm(a))for(let o=0,c=a.length;o!==c;++o){let l=a[o];if(isNaN(l)){ot("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===tc,s=e.length-1,r=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(a)c=!0;else{let d=o*n,f=d-n,p=d+n;for(let u=0;u!==n;++u){let y=t[d+u];if(y!==t[f+u]||y!==t[p+u]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let d=o*n,f=r*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,hr(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function lf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Ca;var Li=class extends Mn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Ia;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends Mn{constructor(e,t,n,a){super(e,t,n,a)}};Vr.prototype.ValueTypeName="color";var Ui=class extends Mn{constructor(e,t,n,a){super(e,t,n,a)}};Ui.prototype.ValueTypeName="number";var Rc=class extends fi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(a-t),l=e*o;for(let h=l+o;l!==h;l+=4)xt.slerpFlat(s,0,r,l-o,r,l,c);return s}},Di=class extends Mn{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}};Di.prototype.ValueTypeName="quaternion";Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Ia;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends Mn{constructor(e,t,n,a){super(e,t,n,a)}};la.prototype.ValueTypeName="vector";var $n=class{constructor(e="",t=-1,n=[],a=xl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=a,this.uuid=ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,a=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(Jg(n[r]).scale(a));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(Mn.toJSON(n[s]));return a}static CreateFromMorphTargetSequence(e,t,n,a){let s=t.length,r=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=jg(c);c=cf(c,1,h),l=cf(l,1,h),!a&&c[0]===0&&(c.push(s),l.push(l[0])),r.push(new Ui(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let a=e;n=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<n.length;a++)if(n[a].name===t)return n[a];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let a={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let d=h[1],f=a[d];f||(a[d]=f=[]),f.push(l)}}let r=[];for(let o in a)r.push(this.CreateFromMorphTargetSequence(o,a[o],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,a=e.length;n!==a;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Kg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ui;case"vector":case"vector2":case"vector3":case"vector4":return la;case"color":return Vr;case"quaternion":return Di;case"bool":case"boolean":return Li;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Jg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kg(i.type);if(i.times===void 0){let n=[],a=[];Xg(i.keys,n,a,"value"),i.times=n,i.values=a}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),hr(i.settings)&&(t.settings={inTangents:ta(i.settings.inTangents,Float32Array),outTangents:ta(i.settings.outTangents,Float32Array)}),t}var ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(df(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!df(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function df(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ic=class{constructor(e,t,n){let a=this,s=!1,r=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&a.onStart!==void 0&&a.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,a.onProgress!==void 0&&a.onProgress(h,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],u=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lp=new Ic,pi=class{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(a,s){n.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},Ch=class extends Error{constructor(e,t){super(e),this.response=t}},Cs=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ci.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:a});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:a});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&et("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ri[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,u=p!==0,y=0,m=new ReadableStream({start(x){b();function b(){d.read().then(({done:_,value:v})=>{if(_)x.close();else{y+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:u,loaded:y,total:p});for(let M=0,g=h.length;M<g;M++){let E=h[M];E.onProgress&&E.onProgress(S)}x.enqueue(v),b()}},_=>{x.error(_)})}}});return new Response(m)}else throw new Ch(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(u=>p.decode(u))}}}).then(l=>{ci.add(`file:${e}`,l);let h=Ri[e];delete Ri[e];for(let d=0,f=h.length;d<f;d++){let p=h[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Ri[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ri[e];for(let d=0,f=h.length;d<f;d++){let p=h[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hs=new WeakMap,Cc=class extends pi{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=ci.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let d=hs.get(r);d===void 0&&(d=[],hs.set(r,d)),d.push({onLoad:t,onError:a})}return r}let o=bs("img");function c(){h(),t&&t(this);let d=hs.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onLoad&&p.onLoad(this)}hs.delete(this),s.manager.itemEnd(e)}function l(d){h(),a&&a(d),ci.remove(`image:${e}`);let f=hs.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onError&&u.onError(d)}hs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Gr=class extends pi{constructor(e){super(e)}load(e,t,n,a){let s=new qt,r=new Cc(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,a),s}},Ns=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var _h=new tt,uf=new O,ff=new O,Ps=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ff),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){_h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_h,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,c=a?a.x/s.x:0,l=a?a.y/s.y:0;e.coordinateSystem===gs||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(_h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$o=new O,Qo=new xt,ri=new O,Wr=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($o,Qo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Qo,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let a=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($o,Qo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Qo,ri.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},ea=new O,pf=new me,mf=new me,Vt=class extends Wr{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ea.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ea.x,ea.y).multiplyScalar(-e/ea.z),ea.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ea.x,ea.y).multiplyScalar(-e/ea.z)}getViewSize(e,t){return this.getViewBounds(e,pf,mf),t.subVectors(mf,pf)}setViewOffset(e,t,n,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dr*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,s=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*a/c,t-=r.offsetY*n/l,a*=r.width/c,n*=r.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nh=class extends Ps{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Na*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||a!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=a,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},jr=class extends Ns{constructor(e,t,n=0,a=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=a,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ph=class extends Ps{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},Ha=class extends Ns{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new Ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Va=class extends Wr{constructor(e=-1,t=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=n-e,r=n+e,o=a+t,c=a-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lh=class extends Ps{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Oi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Mh=new WeakMap,Xr=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&et("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&et("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=ci.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(l=>{Mh.has(r)===!0?(a&&a(Mh.get(r)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return ci.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){a&&a(l),Mh.set(c,l),ci.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ds=-90,us=1,Ls=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Vt(ds,us,e,t);a.layers=this.layers,this.add(a);let s=new Vt(ds,us,e,t);s.layers=this.layers,this.add(s);let r=new Vt(ds,us,e,t);r.layers=this.layers,this.add(r);let o=new Vt(ds,us,e,t);o.layers=this.layers,this.add(o);let c=new Vt(ds,us,e,t);c.layers=this.layers,this.add(c);let l=new Vt(ds,us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,a,s,r,o,c]=t;for(let l of t)this.remove(l);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Nc=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},qr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Zg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Zg(){this._document.hidden===!1&&this.reset()}var Pc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let a,s,r;switch(t){case"quaternion":a=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":a=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:a=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=a,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,a=this.valueSize,s=e*a+a,r=this.cumulativeWeight;if(r===0){for(let o=0;o!==a;++o)n[s+o]=n[o];r=t}else{r+=t;let o=t/r;this._mixBufferRegion(n,s,0,o,a)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,a=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,a,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,a=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,a,c,1-s,t)}r>0&&this._mixBufferRegionAdditive(n,a,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,a);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,a=n*this._origIndex;e.getValue(t,a);for(let s=n,r=a;s!==r;++s)t[s]=t[a+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,a,s){if(a>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,a){xt.slerpFlat(e,t,e,t,e,n,a)}_slerpAdditive(e,t,n,a,s){let r=this._workIndex*s;xt.multiplyQuaternionsFlat(e,r,e,t,e,n),xt.slerpFlat(e,t,e,t,e,r,a)}_lerp(e,t,n,a,s){let r=1-a;for(let o=0;o!==s;++o){let c=t+o;e[c]=e[c]*r+e[n+o]*a}}_lerpAdditive(e,t,n,a,s){for(let r=0;r!==s;++r){let o=t+r;e[o]=e[o]+e[n+r]*a}}},fd="\\[\\]\\.:\\/",$g=new RegExp("["+fd+"]","g"),pd="[^"+fd+"]",Qg="[^"+fd.replace("\\.","")+"]",e0=/((?:WC+[\/:])*)/.source.replace("WC",pd),t0=/(WCOD+)?/.source.replace("WCOD",Qg),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),a0=new RegExp("^"+e0+t0+n0+i0+"$"),s0=["material","materials","bones","map"],ec=["__proto__","constructor","prototype"],Uh=class{constructor(e,t,n){let a=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=n.length;a!==s;++a)n[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){let t=a0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=n.nodeName.substring(a+1);s0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,a=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(ec.includes(n)||ec.includes(t.objectIndex)||ec.includes(a)||ec.includes(s)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[a];if(r===void 0){let l=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+l+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Uh;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lc=class{constructor(e,t,n=null,a=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=a;let s=t.tracks,r=s.length,o=new Array(r),c={endingStart:wa,endingEnd:wa};for(let l=0;l!==r;++l){let h=s[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Hf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let a=this._clip.duration,s=e._clip.duration,r=s/a,o=a/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let a=this._mixer,s=a.time,r=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=a._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/r,l[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,a){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let r=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Gf:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(r),l[h].accumulateAdditive(o);break;case xl:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(r),l[h].accumulate(a,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let a=n.evaluate(e)[0];t*=a,e>n.parameterPositions[1]&&(this.stopFading(),a===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let a=n.evaluate(e)[0];t*=a,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,a=this.time+e,s=this._loopCount,r=n===Vf;if(e===0)return s===-1?a:r&&(s&1)===1?t-a:a;if(n===kf){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(a>=t)a=t;else if(a<0)a=0;else{this.time=a;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),a>=t||a<0){let o=Math.floor(a/t);a-=t*o,s+=Math.abs(o);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,a=e>0?t:0,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=a,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=a;if(r&&(s&1)===1)return t-a}return a}_setEndings(e,t,n){let a=this._interpolantSettings,s=a.endingStart,r=a.endingEnd;if(n?(a.endingStart=Ra,a.endingEnd=Ra):(e?a.endingStart=this.zeroSlopeAtStart?Ra:wa:a.endingStart=mr,t?a.endingEnd=this.zeroSlopeAtEnd?Ra:wa:a.endingEnd=mr),a.endingStart!==s||a.endingEnd!==r){let o=this._interpolants;for(let c=0,l=o.length;c!==l;++c)o[c]._cachedIndex=0}}_scheduleFading(e,t,n){let a=this._mixer,s=a.time,r=this._weightInterpolant;r===null&&(r=a._lendControlInterpolant(),this._weightInterpolant=r);let o=r.parameterPositions,c=r.sampleValues;return o[0]=s,c[0]=t,o[1]=s+e,c[1]=n,this}},r0=new Float32Array(1),Ga=class extends Jn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,a=e._clip.tracks,s=a.length,r=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l.get(c);h===void 0&&(h=new Map,l.set(c,h));for(let d=0;d!==s;++d){let f=a[d],p=f.name,u=h.get(p);if(u!==void 0)++u.referenceCount,r[d]=u;else{if(u=r[d],u!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,c,p));continue}let y=t&&t._propertyBindings[d].binding.parsedPath;u=new Pc(Nt.create(n,p,y),f.ValueTypeName,f.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,c,p),r[d]=u}o[d].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,a=e._clip.uuid,s=this._actionsByClip.get(a);this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,a,n)}let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let a=this._actions,s=this._actionsByClip,r=s.get(t);if(r===void 0)r={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,s.set(t,r);else{let o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=a.length,a.push(e),r.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],a=e._cacheIndex;n._cacheIndex=a,t[a]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,r=this._actionsByClip,o=r.get(s),c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,f=(e._localRoot||this._root).uuid;d.delete(f),c.length===0&&r.delete(s),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,a=this._nActiveActions++,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,a=--this._nActiveActions,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let a=this._bindingsByRootAndName,s=this._bindings,r=a.get(t);r===void 0&&(r=new Map,a.set(t,r)),r.set(n,e),e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,a=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,o=r.get(a),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),o.delete(s),o.size===0&&r.delete(a)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,a=this._nActiveBindings++,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,a=--this._nActiveBindings,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Hr(new Float32Array(2),new Float32Array(2),1,r0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,a=--this._nActiveControlInterpolants,s=t[a];e.__cacheIndex=a,t[a]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let a=t||this._root,s=a.uuid,r=typeof e=="string"?$n.findByName(a,e):e,o=r!==null?r.uuid:e,c=this._actionsByClip.get(o),l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=xl),c!==void 0){let d=c.actionByRoot.get(s);if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;let h=new Lc(this,r,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,a=n.uuid,s=typeof e=="string"?$n.findByName(n,e):e,r=s?s.uuid:e,o=this._actionsByClip.get(r);return o!==void 0&&o.actionByRoot.get(a)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,a=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(a,e,s,r);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,a=this._actionsByClip,s=a.get(n);if(s!==void 0){let r=s.knownActions;for(let o=0,c=r.length;o!==c;++o){let l=r[o];this._deactivateAction(l);let h=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(l)}a.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let r of n.values()){let o=r.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let a=this._bindingsByRootAndName,s=a.get(t);if(s!==void 0)for(let r of s.values())r.restoreOriginalState(),this._removeInactiveBinding(r)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Dh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,a){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=a,this}};var Ii=o0();function o0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),a=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,a[c]=24,a[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,a[c]=-l-1,a[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,a[c]=13,a[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,a[c]=24,a[c|256]=24):(n[c]=31744,n[c|256]=64512,a[c]=13,a[c|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:a,mantissaTable:s,exponentTable:r,offsetTable:o}}function c0(i){Math.abs(i)>65504&&et("DataUtils.toHalfFloat(): Value out of range."),i=ut(i,-65504,65504),Ii.floatView[0]=i;let e=Ii.uint32View[0],t=e>>23&511;return Ii.baseTable[t]+((e&8388607)>>Ii.shiftTable[t])}function l0(i){let e=i>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[e]+(i&1023)]+Ii.exponentTable[e],Ii.floatView[0]}var Yr=class{static toHalfFloat(e){return c0(e)}static fromHalfFloat(e){return l0(e)}};function md(i,e,t,n){let a=h0(n);switch(t){case Qh:return i*e;case Bs:return i*e/a.components*a.byteLength;case zc:return i*e/a.components*a.byteLength;case ua:return i*e*2/a.components*a.byteLength;case kc:return i*e*2/a.components*a.byteLength;case ed:return i*e*3/a.components*a.byteLength;case Hn:return i*e*4/a.components*a.byteLength;case Hc:return i*e*4/a.components*a.byteLength;case Qr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:case jc:return Math.max(i,16)*Math.max(e,8)/4;case Vc:case Wc:return Math.max(i,8)*Math.max(e,8)/2;case Xc:case qc:case Kc:case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yc:case io:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ul:case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h0(i){switch(i){case Sn:case Kh:return{byteLength:1,components:1};case Os:case Jh:case En:return{byteLength:2,components:1};case Oc:case Bc:return{byteLength:2,components:4};case Qn:case Fc:case fn:return{byteLength:4,components:1};case Zh:case $h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Np(){let i=null,e=!1,t=null,n=null;function a(s,r){n=i.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function u0(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,d),c.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=i.HALF_FLOAT;else if(h instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let d=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,d);else{f.sort(a);let p=0;for(let u=1;u<f.length;u++){let y=f[p],m=f[u];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,f[p]=m)}f.length=p+1;for(let u=0,y=f.length;u<y;u++){let m=f[u];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:s,remove:r,update:o}}var f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,T0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,w0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,O0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",G0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,eb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ib=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ab=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,sb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ob=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,db=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ub=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_b=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ab=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ib=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ub=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Db=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ob=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Vb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Kb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$b=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ox=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,yx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_x=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ax=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ix=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Nx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Px=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Lx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ux=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ox=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:f0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:b0,alphatest_pars_fragment:x0,aomap_fragment:y0,aomap_pars_fragment:v0,batching_pars_vertex:_0,batching_vertex:M0,begin_vertex:S0,beginnormal_vertex:E0,bsdfs:A0,iridescence_fragment:T0,bumpmap_pars_fragment:w0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:N0,color_fragment:P0,color_pars_fragment:L0,color_pars_vertex:U0,color_vertex:D0,common:F0,defaultnormal_vertex:O0,displacementmap_pars_vertex:B0,displacementmap_vertex:z0,emissivemap_fragment:k0,emissivemap_pars_fragment:H0,colorspace_fragment:V0,colorspace_pars_fragment:G0,envmap_fragment:W0,envmap_common_pars_fragment:j0,envmap_pars_fragment:X0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:ab,envmap_vertex:Y0,fog_vertex:K0,fog_pars_vertex:J0,fog_fragment:Z0,fog_pars_fragment:$0,gradientmap_pars_fragment:Q0,lightmap_pars_fragment:eb,lights_lambert_fragment:tb,lights_lambert_pars_fragment:nb,lights_pars_begin:ib,lights_toon_fragment:sb,lights_toon_pars_fragment:rb,lights_phong_fragment:ob,lights_phong_pars_fragment:cb,lights_physical_fragment:lb,lights_physical_pars_fragment:hb,lights_fragment_begin:db,lights_fragment_maps:ub,lights_fragment_end:fb,lightprobes_pars_fragment:pb,logdepthbuf_fragment:mb,logdepthbuf_pars_fragment:gb,logdepthbuf_pars_vertex:bb,logdepthbuf_vertex:xb,map_fragment:yb,map_pars_fragment:vb,map_particle_fragment:_b,map_particle_pars_fragment:Mb,metalnessmap_fragment:Sb,metalnessmap_pars_fragment:Eb,morphinstance_vertex:Ab,morphcolor_vertex:Tb,morphnormal_vertex:wb,morphtarget_pars_vertex:Rb,morphtarget_vertex:Ib,normal_fragment_begin:Cb,normal_fragment_maps:Nb,normal_pars_fragment:Pb,normal_pars_vertex:Lb,normal_vertex:Ub,normalmap_pars_fragment:Db,clearcoat_normal_fragment_begin:Fb,clearcoat_normal_fragment_maps:Ob,clearcoat_pars_fragment:Bb,iridescence_pars_fragment:zb,opaque_fragment:kb,packing:Hb,premultiplied_alpha_fragment:Vb,project_vertex:Gb,dithering_fragment:Wb,dithering_pars_fragment:jb,roughnessmap_fragment:Xb,roughnessmap_pars_fragment:qb,shadowmap_pars_fragment:Yb,shadowmap_pars_vertex:Kb,shadowmap_vertex:Jb,shadowmask_pars_fragment:Zb,skinbase_vertex:$b,skinning_pars_vertex:Qb,skinning_vertex:ex,skinnormal_vertex:tx,specularmap_fragment:nx,specularmap_pars_fragment:ix,tonemapping_fragment:ax,tonemapping_pars_fragment:sx,transmission_fragment:rx,transmission_pars_fragment:ox,uv_pars_fragment:cx,uv_pars_vertex:lx,uv_vertex:hx,worldpos_vertex:dx,background_vert:ux,background_frag:fx,backgroundCube_vert:px,backgroundCube_frag:mx,cube_vert:gx,cube_frag:bx,depth_vert:xx,depth_frag:yx,distance_vert:vx,distance_frag:_x,equirect_vert:Mx,equirect_frag:Sx,linedashed_vert:Ex,linedashed_frag:Ax,meshbasic_vert:Tx,meshbasic_frag:wx,meshlambert_vert:Rx,meshlambert_frag:Ix,meshmatcap_vert:Cx,meshmatcap_frag:Nx,meshnormal_vert:Px,meshnormal_frag:Lx,meshphong_vert:Ux,meshphong_frag:Dx,meshphysical_vert:Fx,meshphysical_frag:Ox,meshtoon_vert:Bx,meshtoon_frag:zx,points_vert:kx,points_frag:Hx,shadow_vert:Vx,shadow_frag:Gx,sprite_vert:Wx,sprite_frag:jx},ho=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new wr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new vn(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:qa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Bi});s.uniforms.tEquirect.value=t;let r=new _t(a,s),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=zt),new Ls(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,a);e.setRenderTarget(s)}},Ml=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new _t(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===zi||e.mapping===da?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let a=this._boxMesh,s=this._cubeCamera;a.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sl(i,e,t){return new ho(i,{minFilter:bi,generateMipmaps:e,type:En,colorSpace:bn,depthBuffer:t})}function Vs(i,e,t){return new rn({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:on,blending:Bi,depthTest:!1,depthWrite:!1})}function hp(i){return Vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dp(i){return Vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xx=256,up=256,qx=512,xd=class{constructor(e){this._cubeMapGenerator=new Ml(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let a=t*9-1,s=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,r=Math.min(Math.max(oo(6/s),16),Xx),o=Math.min(2*r,up),c=2/o,l=2/r,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Sl(r,!1,!1),n.texture.minFilter=zt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Yx());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=r>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,a=e.mapping===zi||e.mapping===da?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(oo(a),up),qx);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sl(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Yx(){return Vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ke={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},vi={basic:{uniforms:pn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:pn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:pn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:pn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:pn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new He(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:pn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:pn([ke.points,ke.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:pn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:pn([ke.common,ke.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:pn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:pn([ke.sprite,ke.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:pn([ke.common,ke.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:pn([ke.lights,ke.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};vi.physical={uniforms:pn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var vl={r:0,b:0,g:0},Kx=new tt,Pp=new ht;Pp.set(-1,0,0,0,1,0,0,0,1);function Jx(i,e,t,n,a,s){let r=new He(0),o=a===!0?0:1,c,l,h=null,d=0,f=null,p=new WeakMap,u=null;function y(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let g=M.mapping;(g===zi||g===da||g===Jr||g===Zr)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(S):M=e.get(M)}return M}function m(S){let M=S.background,g=p.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(S,g));let E=S.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==E){let w=M.image;if(!(w&&(M.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;u===null&&(u=new xd(i)),g.renderTarget=u.fromTexture(M,E,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function x(S){let M=!1,g=y(S);g===null?_(r,o):g&&g.isColor&&(_(g,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(S,M){let g=y(M);g&&g.isCubeTexture?(l===void 0&&(l=new _t(new vn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:qa(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pp),l.material.toneMapped=gt.getTransfer(g.colorSpace)!==Tt,(h!==g||d!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new _t(new ui(2,2),new rn({name:"BackgroundMaterial",uniforms:qa(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=gt.getTransfer(g.colorSpace)!==Tt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function _(S,M){S.getRGB(vl,ud(i)),t.buffers.color.setClear(vl.r,vl.g,vl.b,M,s)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return r},setClearColor:function(S,M=1){r.set(S),o=M,_(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(r,o)},render:x,addToRenderList:b,dispose:v}}function Zx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=f(null),s=a,r=!1;function o(C,L,U,D,P){let X=!1,j=d(C,D,U,L);s!==j&&(s=j,l(s.object)),X=p(C,D,U,P),X&&u(C,D,U,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,v(C,L,U,D),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,L,U,D){let P=D.wireframe===!0,X=n[L.id];X===void 0&&(X={},n[L.id]=X);let j=C.isInstancedMesh===!0?C.id:0,W=X[j];W===void 0&&(W={},X[j]=W);let Q=W[U.id];Q===void 0&&(Q={},W[U.id]=Q);let z=Q[P];return z===void 0&&(z=f(c()),Q[P]=z),z}function f(C){let L=[],U=[],D=[];for(let P=0;P<t;P++)L[P]=0,U[P]=0,D[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:D,object:C,attributes:{},index:null}}function p(C,L,U,D){let P=s.attributes,X=L.attributes,j=0,W=U.getAttributes();for(let Q in W)if(W[Q].location>=0){let ne=P[Q],oe=X[Q];if(oe===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(oe=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(oe=C.instanceColor)),ne===void 0||ne.attribute!==oe||oe&&ne.data!==oe.data)return!0;j++}return s.attributesNum!==j||s.index!==D}function u(C,L,U,D){let P={},X=L.attributes,j=0,W=U.getAttributes();for(let Q in W)if(W[Q].location>=0){let ne=X[Q];ne===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor));let oe={};oe.attribute=ne,ne&&ne.data&&(oe.data=ne.data),P[Q]=oe,j++}s.attributes=P,s.attributesNum=j,s.index=D}function y(){let C=s.newAttributes;for(let L=0,U=C.length;L<U;L++)C[L]=0}function m(C){x(C,0)}function x(C,L){let U=s.newAttributes,D=s.enabledAttributes,P=s.attributeDivisors;U[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),P[C]!==L&&(i.vertexAttribDivisor(C,L),P[C]=L)}function b(){let C=s.newAttributes,L=s.enabledAttributes;for(let U=0,D=L.length;U<D;U++)L[U]!==C[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function _(C,L,U,D,P,X,j){j===!0?i.vertexAttribIPointer(C,L,U,P,X):i.vertexAttribPointer(C,L,U,D,P,X)}function v(C,L,U,D){y();let P=D.attributes,X=U.getAttributes(),j=L.defaultAttributeValues;for(let W in X){let Q=X[W];if(Q.location>=0){let z=P[W];if(z===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){let ne=z.normalized,oe=z.itemSize,ge=e.get(z);if(ge===void 0)continue;let Y=ge.buffer,le=ge.type,be=ge.bytesPerElement,Me=le===i.INT||le===i.UNSIGNED_INT||z.gpuType===Fc;if(z.isInterleavedBufferAttribute){let Se=z.data,Fe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,rt=z.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Oe=0;Oe<Q.locationSize;Oe++)x(Q.location+Oe,Se.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Oe=0;Oe<Q.locationSize;Oe++)m(Q.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Oe=0;Oe<Q.locationSize;Oe++)_(Q.location+Oe,oe/Q.locationSize,le,ne,Fe*be,(rt+oe/Q.locationSize*Oe)*be,Me)}else{if(z.isInstancedBufferAttribute){for(let Se=0;Se<Q.locationSize;Se++)x(Q.location+Se,z.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Se=0;Se<Q.locationSize;Se++)m(Q.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Se=0;Se<Q.locationSize;Se++)_(Q.location+Se,oe/Q.locationSize,le,ne,oe*be,oe/Q.locationSize*Se*be,Me)}}else if(j!==void 0){let ne=j[W];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(Q.location,ne);break;case 3:i.vertexAttrib3fv(Q.location,ne);break;case 4:i.vertexAttrib4fv(Q.location,ne);break;default:i.vertexAttrib1fv(Q.location,ne)}}}}b()}function S(){w();for(let C in n){let L=n[C];for(let U in L){let D=L[U];for(let P in D){let X=D[P];for(let j in X)h(X[j].object),delete X[j];delete D[P]}}delete n[C]}}function M(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let U in L){let D=L[U];for(let P in D){let X=D[P];for(let j in X)h(X[j].object),delete X[j];delete D[P]}}delete n[C.id]}function g(C){for(let L in n){let U=n[L];for(let D in U){let P=U[D];if(P[C.id]===void 0)continue;let X=P[C.id];for(let j in X)h(X[j].object),delete X[j];delete P[C.id]}}}function E(C){for(let L in n){let U=n[L],D=C.isInstancedMesh===!0?C.id:0,P=U[D];if(P!==void 0){for(let X in P){let j=P[X];for(let W in j)h(j[W].object),delete j[W];delete P[X]}delete U[D],Object.keys(U).length===0&&delete n[L]}}}function w(){I(),r=!0,s!==a&&(s=a,l(s.object))}function I(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:w,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function $x(i,e,t){let n;function a(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function r(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];t.update(f,n,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Qx(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(g){return!(g!==Hn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let E=g===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Sn&&g!==fn&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(et("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:u,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,maxSamples:S,samples:M}}function ey(i){let e=this,t=null,n=0,a=!1,s=!1,r=new Cn,o=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||a;return a=f,n=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let u=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!a||u===null||u.length===0||s&&!m)s?h(null):l();else{let b=s?0:n,_=b*4,v=x.clippingState||null;c.value=v,v=h(u,f,_,p);for(let S=0;S!==_;++S)v[S]=t[S];x.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,u){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,u!==!0||m===null){let x=p+y*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<x)&&(m=new Float32Array(x));for(let _=0,v=p;_!==y;++_,v+=4)r.copy(d[_]).applyMatrix4(b,o),r.normal.toArray(m,v),m[v+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var fp=256,ty=3,ny=20,Lp=256,Up=16,iy=3,ay=new O,sy=new He,Hs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ml(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,a=100,s={}){let{size:r=256,position:o=ay}=s,c=this._renderer;this._setSize(r);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,u=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(sy));let m=new Ls(n,a,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=u,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fp,oo(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===da?this._setSize(e.image.length===0?fp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sl(e,!1,!1),n=Math.log2(e)-ty;for(let a=0;a<=n;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ry(),this._integrationMaterial=oy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Up);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-iy)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Lp*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=c,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cy());let n=this._blurMaterial,a=n.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),a.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function ry(){return Vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function oy(){return Vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Up}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cy(){return Vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ny}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ly(i){let e=new WeakMap,t=new WeakMap,n=null;function a(f,p=!1){return f==null?null:p?r(f):s(f)}function s(f){if(f&&f.isTexture){let p=f.mapping;if(p===Jr||p===Zr)if(e.has(f)){let u=e.get(f).texture;return o(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let y=new ho(u.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,u=p===Jr||p===Zr,y=p===zi||p===da;if(u||y){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Hs(i)),m=u?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return u&&b&&b.height>0||y&&b&&c(b)?(n===null&&(n=new Hs(i)),m=u?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===Jr?f.mapping=zi:p===Zr&&(f.mapping=da),f}function c(f){let p=0,u=6;for(let y=0;y<u;y++)f[y]!==void 0&&p++;return p===u}function l(f){let p=f.target;p.removeEventListener("dispose",l);let u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:d}}function hy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let a=t(n);return a===null&&zn("WebGLRenderer: "+n+" extension not supported."),a}}}function dy(i,e,t,n){let a={},s=new WeakMap,r=new FinalizationRegistry(u=>delete a[u]);function o(u){c(u.target)}function c(u){u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete a[u.id],r.unregister(u);let y=s.get(u);y&&(e.remove(y),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function l(u,y){return a[y.id]!==void 0||(y.addEventListener("dispose",o),a[y.id]=new WeakRef(y),r.register(y,y.id,y),t.memory.geometries++),y}function h(u){let y=u.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(u){let y=u.index,m=u.attributes.position,x=0;if(m===void 0)return;let b=y!==null?y.count:m.count-1,_=m.count>=65535?ia:vs,v=new _(Math.ceil(b/3)*6,1),S=v.array;if(y!==null){let g=y.array;x=y.version;for(let E=0,w=0;E<b;E+=3){let I=g[E+0],C=g[E+1],L=g[E+2];S[w++]=I,S[w++]=C,S[w++]=C,S[w++]=L,S[w++]=L,S[w++]=I}}else{x=m.version;for(let g=0,E=0;g<b;g+=3){let w=g+0,I=g+1,C=g+2;S[E++]=w,S[E++]=I,S[E++]=I,S[E++]=C,S[E++]=C,S[E++]=w}}v.version=x;let M=s.get(u);M&&e.remove(M),s.set(u,v)}function f(u){let y=s.get(u);if(y){let m=u.index;m!==null&&y.version<m.version&&d(u)}else d(u);return s.get(u)}function p(){for(let u in a){let y=a[u].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:p}}function uy(i,e,t){let n;function a(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*r),t.update(f,n,1)}function l(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,s,d*r,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let y=0;for(let m=0;m<p;m++)y+=f[m];t.update(y,n,1)}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function fy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ot("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function py(i,e,t){let n=new WeakMap,a=new ft;function s(r,o,c){let l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let w=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;p===!0&&(_=1),u===!0&&(_=2),y===!0&&(_=3);let v=o.attributes.position.count*_,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*S*4*d),g=new xr(M,v,S,d);g.type=fn,g.needsUpdate=!0;let E=_*4;for(let I=0;I<d;I++){let C=m[I],L=x[I],U=b[I],D=v*S*4*I;for(let P=0;P<C.count;P++){let X=P*E;p===!0&&(a.fromBufferAttribute(C,P),M[D+X+0]=a.x,M[D+X+1]=a.y,M[D+X+2]=a.z,M[D+X+3]=0),u===!0&&(a.fromBufferAttribute(L,P),M[D+X+4]=a.x,M[D+X+5]=a.y,M[D+X+6]=a.z,M[D+X+7]=0),y===!0&&(a.fromBufferAttribute(U,P),M[D+X+8]=a.x,M[D+X+9]=a.y,M[D+X+10]=a.z,M[D+X+11]=U.itemSize===4?a.w:1)}}f={count:d,texture:g,size:new me(v,S)},n.set(o,f),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let u=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",u),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function my(i,e,t,n,a){let s=new WeakMap;function r(l){let h=a.render.frame,d=l.geometry,f=e.get(l,d);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return f}function o(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var gy={[Vh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Wh]:"CINEON_TONE_MAPPING",[jh]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[Kr]:"NEUTRAL_TONE_MAPPING",[Xh]:"CUSTOM_TONE_MAPPING"};function by(i,e,t,n,a,s){let r=new xn(e,t,{type:i,depthBuffer:a,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new vt;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let d=new Sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new _t(h,d),p=new Va(-1,1,1,-1,0,1),u=null,y=null,m=!1,x,b=null,_=[],v=!1,S=performance.now();this.setSize=function(M,g){r.setSize(M,g),o!==null&&o.setSize(M,g),c!==null&&c.setSize(M,g);for(let E=0;E<_.length;E++){let w=_[E];w.setSize&&w.setSize(M,g)}},this.setEffects=function(M){_=M,v=_.length>0&&_[0].isRenderPass===!0;let g=r.width,E=r.height;_.length>0&&o===null&&(o=new xn(g,E,{type:En,depthBuffer:!1,stencilBuffer:!1}),c=new xn(g,E,{type:En,depthBuffer:!1,stencilBuffer:!1}));let w=a===!0&&_.some(I=>I.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&l===null&&(l=new Pi(g,E),s===!0&&(l.format=xi,l.type=Xa)),r.dispose(),r.depthTexture=w?l:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let I=0;I<_.length;I++){let C=_[I];C.setSize&&C.setSize(g,E),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(M,g){if(m||M.toneMapping===gi&&_.length===0)return!1;if(b=g,g!==null){let E=g.width,w=g.height;(r.width!==E||r.height!==w)&&this.setSize(E,w)}return v===!1&&M.setRenderTarget(r),x=M.toneMapping,M.toneMapping=gi,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,m=!0;let g=performance.now(),E=(g-S)/1e3;S=g;let w=r,I=o;for(let C=0;C<_.length;C++){let L=_[C];L.enabled!==!1&&(L.render(M,I,w,E),L.needsSwap!==!1&&(w=I,I=I===o?c:o))}if(u!==M.outputColorSpace||y!==M.toneMapping){u=M.outputColorSpace,y=M.toneMapping,d.defines={},gt.getTransfer(u)===Tt&&(d.defines.SRGB_TRANSFER="");let C=gy[y];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(b),M.render(f,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Dp=new qt,Fp=new Pi(1,1),Op=new Rr(1),Bp=new xr,zp=new uc,kp=new wr,pp=[],mp=[],gp=new Float32Array(16),bp=new Float32Array(9),xp=new Float32Array(4);function Gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let a=e*t,s=pp[a];if(s===void 0&&(s=new Float32Array(a),pp[a]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(s,o)}return s}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Al(i,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function My(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;xp.set(n),i.uniformMatrix2fv(this.addr,!1,xp),Qt(t,n)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;bp.set(n),i.uniformMatrix3fv(this.addr,!1,bp),Qt(t,n)}}function Ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;gp.set(n),i.uniformMatrix4fv(this.addr,!1,gp),Qt(t,n)}}function Ay(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function Iy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function Tl(i){return i.version===0&&(i.compareFunction=ad,i.needsUpdate=!0),i}function Ly(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?s=Tl(Fp):s=Dp,t.setTexture2D(e||s,a)}function Uy(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||zp,a)}function Dy(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Tl(Op):s=kp,t.setTextureCube(e||s,a)}function Fy(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Bp,a)}function Oy(i){switch(i){case 5126:return xy;case 35664:return yy;case 35665:return vy;case 35666:return _y;case 35674:return My;case 35675:return Sy;case 35676:return Ey;case 5124:case 35670:return Ay;case 35667:case 35671:return Ty;case 35668:case 35672:return wy;case 35669:case 35673:return Ry;case 5125:return Iy;case 36294:return Cy;case 36295:return Ny;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Fy}}function By(i,e){i.uniform1fv(this.addr,e)}function zy(i,e){let t=Gs(e,this.size,2);i.uniform2fv(this.addr,t)}function ky(i,e){let t=Gs(e,this.size,3);i.uniform3fv(this.addr,t)}function Hy(i,e){let t=Gs(e,this.size,4);i.uniform4fv(this.addr,t)}function Vy(i,e){let t=Gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gy(i,e){let t=Gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wy(i,e){let t=Gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jy(i,e){i.uniform1iv(this.addr,e)}function Xy(i,e){i.uniform2iv(this.addr,e)}function qy(i,e){i.uniform3iv(this.addr,e)}function Yy(i,e){i.uniform4iv(this.addr,e)}function Ky(i,e){i.uniform1uiv(this.addr,e)}function Jy(i,e){i.uniform2uiv(this.addr,e)}function Zy(i,e){i.uniform3uiv(this.addr,e)}function $y(i,e){i.uniform4uiv(this.addr,e)}function Qy(i,e,t){let n=this.cache,a=e.length,s=Al(t,a);$t(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=Tl(Fp):r=Dp;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function ev(i,e,t){let n=this.cache,a=e.length,s=Al(t,a);$t(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||zp,s[r])}function tv(i,e,t){let n=this.cache,a=e.length,s=Al(t,a);$t(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tl(Op):r=kp;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function nv(i,e,t){let n=this.cache,a=e.length,s=Al(t,a);$t(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Bp,s[r])}function iv(i){switch(i){case 5126:return By;case 35664:return zy;case 35665:return ky;case 35666:return Hy;case 35674:return Vy;case 35675:return Gy;case 35676:return Wy;case 5124:case 35670:return jy;case 35667:case 35671:return Xy;case 35668:case 35672:return qy;case 35669:case 35673:return Yy;case 5125:return Ky;case 36294:return Jy;case 36295:return Zy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}var yd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Oy(t.type)}},vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iv(t.type)}},_d=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let a=this.seq;for(let s=0,r=a.length;s!==r;++s){let o=a[s];o.setValue(e,t[o.id],n)}}},gd=/(\w+)(\])?(\[|\.)?/g;function yp(i,e){i.seq.push(e),i.map[e.id]=e}function av(i,e,t){let n=i.name,a=n.length;for(gd.lastIndex=0;;){let s=gd.exec(n),r=gd.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===a){yp(t,l===void 0?new yd(o,i,e):new vd(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new _d(o),yp(t,d)),t=d}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);av(o,c,this)}let a=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,n,a){let s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){let a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,r=t.length;s!==r;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){let n=[];for(let a=0,s=e.length;a!==s;++a){let r=e[a];r.id in t&&n.push(r)}return n}};function vp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var sv=37297,rv=0;function ov(i,e){let t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var _p=new ht;function cv(i){gt._getMatrix(_p,gt.workingColorSpace,i);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case gr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ov(i.getShaderSource(e),o)}else return s}function lv(i,e){let t=cv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[Vh]:"Linear",[Gh]:"Reinhard",[Wh]:"Cineon",[jh]:"ACESFilmic",[qh]:"AgX",[Kr]:"Neutral",[Xh]:"Custom"};function dv(i,e){let t=hv[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _l=new O;function uv(){gt.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=i.getActiveAttrib(e,a),r=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function lo(i){return i!==""}function Sp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ep(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(i){return i.replace(gv,bv)}function bv(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Md(t)}var xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(i){return i.replace(xv,yv)}function yv(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Tp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var vv={[Wa]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function _v(i){return vv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mv={[da]:"ENVMAP_MODE_REFRACTION"};function Sv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ev={[Uc]:"ENVMAP_BLENDING_MULTIPLY",[Of]:"ENVMAP_BLENDING_MIX",[Bf]:"ENVMAP_BLENDING_ADD"};function Av(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ev[i.combine]||"ENVMAP_BLENDING_NONE"}function Tv(i,e,t,n){let a=i.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,c=_v(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sv(t),d=Av(t),f=fv(t),p=pv(s),u=a.createProgram(),y,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),m.length>0&&(m+=`
`)):(y=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),m=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?pt.tonemapping_pars_fragment:"",t.toneMapping!==gi?dv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,lv("linearToOutputTexel",t.outputColorSpace),uv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),r=Md(r),r=Sp(r,t),r=Ep(r,t),o=Md(o),o=Sp(o,t),o=Ep(o,t),r=Ap(r),o=Ap(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=x+y+r,_=x+m+o,v=vp(a,a.VERTEX_SHADER,b),S=vp(a,a.FRAGMENT_SHADER,_);a.attachShader(u,v),a.attachShader(u,S),t.index0AttributeName!==void 0?a.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(u,0,"position"),a.linkProgram(u);function M(I){if(i.debug.checkShaderErrors){let C=a.getProgramInfoLog(u)||"",L=a.getShaderInfoLog(v)||"",U=a.getShaderInfoLog(S)||"",D=C.trim(),P=L.trim(),X=U.trim(),j=!0,W=!0;if(a.getProgramParameter(u,a.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,u,v,S);else{let Q=Mp(a,v,"vertex"),z=Mp(a,S,"fragment");ot("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(u,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+Q+`
`+z)}else D!==""?et("WebGLProgram: Program Info Log:",D):(P===""||X==="")&&(W=!1);W&&(I.diagnostics={runnable:j,programLog:D,vertexShader:{log:P,prefix:y},fragmentShader:{log:X,prefix:m}})}a.deleteShader(v),a.deleteShader(S),g=new ks(a,u),E=mv(a,u)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(u,sv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rv++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=v,this.fragmentShader=S,this}var wv=0,Sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ed(e),t.set(e,n)),n}},Ed=class{constructor(e){this.id=wv++,this.code=e,this.usedTimes=0}};function Rv(i){return i===ua||i===io||i===ao}function Iv(i,e,t,n,a,s){let r=new yr,o=new Sd,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function u(g,E,w,I,C,L){let U=I.fog,D=C.geometry,P=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,j=e.get(g.envMap||P,X),W=f[g.type],Q=n.precision;g.precision!==null&&(Q=n.getMaxPrecision(g.precision),Q!==g.precision&&et("WebGLProgram.getParameters:",g.precision,"not supported, using",Q,"instead."));let z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=z!==void 0?z.length:0,oe=0;D.morphAttributes.position!==void 0&&(oe=1),D.morphAttributes.normal!==void 0&&(oe=2),D.morphAttributes.color!==void 0&&(oe=3);let ge,Y,le,be;if(W){let De=vi[W];ge=De.vertexShader,Y=De.fragmentShader}else{ge=g.vertexShader,Y=g.fragmentShader;let De=o.getVertexShaderStage(g),lt=o.getFragmentShaderStage(g);o.update(g,De,lt),le=De.id,be=lt.id}let Me=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Fe=C.isInstancedMesh===!0,rt=C.isBatchedMesh===!0,Oe=!!g.map,je=!!g.matcap,qe=!!j,se=qe&&j.isPMREMTexture===!0,de=!!g.aoMap,he=!!g.lightMap,xe=!!g.bumpMap&&g.wireframe===!1,_e=!!g.normalMap,Ze=!!g.displacementMap,Pe=!!g.emissiveMap,Qe=!!g.metalnessMap,te=!!g.roughnessMap,Ye=g.anisotropy>0,F=g.clearcoat>0,ie=g.diffuseRoughness>0,Le=g.dispersion>0,Ee=g.retroreflectivity>0,re=g.iridescence>0,$e=g.sheen>0,Ce=g.transmission>0,Ue=Ye&&!!g.anisotropyMap,A=F&&!!g.clearcoatMap,T=F&&!!g.clearcoatNormalMap,k=F&&!!g.clearcoatRoughnessMap,ee=ie&&!!g.diffuseRoughnessMap,$=re&&!!g.iridescenceMap,G=re&&!!g.iridescenceThicknessMap,K=$e&&!!g.sheenColorMap,V=$e&&!!g.sheenRoughnessMap,q=!!g.specularMap,ce=!!g.specularColorMap,we=!!g.specularIntensityMap,B=Ce&&!!g.transmissionMap,ae=Ce&&!!g.thicknessMap,ue=!!g.gradientMap,ve=!!g.alphaMap,Ae=g.alphaTest>0,fe=!!g.alphaHash,Be=!!g.extensions,pe=gi;g.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(pe=i.toneMapping);let Ke=se?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,ze={shaderID:W,shaderType:g.type,shaderName:g.name,vertexShader:ge,fragmentShader:Y,defines:g.defines,customVertexShaderID:le,customFragmentShaderID:be,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Q,batching:rt,batchingColor:rt&&C._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&C.instanceColor!==null,instancingMorph:Fe&&C.morphTexture!==null,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Oe,matcap:je,envMap:qe,envMapMode:qe&&j.mapping,envMapPMREM:se,envMapMaxLod:se?Ke.length-1:null,envMapSize:se?Ke[0].width:null,aoMap:de,lightMap:he,bumpMap:xe,normalMap:_e,displacementMap:Ze,emissiveMap:Pe,normalMapObjectSpace:_e&&g.normalMapType===jf,normalMapTangentSpace:_e&&g.normalMapType===ro,packedNormalMap:_e&&g.normalMapType===ro&&Rv(g.normalMap.format),metalnessMap:Qe,roughnessMap:te,anisotropy:Ye,anisotropyMap:Ue,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:ie,diffuseRoughnessMap:ee,dispersion:Le,retroreflection:Ee,iridescence:re,iridescenceMap:$,iridescenceThicknessMap:G,sheen:$e,sheenColorMap:K,sheenRoughnessMap:V,specularMap:q,specularColorMap:ce,specularIntensityMap:we,transmission:Ce,transmissionMap:B,thicknessMap:ae,gradientMap:ue,opaque:g.transparent===!1&&g.blending===Ds&&g.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ae,alphaHash:fe,combine:g.combine,mapUv:Oe&&p(g.map.channel),aoMapUv:de&&p(g.aoMap.channel),lightMapUv:he&&p(g.lightMap.channel),bumpMapUv:xe&&p(g.bumpMap.channel),normalMapUv:_e&&p(g.normalMap.channel),displacementMapUv:Ze&&p(g.displacementMap.channel),emissiveMapUv:Pe&&p(g.emissiveMap.channel),metalnessMapUv:Qe&&p(g.metalnessMap.channel),roughnessMapUv:te&&p(g.roughnessMap.channel),anisotropyMapUv:Ue&&p(g.anisotropyMap.channel),clearcoatMapUv:A&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:$&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:G&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:K&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:V&&p(g.sheenRoughnessMap.channel),specularMapUv:q&&p(g.specularMap.channel),specularColorMapUv:ce&&p(g.specularColorMap.channel),specularIntensityMapUv:we&&p(g.specularIntensityMap.channel),transmissionMapUv:B&&p(g.transmissionMap.channel),thicknessMapUv:ae&&p(g.thicknessMap.channel),alphaMapUv:ve&&p(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_e||Ye),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Oe||ve),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&_e===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:oe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(De=>De.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Oe&&g.map.isVideoTexture===!0&&gt.getTransfer(g.map.colorSpace)===Tt,decodeVideoTextureEmissive:Pe&&g.emissiveMap.isVideoTexture===!0&&gt.getTransfer(g.emissiveMap.colorSpace)===Tt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Lt,flipSided:g.side===on,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Be&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&g.extensions.multiDraw===!0||rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function y(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let w in g.defines)E.push(w),E.push(g.defines[w]);return g.isRawShaderMaterial===!1&&(m(E,g),x(E,g)),E.push(g.customProgramCacheKey),E.join()}function m(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function x(g,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function b(g){let E=f[g.type],w;if(E){let I=vi[E];w=op.clone(I.uniforms)}else w=g.uniforms;return w}function _(g,E){let w=h.get(E);return w!==void 0?++w.usedTimes:(w=new Tv(i,E,g,a),l.push(w),h.set(E,w)),w}function v(g){if(--g.usedTimes===0){let E=l.indexOf(g);l[E]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){o.remove(g)}function M(){o.dispose()}return{getParameters:u,getProgramCacheKey:y,getUniforms:b,acquireProgram:_,releaseProgram:v,releaseShaderCache:S,programs:l,dispose:M}}function Cv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,c){i.get(r)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function Nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rp(){let i=[],e=0,t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function r(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,u,y,m,x){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:p,material:u,materialVariant:r(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:x},i[e]=b):(b.id=f.id,b.object=f,b.geometry=p,b.material=u,b.materialVariant=r(f),b.groupOrder=y,b.renderOrder=f.renderOrder,b.z=m,b.group=x),e++,b}function c(f,p,u,y,m,x,b){b.reversedDepth===!0&&(m=-m);let _=o(f,p,u,y,m,x);u.transmission>0?n.push(_):u.transparent===!0?a.push(_):t.push(_)}function l(f,p,u,y,m,x){let b=o(f,p,u,y,m,x);u.transmission>0?n.unshift(b):u.transparent===!0?a.unshift(b):t.unshift(b)}function h(f,p){t.length>1&&t.sort(f||Nv),n.length>1&&n.sort(p||wp),a.length>1&&a.sort(p||wp)}function d(){for(let f=e,p=i.length;f<p;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:c,unshift:l,finish:d,sort:h}}function Pv(){let i=new WeakMap;function e(n,a){let s=i.get(n),r;return s===void 0?(r=new Rp,i.set(n,[r])):a>=s.length?(r=new Rp,s.push(r)):r=s[a],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new He};break;case"SpotLight":t={position:new O,direction:new O,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dv=0;function Fv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ov(i){let e=new Lv,t=Uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new O,s=new tt,r=new tt;function o(l){let h=0,d=0,f=0,p=0,u=0,y=0,m=0,x=0,b=0,_=0,v=0,S=0,M=0,g=0,E=0,w=0;l.sort(Fv);for(let C=0,L=l.length;C<L;C++){let U=l[C],D=U.color,P=U.intensity,X=U.distance,j=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ua?j=U.shadow.map.texture:j=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=D.r*P,d+=D.g*P,f+=D.b*P;else if(U.isSunLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,z=t.get(U);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[u]=z,n.sunShadowMap[u]=j;let ne=Q.getViewportCount();for(let oe=0;oe<ne;oe++)n.sunShadowMatrix[y+oe]=Q.getMatrix(oe),n.sunShadowCascade[y+oe]=Q._cascadeData[oe];y+=ne,u++}n.sun[p]=W,p++}else if(U.isDirectionalLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,z=t.get(U);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=U.shadow.matrix,S++}n.directional[m]=W,m++}else if(U.isSpotLight){let W=e.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(D).multiplyScalar(P),W.distance=X,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,n.spot[b]=W;let Q=U.shadow;if(U.map&&(n.spotLightMap[E]=U.map,E++,Q.updateMatrices(U),U.castShadow&&w++),n.spotLightMatrix[b]=Q.matrix,U.castShadow){let z=t.get(U);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,n.spotShadow[b]=z,n.spotShadowMap[b]=j,g++}b++}else if(U.isRectAreaLight){let W=e.get(U);W.color.copy(D).multiplyScalar(P),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),n.rectArea[_]=W,_++}else if(U.isPointLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){let Q=U.shadow,z=t.get(U);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,z.shadowCameraNear=Q.camera.near,z.shadowCameraFar=Q.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=j,n.pointShadowMatrix[x]=U.shadow.matrix,M++}n.point[x]=W,x++}else if(U.isHemisphereLight){let W=e.get(U);W.skyColor.copy(U.color).multiplyScalar(P),W.groundColor.copy(U.groundColor).multiplyScalar(P),n.hemi[v]=W,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let I=n.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==x||I.spotLength!==b||I.rectAreaLength!==_||I.hemiLength!==v||I.numSunShadows!==u||I.numDirectionalShadows!==S||I.numPointShadows!==M||I.numSpotShadows!==g||I.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=m,n.spot.length=b,n.rectArea.length=_,n.point.length=x,n.hemi.length=v,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,I.sunLength=p,I.directionalLength=m,I.pointLength=x,I.spotLength=b,I.rectAreaLength=_,I.hemiLength=v,I.numSunShadows=u,I.numDirectionalShadows=S,I.numPointShadows=M,I.numSpotShadows=g,I.numSpotMaps=E,n.version=Dv++)}function c(l,h){let d=0,f=0,p=0,u=0,y=0,m=0,x=h.matrixWorldInverse;for(let b=0,_=l.length;b<_;b++){let v=l[b];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(x),d++}else if(v.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(x),f++}else if(v.isSpotLight){let S=n.spot[u];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(x),u++}else if(v.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),r.identity(),s.copy(v.matrixWorld),s.premultiply(x),r.extractRotation(s),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),y++}else if(v.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),p++}else if(v.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:n}}function Ip(i){let e=new Ov(i),t=[],n=[],a=[];function s(d){h.camera=d,t.length=0,n.length=0,a.length=0}function r(d){d.isLightProbeGrid?a.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),a.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function Bv(i){let e=new WeakMap;function t(a,s=0){let r=e.get(a),o;return r===void 0?(o=new Ip(i),e.set(a,[o])):s>=r.length?(o=new Ip(i),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Vv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Cp=new tt,co=new O,bd=new O;function Gv(i,e,t){let n=new hi,a=new me,s=new me,r=new ft,o=new Is,c=new Ec,l={},h=t.maxTextureSize,d={[mi]:on,[on]:mi,[Lt]:Lt},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:zv,fragmentShader:kv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let u=new vt;u.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _t(u,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let x=this.type;this.render=function(M,g,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===xf&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wa);let w=i.getRenderTarget(),I=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Bi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=x!==this.type;U&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(P=>P.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,P=M.length;D<P;D++){let X=M[D],j=X.shadow;if(j===void 0){et("WebGLShadowMap:",X,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;a.copy(j.mapSize);let W=j.getFrameExtents();a.multiply(W),s.copy(j.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/W.x),a.x=s.x*W.x,j.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/W.y),a.y=s.y*W.y,j.mapSize.y=s.y));let Q=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=Q,j.map===null||U===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Us){if(X.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new xn(a.x,a.y,{format:ua,type:En,minFilter:zt,magFilter:zt,generateMipmaps:!1}),j.map.texture.name=X.name+".shadowMap",j.map.depthTexture=new Pi(a.x,a.y,fn),j.map.depthTexture.name=X.name+".shadowMapDepth",j.map.depthTexture.format=li,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Pt,j.map.depthTexture.magFilter=Pt}else X.isPointLight?(j.map=new ho(a.x),j.map.depthTexture=new Rr(a.x,Qn)):(j.map=new xn(a.x,a.y),j.map.depthTexture=new Pi(a.x,a.y,Qn)),j.map.depthTexture.name=X.name+".shadowMap",j.map.depthTexture.format=li,this.type===Wa?(j.map.depthTexture.compareFunction=Q?id:nd,j.map.depthTexture.minFilter=zt,j.map.depthTexture.magFilter=zt):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Pt,j.map.depthTexture.magFilter=Pt);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==a.x||j.map.height!==a.y)&&j.map.setSize(a.x,a.y);let z=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();X.isPointLight!==!0&&j.updateMatrices(X,E);let ne=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:E.layers;for(let oe=0;oe<z;oe++){let ge=j.getCamera(oe);if(X.isPointLight){let Y=j.camera,le=j.matrix,be=X.distance||Y.far;be!==Y.far&&(Y.far=be,Y.updateProjectionMatrix()),co.setFromMatrixPosition(X.matrixWorld),Y.position.copy(co),bd.copy(Y.position),bd.add(Hv[oe]),Y.up.copy(Vv[oe]),Y.lookAt(bd),Y.updateMatrixWorld(),le.makeTranslation(-co.x,-co.y,-co.z),Cp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Cp,Y.coordinateSystem,Y.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(j.map),i.clear());let Y=j.getViewport(oe);r.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),L.viewport(r)}n=j.getFrustum(oe),v(g,E,ge,X,ne,this.type)}j.isPointLightShadow!==!0&&this.type===Us&&b(j,E),j.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(w,I,C)};function b(M,g){let E=e.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new xn(a.x,a.y,{format:ua,type:En}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,E,f,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,E,p,y,null)}function _(M,g,E,w){let I=null,C=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)I=C;else if(I=E.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let L=I.uuid,U=g.uuid,D=l[L];D===void 0&&(D={},l[L]=D);let P=D[U];P===void 0&&(P=I.clone(),D[U]=P,g.addEventListener("dispose",S)),I=P}if(I.visible=g.visible,I.wireframe=g.wireframe,w===Us?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:d[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let L=i.properties.get(I);L.light=E}return I}function v(M,g,E,w,I,C){if(M.visible===!1)return;if(M.layers.test(I)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Us)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let D=e.update(M),P=M.material;if(Array.isArray(P)){let X=D.groups;for(let j=0,W=X.length;j<W;j++){let Q=X[j],z=P[Q.materialIndex];if(z&&z.visible){let ne=_(M,z,w,C);M.onBeforeShadow(i,M,g,E,D,ne,Q),i.renderBufferDirect(E,null,D,ne,M,Q),M.onAfterShadow(i,M,g,E,D,ne,Q)}}}else if(P.visible){let X=_(M,P,w,C);M.onBeforeShadow(i,M,g,E,D,X,null),i.renderBufferDirect(E,null,D,X,M,null),M.onAfterShadow(i,M,g,E,D,X,null)}}let U=M.children;for(let D=0,P=U.length;D<P;D++)v(U[D],g,E,w,I,C)}function S(M){M.target.removeEventListener("dispose",S);for(let E in l){let w=l[E],I=M.target.uuid;I in w&&(w[I].dispose(),delete w[I])}}}function Wv(i,e){function t(){let B=!1,ae=new ft,ue=null,ve=new ft(0,0,0,0);return{setMask:function(Ae){ue!==Ae&&!B&&(i.colorMask(Ae,Ae,Ae,Ae),ue=Ae)},setLocked:function(Ae){B=Ae},setClear:function(Ae,fe,Be,pe,Ke){Ke===!0&&(Ae*=pe,fe*=pe,Be*=pe),ae.set(Ae,fe,Be,pe),ve.equals(ae)===!1&&(i.clearColor(Ae,fe,Be,pe),ve.copy(ae))},reset:function(){B=!1,ue=null,ve.set(-1,0,0,0)}}}function n(){let B=!1,ae=!1,ue=null,ve=null,Ae=null;return{setReversed:function(fe){if(ae!==fe){let Be=e.get("EXT_clip_control");fe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ae=fe;let pe=Ae;Ae=null,this.setClear(pe)}},getReversed:function(){return ae},setTest:function(fe){fe?Se(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(fe){ue!==fe&&!B&&(i.depthMask(fe),ue=fe)},setFunc:function(fe){if(ae&&(fe=tp[fe]),ve!==fe){switch(fe){case ic:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case sc:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case rc:i.depthFunc(i.EQUAL);break;case oc:i.depthFunc(i.GEQUAL);break;case cc:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=fe}},setLocked:function(fe){B=fe},setClear:function(fe){Ae!==fe&&(Ae=fe,ae&&(fe=1-fe),i.clearDepth(fe))},reset:function(){B=!1,ue=null,ve=null,Ae=null,ae=!1}}}function a(){let B=!1,ae=null,ue=null,ve=null,Ae=null,fe=null,Be=null,pe=null,Ke=null;return{setTest:function(ze){B||(ze?Se(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(ze){ae!==ze&&!B&&(i.stencilMask(ze),ae=ze)},setFunc:function(ze,De,lt){(ue!==ze||ve!==De||Ae!==lt)&&(i.stencilFunc(ze,De,lt),ue=ze,ve=De,Ae=lt)},setOp:function(ze,De,lt){(fe!==ze||Be!==De||pe!==lt)&&(i.stencilOp(ze,De,lt),fe=ze,Be=De,pe=lt)},setLocked:function(ze){B=ze},setClear:function(ze){Ke!==ze&&(i.clearStencil(ze),Ke=ze)},reset:function(){B=!1,ae=null,ue=null,ve=null,Ae=null,fe=null,Be=null,pe=null,Ke=null}}}let s=new t,r=new n,o=new a,c={},l=new WeakMap,h={},d={},f={},p=new WeakMap,u=[],y=null,m=!1,x=null,b=null,_=null,v=null,S=null,M=null,g=null,E=new He(0,0,0),w=0,I=!1,C=null,L=null,U=null,D=null,P=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,W=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Q)[1]),j=W>=1):Q.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),j=W>=2);let z=null,ne={},oe=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),Y=new ft().fromArray(oe),le=new ft().fromArray(ge);function be(B,ae,ue,ve){let Ae=new Uint8Array(4),fe=i.createTexture();i.bindTexture(B,fe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ue;Be++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(ae+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return fe}let Me={};Me[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Se(i.DEPTH_TEST),r.setFunc(ps),_e(!1),Ze(Fh),Se(i.CULL_FACE),he(Bi);function Se(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Fe(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function rt(B,ae){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ae&&f[i.READ_FRAMEBUFFER]===ae?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ae),f[i.DRAW_FRAMEBUFFER]=ae,f[i.READ_FRAMEBUFFER]=ae,!0):f[B]===ae?!1:(i.bindFramebuffer(B,ae),f[B]=ae,!0)}function Oe(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function je(B,ae){let ue=u,ve=!1;if(B){ue=p.get(ae),ue===void 0&&(ue=[],p.set(ae,ue));let Ae=B.textures;if(ue.length!==Ae.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Be=Ae.length;fe<Be;fe++)ue[fe]=i.COLOR_ATTACHMENT0+fe;ue.length=Ae.length,ve=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,ve=!0);ve&&i.drawBuffers(ue)}function qe(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let se={[ja]:i.FUNC_ADD,[vf]:i.FUNC_SUBTRACT,[_f]:i.FUNC_REVERSE_SUBTRACT};se[Mf]=i.MIN,se[Sf]=i.MAX;let de={[Ef]:i.ZERO,[Af]:i.ONE,[Tf]:i.SRC_COLOR,[kh]:i.SRC_ALPHA,[Pf]:i.SRC_ALPHA_SATURATE,[Cf]:i.DST_COLOR,[Rf]:i.DST_ALPHA,[wf]:i.ONE_MINUS_SRC_COLOR,[Hh]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Lf]:i.CONSTANT_COLOR,[Uf]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[Ff]:i.ONE_MINUS_CONSTANT_ALPHA};function he(B,ae,ue,ve,Ae,fe,Be,pe,Ke,ze){if(B===Bi){m===!0&&(Fe(i.BLEND),m=!1);return}if(m===!1&&(Se(i.BLEND),m=!0),B!==yf){if(B!==x||ze!==I){if((b!==ja||S!==ja)&&(i.blendEquation(i.FUNC_ADD),b=ja,S=ja),ze)switch(B){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFunc(i.ONE,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",B);break}else switch(B){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bh:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",B);break}_=null,v=null,M=null,g=null,E.set(0,0,0),w=0,x=B,I=ze}return}Ae=Ae||ae,fe=fe||ue,Be=Be||ve,(ae!==b||Ae!==S)&&(i.blendEquationSeparate(se[ae],se[Ae]),b=ae,S=Ae),(ue!==_||ve!==v||fe!==M||Be!==g)&&(i.blendFuncSeparate(de[ue],de[ve],de[fe],de[Be]),_=ue,v=ve,M=fe,g=Be),(pe.equals(E)===!1||Ke!==w)&&(i.blendColor(pe.r,pe.g,pe.b,Ke),E.copy(pe),w=Ke),x=B,I=!1}function xe(B,ae){B.side===Lt?Fe(i.CULL_FACE):Se(i.CULL_FACE);let ue=B.side===on;ae&&(ue=!ue),_e(ue),B.blending===Ds&&B.transparent===!1?he(Bi):he(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),s.setMask(B.colorWrite);let ve=B.stencilWrite;o.setTest(ve),ve&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Qe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(B){C!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),C=B)}function Ze(B){B!==gf?(Se(i.CULL_FACE),B!==L&&(B===Fh?i.cullFace(i.BACK):B===bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),L=B}function Pe(B){B!==U&&(j&&i.lineWidth(B),U=B)}function Qe(B,ae,ue){B?(Se(i.POLYGON_OFFSET_FILL),(D!==ae||P!==ue)&&(D=ae,P=ue,r.getReversed()&&(ae=-ae,ue=-ue),i.polygonOffset(ae,ue))):Fe(i.POLYGON_OFFSET_FILL)}function te(B){B?Se(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function Ye(B){B===void 0&&(B=i.TEXTURE0+X-1),z!==B&&(i.activeTexture(B),z=B)}function F(B,ae,ue){ue===void 0&&(z===null?ue=i.TEXTURE0+X-1:ue=z);let ve=ne[ue];ve===void 0&&(ve={type:void 0,texture:void 0},ne[ue]=ve),(ve.type!==B||ve.texture!==ae)&&(z!==ue&&(i.activeTexture(ue),z=ue),i.bindTexture(B,ae||Me[B]),ve.type=B,ve.texture=ae)}function ie(){let B=ne[z];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Le(){try{i.compressedTexImage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function re(){try{i.texSubImage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function $e(){try{i.texSubImage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function A(){try{i.texStorage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function T(){try{i.texStorage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function k(){try{i.texImage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function ee(){try{i.texImage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function $(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function G(B,ae){d[B]!==ae&&(i.pixelStorei(B,ae),d[B]=ae)}function K(B){Y.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Y.copy(B))}function V(B){le.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),le.copy(B))}function q(B,ae){let ue=l.get(ae);ue===void 0&&(ue=new WeakMap,l.set(ae,ue));let ve=ue.get(B);ve===void 0&&(ve=i.getUniformBlockIndex(ae,B.name),i.uniformBlockBinding(ae,ve,ve),ue.set(B,ve))}function ce(B,ae,ue){let Ae=l.get(ae).get(B);c[Ae]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,ue),c[Ae]=ue)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},z=null,ne={},f={},c={},p=new WeakMap,u=[],y=null,m=!1,x=null,b=null,_=null,v=null,S=null,M=null,g=null,E=new He(0,0,0),w=0,I=!1,C=null,L=null,U=null,D=null,P=null,Y.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Se,disable:Fe,bindFramebuffer:rt,getBoundFramebuffer:Oe,drawBuffers:je,useProgram:qe,setBlending:he,setMaterial:xe,setFlipSided:_e,setCullFace:Ze,setLineWidth:Pe,setPolygonOffset:Qe,setScissorTest:te,activeTexture:Ye,bindTexture:F,unbindTexture:ie,compressedTexImage2D:Le,compressedTexImage3D:Ee,texImage2D:k,texImage3D:ee,pixelStorei:G,getParameter:$,updateUBOMapping:q,uniformBlockBinding:ce,texStorage2D:A,texStorage3D:T,texSubImage2D:re,texSubImage3D:$e,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Ue,scissor:K,viewport:V,reset:we}}function jv(i,e,t,n,a,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,h=new WeakMap,d=new Set,f,p=new WeakMap,u=new Set,y=new FinalizationRegistry(A=>u.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,T){return m?new OffscreenCanvas(A,T):bs("canvas")}function b(A,T,k){let ee=1,$=Ue(A);if(($.width>k||$.height>k)&&(ee=k/Math.max($.width,$.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let G=Math.floor(ee*$.width),K=Math.floor(ee*$.height);f===void 0&&(f=x(G,K));let V=T?x(G,K):f;return V.width=G,V.height=K,V.getContext("2d").drawImage(A,0,0,G,K),et("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+G+"x"+K+")."),V}else return"data"in A&&et("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function _(A){return A.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function v(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,T,k,ee,$,G=!1){if(A!==null){if(i[A]!==void 0)return i[A];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K;ee&&(K=e.get("EXT_texture_norm16"),K||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=T;if(T===i.RED&&(k===i.FLOAT&&(V=i.R32F),k===i.HALF_FLOAT&&(V=i.R16F),k===i.UNSIGNED_BYTE&&(V=i.R8),k===i.UNSIGNED_SHORT&&K&&(V=K.R16_EXT),k===i.SHORT&&K&&(V=K.R16_SNORM_EXT)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(V=i.R8UI),k===i.UNSIGNED_SHORT&&(V=i.R16UI),k===i.UNSIGNED_INT&&(V=i.R32UI),k===i.BYTE&&(V=i.R8I),k===i.SHORT&&(V=i.R16I),k===i.INT&&(V=i.R32I)),T===i.RG&&(k===i.FLOAT&&(V=i.RG32F),k===i.HALF_FLOAT&&(V=i.RG16F),k===i.UNSIGNED_BYTE&&(V=i.RG8),k===i.UNSIGNED_SHORT&&K&&(V=K.RG16_EXT),k===i.SHORT&&K&&(V=K.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(V=i.RG8UI),k===i.UNSIGNED_SHORT&&(V=i.RG16UI),k===i.UNSIGNED_INT&&(V=i.RG32UI),k===i.BYTE&&(V=i.RG8I),k===i.SHORT&&(V=i.RG16I),k===i.INT&&(V=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(V=i.RGB8UI),k===i.UNSIGNED_SHORT&&(V=i.RGB16UI),k===i.UNSIGNED_INT&&(V=i.RGB32UI),k===i.BYTE&&(V=i.RGB8I),k===i.SHORT&&(V=i.RGB16I),k===i.INT&&(V=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),k===i.UNSIGNED_INT&&(V=i.RGBA32UI),k===i.BYTE&&(V=i.RGBA8I),k===i.SHORT&&(V=i.RGBA16I),k===i.INT&&(V=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_SHORT&&K&&(V=K.RGB16_EXT),k===i.SHORT&&K&&(V=K.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),T===i.RGBA){let q=G?gr:gt.getTransfer($);k===i.FLOAT&&(V=i.RGBA32F),k===i.HALF_FLOAT&&(V=i.RGBA16F),k===i.UNSIGNED_BYTE&&(V=q===Tt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&K&&(V=K.RGBA16_EXT),k===i.SHORT&&K&&(V=K.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function g(A,T){let k;return A?T===null||T===Qn||T===Xa?k=i.DEPTH24_STENCIL8:T===fn?k=i.DEPTH32F_STENCIL8:T===Os&&(k=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qn||T===Xa?k=i.DEPTH_COMPONENT24:T===fn?k=i.DEPTH_COMPONENT32F:T===Os&&(k=i.DEPTH_COMPONENT16),k}function E(A,T){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==Pt&&A.minFilter!==zt?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function w(A){let T=new WeakRef(A);n.get(A).__ref=T,u.add(T),y.register(A,T,T)}function I(A){let T=n.get(A).__ref;T!==void 0&&(u.delete(T),y.unregister(T))}function C(A){U(A.target)}function L(A){D(A.target)}function U(A){A.removeEventListener("dispose",C),I(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function D(A){A.removeEventListener("dispose",L),I(A),W(A)}function P(){for(let A of u){let T=A.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):U(T))}u.clear(),d.clear()}function X(A){let T=n.get(A);if(T.__webglInit===void 0)return;let k=A.source,ee=p.get(k);if(ee){let $=ee[T.__cacheKey];$.usedTimes--,$.usedTimes===0&&j(A),Object.keys(ee).length===0&&p.delete(k)}n.remove(A)}function j(A){let T=n.get(A);i.deleteTexture(T.__webglTexture);let k=A.source,ee=p.get(k);delete ee[T.__cacheKey],r.memory.textures--}function W(A){let T=n.get(A);T.__depthDisposeCallback&&T.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&U(k),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let G=0;G<T.__webglFramebuffer[$].length;G++)i.deleteFramebuffer(T.__webglFramebuffer[$][G]);else i.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)i.deleteFramebuffer(T.__webglFramebuffer[$]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ee=A.textures;for(let $=0,G=ee.length;$<G;$++){let K=n.get(ee[$]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),r.memory.textures--),n.remove(ee[$])}n.remove(A)}let Q=0;function z(){Q=0}function ne(){return Q}function oe(A){Q=A}function ge(){let A=Q;return A>=a.maxTextures&&et("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+a.maxTextures),Q+=1,A}function Y(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.mipmapsAutoUpdate),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function le(A,T){let k=n.get(A);if(A.isVideoTexture&&$e(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let ee=A.image;if(ee===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{he(k,A,T);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function be(A,T){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){he(k,A,T);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function Me(A,T){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){he(k,A,T);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function Se(A,T){let k=n.get(A);if(A.version>0&&k.__version!==A.version){xe(k,A,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}let Fe={[na]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[ms]:i.MIRRORED_REPEAT},rt={[Pt]:i.NEAREST,[Fs]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[Dc]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Oe={[qf]:i.NEVER,[ad]:i.ALWAYS,[Yf]:i.LESS,[nd]:i.LEQUAL,[Kf]:i.EQUAL,[id]:i.GEQUAL,[Jf]:i.GREATER,[Zf]:i.NOTEQUAL};function je(A,T){let k=T.magFilter,ee=T.minFilter;if(T.type===fn&&T.format!==li&&T.format!==xi&&e.has("OES_texture_float_linear")===!1&&((k!==Pt||ee!==Pt&&ee!==Fs)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Pt,ee=ee!==Pt&&ee!==zt&&T.mipmaps.length>0?Fs:Pt),i.texParameteri(A,i.TEXTURE_WRAP_S,Fe[T.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Fe[T.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Fe[T.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,rt[k]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,rt[ee]),T.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Oe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pt||T.minFilter!==$r&&T.minFilter!==bi||T.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function qe(A,T){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",C),w(T));let ee=T.source,$=p.get(ee);$===void 0&&($={},p.set(ee,$));let G=Y(T);if(G!==A.__cacheKey){$[G]===void 0&&($[G]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,k=!0),$[G].usedTimes++;let K=$[A.__cacheKey];K!==void 0&&($[A.__cacheKey].usedTimes--,K.usedTimes===0&&j(T)),A.__cacheKey=G,A.__webglTexture=$[G].texture}return k}function se(A,T,k){return Math.floor(Math.floor(A/k)/T)}function de(A,T,k,ee){let G=A.updateRanges;if(G.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,ee,T.data);else{G.sort((we,B)=>we.start-B.start);let K=0;for(let we=1;we<G.length;we++){let B=G[K],ae=G[we],ue=B.start+B.count,ve=se(ae.start,T.width,4),Ae=se(B.start,T.width,4);ae.start<=ue+1&&ve===Ae&&se(ae.start+ae.count-1,T.width,4)===ve?B.count=Math.max(B.count,ae.start+ae.count-B.start):(++K,G[K]=ae)}G.length=K+1;let V=t.getParameter(i.UNPACK_ROW_LENGTH),q=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let we=0,B=G.length;we<B;we++){let ae=G[we],ue=Math.floor(ae.start/4),ve=Math.ceil(ae.count/4),Ae=ue%T.width,fe=Math.floor(ue/T.width),Be=ve,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(i.TEXTURE_2D,0,Ae,fe,Be,pe,k,ee,T.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,V),t.pixelStorei(i.UNPACK_SKIP_PIXELS,q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function he(A,T,k){let ee=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ee=i.TEXTURE_3D);let $=qe(A,T),G=T.source;t.bindTexture(ee,A.__webglTexture,i.TEXTURE0+k);let K=n.get(G);if(G.version!==K.__version||$===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let pe=gt.getPrimaries(gt.workingColorSpace),Ke=T.colorSpace===ki?null:gt.getPrimaries(T.colorSpace),ze=T.colorSpace===ki||pe===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let q=b(T.image,!1,a.maxTextureSize);q=Ce(T,q);let ce=s.convert(T.format,T.colorSpace),we=s.convert(T.type),B=M(T.internalFormat,ce,we,T.normalized,T.colorSpace,T.isVideoTexture);je(ee,T);let ae,ue=T.mipmaps,ve=T.isVideoTexture!==!0,Ae=K.__version===void 0||$===!0,fe=G.dataReady,Be=E(T,q);if(T.isDepthTexture)B=g(T.format===xi,T.type),Ae&&(ve?t.texStorage2D(i.TEXTURE_2D,1,B,q.width,q.height):t.texImage2D(i.TEXTURE_2D,0,B,q.width,q.height,0,ce,we,null));else if(T.isDataTexture)if(ue.length>0){ve&&Ae&&t.texStorage2D(i.TEXTURE_2D,Be,B,ue[0].width,ue[0].height);for(let pe=0,Ke=ue.length;pe<Ke;pe++)ae=ue[pe],ve?fe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ae.width,ae.height,ce,we,ae.data):t.texImage2D(i.TEXTURE_2D,pe,B,ae.width,ae.height,0,ce,we,ae.data);T.generateMipmaps=!1}else ve?(Ae&&t.texStorage2D(i.TEXTURE_2D,Be,B,q.width,q.height),fe&&de(T,q,ce,we)):t.texImage2D(i.TEXTURE_2D,0,B,q.width,q.height,0,ce,we,q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,B,ue[0].width,ue[0].height,q.depth);for(let pe=0,Ke=ue.length;pe<Ke;pe++)if(ae=ue[pe],T.format!==Hn)if(ce!==null)if(ve){if(fe)if(T.layerUpdates.size>0){let ze=md(ae.width,ae.height,T.format,T.type);for(let De of T.layerUpdates){let lt=ae.data.subarray(De*ze/ae.data.BYTES_PER_ELEMENT,(De+1)*ze/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,De,ae.width,ae.height,1,ce,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ae.width,ae.height,q.depth,ce,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,B,ae.width,ae.height,q.depth,0,ae.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ae.width,ae.height,q.depth,ce,we,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,B,ae.width,ae.height,q.depth,0,ce,we,ae.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ve&&Ae&&t.texStorage2D(i.TEXTURE_2D,Be,B,ue[0].width,ue[0].height);for(let pe=0,Ke=ue.length;pe<Ke;pe++)ae=ue[pe],T.format!==Hn?ce!==null?ve?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ae.width,ae.height,ce,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,B,ae.width,ae.height,0,ae.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?fe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ae.width,ae.height,ce,we,ae.data):t.texImage2D(i.TEXTURE_2D,pe,B,ae.width,ae.height,0,ce,we,ae.data)}else if(T.isDataArrayTexture)if(ve){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,B,q.width,q.height,q.depth),fe)if(T.layerUpdates.size>0){let pe=md(q.width,q.height,T.format,T.type);for(let Ke of T.layerUpdates){let ze=q.data.subarray(Ke*pe/q.data.BYTES_PER_ELEMENT,(Ke+1)*pe/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,q.width,q.height,1,ce,we,ze)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ce,we,q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,q.width,q.height,q.depth,0,ce,we,q.data);else if(T.isData3DTexture)ve?(Ae&&t.texStorage3D(i.TEXTURE_3D,Be,B,q.width,q.height,q.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ce,we,q.data)):t.texImage3D(i.TEXTURE_3D,0,B,q.width,q.height,q.depth,0,ce,we,q.data);else if(T.isFramebufferTexture){if(Ae)if(ve)t.texStorage2D(i.TEXTURE_2D,Be,B,q.width,q.height);else{let pe=q.width,Ke=q.height;for(let ze=0;ze<Be;ze++)t.texImage2D(i.TEXTURE_2D,ze,B,pe,Ke,0,ce,we,null),pe>>=1,Ke>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==pe){pe.appendChild(q),d.add(T),pe.onpaint=lt=>{let Rt=lt.changedElements;for(let nn of d)Rt.includes(nn.image)&&(nn.needsUpdate=!0)},pe.requestPaint();return}let Ke;try{Ke=pe.getElementImageDefaultSize(q)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;pe.requestPaint();return}let ze=Math.ceil(Ke.width),De=Math.ceil(Ke.height);if(ze===0||De===0)return;(Ae||A.__width!==ze||A.__height!==De)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,De,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=ze,A.__height=De),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,q,{width:ze,height:De}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ve&&Ae){let pe=Ue(ue[0]);t.texStorage2D(i.TEXTURE_2D,Be,B,pe.width,pe.height)}for(let pe=0,Ke=ue.length;pe<Ke;pe++)ae=ue[pe],ve?fe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ce,we,ae):t.texImage2D(i.TEXTURE_2D,pe,B,ce,we,ae);T.generateMipmaps=!1}else if(ve){if(Ae){let pe=Ue(q);t.texStorage2D(i.TEXTURE_2D,Be,B,pe.width,pe.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,we,q)}else t.texImage2D(i.TEXTURE_2D,0,B,ce,we,q);_(T)&&T.mipmapsAutoUpdate===!0&&v(ee),K.__version=G.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function xe(A,T,k){if(T.image.length!==6)return;let ee=qe(A,T),$=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let G=n.get($);if($.version!==G.__version||ee===!0){t.activeTexture(i.TEXTURE0+k);let K=gt.getPrimaries(gt.workingColorSpace),V=T.colorSpace===ki?null:gt.getPrimaries(T.colorSpace),q=T.colorSpace===ki||K===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let ce=T.isCompressedTexture||T.image[0].isCompressedTexture,we=T.image[0]&&T.image[0].isDataTexture,B=[];for(let De=0;De<6;De++)!ce&&!we?B[De]=b(T.image[De],!0,a.maxCubemapSize):B[De]=we?T.image[De].image:T.image[De],B[De]=Ce(T,B[De]);let ae=B[0],ue=s.convert(T.format,T.colorSpace),ve=s.convert(T.type),Ae=M(T.internalFormat,ue,ve,T.normalized,T.colorSpace),fe=T.isVideoTexture!==!0,Be=G.__version===void 0||ee===!0,pe=$.dataReady,Ke=E(T,ae);je(i.TEXTURE_CUBE_MAP,T);let ze;if(T.isDepthTexture){if(Ae=g(T.format===xi,T.type),Be)if(fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,ae.width,ae.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,ae.width,ae.height,0,ue,ve,null)}else if(ce){fe&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ae,ae.width,ae.height);for(let De=0;De<6;De++){ze=B[De].mipmaps;for(let lt=0;lt<ze.length;lt++){let Rt=ze[lt];T.format!==Hn?ue!==null?fe?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,lt,0,0,Rt.width,Rt.height,ue,Rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,lt,Ae,Rt.width,Rt.height,0,Rt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,lt,0,0,Rt.width,Rt.height,ue,ve,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,lt,Ae,Rt.width,Rt.height,0,ue,ve,Rt.data)}}}else{if(ze=T.mipmaps,fe&&Be){ze.length>0&&Ke++;let De=Ue(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ae,De.width,De.height)}for(let De=0;De<6;De++)if(we){fe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,B[De].width,B[De].height,ue,ve,B[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,B[De].width,B[De].height,0,ue,ve,B[De].data);for(let lt=0;lt<ze.length;lt++){let nn=ze[lt].image[De].image;fe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,lt+1,0,0,nn.width,nn.height,ue,ve,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,lt+1,Ae,nn.width,nn.height,0,ue,ve,nn.data)}}else{fe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,ue,ve,B[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,ue,ve,B[De]);for(let lt=0;lt<ze.length;lt++){let Rt=ze[lt];fe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,lt+1,0,0,ue,ve,Rt.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,lt+1,Ae,ue,ve,Rt.image[De])}}}_(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),G.__version=$.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function _e(A,T,k,ee,$,G){let K=s.convert(k.format,k.colorSpace),V=s.convert(k.type),q=M(k.internalFormat,K,V,k.normalized,k.colorSpace),ce=n.get(T),we=n.get(k);if(we.__renderTarget=T,!ce.__hasExternalTextures){let B=Math.max(1,T.width>>G),ae=Math.max(1,T.height>>G);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,G,q,B,ae,T.depth,0,K,V,null):t.texImage2D($,G,q,B,ae,0,K,V,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),re(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,$,we.__webglTexture,0,Ee(T)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,$,we.__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(A,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),T.depthBuffer){let ee=T.depthTexture,$=ee&&ee.isDepthTexture?ee.type:null,G=g(T.stencilBuffer,$),K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(T),G,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(T),G,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,G,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,A)}else{let ee=T.textures;for(let $=0;$<ee.length;$++){let G=ee[$],K=s.convert(G.format,G.colorSpace),V=s.convert(G.type),q=M(G.internalFormat,K,V,G.normalized,G.colorSpace);re(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(T),q,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(T),q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,q,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(A,T,k){let ee=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(T.depthTexture);$.__renderTarget=T;let G=ee?T.depthTexture.image[0]:T.depthTexture.image;(!$.__webglTexture||G.width!==T.width||G.height!==T.height)&&(G.width=T.width,G.height=T.height,T.depthTexture.needsUpdate=!0),ee?Se(T.depthTexture,0):le(T.depthTexture,0);let K=$.__webglTexture,V=Ee(T),q=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ce=T.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===li)re(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,q,K,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,ce,q,K,0);else if(T.depthTexture.format===xi)re(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,q,K,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,ce,q,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(A){let T=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ee){let $=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ee.removeEventListener("dispose",$)};ee.addEventListener("dispose",$),T.__depthDisposeCallback=$}T.__boundDepthTexture=ee}if(A.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let ee=0;ee<6;ee++)Pe(T.__webglFramebuffer[ee],A,ee);else A.texture.mipmaps.length>0?Pe(T.__webglFramebuffer[0],A,0):Pe(T.__webglFramebuffer,A,0);else if(k){T.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ee]),T.__webglDepthbuffer[ee]===void 0)T.__webglDepthbuffer[ee]=i.createRenderbuffer(),Ze(T.__webglDepthbuffer[ee],A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=T.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,G)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ze(T.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,G)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(A,T,k){let ee=n.get(A);T!==void 0&&_e(ee.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Qe(A)}function Ye(A){let T=A.texture,k=n.get(A),ee=n.get(T);A.addEventListener("dispose",L),w(A);let $=A.textures,G=A.isWebGLCubeRenderTarget===!0,K=$.length>1;if(K||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=T.version,r.memory.textures++),G){k.__webglFramebuffer=[];for(let V=0;V<6;V++)if(T.mipmaps.length>0){k.__webglFramebuffer[V]=[];for(let q=0;q<T.mipmaps.length;q++)k.__webglFramebuffer[V][q]=i.createFramebuffer()}else k.__webglFramebuffer[V]=i.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let V=0;V<T.mipmaps.length;V++)k.__webglFramebuffer[V]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(K)for(let V=0,q=$.length;V<q;V++){let ce=n.get($[V]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),r.memory.textures++)}if(A.samples>0&&re(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let V=0;V<$.length;V++){let q=$[V];k.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[V]);let ce=s.convert(q.format,q.colorSpace),we=s.convert(q.type),B=M(q.internalFormat,ce,we,q.normalized,q.colorSpace,A.isXRRenderTarget===!0),ae=Ee(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,B,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,k.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),je(i.TEXTURE_CUBE_MAP,T);for(let V=0;V<6;V++)if(T.mipmaps.length>0)for(let q=0;q<T.mipmaps.length;q++)_e(k.__webglFramebuffer[V][q],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,q);else _e(k.__webglFramebuffer[V],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);_(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(K){for(let V=0,q=$.length;V<q;V++){let ce=$[V],we=n.get(ce),B=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(B=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,we.__webglTexture),je(B,ce),_e(k.__webglFramebuffer,A,ce,i.COLOR_ATTACHMENT0+V,B,0),_(ce)&&v(B)}t.unbindTexture()}else{let V=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(V=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,ee.__webglTexture),je(V,T),T.mipmaps.length>0)for(let q=0;q<T.mipmaps.length;q++)_e(k.__webglFramebuffer[q],A,T,i.COLOR_ATTACHMENT0,V,q);else _e(k.__webglFramebuffer,A,T,i.COLOR_ATTACHMENT0,V,0);_(T)?v(V):T.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Qe(A)}function F(A){let T=A.textures;for(let k=0,ee=T.length;k<ee;k++){let $=T[k];if(_($)&&$.mipmapsAutoUpdate===!0){let G=S(A),K=n.get($).__webglTexture;t.bindTexture(G,K),v(G),t.unbindTexture()}}}let ie=[];function Le(A){if(A.samples>0){if(re(A)===!1){let T=A.textures,k=A.width,ee=A.height,$=i.COLOR_BUFFER_BIT,G=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(A),V=T.length>1;if(V)for(let ce=0;ce<T.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let ce=0;ce<T.length;ce++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[ce]);let we=n.get(T[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,k,ee,0,0,k,ee,$,i.NEAREST),c===!0&&(ie.length=0,ie.push(i.COLOR_ATTACHMENT0+ce),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ie.push(G),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let ce=0;ce<T.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,K.__webglColorRenderbuffer[ce]);let we=n.get(T[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let T=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ee(A){return Math.min(a.maxSamples,A.samples)}function re(A){let T=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $e(A){let T=r.render.frame;h.get(A)!==T&&(h.set(A,T),A.update())}function Ce(A,T){let k=A.colorSpace,ee=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==bn&&k!==ki&&(gt.getTransfer(k)===Tt?(ee!==Hn||$!==Sn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",k)),T}function Ue(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=ge,this.resetTextureUnits=z,this.getTextureUnits=ne,this.setTextureUnits=oe,this.setTexture2D=le,this.setTexture2DArray=be,this.setTexture3D=Me,this.setTextureCube=Se,this.rebindTextures=te,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=re,this.dispose=P}function Xv(i,e){function t(n,a=ki){let s,r=gt.getTransfer(a);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kh)return i.BYTE;if(n===Jh)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===Qh)return i.ALPHA;if(n===ed)return i.RGB;if(n===Hn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Bs)return i.RED;if(n===zc)return i.RED_INTEGER;if(n===ua)return i.RG;if(n===kc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===Qr||n===eo||n===to||n===no)if(r===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Qr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Qr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Wc||n===jc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc||n===Kc||n===Jc||n===io||n===Zc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xc||n===qc)return r===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Yc)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kc)return s.COMPRESSED_R11_EAC;if(n===Jc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===io)return s.COMPRESSED_RG11_EAC;if(n===Zc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$c||n===Qc||n===el||n===tl||n===nl||n===il||n===al||n===sl||n===rl||n===ol||n===cl||n===ll||n===hl||n===dl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$c)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return r===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===fl||n===pl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ul)return r===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===ao||n===bl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ml)return s.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:qv,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Td=class extends Jn{constructor(e,t){super();let n=this,a=null,s=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,u=null,y=typeof XRWebGLBinding<"u",m=new Ad,x={},b=t.getContextAttributes(),_=null,v=null,S=[],M=[],g=new me,E=null,w=null,I=new Vt;I.viewport=new ft;let C=new Vt;C.viewport=new ft;let L=[I,C],U=new Nc,D=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let le=S[Y];return le===void 0&&(le=new ys,S[Y]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Y){let le=S[Y];return le===void 0&&(le=new ys,S[Y]=le),le.getGripSpace()},this.getHand=function(Y){let le=S[Y];return le===void 0&&(le=new ys,S[Y]=le),le.getHandSpace()};function X(Y){let le=M.indexOf(Y.inputSource);if(le===-1)return;let be=S[le];be!==void 0&&(be.update(Y.inputSource,Y.frame,l||r),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function j(){a.removeEventListener("select",X),a.removeEventListener("selectstart",X),a.removeEventListener("selectend",X),a.removeEventListener("squeeze",X),a.removeEventListener("squeezestart",X),a.removeEventListener("squeezeend",X),a.removeEventListener("end",j),a.removeEventListener("inputsourceschange",W);for(let Y=0;Y<S.length;Y++){let le=M[Y];le!==null&&(M[Y]=null,S[Y].disconnect(le))}D=null,P=null,m.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(_),p=null,f=null,d=null,a=null,v=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),w!==null){let Y=w.camera;Y.fov=w.fov,Y.zoom=w.zoom,Y.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return u},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(_=e.getRenderTarget(),a.addEventListener("select",X),a.addEventListener("selectstart",X),a.addEventListener("selectend",X),a.addEventListener("squeeze",X),a.addEventListener("squeezestart",X),a.addEventListener("squeezeend",X),a.addEventListener("end",j),a.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Me=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=b.stencil?xi:li,Me=b.stencil?Xa:Qn);let Fe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Fe),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new xn(f.textureWidth,f.textureHeight,{format:Hn,type:Sn,depthTexture:new Pi(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,be),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new xn(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await a.requestReferenceSpace(o),ge.setContext(a),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Y){for(let le=0;le<Y.removed.length;le++){let be=Y.removed[le],Me=M.indexOf(be);Me>=0&&(M[Me]=null,S[Me].disconnect(be))}for(let le=0;le<Y.added.length;le++){let be=Y.added[le],Me=M.indexOf(be);if(Me===-1){for(let Fe=0;Fe<S.length;Fe++)if(Fe>=M.length){M.push(be),Me=Fe;break}else if(M[Fe]===null){M[Fe]=be,Me=Fe;break}if(Me===-1)break}let Se=S[Me];Se&&Se.connect(be)}}function Q(Y,le){le===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(le.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let le=Y.near,be=Y.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(be=m.depthFar)),U.near=C.near=I.near=le,U.far=C.far=I.far=be,(D!==U.near||P!==U.far)&&(a.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,P=U.far),U.layers.mask=Y.layers.mask|6,I.layers.mask=U.layers.mask&-5,C.layers.mask=U.layers.mask&-3;let Me=Y.parent,Se=U.cameras;Q(U,Me);for(let Fe=0;Fe<Se.length;Fe++)Q(Se[Fe],Me);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),w===null&&Y.isPerspectiveCamera&&(w={camera:Y,fov:Y.fov,zoom:Y.zoom}),z(Y,U,Me)};function z(Y,le,be){be===null?Y.matrix.copy(le.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(le.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Na*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Y){return x[Y]};let ne=null;function oe(Y,le){if(h=le.getViewerPose(l||r),u=le,h!==null){let be=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Me=!1;be.length!==U.cameras.length&&(U.cameras.length=0,Me=!0);for(let Oe=0;Oe<be.length;Oe++){let je=be[Oe],qe=null;if(p!==null)qe=p.getViewport(je);else{let de=d.getViewSubImage(f,je);qe=de.viewport,Oe===0&&(e.setRenderTargetTextures(v,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(v))}let se=L[Oe];se===void 0&&(se=new Vt,se.layers.enable(Oe),se.viewport=new ft,L[Oe]=se),se.matrix.fromArray(je.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(je.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(qe.x,qe.y,qe.width,qe.height),Oe===0&&(U.matrix.copy(se.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Me===!0&&U.cameras.push(se)}let Se=a.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Oe=d.getDepthInformation(be[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,a.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Oe=0;Oe<be.length;Oe++){let je=be[Oe].camera;if(je){let qe=x[je];qe||(qe=new Ir,x[je]=qe);let se=d.getCameraImage(je);qe.sourceTexture=se}}}}for(let be=0;be<S.length;be++){let Me=M[be],Se=S[be];Me!==null&&Se!==void 0&&Se.update(Me,le,l||r)}ne&&ne(Y,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),u=null}let ge=new Np;ge.setAnimationLoop(oe),this.setAnimationLoop=function(Y){ne=Y},this.dispose=function(){}}},Kv=new tt,Hp=new ht;Hp.set(-1,0,0,0,1,0,0,0,1);function Jv(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,ud(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function a(m,x,b,_,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),d(m,x)):x.isMeshPhongMaterial?(s(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),f(m,x),x.isMeshPhysicalMaterial&&p(m,x,v)):x.isMeshMatcapMaterial?(s(m,x),u(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),y(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(r(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?c(m,x,b,_):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===on&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===on&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let b=e.get(x),_=b.envMap,v=b.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hp),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function r(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,b,_){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*b,m.scale.value=_*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,b){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===on&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let b=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Zv(i,e,t,n){let a={},s={};function r(b,_){let v=_.program;n.uniformBlockBinding(b,v,a[b.id])}function o(b,_){let v=a[b.id];v===void 0&&(u(b),v=c(b),a[b.id]=v,b.addEventListener("dispose",m));let S=_.program;n.updateUBOMapping(b,S);let M=e.render.frame;s[b.id]!==M&&(l(b),s[b.id]=M)}function c(b){let _=i.createBuffer(),v=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(b){let _=a[b.id],v=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,g=v.length;M<g;M++){let E=v[M];if(Array.isArray(E))for(let w=0,I=E.length;w<I;w++)h(E[w],M,w,S);else h(E,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,_,v,S){if(f(b,_,v,S)===!0){let M=b.__offset,g=b.value;if(Array.isArray(g)){let E=0;for(let w=0;w<g.length;w++){let I=g[w],C=y(I,!0);d(I,b.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function d(b,_,v){typeof b=="number"||typeof b=="boolean"?_[v]=b:b.isMatrix3?(_[v]=b.elements[0],_[v+1]=b.elements[1],_[v+2]=b.elements[2],_[v+3]=0,_[v+4]=b.elements[3],_[v+5]=b.elements[4],_[v+6]=b.elements[5],_[v+7]=0,_[v+8]=b.elements[6],_[v+9]=b.elements[7],_[v+10]=b.elements[8],_[v+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-v),v):b.toArray(_,v)}function f(b,_,v,S){let M=b.value,g=_+"_"+v;if(Array.isArray(M)){S[g]===void 0&&(S[g]=[]);let E=S[g],w=!1;for(let I=0;I<M.length;I++)p(M[I],E,I)===!0&&(w=!0);return w}return p(M,S,g)}function p(b,_,v){if(_[v]===void 0)return typeof b=="number"||typeof b=="boolean"?_[v]=b:ArrayBuffer.isView(b)?_[v]=b.slice():_[v]=b.clone(),!0;{let S=_[v];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return _[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function u(b){let _=b.uniforms,v=0,S=16;for(let g=0,E=_.length;g<E;g++){let w=Array.isArray(_[g])?_[g]:[_[g]];for(let I=0,C=w.length;I<C;I++){let L=w[I],U=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(_[g])||Array.isArray(L.value),P=v;for(let j=0,W=U.length;j<W;j++){let Q=U[j],z=y(Q,D),ne=v%S,oe=ne%z.boundary,ge=ne+oe;v+=oe,ge!==0&&S-ge<z.storage&&(v+=S-ge),j===0&&(P=v),v+=z.storage}let X=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new X((v-P)/Float32Array.BYTES_PER_ELEMENT),L.__offset=P}}let M=v%S;return M>0&&(v+=S-M),b.__size=v,b.__cache={},this}function y(b,_){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):et("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let _=b.target;_.removeEventListener("dispose",m),i.deleteBuffer(a[_.id]),delete a[_.id],delete s[_.id]}function x(){for(let b in a)i.deleteBuffer(a[b]);a={},s={}}return{bind:r,update:o,dispose:x}}var $v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function Qv(){return yi===null&&(yi=new aa($v,16,16,ua,En),yi.name="DFG_LUT",yi.minFilter=zt,yi.magFilter=zt,yi.wrapS=On,yi.wrapT=On,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var El=class{constructor(e={}){let{canvas:t=$f(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Sn}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let y=p,m=new Set([Hc,kc,zc]),x=new Set([Sn,Qn,Os,Xa,Oc,Bc]),b=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,g=[],E=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,C=!1,L=null,U=null,D=null,P=null;this._outputColorSpace=Ht;let X=0,j=0,W=null,Q=-1,z=null,ne=new ft,oe=new ft,ge=null,Y=new He(0),le=0,be=t.width,Me=t.height,Se=1,Fe=null,rt=null,Oe=new ft(0,0,be,Me),je=new ft(0,0,be,Me),qe=!1,se=new hi,de=new fc,he=!1,xe=!1,_e=new tt,Ze=new O,Pe=new ft,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function Ye(){return W===null?Se:1}let F=n;function ie(N,R){return t.getContext(N,R)}let Le,Ee,re,$e,Ce,Ue,A,T,k,ee,$,G,K,V,q,ce,we,B,ae,ue,ve,Ae,fe;try{let N={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",De,!1),F===null){let R="webgl2";if(F=ie(R,N),F===null)throw ie(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(N){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ot("WebGLRenderer: "+N.message),N}function Be(){Le=new hy(F),Le.init(),ve=new Xv(F,Le),Ee=new Qx(F,Le,e,ve),re=new Wv(F,Le),Ee.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),U=F.createFramebuffer(),D=F.createFramebuffer(),P=F.createFramebuffer(),$e=new fy(F),Ce=new Cv,Ue=new jv(F,Le,re,Ce,Ee,ve,$e),A=new ly(I),T=new u0(F),Ae=new Zx(F,T),k=new dy(F,T,$e,Ae),ee=new my(F,k,T,Ae,$e),B=new py(F,Ee,Ue),q=new ey(Ce),$=new Iv(I,A,Le,Ee,Ae,q),G=new Jv(I,Ce),K=new Pv,V=new Bv(Le),we=new Jx(I,A,re,ee,u,c),ce=new Gv(I,ee,Ee),fe=new Zv(F,$e,Ee,re),ae=new $x(F,Le,$e),ue=new uy(F,Le,$e),$e.programs=$.programs,I.capabilities=Ee,I.extensions=Le,I.properties=Ce,I.renderLists=K,I.shadowMap=ce,I.state=re,I.info=$e}y!==Sn&&(w=new by(y,t.width,t.height,o,a,s));let pe=new Td(I,F);this.xr=pe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let N=Le.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Le.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(N){N===void 0||N===Se||(Se=N,this.setSize(be,Me,!1))},this.getSize=function(N){return N.set(be,Me)},this.setSize=function(N,R,H=!0){if(pe.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}be=N,Me=R,t.width=Math.floor(N*Se),t.height=Math.floor(R*Se),H===!0&&(t.style.width=N+"px",t.style.height=R+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,N,R)},this.getDrawingBufferSize=function(N){return N.set(be*Se,Me*Se).floor()},this.setDrawingBufferSize=function(N,R,H){be=N,Me=R,Se=H,t.width=Math.floor(N*H),t.height=Math.floor(R*H),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,N,R)},this.setEffects=function(N){if(y===Sn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let R=0;R<N.length;R++)if(N[R].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(ne)},this.getViewport=function(N){return N.copy(Oe)},this.setViewport=function(N,R,H,J){N.isVector4?Oe.set(N.x,N.y,N.z,N.w):Oe.set(N,R,H,J),re.viewport(ne.copy(Oe).multiplyScalar(Ye()).round())},this.getScissor=function(N){return N.copy(je)},this.setScissor=function(N,R,H,J){N.isVector4?je.set(N.x,N.y,N.z,N.w):je.set(N,R,H,J),re.scissor(oe.copy(je).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(N){re.setScissorTest(qe=N)},this.setOpaqueSort=function(N){Fe=N},this.setTransparentSort=function(N){rt=N},this.getClearColor=function(N){return N.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(N=!0,R=!0,H=!0){let J=0;if(N){let Z=!1;if(W!==null){let ye=W.texture.format;Z=m.has(ye)}if(Z){let ye=W.texture.type,Te=x.has(ye),Re=we.getClearColor(),Ie=we.getClearAlpha(),Xe=Re.r,st=Re.g,mt=Re.b;Te?(b[0]=Xe,b[1]=st,b[2]=mt,b[3]=Ie,F.clearBufferuiv(F.COLOR,0,b)):(_[0]=Xe,_[1]=st,_[2]=mt,_[3]=Ie,F.clearBufferiv(F.COLOR,0,_))}else J|=F.COLOR_BUFFER_BIT}R&&(J|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),L=N},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",De,!1),w!==null&&w.dispose(),we.dispose(),K.dispose(),V.dispose(),Ue.dispose(),Ce.dispose(),A.dispose(),ee.dispose(),k.dispose(),Ae.dispose(),fe.dispose(),$.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",ya),pe.removeEventListener("sessionend",an),Ut.stop()};function Ke(N){N.preventDefault(),br("WebGLRenderer: Context Lost."),C=!0}function ze(){br("WebGLRenderer: Context Restored."),C=!1;let N=$e.autoReset,R=ce.enabled,H=ce.autoUpdate,J=ce.needsUpdate,Z=ce.type;Be(),$e.autoReset=N,ce.enabled=R,ce.autoUpdate=H,ce.needsUpdate=J,ce.type=Z}function De(N){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function lt(N){let R=N.target;R.removeEventListener("dispose",lt),Rt(R)}function Rt(N){nn(N),Ce.remove(N)}function nn(N){let R=Ce.get(N).programs;R!==void 0&&(R.forEach(function(H){$.releaseProgram(H)}),(N.isShaderMaterial||N.isNodeMaterial)&&$.releaseShaderCache(N))}this.renderBufferDirect=function(N,R,H,J,Z,ye){R===null&&(R=Qe);let Te=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Re=$s(N,R,H,J,Z);re.setMaterial(J,Te);let Ie=H.index,Xe=1;if(J.wireframe===!0){if(Ie=k.getWireframeAttribute(H),Ie===void 0)return;Xe=2}let st=H.drawRange,mt=H.attributes.position,Ve=st.start*Xe,nt=(st.start+st.count)*Xe;ye!==null&&(Ve=Math.max(Ve,ye.start*Xe),nt=Math.min(nt,(ye.start+ye.count)*Xe)),Ie!==null?(Ve=Math.max(Ve,0),nt=Math.min(nt,Ie.count)):mt!=null&&(Ve=Math.max(Ve,0),nt=Math.min(nt,mt.count));let Et=nt-Ve;if(Et<0||Et===1/0)return;Ae.setup(Z,J,Re,H,Ie);let At,It=ae;if(Ie!==null&&(At=T.get(Ie),It=ue,It.setIndex(At)),Z.isMesh)J.wireframe===!0?(re.setLineWidth(J.wireframeLinewidth*Ye()),It.setMode(F.LINES)):It.setMode(F.TRIANGLES);else if(Z.isLine){let Ct=J.linewidth;Ct===void 0&&(Ct=1),re.setLineWidth(Ct*Ye()),Z.isLineSegments?It.setMode(F.LINES):Z.isLineLoop?It.setMode(F.LINE_LOOP):It.setMode(F.LINE_STRIP)}else Z.isPoints?It.setMode(F.POINTS):Z.isSprite&&It.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))It.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ct=Z._multiDrawStarts,Ge=Z._multiDrawCounts,en=Z._multiDrawCount,Mt=Ie?T.get(Ie).bytesPerElement:1,ai=Ce.get(J).currentProgram.getUniforms();for(let Zt=0;Zt<en;Zt++)ai.setValue(F,"_gl_DrawID",Zt),It.render(Ct[Zt]/Mt,Ge[Zt])}else if(Z.isInstancedMesh)It.renderInstances(Ve,Et,Z.count);else if(H.isInstancedBufferGeometry){let Ct=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ge=Math.min(H.instanceCount,Ct);It.renderInstances(Ve,Et,Ge)}else It.render(Ve,Et)};function Jt(N,R,H,J){L!==null&&N.isNodeMaterial&&L.setObject(J,N),he===!0&&q.setState(N,H,!1),N.transparent===!0&&N.side===Lt&&N.forceSinglePass===!1?(N.side=on,N.needsUpdate=!0,ii(N,R,J),N.side=mi,N.needsUpdate=!0,ii(N,R,J),N.side=Lt):ii(N,R,J)}this.compile=function(N,R,H=null){H===null&&(H=N),L!==null&&L.renderStart(N,R,H),M=V.get(H),M.init(R),E.push(M),H.traverseVisible(function(Z){Z.isLight&&Z.layers.test(R.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),N!==H&&N.traverseVisible(function(Z){Z.isLight&&Z.layers.test(R.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),xe=this.localClippingEnabled,he=q.init(this.clippingPlanes,xe),he===!0&&q.setGlobalState(this.clippingPlanes,R),L!==null&&ce.render(M.state.shadowsArray,H,R);let J=new Set;return N.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ye=Z.material;if(ye)if(Array.isArray(ye))for(let Te=0;Te<ye.length;Te++){let Re=ye[Te];Jt(Re,H,R,Z),J.add(Re)}else Jt(ye,H,R,Z),J.add(ye)}),M=E.pop(),L!==null&&L.renderEnd(),J},this.compileAsync=function(N,R,H=null){let J=this.compile(N,R,H);return new Promise(Z=>{function ye(){if(J.forEach(function(Te){let Ie=Ce.get(Te).currentProgram;(Ie===void 0||Ie.isReady())&&J.delete(Te)}),J.size===0){Z(N);return}setTimeout(ye,10)}Le.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let qi=null;function xa(N){qi&&qi(N)}function ya(){Ut.stop()}function an(){Ut.start()}let Ut=new Np;Ut.setAnimationLoop(xa),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(N){qi=N,pe.setAnimationLoop(N),N===null?Ut.stop():Ut.start()},pe.addEventListener("sessionstart",ya),pe.addEventListener("sessionend",an),this.render=function(N,R){if(R!==void 0&&R.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(N,R);let H=pe.enabled===!0&&pe.isPresenting===!0,J=w!==null&&(W===null||H)&&w.begin(I,W);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(R),R=pe.getCamera()),N.isScene===!0&&N.onBeforeRender(I,N,R,W),M=V.get(N,E.length),M.init(R),M.state.textureUnits=Ue.getTextureUnits(),E.push(M),_e.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?de.setFromArrayCamera(R):se.setFromProjectionMatrix(_e,Bn,R.reversedDepth),xe=this.localClippingEnabled,he=q.init(this.clippingPlanes,xe),S=K.get(N,g.length),S.init(),g.push(S),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Te=I.xr.getDepthSensingMesh();Te!==null&&jn(Te,R,-1/0,I.sortObjects)}jn(N,R,0,I.sortObjects),S.finish(),L!==null&&L.updateLights(M.state.lightsArray),I.sortObjects===!0&&S.sort(Fe,rt),te=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,te&&we.addToRenderList(S,N),this.info.autoReset===!0&&this.info.reset(),he===!0&&q.beginShadows();let Z=M.state.shadowsArray;if(ce.render(Z,N,R),he===!0&&q.endShadows(),(J&&w.hasRenderPass())===!1){let Te=S.opaque,Re=S.transmissive;if(M.setupLights(),R.isArrayCamera){let Ie=R.cameras;if(Re.length>0)for(let Xe=0,st=Ie.length;Xe<st;Xe++){let mt=Ie[Xe];va(Te,Re,N,mt)}te&&we.render(N);for(let Xe=0,st=Ie.length;Xe<st;Xe++){let mt=Ie[Xe];Yi(S,N,mt,mt.viewport)}}else Re.length>0&&va(Te,Re,N,R),te&&we.render(N),Yi(S,N,R)}W!==null&&j===0&&(Ue.updateMultisampleRenderTarget(W),Ue.updateRenderTargetMipmap(W)),J&&w.end(I),N.isScene===!0&&N.onAfterRender(I,N,R),Ae.resetDefaultState(),Q=-1,z=null,E.pop(),E.length>0?(M=E[E.length-1],Ue.setTextureUnits(M.state.textureUnits),he===!0&&q.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,L!==null&&L.renderEnd()};function jn(N,R,H,J){if(N.visible===!1)return;if(N.layers.test(R.layers)){if(N.isGroup)H=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(R);else if(N.isLight)M.pushLight(N),N.castShadow&&M.pushShadow(N);else if(N.isSprite){let Te=R.isArrayCamera?de:se;if(!N.frustumCulled||N.intersectsFrustum(Te)){J&&Pe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(_e);let Re=ee.update(N),Ie=N.material;Ie.visible&&S.push(N,Re,Ie,H,Pe.z,null,R)}}else if(N.isMesh||N.isLine||N.isPoints){let Te=R.isArrayCamera?de:se;if(!N.frustumCulled||N.intersectsFrustum(Te)){let Re=ee.update(N),Ie=N.material;if(J&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Pe.copy(N.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Pe.copy(Re.boundingSphere.center)),Pe.applyMatrix4(N.matrixWorld).applyMatrix4(_e)),Array.isArray(Ie)){let Xe=Re.groups;for(let st=0,mt=Xe.length;st<mt;st++){let Ve=Xe[st],nt=Ie[Ve.materialIndex];nt&&nt.visible&&S.push(N,Re,nt,H,Pe.z,Ve,R)}}else Ie.visible&&S.push(N,Re,Ie,H,Pe.z,null,R)}}}let ye=N.children;for(let Te=0,Re=ye.length;Te<Re;Te++)jn(ye[Te],R,H,J)}function Yi(N,R,H,J){let{opaque:Z,transmissive:ye,transparent:Te}=N;M.setupLightsView(H),he===!0&&q.setGlobalState(I.clippingPlanes,H),J&&re.viewport(ne.copy(J)),Z.length>0&&Ki(Z,R,H),ye.length>0&&Ki(ye,R,H),Te.length>0&&Ki(Te,R,H),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function va(N,R,H,J){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[J.id]===void 0){let Ve=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[J.id]=new xn(1,1,{generateMipmaps:!0,type:Ve?En:Sn,minFilter:bi,samples:Math.max(4,Ee.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let ye=M.state.transmissionRenderTarget[J.id],Te=J.viewport||ne;ye.setSize(Te.z*I.transmissionResolutionScale,Te.w*I.transmissionResolutionScale);let Re=I.getRenderTarget(),Ie=I.getActiveCubeFace(),Xe=I.getActiveMipmapLevel();I.setRenderTarget(ye),I.getClearColor(Y),le=I.getClearAlpha(),le<1&&I.setClearColor(16777215,.5),I.clear(),te&&we.render(H);let st=I.toneMapping;I.toneMapping=gi;let mt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),M.setupLightsView(J),he===!0&&q.setGlobalState(I.clippingPlanes,J),Ki(N,H,J),Ue.updateMultisampleRenderTarget(ye),Ue.updateRenderTargetMipmap(ye),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let nt=0,Et=R.length;nt<Et;nt++){let At=R[nt],{object:It,geometry:Ct,material:Ge,group:en}=At;if(Ge.side===Lt&&It.layers.test(J.layers)){let Mt=Ge.side;Ge.side=on,Ge.needsUpdate=!0,Js(It,H,J,Ct,Ge,en),Ge.side=Mt,Ge.needsUpdate=!0,Ve=!0}}Ve===!0&&(Ue.updateMultisampleRenderTarget(ye),Ue.updateRenderTargetMipmap(ye))}I.setRenderTarget(Re,Ie,Xe),I.setClearColor(Y,le),mt!==void 0&&(J.viewport=mt),I.toneMapping=st}function Ki(N,R,H){let J=R.isScene===!0?R.overrideMaterial:null;for(let Z=0,ye=N.length;Z<ye;Z++){let Te=N[Z],{object:Re,geometry:Ie,group:Xe}=Te,st=Te.material;st.allowOverride===!0&&J!==null&&(st=J),Re.layers.test(H.layers)&&Js(Re,R,H,Ie,st,Xe)}}function Js(N,R,H,J,Z,ye){L!==null&&Z.isNodeMaterial&&L.setObject(N,Z),N.onBeforeRender(I,R,H,J,Z,ye),N.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Z.onBeforeRender(I,R,H,J,N,ye),Z.transparent===!0&&Z.side===Lt&&Z.forceSinglePass===!1?(Z.side=on,Z.needsUpdate=!0,I.renderBufferDirect(H,R,J,Z,N,ye),Z.side=mi,Z.needsUpdate=!0,I.renderBufferDirect(H,R,J,Z,N,ye),Z.side=Lt):I.renderBufferDirect(H,R,J,Z,N,ye),N.onAfterRender(I,R,H,J,Z,ye)}function _o(N){let R=0;for(let H of N)H.texture!==null&&R++;return R}function ii(N,R,H){R.isScene!==!0&&(R=Qe);let J=Ce.get(N),Z=M.state.lights,ye=M.state.shadowsArray,Te=Z.state.version,Re=$.getParameters(N,Z.state,ye,R,H,M.state.lightProbeGridArray),Ie=$.getProgramCacheKey(Re),Xe=J.programs;J.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?R.environment:null,J.fog=R.fog;let st=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;J.envMap=A.get(N.envMap||J.environment,st),J.envMapRotation=J.environment!==null&&N.envMap===null?R.environmentRotation:N.envMapRotation,Xe===void 0&&(N.addEventListener("dispose",lt),Xe=new Map,J.programs=Xe,J.programVariants=new Map);let mt=Xe.get(Ie);if(mt!==void 0){if(J.currentProgram===mt&&J.lightsStateVersion===Te)return Zs(N,Re),mt}else Re.uniforms=$.getUniforms(N),L!==null&&N.isNodeMaterial&&L.build(N,H,Re),N.onBeforeCompile(Re,I),mt=$.acquireProgram(Re,Ie),Xe.set(Ie,mt),J.uniforms=Re.uniforms;let Ve=J.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ve.clippingPlanes=q.uniform),Zs(N,Re),J.needsLights=ql(N),J.lightsStateVersion=Te,J.needsLights&&(Ve.ambientLightColor.value=Z.state.ambient,Ve.sunLights.value=Z.state.sun,Ve.sunLightShadows.value=Z.state.sunShadow,Ve.directionalLights.value=Z.state.directional,Ve.directionalLightShadows.value=Z.state.directionalShadow,Ve.spotLights.value=Z.state.spot,Ve.spotLightShadows.value=Z.state.spotShadow,Ve.rectAreaLights.value=Z.state.rectArea,Ve.ltc_1.value=Z.state.rectAreaLTC1,Ve.ltc_2.value=Z.state.rectAreaLTC2,Ve.pointLights.value=Z.state.point,Ve.pointLightShadows.value=Z.state.pointShadow,Ve.hemisphereLights.value=Z.state.hemi,Ve.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ve.sunShadowCascade.value=Z.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Z.state.spotLightMatrix,Ve.spotLightMap.value=Z.state.spotLightMap,Ve.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.numLightProbeGrids=_o(M.state.lightProbeGridArray),J.currentProgram=mt,J.uniformsList=null,mt}function Xl(N,R,H,J,Z){let ye=Ce.get(N),Te=ye.currentProgram.id+","+J+","+Z,Re=ye.programVariants.get(Te);return Re===void 0?(Re=ii(N,R,H),ye.programVariants.set(Te,Re)):(ye.currentProgram=Re,ye.uniformsList=null,ye.outputColorSpace=J,ye.toneMapping=Z),Re}function _a(N){if(N.uniformsList===null){let R=N.currentProgram.getUniforms();N.uniformsList=ks.seqWithValue(R.seq,N.uniforms)}return N.uniformsList}function Zs(N,R){let H=Ce.get(N);H.outputColorSpace=R.outputColorSpace,H.batching=R.batching,H.batchingColor=R.batchingColor,H.instancing=R.instancing,H.instancingColor=R.instancingColor,H.instancingMorph=R.instancingMorph,H.skinning=R.skinning,H.morphTargets=R.morphTargets,H.morphNormals=R.morphNormals,H.morphColors=R.morphColors,H.morphTargetsCount=R.morphTargetsCount,H.numClippingPlanes=R.numClippingPlanes,H.numIntersection=R.numClipIntersection,H.vertexAlphas=R.vertexAlphas,H.vertexTangents=R.vertexTangents,H.toneMapping=R.toneMapping}function $s(N,R,H,J,Z){R.isScene!==!0&&(R=Qe),Ue.resetTextureUnits();let ye=R.fog,Te=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?R.environment:null,Re=W===null?I.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:gt.workingColorSpace,Ie=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Xe=A.get(J.envMap||Te,Ie),st=J.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,mt=!!H.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ve=!!H.morphAttributes.position,nt=!!H.morphAttributes.normal,Et=!!H.morphAttributes.color,At=gi;J.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(At=I.toneMapping);let It=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ct=It!==void 0?It.length:0,Ge=Ce.get(J),en=M.state.lights;if(he===!0&&(xe===!0||N!==z)){let St=N===z&&J.id===Q;q.setState(J,N,St)}let Mt=!1,ai=!1;J.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==en.state.version||Z.isBatchedMesh&&Ge.batching===!1||!Z.isBatchedMesh&&Ge.batching===!0||Z.isBatchedMesh&&Ge.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ge.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ge.instancing===!1||!Z.isInstancedMesh&&Ge.instancing===!0||Z.isSkinnedMesh&&Ge.skinning===!1||!Z.isSkinnedMesh&&Ge.skinning===!0||Z.isInstancedMesh&&Ge.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ge.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ge.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ge.instancingMorph===!1&&Z.morphTexture!==null||Ge.envMap!==Xe||J.fog===!0&&Ge.fog!==ye||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==q.numPlanes||Ge.numIntersection!==q.numIntersection)||Ge.vertexAlphas!==st||Ge.vertexTangents!==mt||Ge.morphTargets!==Ve||Ge.morphNormals!==nt||Ge.morphColors!==Et||Ge.morphTargetsCount!==Ct||Ge.numLightProbeGrids!==_o(M.state.lightProbeGridArray)?Mt=!0:(Ge.outputColorSpace!==Re||Ge.toneMapping!==At)&&(ai=!0):(Mt=!0,Ge.__version=J.version);let Zt=Ge.currentProgram;(Mt===!0||ai===!0)&&(Zt=ai===!0?Xl(J,R,Z,Re,At):ii(J,R,Z),L&&J.isNodeMaterial&&L.onUpdateProgram(J,Zt,Ge));let Ji=!1,Tn=!1,Ne=!1,We=Zt.getUniforms(),dt=Ge.uniforms;if(re.useProgram(Zt.program)&&(Ji=!0,Tn=!0,Ne=!0),J.id!==Q&&(Q=J.id,Tn=!0),Ji||z!==N){re.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),We.setValue(F,"projectionMatrix",N.projectionMatrix),We.setValue(F,"viewMatrix",N.matrixWorldInverse);let kt=We.map.cameraPosition;kt!==void 0&&kt.setValue(F,Ze.setFromMatrixPosition(N.matrixWorld)),Ee.logarithmicDepthBuffer&&We.setValue(F,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&We.setValue(F,"isOrthographic",N.isOrthographicCamera===!0),z!==N&&(z=N,Tn=!0,Ne=!0)}if(Ge.needsLights&&(en.state.sunShadowMap.length>0&&We.setValue(F,"sunShadowMap",en.state.sunShadowMap,Ue),en.state.directionalShadowMap.length>0&&We.setValue(F,"directionalShadowMap",en.state.directionalShadowMap,Ue),en.state.spotShadowMap.length>0&&We.setValue(F,"spotShadowMap",en.state.spotShadowMap,Ue),en.state.pointShadowMap.length>0&&We.setValue(F,"pointShadowMap",en.state.pointShadowMap,Ue)),Z.isSkinnedMesh){We.setOptional(F,Z,"bindMatrix"),We.setOptional(F,Z,"bindMatrixInverse");let St=Z.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),We.setValue(F,"boneTexture",St.boneTexture,Ue))}Z.isBatchedMesh&&(We.setOptional(F,Z,"batchingTexture"),We.setValue(F,"batchingTexture",Z._matricesTexture,Ue),We.setOptional(F,Z,"batchingIdTexture"),We.setValue(F,"batchingIdTexture",Z._indirectTexture,Ue),We.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&We.setValue(F,"batchingColorTexture",Z._colorsTexture,Ue));let tn=H.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&B.update(Z,H,Zt),(Tn||Ge.receiveShadow!==Z.receiveShadow)&&(Ge.receiveShadow=Z.receiveShadow,We.setValue(F,"receiveShadow",Z.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&R.environment!==null&&(dt.envMapIntensity.value=R.environmentIntensity),dt.dfgLUT!==void 0&&(dt.dfgLUT.value=Qv()),Tn){if(We.setValue(F,"toneMappingExposure",I.toneMappingExposure),Ge.needsLights&&Mo(dt,Ne),ye&&J.fog===!0&&G.refreshFogUniforms(dt,ye),G.refreshMaterialUniforms(dt,J,Se,Me,M.state.transmissionRenderTarget[N.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let St=v,kt=0;for(let wn of M.state.lightProbeGridArray)wn.texture!==null&&(St.textures[kt]=wn.texture,St.min[kt]=wn.boundingBox.min,St.max[kt]=wn.boundingBox.max,St.resolution[kt]=wn.resolution,St.intensity[kt]=wn.intensity,kt++);for(let wn in St)St[wn].length=kt;dt.probesSH.value=St.textures,dt.probesMin.value=St.min,dt.probesMax.value=St.max,dt.probesResolution.value=St.resolution,dt.probesIntensity.value=St.intensity}ks.upload(F,_a(Ge),dt,Ue)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ks.upload(F,_a(Ge),dt,Ue),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&We.setValue(F,"center",Z.center),We.setValue(F,"modelViewMatrix",Z.modelViewMatrix),We.setValue(F,"normalMatrix",Z.normalMatrix),We.setValue(F,"modelMatrix",Z.matrixWorld),J.uniformsGroups!==void 0){let St=J.uniformsGroups;for(let kt=0,wn=St.length;kt<wn;kt++){let yu=St[kt];fe.update(yu,Zt),fe.bind(yu,Zt)}}return Zt}function Mo(N,R){N.ambientLightColor.needsUpdate=R,N.sunLights.needsUpdate=R,N.sunLightShadows.needsUpdate=R,N.directionalLights.needsUpdate=R,N.directionalLightShadows.needsUpdate=R,N.pointLights.needsUpdate=R,N.pointLightShadows.needsUpdate=R,N.spotLights.needsUpdate=R,N.spotLightShadows.needsUpdate=R,N.rectAreaLights.needsUpdate=R,N.hemisphereLights.needsUpdate=R}function ql(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(N,R,H){let J=Ce.get(N);J.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ce.get(N.texture).__webglTexture=R,Ce.get(N.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:H,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,R){let H=Ce.get(N);H.__webglFramebuffer=R,H.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(N,R=0,H=0){W=N,X=R,j=H;let J=null,Z=!1,ye=!1;if(N){let Re=Ce.get(N);if(Re.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(F.FRAMEBUFFER,Re.__webglFramebuffer),ne.copy(N.viewport),oe.copy(N.scissor),ge=N.scissorTest,re.viewport(ne),re.scissor(oe),re.setScissorTest(ge),Q=-1;return}else if(Re.__webglFramebuffer===void 0)Ue.setupRenderTarget(N);else if(Re.__hasExternalTextures)Ue.rebindTextures(N,Ce.get(N.texture).__webglTexture,Ce.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let st=N.depthTexture;if(Re.__boundDepthTexture!==st){if(st!==null&&Ce.has(st)&&(N.width!==st.image.width||N.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(N)}}let Ie=N.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ye=!0);let Xe=Ce.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Xe[R])?J=Xe[R][H]:J=Xe[R],Z=!0):N.samples>0&&Ue.useMultisampledRTT(N)===!1?J=Ce.get(N).__webglMultisampledFramebuffer:Array.isArray(Xe)?J=Xe[H]:J=Xe,ne.copy(N.viewport),oe.copy(N.scissor),ge=N.scissorTest}else ne.copy(Oe).multiplyScalar(Se).round(),oe.copy(je).multiplyScalar(Se).round(),ge=qe;if(H!==0&&(J=U),re.bindFramebuffer(F.FRAMEBUFFER,J)&&re.drawBuffers(N,J),re.viewport(ne),re.scissor(oe),re.setScissorTest(ge),Z){let Re=Ce.get(N.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+R,Re.__webglTexture,H)}else if(ye){let Re=R;for(let Ie=0;Ie<N.textures.length;Ie++){let Xe=Ce.get(N.textures[Ie]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ie,Xe.__webglTexture,H,Re)}}else if(N!==null&&H!==0){let Re=Ce.get(N.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Re.__webglTexture,H)}Q=-1};function Qs(N){let R=Ce.get(N);return(R.__readFormat!==N.format||R.__readType!==N.type)&&(R.__readFormat=N.format,R.__readType=N.type,R.__formatReadable=Ee.textureFormatReadable(N.format),R.__typeReadable=Ee.textureTypeReadable(N.type)),R}this.readRenderTargetPixels=function(N,R,H,J,Z,ye,Te,Re=0){if(!(N&&N.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ce.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Xe=re.getBoundFramebuffer(F.READ_FRAMEBUFFER);re.bindFramebuffer(F.READ_FRAMEBUFFER,Ie);try{let st=N.textures[Re],mt=st.format,Ve=st.type;N.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Re);let nt=Qs(st);if(nt.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=N.width-J&&H>=0&&H<=N.height-Z&&F.readPixels(R,H,J,Z,ve.convert(mt),ve.convert(Ve),ye)}finally{re.bindFramebuffer(F.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(N,R,H,J,Z,ye,Te,Re=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ce.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(R>=0&&R<=N.width-J&&H>=0&&H<=N.height-Z){let Xe=re.getBoundFramebuffer(F.READ_FRAMEBUFFER);re.bindFramebuffer(F.READ_FRAMEBUFFER,Ie);let st=N.textures[Re],mt=st.format,Ve=st.type;N.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Re);let nt=Qs(st);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),F.readPixels(R,H,J,Z,ve.convert(mt),ve.convert(Ve),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(F.READ_FRAMEBUFFER,Xe);let At=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ep(F,At,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Et),F.deleteSync(At),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,R=null,H=0){let J=Math.pow(2,-H),Z=Math.floor(N.image.width*J),ye=Math.floor(N.image.height*J),Te=R!==null?R.x:0,Re=R!==null?R.y:0;Ue.setTexture2D(N,0),re.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,Te,Re,Z,ye),re.unbindTexture()},this.copyTextureToTexture=function(N,R,H=null,J=null,Z=0,ye=0){let Te,Re,Ie,Xe,st,mt,Ve,nt,Et,At=N.isCompressedTexture?N.mipmaps[ye]:N.image;if(H!==null)Te=H.max.x-H.min.x,Re=H.max.y-H.min.y,Ie=H.isBox3?H.max.z-H.min.z:1,Xe=H.min.x,st=H.min.y,mt=H.isBox3?H.min.z:0;else{let We=Math.pow(2,-Z);Te=Math.floor(N.width*We),Re=Math.floor(N.height*We),N.isDataArrayTexture?Ie=At.depth:N.isData3DTexture?Ie=Math.floor(At.depth*We):Ie=1,Xe=0,st=0,mt=0}J!==null?(Ve=J.x,nt=J.y,Et=J.z):(Ve=0,nt=0,Et=0);let It=ve.convert(R.format),Ct=ve.convert(R.type),Ge;R.isData3DTexture?(Ue.setTexture3D(R,0),Ge=F.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Ue.setTexture2DArray(R,0),Ge=F.TEXTURE_2D_ARRAY):(Ue.setTexture2D(R,0),Ge=F.TEXTURE_2D),re.activeTexture(F.TEXTURE0),re.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,R.flipY),re.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),re.pixelStorei(F.UNPACK_ALIGNMENT,R.unpackAlignment);let en=re.getParameter(F.UNPACK_ROW_LENGTH),Mt=re.getParameter(F.UNPACK_IMAGE_HEIGHT),ai=re.getParameter(F.UNPACK_SKIP_PIXELS),Zt=re.getParameter(F.UNPACK_SKIP_ROWS),Ji=re.getParameter(F.UNPACK_SKIP_IMAGES);re.pixelStorei(F.UNPACK_ROW_LENGTH,At.width),re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At.height),re.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),re.pixelStorei(F.UNPACK_SKIP_ROWS,st),re.pixelStorei(F.UNPACK_SKIP_IMAGES,mt);let Tn=N.isDataArrayTexture||N.isData3DTexture,Ne=R.isDataArrayTexture||R.isData3DTexture;if(N.isDepthTexture){let We=Ce.get(N),dt=Ce.get(R),tn=Ce.get(We.__renderTarget),St=Ce.get(dt.__renderTarget);re.bindFramebuffer(F.READ_FRAMEBUFFER,tn.__webglFramebuffer),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let kt=0;kt<Ie;kt++)Tn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(N).__webglTexture,Z,mt+kt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(R).__webglTexture,ye,Et+kt)),F.blitFramebuffer(Xe,st,Xe+Te,st+Re,Ve,nt,Ve+Te,nt+Re,F.DEPTH_BUFFER_BIT,F.NEAREST);re.bindFramebuffer(F.READ_FRAMEBUFFER,null),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||N.isRenderTargetTexture||Ce.has(N)){let We=Ce.get(N),dt=Ce.get(R);re.bindFramebuffer(F.READ_FRAMEBUFFER,D),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,P);for(let tn=0;tn<Ie;tn++)Tn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.__webglTexture,Z,mt+tn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,We.__webglTexture,Z),Ne?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dt.__webglTexture,ye,Et+tn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,ye),Z!==0?F.blitFramebuffer(Xe,st,Xe+Te,st+Re,Ve,nt,Ve+Te,nt+Re,F.COLOR_BUFFER_BIT,F.NEAREST):Ne?F.copyTexSubImage3D(Ge,ye,Ve,nt,Et+tn,Xe,st,Te,Re):F.copyTexSubImage2D(Ge,ye,Ve,nt,Xe,st,Te,Re);re.bindFramebuffer(F.READ_FRAMEBUFFER,null),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ne?N.isDataTexture||N.isData3DTexture?F.texSubImage3D(Ge,ye,Ve,nt,Et,Te,Re,Ie,It,Ct,At.data):R.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,ye,Ve,nt,Et,At.width,At.height,Ie,It,At.data):F.texSubImage3D(Ge,ye,Ve,nt,Et,Te,Re,Ie,It,Ct,At):N.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ye,Ve,nt,Te,Re,It,Ct,At.data):N.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ye,Ve,nt,At.width,At.height,It,At.data):F.texSubImage2D(F.TEXTURE_2D,ye,Ve,nt,Te,Re,It,Ct,At);re.pixelStorei(F.UNPACK_ROW_LENGTH,en),re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Mt),re.pixelStorei(F.UNPACK_SKIP_PIXELS,ai),re.pixelStorei(F.UNPACK_SKIP_ROWS,Zt),re.pixelStorei(F.UNPACK_SKIP_IMAGES,Ji),ye===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&F.generateMipmap(Ge),re.unbindTexture()},this.initRenderTarget=function(N){Ce.get(N).__webglFramebuffer===void 0&&Ue.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Ue.setTextureCube(N,0):N.isData3DTexture?Ue.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Ue.setTexture2DArray(N,0):Ue.setTexture2D(N,0),re.unbindTexture()},this.resetState=function(){X=0,j=0,W=null,re.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var fo={calle:["Ropa_","Calle"],deporte:["Depor_","Deportiva"],urbano:["Urba_","Sudadera"],vestido:["Vest_","Vestido"]},e_=/^Urba_(Medias|Botas)$/,t_={calle:null,deporte:1,urbano:0,vestido:1},wd=i=>i==="urbano"||i==="vestido",wl={value:new ft(0,0,0,0)},Vp=i=>{let e=i.material;if(/Falda/.test(i.name))return n_(i);!/Medias/.test(i.name)||e.userData.detras||(e.userData.detras="detras",e.onBeforeCompile=t=>{t.uniforms.asi=wl,t.vertexShader=`uniform vec4 asi;
`+t.vertexShader.replace("#include <project_vertex>",`if(asi.w>0.&&position.y>.68&&transformed.z<asi.z)transformed.y=max(transformed.y,asi.x+.002);
#include <project_vertex>
    {float dt=.02*smoothstep(.62,.72,position.y), dl=max(length(mvPosition.xyz),.05); vec4 dq=projectionMatrix*vec4(mvPosition.xyz*(1.+dt/dl),1.); gl_Position.z=dq.z/dq.w*gl_Position.w;}`),t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    {float bo=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.); reflectedLight.indirectDiffuse+=(irradiance*.032+diffuseColor.rgb*irradiance*.4)*bo*bo*bo;}`)},e.customProgramCacheKey=()=>"detras",e.needsUpdate=!0)},uo=()=>new O,n_=i=>{let e=i.material;if(e.userData.detras)return;e.userData.detras="posa";let t={pa:{value:uo()},pb:{value:uo()},pc:{value:uo()},pd:{value:uo()},cu:{value:0}},n=["LeftUpLeg","LeftLeg","RightUpLeg","RightLeg"].map(r=>i.skeleton?.bones.find(o=>o.name===r)),a=new tt,s=uo();n.every(Boolean)&&(i.onBeforeRender=()=>{a.copy(i.matrixWorld).invert(),[t.pa,t.pb,t.pc,t.pd].forEach((o,c)=>o.value.setFromMatrixPosition(n[c].matrixWorld).applyMatrix4(a));let r=(o,c)=>1+s.subVectors(c.value,o.value).normalize().y;t.cu.value=Kt.smoothstep(Math.min(r(t.pa,t.pb),r(t.pc,t.pd)),.35,.85)}),e.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.uniforms.asi=wl,r.vertexShader=`uniform vec4 asi; uniform vec3 pa,pb,pc,pd; uniform float cu;
vec4 muslo(vec3 p,vec3 a,vec3 b){vec3 e=b-a; float t=clamp(dot(p-a,e)/dot(e,e),0.,1.15); vec3 f=vec3(0.,1.,0.)-e*(e.y/dot(e,e)); vec3 q=p-a-e*t-f/max(length(f),.2)*.018*sin(3.14*min(t,1.)); float l=max(length(q),1e-4); return vec4(q/l,l-mix(.112,.074,smoothstep(.4,1.,t)));}
`+r.vertexShader.replace("#include <project_vertex>",`float am=cu*smoothstep(.86,.71,position.y); if(am>0.){vec4 A=muslo(transformed,pa,pb), B=muslo(transformed,pc,pd); float h=clamp(.5+.5*(B.w-A.w)/.09,0.,1.), d=mix(B.w,A.w,h)-.09*h*(1.-h), g=.010, n=d>g?g+(d-g)*.28:g*exp((d-g)/g); vec3 di=mix(B.xyz,A.xyz,h); transformed+=di/max(length(di),.35)*(n-d)*am; transformed.y-=.062*am*smoothstep(.25,.8,di.y/max(length(di),1e-3))*4.*h*(1.-h);}
if(asi.w>0.){float cae=max(smoothstep(asi.z+.012,asi.z+.075,transformed.z),smoothstep(-asi.y+.012,-asi.y+.075,-transformed.z)), to=asi.x+.003-cae*.05, dy=transformed.y-to; transformed.y=mix(transformed.y,dy<0.?to+.012*exp(dy/.06):transformed.y+.012*exp(-dy/.012),asi.w);}
#include <project_vertex>`)},e.customProgramCacheKey=()=>"posa",e.needsUpdate=!0};function Gp(i){let e={calle:[],deporte:[],urbano:[],vestido:[]},t=u=>{let y=n(u);y&&e[y].push(u),e_.test(u.name)&&e.vestido.push(u)},n=u=>Object.keys(e).find(y=>u.name.startsWith(fo[y][0])),a=[];i.traverse(u=>{t(u);let y=u.isMesh&&u.geometry.userData;y&&(y.sinTapar??y.urbano)!==void 0&&a.push(u.geometry)});let s="calle",r=!1,o=.195,c=new Map,l=u=>{let y=u.userData,m=u.index,x=u.attributes.position,b=[];for(let _=0;_<m.count;_+=3){let v=[m.getX(_),m.getX(_+1),m.getX(_+2)];(_<y.urbano||v.some(S=>x.getY(S)<o))&&b.push(...v)}return new ia(b,1)},h=()=>{for(let u in e)e[u].forEach(y=>y.visible=e[s].includes(y)&&!(r&&/_(Zapatillas|Botas)$/.test(y.name)));return a.forEach(u=>{let y=u.userData;if(c.has(u)&&(u.setIndex(c.get(u)),c.delete(u)),r&&s==="urbano"){let m=l(u);c.set(u,u.index),u.setIndex(m)}y.corte=r&&s==="urbano"?null:t_[s],u.setDrawRange(0,y.corte===null?1/0:y.corte?r?y.descalza??y.sinTapar:y.sinTapar:y.urbano)}),s},d=u=>!!e[u]?.some(y=>y.name.startsWith(fo[u][0])),f=u=>(s=d(u)?u:"calle",h()),p=u=>{r=u,h()};return[...e.urbano,...e.vestido].forEach(Vp),f("calle"),{pon:f,descalza:p,asiento(u,y=1){u&&y?wl.value.set(u[0]-.004,u[1]-.02,u[1]+.4,y):wl.value.w=0},suma(u){u.forEach(y=>{t(y),Vp(y)}),h()},tiene:d,get cual(){return s},get hay(){return e.deporte.length>0}}}var Rl={original:{nombre:"Original",ve:["#5b5e40","#7d1238","#731636","#26523c","#6a4b93","#24463a","#222c54","#b08a4c"]},oceano:{nombre:"Oc\xE9ano",tela:"#2c4a6e",pelo:"#9c917a",venda:"#c98f2c",lazo:"#c98f2c",cuero:"#1b2331",sandalia:"#1b2331",cam:"#1b4679",cam2:"#d99a2b",malla:"#141b2b",malla2:"#d99a2b",zapa:"#23507f",zapa2:"#d99a2b",sud:"#2b5a8f",ves:"#17606b",cin:"#d99a2b",falda:"#b98425",media:"#131a29",bota:"#1c2536"},rosa:{nombre:"Rosa",tela:"#b86379",pelo:"#c39a98",venda:"#573087",lazo:"#573087",cuero:null,sandalia:null,cam:"#b04f70",cam2:"#532c80",malla:"#1d1730",malla2:"#d0668a",zapa:"#532c80",zapa2:"#d0668a",sud:"#c06a86",ves:"#a84c68",cin:"#d9b27c",falda:"#4a2a72",media:"#1d1730",bota:null},canela:{nombre:"Canela",tela:"#7d4c2b",pelo:"#ab8354",venda:"#ae431f",lazo:"#ae431f",cuero:"#3f2417",sandalia:"#4a2a1a",cam:"#9c4018",cam2:"#4a2a1a",malla:"#33201a",malla2:"#cf7a35",zapa:"#74401f",zapa2:"#cf7a35",sud:"#a8562a",ves:"#7a3a1e",cin:"#cf9a4a",falda:"#4d2d1c",media:"#2a1b16",bota:"#4a2917"},violeta:{nombre:"Violeta",tela:"#45346b",pelo:"#6a5a92",venda:"#16756a",lazo:"#16756a",cuero:null,sandalia:null,cam:"#432a74",cam2:"#1a8276",malla:"#191430",malla2:"#1f9385",zapa:"#1a7d71",zapa2:"#6b4bb0",sud:"#1c7c70",ves:"#3f2a70",cin:"#1f9385",falda:"#432a74",media:"#171229",bota:null},carbon:{nombre:"Carb\xF3n",tela:"#2b2d33",pelo:"#6f727a",venda:"#a81f36",lazo:"#a81f36",cuero:null,sandalia:null,cam:"#292b31",cam2:"#a81f36",malla:null,malla2:"#a81f36",zapa:"#3a3d45",zapa2:"#b8243c",sud:"#34373e",ves:"#26282e",cin:"#b8243c",falda:"#9c1d33",media:null,bota:null}},i_={Ropa_Chaqueta:{T:["tela",.106]},Ropa_Chaqueta_pelo:{T:["pelo",.078]},Ropa_Chaqueta_forro:{T:["pelo",.078]},Ropa_Vendas:{T:["venda",.12]},Ropa_Lazo:{T:["lazo",.078]},Ropa_Top:{T:["cuero",.0138]},Ropa_Pantalon:{T:["cuero",.0131]},Ropa_Sandalias:{T:["sandalia",.0174]},Depor_Camiseta:{R:["cam",.0458],V:["cam2",.0498]},Depor_Mallas:{V:["malla2",.0782],O:["malla",.0112]},Depor_Zapatillas:{R:["zapa2",.0693],V:["zapa",.0688]},Urba_Sudadera:{R:["sud",.095]},Urba_Falda:{T:["falda",.047]},Urba_Medias:{T:["media",.0116]},Urba_Botas:{O:["bota",.0108]},Vest_Talle:{R:["cin",.28],V:["ves",.028]},Vest_Falda:{T:["ves",.024]},Vest_Lazo:{T:["cin",.27]}},a_=i=>i.r*.2126+i.g*.7152+i.b*.0722,s_=`{float L=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)), M=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)), N=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)), sat=smoothstep(.36,.62,(M-N)/(M+1e-4)), ro=smoothstep(.0,.3,(diffuseColor.r-diffuseColor.g)/(M+1e-4)), os=(1.-sat)*(1.-smoothstep(.05,.16,L));
  vec3 q=diffuseColor.rgb; float kT=tnE[0].y,kR=tnE[1].y*sat*ro,kV=tnE[2].y*sat*(1.-ro),kO=tnE[3].y*os;
  #define TN(i,k) if(k>0.){float z=L/tnE[i].z; q=mix(q,min(tnC[i]*pow(max(z,1e-3),tnE[i].x),vec3(.92)),k);}
  TN(0,kT) TN(1,kR) TN(2,kV) TN(3,kO) diffuseColor.rgb=q;}`;function Wp({raiz:i,boton:e,tr:t}){let n=[],a=new Set,s="original";try{let S=localStorage.getItem("dise-color");Rl[S]&&(s=S)}catch{}let r=()=>{i.traverse(S=>{let M=S.isMesh&&i_[S.name];if(!M||a.has(S.material))return;let g=S.material,E=[0,1,2,3].map(()=>new He(0)),w=[0,1,2,3].map(()=>new O(1,0,1));a.add(g),n.push({D:M,C:E,E:w});let I=g.onBeforeCompile,C=g.userData.detras||"";g.onBeforeCompile=(L,U)=>{I?.call(g,L,U),L.uniforms.tnC={value:E},L.uniforms.tnE={value:w},L.fragmentShader=`uniform vec3 tnC[4]; uniform vec3 tnE[4];
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s_)},g.customProgramCacheKey=()=>"tinte"+C,g.needsUpdate=!0}),o()},o=()=>n.forEach(({D:S,C:M,E:g})=>["T","R","V","O"].forEach((E,w)=>{let I=S[E]&&Rl[s][S[E][0]];g[w].y=I?1:0,I&&(M[w].set(I),g[w].z=S[E][1],g[w].x=1/(1+.22*Math.max(0,Math.log2(a_(M[w])/S[E][1]))))})),c=(S,M=t.cual)=>{let g=Rl[S];return g.ve?g.ve.slice(...{calle:[0,2],deporte:[2,4],urbano:[4,6],vestido:[6,8]}[M]):M==="calle"?[g.tela,g.venda]:M==="deporte"?[g.cam,g.cam2]:M==="vestido"?[g.ves,g.cin]:[g.sud,g.falda]},l=(S,M)=>{let[g,E]=c(M);S.style.background=`linear-gradient(135deg,${g} 50%,${E} 50%)`},h=(S,M={})=>Object.assign(document.createElement(S),M),d=h("div",{id:"paleta",hidden:!0}),f=(S,M)=>{let g=h("div",{className:S});return g.setAttribute("role","group"),g.setAttribute("aria-label",M),d.append(g),g},p=f("trajes","Conjunto"),u=f("tonos","Colores de la ropa");e.after(d),e.prepend(h("i")),e.setAttribute("aria-expanded",!1);let y=Object.entries(fo).map(([S,[,M]])=>{let g=h("button",{textContent:M});return g.onclick=()=>b(S),p.append(g),[S,g]}),m=Object.entries(Rl).map(([S,M])=>{let g=h("button",{title:M.nombre}),E=h("i");return g.append(E),g.setAttribute("aria-label",M.nombre),g.onclick=()=>_(S),u.append(g),[S,g,E]}),x=()=>{l(e.firstChild,s),m.forEach(([S,M,g])=>{l(g,S),M.setAttribute("aria-pressed",S===s)}),y.forEach(([S,M])=>M.setAttribute("aria-pressed",S===t.cual))},b=async S=>{let M=y.find(w=>w[0]===S)[1],g=fo[S][1],E=t.tiene(S)?0:setTimeout(()=>M.textContent="Cargando\u2026",250);M.setAttribute("aria-busy",!0);try{await t.pon(S,()=>{clearTimeout(E),M.textContent=g})}catch(w){console.error(w),M.textContent="Sin conexi\xF3n",setTimeout(()=>M.textContent=g,2500)}clearTimeout(E),M.removeAttribute("aria-busy"),x()},_=S=>{s=S;try{localStorage.setItem("dise-color",S)}catch{}o(),x()},v=S=>{S&&t.prepara(),d.hidden=!S,e.setAttribute("aria-expanded",S)};return e.onclick=()=>v(d.hidden),addEventListener("pointerdown",S=>{!d.hidden&&!d.contains(S.target)&&!e.contains(S.target)&&v(!1)}),addEventListener("keydown",S=>{S.key==="Escape"&&!d.hidden&&(v(!1),e.focus())}),r(),x(),e.hidden=!1,{viste:r,pinta:x,prepara:()=>t.prepara(),pon:_,tono:l,ponTraje:b,tintas:S=>c(s,S),get cual(){return s}}}var jp=()=>{"serviceWorker"in navigator&&navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(i=>console.warn("sin copia local",i.message))};function Xp(i){let e=["Sonrisa","Enojo","Sorpresa"],t={Sonrisa:0,Enojo:0,Sorpresa:0},n={...t},a=[];i.traverse(r=>{r.isMesh&&r.morphTargetDictionary&&"Sonrisa"in r.morphTargetDictionary&&a.push(r)});let s=()=>a.forEach(r=>{let o=r.morphTargetDictionary,c=r.morphTargetInfluences,l=1-(c[o.Blink]||0);e.forEach(h=>{c[o[h]]=t[h],h+"_Ojos"in o&&(c[o[h+"_Ojos"]]=t[h]*l)})});return{hay:a.length>0,pon(r,o=1,c){e.forEach(l=>{n[l]=r&&r.trim===void 0?r[l]||0:l===r?o:0,c&&(t[l]=n[l])}),s()},paso(r){e.forEach(o=>{t[o]+=(n[o]-t[o])*(1-Math.exp(-r*9)),Math.abs(n[o]-t[o])<.001&&(t[o]=n[o])}),s()}}}var r_=.21,o_=.285,Rd=(i,e,t)=>Kt.smoothstep(i,e,t);function qp(i){let e=f=>i.getObjectByName(f),t=e("Hips"),n=[1,-1].map(f=>({s:f,b:e((f>0?"Left":"Right")+"Arm"),m:e((f>0?"Left":"Right")+"Hand"),q:new xt,puesto:!1,g:0})),a=new O,s=new O,r=new O,o=new O,c=new xt,l=new xt;return{suelta:()=>n.forEach(f=>{f.puesto&&(f.b.quaternion.copy(f.q),f.puesto=!1)}),abre:(f,p,u=0)=>{i.getWorldQuaternion(l);let y=l.clone().invert();t.getWorldPosition(s);for(let m of n){let x=0;if(p){m.m.getWorldPosition(a),m.b.getWorldPosition(r);let _=a.distanceTo(r);a.sub(s).applyQuaternion(y);let v=a.x*m.s,S=Rd(-a.y,-.1,.02)*(1-Rd(Math.abs(a.z),.16,.3))*Rd(v,.04,.14);x=Math.min(r_,Math.max(0,o_-v)/_)*S}m.g+=(x-m.g)*(1-Math.exp(-f*9));let b=Math.max(m.g,u);b<1e-4||(m.q.copy(m.b.quaternion),m.puesto=!0,o.set(0,0,1).applyQuaternion(l),m.b.parent.getWorldQuaternion(c).invert(),o.applyQuaternion(c),m.b.quaternion.premultiply(c.setFromAxisAngle(o,b*m.s)))}}}}var Yp=new ft,fa=(i=()=>{})=>new Promise(e=>{let t=!1,n=a=>{if(!t){if(t=!0,a)try{i()}catch(s){console.warn(s)}e()}};requestAnimationFrame(()=>n(!0)),setTimeout(()=>n(!1),400)});async function Kp({R:i,s:e,c:t,raiz:n,P:a}){let s=new Set;a.forEach(r=>Object.values(r.material).forEach(o=>{o?.isTexture&&s.add(o)}));for(let r of s)await fa(()=>i.initTexture(r));await Promise.race([Promise.all(a.map(r=>i.compileAsync(r,t,e).catch(()=>{}))),new Promise(r=>setTimeout(r,2500))]);for(let r of a)await fa(()=>{let o=[],c=i.getScissorTest();n.traverse(l=>{l.isMesh&&(o.push([l,l.visible]),l.visible=l===r)}),i.setScissorTest(!0),i.getScissor(Yp),i.setScissor(0,0,1,1);try{i.render(e,t)}finally{o.forEach(([l,h])=>l.visible=h),i.setScissor(Yp),i.setScissorTest(c)}})}var Id=1,Ws=110,Jp=1.5,c_=i=>i*i*i*(i*(i*6-15)+10);function Zp(i,{suena:e}={}){let t=new Float32Array(Ws*4),n=new Float32Array(Ws*3),a=new it(new Float32Array(Ws*3),3),s=1234567,r=()=>(s=s*16807%2147483647)/2147483647;for(let b=0;b<Ws;b++){let _=b%3===0;t.set([r()*6.2832,.26+r()*.24,_?1.05+r()*.6:r()*1.55,_?.42+r()*.14:r()*.42],b*4),n.set([r()*.7+.55,r()*6.28,_?-1:1],b*3)}let o=new vt;o.setAttribute("position",new wt(new Float32Array(Ws*3),3)),o.setAttribute("a",new wt(t,4)),o.setAttribute("b",new wt(n,3)),o.setAttribute("col",a);let c={t:{value:0},alto:{value:800}},l=new rn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:c,vertexShader:`attribute vec4 a; attribute vec3 b, col; uniform float t, alto; varying vec3 vC; varying float vA, vG;
      void main(){float u=(t-a.w)/${(Jp-.58).toFixed(2)}, q=clamp(u,0.,1.), g=a.x+5.2*q*(1.-.4*q), r=a.y+.34*sqrt(q); vec3 p=vec3(sin(g)*r,a.z+(b.z>0.?.42*q:-.75*q*q),cos(g)*r);
        vA=u<=0.||u>=1.?0.:smoothstep(0.,.12,q)*(1.-smoothstep(.6,1.,q))*(.75+.25*sin(t*17.+b.y)); vC=col; vG=b.y+t*2.; vec4 v=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=vA>0.?.098*b.x*(.55+.45*vA)*alto*projectionMatrix[1][1]*.5/-v.z:0.;}`,fragmentShader:`varying vec3 vC; varying float vA, vG;
      void main(){vec2 p=gl_PointCoord*2.-1.; float c=cos(vG*.4), s=sin(vG*.4); p=mat2(c,-s,s,c)*p; vec2 q=abs(p); float e=pow(q.x+1e-4,.66)+pow(q.y+1e-4,.66); float k=1.-smoothstep(.86,1.,e); if(k<=.01)discard; gl_FragColor=vec4(mix(vC,vec3(1.),smoothstep(.75,.2,e)*.75),k*vA);
        #include <colorspace_fragment>
      }`}),h=new Zn(o,l),d=new me;h.frustumCulled=!1,h.visible=!1,h.renderOrder=5,h.name="Destellos",h.onBeforeRender=b=>{let _=b.getRenderTarget();c.alto.value=_?_.height:b.getDrawingBufferSize(d).y},i.add(h);let f=b=>{let _=[...b,"#fff4d6","#e8b84a"].map(v=>new He(v));for(let v=0;v<Ws;v++)_[v%_.length].toArray(a.array,v*3);a.needsUpdate=!0},p=-1,u=!1,y=null,m=0,x={ang:0,d:0,alza:0,brazos:0,grupo:h,get activa(){return p>=0},get gira(){return u&&p>=0&&p<Id},da(b,_,v=!1){return new Promise((S,M)=>{let g=()=>{try{b(),S()}catch(E){M(E)}};if(f(_),p>=0&&y){let E=y;y=()=>{E(),g()};return}if(p>=0&&u&&p<Id){g();return}p=0,m=0,u=!v,y=g,h.visible=!0,e?.()})},ya(){if(y){let b=y;y=null,b()}p=-1,x.ang=x.d=x.alza=x.brazos=0,h.visible=!1},paso(b){if(p<0){x.d=0;return}p+=Math.min(b,.05);let _=Math.min(1,p/Id),v=u?6.28318*c_(_):0;x.d=v-m,m=v,x.ang=_<1?v:0;let S=u?Math.sin(Math.PI*_):0;if(x.alza=.085*S*S,x.brazos=.55*S*S,c.t.value=p,y&&_>=.5){let M=y;y=null,M()}p>=Jp&&x.ya()}};return x}var $p={Ropa_Sandalias:[.5,.22],Ropa_Pantalon:[.75,.16],Depor_Zapatillas:[.62,.3],Depor_Mallas:[.55,.3],Urba_Botas:[.7,.24],Urba_Medias:[.6,.3],Cuerpo:[.86,.2],Unas:[.95,.1]};function Qp(i,e){let t={hasta:{value:new me},cant:{value:new me},gotea:{value:new me},y0:{value:e}},n=new Set,a=()=>i.traverse(r=>{if(!r.isMesh)return;let o=Object.keys($p).find(d=>r.name.startsWith(d)||r.parent?.name.startsWith(d));if(!o||n.has(r.material))return;let c=r.material,l=c.onBeforeCompile,h=c.customProgramCacheKey();n.add(c),c.onBeforeCompile=(d,f)=>{l?.call(c,d,f),Object.assign(d.uniforms,{mjHasta:t.hasta,mjCant:t.cant,mjGotea:t.gotea,mjY:t.y0,mjTono:{value:new me(...$p[o])}}),d.vertexShader=`varying vec3 vMj;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMj=position;`),d.fragmentShader=`varying vec3 vMj; uniform vec2 mjHasta,mjCant,mjGotea,mjTono; uniform float mjY;
        float mjA(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
        float mjR(vec3 p){vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(mjA(i),mjA(i+vec3(1,0,0)),f.x),mix(mjA(i+vec3(0,1,0)),mjA(i+vec3(1,1,0)),f.x),f.y),mix(mix(mjA(i+vec3(0,0,1)),mjA(i+vec3(1,0,1)),f.x),mix(mjA(i+vec3(0,1,1)),mjA(i+vec3(1,1,1)),f.x),f.y),f.z);}
        float mjW(){vec2 l=vMj.x>0.?vec2(1,0):vec2(0,1); float h=vMj.y-mjY, a=dot(mjHasta,l)+.022*(mjR(vMj*55.)-.5)+.03*(mjR(vMj*17.)-.5); float w=(1.-smoothstep(a-.012,a+.004,h))*dot(mjCant,l);
          float g=dot(mjGotea,l); if(g>.01&&h<.62){vec3 q=vMj*85.; float n=mjA(floor(q)+3.), d=length(fract(q)-.5); w=max(w,(1.-smoothstep(.22,.42,d))*step(1.-.34*g*(1.-h/.62),n)*min(1.,g*1.6));} return w;}
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float mjw=mjW(); diffuseColor.rgb*=mix(1.,mjTono.x,mjw);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,min(roughnessFactor,mjTono.y),mjw);`)},c.customProgramCacheKey=()=>"mojado"+h,c.needsUpdate=!0});a();let s=["x","y"];return{viste:a,moja(r,o){let c=s[r];o<=0||(t.hasta.value[c]=Math.max(t.hasta.value[c]*(t.cant.value[c]>.03?1:0),o+.012),t.cant.value[c]=1)},salpica(r,o){t.gotea.value[s[r]]=Math.min(1,t.gotea.value[s[r]]+o)},paso(r,o){for(let[c,l]of s.entries())o[c]||(t.cant.value[l]*=Math.exp(-r/14)),t.gotea.value[l]*=Math.exp(-r/16)},get estado(){return[t.hasta.value.toArray(),t.cant.value.toArray(),t.gotea.value.toArray()]}}}var Wt=160,Ot=1.12,Hi=Ot+.04,_i=2*Hi/Wt,l_=.075,h_=.8,Nd=1/120,Il=.03;function d_(){let i=new Float32Array(Wt*Wt),e=new Float32Array(Wt*Wt),t=d=>(d+.5)*_i-Hi,n,a,s,r=0,o=(d=null)=>{let f=[],p=[],u=[],y=(x,b)=>d&&x>d.x0&&x<d.x1&&b>d.z0&&b<d.z1,m=(x,b)=>x>=0&&b>=0&&x<Wt&&b<Wt&&Math.hypot(t(x),t(b))<Ot&&!y(t(x),t(b));for(let x=0;x<Wt;x++)for(let b=0;b<Wt;b++){let _=x*Wt+b;if(m(b,x)){f.push(_);for(let[v,S]of[[1,0],[-1,0],[0,1],[0,-1]])p.push(m(b+v,x+S)?_+S*Wt+v:_)}else if(y(t(b),t(x))){let v=null;for(let S=1;S<4&&!v;S++)for(let[M,g]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]])if(m(b+M*S,x+g*S)){v=[b+M*S,x+g*S];break}v&&u.push(_,v[1]*Wt+v[0]),i[_]=e[_]=0}else{let v=Math.hypot(t(b),t(x));if(v<Ot+3*_i){let S=(Ot-1.5*_i)/v,M=Math.floor((t(b)*S+Hi)/_i),g=Math.floor((t(x)*S+Hi)/_i);u.push(_,g*Wt+M)}}}n=Int32Array.from(f),a=Int32Array.from(p),s=Int32Array.from(u)};o();let c=(h_*Nd/_i)**2;return{u:i,v:e,suma:(d,f,p,u)=>{if(Math.hypot(d,f)>Ot+p*2)return;r=1;let y=Math.ceil(2.5*p/_i),m=Math.floor((d+Hi)/_i),x=Math.floor((f+Hi)/_i);for(let b=Math.max(0,x-y);b<=Math.min(Wt-1,x+y);b++)for(let _=Math.max(0,m-y);_<=Math.min(Wt-1,m+y);_++)i[b*Wt+_]+=u*Math.exp(-((t(_)-d)**2+(t(b)-f)**2)/(p*p))},paso:()=>{let d=0;for(let p=0,u=0;p<n.length;p++,u+=4){let y=n[p],m=i[a[u]]+i[a[u+1]]+i[a[u+2]]+i[a[u+3]]-4*i[y];e[y]=(e[y]+m*c)*.9925}for(let p=0;p<n.length;p++){let u=n[p],y=i[u]+e[u];(y>Il||y<-Il)&&(y=y>0?Il:-Il,e[u]=0),i[u]=y,d+=y}d/=n.length;let f=0;for(let p=0;p<n.length;p++){let u=n[p],y=i[u]-=d,m=e[u]*20;f=Math.max(f,y<0?-y:y,m<0?-m:m)}r=f;for(let p=0;p<s.length;p+=2)i[s[p]]=i[s[p+1]]},N:Wt,arma:o,get ola(){return r},quieta(){r=0,i.fill(0),e.fill(0)}}}var em="float brisa(vec2 p,float t){return sin(p.x*9.+p.y*4.+t*1.3)+sin(p.y*11.-p.x*5.-t*1.1)+.6*sin(p.x*17.+p.y*13.+t*1.9)+.6*sin(p.x*-15.+p.y*19.+t*1.7);}",Cd=`uniform sampler2D tAlt; const float LADO=${(2*Hi).toFixed(4)}, H=${_i.toFixed(5)}; float alt(vec2 p){return texture2D(tAlt,p/LADO+.5).r;}`;function tm({R:i,s:e,c:t,m:n,suelo:a,quita:s,fondo:r,sinReflejo:o,tope:c=900,malla:l=128,salto:h=1}){let d=a.position.y,f=d+l_,p=new Gt,u=d_(),y=new Uint16Array(Wt*Wt),m=new aa(y,Wt,Wt,Bs,En);m.minFilter=m.magFilter=zt,m.needsUpdate=!0,p.visible=!1,e.add(p);let x={tAlt:{value:m},t:{value:0},tFondo:{value:null},tRef:{value:null},mRef:{value:new tt},res:{value:new me},cielo:{value:new He},luz:{value:new O(-1.6,3,2.6).normalize()}},b=new _t(new Br([[Ot,0],[Ot,.088],[Ot+.008,.096],[Ot+.052,.096],[Ot+.062,.088],[Ot+.066,0]].map(F=>new me(...F)),128),new Yt({color:"#dfe0d2",roughness:.75,side:Lt}));b.position.y=d,b.receiveShadow=!0,p.add(b);let _=new _t(new Oa(Ot+.004,96),new rn({uniforms:x,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p; void main(){vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 p; uniform float t; ${Cd} ${em}
      float red(vec2 q){float o=0.; for(int i=0;i<3;i++){q+=.45*vec2(sin(q.y*1.7+t*.9),cos(q.x*1.5-t*.7)); q=mat2(.8,.6,-.6,.8)*q*1.3; o+=pow(1.-abs(sin(q.x)*cos(q.y)),6.);} return o/3.;}
      void main(){float e=H*1.5, l=(alt(p+vec2(e,0))+alt(p-vec2(e,0))+alt(p+vec2(0,e))+alt(p-vec2(0,e))-4.*alt(p))/(e*e);
        float r=length(p)/${Ot.toFixed(2)}; vec3 k=mix(vec3(.50,.79,.76),vec3(.27,.60,.60),smoothstep(.1,1.,r));
        k+=vec3(.30,.32,.27)*red(p*7.)+vec3(.9,1.,.92)*clamp(-l*.035,-.12,.42); gl_FragColor=vec4(k,1.);}`}));_.rotation.x=-Math.PI/2,_.position.y=d-.001,_.renderOrder=-1,p.add(_);let v=new _t(new ui(2*Hi,2*Hi,l,l).rotateX(-Math.PI/2),new rn({uniforms:x,transparent:!0,depthWrite:!1,blending:Bi,vertexShader:`varying vec3 w; uniform mat4 mRef; varying vec4 q; ${Cd} void main(){w=(modelMatrix*vec4(position,1.)).xyz; q=mRef*vec4(w,1.); w.y+=alt(w.xz); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 w; varying vec4 q; uniform float t; uniform sampler2D tFondo,tRef; uniform vec2 res; uniform vec3 cielo,luz; ${Cd} ${em}
      void main(){vec2 p=w.xz; float r=length(p); if(r>${(Ot+.002).toFixed(3)})discard; float e=H;
        vec2 d=vec2(alt(p+vec2(e,0))-alt(p-vec2(e,0)),alt(p+vec2(0,e))-alt(p-vec2(0,e)))/(2.*e);
        d+=.0045*vec2(brisa(p+vec2(.02,0),t)-brisa(p,t),brisa(p+vec2(0,.02),t)-brisa(p,t))/.02*.35;
        vec3 n=normalize(vec3(-d.x,1.,-d.y)), V=normalize(cameraPosition-w); float L=length(cameraPosition-w), nv=clamp(dot(n,V),0.,1.), F=.02+.98*pow(1.-nv,5.);
        vec3 nw=(viewMatrix*vec4(n-vec3(0,1,0),0.)).xyz; vec2 sc=gl_FragCoord.xy/res;
        vec4 f=texture2D(tFondo,sc+nw.xy*vec2(res.y/res.x,1.)*.16/L);
        vec3 agua=mix(f.rgb,vec3(.33,.66,.65),.07+.13*(1.-nv));
        vec2 qr=q.xy/q.w+nw.xy*.09; vec4 b=texture2D(tRef,qr); vec3 cu=b.rgb/max(b.a,.001);
        #ifdef TONE_MAPPING
          cu=toneMapping(cu);
        #endif
        cu=linearToOutputTexel(vec4(cu,1.)).rgb; vec3 re=mix(mix(cielo,vec3(1.),.35),cu,clamp(b.a,0.,1.));
        vec3 o=mix(agua,re,clamp(F*mix(.6,1.1,b.a)+.02,0.,.8)); float br=pow(max(dot(n,normalize(V+luz)),0.),260.);
        o+=vec3(.9,1.,1.)*clamp(dot(d,vec2(.55,-.8))*.75,-.2,.4); o+=br*.9+clamp(alt(p)*6.,-.05,.14); o*=1.-.25*smoothstep(${(Ot-.03).toFixed(3)},${Ot.toFixed(3)},r); gl_FragColor=vec4(o,1.);}`}));v.position.y=f,v.renderOrder=5,v.frustumCulled=!1,p.add(v);let S=null,M=new me;v.onBeforeRender=F=>{F.getDrawingBufferSize(M),(!S||S.image.width!==M.x||S.image.height!==M.y)&&(S?.dispose(),S=new Tr(M.x,M.y),S.minFilter=S.magFilter=zt,x.tFondo.value=S,x.res.value.copy(M)),F.copyFramebufferToTexture(S)};let g=new xn(16,16,{type:En,samples:matchMedia("(pointer:coarse)").matches?0:4}),E=new Vt,w=new Cn,I=new ft,C=new ft,L=new O,U=new O,D=new He,P=new hi,X=new tt,j=new dn(new O(0,f,0),Ot),W=matchMedia("(pointer:coarse)").matches,Q=0,z=W?2:h,ne=c;x.tRef.value=g.texture;let oe=()=>{if(t.updateMatrixWorld(),t.position.y<f+.01||!P.setFromProjectionMatrix(X.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)).intersectsSphere(j)||Q++%z)return;i.getDrawingBufferSize(M);let F=Math.min(1,ne/Math.max(M.x,M.y)),ie=Math.max(1,Math.round(M.x*F)),Le=Math.max(1,Math.round(M.y*F));(g.width!==ie||g.height!==Le)&&g.setSize(ie,Le),E.position.copy(t.position),E.position.y=2*f-t.position.y,t.getWorldDirection(L),L.y*=-1,U.set(0,1,0).applyQuaternion(t.quaternion),U.y*=-1,E.up.copy(U).negate(),E.up.set(-U.x,-U.y,-U.z),E.lookAt(L.add(E.position)),E.projectionMatrix.copy(t.projectionMatrix),E.updateMatrixWorld(),x.mRef.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(E.projectionMatrix).multiply(E.matrixWorldInverse),w.set(U.set(0,1,0),-f+.004).applyMatrix4(E.matrixWorldInverse),I.set(w.normal.x,w.normal.y,w.normal.z,w.constant);let Ee=E.projectionMatrix.elements;C.set((Math.sign(I.x)+Ee[8])/Ee[0],(Math.sign(I.y)+Ee[9])/Ee[5],-1,(1+Ee[10])/Ee[14]),I.multiplyScalar(2/I.dot(C)),Ee[2]=I.x,Ee[6]=I.y,Ee[10]=I.z+1,Ee[14]=I.w,E.projectionMatrixInverse.copy(E.projectionMatrix).invert();let re=[p,...s,...o?.()||[]].map(Ue=>[Ue,Ue.visible]);re.forEach(Ue=>Ue[0].visible=!1);let $e=i.shadowMap.autoUpdate,Ce=i.getClearAlpha();i.getClearColor(D),i.shadowMap.autoUpdate=!1,i.setClearColor(0,0),i.setRenderTarget(g),i.clear(),i.render(e,E),i.setRenderTarget(null),i.setClearColor(D,Ce),i.shadowMap.autoUpdate=$e,re.forEach(Ue=>Ue[0].visible=Ue[1])},ge=320,Y=new yn(new di(1,1),new Yt({color:"#d9f1ee",roughness:.06,transparent:!0,opacity:.82,envMapIntensity:1.6}),ge),le=Array.from({length:ge},()=>({r:0,p:new O,v:new O})),be=new O(0,1,0),Me=new xt,Se=new O,Fe=new tt,rt=new O,Oe=0,je=null;Y.frustumCulled=!1,Y.renderOrder=6,Y.instanceMatrix.setUsage(rd),p.add(Y);let qe=(F,ie)=>F+Math.random()*(ie-F),se=(F,ie,Le,Ee,re,$e,Ce)=>{let Ue=le[Oe++%ge];Ue.r=Ce,Ue.p.set(F,ie,Le),Ue.v.set(Ee,re,$e)},de=(F,ie,Le,Ee,re=0,$e=0)=>{for(let Ce=0;Ce<Ee;Ce++){let Ue=qe(0,6.283),A=qe(.25,1)*Le;se(F+Math.cos(Ue)*.045,f+.01,ie+Math.sin(Ue)*.05,Math.cos(Ue)*A*.55+re*.3,qe(.5,1.15)*Le,Math.sin(Ue)*A*.55+$e*.3,qe(.0022,.0058)*(.7+.3*Math.min(Le,1.6)))}},he=F=>{le.forEach((ie,Le)=>{if(ie.r){ie.v.y-=9.8*F,ie.p.addScaledVector(ie.v,F);let Ee=Math.hypot(ie.p.x,ie.p.z),re=je&&ie.p.x>je.x0&&ie.p.x<je.x1&&ie.p.z>je.z0&&ie.p.z<je.z1;ie.v.y<0&&ie.p.y<(re?je.y:Ee<Ot?f:Ee<Ot+.066?d+.096:d)&&(Ee<Ot&&!re&&u.suma(ie.p.x,ie.p.z,.022,-ie.r*.55),Ee<Ot&&!re&&Math.random()<.3&&Ye.suena?.("gota"),ie.r=0)}if(ie.r){let Ee=ie.v.length();Me.setFromUnitVectors(be,rt.copy(ie.v).divideScalar(Ee||1)),Fe.compose(ie.p,Me,Se.set(ie.r*.9,ie.r*(1+Math.min(Ee*.35,1.3)),ie.r*.9))}else Fe.makeScale(0,0,0);Y.setMatrixAt(Le,Fe)}),Y.instanceMatrix.needsUpdate=!0};n.updateMatrixWorld(!0);let xe=[];for(let F of["Left","Right"]){let ie=n.getObjectByName(F+"Foot"),Le=n.getObjectByName(F+"ToeBase");if(!ie||!Le)continue;let Ee=ie.getWorldPosition(new O),re=Le.getWorldPosition(new O);for(let[$e,Ce,Ue,A,T,k]of[[ie,Ee.x,d+.02,Ee.z-.035,.045,.011],[Le,re.x,d+.02,re.z+.01,.05,.012],[ie,(Ee.x+re.x)/2,d+.03,(Ee.z+re.z)/2,.045,.009]])xe.push({h:$e,i:F==="Left"?0:1,l:$e.worldToLocal(new O(Ce,Ue,A)),r:T,q:k,alt:Ue-d,p:new O,o:new O,d:0,e:0,moja:0,nueva:!0})}let _e=F=>Kt.clamp((f+.02-F)/.055,0,1),Ze=0,Pe=Qp(n,d),Qe=[0,0],te=F=>{Qe[0]=Qe[1]=0;for(let ie of xe){ie.o.copy(ie.p),ie.h.localToWorld(ie.p.copy(ie.l)),ie.nueva&&(ie.o.copy(ie.p),ie.nueva=!1,ie.d=_e(ie.p.y)),ie.e=ie.d,ie.d=_e(ie.p.y);let Le=(ie.p.x-ie.o.x)/F,Ee=(ie.p.y-ie.o.y)/F,re=(ie.p.z-ie.o.z)/F;if(!(Math.hypot(ie.p.x,ie.p.z)>Ot)){if(ie.d>0){let Ce=f-(ie.p.y-ie.alt);Qe[ie.i]=1,Pe.moja(ie.i,Math.min(Ce,.3))}if(ie.o.y>f&&ie.p.y<=f){let Ce=Math.min(2.1,-Ee*.85+Math.hypot(Le,re)*.25);Ce>.3&&(de(ie.p.x,ie.p.z,Ce,Math.round(Ce*13),Le,re),Pe.salpica(ie.i,Ce*.22),Pe.salpica(1-ie.i,Ce*.12))}if(ie.o.y<=f&&ie.p.y>f){ie.moja=.9;let Ce=Math.min(1.3,Ee*.6);Ce>.3&&de(ie.p.x,ie.p.z,Ce,Math.round(Ce*7),Le,re)}ie.moja>0&&ie.p.y>f&&(ie.moja-=F,Math.random()<F*22*ie.moja&&se(ie.p.x+qe(-.03,.03),ie.p.y-.01,ie.p.z+qe(-.03,.03),Le*.4,Math.min(Ee*.4,.6),re*.4,qe(.002,.0042)))}}},Ye={nivel:f,ligera(F){z=Math.max(W?2:h,F>1?F:1),ne=Math.min(c,[900,800,560,400][F])},get puesta(){return p.visible},pon(F){F&&!p.visible&&(u.quieta(),le.forEach(ie=>ie.r=0),xe.forEach(ie=>ie.nueva=!0),Ze=0),p.visible=F},toca(F,ie){let Le=(f-F.origin.y)/F.direction.y;if(!p.visible||!(Le>0))return!1;let Ee=F.origin.x+F.direction.x*Le,re=F.origin.z+F.direction.z*Le;return Math.hypot(Ee,re)>Ot-.02?!1:(u.suma(Ee,re,ie?.05:.032,ie?-.02:-.0035),ie&&de(Ee,re,1.25,16),!0)},asiento(F){if(!!F!=!!je&&(je=F,u.arma(F),p.visible)){let ie=F||{x0:-.31,x1:.31,z0:-.7,z1:-.28};for(let Le=0;Le<=8;Le++){let Ee=Le/8,re=ie.x0+(ie.x1-ie.x0)*Ee,$e=ie.z0+(ie.z1-ie.z0)*Ee;for(let[Ce,Ue]of[[re,ie.z0-.03],[re,ie.z1+.03],[ie.x0-.03,$e],[ie.x1+.03,$e]])u.suma(Ce,Ue,.035,F?.0045:-.0045)}}},get mojado(){return Pe.estado},viste:Pe.viste,paso(F){if(!F)return;if(F=Math.min(F,.06),!p.visible){Pe.paso(F,[0,0]);return}x.t.value+=F,x.cielo.value.lerp(D.set(r()).convertLinearToSRGB(),1-Math.exp(-F*5)),te(F),Pe.paso(F,Qe),he(F),Ze+=F;let ie=Math.floor(Ze/Nd);Ze-=ie*Nd;let Le=u.ola>4e-5||Qe[0]||Qe[1];if(Le)for(let Ee=0;Ee<ie;Ee++){for(let re of xe){let $e=Ee/ie,Ce=(Ee+1)/ie,Ue=Kt.lerp,A=Ue(re.e,re.d,$e),T=Ue(re.e,re.d,Ce);A&&u.suma(Ue(re.o.x,re.p.x,$e),Ue(re.o.z,re.p.z,$e),re.r,re.q*A),T&&u.suma(Ue(re.o.x,re.p.x,Ce),Ue(re.o.z,re.p.z,Ce),re.r,-re.q*T)}u.paso()}if(ie&&Le){for(let Ee=0;Ee<y.length;Ee++)y[Ee]=Yr.toHalfFloat(u.u[Ee]);m.needsUpdate=!0}oe()}};return Ye}var ct=(...i)=>new O(...i),po=ct(0,1,0),pa=Kt.clamp,Vi=Kt.smoothstep;function nm(i){let e=null;if(i.traverse(A=>{e??=A.userData.fisica}),!e)return null;i.updateMatrixWorld(!0);let t=A=>i.getObjectByName(A),n=new Map,a=A=>(n.has(A)||n.set(A,{b:t(A),p:ct(),q:new xt,p0:ct(),q0:new xt,pm:ct(),qm:new xt}),n.get(A)),s=ct(),r=Math.cos(26*Math.PI/180),o=Math.sin(26*Math.PI/180),c={cuerpo:!0,ropa:!0,pelo:!0},l=new xt,h=ct(),d=ct(),f=ct(),p=ct(),u=ct(),y=new xt,m=new xt,x=new xt,b=ct(),_=[...e.blando.map(([A,T,k,ee])=>({g:"cuerpo",n:A,om:T,ze:k,hi:ee,lo:ee,ci:e.inercia,cp:.05,ej:[ct(1,0,0),ct(0,1,0),ct(0,0,1)],lim:14})),...e.tela.map(([A,T,k,ee,$,G,K,V],q)=>{let ce=ct(...T).normalize(),we=ct().crossVectors(po,ce).normalize(),B=ct().crossVectors(ce,we);return{g:"ropa",n:A,om:k,ze:ee,hi:[K[1],K[2],K[3]],lo:[K[0],K[2],K[3]],ci:$,cp:G,ai:V,ej:[ce,we,B],lim:16,i:q,hem:A.includes("Hem")}})];_.forEach(A=>{A.b=t(A.n),A.q=A.b.position.clone(),A.f=a(A.b.parent.name),A.x=[0,0,0],A.v=[0,0,0],A.a=ct(),A.vf=ct(),A.ac=ct(),A.F=[0,0,0],A.o=ct(),A.fin=ct()});let v=_.filter(A=>A.g==="ropa");v.forEach(A=>{let T=A.n.slice(0,-1),k=+A.n.slice(-1),ee=v.filter($=>$.hem&&$.n.slice(0,-1)===T);A.ve=A.hem?T!=="JacketHem"?[ee[(k+ee.length-2)%ee.length],ee[k%ee.length]]:[ee[k-2],ee[k]].filter(Boolean):[]});let S=v.filter(A=>A.hem&&A.n[0]==="F");S.forEach(A=>A.y0=A.b.getWorldPosition(ct()).y);let M=["LeftUpLeg","RightUpLeg"].map(t),g=Kt.DEG2RAD,E=[.45,.7,.5,.75,.5,.7,.45,.75],w=[-.05,-.02,-.04,-.04,-.02,-.05],I=[.165,.125,.012,.012,.125,.165],C=3,L=e.cadenas.map(([A,T,k,ee,$,G,K])=>{let V=k.map(Ke=>ct(...Ke)),q=V.length-1,ce=T==="Head";for(;V.length<C+1;)V.push(V.at(-1).clone().addScaledVector(V[q].clone().sub(V[q-1]),.5));let we=a(T),B=a(ce?"Spine2":"RightUpLeg"),ae=ct(...e.base[T]),ue=ct(...e.base[ce?"Spine2":"RightUpLeg"]),ve=ce?[0,-14*e.S]:[-56*e.S,-10*e.S],Ae=[],fe=[],Be=[],pe=[];for(let Ke=0;Ke<C;Ke++){let ze=V[Ke+1].clone().sub(V[Ke]);fe.push(ze.length()),Ae.push(ze.normalize()),Be.push(Math.hypot(V[Ke+1].x-ve[0],V[Ke+1].z-ve[1])-(ce?3.5:1.5)*e.S),pe.push(ct(V[Ke+1].x-ve[0],0,V[Ke+1].z-ve[1]).normalize())}return{n:A,f:we,tp:B,bt:ue,ce:ve,dr:Ae,L:fe,rad:Be,fue:pe,real:q,pelo:ce,om:ee,ze:$,gr:G,cm:Math.cos(K*g),sm:Math.sin(K*g),an:V[0].clone().sub(ae),b:Array.from({length:q},(Ke,ze)=>t(A+(ze+1))),p:[ct(),ct(),ct()],v:[ct(),ct(),ct()],a0:ct(),va:ct(),ac:ct(),RR:[ct(),ct(),ct()]}}),U=e.cabeza,D=1072,P=(A,T)=>{let k=pa((A-100)/10,0,15.999),ee=pa((T+40)/10,0,11.999),$=Math.floor(k),G=Math.floor(ee),K=k-$,V=ee-G;return(U[$][G]*(1-V)+U[$][G+1]*V)*(1-K)+(U[$+1][G]*(1-V)+U[$+1][G+1]*V)*K},X=ct(...e.base.Head);L.filter(A=>A.pelo).forEach(A=>{let T=A.an.clone().add(X);A.sg=A.n.includes("Back")?0:Math.sign(T.x),A.rn=[],A.ma=[];for(let k=0;k<C;k++){T.addScaledVector(A.dr[k],A.L[k]);let ee=T.x/e.S,$=D-T.y/e.S,G=T.z/e.S,K=A.n.includes("Front")?0:Math.hypot(ee,G+14)-2;A.rn.push(K),A.ma.push(pa(Math.abs(ee)-P($,G-10)-.5,2,K?26:10))}});let j=(A,T,k,ee)=>{for(let $=0;$<2;$++){x.copy(A.f.qm).invert(),k.sub(A.f.pm).applyQuaternion(x).add(X);let G=D-k.y/e.S,K=k.x/e.S,V=k.z/e.S;A.sg&&(K=A.sg*Math.max(A.sg*K,P(G,V-10)+A.ma[T]));let q=Math.max(A.rn[T]*(1-Vi(G,230,256))/Math.max(Math.hypot(K,V+14),1e-6),1);k.x=K*q*e.S,k.z=((V+14)*q-14)*e.S,k.sub(X).applyQuaternion(A.f.qm).add(A.f.pm).sub(ee).normalize().multiplyScalar(A.L[T]).add(ee)}},W=e.ropa,[Q,z,ne]=W.n,oe=A=>Int8Array.from(atob(W[A]),T=>T.charCodeAt(0)<<24>>24),ge=Object.fromEntries(["calle","deporte","urbano","vestido"].filter(A=>W[A]).map(A=>[A,oe(A)])),Y=ct(...e.base.Spine2),le=ct(),be=ct(),Me=ct(),Se=ct(),Fe="calle",rt=(A,T,k,ee)=>{let $=pa((T-W.o[0])/W.h,0,Q-1.001),G=pa((k-W.o[1])/W.h,0,z-1.001),K=pa((ee-W.o[2])/W.h,0,ne-1.001),V=$|0,q=G|0,ce=K|0,we=$-V,B=G-q,ae=K-ce,ue=(V*z+q)*ne+ce,ve=z*ne,Ae=fe=>A[fe]*(1-ae)+A[fe+1]*ae;return((Ae(ue)*(1-B)+Ae(ue+ne)*B)*(1-we)+(Ae(ue+ve)*(1-B)+Ae(ue+ve+ne)*B)*we)/4},Oe=[1,-1].map(A=>{let T=A>0?"LeftShoulder":"RightShoulder";return{s:A,f:a(T),b:ct(...e.base[T])}}),je=ct(),qe=new xt,se=ct(),de=(A,T)=>{je.copy(A);for(let k of Oe){let ee=.85*Vi(je.x*k.s,16,66)*(1-Vi(je.y,296,350));ee<=0||(se.set(A.x*e.S,(D-A.y)*e.S,A.z*e.S).sub(Y).applyQuaternion(T.qm).add(T.pm).sub(k.f.pm).applyQuaternion(qe.copy(k.f.qm).invert()).add(k.b),_e(se,se),je.lerp(se,ee))}return je},he=(A,T,k,ee,$)=>{let G=de(T,$),K=rt(A,G.x,G.y,G.z);return K>=k?0:(le.set(rt(A,G.x+4,G.y,G.z)-rt(A,G.x-4,G.y,G.z),rt(A,G.x,G.y+4,G.z)-rt(A,G.x,G.y-4,G.z),rt(A,G.x,G.y,G.z+4)-rt(A,G.x,G.y,G.z-4)).normalize().multiplyScalar(Math.min(k-K,12)*ee),1)},xe=[0,0,.24],_e=(A,T)=>T.set(A.x/e.S,D-A.y/e.S,A.z/e.S);L.filter(A=>A.pelo).forEach(A=>{let T=A.n.includes("Front")?17:14;A.me={};for(let k in ge){let ee=A.an.clone().add(X),$=ee.clone();A.me[k]=[];for(let G=0;G<C;G++){$.addScaledVector(A.dr[G],A.L[G]);let K=V=>(_e(V,be),Math.min(rt(ge[k],be.x,be.y,be.z)+10,T));A.me[k].push([K($.clone().addScaledVector($.clone().sub(ee),xe[G])),K(ee.clone().add($).multiplyScalar(.5))]),ee.copy($)}}});let Ze=ct(),Pe=(A,T,k,ee)=>{let $=ge[Fe];if(!$)return;let G=A.me[Fe][T];for(let K=0;K<3;K++){x.copy(A.tp.qm).invert(),_e(Me.copy(k).sub(A.tp.pm).applyQuaternion(x).add(Y),Me),_e(Se.copy(ee).sub(A.tp.pm).applyQuaternion(x).add(Y),Se);let V=0;if(he($,Ze.copy(Me).sub(Se).multiplyScalar(xe[T]).add(Me),G[0],1,A.tp)&&(Me.add(le),V=1),be.copy(Me).add(Se).multiplyScalar(.5),he($,be,G[1],1.6,A.tp)&&(Me.add(le),V=1),!V)return;k.set(Me.x*e.S,(D-Me.y)*e.S,Me.z*e.S).sub(Y).applyQuaternion(A.tp.qm).add(A.tp.pm).sub(ee).normalize().multiplyScalar(A.L[T]).add(ee)}},Qe=!0,te=0,Ye=0,F=0,ie=0,Le={viento:0,atras:0,rizo:.2,f1:.5,f2:.8},Ee=()=>n.forEach(A=>{A.p0.copy(A.p),A.q0.copy(A.q),A.b.matrixWorld.decompose(A.p,A.q,b),A.p.applyQuaternion(l),A.q.premultiply(l),Qe&&(A.p0.copy(A.p),A.q0.copy(A.q))}),re=(A,T)=>{let k=A/T,ee=1-Math.exp(-A/.022);for(let K of _){h.copy(K.q).applyQuaternion(K.f.q).add(K.f.p),Qe&&K.a.copy(h),d.copy(h).sub(K.a).divideScalar(A),K.a.copy(h),f.copy(K.vf),K.vf.lerp(d,ee),Qe&&K.vf.copy(d),K.ac.copy(K.vf).sub(f).divideScalar(A),Qe&&K.ac.set(0,0,0),["x","y","z"].forEach(V=>K.ac[V]=K.lim*Math.tanh(K.ac[V]/K.lim)),x.copy(K.f.q).invert(),h.copy(K.ac).applyQuaternion(x).multiplyScalar(-K.ci),d.copy(po).applyQuaternion(x).sub(po).multiplyScalar(-9.8*K.cp),h.add(d),K.g==="ropa"&&h.add(d.set(0,0,-K.ai*Le.atras).applyQuaternion(y.copy(x).multiply(l)));for(let V=0;V<3;V++)K.F[V]=h.dot(K.ej[V]);K.hem&&(K.F[0]-=.26*K.ac.y)}for(let K=0;K<T;K++){F+=6.2832*Le.f1*k,ie+=6.2832*Le.f2*k;for(let V of _)for(let q=0;q<3;q++){let ce=V.F[q]-V.om*V.om*V.x[q]-2*V.ze*V.om*V.v[q];if(V.g==="ropa"&&(q===0&&(ce+=Le.rizo*(Math.sin(F+1.9*V.i)*.6+Math.sin(ie+4.37*V.i)*.4)*V.ai),V.ve.length)){let we=0;for(let B of V.ve)we+=B.x[q];ce+=.28*V.om*V.om*(we/V.ve.length-V.x[q])}V.v[q]+=ce*k}for(let V of _)for(let q=0;q<3;q++)V.x[q]+=V.v[q]*k}let $=M.map(K=>2*Math.atan2(Math.abs(K.quaternion.x),Math.abs(K.quaternion.w))/g);for(let K of _)K.c=K.x.map((V,q)=>{let ce=V>0?K.hi[q]:K.lo[q];return ce*Math.tanh(V/ce)});if(te>.002){let K=S,V=[0,1,2].map(q=>K.reduce((ce,we)=>ce+we.c[q],0)/K.length);K.forEach(q=>{q.c[0]+=(Math.max(V[0],0)+.25*(q.c[0]-V[0])-q.c[0])*te,q.c[1]+=(V[1]-q.c[1])*.8*te,q.c[2]+=(Math.min(V[2],.004)+.2*Math.min(q.c[2]-V[2],0)-q.c[2])*te})}for(let K of _){let V=K.ve?.length?K.c.map((q,ce)=>{let we=0;for(let B of K.ve)we+=B.c[ce];return(.5*q+.5*we/K.ve.length)*(ce?1:1.12)}):K.c.slice();if(K.hem&&K.n[0]==="S"){let q=K.i*45,ce=Math.max(Vi($[0],25,85)*Math.max(0,Math.cos((q-50)*g)),Vi($[1],25,85)*Math.max(0,Math.cos((q+50)*g)));V[0]+=E[K.i]*Math.max(-V[2],0)*(1-ce),V[1]*=1-.7*ce,V[2]=V[2]*(1-ce)+e.sube*ce}if(K.hem&&K.n[0]==="F"){let q=+K.n.slice(-1)-1,ce=$[q<3?0:1],we=Vi(ce,20,80);V[0]+=w[q]*Vi(ce,55,90)+(q%5?0:.075*Vi($[q<3?1:0]-ce,8,45)),V[2]-=I[q]*we}K.fin.set(0,0,0);for(let q=0;q<3;q++)K.fin.addScaledVector(K.ej[q],V[q])}let G=Math.max(te,.7*(1-Vi(Math.max(...$),16,34)));if(G>.002){let K=0;S.forEach(V=>K+=(V.a.y-V.y0)/S.length),S.forEach(V=>V.fin.add(d.copy(po).applyQuaternion(x.copy(V.f.q).invert()).multiplyScalar(-(V.a.y-V.y0-K)*G)))}},$e=(A,T)=>{let k=A/T;for(let ee=1;ee<=T;ee++){let $=ee/T;n.forEach(G=>{G.pm.lerpVectors(G.p0,G.p,$),G.qm.slerpQuaternions(G.q0,G.q,$)}),Ye+=k;for(let G of L){let K=h.copy(G.an).applyQuaternion(G.f.qm).add(G.f.pm),V=G.om*G.om;for(let fe=0;fe<C;fe++)G.RR[fe].copy(G.dr[fe]).applyQuaternion(G.f.qm);if(Qe&&ee===1){G.a0.copy(K),G.va.set(0,0,0),G.ac.set(0,0,0);let fe=K;for(let Be=0;Be<C;Be++)G.p[Be].copy(fe).addScaledVector(G.RR[Be],G.L[Be]),G.v[Be].set(0,0,0),fe=G.p[Be]}let q=(K.x-G.a0.x)/k,ce=(K.y-G.a0.y)/k,we=(K.z-G.a0.z)/k,B=G.pelo?.15:.62;G.ac.x=G.ac.x*.85+.15*(q-G.va.x)/k,G.ac.y=G.ac.y*.85+.15*(ce-G.va.y)/k,d.set((q-G.va.x)*B,(ce-G.va.y)*B,(we-G.va.z)*B);for(let fe=0;fe<C;fe++)G.v[fe].add(d);G.va.set(q,ce,we);let ae=pa(-G.ac.y/9.8,0,1.3),ue=f.copy(K),ve=p.copy(K).sub(G.a0);G.a0.copy(K);let Ae=Le.viento+(G.pelo?.9:.35)*Math.sin(Ye*1.1+G.an.x*30)*Math.sin(Ye*.47+1);for(let fe=0;fe<C;fe++){let Be=G.p[fe],pe=G.v[fe],Ke=u.copy(G.RR[fe]).multiplyScalar(1-G.gr);G.pelo?Ke.addScaledVector(G.dr[fe].clone().applyQuaternion(l),G.gr):Ke.y-=G.gr,Ke.normalize();let ze=Be.clone(),De=Ke.multiplyScalar(G.L[fe]).add(ue).sub(Be).multiplyScalar(V);De.x-=2*G.ze*G.om*(pe.x-.55*q),De.y-=2*G.ze*G.om*(pe.y-.55*ce),De.z-=2*G.ze*G.om*(pe.z-.55*we),De.addScaledVector(d.copy(G.fue[fe]).applyQuaternion(G.f.qm),ae*1.5),De.add(d.set(0,0,Ae).applyQuaternion(l));let lt=d.copy(pe).addScaledVector(De,k).addScaledVector(ve,-1/k);lt.clampLength(0,8.5*G.L[fe]);let Rt=ze.clone().add(ve).addScaledVector(lt,k).sub(ue).normalize(),nn=Rt.dot(G.RR[fe]);if(nn<G.cm&&Rt.addScaledVector(G.RR[fe],-nn).normalize().multiplyScalar(G.sm).addScaledVector(G.RR[fe],G.cm),fe&&G.pelo){let Ut=G.RR[fe].clone().applyQuaternion(y.setFromUnitVectors(G.RR[fe-1],s)),jn=Rt.dot(Ut);jn<r&&Rt.addScaledVector(Ut,-jn).normalize().multiplyScalar(o).addScaledVector(Ut,r)}let Jt=Rt.multiplyScalar(G.L[fe]).add(ue);x.copy(G.tp.qm).invert(),Jt.sub(G.tp.pm).applyQuaternion(x).add(G.bt);let qi=Jt.x-G.ce[0],xa=Jt.z-G.ce[1],ya=Math.hypot(qi,xa),an=Math.max(G.rad[fe]/Math.max(ya,1e-6),1);Jt.x=G.ce[0]+qi*an,Jt.z=G.ce[1]+xa*an,Jt.sub(G.bt).applyQuaternion(G.tp.qm).add(G.tp.pm),G.pelo&&(Pe(G,fe,Jt,ue),j(G,fe,Jt,ue)),Jt.sub(ue).normalize(),s.copy(Jt),Jt.multiplyScalar(G.L[fe]).add(ue),ve.copy(Jt).sub(ze),pe.copy(ve).divideScalar(k),Be.copy(Jt),ue.copy(Jt)}}}},Ce=A=>{let T=y.copy(A.f.q),k=h.copy(A.an).applyQuaternion(A.f.q).add(A.f.p);for(let ee=0;ee<A.real;ee++){let $=d.copy(A.p[ee]).sub(k).normalize().applyQuaternion(m.copy(T).invert());A.b[ee].quaternion.setFromUnitVectors(A.dr[ee],$),T.multiply(A.b[ee].quaternion),k.copy(A.p[ee])}},Ue={Correr:[-3.2,1.8,1.7,2.6,4.1],Caminar:[-.8,.8,.8,.5,.8],Ejercicio:[0,0,.4,.5,.8]};return{on:c,viste:A=>{Fe=A},paso(A,T,k=0,ee=!1){if(!(A>0))return;A=Math.min(A,.25),te+=((ee?1:0)-te)*(1-Math.exp(-A*(ee?14:3.5)));let $=Ue[T]||[0,0,.2,.5,.8],G=1-Math.exp(-A*5);["viento","atras","rizo","f1","f2"].forEach((K,V)=>Le[K]+=($[V]-Le[K])*G),l.premultiply(y.setFromAxisAngle(po,pa(k,-7*A,7*A))).normalize(),i.updateMatrixWorld(!0),Ee(),re(A,Math.max(1,Math.ceil(A*240))),$e(A,Math.max(1,Math.ceil(A*180))),Qe=!1},pon(A){_.forEach(T=>{c[T.g]?A||T.b.position.copy(T.q).add(T.fin):T.b.position.copy(T.q)}),L.forEach(T=>{c.pelo?A||Ce(T):T.b.forEach(k=>k.quaternion.identity())})},roza(A,T,k=.09){let ee=0,$=T.clone().applyQuaternion(l),G=l.clone().invert(),K=(V,q)=>{d.copy(V).applyQuaternion(G);let ce=Math.sqrt(A.distanceSqToPoint(d));ce<k&&(q(1-ce/k),ee++)};return L.forEach(V=>V.p.forEach((q,ce)=>K(q,we=>V.v[ce].addScaledVector($,we)))),v.forEach(V=>K(V.a,q=>{f.copy($).applyQuaternion(x.copy(V.f.q).invert());for(let ce=0;ce<3;ce++)V.v[ce]+=f.dot(V.ej[ce])*q*.6})),ee},estado:()=>({res:_,cad:L})}}function Cl(i){let e=new DataView(i),t=e.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),a=new Uint8Array(i,4+t),s=new TextEncoder().encode(JSON.stringify(n.gltf)),r=s.length+3&-4,o=28+r,c=new ArrayBuffer(o+n.bin),l=new DataView(c),h=new Uint8Array(c);l.setUint32(0,1179937895,!0),l.setUint32(4,2,!0),l.setUint32(8,c.byteLength,!0),l.setUint32(12,r,!0),l.setUint32(16,1313821514,!0),h.fill(32,20,20+r),h.set(s,20),l.setUint32(20+r,n.bin,!0),l.setUint32(24+r,5130562,!0);let d=0,f=(u,y)=>{let m=new Uint32Array(u);for(let x=0;x<y;x++)for(let b=0;b<u;b++)m[b]|=a[d++]<<8*x;return m},p=(u,y,m)=>{let x=m===4?4294967295:2**(8*m)-1,b=f(u*y,m);for(let _=0;_<y;_++){let v=0;for(let S=_;S<u*y;S+=y){let M=b[S];v=v+(M>>>1^-(M&1))&x,b[S]=v>>>0}}return b};for(let[u,y,m,x,b]of n.b){let _=o+y;if(u==="i"){let v=p(m,1,4);(b===2?new Uint16Array(c,_,m):new Uint32Array(c,_,m)).set(v)}else if(u==="q"){let v=p(m,x,2),S=new Float32Array(c,_,m*x);for(let M=0;M<S.length;M++)S[M]=b[M%x]+v[M]*b[x]}else if(u==="n"){let v=p(m,2,2),S=new Float32Array(c,_,m*3);for(let M=0;M<m;M++){let g=v[2*M]/b-1,E=v[2*M+1]/b-1,w=1-Math.abs(g)-Math.abs(E);if(w<0){let C=g;g=(1-Math.abs(E))*(C>=0?1:-1),E=(1-Math.abs(C))*(E>=0?1:-1)}let I=Math.hypot(g,E,w);S[3*M]=g/I,S[3*M+1]=E/I,S[3*M+2]=w/I}}else if(u==="h"){let v=p(m,x,2);new Uint16Array(c,_,m*x).set(v)}else if(u==="b"){let v=p(m,x,1);h.set(v,_)}else h.set(a.subarray(d,d+m),_),d+=m}return c}function Nl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),a=new Set(Object.keys(i[0].morphAttributes)),s={},r={},o=i[0].morphTargetsRelative,c=new vt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let d=i[h],f=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!a.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.morphAttributes[u]),p++}if(p!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let u;if(t)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(t){let h=0,d=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let u=0;u<p.count;++u)d.push(p.getX(u)+h);h+=i[f].attributes.position.count}c.setIndex(d)}for(let h in s){let d=im(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in r){let d=r[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){let p=[];for(let y=0;y<r[h].length;++y)p.push(r[h][y][f]);let u=im(p);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(u)}}}return c}function im(i){let e,t,n,a=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?fn:h.gpuType;if(a===-1&&(a=d),a!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let r=new e(s),o=new wt(r,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let f=0,p=h.count;f<p;f++)for(let u=0;u<t;u++){let y=h.getComponent(f,u);o.setComponent(f+d,u,y)}}else r.set(h.array,c);c+=h.count*t}return a!==void 0&&(o.gpuType=a),o}var u_=new Float64Array(1),D1=new Int32Array(u_.buffer);function Pd(i,e){if(e===td)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zs||e===so){let t=i.getIndex();if(t===null){let s=[],r=i.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,a=[];if(e===zs)for(let s=1;s<=n;s++)a.push(t.getX(0)),a.push(t.getX(s)),a.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(a.push(t.getX(s)),a.push(t.getX(s+1)),a.push(t.getX(s+2))):(a.push(t.getX(s+2)),a.push(t.getX(s+1)),a.push(t.getX(s)));return a.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(a),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Pl(i){let e=new Map,t=new Map,n=i.clone();return am(i,n,function(a,s){e.set(s,a),t.set(a,s)}),n.traverse(function(a){if(!a.isSkinnedMesh)return;let s=a,r=e.get(a),o=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function am(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)am(i.children[n],e.children[n],t)}var Xs=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ll(t,bt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ll(t,bt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qd(t)})}load(e,t,n,a){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let l=Oi.extractUrlBase(e);r=Oi.resolveURL(l,this.path)}else r=Oi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){a?a(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Cs(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,r,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,a){let s,r={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===lm){try{r[bt.KHR_BINARY_GLTF]=new eu(e)}catch(d){a&&a(d);return}s=JSON.parse(r[bt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ou(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,r[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(d){case bt.KHR_MATERIALS_UNLIT:r[d]=new Od;break;case bt.KHR_DRACO_MESH_COMPRESSION:r[d]=new tu(s,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:r[d]=new nu;break;case bt.KHR_MESH_QUANTIZATION:r[d]=new iu;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,a)}parseAsync(e,t){let n=this;return new Promise(function(a,s){n.parse(e,t,a,s)})}};function f_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Bt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fd=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,a=t.length;n<a;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,a=t.cache.get(n);if(a)return a;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new He(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],bn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ha(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ha(h),l.distance=d;break;case"spot":l=new jr(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),a=Promise.resolve(l),t.cache.add(n,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Od=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return sn}extendParams(e,t,n){let a=[];e.color=new He(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],bn),e.opacity=r[3]}s.baseColorTexture!==void 0&&a.push(n.assignTexture(e,"map",s.baseColorTexture,Ht))}return Promise.all(a)}},Bd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},zd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(s,s)}return Promise.all(a)}},kd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(a)}},Hd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Vd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(a)}},Gd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];if(t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],bn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ht)),n.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(a)}},Wd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(a)}},jd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(s[0],s[1],s[2],bn),Promise.all(a)}},Xd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},qd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(s[0],s[1],s[2],bn),n.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ht)),Promise.all(a)}},Yd=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(a)}},Kd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(a)}},Jd=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,a=n.textures[e];if(!a.extensions||!a.extensions[this.name])return null;let s=a.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}},Zd=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,a=n.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=a.images[r.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}},$d=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,a=n.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=a.images[r.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}},Ll=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let a=n.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=a.byteOffset||0,l=a.byteLength||0,h=a.count,d=a.byteStride,f=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,d,f,a.mode,a.filter).then(function(p){return p.buffer}):r.ready.then(function(){let p=new ArrayBuffer(h*d);return r.decodeGltfBuffer(new Uint8Array(p),h,d,f,a.mode,a.filter),p})})}else return null}},Qd=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let a=t.meshes[n.mesh];for(let l of a.primitives)if(l.mode!==Gn.TRIANGLES&&l.mode!==Gn.TRIANGLE_STRIP&&l.mode!==Gn.TRIANGLE_FAN&&l.mode!==void 0)return null;let r=n.extensions[this.name].attributes,o=[],c={};for(let l in r)o.push(this.parser.getDependency("accessor",r[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],f=l[0].count,p=[];for(let u of d){let y=new tt,m=new O,x=new xt,b=new O(1,1,1),_=new yn(u.geometry,u.material,f);for(let S=0;S<f;S++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,S),c.SCALE&&b.fromBufferAttribute(c.SCALE,S),_.setMatrixAt(S,y.compose(m,x,b));let v=null;for(let S in c)if(S==="_COLOR_0"){let M=c[S];_.instanceColor=new Ni(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let g=_.geometry;v=new vt,v.name=g.name;for(let E in g.attributes)v.setAttribute(E,g.attributes[E]);for(let E in g.morphAttributes)v.morphAttributes[E]=g.morphAttributes[E];g.index!==null&&v.setIndex(g.index),v.morphTargetsRelative=g.morphTargetsRelative;for(let E of g.groups)v.addGroup(E.start,E.count,E.materialIndex);g.boundingBox!==null&&(v.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(v.boundingSphere=g.boundingSphere.clone()),v.drawRange.start=g.drawRange.start,v.drawRange.count=g.drawRange.count,v.userData=Object.assign({},g.userData),_.geometry=v}let M=c[S];v.setAttribute(S,new Ni(M.array,M.itemSize,M.normalized))}Ft.prototype.copy.call(_,u),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},lm="glTF",mo=12,sm={JSON:1313821514,BIN:5130562},eu=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let a=this.header.length-mo,s=new DataView(e,mo),r=0;for(;r<a;){let o=s.getUint32(r,!0);r+=4;let c=s.getUint32(r,!0);if(r+=4,c===sm.JSON){let l=new Uint8Array(e,mo+r,o);this.content=n.decode(l)}else if(c===sm.BIN){let l=mo+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},tu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,a=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(let h in r){let d=su[h]||h.toLowerCase();o[d]=r[h]}for(let h in e.attributes){let d=su[h]||h.toLowerCase();if(r[h]!==void 0){let f=n.accessors[e.attributes[h]],p=js[f.componentType];l[d]=p.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,f){a.decodeDracoFile(h,function(p){for(let u in p.attributes){let y=p.attributes[u],m=c[u];m!==void 0&&(y.normalized=m)}d(p)},o,l,bn,f)})})}},nu=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),a=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*a,e.offset.x,-e.repeat.x*a,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},iu=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},Ul=class extends fi{constructor(e,t,n,a){super(e,t,n,a)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a*3+a;for(let r=0;r!==a;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=a-t,d=(n-t)/h,f=d*d,p=f*d,u=e*l,y=u-l,m=-2*p+3*f,x=p-f,b=1-m,_=x-f+d;for(let v=0;v!==o;v++){let S=r[y+v+o],M=r[y+v+c]*h,g=r[u+v+o],E=r[u+v]*h;s[v]=b*S+_*M+m*g+x*E}return s}},p_=new xt,au=class extends Ul{interpolate_(e,t,n,a){let s=super.interpolate_(e,t,n,a);return p_.fromArray(s).normalize().toArray(s),s}},Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rm={9728:Pt,9729:zt,9984:Fs,9985:Dc,9986:$r,9987:bi},om={33071:On,33648:ms,10497:na},Ld={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},su={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ma={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m_={CUBICSPLINE:void 0,LINEAR:Ca,STEP:Ia},Ud={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Yt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),i.DefaultMaterial}function Ya(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function b_(i,e,t){let n=!1,a=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(a=!0),d.COLOR_0!==void 0&&(s=!0),n&&a&&s)break}if(!n&&!a&&!s)return Promise.resolve(i);let r=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;r.push(f)}if(a){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(f)}if(s){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],f=l[2];return n&&(i.morphAttributes.position=h),a&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function x_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,a=t.length;n<a;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function y_(i){let e,t=i.extensions&&i.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dd(t.attributes):e=i.indices+":"+Dd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,a=i.targets.length;n<a;n++)e+=":"+Dd(i.targets[n]);return e}function Dd(i){let e="",t=Object.keys(i).sort();for(let n=0,a=t.length;n<a;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ru(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function v_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var __=new tt,ou=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new f_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,a=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);a=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||s&&r<98?(this.textureLoader=new Gr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Xr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let o={scene:r[0][a.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:a.asset,parser:n,userData:{}};return Ya(s,o,a),Mi(o,a),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let a=0,s=t.length;a<s;a++){let r=t[a].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let a=0,s=e.length;a<s;a++){let r=e[a];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let a=n.clone(),s=(r,o)=>{let c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(let[l,h]of r.children.entries())s(h,o.children[l])};return s(n,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let a=e(t[n]);if(a)return a}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let a=0;a<t.length;a++){let s=e(t[a]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,a=this.cache.get(n);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(n,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let a=this.options;return new Promise(function(s,r){n.load(Oi.resolveURL(t.uri,a.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let a=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+a)})}loadAccessor(e){let t=this,n=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){let r=Ld[a.type],o=js[a.componentType],c=a.normalized===!0,l=new o(a.count*r);return Promise.resolve(new wt(l,r,c))}let s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(r){let o=r[0],c=Ld[a.type],l=js[a.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,f=a.byteOffset||0,p=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,u=a.normalized===!0,y,m;if(p&&p!==d){let x=Math.floor(f/p),b="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+x+":"+a.count,_=t.cache.get(b);_||(y=new l(o,x*p,a.count*p/h),_=new _s(y,p/h),t.cache.add(b,_)),m=new Ms(_,c,f%p/h,u)}else o===null?y=new l(a.count*c):y=new l(o,f,a.count*c),m=new wt(y,c,u);if(a.sparse!==void 0){let x=Ld.SCALAR,b=js[a.sparse.indices.componentType],_=a.sparse.indices.byteOffset||0,v=a.sparse.values.byteOffset||0,S=new b(r[1],_,a.sparse.count*x),M=new l(r[2],v,a.sparse.count*c);o!==null&&(m=new wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,E=S.length;g<E;g++){let w=S[g];if(m.setX(w,M[g*c]),c>=2&&m.setY(w,M[g*c+1]),c>=3&&m.setZ(w,M[g*c+2]),c>=4&&m.setW(w,M[g*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=u}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],o=this.textureLoader;if(r.uri){let c=n.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let a=this,s=this.json,r=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(s.samplers||{})[r.sampler]||{};return h.magFilter=rm[f.magFilter]||zt,h.minFilter=rm[f.minFilter]||bi,h.wrapS=om[f.wrapS]||na,h.wrapT=om[f.wrapT]||na,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pt&&h.minFilter!==zt,a.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,a=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let r=a.images[e],o=self.URL||self.webkitURL,c=r.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=n.getDependency("bufferView",r.bufferView).then(function(f){return new Promise(function(p,u){t.parse(f,p,u)})});else{if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(f){l=!0;let p=new Blob([f],{type:r.mimeType});return c=o.createObjectURL(p),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(p,u){let y=p;t.isImageBitmapLoader===!0&&(y=function(m){let x=new qt(m);x.needsUpdate=!0,p(x)}),t.load(Oi.resolveURL(f,s.path),y,void 0,u)})})}let d=h.then(function(f){return l===!0&&o.revokeObjectURL(c),Mi(f,r),f.userData.mimeType=r.mimeType||v_(r.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,a){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[bt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(r);r=s.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,c)}}return a!==void 0&&(r.colorSpace=a),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,a=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new sa,un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Es,un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(a||s||r){let o="ClonedMaterial:"+n.uuid+":";a&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),r&&(c.flatShading=!0),a&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Yt}loadMaterial(e){let t=this,n=this.json,a=this.extensions,s=n.materials[e],r,o={},c=s.extensions||{},l=[];if(c[bt.KHR_MATERIALS_UNLIT]){let d=a[bt.KHR_MATERIALS_UNLIT];r=d.getMaterialType(),l.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new He(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],bn),o.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Ht)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Lt);let h=s.alphaMode||Ud.OPAQUE;if(h===Ud.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ud.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==sn&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new me(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&r!==sn&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==sn){let d=s.emissiveFactor;o.emissive=new He().setRGB(d[0],d[1],d[2],bn)}return s.emissiveTexture!==void 0&&r!==sn&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ht)),Promise.all(l).then(function(){let d=new r(o);return s.name&&(d.name=s.name),Mi(d,s),t.associations.set(d,{materials:e}),s.extensions&&Ya(a,d,s),d})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,a=this.primitiveCache;function s(o){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return cm(c,o,t)})}let r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=y_(l),d=a[h];if(d)r.push(d.promise);else{let f;l.extensions&&l.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=cm(new vt,l,t),l.mode===Gn.TRIANGLE_STRIP?f=f.then(p=>Pd(p,so)):l.mode===Gn.TRIANGLE_FAN&&(f=f.then(p=>Pd(p,zs))),a[h]={primitive:l,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,a=this.extensions,s=n.meshes[e],r=s.primitives,o=[];for(let c=0,l=r.length;c<l;c++){let h=r[c].material===void 0?g_(this.cache):this.getDependency("material",r[c].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let p=0,u=h.length;p<u;p++){let y=h[p],m=r[p],x,b=l[p];if(m.mode===Gn.TRIANGLES||m.mode===Gn.TRIANGLE_STRIP||m.mode===Gn.TRIANGLE_FAN||m.mode===void 0){let _=s.isSkinnedMesh===!0,v=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");_&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=_&&v?new Mr(y,b):new _t(y,b),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===Gn.LINES)x=new Er(y,b);else if(m.mode===Gn.LINE_STRIP)x=new Da(y,b);else if(m.mode===Gn.LINE_LOOP)x=new Ar(y,b);else if(m.mode===Gn.POINTS)x=new Zn(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&x_(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Mi(x,s),m.extensions&&Ya(a,x,m),t.assignFinalMaterial(x),d.push(x)}for(let p=0,u=d.length;p<u;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&Ya(a,d[0],s),d[0];let f=new Gt;s.extensions&&Ya(a,f,s),t.associations.set(f,{meshes:e});for(let p=0,u=d.length;p<u;p++)f.add(d[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(Kt.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(t=new Va(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let a=0,s=t.joints.length;a<s;a++)n.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){let s=a.pop(),r=a,o=[],c=[];for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d){o.push(d);let f=new tt;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Sr(o,c)})}loadAnimation(e){let t=this.json,n=this,a=t.animations[e],s=a.name?a.name:"animation_"+e,r=[],o=[],c=[],l=[],h=[];for(let d=0,f=a.channels.length;d<f;d++){let p=a.channels[d],u=a.samplers[p.sampler],y=p.target,m=y.node,x=a.parameters!==void 0?a.parameters[u.input]:u.input,b=a.parameters!==void 0?a.parameters[u.output]:u.output;y.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",b)),l.push(u),h.push(y))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let f=d[0],p=d[1],u=d[2],y=d[3],m=d[4],x=[];for(let _=0,v=f.length;_<v;_++){let S=f[_],M=p[_],g=u[_],E=y[_],w=m[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let I=n._createAnimationTracks(S,M,g,E,w);if(I)for(let C=0;C<I.length;C++)x.push(I[C])}let b=new $n(s,void 0,x);return Mi(b,a),b})}createNodeMesh(e){let t=this.json,n=this,a=t.nodes[e];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,a.mesh,s);return a.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=a.weights.length;c<l;c++)o.morphTargetInfluences[c]=a.weights[c]}),r})}loadNode(e){let t=this.json,n=this,a=t.nodes[e],s=n._loadNodeShallow(e),r=[],o=a.children||[];for(let l=0,h=o.length;l<h;l++)r.push(n.getDependency("node",o[l]));let c=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([s,Promise.all(r),c]).then(function(l){let h=l[0],d=l[1],f=l[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,__)});for(let p=0,u=d.length;p<u;p++)h.add(d[p]);if(h.userData.pivot!==void 0&&d.length>0){let p=h.userData.pivot,u=d[0];h.pivot=new O().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],u.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?a.createUniqueName(s.name):"",o=[],c=a._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(a.getDependency("camera",s.camera).then(function(l){return a._getNodeRef(a.cameraCache,s.camera,l)})),a._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new Ss:l.length>1?h=new Gt:l.length===1?h=l[0]:h=new Ft,h!==l[0])for(let d=0,f=l.length;d<f;d++)h.add(l[d]);if(s.name&&(h.userData.name=s.name,h.name=r),Mi(h,s),s.extensions&&Ya(n,h,s),s.matrix!==void 0){let d=new tt;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!a.associations.has(h))a.associations.set(h,{});else if(s.mesh!==void 0&&a.meshCache.refs[s.mesh]>1){let d=a.associations.get(h);a.associations.set(h,{...d})}return a.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],a=this,s=new Gt;n.name&&(s.name=a.createUniqueName(n.name)),Mi(s,n),n.extensions&&Ya(t,s,n);let r=n.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(a.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let f=c[h];f.parent!==null?s.add(Pl(f)):s.add(f)}let l=h=>{let d=new Map;for(let[f,p]of a.associations)(f instanceof un||f instanceof qt)&&d.set(f,p);return h.traverse(f=>{let p=a.associations.get(f);p!=null&&d.set(f,p)}),d};return a.associations=l(s),s})}_createAnimationTracks(e,t,n,a,s){let r=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}ma[s.path]===ma.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(ma[s.path]){case ma.weights:h=Ui;break;case ma.rotation:h=Di;break;case ma.translation:case ma.scale:h=la;break;default:n.itemSize===1?h=Ui:h=la;break}let d=a.interpolation!==void 0?m_[a.interpolation]:Ca,f=this._getArrayFromAccessor(n);for(let p=0,u=c.length;p<u;p++){let y=new h(c[p]+"."+ma[s.path],t.array,f,d);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),r.push(y)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ru(t.constructor),a=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)a[s]=t[s]*n;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let a=this instanceof Di?au:Ul;return new a(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function M_(i,e,t){let n=e.attributes,a=new Nn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(a.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),o.normalized){let h=ru(js[o.componentType]);a.min.multiplyScalar(h),a.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new O,c=new O;for(let l=0,h=s.length;l<h;l++){let d=s[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],p=f.min,u=f.max;if(p!==void 0&&u!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(u[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(u[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(u[2]))),f.normalized){let y=ru(js[f.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}i.boundingBox=a;let r=new dn;a.getCenter(r.center),r.radius=a.min.distanceTo(a.max)/2,i.boundingSphere=r}function cm(i,e,t){let n=e.attributes,a=[];function s(r,o){return t.getDependency("accessor",r).then(function(c){i.setAttribute(o,c)})}for(let r in n){let o=su[r]||r.toLowerCase();o in i.attributes||a.push(s(n[r],o))}if(e.indices!==void 0&&!i.index){let r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});a.push(r)}return gt.workingColorSpace!==bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),Mi(i,e),M_(i,e,t),Promise.all(a).then(function(){return e.targets!==void 0?b_(i,e.targets,t):i})}async function lu(i){let e=new Uint8Array(await new Blob(i).arrayBuffer());return e[0]!==31||e[1]!==139?e.buffer:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var cu={},Dl=i=>cu[i]??=fetch(i+".bin.gz?v=b4afe3b93f").then(e=>{if(!e.ok)throw Error(e.status);return e.arrayBuffer()}).catch(e=>{throw delete cu[i],e}),hm=()=>{Dl("deporte").catch(()=>{}).then(()=>Dl("urbano")).then(()=>Dl("vestido")).catch(()=>{})};function dm({raiz:i,ropa:e,filtro:t=8,nueva:n,cambia:a,gira:s}){let r={calle:Promise.resolve()},o="calle",c=l=>r[l]??=(async()=>{l==="vestido"&&await c("urbano");let h=await lu([await Dl(l)]);await fa();let d=Cl(h);await fa();let f=await new Xs().parseAsync(d,""),p=[];await fa(),cu[l]=null;let u=null;i.traverse(m=>{m.name.startsWith("Ropa_")&&m.isSkinnedMesh&&(u??=m)}),f.scene.traverse(m=>{m.isSkinnedMesh&&p.push(m)});let y=new Map(u.skeleton.bones.map((m,x)=>[m.name,x]));if(!p.length||p.some(m=>m.skeleton.bones.some((x,b)=>y.get(x.name)!==b)))throw Error("huesos");for(let m of p)m.visible=!1,m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0,m.material.map&&(m.material.map.anisotropy=t),u.parent.add(m),m.bind(u.skeleton,u.bindMatrix);e.suma(p),await n?.(p)})().catch(h=>{throw delete r[l],h});return{trae:c,prepara(){return c("deporte").catch(()=>{}).then(()=>c("urbano")).then(()=>c("vestido")).catch(()=>{})},async pon(l,h){if(o=l,await c(l),h?.(),o!==l)return;let d=()=>{if(o===l){e.pon(l);try{localStorage.setItem("dise-traje",l)}catch{}a(l)}};s&&e.cual!==l?await s(d,l):d()},tiene:l=>e.tiene(l),get cual(){return e.cual},get guardado(){try{let l=localStorage.getItem("dise-traje");return["deporte","urbano","vestido"].includes(l)?l:"calle"}catch{return"calle"}}}}var hu=(function(){var i="b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuecj:Gdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXq;y;WeQdbk;r:herYue99iuY99Xue9:D998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:H:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd:m:H:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbhLasc:Cefasyd;8egecdtfaLBdbasaLBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:H:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:H:cjbHjjjjbbhOasc:Cefasyd;8egHcdtfaOBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhQasc:Cefasyd;8egHcdtfaQBdbasaHcefBd;8eaOaQaialavazasc:Cefz:djjjbalcbyd1:H:cjbHjjjjbbhYasc:Cefasyd;8egHcdtfaYBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8ea3cbyd1:H:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaHcFeaez:tjjjbh5aAcFeaez:tjjjbh8EdnalTmbindnaLa8AgAcefg8AcdtfydbgCaLaAcdtgefydbgHSmbaCaH9Rh8FaEaHcitfhaa8Eaefhha5aefhKcbhCindndnaaaCcitfydbgXaA9hmbaKaABdbahaABdbxekdnaLaXcdtggfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheinaeydbaASmdaecwfheaHcufgHmbkka8EagfgeaAaXaeydbcuSEBdbaKaXaAaKydbcuSEBdbkaCcefgCa8F9hmbkka8Aal9hmbkaOhHaQhAa5hXa8EhCcbheindndnaeaHydbgK9hmbdnaeaAydbgK9hmbaXydbhKdnaCydbg8Fcu9hmbaKcu9hmbaYaefcb86bbxikdna8FcuSmbaKcuSmbaea8FSmbaOa8FcdtfydbaOaKcdtfydb9hmbaYaefcd86bbxikaYaefhadnaea8FSmbaeaKSmbaace86bbxikaacl86bbxdkdnaeaQaKcdtg8Ffydb9hmbdnaCydbgacuSmbaeaaSmbaXydbggcuSmbaeagSmba8Ea8FfydbghcuSmbahaKSmba5a8Ffydbg8FcuSmba8FaKSmbdnaOaacdtfydbgKaOa8Fcdtfydb9hmbaKaOagcdtfydbg8FSmba8FaOahcdtfydb9hmbaYaefcd86bbxlkaYaefcl86bbxikaYaefcl86bbxdkaYaefcl86bbxekaYaefaYaKfRbb86bbkaHclfhHaAclfhAaXclfhXaCclfhCalaecefge9hmbkdnamcaGTmbcbh8JindndnaYa8Jfg8KRbbg8Lc9:fPibebekdndndnaOa8Jcdtfydbgea8J9hmbdnaqmbcbh8FxdkdnazTmbcbh8Fa8JheinaqazaecdtgefydbfRbbce4a8FVceGh8FaQaefydbgea8J9hmbxikkcbh8Fa8JheinaqaefRbbce4a8FVceGh8FaQaecdtfydbgea8J9hmbxdkkaYaefRbbhexeka8JheindnaLaecdtg8AfgeclfydbgHaeydbgeSmbaHae9RhgaEaecitfhhaOa8AfhacbhKinahaKcitfydbgXhednindnaLaecdtgCfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheaaydbhAdninaOaeydbcdtfydbaASmeaecwfheaHcufgHTmdxbkkcbhexdkaQaCfydbgeaX9hmbkceheka8FaeVh8FaKcefgKag9hmbkkaQa8Afydbgea8J9hmbka8Lcia8FceGEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaOhHalhAindnaqaeydbfRbbceGTmbaYaHydbfcl86bbkaeclfheaHclfhHaAcufgAmbxdkkaqheaOhHalhAindnaeRbbceGTmbaYaHydbfcl86bbkaecefheaHclfhHaAcufgAmbkkaOhealhAaYhHindnaYaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaAcufgAmbkkamceGTmbaYhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbh8Mcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh8Nasc:Cefasyd;8egecdtfa8NBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Naialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4hgdnazTmbaCcdthhcbh8Fa8Phainaoaza8Fcdtfydbag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbxdkkaCcdthhcbh8Fa8Phainaoa8Fag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbkkcualc8S2gHalc;D;O;f8U0EgXcbyd1:H:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaHz:tjjjbhIcbh8RcbhgdnaCTmbcbh8MaXcbyd1:H:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:H:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:H:cjbHjjjjbbh8Masc:Cefasyd;8egHcdtfa8MBdbasaHcefBd;8ea8Mcbaez:tjjjb8AkdnadTmbcbhKabhHina8NaHclfydbg8Fcx2fgeIdba8NaHydbgacx2fgAIdbg8S:tgRa8NaHcwfydbghcx2fgXIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaXIdba8S:tg8XN:tg8Ya8YNa8WaXIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaOaacdtfydbgXc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaOa8Fcdtfydbg8Fc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaOahcdtfydbgac8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8MTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8MaXcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8Ma8Fcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8Maacltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaHcxfhHaKcifgKad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhHaOhXazhKaIhea8NhAindnaHaXydb9hmbaHh8FdnazTmbaKydbh8Fka80hRdnaqTmbJbbjZa80aqa8FfRbbclGEhRkaecxfg8Fa8FIdbJbbbbMUdbaeczfg8Fa8FIdbJbbbbMUdbaecCfg8Fa8FIdbJbbbbMUdbaeaRaecyfg8FIdbg8YNgRaeIdbMUdbaeclfgaaRaaIdbMUdbaecwfgaaRaaIdbMUdbaecKfgaaaIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgaaaIdbaRaAclfIdbg8XN:tUdbaecafgaaaIdbaRa8VN:tUdbaec8KfgaIdbh81a8Fa8YaRMUdbaaa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaXclfhXaKclfhKaec8SfheaAcxfhAalaHcefgH9hmbkkdnadTmbcbh8Aabhainaba8Acdtfh8FcbhHinaYa8FaHc:G:G:cjbfydbcdtfydbgAfRbbhedndnaYaaaHfydbgXfRbbgKc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaKcufcFeGce0mba5aXcdtfydbaA9hmekdnaecufcFeGce0mba8EaAcdtfydbaX9hmekJbbacJbbacJbbbZaecFeGceSEaKcFeGceSEhUdna8Na8FaHc:K:G:cjbfydbcdtfydbcx2fgeIdwa8NaXcx2fgKIdwg86:tg8Sa8NaAcx2fghIdwa86:tg8Xa8XNahIdbaKIdbg8U:tg80a80NahIdlaKIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaeIdba8U:tg83a80Na8VaeIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaOaXcdtfydbc8S2fgeaeIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaea8Wa8XaRa8XNg8SNMg83aeIdlMUdlaea8Ya81aRa81Ng8WNMg8YaeIdwMUdwaeaca8Va8SNMg8SaeIdxMUdxaeaZa8Wa8VNMgUaeIdzMUdzaea8:a8Xa8WNMg8WaeIdCMUdCaea87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaeIdKMUdKaea89a8XaRNMg8XaeId3MUd3aea85a81aRNMg81aeIdaMUdaaea88a86aRN:tgRaeId8KMUd8KaeaBaeIdyMUdyaIaOaAcdtfydbc8S2fgea80aeIdbMUdbaea83aeIdlMUdlaea8YaeIdwMUdwaea8SaeIdxMUdxaeaUaeIdzMUdzaea8WaeIdCMUdCaea8VaeIdKMUdKaea8XaeId3MUd3aea81aeIdaMUdaaeaRaeId8KMUd8KaeaBaeIdyMUdykaHclfgHcx9hmbkaacxfhaa8Acifg8Aad6mbkaCTmbcbhainJbbbbh80a8Nabaacdtfgeclfydbg8Fcx2fgHIdwa8Naeydbghcx2fgAIdwg8Z:tg8Va8VNaHIdbaAIdbg83:tg8Wa8WNaHIdlaAIdlg85:tg8Xa8XNMMg8Sa8Naecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8PahaC2g8JcdtfhHa8Pa8AaC2gDcdtfhAa8Pa8FaC2g8KcdtfhXa8Z:mh9ca85:mhJa83:mh9eascjdfheaChKJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aXIdbaHIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRa9ca8VNaJa8WNa8Ya9ea8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aHclfhHaXclfhXaAclfhAaeczfheaKcufgKmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Fc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8Jcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8Ra8Kcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8RaDcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbkaacifgaad6mbkkcbhAdndnamcwGgTmbJbbbbh8ScbhScbh9hcbh9ixekcbhSa3cbyd1:H:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ecua9ialabadaOz:fjjjbgXcltaXcjjjjiGEcbyd1:H:cjbHjjjjbbh9hasc:Cefasyd;8egecdtfa9hBdbasaecefBd;8ea9haXa9ia8Nalz:gjjjbJFFuuh8SaXTmba9hheaXhHinaeIdbgRa8Sa8SaR9EEh8SaeclfheaHcufgHmbkaXhSkdnalTmbaLclfheaLydbhXaYhHalhKcbhAincbaeydbg8FaX9RaHRbbcpeGEaAfhAaHcefhHaeclfhea8FhXaKcufgKmbkaAce4hAkcuadaA9Rcifg6cx2a6c;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ecua6cdta6cFFFFi0Ecbyd1:H:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ea3cbyd1:H:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ealcbyd1:H:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8eaxaxNayJbbjZamclGEgZaZN:vh87JbbbbhUdnadak9nmbdna6ci6mbaCclth9oa9kcwfh9pJbbbbh85JbbbbhUinascNefabadalaOz:cjjjbabh8Acbh9qcbh9rinaba9rcdtfhDcbheindnaOa8AaefydbgAcdtghfydbgXaOaDaec:W:G:cjbfydbcdtfydbgHcdtg8JfydbgKSmbaYaHfRbbgacv2aYaAfRbbg8FfRb;a:G:cjbg8La8Fcv2aafg8KRb;a:G:cjbg3VcFeGTmbdnaKaX9nmba8KRb;G:G:cjbcFeGmekdna8FcufcFeGce0mbaaTmba5ahfydbaH9hmekdna8FTmbaacufcFeGce0mba8Ea8JfydbaA9hmeka9ka9qcx2fgXaHaAa3cFeGgKEBdlaXaAaHaKEBdbaXaKa8LGcb9hBdwa9qcefh9qkaeclfgecx9hmbkdna9rcifg9rad9pmba8Acxfh8Aa9qcifa69nmekka9qTmdcbh8KinaIaOa9ka8Kcx2fghydbgKcdtgXfydbg8Ac8S2fgeIdwa8Nahydlg8Fcx2fgHIdwg8WNaeIdzaHIdbg8XNaeIdaMgRaRMMa8WNaeIdlaHIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8VdndnahydwgDmbJFFuuh86xekJbbbbJbbjZaIaOa8Fcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8NaKcx2fgHIdwg81NaeIdzaHIdbg80NaeIdaMgBaBMMa81NaeIdlaHIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNh86ka8VaRNhBdnaCTmbagaKc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8FaC2gacdtfhHa8RaKaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8Vxekaga8Fc8S2fgAIdwa8NaKcx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8RaacltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86dndndnaYaKfRbbc9:fPddbekaQaXfydbgXaKSmbaOa8Fcdtfydbh8Jindndna5aXcdtgafydbgecuSmbaOaecdtfydba8JSmekdna8EaafydbgecuSmbaOaecdtfydba8JSmeka8FhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkaBaR:lMhBaQaafydbgXaK9hmbkkaYa8FfRbbci9hmeaDTmeaQa8FcdtfydbgXa8FSmeindndna5aXcdtgafydbgecuSmbaOaecdtfydba8ASmekdna8EaafydbgecuSmbaOaecdtfydba8ASmekaKhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbka86aR:lMh86aQaafydbgXa8F9hmbxdkkdna8Ea5a5aXfydba8FSEaQaXfydbgacdtfydbgXcu9hmbaQa8FcdtfydbhXkagaac8S2fgAIdwa8NaXcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaXaC2g8AcdtfhHa8RaaaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8VxekagaXc8S2fgAIdwa8Naacx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8Ra8AcltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86kaha86aBa86aB9DgeEUdwahaKa8FaeaDcb9hGgeEBdlaha8FaKaeEBdba8Kcefg8Ka9q9hmbkascjdfcbcj;qbz:tjjjb8Aa9phea9qhHinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgAydbhXaAaHBdbaXaHfhHaeclfgecj;qb9hmbkcbhea9phHinascjdfaHydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba0aAcdtfaeBdbaHcxfhHa9qaecefge9hmbkadak9RgAci9Uh9sdnalTmbcbhea9mhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9ta9ncbalz:tjjjbh3aAcO9Uh9ua9sce4h9rcbh8Lcbh8Kdnina9ka0a8Kcdtfydbcx2fg8JIdwgRa879Emea8La9s9pmeJFFuuh8Vdna9ra9q9pmba9ka0a9rcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9u0mdkdna3aOa8JydlgDcdtg9vfg8AydbgAfg9wRbba3aOa8Jydbghcdtg9xfydbgefg9yRbbVmbaYahfRbbh9zdndnaLaecdtfgHclfydbgXaHydbgHSmbaXaH9RhXa8NaAcx2fh8Fa8Naecx2fhaaEaHcitfheindna9maeydbcdtfydbgHaASmba9maeclfydbcdtfydbgKaASmbaHaKSmba8NaKcx2fgKIdba8NaHcx2fgHIdbg8W:tgRaaIdlaHIdlg8X:tg80NaKIdla8X:tg8VaaIdba8W:tgBN:tg8YaRa8FIdla8X:tg86Na8Va8FIdba8W:tg8UN:tg8XNa8VaaIdwaHIdwg81:tg8ZNaKIdwa81:tg8Wa80N:tg80a8Va8FIdwa81:tg83Na8Wa86N:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaXcufgXmbkkdndndndna9zc9:fPdebdkahheina8AydbhAdndna5aecdtgHfydbgecuSmbaOaecdtfydbaASmekdna8EaHfydbgecuSmbaOaecdtfydbaASmekaDheka9maHfaeBdbaQaHfydbgeah9hmbxikkdna8Ea5a5a9xfydbaDSEaQa9xfydbghcdtfydbgecu9hmbaQa9vfydbheka9ma9xfaDBdbaehDka9mahcdtfaDBdbka9yce86bba9wce86bba8JIdwgRaUaUaR9DEhUa9tcefh9tcecda9zceSEa8Lfh8Lxeka9rcefh9rka8Kcefg8Ka9q9hmbkka9tTmddnalTmbcbh8Fcbhhindna9mahcdtgefydbgAahSmbaOaAcdtfydbh8AdnahaOaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya8MTmba8Ma8Acltfgea8MahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmbagaAc8S2fgeagahc8S2gDfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9oaA2haa8RhHaChXinaHaafgeaHa8FfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8JmbJbbbbJbbjZaIaDfgeIdygR:vaRJbbbb9BEaeIdwa8Na8Acx2fgHIdwgRNaeIdzaHIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaHIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85ka8Fa9ofh8Fahcefghal9hmbkcbhHa5heindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa5aXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkcbhHa8EheindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa8EaXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkka85aUaCEh85cbhHabhecbhAindnaOa9maeydbcdtfydbg8FcdtfydbgXaOa9maeclfydbcdtfydbgacdtfydbgKSmbaXaOa9maecwfydbcdtfydbg8AcdtfydbghSmbaKahSmbabaHcdtfgXa8FBdbaXcwfa8ABdbaXclfaaBdbaHcifhHkaecxfheaAcifgAad6mbkdndnaTmbaHhdxekdnaHak0mbaHhdxekdna8Sa859FmbaHhdxekJFFuuh8ScbhdabhecbhAindna9ha9iaeydbgXcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9AabadcdtfgKaXBdbaKclfa9A83dbaRa8Sa8SaR9EEh8SadcifhdkaecxfheaAcifgAaH6mbkkadak0mbxdkkascNefabadalaOz:cjjjbkdndnadak0mbadhaxekdnaTmbadhaxekdna8Sa879FmbadhaxekcehKina8SJbb;aZNgRa87aRa879DEh8WJbbbbhRdnaSTmba9hheaShHinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaHcufgHmbkkJFFuuh8ScbhaabhecbhHindna9ha9iaeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9AabaacdtfgXaABdbaXclfa9A83dba8Va8Sa8Sa8V9EEh8SaacifhakaecxfheaHcifgHad6mbkdnaKaaad9hVceGmbadhaxdkaRaUaUaR9DEhUaaak9nmecbhKaahda8Sa879FmbkkdnamcjjjjdGTmba9ncbalz:tjjjbh8AdnaaTmbabheaahHina8AaeydbgAfce86bba8AaOaAcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabaaalaOz:cjjjbdndnalTmbcbhXindna8AaXfRbbTmbdnaYaXfRbbgecl0mbceaetcQGmekdnaOaXcdtg8FfydbgeaXSmba8NaXcx2fgHa8Naecx2fgeydwBdwaHae8Pdb83dbxekaIaXc8S2fgKIdygcacJL:3;rUNgRMh87aKIdwg9BaRMh8SaKIdlg9CaRMh8UaKIdbg9DaRMh81aKIdag9EaRa8NaXcx2fg8JIdwg88N:th8ZaKId3g9FaRa8JIdlg89N:th83aKIdKg9Ga8JIdbg8:aRN:th80JbbbbhnaKIdCg9HJbbbbMh85aKIdzg9IJbbbbMhBaKIdxg9JJbbbbMh86dndnaCTmbaXhAinJbbbba87agaAc8S2fgHIdygR:vaRJbbbb9BEhRa8RaAaC2cltfheaHIdaa87Na8ZMh8ZaHId3a87Na83Mh83aHIdKa87Na80Mh80aHIdCa87Na85Mh85aHIdza87NaBMhBaHIdxa87Na86Mh86aHIdwa87Na8SMh8SaHIdla87Na8UMh8UaHIdba87Na81Mh81aChHina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaHcufgHmbkaQaAcdtfydbgAaX9hmbka8MTmba8MaXcltfgeIdxhxaeIdwh9caeIdlhJaeIdbhRxekJbbbbhxJbbbbh9cJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83a9caRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vg9c:mhJdnJbbbbaRaRa81:vg9eN:ta86a9cN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80Nax:tMMa86:vhnka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:manNa8W:ma8ZanNa83aB:vMgBNa8V:maJanNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aLa8FfgeclfydbgHaeydbge9RhhaEaecitfh8FJbbbbhRdnaHaeSgDmbJbbbbhRa8FheahhAina8Naeclfydbcx2fgHIdwa88:tg8Va8VNaHIdba8::tg8Va8VNaHIdla89:tg8Va8VNMMg8Va8Naeydbcx2fgHIdwa88:tg8Wa8WNaHIdba8::tg8Wa8WNaHIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaKId8KhndnaDmbina8Na8Fclfydbcx2fgeIdba8Na8Fydbcx2fgHIdbg8W:tgRa89aHIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aHIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9Fmda8Fcwfh8FahcufghmbkkJbbbbJbbjZac:vacJbbbb9BEgRa9BaBNa9Ia87Na9EMg8Va8VMMaBNa9Ca85Na9HaBNa9FMg8Va8VMMa85Na9Da87Na9Ja85Na9GMg8Va8VMMa87NanMMM:lNaRa9Ba88Na9Ia8:Na9EMg8Va8VMMa88Na9Ca89Na9Ha88Na9FMg8Va8VMMa89Na9Da8:Na9Ja89Na9GMg8Va8VMMa8:NanMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaXcefgXal9hmbkdnaCmbcbhCxdkcbhXindna8AaXfRbbTmbaOaXcdtgefydbaX9hmbaYaXfhhaQaefh8Ja8NaXcx2fhAa8PaXaC2cdtfhDcbhEincuhLdnahRbbci9hmbaXhLa8JydbgeaXSmba8PaEcdtgHfhKaDaHfIdbhRaXhLinaLhHcuhLdnaKaeaC2cdtfIdbaR9CmbaHcuSmbaHhLagaec8S2fIdyagaHc8S2fIdy9ETmbaehLkaQaecdtfydbgeaX9hmbkka8PaEcdtfhKa8RaEcltfh8FaXheinaKaeaC2cdtfJbbbbJbbjZagaeaLaLcuSEgHc8S2fIdygR:vaRJbbbb9BEa8FaHaC2cltfgHIdwaAIdwNaHIdbaAIdbNaHIdlaAIdlNMMaHIdxMNUdbaQaecdtfydbgeaX9hmbkaEcefgEaC9hmbkkaXcefgXal9hmbxdkkaCmbcbhCkaiavaoarawaCala8Na8Pazasayasc1efaYa8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaaTmbabhecbhLinaYaeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna5aAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8EaOcdtfydbaASEhCkaeaQaCVaAVBdbaYaOfRbbc3th8Fcjjjj94hCcjjjj94hQdna5aOcdtfydbaHSmbcjjjj94cba8EaHcdtfydbaOSEhQkaKa8FaQVaOVBdbaYaHfRbbc3thOdna5aHcdtfydbaASmbcjjjj94cba8EaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaa6mbkkdnazTmbaaTmbaaheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPaZaU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd:m:H:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8Kjjjjbaak;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:H:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:H:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:g8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:H:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:H:cjbHjjjjbbgKBdCaqciBd2aqamcbyd1:H:cjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0EhvkcbhXaqavcbyd1:H:cjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinaxaiclfydbgrcx2fgvIdbaxaiydbgocx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaocdtfydbgvazarcdtfydbgASavazaYcdtfydbgrSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOarc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiaXcifgXad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:H:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:H:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaPmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd1:H:cjbHjjjjbbgHBdyaHcFeaiz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd:m:H:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:H:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd1:H:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:H:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd:m:H:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk:WCoDud99vue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:H:cjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:H:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhCcbhXadhQcbhLinaeaCcufgiaeai9iEaPcefaeaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kdnaQ:ZgKaH:taD:YgOaC:Y:tg8ENaX:Zg8Fa3:Zga:tNa8FaH:taOaP:Y:tghNaaaK:tNMggJbbbb9BmbaKa8F:taha8EaaaH:tNNNag:vaOMhOkaPaDa3ar0giEhPaXa3aiEhXdna3arSmbaDaCaiEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaCfcd9Theka3aQaiEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekcbhiawakcbyd1:H:cjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgCfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aCfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:H:cjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgCaDcFFFFi0Egicbyd1:H:cjbHjjjjbbgeBdaawcoBd2awaicbyd1:H:cjbHjjjjbbgEBd8KaecFeaCz:tjjjbh3dnadTmbaoJbbjZJbbjZaK:vaPceSENgOaONhKaxcdthxalheinaKaec;8:G:cjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aCzMjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd:m:H:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:H:cjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd:m:H:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd:q:H:cjbgeabcifc98GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:H:cjbgeabcrfc94GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:H:cjbge9Rcifc98GaefgbBd:q:H:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Kedbcj:Gdk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1:Hdkxebbbdbbb:G:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(a(i),{}).then(function(b){t=b.instance,t.exports.__wasm_call_ctors()});function a(b){for(var _=new Uint8Array(b.length),v=0;v<b.length;++v){var S=b.charCodeAt(v);_[v]=S>96?S-97:S>64?S-39:S+4}for(var M=0,v=0;v<b.length;++v)_[M++]=_[v]<60?e[_[v]]:(_[v]-60)*64+_[++v];return _.buffer.slice(0,M)}function s(b){if(!b)throw new Error("Assertion failed")}function r(b){return new Uint8Array(b.buffer,b.byteOffset,b.byteLength)}function o(b,_,v,S){var M=t.exports.sbrk,g=M(v*4),E=M(v*S*4),w=new Uint8Array(t.exports.memory.buffer);w.set(r(_),E),b(g,E,v,S*4),w=new Uint8Array(t.exports.memory.buffer);var I=new Uint32Array(v);return new Uint8Array(I.buffer).set(w.subarray(g,g+v*4)),M(g-M(0)),I}function c(b,_,v){var S=t.exports.sbrk,M=S(_.length*4),g=S(v*4),E=new Uint8Array(t.exports.memory.buffer),w=r(_);E.set(w,M);var I=b(g,M,_.length,v);E=new Uint8Array(t.exports.memory.buffer);var C=new Uint32Array(v);new Uint8Array(C.buffer).set(E.subarray(g,g+v*4)),S(M-S(0));for(var L=0;L<_.length;++L)_[L]=C[_[L]];return[C,I]}function l(b){for(var _=0,v=0;v<b.length;++v){var S=b[v];_=_<S?S:_}return _}function h(b,_,v,S,M,g,E,w,I){var C=t.exports.sbrk,L=C(4),U=C(v*4),D=C(M*g),P=C(v*4),X=new Uint8Array(t.exports.memory.buffer);X.set(r(S),D),X.set(r(_),P);var j=b(U,P,v,D,M,g,E,w,I,L);X=new Uint8Array(t.exports.memory.buffer);var W=new Uint32Array(j);r(W).set(X.subarray(U,U+j*4));var Q=new Float32Array(1);return r(Q).set(X.subarray(L,L+4)),C(L-C(0)),[W,Q[0]]}function d(b,_,v,S,M,g,E,w,I,C,L,U,D){var P=t.exports.sbrk,X=P(4),j=P(v*4),W=P(M*g),Q=P(M*w),z=P(I.length*4),ne=P(v*4),oe=C?P(M):0,ge=new Uint8Array(t.exports.memory.buffer);ge.set(r(S),W),ge.set(r(E),Q),ge.set(r(I),z),ge.set(r(_),ne),C&&ge.set(r(C),oe);var Y=b(j,ne,v,W,M,g,Q,w,z,I.length,oe,L,U,D,X);ge=new Uint8Array(t.exports.memory.buffer);var le=new Uint32Array(Y);r(le).set(ge.subarray(j,j+Y*4));var be=new Float32Array(1);return r(be).set(ge.subarray(X,X+4)),P(X-P(0)),[le,be[0]]}function f(b,_,v,S,M,g,E,w,I,C,L,U,D){var P=t.exports.sbrk,X=P(4),j=P(M*g),W=P(M*w),Q=P(I.length*4),z=P(v*4),ne=C?P(M):0,oe=new Uint8Array(t.exports.memory.buffer);oe.set(r(S),j),oe.set(r(E),W),oe.set(r(I),Q),oe.set(r(_),z),C&&oe.set(r(C),ne);var ge=b(z,v,j,M,g,W,w,Q,I.length,ne,L,U,D,X);oe=new Uint8Array(t.exports.memory.buffer),r(_).set(oe.subarray(z,z+ge*4)),r(S).set(oe.subarray(j,j+M*g)),r(E).set(oe.subarray(W,W+M*w));var Y=new Float32Array(1);return r(Y).set(oe.subarray(X,X+4)),P(X-P(0)),[ge,Y[0]]}function p(b,_,v,S){var M=t.exports.sbrk,g=M(v*S),E=new Uint8Array(t.exports.memory.buffer);E.set(r(_),g);var w=b(g,v,S);return M(g-M(0)),w}function u(b,_,v,S,M,g,E,w){var I=t.exports.sbrk,C=I(w*4),L=I(v*S),U=M?I(v*g):0,D=new Uint8Array(t.exports.memory.buffer);D.set(r(_),L),M&&D.set(r(M),U);var P=b(C,L,v,S,U,g,E,w);D=new Uint8Array(t.exports.memory.buffer);var X=new Uint32Array(P);return r(X).set(D.subarray(C,C+P*4)),I(C-I(0)),X}function y(b,_,v,S,M,g,E,w,I){var C=t.exports.sbrk,L=C(4),U=C(v*4),D=C(M*g),P=C(v*4),X=E?C(M):0,j=new Uint8Array(t.exports.memory.buffer);j.set(r(S),D),j.set(r(_),P),E&&j.set(r(E),X);var W=b(U,P,v,D,M,g,X,w,I,L);j=new Uint8Array(t.exports.memory.buffer);var Q=new Uint32Array(W);r(Q).set(j.subarray(U,U+W*4));var z=new Float32Array(1);return r(z).set(j.subarray(L,L+4)),C(L-C(0)),[Q,z[0]]}function m(b,_,v,S,M,g,E){var w=t.exports.sbrk,I=w(v*4),C=w(M*g),L=w(v*4),U=new Uint8Array(t.exports.memory.buffer);U.set(r(S),C),U.set(r(_),L);var D=b(I,L,v,C,M,g,E);U=new Uint8Array(t.exports.memory.buffer);var P=new Uint32Array(D);return r(P).set(U.subarray(I,I+D*4)),w(I-w(0)),P}var x={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(b){s(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),s(b.length%3==0);var _=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),v=c(t.exports.meshopt_optimizeVertexFetchRemap,_,l(b)+1);if(b!==_)for(var S=0;S<_.length;++S)b[S]=_[S];return v},generatePositionRemap:function(b,_){return s(b instanceof Float32Array),s(b.length%_==0),s(_>=3),o(t.exports.meshopt_generatePositionRemap,b,b.length/_,_)},simplify:function(b,_,v,S,M,g){s(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),s(b.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(S>=0&&S<=b.length),s(S%3==0),s(M>=0);for(var E=0,w=0;w<(g?g.length:0);++w)s(g[w]in x),E|=x[g[w]];var I=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),C=h(t.exports.meshopt_simplify,I,b.length,_,_.length/v,v*4,S,M,E);return C[0]=b instanceof Uint32Array?C[0]:new b.constructor(C[0]),C},simplifyWithAttributes:function(b,_,v,S,M,g,E,w,I,C){s(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),s(b.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(S instanceof Float32Array),s(S.length==M*(_.length/v)),s(M>=0),s(E==null||E instanceof Uint8Array),s(E==null||E.length==_.length/v),s(w>=0&&w<=b.length),s(w%3==0),s(I>=0),s(Array.isArray(g)),s(M>=g.length),s(g.length<=32);for(var L=0;L<g.length;++L)s(g[L]>=0);for(var U=0,L=0;L<(C?C.length:0);++L)s(C[L]in x),U|=x[C[L]];var D=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),P=d(t.exports.meshopt_simplifyWithAttributes,D,b.length,_,_.length/v,v*4,S,M*4,new Float32Array(g),E,w,I,U);return P[0]=b instanceof Uint32Array?P[0]:new b.constructor(P[0]),P},simplifyWithUpdate:function(b,_,v,S,M,g,E,w,I,C){s(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),s(b.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(S instanceof Float32Array),s(S.length==M*(_.length/v)),s(M>=0),s(E==null||E instanceof Uint8Array),s(E==null||E.length==_.length/v),s(w>=0&&w<=b.length),s(w%3==0),s(I>=0),s(Array.isArray(g)),s(M>=g.length),s(g.length<=32);for(var L=0;L<g.length;++L)s(g[L]>=0);for(var U=0,L=0;L<(C?C.length:0);++L)s(C[L]in x),U|=x[C[L]];var D=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),P=f(t.exports.meshopt_simplifyWithUpdate,D,b.length,_,_.length/v,v*4,S,M*4,new Float32Array(g),E,w,I,U);if(b!==D)for(var L=0;L<P[0];++L)b[L]=D[L];return P},getScale:function(b,_){return s(b instanceof Float32Array),s(b.length%_==0),s(_>=3),p(t.exports.meshopt_simplifyScale,b,b.length/_,_*4)},simplifyPoints:function(b,_,v,S,M,g){return s(b instanceof Float32Array),s(b.length%_==0),s(_>=3),s(v>=0&&v<=b.length/_),S?(s(S instanceof Float32Array),s(S.length%M==0),s(M>=3),s(b.length/_==S.length/M),u(t.exports.meshopt_simplifyPoints,b,b.length/_,_*4,S,M*4,g||0,v)):u(t.exports.meshopt_simplifyPoints,b,b.length/_,_*4,void 0,0,0,v)},simplifySloppy:function(b,_,v,S,M,g){s(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),s(b.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(S==null||S instanceof Uint8Array),s(S==null||S.length==_.length/v),s(M>=0&&M<=b.length),s(M%3==0),s(g>=0);var E=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),w=y(t.exports.meshopt_simplifySloppy,E,b.length,_,_.length/v,v*4,S,M,g);return w[0]=b instanceof Uint32Array?w[0]:new b.constructor(w[0]),w},simplifyPrune:function(b,_,v,S){s(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),s(b.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(S>=0);var M=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),g=m(t.exports.meshopt_simplifyPrune,M,b.length,_,_.length/v,v*4,S);return g=b instanceof Uint32Array?g:new b.constructor(g),g}}})();var S_=[.13,.06],E_=[.02,.05],um=2.6,du=(i,e)=>{let t=new Float32Array(i.count*e),n=i.isInterleavedBufferAttribute?i.data.array:i.array,a=i.isInterleavedBufferAttribute?i.data.stride:i.itemSize,s=i.offset||0,r=i.normalized?1/(2**(8*n.BYTES_PER_ELEMENT-(n instanceof Uint8Array||n instanceof Uint16Array?0:1))-1):1;for(let o=0;o<i.count;o++)for(let c=0;c<e;c++)t[o*e+c]=n[o*a+s+c]*r;return t};async function fm(i){await hu.ready;let e=new WeakMap,t=new O,n=(o,c)=>{let l=c==="Pelo"?[.3,.08]:o.index.count<3e4?[.4,.12]:S_,h=c==="Pelo"?[.006,.05]:o.index.count<3e4?[.006,.05]:E_,d=new Uint32Array(o.index.array),f=o.userData,p=[f.urbano,f.sinTapar].map(w=>w??d.length),u=[0,...p,d.length],y=p[0]<d.length,m=du(o.attributes.position,3),x=o.attributes.normal&&du(o.attributes.normal,3),b=o.attributes.uv&&du(o.attributes.uv,2),_=o.attributes.position.count,v=new Float32Array(_*5);for(let w=0;w<_;w++)x&&v.set(x.subarray(w*3,w*3+3),w*5),b&&v.set(b.subarray(w*2,w*2+2),w*5+3);let S=(w,I,C)=>w.length<900?w:hu.simplifyWithAttributes(w,m,3,v,5,[.4,.4,.4,.3,.3],null,Math.floor(w.length/3*I)*3,C,y?["LockBorder"]:[])[0],M=[0,1,2].map(w=>d.subarray(u[w],u[w+1])),g=M.slice(),E=_>65535?Uint32Array:Uint16Array;return[{i:o.index,n:p},...l.map((w,I)=>{let C=g.map((P,X)=>g[X]=S(P,w*M[X].length/Math.max(P.length,1),h[I])),L=new E(C.reduce((P,X)=>P+X.length,0)),U=[],D=0;for(let P of C)L.set(P,D),U.push(D+=P.length);return{i:new wt(L,1),n:U}})]},a=(o,c)=>{let l=e.get(o)[c],h=o.userData.corte,d=h==null?1/0:l.n[h];o.index===l.i&&o.userData.ver===c&&(d===1/0||d===o.drawRange.count)||(o.index=l.i,o.userData.ver=c,o.setDrawRange(0,d))},s=0,r={fuerza:null,lejos(o,c=null){o.onBeforeRender=()=>{let l=o.geometry,h=e.get(l)?.[2];h&&(l.index=h.i,l.userData.ver=-1,l.setDrawRange(0,c===null?1/0:h.n[c]))},o.onBeforeShadow=()=>{}},suma(o){(o.isObject3D?[o]:o).forEach(c=>c.traverse(l=>{if(!l.isMesh||!l.geometry.index)return;let h=l.geometry;e.has(h)||e.set(h,n(h,l.name)),l.onBeforeRender=(d,f,p)=>a(h,r.fuerza??(p!==i?2:s)),l.onBeforeShadow=()=>a(h,2)}))},mira(o){s=i.position.distanceTo(t.copy(o))*Math.tan(i.fov*Math.PI/360)/.384<(s?um-.15:um+.15)?0:1}};return r}var go=[[2,2048,1],[1.5,2048,1],[1.2,1024,2],[.9,1024,3]];function pm(i,e,t){let n=-1,a=0,s=[],r=0,o=0,c=!1,l=performance.now(),h=60,d=f=>{n=f;let[p,u]=go[f];i.setPixelRatio(Math.min(devicePixelRatio,p)),e.shadow.mapSize.x!==u&&(e.shadow.mapSize.set(u,u),e.shadow.map?.dispose(),e.shadow.map=null),i.shadowMap.autoUpdate=go[f][2]===1,i.shadowMap.needsUpdate=!0,s=[],h=20,t(f)};return d(matchMedia("(pointer:coarse)").matches?1:0),document.addEventListener("visibilitychange",()=>{s=[],h=20}),{get nivel(){return n},pon:d,paso(){let f=performance.now(),p=f-l;if(l=f,a++,go[n][2]>1&&a%go[n][2]===0&&(i.shadowMap.needsUpdate=!0),c||document.hidden||p>400){p>400&&(s=[],h=20);return}if(h>0){h--;return}if(s.push(p),s.length<50)return;let u=s.sort((y,m)=>y-m)[25];if(s=[],u<=24){r=0;return}if(n<go.length-1){r||(r=u,o=n),d(n+1);return}c=!0,r&&u>r*.93&&d(o)}}}var A_=.01,mm=.017;function gm(i,e){i.updateMatrixWorld(!0);let t=new O,n=new O,a=["Left","Right"].map(c=>{let l=i.getObjectByName(c+"Foot"),h=i.getObjectByName(c+"ToeBase");return l.getWorldPosition(t),h.getWorldPosition(n),{q:[[l,l.worldToLocal(new O(t.x,e,t.z-.035))],[h,h.worldToLocal(new O(n.x,e,n.z+.01))]],aire:!1,alto:0,calla:0,solto:9}}),s=!1,r=!0,o=[];return{olvida(){r=!0,s=!1},mira(c,l=e){return o.length=0,a.forEach((h,d)=>{let f=9;for(let[p,u]of h.q)f=Math.min(f,p.localToWorld(t.copy(u)).y-l);if(h.calla-=c,h.solto+=c,r){h.aire=f>mm,h.alto=0,h.solto=9;return}if(h.aire){if(h.alto=Math.max(h.alto,f),f<A_&&(h.aire=!1,h.calla<=0)){let p=Math.min(1,.14+h.alto*1.5);o.push({tipo:s?"cae":"paso",pie:d,f:p}),s&&(s=!1,a[1-d].calla=.18),h.calla=.12}}else if(f>mm){h.aire=!0,h.alto=f,h.solto=0;let p=a[1-d];p.aire&&p.solto<.05?(s=!0,o.push({tipo:"despega",f:.6})):s=!1}}),r=!1,o}}}var T_={Aplaudir:[.4,(i,e,t)=>i.toca("palmada",t*(.75+Math.random()*.25))],Bailar:[.25,(i,e)=>i.toca("ritmo",e%32)]};function bm(i){let e="",t=0;return{mira(n,a,s=1){n!==e&&(e=n,t=a<.05?-1e-6:a);let r=T_[n];if(r){let o=Math.floor(t/r[0]+1e-4),c=Math.floor(a/r[0]+1e-4);(t<0||o!==c)&&r[1](i,c,s)}else n==="Beso"&&t<1.52&&a>=1.52&&i.toca("beso");t=a}}}var w_=[0,2,4,7,9,12,14,16,19,21],yt=i=>523.25*2**(i/12);function R_(i,e){let t=(u,y)=>u+Math.random()*(y-u),n=i.sampleRate*2,a=i.createBuffer(1,n,i.sampleRate),s=a.getChannelData(0);for(let u=0;u<n;u++)s[u]=Math.random()*2-1;let r=u=>{if(!u||!i.createStereoPanner)return e;let y=i.createStereoPanner();return y.pan.value=u,y.connect(e),y},o=(u,y,m,x,b)=>{let _=i.createGain();return _.gain.setValueAtTime(0,u),_.gain.linearRampToValueAtTime(y,u+m),_.gain.exponentialRampToValueAtTime(y*.001,u+m+x),_.gain.linearRampToValueAtTime(0,u+m+x+.01),_.connect(b),_},c=(u,y,m,x,b,_,v,S,M=e)=>{let g=i.createBufferSource(),E=i.createBiquadFilter();g.buffer=a,g.loop=!0,E.type=y,E.Q.value=b,E.frequency.setValueAtTime(m,u),E.frequency.exponentialRampToValueAtTime(x,u+v+S),g.connect(E).connect(o(u,_,v,S,M)),g.start(u,Math.random()*1.9),g.stop(u+v+S+.02)},l=(u,y,m,x,b,_,v,S=e)=>{let M=i.createOscillator();M.type=y,M.frequency.setValueAtTime(m,u),M.frequency.exponentialRampToValueAtTime(x,u+_+v),M.connect(o(u,b,_,v,S)),M.start(u),M.stop(u+_+v+.02)},h=(u,y,m)=>{let x=t(420,1300);l(u,"sine",x,x*t(1.4,1.9),y,.004,t(.03,.07),m)},d={paso(u,y=.4,m=0,x=!1,b=i.currentTime){let _=r(m*.12),v=t(.92,1.08),S=x?.62:1,M=.25+.75*y;if(u==="agua"){d.salpica(.16+y*.4,m,b);return}if(u==="hierba"){c(b,"bandpass",2600*v,1500*v,.7,.42*M,.012,.1,_);for(let w=0;w<3;w++)c(b+t(.01,.08),"highpass",3800,3e3,.5,.12*M,.002,.018,_);l(b,"sine",105*v,62,.28*M,.004,.07,_);return}if(u==="caja"){l(b,"sine",150*v,96,.5*M,.003,.13,_),l(b,"triangle",262*v,215,.14*M,.002,.07,_),c(b,"bandpass",1500*S*v,900,1,.42*M,.002,.03,_);return}let g=u==="piedra"?1.35:1;l(b,"sine",165*v*g,72,.42*M,.003,.065,_),c(b,"bandpass",2100*S*v*g,1100*S,1.1,.62*M*S,.002,.032,_);let E=b+.052-.022*y;c(E,"bandpass",1500*S*v*g,900*S,1,.34*M*S,.003,.028,_)},despega(u=.6,y=i.currentTime){c(y,"bandpass",420,1500,.9,.7*u,.07,.17)},cae(u,y=.7,m=!1,x=i.currentTime){if(u==="agua"){d.salpica(.5+.5*y,0,x);return}l(x,"sine",112,46,.62*y,.003,.15),d.paso(u,y,-1,m,x),d.paso(u,y*.8,1,m,x+.018)},salpica(u=.5,y=0,m=i.currentTime){let x=r(y*.12),b=t(.9,1.1);c(m,"bandpass",760*b,1900*b,.8,.95*u,.008,.1+.24*u,x),c(m+.012,"highpass",3600,5200,.5,.24*u,.012,.08+.2*u,x);for(let _=0,v=2+Math.round(6*u);_<v;_++)h(m+t(.02,.1+.3*u),t(.07,.17)*(.4+u*.6),x)},gota(u=i.currentTime){h(u,t(.05,.11),r(t(-.3,.3)))},corazon(u=0,y=i.currentTime){let m=(b,_,v)=>{l(_,"sine",yt(b),yt(b),v,.004,.55),l(_,"sine",yt(b)*2,yt(b)*2,v*.35,.003,.28),l(_,"triangle",yt(b)*3.01,yt(b)*3.01,v*.1,.002,.09)},x=w_[Math.max(0,Math.min(9,u))];m(x,y,.24),m(x+7,y+.085,.2)},aleteo(u=.6,y=i.currentTime){let m=r(t(-.4,.4));for(let x=0;x<8;x++)c(y+x*.052,"bandpass",900,520,.8,.55*u*(1-x*.09),.008,.03,m)},trino(u=.6,y=0,m=i.currentTime){let x=r(y),b=t(.85,1.2),_=2+Math.floor(t(0,4)),v=Math.random()<.5;for(let S=0;S<_;S++){let M=m+S*t(.1,.13),g=(v?2900+S*170:3700-S*150)*b;l(M,"sine",g,g*(S%2?1.28:.82),.11*u,.012,.055,x),l(M,"sine",g*2,g*1.7,.018*u,.01,.03,x)}},grillo(u=.6,y=0,m=i.currentTime){let x=r(y),b=t(3900,4500);for(let _=0;_<3;_++)for(let v=0;v<3;v++)l(m+_*.17+v*.024,"sine",b,b*.985,.055*u,.006,.012,x)},palmada(u=.8,y=i.currentTime){let m=t(.92,1.1);c(y,"bandpass",1250*m,1e3*m,1.3,.75*u,.001,.055),c(y+.004,"highpass",2600,2200,.6,.3*u,.001,.03),c(y+.02,"bandpass",900*m,700,.8,.14*u,.004,.11)},beso(u=i.currentTime){c(u,"bandpass",1900,3600,3,.34,.03,.035),l(u+.045,"sine",900,2100,.13,.004,.05),l(u+.16,"sine",yt(7),yt(7),.09,.02,.5),l(u+.27,"sine",yt(12),yt(12),.08,.02,.7)},cambio(u=i.currentTime){c(u,"bandpass",380,2300,.9,.55,.42,.32),c(u+.1,"highpass",3200,6500,.5,.07,.35,.45),[0,4,7,12,16,19,24].forEach((y,m)=>{let x=u+.4+m*.055,b=r(.35*Math.sin(m*2.1));l(x,"sine",yt(y)*2,yt(y)*2,.075-.005*m,.004,.42,b),l(x,"sine",yt(y)*4,yt(y)*4,.018,.003,.18,b)})},pip(u=i.currentTime){l(u,"triangle",yt(0),yt(0),.22,.004,.16)},ya(u=i.currentTime){for(let y of[12,16,19])l(u,"triangle",yt(y),yt(y),.13,.004,.5)},tarde(u=i.currentTime){[7,4,0].forEach((y,m)=>l(u+m*.17,"triangle",yt(y),yt(y)*.985,.17,.006,.34))},medalla(u=2,y=i.currentTime){let m=[[0,4,7,12,16,19,24],[0,4,7,12,16],[0,4,7]][u];for(let[b,_]of[[1,.13],[2.76,.07],[5.4,.035]])l(y,"sine",yt(12)*b,yt(12)*b,_,.002,.9/b+.3);m.forEach((b,_)=>{let v=y+.16+_*.075;l(v,"triangle",yt(b),yt(b),.15,.005,.4),l(v,"sine",yt(b)*2,yt(b)*2,.05,.004,.3)});let x=y+.22+m.length*.075;if(m.slice(0,4).forEach(b=>l(x,"triangle",yt(b),yt(b),.1,.02,[1.8,1.2,.8][u])),!u)for(let b=0;b<9;b++)l(x+b*.06,"sine",yt(24+[0,4,7,12][b%4]),yt(24+[0,4,7,12][b%4]),.035,.003,.22,r(Math.sin(b*2)*.5))},ritmo(u,y=i.currentTime){let m=u>>1,x=[0,0,-4,-4,3,3,-2,-2,0,0,-4,-4,5,5,-2,0];u&1?c(y,"highpass",7e3,6500,.5,.055,.001,.035):(l(y,"sine",128,44,.36,.002,.17),m&1&&(c(y,"bandpass",1500,1200,.9,.22,.001,.1),c(y,"highpass",3500,3e3,.5,.07,.001,.06)));let b=110*2**(x[m]/12);u%4!==2&&l(y,"triangle",b,b,.24,.006,u&1?.12:.2),(u%8===3||u%8===6)&&[12,12+(x[m]===0||x[m]===5?3:4),19].forEach(_=>{let v=220*2**((x[m]+_-12)/12);l(y,"triangle",v,v,.06,.005,.16)})},victoria(u=i.currentTime){[0,4,7,12,7,12,16].forEach((y,m)=>{let x=u+m*.13;l(x,"triangle",yt(y),yt(y),.2,.006,.42),l(x,"sine",yt(y)*2,yt(y)*2,.07,.004,.25)}),[0,4,7,12,16].forEach(y=>l(u+.95,"triangle",yt(y),yt(y),.11,.02,1.5))}},f=null;d.agua=u=>{if(!f){if(u<.01)return;let y=i.createBufferSource(),m=i.createBiquadFilter(),x=i.createBiquadFilter(),b=i.createGain(),_=i.createOscillator(),v=i.createGain();y.buffer=a,y.loop=!0,m.type="bandpass",m.frequency.value=620,m.Q.value=.6,x.type="lowpass",x.frequency.value=1500,b.gain.value=0,_.frequency.value=.23,v.gain.value=170,_.connect(v).connect(m.frequency),y.connect(m).connect(x).connect(b).connect(e),y.start(),_.start(),f={g:b,v:-1}}(Math.abs(u-f.v)>.01||!u&&f.v)&&(f.v=u,f.g.gain.setTargetAtTime(u*.12,i.currentTime,.25)),u>.05&&Math.random()<u*.035&&d.gota()};let p=null;return d.brisa=u=>{if(!p){let m=i.createBufferSource(),x=i.createBiquadFilter(),b=i.createGain();m.buffer=a,m.loop=!0,x.type="bandpass",x.frequency.value=380,x.Q.value=.5,b.gain.value=0,m.connect(x).connect(b).connect(e),m.start(),p={f:x,g:b,t:-9}}let y=i.currentTime;y-p.t>.4&&(p.t=y,p.g.gain.setTargetAtTime(u*.05,y,.8),p.f.frequency.setTargetAtTime(300+260*u,y,.8))},d}var I_='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>',C_='<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>',N_='<path d="M16 9.500l5 5M21 9.500l-5 5"/></svg>';function xm(i){let e=window.AudioContext||window.webkitAudioContext;if(!e)return i.hidden=!0,{toca(){},agua(){},brisa(){},cambia(){},hace(){return null}};let t=!0,n=null,a=null,s=null;try{t=localStorage.getItem("dise-sonido")!=="no"}catch{}let r=()=>{i.innerHTML=I_+(t?C_:N_),i.title=t?"Silenciar":"Activar sonido",i.setAttribute("aria-label",i.title)},o=()=>{if(!(!t||document.hidden)){if(!n){try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}n=new e({latencyHint:"interactive"});let f=n.createDynamicsCompressor();f.threshold.value=-14,f.ratio.value=5,f.attack.value=.002,f.release.value=.12,s=n.createGain(),s.gain.value=.8,s.connect(f).connect(n.destination),a=R_(n,s)}n.state!=="running"&&n.resume().catch(()=>{})}},c=()=>{t=!t;try{localStorage.setItem("dise-sonido",t?"si":"no")}catch{}r(),t?o():n?.suspend().catch(()=>{})};for(let f of["pointerdown","pointerup","keydown","click"])addEventListener(f,p=>{i.contains(p.target)||o()},{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{n&&(document.hidden?n.suspend().catch(()=>{}):o())}),i.addEventListener("click",()=>{c(),i.blur()}),r(),i.hidden=!1;let l={},h={},d=()=>t&&a&&n.state==="running";return{cambia:c,toca(f,...p){if(!d())return;let u=n.currentTime,y={salpica:.07,gota:.05}[f]||0;y&&u-(l[f]??-9)<y||(l[f]=u,a[f](...p))},agua(f){d()&&a.agua(f)},brisa(f){d()&&a.brisa(f)},hace(f,p){return d()?h[f]??=p(n,s):null}}}var bu={};Im(bu,{ANCHO:()=>ji,ANDA:()=>Ol,ARBOLES:()=>xo,BANCO:()=>An,CAJAS:()=>ga,CAMINO:()=>yo,CARRERA:()=>Wn,CORAZONES:()=>Za,CORRE:()=>fu,CUERPO:()=>P_,G:()=>U_,LETRAS:()=>bo,NIVEL:()=>mn,NIVELES:()=>Wi,PASO:()=>L_,PILA:()=>Ja,RADIO:()=>Gi,SALTO:()=>D_,SOLIDOS:()=>ba,VIA:()=>ti,mueve:()=>gu,nueva:()=>kl,pisado:()=>Bl,pon:()=>zl,suelo:()=>uu});var Ja=1.12,P_=.24,L_=.23,U_=11.5,D_=4.35,Ol=1.6,fu=4,at=(i,e,t,n,a,s)=>({x0:i-t/2,x1:i+t/2,z0:e-n/2,z1:e+n/2,h:a,color:s}),Ka=(i,e,t,n,a=0)=>({...i,mov:{eje:e,a:t,per:n,f:a,x0:i.x0,x1:i.x1,z0:i.z0,z1:i.z1,h:i.h}}),Fl=i=>i.map(([e,t,n])=>({x:e,z:t,t:n,r:.2*n})),Wi=[{nombre:"El jard\xEDn",letras:[["D",-2.55],["I",-1.1],["S",.2],["E",1.85]].map(([i,e])=>({l:i,x:e,z:-5.2,a:i==="I"?.5:1.25,h:1.55,f:.7})),cajas:[at(4.1,-3.2,1.2,1.2,.5,"crema"),at(4.4,-4.4,1.1,1.1,1.02,"venda"),at(3.35,-5.2,.95,.95,1.3,"crema"),at(-5.4,1.4,1.3,1.3,.45,"crema"),at(-6.6,2.3,1.1,1.1,.95,"pelo"),at(-6.6,3.8,1.1,1.1,1.45,"crema"),at(5.6,3.6,2.4,.5,.42,"venda"),at(2.6,7.2,1,1,.55,"pelo"),at(-3,-1.9,.8,.8,.4,"crema")],banco:[-1.2,4.6],arboles:Fl([[-8.6,-2.8,1.1],[-7.6,-5.8,1.3],[8.4,-4.8,1.2],[8.9,.4,.95],[7.4,7,1.25],[-1.9,9.6,1.15],[-8.3,6.6,1],[-4.8,8.4,.85],[4.7,9.4,.95],[-9.8,1,.9],[.8,-9.2,1.2],[-4.2,-8.9,1],[5.6,-8.4,.9]]),corazones:[[0,.55,0],[4.4,1.52,-4.4],[-2.55,2.05,-5.2],[1.85,2.05,-5.2],[-6.6,1.95,3.8],[5.6,.9199999999999999,3.6],[2.6,1.6,7.2],[-7,.5,-3.6],[7.2,.5,-1.4],[-3.4,.5,6.9]],camino:[[-1.2,3.2],[-1.3,4],[1.9,3.4],[2.3,4.5],[2.5,5.6],[2.9,-1.6],[3.5,-2.2],[-2.9,.6],[-3.7,.9],[-4.4,1.2],[-2.2,-2.6],[-2,-3.6],[3.4,1.6],[4.4,2.3]]},{nombre:"El mirador",letras:[],cajas:[at(-4.1,-3.3,1.3,1.3,.6,"crema"),at(-4.1,-4.6,1.3,1.3,1.2,"venda"),at(-4.1,-5.9,1.3,1.3,1.8,"crema"),at(-5.4,-5.9,1.3,1.3,2.4,"pelo"),at(-5.4,-4.6,1.3,1.3,3,"venda"),at(-6.2,4.8,3,3,.45,"crema"),at(-6.2,4.8,2,2,.9,"pelo"),at(-6.2,4.8,1,1,1.35,"crema"),at(3.1,-7.4,1,1,.5,"crema"),at(0,-7.4,5,.5,1,"pelo"),at(6.6,6.4,1.1,1.1,.5,"crema"),at(8,5.1,1.1,1.1,1,"venda"),at(8.8,2.9,1.1,1.1,1,"crema"),at(8.9,.75,1.1,1.1,1.2,"pelo"),at(8.6,-1.4,1.1,1.1,1.4,"venda")],banco:[2.2,5],arboles:Fl([[-9.2,-2.2,1.1],[-8.4,-6.6,1.25],[-2,-9.6,1.1],[3.6,-9.4,.95],[6.6,-7.2,1.2],[9.3,-5,.9],[-10,2.4,.95],[-7.4,8.2,1.15],[-3,9.7,.9],[4.4,9.4,1.2]]),corazones:[[0,.55,0],[-4.1,2.3,-5.9],[-5.4,3.5,-4.6],[-6.2,1.85,4.8],[-2.1,1.5,-7.4],[8.8,1.5,2.9],[8.6,1.9,-1.4],[3.6,.5,-3.4],[-9.3,.5,.2],[1.4,.5,8.8]],camino:[[1.6,3.2],[2,4],[-1.9,2.8],[-2.9,3.5],[-3.9,4.2],[-2.2,-1.9],[-3,-2.4],[2.5,-1.9],[3,-2.6],[3.3,2.9],[4.3,4],[5.3,5.2],[1.6,-4.6],[2.3,-5.8]]},{nombre:"La noche",letras:[],cajas:[Ka(at(-5.2,-4.2,1.3,1.3,1.2,"movil"),"h",1.08,7,.75),at(-6.6,-4.2,1.3,1.3,2.6,"pelo"),at(2.6,-6.4,1.1,1.1,.5,"crema"),Ka(at(5.37,-6.4,1.2,1.2,1,"movil"),"x",1.1,6),at(8.2,-6.4,1.2,1.2,1.5,"venda"),at(8.4,-.6,1.1,1.1,.6,"crema"),Ka(at(8.4,2.4,1.1,1.1,1.1,"movil"),"z",1.2,6),at(8.4,5.4,1.1,1.1,1.6,"venda"),Ka(at(-7.4,3.4,1.2,1.2,.91,"movil"),"h",.79,6,.25),at(-7.4,4.75,1.2,1.2,2,"crema"),Ka(at(0,-3.4,1.4,.8,.42,"movil"),"x",1.9,7)],banco:[1.6,4.8],arboles:Fl([[-9.4,-1.9,1.1],[-8,-7,1.25],[-2.4,-9.4,1.15],[1.4,-9.8,.9],[5.4,-9,1.1],[10.2,-3.4,.85],[-10.2,3.2,.9],[-6.4,8.4,1.2],[-.6,10,.95],[5.8,8.4,1.15]]),corazones:[[0,.55,0],[-6.6,3.1,-4.2],[5.4,2,-6.4],[8.2,2,-6.4],[8.4,2.1,5.4],[-7.4,2.5,4.75],[0,1.3,-3.4],[-3,.5,7.4],[3.4,.5,7.9],[-9.3,.5,.8]],camino:[[1.2,3.1],[1.5,3.9],[-1.8,2.9],[-2.4,4],[-2.7,5.2],[-2.6,-1.6],[-3.4,-2.4],[2.5,-1.8],[2.7,-3],[2.7,-4.2],[3.4,.2],[4.7,0],[6,-.2]]},{nombre:"La carrera",letras:[],radio:16,carrera:{sale:[-3,13.5,Math.PI/2],plazo:[8,4,5,3.5,3,4,4,5,3.5,5],oro:30,plata:38},via:[[-4.6,13.5],[0,13.5],[5,13.5],[9.3,11.7],[12.6,9.2],[13.5,6.6],[13.5,1],[13.5,-4.8],[12.4,-7.9],[9.4,-10.2],[5.2,-12.2],[1,-12.5],[-3.4,-12.5],[-7.4,-11.6],[-10.9,-10.1],[-13.1,-8],[-13.5,-5],[-13.5,0],[-13.5,3.6],[-12.6,5.7],[-10.4,6.2],[-6,6.2],[-3.2,5.2],[-1.2,2.8],[0,0]],cajas:[at(1.2,13.5,.36,2.3,.45,"venda"),at(4.9,13.5,.36,2.3,.45,"venda"),at(13.5,5.7,1.7,2.6,.5,"crema"),at(13.5,2.55,1.6,2.5,1,"venda"),at(13.5,-1.1,1.6,2.2,1,"crema"),at(13.5,-4.4,1.6,2.1,1.2,"pelo"),at(12.2,-1.1,1,1,.5,"crema"),at(12.2,-4.4,1,1,.6,"crema"),Ka(at(2.6,-12.5,.36,1.7,.45,"movil"),"z",1,3.2),Ka(at(-2.2,-12.5,.36,1.7,.45,"movil"),"z",1,3.2,.5),at(-13.5,-6.1,1.7,2.6,.5,"crema"),at(-13.5,-1.8,.9,5,1,"pelo"),at(-13.5,2.9,1.7,2.2,1.2,"venda"),at(-12.5,-1.2,1.1,1,.5,"crema"),at(-12.2,2.9,1,1,.6,"crema"),at(-9.2,6.2,.36,2.2,.45,"venda"),at(-5.4,6.2,.36,2.2,.45,"venda")],banco:[4.6,6],arboles:Fl([[9.3,-6.3,1],[6.6,-8.6,1],[-6.2,-8.7,.95],[-9.4,-6.8,.95],[6.2,-5.4,1.2],[-6.4,-5.8,1.25],[7.6,2.2,1],[-7.4,.8,1.1],[-3.2,-15,1],[1.4,-7.6,.9],[8.2,7.4,.9],[-8.4,11.4,1.2],[-3.6,9.6,.85],[-12.6,9,1]]),corazones:[[1.2,1.5,13.5],[9.3,.5,11.7],[13.5,1.5,-1.1],[13.5,1.7,-4.4],[9.9,.5,-9.7],[.2,.5,-12.5],[-9.7,.5,-10.7],[-13.5,1.5,-1.8],[-13.5,1.7,2.9],[0,.55,0]],camino:[]}];function F_(i){let e=[];for(let t=0;t<i.length-1;t++){let[n,a,s,r]=[i[Math.max(0,t-1)],i[t],i[t+1],i[Math.min(i.length-1,t+2)]],o=Math.ceil(Math.hypot(s[0]-a[0],s[1]-a[1])/.25);for(let c=0;c<o;c++){let l=c/o;e.push([0,1].map(h=>.5*(2*a[h]+(s[h]-n[h])*l+(2*n[h]-5*a[h]+4*s[h]-r[h])*l*l+(3*a[h]-n[h]-3*s[h]+r[h])*l*l*l)))}}return e.push(i.at(-1)),e}var bo,ga,An,xo,Za,yo,ba,Wn=null,ti=[],Gi=11.5,mn=0,ji=1.15,pu=[],Bl=(i,e,t=0)=>yo.some(n=>Math.hypot(i-n[0],e-n[1])<.4+t)||ti.some(n=>Math.hypot(i-n[0],e-n[1])<ji+t);function zl(i){let e=Wi[i];mn=i,Gi=e.radio||11.5,Wn=e.carrera||null,ti=e.via?F_(e.via):[],bo=e.letras,ga=e.cajas,An={x:e.banco[0],z:e.banco[1],giro:Math.PI,ancho:1.5,h:.4},xo=e.arboles,Za=e.corazones,yo=e.camino,ba=[...ga,...bo.map(t=>at(t.x,t.z,t.a,t.f,t.h)),at(An.x,An.z,An.ancho,.42,An.h)],pu=ga.filter(t=>t.mov),mu(0)}function mu(i,e){for(let t of pu){let n=t.mov,a=n.a*Math.sin((i/n.per+n.f)*Math.PI*2),s=t.x0,r=t.z0,o=e&&!e.aire&&e.x>t.x0&&e.x<t.x1&&e.z>t.z0&&e.z<t.z1&&Math.abs(e.y-t.h)<.12;n.eje==="h"?t.h=n.h+a:n.eje==="x"?(t.x0=n.x0+a,t.x1=n.x1+a):(t.z0=n.z0+a,t.z1=n.z1+a),o&&(e.x+=t.x0-s,e.z+=t.z0-r,n.eje==="h"&&(e.y=t.h))}}zl(0);function uu(i,e,t,n=.07){let a=0,s=Math.hypot(i,e);s>1.12&&s<1.12+.075&&(a=.096);for(let r of ba)r.h>a&&r.h<=t+.23&&i>r.x0-n&&i<r.x1+n&&e>r.z0-n&&e<r.z1+n&&(a=r.h);return a}function kl(){mu(0);let[i,e,t]=Wn?.sale||[0,3,0];return{t:0,x:i,y:0,z:e,vx:0,vy:0,vz:0,giro:t,aire:!1,prepara:0,tAire:0,cae:0,dura:.7,cogidos:new Set}}var O_=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i));function gu(i,e,t){i.t+=t,pu.length&&mu(i.t,i);let n={},a=Math.min(1,Math.hypot(e.x,e.z)),s=a<.08?0:a*(e.corre?4:1.6),r=1-Math.exp(-t*(i.aire?4:s?8:11)),o=a>.08?e.x/Math.hypot(e.x,e.z):0,c=a>.08?e.z/Math.hypot(e.x,e.z):0;if(i.vx+=(o*s-i.vx)*r,i.vz+=(c*s-i.vz)*r,!s&&Math.hypot(i.vx,i.vz)<.03&&(i.vx=i.vz=0),a>.08){let h=O_(i.giro,Math.atan2(o,c)),d=(i.aire?4:11)*t;i.giro+=Math.max(-d,Math.min(d,h*Math.min(1,t*13)))}i.cae=Math.max(0,i.cae-t),e.salta&&!i.prepara&&(i.aire?i.cae>0&&(i.prepara=1e-4):i.prepara=.11),i.prepara&&(i.prepara-=t,i.prepara<=0&&(i.prepara=0,(!i.aire||i.cae>0)&&(i.aire=!0,i.cae=0,i.vy=4.35,i.tAire=0,i.dura=2*4.35/11.5,n.salto=!0))),i.x+=i.vx*t,i.z+=i.vz*t;for(let h=0;h<2;h++){for(let f of ba){if(f.h<=i.y+(i.aire&&i.vy<=0?.12:i.aire?.02:.23))continue;let p=Math.max(f.x0,Math.min(f.x1,i.x)),u=Math.max(f.z0,Math.min(f.z1,i.z)),y=i.x-p,m=i.z-u,x=Math.hypot(y,m);if(!(x>=.24))if(x>1e-6)i.x=p+y/x*.24,i.z=u+m/x*.24;else{let b=[[i.x-f.x0,-1,0],[f.x1-i.x,1,0],[i.z-f.z0,0,-1],[f.z1-i.z,0,1]].sort((_,v)=>_[0]-v[0])[0];i.x+=b[1]*(b[0]+.24),i.z+=b[2]*(b[0]+.24)}}for(let f of xo){let p=i.x-f.x,u=i.z-f.z,y=Math.hypot(p,u)||1e-6,m=f.r+.24;y<m&&(i.x=f.x+p/y*m,i.z=f.z+u/y*m)}let d=Math.hypot(i.x,i.z);d>Gi&&(i.x*=Gi/d,i.z*=Gi/d)}let l=uu(i.x,i.z,i.y+(i.aire?-.11:0));if(i.aire){i.tAire+=t,i.vy-=11.5*t,i.y+=i.vy*t;let h=uu(i.x,i.z,i.y+.12-.23+Math.max(0,-i.vy*t));i.vy<=0&&i.y<=h&&(n.aterriza=-i.vy,i.y=h,i.vy=0,i.aire=!1)}else l<i.y-.23?(i.aire=!0,i.vy=0,i.tAire=.36,i.dura=.7,i.cae=.15,n.cae=!0):i.y+=(l-i.y)*(1-Math.exp(-t*16));return Za.forEach(([h,d,f],p)=>{!i.cogidos.has(p)&&(!Wn||p===i.cogidos.size)&&Math.hypot(i.x-h,i.z-f)<.5&&d>i.y-.35&&d<i.y+1.75&&(i.cogidos.add(p),n.corazon=p)}),n.v=Math.hypot(i.vx,i.vz),n}var ym=i=>440*2**((i-69)/12),B_=[0,2,4,7,9],xu=[{paso:.36,suelto:.62,tono:60,onda:"triangle",acordes:[[48,55,60,64,71],[45,52,60,64,67],[41,53,57,60,64],[43,55,59,62,64]]},{paso:.42,suelto:.55,tono:53,onda:"triangle",acordes:[[41,53,57,60,64],[38,53,57,60,65],[46,53,58,62,65],[43,53,58,60,64]]},{paso:.52,suelto:.4,tono:60,onda:"sine",acordes:[[45,52,59,64,67],[41,52,57,60,67],[48,55,59,64,67],[40,52,55,59,62]]},{paso:.235,suelto:.74,tono:60,onda:"triangle",acordes:[[48,55,60,64,67],[43,55,59,62,67],[45,52,60,64,69],[41,53,57,60,65]]}];function Hl(i,e){let t=i.createGain(),n=i.createGain(),a=i.createConvolver(),s=i.createGain();t.gain.value=0,s.gain.value=.5;{let b=Math.floor(i.sampleRate*1.9),_=i.createBuffer(2,b,i.sampleRate);for(let v=0;v<2;v++){let S=_.getChannelData(v),M=0;for(let g=0;g<b;g++)M+=(Math.random()*2-1-M)*.35,S[g]=M*(1-g/b)**3}a.buffer=_}n.connect(t),n.connect(s).connect(a).connect(t),t.connect(e);let r=xu[0],o=0,c=0,l=0,h=!1,d=null,f=0,p=(b,_,v,S,M,g)=>{let E=i.createOscillator(),w=i.createGain();return E.type=S,E.frequency.value=ym(_),w.gain.setValueAtTime(0,b),w.gain.linearRampToValueAtTime(v,b+M),w.gain.exponentialRampToValueAtTime(v*.002,b+M+g),E.connect(w).connect(n),E.start(b),E.stop(b+M+g+.03),E},u=(b,_,v)=>{p(b,_,v,r.onda,.006,1.5),p(b,_+12,v*.28,"sine",.004,.7),p(b,_+19.02,v*.07,"sine",.003,.25)},y=(b,_,v)=>{let S=i.createBiquadFilter(),M=i.createGain();S.type="lowpass",S.frequency.setValueAtTime(420,b),S.frequency.linearRampToValueAtTime(900,b+v*.5),S.frequency.linearRampToValueAtTime(420,b+v+1.2),M.gain.setValueAtTime(0,b),M.gain.linearRampToValueAtTime(1,b+1.3),M.gain.setValueAtTime(1,b+v-.3),M.gain.linearRampToValueAtTime(0,b+v+1.2),S.connect(M).connect(n),_.forEach((g,E)=>{for(let w of E?[-4,4]:[0]){let I=i.createOscillator();I.type=E?"sawtooth":"sine",I.frequency.value=ym(g),I.detune.value=w;let C=i.createGain();C.gain.value=E?.011:.085,I.connect(C).connect(S),I.start(b),I.stop(b+v+1.25)}})},m=()=>{let b=5+Math.floor(Math.random()*3),_=v=>r.tono+12*Math.floor(v/5)+B_[(v%5+5)%5];return Array.from({length:32},(v,S)=>{let M=S%4===0;if(S%8===7||Math.random()>(M?r.suelto+.25:r.suelto*.62))return null;b+=Math.floor(Math.random()*5)-2,b=Math.max(1,Math.min(10,b));let g=_(b);return M&&(g=r.acordes[Math.floor(S/8)].slice(1).flatMap(w=>[w,w+12]).reduce((w,I)=>Math.abs(I-g)<Math.abs(w-g)?I:w)),g})},x=(b,_)=>{let v=Math.floor(b/8)%4,S=b%8,M=Math.floor(b/32);if(S===0&&y(_,r.acordes[v],r.paso*8),b%32===0){if(!d||M%4===0)d=m();else if(M%2){let w=m();d=d.map((I,C)=>C>=24?w[C]:I)}}let g=.9+Math.random()*.2,E=_+Math.random()*.012;if(M%4!==3&&d[b%32]!==null&&u(E,d[b%32],.05*g),S%2===0&&Math.random()<r.suelto+.2){let w=r.acordes[v];p(E,w[1+[0,2,1,3][S/2]],.03*g,"sine",.012,1.1)}};return{nivel(b){r!==xu[b]&&(r=xu[b],o=0,d=null,c=Math.max(c,i.currentTime+.6))},pon(b){b!==h&&(h=b,t.gain.cancelScheduledValues(i.currentTime),t.gain.setTargetAtTime(b?.75:0,i.currentTime,b?.9:.18),b&&c<i.currentTime&&(c=i.currentTime+.15))},calla(b){l=i.currentTime+b},paso(b=i.currentTime+.5){let _=i.currentTime;if(!h)return;let v=_<l;for(v!==f&&(f=v,t.gain.setTargetAtTime(v?.12:.75,_,.35)),c<_-.2&&(c=_+.1);c<b;)x(o++,c),c+=r.paso}}}var qs=140;function vm(i){let e=new vt,t=new Float32Array(qs*3),n=new Float32Array(qs*2),a=new Float32Array(qs*3),s=[];for(let p=0;p<qs;p++)s.push({t:9,d:1,v:new O,r:0});e.setAttribute("position",new wt(t,3)),e.setAttribute("dato",new wt(n,2)),e.setAttribute("tono",new wt(a,3));let r={alto:{value:700}},o=new rn({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:"attribute vec2 dato; attribute vec3 tono; varying float a; varying vec3 c; uniform float alto; void main(){a=dato.y; c=tono; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=a>0.?dato.x*projectionMatrix[1][1]*alto/max(-p.z,.3):0.;}",fragmentShader:`varying float a; varying vec3 c; void main(){float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c,a*(1.-smoothstep(.1,1.,d))); if(gl_FragColor.a<.004)discard;
#include <colorspace_fragment>
}`}),c=new Zn(e,o);c.frustumCulled=!1,c.renderOrder=3,c.visible=!1,i.add(c);let l=0,h=0,d=new He,f=(p,u)=>p+Math.random()*(u-p);return{echa(p,u,y,m,x,b,_,v,S=!1){d.set(v);for(let M=0;M<p;M++){let g=l++%qs,E=s[g],w=S?(M+Math.random()*.6)/p*6.2832:Math.random()*6.2832,I=S?f(.7,1.2)*_:f(0,.28);E.t=0,E.d=f(.5,.95)*(.7+.5*_),E.r=f(.07,.14)*(.6+.7*_),E.a=f(.5,.8)*(.55+.45*_),E.v.set(x*f(.5,1)+Math.sin(w)*I,f(.18,.55)*_,b*f(.5,1)+Math.cos(w)*I);let C=S?.1:.05;t[g*3]=u+Math.sin(w)*C,t[g*3+1]=y+.03,t[g*3+2]=m+Math.cos(w)*C;let L=f(.94,1.08);a[g*3]=d.r*L,a[g*3+1]=d.g*L,a[g*3+2]=d.b*L}},paso(p,u){r.alto.value=u/2,h=0;for(let y=0;y<qs;y++){let m=s[y];if(m.t>=m.d){n[y*2+1]=0;continue}m.t+=p,h++;let x=Math.min(1,m.t/m.d),b=Math.exp(-p*3.2);m.v.x*=b,m.v.z*=b,m.v.y=m.v.y*b-.12*p;for(let _=0;_<3;_++)t[y*3+_]+=m.v.getComponent(_)*p;n[y*2]=m.r*(1+2.6*Math.sqrt(x)),n[y*2+1]=m.a*Math.min(1,x*9)*(1-x)**1.4}if(c.visible=h>0,h)for(let y of["position","dato","tono"])e.attributes[y].needsUpdate=!0}}}var Vl=.1,z_=["Reposo","Caminar","Correr","Saltar"],Gl=(i,e,t)=>i+(e-i)*t,k_=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t,Ys=Kt.clamp;function _m({escena:i,m:e,lig:t,y0:n,marca:a,trae:s,ropa:r}){let o=w=>"dise-fantasma-"+(w+1),c=w=>{try{let I=JSON.parse(localStorage.getItem(o(w)));return I&&I.c===a()&&I.d.length>=12?I:null}catch{return null}},l=[],h=[],d=null,f=null,p=null,u={},y=null,m=0,x="",b="",_=null,v={fuerza:{value:0}},S=!0;try{S=localStorage.getItem("dise-sombra")!=="no"}catch{}let M=new sn({color:"#3f86e8",transparent:!0,fog:!1});M.onBeforeCompile=w=>{w.uniforms.fuerza=v.fuerza,w.vertexShader=`varying vec3 vN, vP;
`+w.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vN=transformedNormal; vP=-mvPosition.xyz;`),w.fragmentShader=`uniform float fuerza; varying vec3 vN, vP;
`+w.fragmentShader.replace("#include <opaque_fragment>",`float bo=1.-abs(dot(normalize(vN),normalize(vP))); diffuseColor.a=fuerza*(.38+.55*bo*bo); outgoingLight=mix(outgoingLight,vec3(.86,.95,1.),bo*bo*.75);
#include <opaque_fragment>`)};let g={calle:["Ropa_",null],deporte:["Depor_",1],urbano:["Urba_",0],vestido:["Vest_",1]},E=w=>{f&&(i.remove(f),_?.dispose()),x=w;let[I,C]=g[w],L=P=>/^(Cuerpo|Cara|Pelo)/.test(P)||P.startsWith(I)||w==="vestido"&&/^Urba_(Medias|Botas)$/.test(P);f=new Gt;let U=Pl(e.scene),D=[];_=null,u={},U.traverse(P=>{if(P.isMesh){if(!L(P.name)&&!L(P.parent?.name||"")){D.push(P);return}P.material=M,P.visible=!0,P.castShadow=P.receiveShadow=!1,P.frustumCulled=!1,P.renderOrder=2,_&&_.bones.every((X,j)=>X===P.skeleton.bones[j])?P.skeleton=_:_??=P.skeleton,t.lejos(P,C)}}),D.forEach(P=>P.removeFromParent()),f.add(U),f.visible=!1,i.add(f),p=new Ga(U);for(let P of z_){let X=p.clipAction($n.findByName(e.animations,P));X.play(),X.timeScale=0,u[P]={a:X,w:P==="Reposo"?1:0,d:X.getClip().duration}}};return{get si(){return S},hay:w=>!!c(w),tiempo:w=>c(w)?.t||0,cambia(){S=!S;try{localStorage.setItem("dise-sombra",S?"si":"no")}catch{}return S},sale(w,I){if(l=[],h=[],m=0,y=I?c(w):null,f&&(f.visible=!1),d=null,y&&S){let C=b=g[y.r]?y.r:r(),L=U=>{b===U&&x!==U&&E(U)};x!==C&&s(C).then(()=>L(C),()=>{!f&&b===C&&E("calle")})}if(f)for(let C in u)u[C].w=C==="Reposo"?1:0},graba(w,I,C,L){for(;l.length/6<=w/Vl;)l.push(...[I.x,I.y,I.z,I.giro,C%12,L].map(U=>Math.round(U*100)))},corte(w){h.push(+w.toFixed(2));let I=y?.s[h.length-1];return I?w-I:null},guarda(w,I,C,L){let U=c(w);if(!(U&&U.t<=I)){this.graba(I+Vl,C,L,0);try{localStorage.setItem(o(w),JSON.stringify({c:a(),t:+I.toFixed(2),r:r(),s:h,d:l}))}catch{}}},paso(w,I,C,L){if(!y||!S||!f)return;let U=y.d,D=U.length/6,P=Ys(I/Vl,0,D-1.001),X=Math.floor(P),j=P-X,W=X*6,Q=W+6,z=xe=>U[W+xe]/100,ne=xe=>U[Q+xe]/100,oe=Gl(z(0),ne(0),j),ge=Gl(z(2),ne(2),j),Y=C?Math.hypot(ne(0)-z(0),ne(2)-z(2))/Vl:0,le=Ys((y.t+.5-I)/.5,0,1),be=Math.hypot(oe-L.x,ge-L.z);if(v.fuerza.value+=((C||I===0?1:0)*le*Ys((be-.25)/.9,0,1)-v.fuerza.value)*(1-Math.exp(-w*7)),f.visible=v.fuerza.value>.02,!f.visible)return;m+=w;let Me=z(5)>0||ne(5)>0,Se=z(5)&&ne(5)>=z(5)?Gl(z(5),ne(5),j):Math.max(z(5),ne(5)),Fe=ne(4)-z(4);Fe<-6&&(Fe+=12);let rt=z(4)+Fe*j,Oe=Ys((Y-1.98)/2.2,0,1),je=Ys(Y/.55,0,1),qe=Me?{Saltar:1}:{Reposo:1-je,Caminar:je*(1-Oe),Correr:je*Oe},se=0;for(let xe in u){let _e=u[xe];_e.w+=((qe[xe]||0)-_e.w)*(1-Math.exp(-w*(Me?24:13))),se+=_e.w}u.Reposo.a.time=m%u.Reposo.d,u.Caminar.a.time=rt%3*1.1,u.Correr.a.time=(rt+3.75)%4*.7,Me&&(u.Saltar.a.time=Se);for(let xe in u)u[xe].a.setEffectiveWeight(u[xe].w/se);p.update(0);let de=Ys((u.Saltar.a.time-.56)/.51,0,1),he=.32*4*de*(1-de)*u.Saltar.w/se;f.position.set(oe,Gl(z(1),ne(1),j)-he-n,ge),f.rotation.y=k_(z(3),ne(3),j)}}}var Wl={vT:{value:0},vElla:{value:new O(0,9,0)},vF:{value:1}},H_=`vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
 mvPosition=instanceMatrix*mvPosition;
#endif
 mvPosition=modelMatrix*mvPosition; {vec3 w=mvPosition.xyz; float r=sin(w.x*.55+w.z*.35-vT*1.25)*.5+.5; r=.3+.7*r*r;
 float h=vAlto>0.?clamp(position.y/vAlto,0.,1.):0., k=vAlto>0.?h*h*vAlto*.42:.055*smoothstep(.2,2.6,w.y);
 mvPosition.xyz+=vF*k*r*vec3(.55+.6*sin(vT*2.6+w.x*1.7+w.z*2.1),.12*sin(vT*3.1+w.x*3.),.2+.45*sin(vT*2.1+w.x*2.3));
 if(vAlto>0.){vec2 d=w.xz-vElla.xz; float l=length(d), q=(1.-smoothstep(.12,.46,l))*(1.-smoothstep(.05,.3,vElla.y))*h; mvPosition.xz+=d/max(l,.02)*q*vAlto*.75; mvPosition.y-=q*vAlto*.45;}}
 mvPosition=viewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`;function $a(i,e=0){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Wl,{vAlto:{value:e}}),t.vertexShader=`uniform float vT,vF,vAlto; uniform vec3 vElla;
`+t.vertexShader.replace("#include <project_vertex>",H_)},i.customProgramCacheKey=()=>"viento",i}var Sm=()=>$a(new Is),Un=(i,e)=>{i=i.index?i.toNonIndexed():i;let t=i.attributes.position.count,n=new Float32Array(t*3),a=new He(e);for(let s=0;s<t;s++)n.set([a.r,a.g,a.b],s*3);return i.setAttribute("color",new wt(n,3)),i.deleteAttribute("uv"),i},Xi=(i,e,t,n,a=[1,1,1],s=[0,0,0])=>i.applyMatrix4(new tt().compose(new O(e,t,n),new xt().setFromEuler(new hn(...s)),new O(...a)));function V_(){let i=[];for(let e=0;e<5;e++)i.push(Un(Xi(new Oa(.021,6),0,.02,0,[.8,1.25,1]).rotateX(-1.15).translate(0,.17,0).rotateY(e*1.2566),"#ffffff"));return{petalos:Nl(i),resto:Nl([Un(new kn(.0035,.005,.17,4).translate(0,.085,0),"#4f7f48"),Un(Xi(new di(.013,0),0,.176,0,[1,.6,1]),"#f2c33d"),Un(Xi(new ra(.012,.07,3),.018,.05,0,[1,1,.4],[0,0,-.9]),"#5c8f50")])}}function G_(){let i=new Ln;i.moveTo(0,.012),i.bezierCurveTo(.02,.06,.075,.085,.088,.062),i.bezierCurveTo(.094,.04,.07,.012,.052,.002),i.bezierCurveTo(.075,-.012,.066,-.052,.042,-.054),i.bezierCurveTo(.022,-.054,.006,-.025,0,-.008);let e=i.getPoints(7),t=e.length,n=[],a=[],s=new me(.034,.008);for(let o=0;o<t;o++){let c=e[o],l=e[(o+1)%t],h=y=>y.clone().lerp(s,.24),d=y=>y.x<.012?.8:.16,f=h(c),p=h(l),u=(y,m)=>{n.push(y.x,0,-y.y),a.push(m,m,m)};u(s,1),u(f,1),u(p,1),u(f,d(c)),u(c,d(c)),u(p,d(l)),u(p,d(l)),u(c,d(c)),u(l,d(l))}let r=new vt;return r.setAttribute("position",new it(n,3)),r.setAttribute("color",new it(a,3)),r.computeVertexNormals(),r}function W_(){let i=new Ln;i.moveTo(0,-.05),i.quadraticCurveTo(.034,-.005,0,.05),i.quadraticCurveTo(-.034,-.005,0,-.05);let e=new oa(i,4),t=e.attributes.position;for(let n=0;n<t.count;n++)t.setZ(n,Math.abs(t.getX(n))*.5);return e.computeVertexNormals(),e}function j_(i){let e=(t,...n)=>Xi(new ca(t,10,7),...n);return{cuerpo:Nl([Un(e(.048,0,.068,0,[.86,.88,1.3],[-.35,0,0]),i[0]),Un(e(.042,0,.062,.017,[.84,.86,1.12],[-.45,0,0]),i[1]),Un(e(.031,0,.118,.045),i[0]),Un(e(.022,0,.111,.057),i[1]),Un(Xi(new ra(.008,.026,5),0,.114,.085,[1,1,1],[1.6,0,0]),"#e0a030"),Un(Xi(new vn(.03,.007,.075),0,.068,-.082,[1,1,1],[.28,0,0]),i[2]),...[-1,1].flatMap(t=>[Un(e(.0052,t*.0235,.126,.062),"#15120f"),Un(Xi(new kn(.0025,.0025,.035,4),t*.015,.016,.004),"#8a5a3a")])]),ala:Un(Xi(new ca(.04,8,5),.036,0,-.008,[.95,.16,.72]),i[2])}}function Em({s:i,W:e,A:t,calma:n,tactil:a,suena:s,sol:r}){let o=(g,E)=>g+Math.random()*(E-g),c=new tt,l=new tt,h=new xt,d=new hn,f=new O,p=new O,u=new O,y=new He,m=[];Wl.vF.value=n?0:1;let x=(g,E,w)=>Math.hypot(g,E)>2.6&&!e.SOLIDOS.some(I=>g>I.x0-w&&g<I.x1+w&&E>I.z0-w&&E<I.z1+w)&&!e.pisado(g,E,w)&&!e.ARBOLES.some(I=>Math.hypot(g-I.x,E-I.z)<I.r+w),b=(g,E=2.7,w=e.RADIO-.5)=>{for(let I=0;I<60;I++){let C=o(0,6.283),L=Math.sqrt(o(E*E,w*w)),U=Math.sin(C)*L,D=Math.cos(C)*L;if(x(U,D,g))return[U,D]}return[0,8]},_=(g,E,w,I)=>{let C=new yn(g,E,w);return C.frustumCulled=!1,C.castShadow=!!I,C.receiveShadow=!0,i.add(C),C},v=g=>new Yt({color:"#ffffff",roughness:.85,...g}),S=[];{let g=a?96:180,E=V_(),w=_(E.petalos,$a(v({vertexColors:!0,side:Lt}),.19),g),I=_(E.resto,$a(v({vertexColors:!0}),.19),g),C=null,L=0;for(let U=0;U<g;U++){U%6===0&&(C=b(.35),L=Math.floor(o(0,t.flores.length)));let D,P,X=0;do D=C[0]+o(-.55,.55),P=C[1]+o(-.55,.55);while(!x(D,P,.06)&&X++<9);let j=o(1.15,1.9);c.compose(f.set(D,0,P),h.setFromEuler(d.set(o(-.12,.12),o(0,6.28),o(-.12,.12))),p.set(j,j,j)),w.setMatrixAt(U,c),I.setMatrixAt(U,c),w.setColorAt(U,y.set(t.flores[L]).multiplyScalar(o(.88,1.08))),S.push([D,.19*j,P])}}let M=(g,E={})=>new sn({color:g,fog:!1,...E});if(t.disco){let g=new Gt,[E,w,I]=t.disco,C=Math.atan2(r.x,r.z);g.position.set(Math.sin(C)*44,I,Math.cos(C)*44),g.lookAt(0,1,0);let L=document.createElement("canvas");L.width=L.height=128;let U=L.getContext("2d"),D=U.createRadialGradient(64,64,0,64,64,64),P=new He(w).getStyle().slice(4,-1);[[0,1],[.18,.8],[.21,.34],[.5,.1],[1,0]].forEach(([j,W])=>D.addColorStop(j,`rgba(${P},${W})`)),U.fillStyle=D,U.fillRect(0,0,128,128);let X=new Fa(L);X.colorSpace=Ht,g.add(new _t(new ui(E*10,E*10),M("#ffffff",{map:X,transparent:!0,depthWrite:!1,toneMapped:!1}))),i.add(g)}if(t.estrellas){let g=[];for(let L=0;L<3;L++){let U=[];for(let X=0;X<90;X++){let j=o(0,6.283),W=Math.asin(o(.03,.8));U.push(Math.sin(j)*Math.cos(W)*50,Math.sin(W)*50,Math.cos(j)*Math.cos(W)*50)}let D=new vt;D.setAttribute("position",new it(U,3));let P=new Zn(D,new sa({color:["#ffffff","#cfdcff","#ffe9c4"][L],size:(L?1.6:2.3)*Math.min(devicePixelRatio,2),sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1}));P.frustumCulled=!1,i.add(P),g.push(P)}let E=new _t(new ui(4.5,.07).translate(-2.25,0,0),M("#ffffff",{transparent:!0,opacity:0,depthWrite:!1,side:Lt}));E.frustumCulled=!1,i.add(E);let w=9,I=0,C=2;m.push((L,U)=>{if(g.forEach((D,P)=>D.material.opacity=.72+.28*Math.sin(U*(1.1+P*.5)+P*2)),!n)if((w-=L)<0&&(w=o(9,20),C=0,I=o(0,6.283)),C<1){C+=L/.9;let D=I+C*.32;E.position.set(Math.sin(D)*42,15-C*6,Math.cos(D)*42),E.lookAt(0,1,0),E.rotateZ(.42),E.material.opacity=Math.sin(Math.min(1,C)*Math.PI)*.85}else E.material.opacity=0})}if(n)return{paso(g,E){m.forEach(w=>w(g,E))}};if(t.bandada){let g=new vt;g.setAttribute("position",new it([0,0,.12,.62,.05,-.12,0,0,-.12],3));let E=7,w=_(g,M(t.bandada,{side:Lt}),E*2);w.receiveShadow=!1,m.push((I,C)=>{for(let L=0;L<E;L++){let U=Math.ceil(L/2)*(L%2?1:-1),D=C*.075-Math.abs(U)*.045,P=27+U*.9,X=Math.sin(C*6.5+L*1.3)*.5*(.45+.55*Math.sin(C*.5+L*.2))+.34;c.compose(f.set(Math.sin(D)*P,7.2+Math.sin(C*.4+L)*.35,Math.cos(D)*P),h.setFromEuler(d.set(0,D+1.5708,0)),p.set(1,1,1)),w.setMatrixAt(L*2,l.makeRotationZ(X).premultiply(c)),w.setMatrixAt(L*2+1,l.makeRotationZ(-X).multiply(new tt().makeScale(-1,1,1)).premultiply(c))}w.instanceMatrix.needsUpdate=!0})}{let g=Math.round(t.caen*(a?.6:1)),E=_(W_(),v({side:Lt,roughness:.8}),g,!0),w=Array.from({length:g},()=>({})),I=(C,L)=>{let U=e.ARBOLES[Math.floor(o(0,e.ARBOLES.length))],D=o(0,.8)*U.t,P=o(0,6.283);Object.assign(C,{x:U.x+Math.sin(P)*D,z:U.z+Math.cos(P)*D,y:o(1.5,2.3)*U.t,f:o(0,6),g:o(0,6),w:o(1.6,2.8),v:o(.32,.52),t:L?-o(0,22):-o(0,8),q:0,e:o(1.3,2.1)})};w.forEach((C,L)=>{if(I(C,!0),L%5<3){let U=o(0,6.283),D=o(.3,1.9);C.x+=Math.sin(U)*D+.5,C.z+=Math.cos(U)*D,C.y=0,C.t=1,C.q=o(0,21)}E.setColorAt(L,y.set(t.hojas[L%t.hojas.length]).multiplyScalar(o(.95,1.35)))}),m.push((C,L,U)=>{w.forEach((D,P)=>{if(D.t+=C,D.t<0){E.setMatrixAt(P,c.makeScale(0,0,0));return}let X=Math.min(1,D.t*3),j=e.suelo(D.x,D.z,D.y+.2)+.014;if(D.y>j)D.y=Math.max(j,D.y-D.v*C*(1+.5*Math.sin(D.t*D.w*2))),D.x+=(.24+.42*Math.cos(D.t*D.w+D.f))*C,D.z+=(.09+.34*Math.sin(D.t*D.w*.8+D.f))*C,D.g+=C*1.1,h.setFromEuler(d.set(-1.57+Math.sin(D.t*D.w)*.75,D.g,Math.cos(D.t*D.w+D.f)*.7,"YXZ"));else{D.q+=C;let Q=Math.hypot(D.x-U.x,D.z-U.z);Q<.34&&U.v>.8&&U.y<.2&&(D.y+=.04+U.v*.045,D.x+=(D.x-U.x)/Q*.12,D.z+=(D.z-U.z)/Q*.12,D.q=0),h.setFromEuler(d.set(-1.5,D.g,0,"YXZ")),D.q>22&&(X=Math.max(0,1-(D.q-22)),X||I(D))}X*=D.e,E.setMatrixAt(P,c.compose(f.set(D.x,D.y,D.z),h,p.set(X,X,X)))}),E.instanceMatrix.needsUpdate=!0})}if(t.mariposas.length){let g=t.mariposas.length*(a?1:2),E=_(G_(),v({vertexColors:!0,side:Lt,roughness:.6,emissive:"#ffffff",emissiveIntensity:.05}),g*2,!0),w=_(Xi(new Cr(.005,.05,2,5),0,0,0,[1,1,1],[1.5708,0,0]),v({color:"#2b211d"}),g),I=[];for(let L=0;L<g;L++){let U=S[Math.floor(o(0,S.length))];for(let D of[0,1])E.setColorAt(L*2+D,y.set(t.mariposas[L%t.mariposas.length]));I.push({p:new O(U[0]+o(-1,1),o(.5,1.1),U[2]+o(-1,1)),v:new O,f:U,posa:0,t:o(0,9),g:0,ab:0,inc:0})}let C=null;m.push((L,U,D)=>{D.sentada>4&&!C&&(C=I.reduce((P,X)=>X.p.distanceTo(D.pelo)<P.p.distanceTo(D.pelo)?X:P),C.posa=0),!D.sentada&&C&&(C.f=S[Math.floor(o(0,S.length))],C.posa=0,C.v.y=1,C=null),I.forEach((P,X)=>{P.t+=L;let j=P===C,W=j?D.pelo:f.set(P.f[0],P.f[1]+.012,P.f[2]),Q=P.p.distanceTo(W);if(!j&&(P.posa||Q<1.5)&&Math.hypot(P.p.x-D.x,P.p.z-D.z)<(D.v>2?1.25:.7)&&(P.posa=0,P.f=S[Math.floor(o(0,S.length))],P.v.y=1.1),P.posa)j?(P.p.copy(D.pelo),P.g=D.giro):(P.posa-=L)<=0&&(P.posa=0,P.f=S[Math.floor(o(0,S.length))],P.v.y=.7),P.ab+=(.75+.62*Math.sin(P.t*1.5)-P.ab)*Math.min(1,L*8),P.inc*=1-Math.min(1,L*6);else{let z=W.y;if(Q>.5){z=Math.max(z,.55+.35*Math.sin(P.t*.6+X));for(let Y of e.SOLIDOS)P.p.x>Y.x0-.4&&P.p.x<Y.x1+.4&&P.p.z>Y.z0-.4&&P.p.z<Y.z1+.4&&(z=Math.max(z,Y.h+.35))}u.set(W.x-P.p.x,0,W.z-P.p.z);let ne=u.length()||1,oe=Math.min(j?1.7:1.15,ne*2.2+.05);u.multiplyScalar(oe/ne);let ge=Math.min(1,Q*1.6);if(u.x+=Math.sin(P.t*2.3+X*2)*.55*ge,u.z+=Math.cos(P.t*1.9+X)*.55*ge,u.y=Math.max(-1.1,Math.min(1.2,(z-P.p.y)*2.2))+Math.sin(P.t*7+X)*.42*ge,P.v.lerp(u,1-Math.exp(-L*3.6)),P.p.addScaledVector(P.v,L),Math.hypot(P.v.x,P.v.z)>.06){let Y=Math.atan2(P.v.x,P.v.z);P.g+=Math.atan2(Math.sin(Y-P.g),Math.cos(Y-P.g))*Math.min(1,L*7)}P.ab=.35+1*Math.sin(P.t*(21+X%3*2)),P.inc=-.45,Q<.045&&(P.posa=o(3,8),P.v.set(0,0,0),P.p.copy(W))}c.compose(P.p,h.setFromEuler(d.set(P.inc,P.g,0,"YXZ")),p.set(1.5,1.5,1.5)),w.setMatrixAt(X,c),E.setMatrixAt(X*2,l.makeRotationZ(P.ab).premultiply(c)),E.setMatrixAt(X*2+1,l.makeRotationZ(-P.ab).multiply(Mm).premultiply(c))}),E.instanceMatrix.needsUpdate=w.instanceMatrix.needsUpdate=!0})}if(t.pajaro){let g=j_(t.pajaro),E=4,w=v({vertexColors:!0,side:Lt}),I=_(g.cuerpo,w,E,!0),C=_(g.ala,w,E*2,!0),L=e.CAJAS.filter(P=>!P.mov&&P.h<1.9),U=P=>{for(let X=0;X<40;X++){let j,W,Q=0;if(Math.random()<.4&&L.length){let z=L[Math.floor(o(0,L.length))];if(j=o(z.x0+.15,z.x1-.15),W=o(z.z0+.15,z.z1-.15),Q=e.suelo(j,W,5),Math.abs(Q-z.h)>.02)continue}else[j,W]=b(.3);if((!P||Math.hypot(j-P.x,W-P.z)>4.2)&&!e.CORAZONES.some(z=>Math.hypot(j-z[0],W-z[2])<.5))return new O(j,Q,W)}return new O(8,0,-8)},D=Array.from({length:E},()=>({p:U(),g:o(0,6),u:1,t:o(0,3),pico:0,hop:0,ve:null,a:null}));m.push((P,X,j)=>{D.forEach((W,Q)=>{let z=0,ne=0,oe=-1.25,ge=.35;if(W.t-=P,W.u<1){W.u=Math.min(1,W.u+P/W.dura);let Y=W.u,le=Y*Y*(3-2*Y);f.lerpVectors(W.a,W.ve,le),f.y+=Math.sin(Math.PI*Math.min(1,Y*1.02))*W.alto,W.p.copy(f);let be=Math.min(1,(1-Y)*5);z=-.35*Math.cos(Math.PI*Y)*be,oe=Math.sin(X*(Y<.8?34:44)+Q)*.95*be-1.25*(1-be),ge=1+.75*be,Y===1&&(W.p.copy(W.ve),W.t=o(.6,1.6))}else{let Y=Math.hypot(W.p.x-j.x,W.p.z-j.z);if(Y<1.5+j.v*.3&&Math.abs(W.p.y-j.y)<1.6){W.a=W.p.clone(),W.ve=U(j);let le=W.a.distanceTo(W.ve);W.dura=.9+le/5.2,W.alto=1.3+le*.13,W.u=0,W.g=Math.atan2(W.ve.x-W.a.x,W.ve.z-W.a.z),s("aleteo",Math.max(.2,1-Y/4));return}if(W.t<0){let le=Math.random();le<.5?(W.pico=.9,W.t=o(1.1,2.2)):le<.85?(W.hop=.24,W.dg=o(-.9,.9),W.t=o(.4,1.4)):(W.t=o(1,2.5),Y<9&&s("trino",(1-Y/9)*.9,o(-.5,.5)))}if(W.pico>0&&(W.pico-=P,z=Math.max(0,Math.sin((.9-W.pico)/.9*Math.PI*3))*.95),W.hop>0){let le=Math.min(P,W.hop);W.hop-=le,W.g+=W.dg*le/.24;let be=W.p.x+Math.sin(W.g)*le*.55,Me=W.p.z+Math.cos(W.g)*le*.55;Math.abs(e.suelo(be,Me,W.p.y+.05)-W.p.y)<.02&&!e.ARBOLES.some(Se=>Math.hypot(be-Se.x,Me-Se.z)<Se.r+.1)&&(W.p.x=be,W.p.z=Me),ne=Math.sin(W.hop/.24*Math.PI)*.045}}c.compose(f.copy(W.p).setY(W.p.y+ne),h.setFromEuler(d.set(z,W.g,0,"YXZ")),p.set(1.25,1.25,1.25)),I.setMatrixAt(Q,c);for(let[Y,le]of[[0,1],[1,-1]])l.makeRotationZ(le*oe).setPosition(le*.032,.083,-.005),ge!==1&&l.scale(p.set(ge,1,1.1)),le<0&&l.multiply(Mm),C.setMatrixAt(Q*2+Y,l.premultiply(c))}),I.instanceMatrix.needsUpdate=C.instanceMatrix.needsUpdate=!0})}return{paso(g,E,w){Wl.vT.value=E,Wl.vElla.value.set(w.x,w.y,w.z),m.forEach(I=>I(g,E,w))}}}var Mm=new tt().makeScale(-1,1,1);var jl=class extends La{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new vn;e.deleteAttribute("uv");let t=new Yt({side:on}),n=new Yt,a=new Ha(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);let s=new _t(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new yn(e,n,6),o=new Ft;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let c=new _t(e,Ks(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new _t(e,Ks(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new _t(e,Ks(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new _t(e,Ks(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new _t(e,Ks(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new _t(e,Ks(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ks(i){return new ka({color:0,emissive:16777215,emissiveIntensity:i})}var ni=matchMedia("(prefers-reduced-motion: reduce)").matches,Je=i=>document.querySelector(i),Am=matchMedia("(pointer:coarse)").matches,Tm=Kt.lerp,Dn=Kt.clamp;Je("#otra").onclick=()=>location.reload();var jt=xm(Je("#sonido")),wm=i=>{let e=Math.hypot(i.x,i.z);return i.y>.2?"caja":e<1.12&&i.y<.07?"agua":e<2.5||Bl(i.x,i.z)?"piedra":"hierba"};async function X_(){let i=await fetch("modelo.bin.gz?v=b4afe3b93f");if(!i.ok)throw Error(i.status);let e=i.body.getReader(),t=[],n=0;for(;;){let{done:a,value:s}=await e.read();if(a)break;t.push(s),n+=s.length;let r=Math.min(1,n/5207501);Je("#barra").style.transform=`scaleX(${r})`,Je("#estado").textContent=`Cargando ${Math.round(r*100)} %`}return hm(),lu(t)}var q_=new He(.018,.018,.021),vo=[{cielo:"#d3d8cb",suelo:"#a9bb98",plaza:"#d9d8c6",hojas:["#2f6e52","#3f8261","#5a9470"],tronco:"#7b5a44",hierba:["#a3b98e","#7fa077"],sol:["#fff1e2",2.1,-3.2,6,4.4],contra:["#ffe9dc",1.2],ambiente:.62,brillo:.35,flores:["#fffdf6","#f7d154","#e58bb0","#a48be0"],caen:22,mariposas:["#f2a03a","#fff4d8","#7fb2f0","#e86f9a"],pajaro:["#7b5a42","#e07b43","#5a4032"],bandada:"#5d7266"},{cielo:"#efc4a0",suelo:"#b5a272",plaza:"#e2cdac",hojas:["#a4432e","#c46732","#d29a45"],tronco:"#6b4636",hierba:["#c2a35e","#97804a"],sol:["#ffc48c",2.5,-5.2,4.2,3.4],contra:["#ff9f7c",1.7],ambiente:.5,brillo:.45,flores:["#f6e3c0","#e8743c","#c9405a"],caen:80,mariposas:["#f6c443","#e8612f","#fff0d0"],pajaro:["#57617a","#e9c9a0","#3a4258"],bandada:"#8a5548",disco:[2.3,"#fff0cf",8]},{cielo:"#1d2943",suelo:"#3a5d54",plaza:"#6c7a86",hojas:["#1f4d46","#2a5e52","#376f60"],tronco:"#40383c",hierba:["#4a7a69","#30594f"],sol:["#c3d2ff",1.7,3.4,6,3.8],contra:["#93a8ff",1.8],ambiente:.4,brillo:1.7,flores:["#b9c6f2","#8f9fe0","#e6e4ff"],caen:16,mariposas:[],estrellas:!0,disco:[1.7,"#f3f0dc",14]},{cielo:"#b9dbe0",suelo:"#93b877",plaza:"#ead9b6",hojas:["#3a8a52","#55a05a","#86b85c"],tronco:"#80593e",hierba:["#9cc079","#6fa262"],sol:["#fff3dc",2.4,3.6,6,4.2],contra:["#e4f1ff",1.2],ambiente:.62,brillo:.45,flores:["#ffffff","#ffd23f","#ff7d9c","#7f8cf0"],caen:12,mariposas:["#ffb02e","#ffffff","#5aa2f0"],pajaro:["#5a6f9a","#f2c14b","#3a4a70"],bandada:"#4f7486",pista:"#e7c79a"}];function Y_(i,e,t){let n=null,a=new _t(new Rs(0,1.12+.03,96),new kr({opacity:.26}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let s={sombra:a,corazones:[],nivel(r){n&&(i.remove(n),n.traverse(o=>{o.geometry?.dispose(),o.material?.dispose()})),n=new Gt,i.add(n),Object.assign(s,K_(n,e,vo[r],r===2,t))}};return s}function K_(i,e,t,n,a){let s=(z=>()=>(z=z*16807%2147483647)/2147483647)(41),r=(z,ne=.85,oe={})=>new Yt({color:z,roughness:ne,...oe}),o={crema:r("#e2e1d2"),venda:r("#8a1a43"),pelo:r("#1d5a43"),movil:r("#d99a2b",.7,{emissive:"#d98a1a",emissiveIntensity:n?.42:.12})},c=(z,ne,oe,ge,Y,le=!0)=>{let be=new _t(z,ne);return be.position.set(oe,ge,Y),be.castShadow=le,be.receiveShadow=!0,i.add(be),be},l=z=>new ka({color:z,emissive:q_}),h=(z,ne,oe,ge,Y=96)=>{let le=c(new Rs(z,ne,Y),oe,0,ge,0,!1);return le.rotation.x=-Math.PI/2,le};for(let z of[h(2.5,60,l(t.suelo),0),h(1.12+.03,2.5,l(t.plaza),.001)])z.renderOrder=2;let d=r(t.plaza,.95);yo.forEach(([z,ne],oe)=>{let ge=c(new kn(.34+.05*(oe%3),.34+.05*(oe%3),.02,7),d,z,.002,ne,!1);ge.rotation.y=oe*1.3});let p=(z,ne)=>c(new vn(z.x1-z.x0,z.h,z.z1-z.z0),ne,(z.x0+z.x1)/2,z.h/2,(z.z0+z.z1)/2),u=[];ga.forEach(z=>{let ne=z.mov?.eje==="h"?z.mov.h+z.mov.a+.05:z.h,oe=p({...z,h:ne},o[z.color]);z.mov&&u.push([z,oe,ne])});let y=An,m=e?e[0]-.004:y.h;c(new vn(y.ancho,.07,.42),o.venda,y.x,m-.035,y.z);for(let z of[-1,1])c(new vn(.1,m-.07,.36),o.crema,y.x+z*(y.ancho/2-.16),(m-.07)/2,y.z);let x={D:[[0,0],[.62,0],[1.25,.42],[1.25,1.13],[.62,1.55],[0,1.55]],I:[[0,0],[.5,0],[.5,1.55],[0,1.55]],S:[[0,0],[1.25,0],[1.25,.93],[.42,.93],[.42,1.21],[1.25,1.21],[1.25,1.55],[0,1.55],[0,.62],[.83,.62],[.83,.34],[0,.34]],E:[[0,0],[1.25,0],[1.25,.36],[.42,.36],[.42,.62],[1.05,.62],[1.05,.93],[.42,.93],[.42,1.19],[1.25,1.19],[1.25,1.55],[0,1.55]]};bo.forEach(z=>{let ne=new Ln(x[z.l].map(oe=>new me(...oe)));z.l==="D"&&ne.holes.push(new Ba([[.42,.36],[.6,.36],[.83,.56],[.83,.99],[.6,1.19],[.42,1.19]].map(oe=>new me(...oe)))),c(new ws(ne,{depth:z.f,bevelEnabled:!1}),o.pelo,z.x-z.a/2,0,z.z-z.f/2)});let b=t.hojas.map(z=>$a(r(z,.95,{flatShading:!0}))),_=Sm(),v=r(t.tronco,.95),S=new di(1,1);xo.forEach((z,ne)=>{c(new kn(.09*z.t,.15*z.t,1.5*z.t,7),v,z.x,.75*z.t,z.z),[[0,1.95,0,.82],[.42,1.6,.2,.56],[-.4,1.7,-.18,.6],[.05,2.55,.05,.55]].forEach(([oe,ge,Y,le],be)=>{let Me=c(S,b[(ne+be)%3],z.x+oe*z.t,ge*z.t,z.z+Y*z.t);Me.customDepthMaterial=_,Me.scale.set(le*z.t,le*z.t*.9,le*z.t),Me.rotation.set(ne,be*2,ne+be)})});let M=new tt,g=new O,E=new xt,w=new hn,I=new O,C=new He,L=(z,ne,oe,ge,Y)=>{let le=new yn(z,ne,oe),be=0;for(let Me=0;Me<oe*3&&be<oe;Me++)ge(Me,be)&&(le.setMatrixAt(be,M.compose(g,E,I)),le.setColorAt(be++,C));le.count=be,le.castShadow=Y,le.receiveShadow=!0,i.add(le)},U=Math.round(84*Gi/11.5);L(S,$a(r("#ffffff",.95,{flatShading:!0})),U,(z,ne)=>{let oe=ne/U*6.2832,ge=Gi+.85+.35*s();return g.set(Math.sin(oe)*ge,.35,Math.cos(oe)*ge),E.setFromEuler(w.set(s()*3,s()*3,0)),I.set(.62,.55+.2*s(),.62),C.set(b[ne%3].color),!0},!1),L(new ra(.016,.13,3).translate(0,.07,0),$a(r("#ffffff",1),.135),Math.round((Am?1400:3600)*(ti.length?1.4:1)),()=>{let z=s()*6.2832,ne=2.6+(Gi-2.1)*Math.sqrt(s());if(g.set(Math.sin(z)*ne,0,Math.cos(z)*ne),ba.some(ge=>!ge.mov&&g.x>ge.x0-.03&&g.x<ge.x1+.03&&g.z>ge.z0-.03&&g.z<ge.z1+.03)||Bl(g.x,g.z,.06))return!1;E.setFromEuler(w.set((s()-.5)*.6,s()*6,(s()-.5)*.6));let oe=.6+.9*s();return I.set(oe,oe,oe),C.set(t.hierba[0]).lerp(new He(t.hierba[1]),s()),!0},!1);let D=null;if(ti.length){let z=ti.filter(de=>Math.hypot(...de)>1.12+.2),ne=z.length,oe=de=>{let he=z[Math.max(0,de-1)],xe=z[Math.min(ne-1,de+1)],_e=Math.hypot(xe[0]-he[0],xe[1]-he[1])||1;return[(xe[0]-he[0])/_e,(xe[1]-he[1])/_e]},ge=(de,he,xe,_e)=>{let Ze=[],Pe=[],Qe=new He;for(let ie=0;ie<ne-1;ie++){let Le=[[ie,de],[ie,he],[ie+1,he],[ie,de],[ie+1,he],[ie+1,de]].map(([Ee,re])=>{let $e=oe(Ee);return[z[Ee][0]-$e[1]*re,xe,z[Ee][1]+$e[0]*re]});Qe.set(_e(ie)),Le.forEach(Ee=>{Ze.push(...Ee),Pe.push(Qe.r,Qe.g,Qe.b)})}let te=new vt;te.setAttribute("position",new it(Ze,3)),te.setAttribute("color",new it(Pe,3)),te.setAttribute("normal",new it(Ze.map((ie,Le)=>Le%3===1?1:0),3));let Ye=l("#ffffff");Ye.vertexColors=!0,Ye.side=Lt;let F=c(te,Ye,0,0,0,!1);return F.renderOrder=1,F},Y=de=>Math.floor(de/3)%2?"#8a1a43":"#f1ead8";ge(-ji,ji,.01,()=>t.pista),ge(ji,ji+.13,.014,Y),ge(-ji-.13,-ji,.014,Y);let le=new Ln([[-.34,-.22],[0,.12],[.34,-.22],[.34,.06],[0,.4],[-.34,.06]].map(de=>new me(...de))),be=new oa(le).rotateX(Math.PI/2),Me=l("#f7ecd2");Me.side=Lt;for(let de=14;de<ne-8;de+=15){let[he,xe]=z[de],_e=oe(de);if(ga.some(Pe=>he>Pe.x0-.6&&he<Pe.x1+.6&&xe>Pe.z0-.6&&xe<Pe.z1+.6))continue;let Ze=c(be,Me,he,.017,xe,!1);Ze.rotation.y=Math.atan2(_e[0],_e[1])}let Se=-1.7,Fe=13.5;for(let de of[-1.45,1.45])c(new kn(.06,.07,3.85,10),o.venda,Se,1.925,Fe+de),c(new ca(.11,12,8),o.movil,Se,3.9,Fe+de);for(let de=0;de<14;de++)for(let he=0;he<3;he++)c(new vn(.05,.18,2.9/14),(de+he)%2?o.crema:o.pelo,Se,3.34+he*.18,Fe-1.45+(de+.5)*2.9/14);let rt=new Gt,Oe=document.createElement("canvas");Oe.width=4,Oe.height=64;{let de=Oe.getContext("2d"),he=de.createLinearGradient(0,0,0,64);he.addColorStop(0,"#ffffff00"),he.addColorStop(1,"#ffffff"),de.fillStyle=he,de.fillRect(0,0,4,64)}let je=new Fa(Oe),qe=new _t(new kn(.46,.46,3.2,28,1,!0),new sn({color:"#f0487c",map:je,transparent:!0,opacity:.55,side:Lt,depthWrite:!1,fog:!1})),se=new _t(new zr(.4,.028,10,40),new Yt({color:"#e8b23c",emissive:"#d98a1a",emissiveIntensity:.5,roughness:.4}));qe.position.y=1.6,rt.add(qe,se),rt.userData.aro=se,i.add(rt),D=(de,he)=>{let xe=Za[de];if(rt.visible=!!xe,!xe)return;let _e=ba.reduce((Ze,Pe)=>xe[0]>Pe.x0&&xe[0]<Pe.x1&&xe[2]>Pe.z0&&xe[2]<Pe.z1?Math.max(Ze,Pe.h):Ze,0);rt.position.set(xe[0],_e,xe[2]),se.position.y=xe[1]-_e,se.rotation.y=he*1.8,se.scale.setScalar(1+.06*Math.sin(he*5))}}let P=new Ln;P.moveTo(0,-.17),P.bezierCurveTo(-.09,-.09,-.2,-.01,-.2,.08),P.bezierCurveTo(-.2,.19,-.05,.21,0,.1),P.bezierCurveTo(.05,.21,.2,.19,.2,.08),P.bezierCurveTo(.2,-.01,.09,-.09,0,-.17);let X=new ws(P,{depth:.05,bevelSize:.025,bevelThickness:.025,bevelSegments:4,curveSegments:14}).translate(0,0,-.025),j=new Yt({color:"#c21f56",roughness:.25,emissive:"#7d1238",emissiveIntensity:t.brillo}),W=null;if(n){let ne=[];for(let ge=0;ge<46;ge++){let Y=s()*6.2832,le=2+9.5*Math.sqrt(s());ne.push([Math.sin(Y)*le,.35+s()*1.7,Math.cos(Y)*le,s()*6])}let oe=new yn(new di(.018,1),new sn({color:"#ffe28a",fog:!1}),46);oe.frustumCulled=!1,i.add(oe),W=ge=>{ne.forEach(([Y,le,be,Me],Se)=>{let Fe=Math.max(0,.35+.65*Math.sin(ge*1.3+Me*3));oe.setMatrixAt(Se,M.makeScale(Fe,Fe,Fe).setPosition(Y+Math.sin(ge*.4+Me)*.5,le+Math.sin(ge*.7+Me*2)*.2,be+Math.cos(ge*.33+Me)*.5))}),oe.instanceMatrix.needsUpdate=!0}}let Q=Em({s:i,W:bu,A:t,calma:ni,tactil:Am,suena:a,sol:new O(...t.sol.slice(2))});return{guia:D,luces:W,vida:Q,bajos:i.children.filter(z=>z.isInstancedMesh&&z.count>100),mueve(){for(let[z,ne,oe]of u)ne.position.set((z.x0+z.x1)/2,z.h-oe/2,(z.z0+z.z1)/2)},corazones:Za.map(([z,ne,oe])=>{let ge=c(X,j,z,ne,oe);return ge.userData={y:ne,t:-1},ge})}}function J_(i){let e=new Ln;e.moveTo(0,-.17),e.bezierCurveTo(-.09,-.09,-.2,-.01,-.2,.08),e.bezierCurveTo(-.2,.19,-.05,.21,0,.1),e.bezierCurveTo(.05,.21,.2,.19,.2,.08),e.bezierCurveTo(.2,-.01,.09,-.09,0,-.17);let t=170,n=new yn(new oa(e,6),new Yt({color:"#ffffff",roughness:.6,side:Lt,emissive:"#ffffff",emissiveIntensity:.06}),t),a=Array.from({length:t},()=>({p:new O,v:new O})),s=new tt,r=new xt,o=new hn,c=new O,l=(p,u)=>p+Math.random()*(u-p),h=["#c21f56","#f0668f","#e8b23c","#2f8f68","#f4efe2"].map(p=>new He(p)),d=-1,f=0;return n.visible=!1,n.frustumCulled=!1,i.add(n),a.forEach((p,u)=>n.setColorAt(u,h[u%5])),{quita(){d=-1,n.visible=!1},lanza(p,u,y){d=0,f=u,n.visible=!0,a.forEach((m,x)=>{let b=l(0,6.283),_=l(.35,.6),v=l(.3,1.9);m.p.set(p+Math.sin(b)*_,u+l(.1,.9),y+Math.cos(b)*_),m.v.set(Math.sin(b)*v,l(2.6,5.4),Math.cos(b)*v),m.e=x%3*.28,m.g=l(0,6),m.w=l(2,6),m.s=l(.16,.34)})},paso(p){if(!(d<0)){if(d+=p,d>7){this.quita();return}a.forEach((u,y)=>{if(d<u.e){n.setMatrixAt(y,s.makeScale(0,0,0));return}if(u.p.y>f+.02||u.v.y>0){let x=Math.exp(-p*1.5);u.v.y=u.v.y*x-3.3*p,u.v.x*=x,u.v.z*=x,u.p.addScaledVector(u.v,p),u.p.x+=Math.sin(d*2.2+u.g)*p*.22,u.g+=u.w*p,u.p.y=Math.max(u.p.y,f+.02)}let m=u.s*Math.min(1,(d-u.e)*8)*Math.min(1,(7-d)/.8);n.setMatrixAt(y,s.compose(u.p,r.setFromEuler(o.set(u.p.y<=f+.021?-1.57:u.g,u.g*.7,u.g*.4)),c.set(m,m,m)))}),n.instanceMatrix.needsUpdate=!0}}}}async function Z_(){let i=new El({antialias:!0,alpha:!0});i.toneMapping=Kr,i.shadowMap.enabled=!0,i.shadowMap.type=Wa,Je("#escena").append(i.domElement),i.domElement.setAttribute("role","img"),i.domElement.setAttribute("aria-label","Juego: Dise en un jard\xEDn");let e=new La;e.environment=new Hs(i).fromScene(new jl,.04).texture,e.environmentIntensity=.62,e.fog=new vr(vo[0].cielo,13,34);let t=new O(-3.2,6,4.4),n=new ha("#fff1e2",2.1);n.castShadow=!0,Object.assign(n.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:16}),n.shadow.mapSize.set(2048,2048),n.shadow.normalBias=.012,n.shadow.radius=3,e.add(n,n.target);let a=new ha("#ffe9dc",1.2);a.position.set(2.4,2,-2.4),e.add(a);let s=null,r=pm(i,n,R=>s?.ligera(R)),o=new Vt(42,1,.05,70),c=await new Xs().parseAsync(Cl(await X_()),""),l=new Gt,h=null,d=["Ojos","Tatuajes","Marca_codo","Pestanas"];c.scene.traverse(R=>{R.frustumCulled=!1,R.isMesh&&(R.material.map&&(R.material.map.anisotropy=4),R.castShadow=!d.includes(R.name),R.receiveShadow=!0),h??=R.userData.asiento});let f=await fm(o);f.suma(c.scene);let p=Gp(c.scene);l.add(c.scene),e.add(l);let u;c.scene.traverse(R=>u??=R.userData.suelo);let y=gm(c.scene,u),m=0;l.position.y=-u,l.updateMatrixWorld(!0);let x=Y_(e,h,(...R)=>jt.toca(...R)),b=J_(e),_=Wi.length,v=R=>R?"dise-mejor-"+(R+1):"dise-mejor",S=R=>{try{return+localStorage.getItem(v(R))||0}catch{return 0}},M=R=>{let H=vo[R];zl(R),x.nivel(R),document.documentElement.style.background=document.body.style.background=H.cielo,Je("meta[name=theme-color]").content=H.cielo,e.fog.color.set(H.cielo),e.environmentIntensity=H.ambiente,n.color.set(H.sol[0]),n.intensity=H.sol[1],t.set(H.sol[2],H.sol[3],H.sol[4]),a.color.set(H.contra[0]),a.intensity=H.contra[1],Je("#nivel").textContent="Nivel "+(R+1),document.body.classList.toggle("carrera",!!Wn);try{localStorage.setItem("dise-nivel",R)}catch{}};{let R=0;try{R=+localStorage.getItem("dise-nivel")||0}catch{}let H=/nivel=(\d)/.exec(location.hash);H&&(R=H[1]-1),M(Wi[R]?R:0)}s=tm({R:i,s:e,c:o,m:c.scene,suelo:x.sombra,quita:[x.sombra],tope:600,malla:72,salto:2,sinReflejo:()=>x.bajos,fondo:()=>vo[mn].cielo}),s.ligera(r.nivel),s.pon(!0),s.suena=R=>jt.toca(R);let g=nm(c.scene),E=Xp(c.scene),w=new Ga(c.scene),I=["Peso","Mirar","Melena","Estirar"],C={};for(let R of["Reposo","Caminar","Correr","Saltar","Sentarse","Sentada","Saludo","Bailar","Aplaudir","Agachada",...I]){let H=w.clipAction($n.findByName(c.animations,R));H.play(),H.timeScale=0,H.setEffectiveWeight(R==="Reposo"?1:0),C[R]={a:H,w:R==="Reposo"?1:0,t:0,d:H.getClip().duration}}let L=!1,U=!0,D=qp(c.scene),P=Zp(e,{suena:()=>jt.toca("cambio")}),X=dm({raiz:c.scene,ropa:p,filtro:4,gira:(R,H)=>!L||ni?R():P.da(R,j.tintas(H),!U),nueva:async R=>{for(let H of R)f.suma([H]),await fa();j.viste(),s?.viste(),await Kp({R:i,s:e,c:o,raiz:c.scene,P:R})},cambia:R=>{g?.viste(R),j.pinta()}}),j=Wp({raiz:c.scene,boton:Je("#vestuario"),tr:X});(X.guardado==="calle"?Promise.resolve():j.ponTraje(X.guardado)).then(()=>L=!0),Je("#vestuario").parentNode.addEventListener("click",R=>R.target.closest("#paleta button,#vestuario")?.blur());let W=Je("#musica"),Q=!0;try{Q=localStorage.getItem("dise-musica")!=="no"}catch{}let z=()=>{W.classList.toggle("no",!Q),W.title=Q?"Quitar m\xFAsica":"Poner m\xFAsica",W.setAttribute("aria-label",W.title)};W.onclick=()=>{Q=!Q;try{localStorage.setItem("dise-musica",Q?"si":"no")}catch{}z(),W.blur()},z();let ne=3,oe=R=>{let H=jt.hace("musica",Hl);if(H&&(H.nivel(mn),H.pon(Q),H.paso(),jt.brisa(.35+.65*(Math.sin(he*.31)*.5+.5)*(Math.sin(he*.13+1)*.5+.5)),(ne-=R)<0)){let J=mn===2;ne=J?.9+Math.random()*2.2:3+Math.random()*6,jt.toca(J?"grillo":"trino",.25+Math.random()*.3,Math.random()*1.4-.7)}},ge=vm(e),Y=_m({escena:e,m:c,lig:f,y0:u,trae:R=>X.trae(R),ropa:()=>L?X.cual:X.guardado,marca:()=>[ti,ga.map(R=>[R.mov?0:R.x0+R.z0,R.x1-R.x0+(R.z1-R.z0)*3,R.h])].map(R=>Math.round(R.flat().reduce((H,J,Z)=>H+J*(1+Z%7),0)*10)).join("_")}),le=["oro","plata","bronce"],be=(R,H)=>{let J=Wi[R].carrera;return!J||!H?-1:H<=J.oro?0:H<=J.plata?1:2},Me=new Set,Se={KeyW:"n",ArrowUp:"n",KeyS:"s",ArrowDown:"s",KeyA:"o",ArrowLeft:"o",KeyD:"e",ArrowRight:"e",ShiftLeft:"corre",ShiftRight:"corre"},Fe=0,rt=!1,Oe=0,je=.2,qe=null,se=null,de=-9,he=0;addEventListener("keydown",R=>{if(R.ctrlKey||R.metaKey||R.altKey||Je("#fin").open||Je("#niveles").open)return;let H=Se[R.code];if(H)Me.add(H),R.preventDefault();else if(R.code==="Space"){if(R.target.closest?.("button,a")&&!R.target.closest("#saltar"))return;R.repeat||(Fe=.14),R.preventDefault()}else R.code==="KeyE"&&!R.repeat?rt=!0:R.code==="KeyM"&&!R.repeat?jt.cambia():R.code==="KeyN"&&!R.repeat&&W.click()}),addEventListener("keyup",R=>{let H=Se[R.code];H&&Me.delete(H)}),addEventListener("blur",()=>{Me.clear(),qe=se=null,_e()});let xe=Je("#palo"),_e=()=>{Je("#palo i").style.transform=qe?`translate(${qe.x*38}px,${qe.y*38}px)`:""},Ze=R=>{let H=xe.getBoundingClientRect(),J=(R.clientX-H.left-H.width/2)/46,Z=(R.clientY-H.top-H.height/2)/46,ye=Math.hypot(J,Z);ye>1&&(J/=ye,Z/=ye),qe={id:R.pointerId,x:J,y:Z},_e()};xe.addEventListener("pointerdown",R=>{xe.setPointerCapture(R.pointerId),Ze(R)}),xe.addEventListener("pointermove",R=>{qe?.id===R.pointerId&&Ze(R)});for(let R of["pointerup","pointercancel"])xe.addEventListener(R,H=>{qe?.id===H.pointerId&&(qe=null,_e())});Je("#saltar").addEventListener("pointerdown",R=>{R.preventDefault(),Fe=.14}),Je("#saltar").addEventListener("click",R=>{R.detail||(Fe=.14)}),Je("#sentar").onclick=()=>{rt=!0,Je("#sentar").blur()},i.domElement.addEventListener("pointerdown",R=>{se||(se={id:R.pointerId,x:R.clientX,y:R.clientY},i.domElement.setPointerCapture(R.pointerId))}),i.domElement.addEventListener("pointermove",R=>{se?.id===R.pointerId&&(Oe-=(R.clientX-se.x)*.0055,je=Dn(je+(R.clientY-se.y)*.004,-.12,1.15),se.x=R.clientX,se.y=R.clientY,de=he)});for(let R of["pointerup","pointercancel"])i.domElement.addEventListener(R,H=>{se?.id===H.pointerId&&(se=null)});let Pe=4.7;i.domElement.addEventListener("wheel",R=>{R.preventDefault(),Pe=Dn(Pe*Math.exp(R.deltaY*.001),2.2,7)},{passive:!1});let Qe=()=>{i.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.fov=o.aspect<.8?54:42,o.updateProjectionMatrix()};Qe(),addEventListener("resize",Qe);let te=kl(),Ye=0,F=!1,ie=0,Le=0,Ee="",re=0,$e=!1,Ce=0,Ue=.4,A=te.giro,T=0,k=-1,ee=3.4,$=-1;E.pon("Sonrisa");let G=Je("#cuenta"),K=Je("#tiempo"),V=R=>`${Math.floor(R/60)}:${String(Math.floor(R%60)).padStart(2,"0")}`,q=Za.length,ce=R=>R.toFixed(1).replace(".",",")+" s",we=(R,H)=>Wi[R].carrera?ce(H):V(H),B="",ae=-1,ue=0,ve=0,Ae=9,fe=0,Be=0,pe=0,Ke=Je("#salida"),ze=(R,H="")=>{Ke.textContent!==R&&(Ke.textContent=R,Ke.className="hud "+H,Ke.offsetWidth,R&&Ke.classList.add("sale"))},De=R=>{let H=Wn;B=H?R?"cuenta":"espera":"",fe=3,pe=4,Be=H?H.plazo[0]:0,Oe=H?te.giro-Math.PI:0,je=H?.26:.2,H&&(ee=0),K.classList.remove("poco"),ze(H&&!R?"\xBFLista?":""),Je("#pista").classList.remove("fuera"),Y.sale(mn,!!H),Je("#dif").textContent=""},lt=()=>{G.textContent=`${te.cogidos.size} de ${q}`;let R=S(mn);Je("#mejor").textContent=R?`Mejor ${we(mn,R)}`:""},Rt=()=>{te=kl(),$=ae=-1,ue=ve=0,Ae=9,b.quita(),k=-1,jt.hace("musica",Hl)?.calla(0),A=te.giro,Ye=0,F=!1,$e=!1,ee=3.4,Oe=0,je=.2,x.corazones.forEach(R=>{R.visible=!0,R.userData.t=-1,R.scale.setScalar(1)}),E.pon("Sonrisa"),re=2,De(!0),lt()};Je("#otravez").onclick=()=>{Je("#fin").close(),Rt(),i.domElement.focus?.()},De(!1),lt();let nn=R=>{M(R),Rt(),Ut.set(te.x,1.1,te.z)};Je("#siguiente").onclick=()=>{Je("#fin").close(),nn(mn+1)},Je("#nivel").onclick=()=>{Je("#lista").replaceChildren(...Wi.map((J,Z)=>{let ye=document.createElement("button"),Te=S(Z);return ye.innerHTML=`<b>${Z+1}. ${J.nombre}</b><span>${be(Z,Te)<0?"":`<i class="medalla mini ${le[be(Z,Te)]}"></i>`}${Te?"Mejor "+we(Z,Te):"Sin completar"}</span>`,Z===mn&&ye.setAttribute("aria-current","true"),ye.onclick=()=>{Je("#niveles").close(),nn(Z)},ye})),Me.clear();let H=Je("#sombra");H.hidden=!Wn||!Y.hay(mn),H.setAttribute("aria-pressed",Y.si),Je("#niveles").showModal()},Je("#sombra").onclick=()=>{Je("#sombra").setAttribute("aria-pressed",Y.cambia()),B!=="corre"&&Y.sale(mn,!!Wn)};let Jt=()=>{F=!1;let R=mn,H=S(R),J=te;Wn&&Y.guarda(R,Ye,te,ie);let Z=be(R,Ye);if(!H||Ye<H)try{localStorage.setItem(v(R),Ye.toFixed(2))}catch{}$=0,ae=Z,C.Estirar.t=0,Ee="",jt.hace("musica",Hl)?.calla(9999),ni||b.lanza(te.x,te.y,te.z),setTimeout(()=>jt.toca("victoria"),420);let ye=Wi.every((Ie,Xe)=>Xe===R||S(Xe)),Te=Wn,Re=Te?Ye<=Te.oro?" Medalla de oro.":Ye<=Te.plata?` Medalla de plata. Para el oro, baja de ${Te.oro} s.`:` Medalla de bronce. Para la plata, baja de ${Te.plata} s.`:"";Je("#titulo").textContent=Te?"\xA1Llegaste a la meta!":"\xA1Los diez corazones!",Je("#insignia").className="medalla "+(le[Z]||""),Je("#insignia").hidden=Z<0,Z<0?ze(""):(ze(["\xA1Oro!","\xA1Plata!","\xA1Bronce!"][Z],le[Z]),setTimeout(()=>{te===J&&ze("")},2600)),Je("#resultado").textContent=(!H||Ye<H?`Tardaste ${we(R,Ye)}. Es tu mejor tiempo.`:`Tardaste ${we(R,Ye)}. Tu mejor tiempo es ${we(R,H)}.`)+Re+(ye?" Ya completaste los cuatro niveles.":""),Je("#siguiente").hidden=R+1>=_,Je("#otravez").classList.toggle("fuerte",R+1>=_),ee=3.6,E.pon("Sonrisa"),setTimeout(()=>{te===J&&(Je("#niveles").close(),Je("#fin").showModal(),lt(),Z>=0&&jt.toca("medalla",Z))},6400)},qi=()=>{B="tarde",F=!1;let R=te;jt.toca("tarde"),E.pon({Sorpresa:.8,Enojo:.25}),re=0,ze("\xA1Tiempo!"),Je("#insignia").hidden=!0,Je("#titulo").textContent="Se acab\xF3 el tiempo";let H=te.cogidos.size;Je("#resultado").textContent=H?`Llegaste a ${H} de ${q} corazones. Cada uno te da unos segundos m\xE1s.`:"Cada coraz\xF3n te da unos segundos m\xE1s: ve primero a por el de la luz rosa.",Je("#siguiente").hidden=!0,Je("#otravez").classList.add("fuerte"),setTimeout(()=>{te===R&&(ze(""),Je("#niveles").close(),Je("#fin").showModal())},2600)},xa=h?h[1]+.19:-.2,ya=()=>!te.aire&&Math.hypot(te.x-An.x,te.z-(An.z+xa))<1.15,an={x:0,z:0,corre:!1,salta:!1},Ut=new O(te.x,1.1,te.z),jn=new O,Yi=new O,va=4.7,Ki=0,Js=bm(jt),_o=c.scene.getObjectByName("Head"),ii={x:0,y:0,z:0,v:0,giro:0,sentada:0,pelo:new O},Xl=(R,H,J)=>{let Z=0;for(let ye in C){let Te=C[ye];Te.w+=((R[ye]||0)-Te.w)*(1-Math.exp(-H*J)),Te.w<.002&&!R[ye]&&(Te.w=0),Z+=Te.w}for(let ye in C){let Te=C[ye];Te.a.setEffectiveWeight(Te.w/Z),Te.a.time=Te.t}},_a=["Spine2","Neck","Head"].map(R=>c.scene.getObjectByName(R)),Zs=_a.map(R=>R.quaternion.clone()),$s=(R,H,J,Z,ye)=>{let Te=Math.sin(te.giro),Re=Math.cos(te.giro),Ie=vo[mn],Xe=wm(te),st=Xe==="hierba"?Ie.hierba[0]:Xe==="caja"?"#efe4cf":Ie.pista&&Math.hypot(te.x,te.z)>2.6?Ie.pista:Ie.plaza;Mo.set(st).lerp(ql,Xe==="hierba"?.35:.72).multiplyScalar(mn===2?.42:1),ge.echa(R,te.x+Re*H+Te*J,te.y,te.z-Te*H+Re*J,-Te*.75*Z*(ye?0:1),-Re*.75*Z*(ye?0:1),Z,Mo,ye)},Mo=new He,ql=new He("#fff"),Qs=R=>{he+=R;let H=(Me.has("e")?1:0)-(Me.has("o")?1:0),J=(Me.has("s")?1:0)-(Me.has("n")?1:0),Z=Math.hypot(H,J);Z>1&&(H/=Z,J/=Z),qe&&(H=qe.x,J=qe.y);let ye=Math.hypot(H,J),Te=Je("#niveles").open,Re=Je("#fin").open||Te||ee>1&&te.cogidos.size===q,Ie=Wn,Xe=Ie&&B!=="corre"&&te.cogidos.size<q;if(Xe&&B==="espera"&&!Te&&(ye>.08||Fe>0)&&(B="cuenta",Je("#pista").classList.add("fuera")),Xe&&(Fe=0),B==="cuenta"&&!Te){fe-=R;let Ne=Math.ceil(fe);if(Ne<pe)if(pe=Ne,Ne>0)ze(String(Ne)),jt.toca("pip");else{B="corre",F=!0,ze("\xA1Ya!","ya"),jt.toca("ya");let We=te;setTimeout(()=>{te===We&&B==="corre"&&ze("")},700)}}if((Re||Xe)&&(H=J=0),an.x=H*Math.cos(Oe)+J*Math.sin(Oe),an.z=J*Math.cos(Oe)-H*Math.sin(Oe),an.corre=Me.has("corre")||!!qe&&ye>.86||!!Ie&&(!qe||ye>.45),qe&&!an.corre){let Ne=Math.min(1,ye/.7)/Math.max(ye,.001);an.x*=Ne,an.z*=Ne}Fe=Math.max(0,Fe-R),$>=0&&($+=R);let st=!ni&&(ae<2&&$>.2&&$<.3||ae<1&&$>1.35&&$<1.45);an.salta=Fe>0&&!Re||st;let mt=Math.hypot(an.x,an.z)>.08||an.salta&&!st;mt&&(Le=0,Ee="",ee=Math.min(ee,0),!F&&!Ie&&te.cogidos.size<q&&(F=!0),Je("#pista").classList.add("fuera")),rt&&($e||ya())&&($e=!$e,$e&&(C.Sentarse.t=.25,Ee="",ee=0)),rt=!1,$e&&mt&&($e=!1);let Ve={v:0};if($e)te.x+=(An.x-te.x)*(1-Math.exp(-R*7)),te.z+=(An.z+xa-te.z)*(1-Math.exp(-R*7)),te.giro+=Math.atan2(Math.sin(An.giro-te.giro),Math.cos(An.giro-te.giro))*(1-Math.exp(-R*9)),te.vx=te.vz=0,te.y+=(0-te.y)*(1-Math.exp(-R*12));else{let Ne=Math.max(1,Math.ceil(R/.017));for(let We=0;We<Ne;We++){let dt=gu(te,an,R/Ne);Ve={...Ve,...dt}}(Ve.salto||te.prepara)&&(Fe=0),(Re&&te.cogidos.size===q||B==="tarde")&&!te.aire&&(te.giro+=Math.atan2(Math.sin(Oe-te.giro),Math.cos(Oe-te.giro))*(1-Math.exp(-R*5)))}if(Ie){if(F&&!Te){Ye+=R;let Ne=Math.ceil(Be);Be=Math.max(0,Be-R),Be<5&&Math.ceil(Be)<Ne&&Be>0&&jt.toca("pip"),Be||qi()}K.textContent=B==="corre"&&te.cogidos.size===q?ce(Ye):ce(Be),K.classList.toggle("poco",F&&Be<5)}else F&&!Te?(Ye+=R,Math.floor(Ye)!==k&&(k=Math.floor(Ye),K.textContent=V(Ye))):Ye||(K.textContent="0:00");if(Ve.corazon!==void 0){if(x.corazones[Ve.corazon].userData.t=0,jt.toca("corazon",te.cogidos.size-1),lt(),G.classList.remove("salta"),G.offsetWidth,G.classList.add("salta"),E.pon("Sonrisa"),re=1.8,Ie&&te.cogidos.size<q){let Ne=Ie.plazo[te.cogidos.size];Be+=Ne;let We=Je("#mas");We.textContent=`+${Ne} s`,We.classList.remove("sube"),We.offsetWidth,We.classList.add("sube")}if(Ie){let Ne=Y.corte(Ye),We=Je("#dif");We.textContent=Ne===null?"":Math.abs(Ne)<.05?"Igual que tu mejor":`${ce(Math.abs(Ne))} ${Ne<0?"por delante":"por detr\xE1s"}`,We.className=Ne<0?"bien":"",We.offsetWidth,We.classList.add("ve")}te.cogidos.size===q&&Jt()}re>0&&te.cogidos.size<q&&(re-=R)<=0&&E.pon("");let nt=Ve.v||0,Et=Dn((nt-1.6)/(4-1.6),0,1),At=Dn(nt/.55,0,1),It=Tm(1.98*1.1,4.18*.7,Et);ie+=nt/It*R*(nt<.8?1.25:1),C.Caminar.t=ie%3*1.1,C.Correr.t=(ie+3.75)%4*.7;for(let Ne of["Reposo","Sentada","Saludo"])C[Ne].t=(C[Ne].t+R)%C[Ne].d;te.prepara?(Ce=1,Ue=Tm(.5,.38,Dn(te.prepara/.11,0,1))):te.aire?(Ce=1,Ue=.56+.51*Math.min(1,te.tAire/te.dura)):Ce>0&&(Ue=Math.min(1.7,Ue+R*(nt>.6?1.6:1)),Ce=Math.max(0,Ce-R*(nt>.6?5.5:2.1))),C.Saltar.t=Ue;let Ct={},Ge=11;if($e){C.Sentarse.t=Math.min(C.Sentarse.d,C.Sentarse.t+R);let Ne=C.Sentarse.t>=C.Sentarse.d-.02;Ne&&!C.Sentada.w&&(C.Sentada.t=0),Ct[Ne?"Sentada":"Sentarse"]=1,Ge=8}else if(Ce>.35)Ct.Saltar=1,Ge=24;else if(B==="tarde"&&!ni&&!wd(X.cual))C.Agachada.t=(C.Agachada.t+R)%C.Agachada.d,Ct.Agachada=1,Ge=4;else if(!ni&&ae===1&&$>1.35){let Ne=C.Aplaudir;Ne.t=Ne.w?(Ne.t+R)%Ne.d:0,Ct.Aplaudir=1,Ge=7,Js.mira("Aplaudir",Ne.t)}else if(!ni&&ae===2&&$>.5&&C.Estirar.t<C.Estirar.d-.3&&$<9){let Ne=C.Estirar;Ne.t=Ne.w?Ne.t+R:0,Ct.Estirar=1,Ge=6}else if(!ni&&ae<1&&$>2.35){let Ne=C.Bailar;Ne.w?Ne.t=(Ne.t+R)%Ne.d:Ne.t=0,Ct.Bailar=1,Ge=7,Js.mira("Bailar",Ne.t)}else ee>0&&nt<.1?(ee-=R,Ct.Saludo=1,Ge=7,ee<=0&&te.cogidos.size<q&&E.pon("")):(nt<.05&&!Ee&&(Le+=R,Le>5&&(Le=0,Ee=I[Math.floor(Math.random()*I.length)],C[Ee].t=0)),Ee&&(C[Ee].t+=R,C[Ee].t>=C[Ee].d-.25&&(Ee="")),Ct[Ee||"Reposo"]=1-At,Ct.Caminar=At*(1-Et),Ct.Correr=At*Et,Ge=Ee||nt<.05?8:13);U=!$e&&!te.aire&&nt<.3,P.paso(R),Xl(Ct,R,Ge),D.suelta(),_a.forEach((Ne,We)=>Ne.quaternion.copy(Zs[We])),w.update(0),_a.forEach((Ne,We)=>Zs[We].copy(Ne.quaternion)),D.abre(R,wd(X.cual),P.brazos),ue=Dn(ue+(Et>.5&&!te.aire?R/7:-R/4),0,1),ve-=R,Ae+=R;let en=Ie&&F&&Be<4&&te.cogidos.size<q;if(en&&ve<=0&&!te.aire&&nt>1&&(ve=7,Ae=0),te.cogidos.size<q&&B!=="tarde"&&re<=0&&ee<=0){let Ne=.5+.5*Math.sin(he*7.5);E.pon(en?{Sorpresa:.75,Enojo:.3}:B==="cuenta"?{Enojo:.5,Sonrisa:.25}:Et>.5?{Enojo:.18+.3*ue,Sorpresa:ue*(.12+.26*Ne)}:ue>.1?{Sorpresa:ue*(.1+.25*Ne)}:"")}else ae===2&&$<3.5?E.pon({Sonrisa:.45,Sorpresa:.15+.2*Math.sin(he*6)**2}):ae===2&&E.pon("Sonrisa",.8);if(Ae<1.3&&!ni){let Ne=Dn(Ae/.25,0,1)*Dn((1.3-Ae)/.35,0,1),We=Ne*Ne*(3-2*Ne);_a.forEach((dt,tn)=>dt.rotateY(-We*[.42,.5,.68][tn]))}E.paso(R);let Mt=Dn((Ue-.56)/.51,0,1),ai=.32*4*Mt*(1-Mt)*C.Saltar.a.getEffectiveWeight(),Zt=Math.atan2(Math.sin(te.giro-A),Math.cos(te.giro-A));A=te.giro,T+=(nt-T)*(1-Math.exp(-R*3)),l.rotation.set(0,0,0),l.position.set(0,te.y-ai-u,(nt-T)*.1),l.updateMatrixWorld(!0),g&&(g.paso(R,At>.5&&!$e?Et>.5?"Correr":"Caminar":"",Zt+P.d,P.gira),g.pon(!1)),l.position.set(te.x,te.y-ai-u+P.alza,te.z),P.grupo.position.set(te.x,te.y,te.z),l.rotation.set(0,te.giro+P.ang,Dn(-Zt/R*nt*.012,-.12,.12)*(te.aire?0:1),"YXZ"),l.updateMatrixWorld(!0);{let Ne=X.cual==="deporte",We=wm(te);if(m-=R,Ve.salto&&jt.toca("despega",.6),Ve.aterriza!==void 0&&(jt.toca("cae",We,Dn(Ve.aterriza/5.2,.2,1),Ne),m=.2),te.aire||te.prepara||m>0)y.olvida();else for(let dt of y.mira(R,te.y))dt.tipo==="paso"&&(jt.toca("paso",We,dt.f,dt.pie?1:-1,Ne),Et>.4&&We!=="agua"&&!ni&&$s(We==="caja"?3:6,dt.pie?-.09:.09,-.1,.35+.45*Et));!ni&&We!=="agua"&&(Ve.salto&&$s(8,0,-.05,.75),Ve.aterriza!==void 0&&$s(14,0,.02,Dn(Ve.aterriza/5.2,.3,1),!0)),ge.paso(R,i.domElement.height),jt.agua(Dn(1-(Math.hypot(te.x,te.z)-1.12)/5,0,1)**2)}if(Ie&&(B==="corre"&&te.cogidos.size<q&&Y.graba(Ye,te,ie,Ce>.35?Ue:0),Y.paso(R,B==="corre"||B==="tarde"||te.cogidos.size===q?Ye:0,B==="corre"&&te.cogidos.size<q,te)),x.mueve(),x.luces?.(he),x.guia?.(te.cogidos.size,he),b.paso(R),Ki=$e?Ki+R:0,p.asiento($e?h:null),Object.assign(ii,{x:te.x,y:te.y,z:te.z,v:nt,giro:te.giro,sentada:Ki}),_o.localToWorld(ii.pelo.set(-.035,.205,.02)),x.vida.paso(R,he,ii),oe(R),x.corazones.forEach((Ne,We)=>{let dt=Ne.userData;Ne.rotation.y=he*1.6+We,Ne.position.y=dt.y+Math.sin(he*2+We)*.05+(dt.t>=0?dt.t*1.4:0),Ie&&dt.t<0&&Ne.scale.setScalar(We===te.cogidos.size?1.3:.7),dt.t>=0&&(dt.t+=R,Ne.scale.setScalar(Math.max(.001,1+dt.t*2-(dt.t/.4)**3*1.8)),dt.t>.4&&(Ne.visible=!1))}),Ie&&nt>.4&&he-de>1.2&&!se&&te.cogidos.size<q){let Ne=0,We=1e9;ti.forEach((St,kt)=>{let wn=Math.hypot(St[0]-te.x,St[1]-te.z);wn<We&&(We=wn,Ne=kt)});let dt=ti[Math.min(ti.length-1,Ne+16)],tn=Math.atan2(Math.sin(Math.atan2(dt[0]-te.x,dt[1]-te.z)+Math.PI-Oe),Math.cos(Math.atan2(dt[0]-te.x,dt[1]-te.z)+Math.PI-Oe));Oe+=tn*(1-Math.exp(-R*2.4))}else if(nt>.4&&ye>.08&&!$e&&he-de>1.2&&!se){let Ne=Math.atan2(-H,-J);Math.abs(Ne)<2.6&&(Oe+=Ne*(1-Math.exp(-R*.75)))}jn.set(te.x,te.y+($e?.85:1.28),te.z),Ut.x+=(jn.x-Ut.x)*(1-Math.exp(-R*12)),Ut.z+=(jn.z-Ut.z)*(1-Math.exp(-R*12)),Ut.y+=(jn.y-Ut.y)*(1-Math.exp(-R*7)),Yi.set(Math.sin(Oe)*Math.cos(je),Math.sin(je),Math.cos(Oe)*Math.cos(je));let Ji=Pe;for(let Ne=.5;Ne<Pe;Ne+=.15){let We=Ut.x+Yi.x*Ne,dt=Ut.y+Yi.y*Ne,tn=Ut.z+Yi.z*Ne;if(dt<.12||ba.some(St=>dt<St.h+.1&&We>St.x0-.12&&We<St.x1+.12&&tn>St.z0-.12&&tn<St.z1+.12)){Ji=Math.max(.8,Ne-.15);break}}va+=(Ji-va)*(1-Math.exp(-R*(Ji<va?16:3))),o.position.copy(Ut).addScaledVector(Yi,va),o.lookAt(Ut);let Tn=10/2048;n.target.position.set(Math.round(te.x/Tn)*Tn,0,Math.round(te.z/Tn)*Tn),n.position.copy(n.target.position).add(t),Je("#sentar").hidden=!($e||ya()),Je("#sentar").textContent=$e?"Levantarse":"Sentarse",f.mira(ii.pelo),s.paso(R),i.render(e,o),r.paso()},N=new qr;Qs(1/60),Je("#carga").hidden=!0,document.body.classList.add("listo"),jp(),setTimeout(()=>Je("#pista").classList.add("fuera"),12e3),i.setAnimationLoop(()=>{N.update();let R=Math.min(N.getDelta(),.1);R>0&&Qs(R)})}Z_().catch(i=>{console.error(i),Je("#carga").hidden=!1,Je("#carga").classList.add("error"),Je("#otra").hidden=!1,Je("#estado").textContent=/WebGL/i.test(i.message)?"Este navegador no puede mostrar 3D. Prueba con otro.":"No se pudo cargar el juego. Revisa tu conexi\xF3n."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
