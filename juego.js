(()=>{var Im=Object.defineProperty;var Cm=(i,e)=>{for(var t in e)Im(i,t,{get:e[t],enumerable:!0})};var bf=0,Bh=1,xf=2;var Xa=1,yf=2,Fs=3,Si=0,rn=1,Ut=2,qi=0,Os=1,Zr=2,zh=3,kh=4,vf=5;var qa=100,_f=101,Mf=102,Sf=103,Ef=104,Af=200,Tf=201,wf=202,Rf=203,Hh=204,Vh=205,If=206,Cf=207,Nf=208,Pf=209,Lf=210,Uf=211,Df=212,Ff=213,Of=214,sc=0,rc=1,oc=2,gs=3,cc=4,lc=5,hc=6,dc=7,Fc=0,Bf=1,zf=2,Ei=0,Gh=1,Wh=2,jh=3,Xh=4,qh=5,Yh=6,$r=7,Ah="attached",kf="detached",Kh=300,Yi=301,ya=302,Qr=303,eo=304,ha=1e3,kn=1001,bs=1002,Lt=1003,Bs=1004;var to=1005;var Ht=1006,Oc=1007;var Ai=1008;var En=1009,Jh=1010,Zh=1011,zs=1012,Bc=1013,ai=1014,fn=1015,An=1016,zc=1017,kc=1018,Ya=1020,$h=35902,Qh=35899,ed=1021,td=1022,Wn=1023,xi=1026,Ti=1027,ks=1028,Hc=1029,va=1030,Vc=1031;var Gc=1033,no=33776,io=33777,ao=33778,so=33779,Wc=35840,jc=35841,Xc=35842,qc=35843,Yc=36196,Kc=37492,Jc=37496,Zc=37488,$c=37489,ro=37490,Qc=37491,el=37808,tl=37809,nl=37810,il=37811,al=37812,sl=37813,rl=37814,ol=37815,cl=37816,ll=37817,hl=37818,dl=37819,ul=37820,fl=37821,pl=36492,ml=36494,gl=36495,bl=36283,xl=36284,oo=36285,yl=36286,Hf=2200,Vf=2201,Gf=2202,Pa=2300,La=2301,ic=2302,Th=2303,Ca=2400,Na=2401,br=2402,vl=2500,Wf=2501,nd=0,co=1,Hs=2,jf=3200;var lo=0,Xf=1,Ki="",Gt="srgb",gn="srgb-linear",xr="linear",wt="srgb";var ac=7680;var qf=519,Yf=512,Kf=513,Jf=514,id=515,Zf=516,$f=517,ad=518,sd=519,rd=35044,od=35048;var cd="300 es",Hn=2e3,xs=2001;function Nm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Pm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pm.Float16Array=Float16Array);function Lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qf(){let i=ys("canvas");return i.style.display="block",i}var _u={},vs=null;function yr(...i){let e="THREE."+i.shift();vs?vs("log",e,...i):console.log(e,...i)}function ep(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=ep(i);let e="THREE."+i.shift();if(vs)vs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=ep(i);let e="THREE."+i.shift();if(vs)vs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vn(...i){let e=i.join(" ");e in _u||(_u[e]=!0,et(...i))}function tp(i,e,t){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var np={[sc]:sc,[oc]:hc,[cc]:cc,[gs]:lc,[rc]:rc,[hc]:oc,[dc]:dc,[lc]:gs},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let a=n[e];if(a!==void 0){let s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mu=1234567,fr=Math.PI/180,Ua=180/Math.PI;function si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function ld(i,e){return(i%e+e)%e}function Um(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function Dm(i,e,t){return i!==e?(t-i)/(e-i):0}function pr(i,e,t){return(1-t)*i+t*e}function Fm(i,e,t,n){return pr(i,e,1-Math.exp(-t*n))}function Om(i,e=1){return e-Math.abs(ld(i,e*2)-e)}function Bm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function km(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Hm(i,e){return i+Math.random()*(e-i)}function Vm(i){return i*(.5-Math.random())}function Gm(i){i!==void 0&&(Mu=i);let e=Mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wm(i){return i*fr}function jm(i){return i*Ua}function Xm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function qm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ho(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ym(i,e,t,n,a){let s=Math.cos,r=Math.sin,o=s(t/2),c=r(t/2),l=s((e+n)/2),h=r((e+n)/2),d=s((e-n)/2),f=r((e-n)/2),p=s((n-e)/2),u=r((n-e)/2);switch(a){case"XYX":i.set(o*h,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*u,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*u,o*l);break;case"ZYZ":i.set(c*u,c*p,o*h,o*l);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function _l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function dd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var $t={DEG2RAD:fr,RAD2DEG:Ua,generateUUID:si,clamp:ut,euclideanModulo:ld,mapLinear:Um,inverseLerp:Dm,lerp:pr,damp:Fm,pingpong:Om,smoothstep:Bm,smootherstep:zm,randInt:km,randFloat:Hm,randFloatSpread:Vm,seededRandom:Gm,degToRad:Wm,radToDeg:jm,isPowerOfTwo:Xm,ceilPowerOfTwo:qm,floorPowerOfTwo:ho,setQuaternionFromProperEuler:Ym,normalize:dd,denormalize:hd},xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*a+e.x,this.y=s*a+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,s,r,o){let c=n[a+0],l=n[a+1],h=n[a+2],d=n[a+3],f=s[r+0],p=s[r+1],u=s[r+2],y=s[r+3];if(d!==y||c!==f||l!==p||h!==u){let m=c*f+l*p+h*u+d*y;m<0&&(f=-f,p=-p,u=-u,y=-y,m=-m);let x=1-o;if(m<.9995){let b=Math.acos(m),_=Math.sin(b);x=Math.sin(x*b)/_,o=Math.sin(o*b)/_,c=c*x+f*o,l=l*x+p*o,h=h*x+u*o,d=d*x+y*o}else{c=c*x+f*o,l=l*x+p*o,h=h*x+u*o,d=d*x+y*o;let b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,a,s,r){let o=n[a],c=n[a+1],l=n[a+2],h=n[a+3],d=s[r],f=s[r+1],p=s[r+2],u=s[r+3];return e[t]=o*u+h*d+c*p-l*f,e[t+1]=c*u+h*f+l*d-o*p,e[t+2]=l*u+h*p+o*f-c*d,e[t+3]=h*u-o*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(a/2),d=o(s/2),f=c(n/2),p=c(a/2),u=c(s/2);switch(r){case"XYZ":this._x=f*h*d+l*p*u,this._y=l*p*d-f*h*u,this._z=l*h*u+f*p*d,this._w=l*h*d-f*p*u;break;case"YXZ":this._x=f*h*d+l*p*u,this._y=l*p*d-f*h*u,this._z=l*h*u-f*p*d,this._w=l*h*d+f*p*u;break;case"ZXY":this._x=f*h*d-l*p*u,this._y=l*p*d+f*h*u,this._z=l*h*u+f*p*d,this._w=l*h*d-f*p*u;break;case"ZYX":this._x=f*h*d-l*p*u,this._y=l*p*d+f*h*u,this._z=l*h*u-f*p*d,this._w=l*h*d+f*p*u;break;case"YZX":this._x=f*h*d+l*p*u,this._y=l*p*d+f*h*u,this._z=l*h*u-f*p*d,this._w=l*h*d-f*p*u;break;case"XZY":this._x=f*h*d-l*p*u,this._y=l*p*d-f*h*u,this._z=l*h*u+f*p*d,this._w=l*h*d+f*p*u;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],a=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(r-a)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-l)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(r-a)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*o+a*l-s*c,this._y=a*h+r*c+s*o-n*l,this._z=s*h+r*l+n*c-a*o,this._w=r*h-n*o-a*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,s=-s,r=-r,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*a,this.y=s[1]*t+s[4]*n+s[7]*a,this.z=s[2]*t+s[5]*n+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,a=this.z,s=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*a-o*n),h=2*(o*t-s*a),d=2*(s*n-r*t);return this.x=t+c*l+r*d-o*h,this.y=n+c*h+o*l-s*d,this.z=a+c*d+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a,this.y=s[1]*t+s[5]*n+s[9]*a,this.z=s[2]*t+s[6]*n+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,a=e.y,s=e.z,r=t.x,o=t.y,c=t.z;return this.x=a*c-s*o,this.y=s*r-n*c,this.z=n*o-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jl.copy(this).projectOnVector(e),this.sub(Jl)}reflect(e){return this.sub(Jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new z,Su=new yt,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,a,s,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,c,l)}set(e,t,n,a,s,r,o,c,l){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],u=n[8],y=a[0],m=a[3],x=a[6],b=a[1],_=a[4],v=a[7],S=a[2],M=a[5],g=a[8];return s[0]=r*y+o*b+c*S,s[3]=r*m+o*_+c*M,s[6]=r*x+o*v+c*g,s[1]=l*y+h*b+d*S,s[4]=l*m+h*_+d*M,s[7]=l*x+h*v+d*g,s[2]=f*y+p*b+u*S,s[5]=f*m+p*_+u*M,s[8]=f*x+p*v+u*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*s*h+n*o*c+a*s*l-a*r*c}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*r-o*l,f=o*c-h*s,p=l*s-r*c,u=t*d+n*f+a*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/u;return e[0]=d*y,e[1]=(a*l-h*n)*y,e[2]=(o*n-a*r)*y,e[3]=f*y,e[4]=(h*t-a*c)*y,e[5]=(a*s-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(r*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,s,r,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-a*l,a*c,-a*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(e,t)),this}rotate(e){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-e)),this}translate(e,t){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new ht,Eu=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Km(){let i={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===wt&&(a.r=Bi(a.r),a.g=Bi(a.g),a.b=Bi(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===wt&&(a.r=ms(a.r),a.g=ms(a.g),a.b=ms(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ki?xr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gn]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:Eu,fromXYZ:Au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Eu,fromXYZ:Au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var bt=Km();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,uc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=ys("canvas")),ts.width=e.width,ts.height=e.height;let a=ts.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let a=n.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Bi(s[r]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jm=0,Da=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push($l(a[r].image)):s.push($l(a[r]))}else s=$l(a);n.url=s}return t||(e.images[this.uuid]=n),n}};function $l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Zm=0,Ql=new z,Zt=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,a=kn,s=Ht,r=Ai,o=Wn,c=En,l=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=si(),this.name="",this.source=new Da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ha:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case bs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ha:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case bs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Kh;Zt.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,a,s,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],u=c[9],y=c[2],m=c[6],x=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(u-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(u+m)<.1&&Math.abs(l+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(p+1)/2,S=(x+1)/2,M=(h+f)/4,g=(d+y)/4,E=(u+m)/4;return _>v&&_>S?_<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(_),a=M/n,s=g/n):v>S?v<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(v),n=M/a,s=E/a):S<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(S),n=g/s,a=E/s),this.set(n,a,s,t),this}let b=Math.sqrt((m-u)*(m-u)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-u)/b,this.y=(d-y)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let a=n.count;for(let s=0;s<a;s++)this.textures[s]=new Zt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Da(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends fc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends Zt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends Zt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,a,s,r,o,c,l,h,d,f,p,u,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,c,l,h,d,f,p,u,y,m)}set(e,t,n,a,s,r,o,c,l,h,d,f,p,u,y,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=a,x[1]=s,x[5]=r,x[9]=o,x[13]=c,x[2]=l,x[6]=h,x[10]=d,x[14]=f,x[3]=p,x[7]=u,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,a=1/ns.setFromMatrixColumn(e,0).length(),s=1/ns.setFromMatrixColumn(e,1).length(),r=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,a=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(a),l=Math.sin(a),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=r*h,p=r*d,u=o*h,y=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+u*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=u+p*l,t[10]=r*c}else if(e.order==="YXZ"){let f=c*h,p=c*d,u=l*h,y=l*d;t[0]=f+y*o,t[4]=u*o-p,t[8]=r*l,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=p*o-u,t[6]=y+f*o,t[10]=r*c}else if(e.order==="ZXY"){let f=c*h,p=c*d,u=l*h,y=l*d;t[0]=f-y*o,t[4]=-r*d,t[8]=u+p*o,t[1]=p+u*o,t[5]=r*h,t[9]=y-f*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let f=r*h,p=r*d,u=o*h,y=o*d;t[0]=c*h,t[4]=u*l-p,t[8]=f*l+y,t[1]=c*d,t[5]=y*l+f,t[9]=p*l-u,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let f=r*c,p=r*l,u=o*c,y=o*l;t[0]=c*h,t[4]=y-f*d,t[8]=u*d+p,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+u,t[10]=f-y*d}else if(e.order==="XZY"){let f=r*c,p=r*l,u=o*c,y=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+y,t[5]=r*h,t[9]=p*d-u,t[2]=u*d-p,t[6]=o*h,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($m,e,Qm)}lookAt(e,t,n){let a=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),sa.crossVectors(n,In),sa.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),sa.crossVectors(n,In)),sa.normalize(),Ao.crossVectors(In,sa),a[0]=sa.x,a[4]=Ao.x,a[8]=In.x,a[1]=sa.y,a[5]=Ao.y,a[9]=In.y,a[2]=sa.z,a[6]=Ao.z,a[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],u=n[2],y=n[6],m=n[10],x=n[14],b=n[3],_=n[7],v=n[11],S=n[15],M=a[0],g=a[4],E=a[8],A=a[12],w=a[1],R=a[5],D=a[9],F=a[13],O=a[2],P=a[6],X=a[10],W=a[14],G=a[3],Q=a[7],k=a[11],re=a[15];return s[0]=r*M+o*w+c*O+l*G,s[4]=r*g+o*R+c*P+l*Q,s[8]=r*E+o*D+c*X+l*k,s[12]=r*A+o*F+c*W+l*re,s[1]=h*M+d*w+f*O+p*G,s[5]=h*g+d*R+f*P+p*Q,s[9]=h*E+d*D+f*X+p*k,s[13]=h*A+d*F+f*W+p*re,s[2]=u*M+y*w+m*O+x*G,s[6]=u*g+y*R+m*P+x*Q,s[10]=u*E+y*D+m*X+x*k,s[14]=u*A+y*F+m*W+x*re,s[3]=b*M+_*w+v*O+S*G,s[7]=b*g+_*R+v*P+S*Q,s[11]=b*E+_*D+v*X+S*k,s[15]=b*A+_*F+v*W+S*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],a=e[8],s=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],p=e[14],u=e[3],y=e[7],m=e[11],x=e[15],b=c*p-l*f,_=o*p-l*d,v=o*f-c*d,S=r*p-l*h,M=r*f-c*h,g=r*d-o*h;return t*(y*b-m*_+x*v)-n*(u*b-m*S+x*M)+a*(u*_-y*S+x*g)-s*(u*v-y*M+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],a=e[8],s=e[1],r=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(r*h-o*l)-n*(s*h-o*c)+a*(s*l-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],p=e[11],u=e[12],y=e[13],m=e[14],x=e[15],b=t*o-n*r,_=t*c-a*r,v=t*l-s*r,S=n*c-a*o,M=n*l-s*o,g=a*l-s*c,E=h*y-d*u,A=h*m-f*u,w=h*x-p*u,R=d*m-f*y,D=d*x-p*y,F=f*x-p*m,O=b*F-_*D+v*R+S*w-M*A+g*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/O;return e[0]=(o*F-c*D+l*R)*P,e[1]=(a*D-n*F-s*R)*P,e[2]=(y*g-m*M+x*S)*P,e[3]=(f*M-d*g-p*S)*P,e[4]=(c*w-r*F-l*A)*P,e[5]=(t*F-a*w+s*A)*P,e[6]=(m*v-u*g-x*_)*P,e[7]=(h*g-f*v+p*_)*P,e[8]=(r*D-o*w+l*E)*P,e[9]=(n*w-t*D-s*E)*P,e[10]=(u*M-y*v+x*b)*P,e[11]=(d*v-h*M-p*b)*P,e[12]=(o*A-r*R-c*E)*P,e[13]=(t*R-n*A+a*E)*P,e[14]=(y*_-u*S-m*b)*P,e[15]=(h*S-d*_+f*b)*P,this}scale(e){let t=this.elements,n=e.x,a=e.y,s=e.z;return t[0]*=n,t[4]*=a,t[8]*=s,t[1]*=n,t[5]*=a,t[9]*=s,t[2]*=n,t[6]*=a,t[10]*=s,t[3]*=n,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),a=Math.sin(t),s=1-n,r=e.x,o=e.y,c=e.z,l=s*r,h=s*o;return this.set(l*r+n,l*o-a*c,l*c+a*o,0,l*o+a*c,h*o+n,h*c-a*r,0,l*c-a*o,h*c+a*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,s,r){return this.set(1,n,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){let a=this.elements,s=t._x,r=t._y,o=t._z,c=t._w,l=s+s,h=r+r,d=o+o,f=s*l,p=s*h,u=s*d,y=r*h,m=r*d,x=o*d,b=c*l,_=c*h,v=c*d,S=n.x,M=n.y,g=n.z;return a[0]=(1-(y+x))*S,a[1]=(p+v)*S,a[2]=(u-_)*S,a[3]=0,a[4]=(p-v)*M,a[5]=(1-(f+x))*M,a[6]=(m+b)*M,a[7]=0,a[8]=(u+_)*g,a[9]=(m-b)*g,a[10]=(1-(f+y))*g,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=ns.set(a[0],a[1],a[2]).length(),o=ns.set(a[4],a[5],a[6]).length(),c=ns.set(a[8],a[9],a[10]).length();s<0&&(r=-r),Zn.copy(this);let l=1/r,h=1/o,d=1/c;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,t.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=c,this}makePerspective(e,t,n,a,s,r,o=Hn,c=!1){let l=this.elements,h=2*s/(t-e),d=2*s/(n-a),f=(t+e)/(t-e),p=(n+a)/(n-a),u,y;if(c)u=s/(r-s),y=r*s/(r-s);else if(o===Hn)u=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(o===xs)u=-r/(r-s),y=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,s,r,o=Hn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-a),f=-(t+e)/(t-e),p=-(n+a)/(n-a),u,y;if(c)u=1/(r-s),y=r/(r-s);else if(o===Hn)u=-2/(r-s),y=-(r+s)/(r-s);else if(o===xs)u=-1/(r-s),y=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=u,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new z,Zn=new tt,$m=new z(0,0,0),Qm=new z(1,1,1),sa=new z,Ao=new z,In=new z,Tu=new tt,wu=new yt,ln=class i{constructor(e=0,t=0,n=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let a=e.elements,s=a[0],r=a[4],o=a[8],c=a[1],l=a[5],h=a[9],d=a[2],f=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ut(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wu.setFromEuler(this),this.setFromQuaternion(wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},eg=0,Ru=new z,is=new yt,Ni=new tt,To=new z,nr=new z,tg=new z,ng=new yt,Iu=new z(1,0,0),Cu=new z(0,1,0),Nu=new z(0,0,1),Pu={type:"added"},ig={type:"removed"},as={type:"childadded",child:null},eh={type:"childremoved",child:null},th=!0,nh=!0,Ot=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new ln,n=new yt,a=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new tt},normalMatrix:{value:new ht}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=th,this.matrixWorldAutoUpdate=nh,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Cu,e)}rotateZ(e){return this.rotateOnAxis(Nu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Cu,e)}translateZ(e){return this.translateOnAxis(Nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);let a=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(nr,To,this.up):Ni.lookAt(To,nr,this.up),this.quaternion.setFromRotationMatrix(Ni),a&&(Ni.extractRotation(a.matrixWorld),is.setFromRotationMatrix(Ni),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pu),as.child=e,this.dispatchEvent(as),as.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ig),eh.child=e,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pu),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,ng,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*a,s[13]+=n-s[1]*t-s[5]*n-s[9]*a,s[14]+=a-s[2]*t-s[6]*n-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];a.animations.push(s(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),d=r(e.shapes),f=r(e.skeletons),p=r(e.animations),u=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),u.length>0&&(n.nodes=u)}return n.object=a,n;function r(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nh=e}};Ot.DEFAULT_UP=new z(0,1,0);var jt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},ag={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,r=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),x=this._getHandJoint(l,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,u=.005;l.inputState.pinching&&f>p+u?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-u&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ag)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function ih(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=bt.workingColorSpace){if(e=ld(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ih(r,s,e+1/3),this.g=ih(r,s,e),this.b=ih(r,s,e-1/3)}return bt.colorSpaceToWorking(this,a),this}setStyle(e,t=Gt){function n(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return bt.workingToColorSpace(cn.copy(this),e),Math.round(ut(cn.r*255,0,255))*65536+Math.round(ut(cn.g*255,0,255))*256+Math.round(ut(cn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(cn.copy(this),t);let n=cn.r,a=cn.g,s=cn.b,r=Math.max(n,a,s),o=Math.min(n,a,s),c,l,h=(o+r)/2;if(o===r)c=0,l=0;else{let d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case n:c=(a-s)/d+(a<s?6:0);break;case a:c=(s-n)/d+2;break;case s:c=(n-a)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Gt){bt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,a=cn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(Aa),$n.s===0&&($n.h=Aa.h),Aa.s===0&&(Aa.h=$n.h);let n=pr($n.h,Aa.h,t),a=pr($n.s,Aa.s,t),s=pr($n.l,Aa.l,t);return this.setHSL(n,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*a,this.g=s[1]*t+s[4]*n+s[7]*a,this.b=s[2]*t+s[5]*n+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ge;Ge.NAMES=ip;var Mr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fa=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new z,Pi=new z,ah=new z,Li=new z,ss=new z,rs=new z,Lu=new z,sh=new z,rh=new z,oh=new z,ch=new pt,lh=new pt,hh=new pt,Sr=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),Qn.subVectors(e,t),a.cross(Qn);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,n,a,s){Qn.subVectors(a,t),Pi.subVectors(n,t),ah.subVectors(e,t);let r=Qn.dot(Qn),o=Qn.dot(Pi),c=Qn.dot(ah),l=Pi.dot(Pi),h=Pi.dot(ah),d=r*l-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,p=(l*c-o*h)*f,u=(r*h-o*c)*f;return s.set(1-p-u,u,p)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,a,s,r,o,c){return this.getBarycoord(e,t,n,a,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Li.x),c.addScaledVector(r,Li.y),c.addScaledVector(o,Li.z),c)}static getInterpolatedAttribute(e,t,n,a,s,r){return ch.setScalar(0),lh.setScalar(0),hh.setScalar(0),ch.fromBufferAttribute(e,t),lh.fromBufferAttribute(e,n),hh.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(ch,s.x),r.addScaledVector(lh,s.y),r.addScaledVector(hh,s.z),r}static isFrontFacing(e,t,n,a){return Qn.subVectors(n,t),Pi.subVectors(e,t),Qn.cross(Pi).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Qn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,a,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,a=this.b,s=this.c,r,o;ss.subVectors(a,n),rs.subVectors(s,n),sh.subVectors(e,n);let c=ss.dot(sh),l=rs.dot(sh);if(c<=0&&l<=0)return t.copy(n);rh.subVectors(e,a);let h=ss.dot(rh),d=rs.dot(rh);if(h>=0&&d<=h)return t.copy(a);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),t.copy(n).addScaledVector(ss,r);oh.subVectors(e,s);let p=ss.dot(oh),u=rs.dot(oh);if(u>=0&&p<=u)return t.copy(s);let y=p*l-c*u;if(y<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(rs,o);let m=h*u-p*d;if(m<=0&&d-h>=0&&p-u>=0)return Lu.subVectors(s,a),o=(d-h)/(d-h+(p-u)),t.copy(a).addScaledVector(Lu,o);let x=1/(m+y+f);return r=y*x,o=f*x,t.copy(n).addScaledVector(ss,r).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ei):ei.fromBufferAttribute(s,r),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ir),Ro.subVectors(this.max,ir),os.subVectors(e.a,ir),cs.subVectors(e.b,ir),ls.subVectors(e.c,ir),!dh(sg,os,cs,ls,Ro)))return!1;ra.subVectors(cs,os),oa.subVectors(ls,cs),Ta.subVectors(os,ls);let t=[0,-ra.z,ra.y,0,-oa.z,oa.y,0,-Ta.z,Ta.y,ra.z,0,-ra.x,oa.z,0,-oa.x,Ta.z,0,-Ta.x,-ra.y,ra.x,0,-oa.y,oa.x,0,-Ta.y,Ta.x,0];return dh(t,os,cs,ls,Ro)?(Io.crossVectors(ra,oa),t=[Io.x,Io.y,Io.z],dh(t,os,cs,ls,Ro)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new z,new z,new z,new z,new z,new z,new z,new z],ei=new z,wo=new Pn,os=new z,cs=new z,ls=new z,ra=new z,oa=new z,Ta=new z,ir=new z,Ro=new z,Io=new z,wa=new z,sg=[1,0,0,0,1,0,0,0,1];function dh(i,e,t,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){wa.fromArray(i,s);let o=a.x*Math.abs(wa.x)+a.y*Math.abs(wa.y)+a.z*Math.abs(wa.z),c=e.dot(wa),l=t.dot(wa),h=n.dot(wa);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Jt=new z,Co=new xe,rg=0,Rt=class extends ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?_l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dd(e,this.array)}};var Ms=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var da=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},og=new Pn,ar=new z,uh=new z,hn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):og.setFromPoints(e).getCenter(n);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(ar,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(uh)),this.expandByPoint(ar.copy(e.center).sub(uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cg=0,zn=new tt,fh=new Ot,hs=new z,Cn=new Pn,sr=new Pn,pi=new z,No=new z,Po=new z,_t=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nm(e)?da:Ms)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ht().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return fh.lookAt(e),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let a=0,s=e.length;a<s;a++){let r=e[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let a=0;a<n;a++){let s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let s=t[n];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(No.addVectors(this.boundingBox.min,Cn.min),Po.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(No),this.boundingBox.expandByPoint(Po)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(No.addVectors(Cn.min,sr.min),Po.addVectors(Cn.max,sr.max),Cn.expandByPoint(No),Cn.expandByPoint(Po)):(Cn.expandByPoint(sr.min),Cn.expandByPoint(sr.max))}Cn.getCenter(n);let a=0;for(let s=0,r=e.count;s<r;s++)pi.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(pi));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)pi.fromBufferAttribute(o,l),c&&(hs.fromBufferAttribute(e,l),pi.add(hs)),a=Math.max(a,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,a=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new z,c[A]=new z;let h=new z,d=new z,f=new z,p=new xe,u=new xe,y=new xe,m=new z,x=new z;function b(A,w,R){l[A]=l[w]=l[R]=1,h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,w),f.fromBufferAttribute(n,R),p.fromBufferAttribute(s,A),u.fromBufferAttribute(s,w),y.fromBufferAttribute(s,R),d.sub(h),f.sub(h),u.sub(p),y.sub(p);let D=1/(u.x*y.y-y.x*u.y);isFinite(D)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(f,-u.y).multiplyScalar(D),x.copy(f).multiplyScalar(u.x).addScaledVector(d,-y.x).multiplyScalar(D),o[A].add(m),o[w].add(m),o[R].add(m),c[A].add(x),c[w].add(x),c[R].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,w=_.length;A<w;++A){let R=_[A],D=R.start,F=R.count;for(let O=D,P=Math.min(e.count,D+F);O<P;O+=3)b(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new z,S=new z,M=new z,g=new z;function E(A){M.fromBufferAttribute(a,A),g.copy(M);let w=o[A];v.copy(w),v.sub(M.multiplyScalar(M.dot(w))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),S.crossVectors(g,w);let D=S.dot(c[A])<0?-1:1;r.setXYZW(A,v.x,v.y,v.z,D)}for(let A=0,w=n.count;A<w;++A)l[A]&&E(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let a=new z,s=new z,r=new z,o=new z,c=new z,l=new z,h=new z,d=new z;if(e)for(let f=0,p=e.count;f<p;f+=3){let u=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);a.fromBufferAttribute(t,u),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,m),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),o.fromBufferAttribute(n,u),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)a.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pi.fromBufferAttribute(e,t),pi.normalize(),e.setXYZ(t,pi.x,pi.y,pi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),p=0,u=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*h;for(let x=0;x<h;x++)f[u++]=l[p++]}return new Rt(f,h,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,a=this.attributes;for(let o in a){let c=a[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let a={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(a[c]=h,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let a=e.attributes;for(let l in a){let h=a[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ss=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rd,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[n+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Uu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new z,Es=class i{constructor(e,t,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=a,this._normalizationScale=e!==void 0?_l(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dd(e,this.data.array)}},ph=new z,lg=new z,hg=new ht,Nn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let a=ph.subVectors(n,t).cross(lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let a=e.delta(ph),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hg.getNormalMatrix(e),a=this.coplanarPoint(ph).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dg=0,dn=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Os,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Vh,this.blendEquation=qa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){let r=[];for(let o in s){let c=s[o];delete c.metadata,r.push(c)}return r}if(t){let s=a(e.textures),r=a(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let a=t.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Di=new z,mh=new z,Lo=new z,Uo=new z,Oa=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){mh.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Uo.copy(this.origin).sub(mh);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Lo),o=Uo.dot(this.direction),c=-Uo.dot(Lo),l=Uo.lengthSq(),h=Math.abs(1-r*r),d,f,p,u;if(h>0)if(d=r*c-o,f=r*o-c,u=s*h,d>=0)if(f>=-u)if(f<=u){let y=1/h;d*=y,f*=y,p=d*(d+r*f+2*o)+f*(r*d+f+2*c)+l}else f=s,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*c)+l;else f=-s,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-u?(d=Math.max(0,-(-r*s+o)),f=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+f*(f+2*c)+l):f<=u?(d=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(d=Math.max(0,-(r*s+o)),f=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+f*(f+2*c)+l);else f=r>0?-s:s,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(mh).addScaledVector(Lo,f),p}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),a=Di.dot(Di)-n*n,s=e.radius*e.radius;if(a>s)return null;let r=Math.sqrt(s-a),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,s,r,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,a=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,a=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>a)||((o>n||n!==n)&&(n=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,a,s){let r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-r.x,f=e.y-r.y,p=e.z-r.z,u=t.x-r.x,y=t.y-r.y,m=t.z-r.z,x=n.x-r.x,b=n.y-r.y,_=n.z-r.z,v=Math.abs(c),S=Math.abs(l),M=Math.abs(h),g,E,A,w,R,D,F,O,P,X,W,G;if(v>=S&&v>=M?(A=c,D=d,P=u,G=x,c>=0?(g=l,E=h,w=f,R=p,F=y,O=m,X=b,W=_):(g=h,E=l,w=p,R=f,F=m,O=y,X=_,W=b)):S>=M?(A=l,D=f,P=y,G=b,l>=0?(g=h,E=c,w=p,R=d,F=m,O=u,X=_,W=x):(g=c,E=h,w=d,R=p,F=u,O=m,X=x,W=_)):(A=h,D=p,P=m,G=_,h>=0?(g=c,E=l,w=d,R=f,F=u,O=y,X=x,W=b):(g=l,E=c,w=f,R=d,F=y,O=u,X=b,W=x)),A===0)return null;let Q=g/A,k=E/A,re=1/A,le=w-Q*D,ye=R-k*D,K=F-Q*P,ue=O-k*P,ve=X-Q*G,Ee=W-k*G,Te=ve*ue-Ee*K,Oe=le*Ee-ye*ve,ct=K*ye-ue*le;if(a){if(Te<0||Oe<0||ct<0)return null}else if((Te<0||Oe<0||ct<0)&&(Te>0||Oe>0||ct>0))return null;let ze=Te+Oe+ct;if(ze===0)return null;let Ye=re*(Te*D+Oe*P+ct*G);return(ze>0?Ye<0:Ye>0)?null:this.at(Ye/ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Du=new tt,Ra=new Oa,Do=new hn,Fu=new z,Fo=new z,Oo=new z,Bo=new z,Ou=new z,Bu=new z,zu=new z,zo=new xe,ko=new xe,Ho=new xe,gh=new pt,Vo=new pt,ku=new z,Go=new z,Mt=class extends Ot{constructor(e=new _t,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let a=this.geometry,s=a.attributes[e],r=a.morphAttributes[e],o=a.morphTargetsRelative;n.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){Vo.setScalar(0);for(let l=0,h=r.length;l<h;l++){let d=c[l];d!==0&&(gh.fromBufferAttribute(r[l],t),o?Vo.addScaledVector(gh,d):Vo.addScaledVector(gh.sub(n),d))}n.add(Vo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Ra.copy(e.ray).recast(e.near),!(Do.containsPoint(Ra.origin)===!1&&(Ra.intersectSphere(Do,Fu)===null||Ra.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Du.copy(s).invert(),Ra.copy(e.ray).applyMatrix4(Du),!(n.boundingBox!==null&&Ra.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ra)))}_computeIntersections(e,t,n){let a,s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let u=0,y=f.length;u<y;u++){let m=f[u],x=r[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,S=_;v<S;v+=3){let M=o.getX(v),g=o.getX(v+1),E=o.getX(v+2);a=Wo(this,x,e,n,l,h,d,M,g,E),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let u=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=u,x=y;m<x;m+=3){let b=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);a=Wo(this,r,e,n,l,h,d,b,_,v),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(r))for(let u=0,y=f.length;u<y;u++){let m=f[u],x=r[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,S=_;v<S;v+=3){let M=v,g=v+1,E=v+2;a=Wo(this,x,e,n,l,h,d,M,g,E),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let u=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=u,x=y;m<x;m+=3){let b=m,_=m+1,v=m+2;a=Wo(this,r,e,n,l,h,d,b,_,v),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}};function ug(i,e,t,n,a,s,r,o){let c;if(e.side===rn?c=n.intersectTriangle(r,s,a,!0,o):c=n.intersectTriangle(a,s,r,e.side===Si,o),c===null)return null;Go.copy(o),Go.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Go);return l<t.near||l>t.far?null:{distance:l,point:Go.clone(),object:i}}function Wo(i,e,t,n,a,s,r,o,c,l){i.getVertexAttribute("position",o,Fo),i.getVertexAttribute("position",c,Oo),i.getVertexAttribute("position",l,Bo);let h=ug(i,e,t,n,Fo,Oo,Bo,ku);if(h){let d=new z;Sr.getBarycoord(ku,Fo,Oo,Bo,d),a&&(i.getVertexAttribute("uv",o,zo),i.getVertexAttribute("uv",c,ko),i.getVertexAttribute("uv",l,Ho),h.uv=new xe().addScaledVector(zo,d.x).addScaledVector(ko,d.y).addScaledVector(Ho,d.z)),s&&(i.getVertexAttribute("uv1",o,zo),i.getVertexAttribute("uv1",c,ko),i.getVertexAttribute("uv1",l,Ho),h.uv1=new xe().addScaledVector(zo,d.x).addScaledVector(ko,d.y).addScaledVector(Ho,d.z)),r&&(i.getVertexAttribute("normal",o,Ou),i.getVertexAttribute("normal",c,Bu),i.getVertexAttribute("normal",l,zu),h.normal=new z().addScaledVector(Ou,d.x).addScaledVector(Bu,d.y).addScaledVector(zu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new z,materialIndex:0};Sr.getNormal(Fo,Oo,Bo,f.normal),h.face=f,h.barycoord=d}return h}var rr=new pt,Hu=new pt,Vu=new pt,Gu=new pt,or=new pt,jo=new z,bh=new hn,Wu=new tt,xh=new Oa,Er=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingBox.expandByPoint(jo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingSphere.expandByPoint(jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,a=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bh.copy(this.boundingSphere),bh.applyMatrix4(a),e.ray.intersectsSphere(bh)!==!1&&(Wu.copy(a).invert(),xh.copy(e.ray).applyMatrix4(Wu),!(this.boundingBox!==null&&xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(or.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,or),n.x=or.x,n.y=or.y,n.z=or.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,a=t.count;n<a;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kf?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,a=this.geometry;Hu.fromBufferAttribute(a.attributes.skinIndex,e),Vu.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(rr.copy(t),t.set(0,0,0,0)):(rr.set(t.x,t.y,t.z,1),t.set(0,0,0)),rr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=Vu.getComponent(s);if(r!==0){let o=Hu.getComponent(s);Gu.copy(rr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Gu,r)}}return t.isVector4&&(t.w=rr.w),t.applyMatrix4(this.bindMatrixInverse)}},As=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},ua=class extends Zt{constructor(e=null,t=1,n=1,a,s,r,o,c,l=Lt,h=Lt,d,f){super(null,r,o,c,l,h,a,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ju=new tt,fg=new tt,Ar=class i{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,a=this.bones.length;n<a;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,a=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:fg;ju.multiplyMatrices(o,t[s]),ju.toArray(n,s*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ua(t,e,e,Wn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,a=e.bones.length;n<a;n++){let s=e.bones[n],r=t[s];r===void 0&&(et("Skeleton: No bone found with UUID:",s),r=new As),this.bones.push(r),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let a=0,s=t.length;a<s;a++){let r=t[a];e.bones.push(r.uuid);let o=n[a];e.boneInverses.push(o.toArray())}return e}},zi=class extends Rt{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new tt,Xu=new tt,Xo=[],qu=new Pn,pg=new tt,cr=new Mt,lr=new hn,un=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,pg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),qu.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),lr.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=a[r+o]}raycast(e,t){let n=this.matrixWorld,a=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),e.ray.intersectsSphere(lr)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,ds),Xu.multiplyMatrices(n,ds),cr.matrixWorld=Xu,cr.raycast(e,Xo);for(let r=0,o=Xo.length;r<o;r++){let c=Xo[r];c.instanceId=s,c.object=this,t.push(c)}Xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new ua(new Float32Array(a*this.count),a,this.count,ks,fn));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,c=a*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ia=new hn,mg=new xe(.5,.5),qo=new z,yi=class{constructor(e=new Nn,t=new Nn,n=new Nn,a=new Nn,s=new Nn,r=new Nn){this.planes=[e,t,n,a,s,r]}set(e,t,n,a,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let a=this.planes,s=e.elements,r=s[0],o=s[1],c=s[2],l=s[3],h=s[4],d=s[5],f=s[6],p=s[7],u=s[8],y=s[9],m=s[10],x=s[11],b=s[12],_=s[13],v=s[14],S=s[15];if(a[0].setComponents(l-r,p-h,x-u,S-b).normalize(),a[1].setComponents(l+r,p+h,x+u,S+b).normalize(),a[2].setComponents(l+o,p+d,x+y,S+_).normalize(),a[3].setComponents(l-o,p-d,x-y,S-_).normalize(),n)a[4].setComponents(c,f,m,v).normalize(),a[5].setComponents(l-c,p-f,x-m,S-v).normalize();else if(a[4].setComponents(l-c,p-f,x-m,S-v).normalize(),t===Hn)a[5].setComponents(l+c,p+f,x+m,S+v).normalize();else if(t===xs)a[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ia.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ia.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ia)}intersectsSprite(e){Ia.center.set(0,0,0);let t=mg.distanceTo(e.center);return Ia.radius=.7071067811865476+t,Ia.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ia)}intersectsSphere(e){let t=this.planes,n=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let a=t[n];if(qo.x=a.normal.x>0?e.max.x:e.min.x,qo.y=a.normal.y>0?e.max.y:e.min.y,qo.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yu=new tt,mc=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let a=0;a<t.length;a++){let s=t[a];Yu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[a]===void 0&&(n[a]=new yi),n[a].setFromProjectionMatrix(Yu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new yi),t[a].copy(n[a]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ts=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gc=new z,bc=new z,Ku=new tt,hr=new Oa,Yo=new hn,yh=new z,Ju=new z,Ba=class extends Ot{constructor(e=new _t,t=new Ts){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let a=1,s=t.count;a<s;a++)gc.fromBufferAttribute(t,a-1),bc.fromBufferAttribute(t,a),n[a]=n[a-1],n[a]+=gc.distanceTo(bc);e.setAttribute("lineDistance",new st(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(a),Yo.radius+=s,e.ray.intersectsSphere(Yo)===!1)return;Ku.copy(a).invert(),hr.copy(e.ray).applyMatrix4(Ku);let o=s/a.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let y=p,m=u-1;y<m;y+=l){let x=h.getX(y),b=h.getX(y+1),_=Ko(this,e,hr,c,x,b,y);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(u-1),m=h.getX(p),x=Ko(this,e,hr,c,y,m,u-1);x&&t.push(x)}}else{let p=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let y=p,m=u-1;y<m;y+=l){let x=Ko(this,e,hr,c,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=Ko(this,e,hr,c,u-1,p,u-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ko(i,e,t,n,a,s,r){let o=i.geometry.attributes.position;if(gc.fromBufferAttribute(o,a),bc.fromBufferAttribute(o,s),t.distanceSqToSegment(gc,bc,yh,Ju)>n)return;yh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(yh);if(!(l<e.near||l>e.far))return{distance:l,point:Ju.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Zu=new z,$u=new z,Tr=class extends Ba{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let a=0,s=t.count;a<s;a+=2)Zu.fromBufferAttribute(t,a),$u.fromBufferAttribute(t,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+Zu.distanceTo($u);e.setAttribute("lineDistance",new st(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wr=class extends Ba{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fa=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qu=new tt,wh=new Oa,Jo=new hn,Zo=new z,ni=class extends Ot{constructor(e=new _t,t=new fa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(a),Jo.radius+=s,e.ray.intersectsSphere(Jo)===!1)return;Qu.copy(a).invert(),wh.copy(e.ray).applyMatrix4(Qu);let o=s/a.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let u=f,y=p;u<y;u++){let m=l.getX(u);Zo.fromBufferAttribute(d,m),ef(Zo,m,c,a,e,t,this)}}else{let f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let u=f,y=p;u<y;u++)Zo.fromBufferAttribute(d,u),ef(Zo,u,c,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ef(i,e,t,n,a,s,r){let o=wh.distanceSqToPoint(i);if(o<t){let c=new z;wh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=a.ray.origin.distanceTo(c);if(l<a.near||l>a.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Rr=class extends Zt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Lt,this.minFilter=Lt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Da(Object.assign({},e.image)),this}};var Ir=class extends Zt{constructor(e=[],t=Yi,n,a,s,r,o,c,l,h){super(e,t,n,a,s,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pa=class extends Zt{constructor(e,t,n,a,s,r,o,c,l){super(e,t,n,a,s,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Zt{constructor(e,t,n=ai,a,s,r,o=Lt,c=Lt,l,h=xi,d=1){if(h!==xi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,a,s,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Da(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cr=class extends ki{constructor(e,t=ai,n=Yi,a,s,r=Lt,o=Lt,c,l=xi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,a,s,r,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Nr=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class i extends _t{constructor(e=1,t=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};let o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);let c=[],l=[],h=[],d=[],f=0,p=0;u("z","y","x",-1,-1,n,t,e,r,s,0),u("z","y","x",1,-1,n,t,-e,r,s,1),u("x","z","y",1,1,e,n,t,a,r,2),u("x","z","y",1,-1,e,n,-t,a,r,3),u("x","y","z",1,-1,e,t,n,a,s,4),u("x","y","z",-1,-1,e,t,-n,a,s,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function u(y,m,x,b,_,v,S,M,g,E,A){let w=v/g,R=S/E,D=v/2,F=S/2,O=M/2,P=g+1,X=E+1,W=0,G=0,Q=new z;for(let k=0;k<X;k++){let re=k*R-F;for(let le=0;le<P;le++){let ye=le*w-D;Q[y]=ye*b,Q[m]=re*_,Q[x]=O,l.push(Q.x,Q.y,Q.z),Q[y]=0,Q[m]=0,Q[x]=M>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(le/g),d.push(1-k/E),W+=1}}for(let k=0;k<E;k++)for(let re=0;re<g;re++){let le=f+re+P*k,ye=f+re+P*(k+1),K=f+(re+1)+P*(k+1),ue=f+(re+1)+P*k;c.push(le,ye,ue),c.push(ye,K,ue),G+=6}o.addGroup(p,G,A),p+=G,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Pr=class i extends _t{constructor(e=1,t=1,n=4,a=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:a,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),a=Math.max(3,Math.floor(a)),s=Math.max(1,Math.floor(s));let r=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,f=t,p=2*d+f,u=n*2+s,y=a+1,m=new z,x=new z;for(let b=0;b<=u;b++){let _=0,v=0,S=0,M=0;if(b<=n){let A=b/n,w=A*Math.PI/2;v=-h-e*Math.cos(w),S=e*Math.sin(w),M=-e*Math.cos(w),_=A*d}else if(b<=n+s){let A=(b-n)/s;v=-h+A*t,S=e,M=0,_=d+A*f}else{let A=(b-n-s)/n,w=A*Math.PI/2;v=h+e*Math.sin(w),S=e*Math.cos(w),M=e*Math.sin(w),_=d+f+A*d}let g=Math.max(0,Math.min(1,_/p)),E=0;b===0?E=-.5/a:b===u&&(E=.5/a);for(let A=0;A<=a;A++){let w=A/a,R=w*Math.PI*2,D=Math.sin(R),F=Math.cos(R);x.x=-S*F,x.y=v,x.z=S*D,o.push(x.x,x.y,x.z),m.set(-S*F,M,S*D),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+E,g)}if(b>0){let A=(b-1)*y;for(let w=0;w<a;w++){let R=A+w,D=A+w+1,F=b*y+w,O=b*y+w+1;r.push(R,D,F),r.push(D,O,F)}}}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},za=class i extends _t{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);let s=[],r=[],o=[],c=[],l=new z,h=new xe;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=n+d/t*a;l.x=e*Math.cos(p),l.y=e*Math.sin(p),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ln=class i extends _t{constructor(e=1,t=1,n=1,a=32,s=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c};let l=this;a=Math.floor(a),s=Math.floor(s);let h=[],d=[],f=[],p=[],u=0,y=[],m=n/2,x=0;b(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(p,2));function b(){let v=new z,S=new z,M=0,g=(t-e)/n;for(let E=0;E<=s;E++){let A=[],w=E/s,R=w*(t-e)+e;for(let D=0;D<=a;D++){let F=D/a,O=F*c+o,P=Math.sin(O),X=Math.cos(O);S.x=R*P,S.y=-w*n+m,S.z=R*X,d.push(S.x,S.y,S.z),v.set(P,g,X).normalize(),f.push(v.x,v.y,v.z),p.push(F,1-w),A.push(u++)}y.push(A)}for(let E=0;E<a;E++)for(let A=0;A<s;A++){let w=y[A][E],R=y[A+1][E],D=y[A+1][E+1],F=y[A][E+1];(e>0||A!==0)&&(h.push(w,R,F),M+=3),(t>0||A!==s-1)&&(h.push(R,D,F),M+=3)}l.addGroup(x,M,0),x+=M}function _(v){let S=u,M=new xe,g=new z,E=0,A=v===!0?e:t,w=v===!0?1:-1;for(let D=1;D<=a;D++)d.push(0,m*w,0),f.push(0,w,0),p.push(.5,.5),u++;let R=u;for(let D=0;D<=a;D++){let O=D/a*c+o,P=Math.cos(O),X=Math.sin(O);g.x=A*X,g.y=m*w,g.z=A*P,d.push(g.x,g.y,g.z),f.push(0,w,0),M.x=P*.5+.5,M.y=X*.5*w+.5,p.push(M.x,M.y),u++}for(let D=0;D<a;D++){let F=S+D,O=R+D;v===!0?h.push(O,O+1,F):h.push(O+1,O,F),E+=3}l.addGroup(x,E,v===!0?1:2),x+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ma=class i extends Ln{constructor(e=1,t=1,n=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xc=class i extends _t{constructor(e=[],t=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:a};let s=[],r=[];o(a),l(n),h(),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(s.slice(),3)),this.setAttribute("uv",new st(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new z,v=new z,S=new z;for(let M=0;M<t.length;M+=3)p(t[M+0],_),p(t[M+1],v),p(t[M+2],S),c(_,v,S,b)}function c(b,_,v,S){let M=S+1,g=[];for(let E=0;E<=M;E++){g[E]=[];let A=b.clone().lerp(v,E/M),w=_.clone().lerp(v,E/M),R=M-E;for(let D=0;D<=R;D++)D===0&&E===M?g[E][D]=A:g[E][D]=A.clone().lerp(w,D/R)}for(let E=0;E<M;E++)for(let A=0;A<2*(M-E)-1;A++){let w=Math.floor(A/2);A%2===0?(f(g[E][w+1]),f(g[E+1][w]),f(g[E][w])):(f(g[E][w+1]),f(g[E+1][w+1]),f(g[E+1][w]))}}function l(b){let _=new z;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(b),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function h(){let b=new z;for(let _=0;_<s.length;_+=3){b.x=s[_+0],b.y=s[_+1],b.z=s[_+2];let v=m(b)/2/Math.PI+.5,S=x(b)/Math.PI+.5;r.push(v,1-S)}u(),d()}function d(){for(let b=0;b<r.length;b+=6){let _=r[b+0],v=r[b+2],S=r[b+4],M=Math.max(_,v,S),g=Math.min(_,v,S);M>.9&&g<.1&&(_<.2&&(r[b+0]+=1),v<.2&&(r[b+2]+=1),S<.2&&(r[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function p(b,_){let v=b*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function u(){let b=new z,_=new z,v=new z,S=new z,M=new xe,g=new xe,E=new xe;for(let A=0,w=0;A<s.length;A+=9,w+=6){b.set(s[A+0],s[A+1],s[A+2]),_.set(s[A+3],s[A+4],s[A+5]),v.set(s[A+6],s[A+7],s[A+8]),M.set(r[w+0],r[w+1]),g.set(r[w+2],r[w+3]),E.set(r[w+4],r[w+5]),S.copy(b).add(_).add(v).divideScalar(3);let R=m(S);y(M,w+0,b,R),y(g,w+2,_,R),y(E,w+4,v,R)}}function y(b,_,v,S){S<0&&b.x===1&&(r[_]=b.x-1),v.x===0&&v.z===0&&(r[_]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function x(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,a=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(a),t.push(s),a=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),a=0,s=n.length,r;t?r=t:r=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(a=Math.floor(o+(c-o)/2),l=n[a]-r,l<0)o=a+1;else if(l>0)c=a-1;else{c=a;break}if(a=c,n[a]===r)return a/(s-1);let h=n[a],f=n[a+1]-h,p=(r-h)/f;return(a+p)/(s-1)}getTangent(e,t){let a=e-1e-4,s=e+1e-4;a<0&&(a=0),s>1&&(s=1);let r=this.getPoint(a),o=this.getPoint(s),c=t||(r.isVector2?new xe:new z);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,a=[],s=[],r=[],o=new z,c=new tt;for(let p=0;p<=e;p++){let u=p/e;a[p]=this.getTangentAt(u,new z)}s[0]=new z,r[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(a[0].x),d=Math.abs(a[0].y),f=Math.abs(a[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(a[p-1],a[p]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(ut(a[p-1].dot(a[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,u))}r[p].crossVectors(a[p],s[p])}if(t===!0){let p=Math.acos(ut(s[0].dot(s[e]),-1,1));p/=e,a[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let u=1;u<=e;u++)s[u].applyMatrix4(c.makeRotationAxis(a[u],p*u)),r[u].crossVectors(a[u],s[u])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ws=class extends Un{constructor(e=0,t=0,n=1,a=1,s=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new xe){let n=t,a=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*d+this.aX,l=f*d+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yc=class extends ws{constructor(e,t,n,a,s,r){super(e,t,n,n,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function ud(){let i=0,e=0,t=0,n=0;function a(s,r,o,c){i=s,e=o,t=-3*s+3*r-2*o-c,n=2*s-2*r+o+c}return{initCatmullRom:function(s,r,o,c,l){a(r,o,l*(o-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,o,c,l,h,d){let f=(r-s)/l-(o-s)/(l+h)+(o-r)/h,p=(o-r)/h-(c-r)/(h+d)+(c-o)/d;f*=h,p*=h,a(r,o,f,p)},calc:function(s){let r=s*s,o=r*s;return i+e*s+t*r+n*o}}}var tf=new z,nf=new z,vh=new ud,_h=new ud,Mh=new ud,vc=class extends Un{constructor(e=[],t=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=a}getPoint(e,t=new z){let n=t,a=this.points,s=a.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=a[(o-1)%s]:(nf.subVectors(a[0],a[1]).add(a[0]),l=nf);let d=a[o%s],f=a[(o+1)%s];if(this.closed||o+2<s?h=a[(o+2)%s]:(tf.subVectors(a[s-1],a[s-2]).add(a[s-1]),h=tf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,u=Math.pow(l.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),u<1e-4&&(u=y),m<1e-4&&(m=y),vh.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,u,y,m),_h.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,u,y,m),Mh.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,u,y,m)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),_h.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Mh.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(vh.calc(c),_h.calc(c),Mh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(new z().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function af(i,e,t,n,a){let s=(n-e)*.5,r=(a-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+r)*c+(-3*t+3*n-2*s-r)*o+s*i+t}function gg(i,e){let t=1-i;return t*t*e}function bg(i,e){return 2*(1-i)*i*e}function xg(i,e){return i*i*e}function mr(i,e,t,n){return gg(i,e)+bg(i,t)+xg(i,n)}function yg(i,e){let t=1-i;return t*t*t*e}function vg(i,e){let t=1-i;return 3*t*t*i*e}function _g(i,e){return 3*(1-i)*i*i*e}function Mg(i,e){return i*i*i*e}function gr(i,e,t,n,a){return yg(i,e)+vg(i,t)+_g(i,n)+Mg(i,a)}var Lr=class extends Un{constructor(e=new xe,t=new xe,n=new xe,a=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new xe){let n=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(gr(e,a.x,s.x,r.x,o.x),gr(e,a.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_c=class extends Un{constructor(e=new z,t=new z,n=new z,a=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new z){let n=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(gr(e,a.x,s.x,r.x,o.x),gr(e,a.y,s.y,r.y,o.y),gr(e,a.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ur=class extends Un{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends Un{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends Un{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,a=this.v0,s=this.v1,r=this.v2;return n.set(mr(e,a.x,s.x,r.x),mr(e,a.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends Un{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,a=this.v0,s=this.v1,r=this.v2;return n.set(mr(e,a.x,s.x,r.x),mr(e,a.y,s.y,r.y),mr(e,a.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,a=this.points,s=(a.length-1)*e,r=Math.floor(s),o=s-r,c=a[r===0?r:r-1],l=a[r],h=a[r>a.length-2?a.length-1:r+1],d=a[r>a.length-3?a.length-1:r+2];return n.set(af(o,c.x,l.x,h.x,d.x),af(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(new xe().fromArray(a))}return this}},Rh=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:vc,CubicBezierCurve:Lr,CubicBezierCurve3:_c,EllipseCurve:ws,LineCurve:Ur,LineCurve3:Mc,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:Sc,SplineCurve:Fr}),Ec=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),a=this.getCurveLengths(),s=0;for(;s<a.length;){if(a[s]>=n){let r=a[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,a=this.curves.length;n<a;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let a=0,s=this.curves;a<s.length;a++){let r=s[a],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let a=e.curves[t];this.curves.push(new Rh[a.type]().fromJSON(a))}return this.cacheLengths=null,this}},ka=class extends Ec{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ur(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,a){let s=new Dr(this.currentPoint.clone(),new xe(e,t),new xe(n,a));return this.curves.push(s),this.currentPoint.set(n,a),this}bezierCurveTo(e,t,n,a,s,r){let o=new Lr(this.currentPoint.clone(),new xe(e,t),new xe(n,a),new xe(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,a,s,r){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,a,s,r),this}absarc(e,t,n,a,s,r){return this.absellipse(e,t,n,n,a,s,r),this}ellipse(e,t,n,a,s,r,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,a,s,r,o,c),this}absellipse(e,t,n,a,s,r,o,c){let l=new ws(e,t,n,a,s,r,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Dn=class extends ka{constructor(e){super(e),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,a=this.holes.length;n<a;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let a=e.holes[t];this.holes.push(new ka().fromJSON(a))}return this}};function Sg(i,e,t=2){let n=e&&e.length,a=n?e[0]*t:i.length,s=ap(i,0,a,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,c,l;if(n&&(s=Rg(i,e,s,t)),i.length>80*t){o=i[0],c=i[1];let h=o,d=c;for(let f=t;f<a;f+=t){let p=i[f],u=i[f+1];p<o&&(o=p),u<c&&(c=u),p>h&&(h=p),u>d&&(d=u)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Or(s,r,t,o,c,l,0),r}function ap(i,e,t,n,a){let s;if(a===zg(i,e,t,n)>0)for(let r=e;r<t;r+=n)s=sf(r/n|0,i[r],i[r+1],s);else for(let r=t-n;r>=e;r-=n)s=sf(r/n|0,i[r],i[r+1],s);return s&&Rs(s,s.next)&&(zr(s),s=s.next),s}function Ha(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rs(t,t.next)||Ft(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Or(i,e,t,n,a,s,r){if(!i)return;!r&&s&&Lg(i,n,a,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Ag(i,n,a,s):Eg(i)){e.push(c.i,i.i,l.i),zr(i),i=l.next,o=l.next;continue}if(i=l,i===o){r?r===1?(i=Tg(Ha(i),e),Or(i,e,t,n,a,s,2)):r===2&&wg(i,e,t,n,a,s):Or(Ha(i),e,t,n,a,s,1);break}}}function Eg(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let a=e.x,s=t.x,r=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(a,s,r),d=Math.min(o,c,l),f=Math.max(a,s,r),p=Math.max(o,c,l),u=n.next;for(;u!==e;){if(u.x>=h&&u.x<=f&&u.y>=d&&u.y<=p&&dr(a,o,s,c,r,l,u.x,u.y)&&Ft(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Ag(i,e,t,n){let a=i.prev,s=i,r=i.next;if(Ft(a,s,r)>=0)return!1;let o=a.x,c=s.x,l=r.x,h=a.y,d=s.y,f=r.y,p=Math.min(o,c,l),u=Math.min(h,d,f),y=Math.max(o,c,l),m=Math.max(h,d,f),x=Ih(p,u,e,t,n),b=Ih(y,m,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=x&&v&&v.z<=b;){if(_.x>=p&&_.x<=y&&_.y>=u&&_.y<=m&&_!==a&&_!==r&&dr(o,h,c,d,l,f,_.x,_.y)&&Ft(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=p&&v.x<=y&&v.y>=u&&v.y<=m&&v!==a&&v!==r&&dr(o,h,c,d,l,f,v.x,v.y)&&Ft(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=x;){if(_.x>=p&&_.x<=y&&_.y>=u&&_.y<=m&&_!==a&&_!==r&&dr(o,h,c,d,l,f,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=p&&v.x<=y&&v.y>=u&&v.y<=m&&v!==a&&v!==r&&dr(o,h,c,d,l,f,v.x,v.y)&&Ft(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Tg(i,e){let t=i;do{let n=t.prev,a=t.next.next;!Rs(n,a)&&rp(n,t,t.next,a)&&Br(n,a)&&Br(a,n)&&(e.push(n.i,t.i,a.i),zr(t),zr(t.next),t=i=a),t=t.next}while(t!==i);return Ha(t)}function wg(i,e,t,n,a,s){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Fg(r,o)){let c=op(r,o);r=Ha(r,r.next),c=Ha(c,c.next),Or(r,e,t,n,a,s,0),Or(c,e,t,n,a,s,0);return}o=o.next}r=r.next}while(r!==i)}function Rg(i,e,t,n){let a=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*n,c=s<r-1?e[s+1]*n:i.length,l=ap(i,o,c,n,!1);l===l.next&&(l.steiner=!0),a.push(Dg(l))}a.sort(Ig);for(let s=0;s<a.length;s++)t=Cg(a[s],t);return t}function Ig(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=n-a}return t}function Cg(i,e){let t=Ng(i,e);if(!t)return e;let n=op(t,i);return Ha(n,n.next),Ha(t,t.next)}function Ng(i,e){let t=e,n=i.x,a=i.y,s=-1/0,r;if(Rs(i,t))return t;do{if(Rs(i,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,r=t.x<t.next.x?t:t.next,d===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,l=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=c&&n!==t.x&&sp(a<l?n:s,a,c,l,a<l?s:n,a,t.x,t.y)){let d=Math.abs(a-t.y)/(n-t.x);Br(t,i)&&(d<h||d===h&&(t.x>r.x||t.x===r.x&&Pg(r,t)))&&(r=t,h=d)}t=t.next}while(t!==o);return r}function Pg(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function Lg(i,e,t,n){let a=i;do a.z===0&&(a.z=Ih(a.x,a.y,e,t,n)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,Ug(a)}function Ug(i){let e,t=1;do{let n=i,a;i=null;let s=null;for(e=0;n;){e++;let r=n,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let c=t;for(;o>0||c>0&&r;)o!==0&&(c===0||!r||n.z<=r.z)?(a=n,n=n.nextZ,o--):(a=r,r=r.nextZ,c--),s?s.nextZ=a:i=a,a.prevZ=s,s=a;n=r}s.nextZ=null,t*=2}while(e>1);return i}function Ih(i,e,t,n,a){return i=(i-t)*a|0,e=(e-n)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Dg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sp(i,e,t,n,a,s,r,o){return(a-r)*(e-o)>=(i-r)*(s-o)&&(i-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(a-r)*(n-o)}function dr(i,e,t,n,a,s,r,o){return!(i===r&&e===o)&&sp(i,e,t,n,a,s,r,o)}function Fg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Og(i,e)&&(Br(i,e)&&Br(e,i)&&Bg(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||Rs(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rs(i,e){return i.x===e.x&&i.y===e.y}function rp(i,e,t,n){let a=Qo(Ft(i,e,t)),s=Qo(Ft(i,e,n)),r=Qo(Ft(t,n,i)),o=Qo(Ft(t,n,e));return!!(a!==s&&r!==o||a===0&&$o(i,t,e)||s===0&&$o(i,n,e)||r===0&&$o(t,i,n)||o===0&&$o(t,e,n))}function $o(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qo(i){return i>0?1:i<0?-1:0}function Og(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Br(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function Bg(i,e){let t=i,n=!1,a=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&a<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function op(i,e){let t=Ch(i.i,i.x,i.y),n=Ch(e.i,e.x,e.y),a=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=a,a.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function sf(i,e,t,n){let a=Ch(i,e,t);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ch(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zg(i,e,t,n){let a=0;for(let s=e,r=t-n;s<t;s+=n)a+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return a}var Nh=class{static triangulate(e,t,n=2){return Sg(e,t,n)}},gi=class i{static area(e){let t=e.length,n=0;for(let a=t-1,s=0;s<t;a=s++)n+=e[a].x*e[s].y-e[s].x*e[a].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],a=[],s=[];rf(e),of(n,e);let r=e.length;t.forEach(rf);for(let c=0;c<t.length;c++)a.push(r),r+=t[c].length,of(n,t[c]);let o=Nh.triangulate(n,a);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function rf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function of(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Is=class i extends _t{constructor(e=new Dn([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,a=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];r(l)}this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(s,2)),this.computeVertexNormals();function r(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,u=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:kg,_,v=!1,S,M,g,E;if(x){_=x.getSpacedPoints(h),v=!0,f=!1;let oe=x.isCatmullRomCurve3?x.closed:!1;S=x.computeFrenetFrames(h,oe),M=new z,g=new z,E=new z}f||(m=0,p=0,u=0,y=0);let A=o.extractPoints(l),w=A.shape,R=A.holes;!gi.isClockWise(w)&&(w=w.reverse());for(let oe=0,fe=R.length;oe<fe;oe++){let he=R[oe];gi.isClockWise(he)&&(R[oe]=he.reverse())}function F(oe){let he=10000000000000001e-36,be=oe[0];for(let _e=1;_e<=oe.length;_e++){let We=_e%oe.length,we=oe[We],Ke=we.x-be.x,ee=we.y-be.y,ke=Ke*Ke+ee*ee,B=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(be.x),Math.abs(be.y)),se=he*B*B;if(ke<=se){oe.splice(We,1),_e--;continue}be=we}}F(w),R.forEach(F);let O=R.length,P=w;for(let oe=0;oe<O;oe++){let fe=R[oe];w=w.concat(fe)}function X(oe,fe,he){return fe||lt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(fe,he)}let W=w.length;function G(oe,fe,he){let be,_e,We,we=oe.x-fe.x,Ke=oe.y-fe.y,ee=he.x-oe.x,ke=he.y-oe.y,B=we*we+Ke*Ke,se=we*ke-Ke*ee;if(Math.abs(se)>Number.EPSILON){let Ae=Math.sqrt(B),Re=Math.sqrt(ee*ee+ke*ke),ce=fe.x-Ke/Ae,Qe=fe.y+we/Ae,Pe=he.x-ke/Re,De=he.y+ee/Re,L=((Pe-ce)*ke-(De-Qe)*ee)/(we*ke-Ke*ee);be=ce+we*L-oe.x,_e=Qe+Ke*L-oe.y;let I=be*be+_e*_e;if(I<=2)return new xe(be,_e);We=Math.sqrt(I/2)}else{let Ae=!1;we>Number.EPSILON?ee>Number.EPSILON&&(Ae=!0):we<-Number.EPSILON?ee<-Number.EPSILON&&(Ae=!0):Math.sign(Ke)===Math.sign(ke)&&(Ae=!0),Ae?(be=-Ke,_e=we,We=Math.sqrt(B)):(be=we,_e=Ke,We=Math.sqrt(B/2))}return new xe(be/We,_e/We)}let Q=[];for(let oe=0,fe=P.length,he=fe-1,be=oe+1;oe<fe;oe++,he++,be++)he===fe&&(he=0),be===fe&&(be=0),Q[oe]=G(P[oe],P[he],P[be]);let k=[],re,le=Q.concat();for(let oe=0,fe=O;oe<fe;oe++){let he=R[oe];re=[];for(let be=0,_e=he.length,We=_e-1,we=be+1;be<_e;be++,We++,we++)We===_e&&(We=0),we===_e&&(we=0),re[be]=G(he[be],he[We],he[we]);k.push(re),le=le.concat(re)}let ye;if(m===0)ye=gi.triangulateShape(P,R);else{let oe=[],fe=[];for(let he=0;he<m;he++){let be=he/m,_e=p*Math.cos(be*Math.PI/2),We=u*Math.sin(be*Math.PI/2)+y;for(let we=0,Ke=P.length;we<Ke;we++){let ee=X(P[we],Q[we],We);Oe(ee.x,ee.y,-_e),be===0&&oe.push(ee)}for(let we=0,Ke=O;we<Ke;we++){let ee=R[we];re=k[we];let ke=[];for(let B=0,se=ee.length;B<se;B++){let Ae=X(ee[B],re[B],We);Oe(Ae.x,Ae.y,-_e),be===0&&ke.push(Ae)}be===0&&fe.push(ke)}}ye=gi.triangulateShape(oe,fe)}let K=ye.length,ue=u+y;for(let oe=0;oe<W;oe++){let fe=f?X(w[oe],le[oe],ue):w[oe];v?(g.copy(S.normals[0]).multiplyScalar(fe.x),M.copy(S.binormals[0]).multiplyScalar(fe.y),E.copy(_[0]).add(g).add(M),Oe(E.x,E.y,E.z)):Oe(fe.x,fe.y,0)}for(let oe=1;oe<=h;oe++)for(let fe=0;fe<W;fe++){let he=f?X(w[fe],le[fe],ue):w[fe];v?(g.copy(S.normals[oe]).multiplyScalar(he.x),M.copy(S.binormals[oe]).multiplyScalar(he.y),E.copy(_[oe]).add(g).add(M),Oe(E.x,E.y,E.z)):Oe(he.x,he.y,d/h*oe)}for(let oe=m-1;oe>=0;oe--){let fe=oe/m,he=p*Math.cos(fe*Math.PI/2),be=u*Math.sin(fe*Math.PI/2)+y;for(let _e=0,We=P.length;_e<We;_e++){let we=X(P[_e],Q[_e],be);Oe(we.x,we.y,d+he)}for(let _e=0,We=R.length;_e<We;_e++){let we=R[_e];re=k[_e];for(let Ke=0,ee=we.length;Ke<ee;Ke++){let ke=X(we[Ke],re[Ke],be);v?Oe(ke.x,ke.y+_[h-1].y,_[h-1].x+he):Oe(ke.x,ke.y,d+he)}}}ve(),Ee();function ve(){let oe=a.length/3;if(f){let fe=0,he=W*fe;for(let be=0;be<K;be++){let _e=ye[be];ct(_e[2]+he,_e[1]+he,_e[0]+he)}fe=h+m*2,he=W*fe;for(let be=0;be<K;be++){let _e=ye[be];ct(_e[0]+he,_e[1]+he,_e[2]+he)}}else{for(let fe=0;fe<K;fe++){let he=ye[fe];ct(he[2],he[1],he[0])}for(let fe=0;fe<K;fe++){let he=ye[fe];ct(he[0]+W*h,he[1]+W*h,he[2]+W*h)}}n.addGroup(oe,a.length/3-oe,0)}function Ee(){let oe=a.length/3,fe=0;Te(P,fe),fe+=P.length;for(let he=0,be=R.length;he<be;he++){let _e=R[he];Te(_e,fe),fe+=_e.length}n.addGroup(oe,a.length/3-oe,1)}function Te(oe,fe){let he=oe.length;for(;--he>=0;){let be=he,_e=he-1;_e<0&&(_e=oe.length-1);for(let We=0,we=h+m*2;We<we;We++){let Ke=W*We,ee=W*(We+1),ke=fe+be+Ke,B=fe+_e+Ke,se=fe+_e+ee,Ae=fe+be+ee;ze(ke,B,se,Ae)}}}function Oe(oe,fe,he){c.push(oe),c.push(fe),c.push(he)}function ct(oe,fe,he){Ye(oe),Ye(fe),Ye(he);let be=a.length/3,_e=b.generateTopUV(n,a,be-3,be-2,be-1);Ze(_e[0]),Ze(_e[1]),Ze(_e[2])}function ze(oe,fe,he,be){Ye(oe),Ye(fe),Ye(be),Ye(fe),Ye(he),Ye(be);let _e=a.length/3,We=b.generateSideWallUV(n,a,_e-6,_e-3,_e-2,_e-1);Ze(We[0]),Ze(We[1]),Ze(We[3]),Ze(We[1]),Ze(We[2]),Ze(We[3])}function Ye(oe){a.push(c[oe*3+0]),a.push(c[oe*3+1]),a.push(c[oe*3+2])}function Ze(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Hg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Rh[a.type]().fromJSON(a)),new i(n,e.options)}},kg={generateTopUV:function(i,e,t,n,a){let s=e[t*3],r=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[a*3],h=e[a*3+1];return[new xe(s,r),new xe(o,c),new xe(l,h)]},generateSideWallUV:function(i,e,t,n,a,s){let r=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[a*3],p=e[a*3+1],u=e[a*3+2],y=e[s*3],m=e[s*3+1],x=e[s*3+2];return Math.abs(o-h)<Math.abs(r-l)?[new xe(r,1-c),new xe(l,1-d),new xe(f,1-u),new xe(y,1-x)]:[new xe(o,1-c),new xe(h,1-d),new xe(p,1-u),new xe(m,1-x)]}};function Hg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,a=i.length;n<a;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vi=class i extends xc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},kr=class i extends _t{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:a},t=Math.floor(t),a=ut(a,0,Math.PI*2);let s=[],r=[],o=[],c=[],l=[],h=1/t,d=new z,f=new xe,p=new z,u=new z,y=new z,m=0,x=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,x=e[b+1].y-e[b].y,p.x=x*1,p.y=-m,p.z=x*0,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:m=e[b+1].x-e[b].x,x=e[b+1].y-e[b].y,p.x=x*1,p.y=-m,p.z=x*0,u.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(u)}for(let b=0;b<=t;b++){let _=n+b*h*a,v=Math.sin(_),S=Math.cos(_);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*v,d.y=e[M].y,d.z=e[M].x*S,r.push(d.x,d.y,d.z),f.x=b/t,f.y=M/(e.length-1),o.push(f.x,f.y);let g=c[3*M+0]*v,E=c[3*M+1],A=c[3*M+0]*S;l.push(g,E,A)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let v=_+b*e.length,S=v,M=v+e.length,g=v+e.length+1,E=v+1;s.push(S,M,E),s.push(g,E,M)}this.setIndex(s),this.setAttribute("position",new st(r,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Gn=class i extends _t{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};let s=e/2,r=t/2,o=Math.floor(n),c=Math.floor(a),l=o+1,h=c+1,d=e/o,f=t/c,p=[],u=[],y=[],m=[];for(let x=0;x<h;x++){let b=x*f-r;for(let _=0;_<l;_++){let v=_*d-s;u.push(v,-b,0),y.push(0,0,1),m.push(_/o),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let b=0;b<o;b++){let _=b+l*x,v=b+l*(x+1),S=b+1+l*(x+1),M=b+1+l*x;p.push(_,v,M),p.push(v,S,M)}this.setIndex(p),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Cs=class i extends _t{constructor(e=.5,t=1,n=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:a,thetaStart:s,thetaLength:r},n=Math.max(3,n),a=Math.max(1,a);let o=[],c=[],l=[],h=[],d=e,f=(t-e)/a,p=new z,u=new xe;for(let y=0;y<=a;y++){for(let m=0;m<=n;m++){let x=s+m/n*r;p.x=d*Math.cos(x),p.y=d*Math.sin(x),c.push(p.x,p.y,p.z),l.push(0,0,1),u.x=(p.x/t+1)/2,u.y=(p.y/t+1)/2,h.push(u.x,u.y)}d+=f}for(let y=0;y<a;y++){let m=y*(n+1);for(let x=0;x<n;x++){let b=x+m,_=b,v=b+n+1,S=b+n+2,M=b+1;o.push(_,v,M),o.push(v,S,M)}}this.setIndex(o),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ga=class i extends _t{constructor(e=new Dn([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],a=[],s=[],r=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(s,3)),this.setAttribute("uv",new st(r,2));function l(h){let d=a.length/3,f=h.extractPoints(t),p=f.shape,u=f.holes;gi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,x=u.length;m<x;m++){let b=u[m];gi.isClockWise(b)===!0&&(u[m]=b.reverse())}let y=gi.triangulateShape(p,u);for(let m=0,x=u.length;m<x;m++){let b=u[m];p=p.concat(b)}for(let m=0,x=p.length;m<x;m++){let b=p[m];a.push(b.x,b.y,0),s.push(0,0,1),r.push(b.x,b.y)}for(let m=0,x=y.length;m<x;m++){let b=y[m],_=b[0]+d,v=b[1]+d,S=b[2]+d;n.push(_,v,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Vg(t,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let r=t[e.shapes[a]];n.push(r)}return new i(n,e.curveSegments)}};function Vg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let a=i[t];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e}var Hi=class i extends _t{constructor(e=1,t=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+o,Math.PI),l=0,h=[],d=new z,f=new z,p=[],u=[],y=[],m=[];for(let x=0;x<=n;x++){let b=[],_=x/n,v=r+_*o,S=e*Math.cos(v),M=Math.sqrt(e*e-S*S),g=0;x===0&&r===0?g=.5/t:x===n&&c===Math.PI&&(g=-.5/t);for(let E=0;E<=t;E++){let A=E/t,w=a+A*s;d.x=-M*Math.cos(w),d.y=S,d.z=M*Math.sin(w),u.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),m.push(A+g,1-_),b.push(l++)}h.push(b)}for(let x=0;x<n;x++)for(let b=0;b<t;b++){let _=h[x][b+1],v=h[x][b],S=h[x+1][b],M=h[x+1][b+1];(x!==0||r>0)&&p.push(_,v,M),(x!==n-1||c<Math.PI)&&p.push(v,S,M)}this.setIndex(p),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hr=class i extends _t{constructor(e=1,t=.4,n=12,a=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=new z,p=new z,u=new z;for(let y=0;y<=n;y++){let m=r+y/n*o;for(let x=0;x<=a;x++){let b=x/a*s;p.x=(e+t*Math.cos(m))*Math.cos(b),p.y=(e+t*Math.cos(m))*Math.sin(b),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),u.subVectors(p,f).normalize(),h.push(u.x,u.y,u.z),d.push(x/a),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=a;m++){let x=(a+1)*y+m-1,b=(a+1)*(y-1)+m-1,_=(a+1)*(y-1)+m,v=(a+1)*y+m;c.push(x,b,v),c.push(b,_,v)}this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Vr=class extends dn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ka(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let a=i[t][n];if(cf(a))a.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(cf(a[0])){let s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][n]=s}else e[t][n]=a.slice();else e[t][n]=a}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=Ka(i[t]);for(let a in n)e[a]=n[a]}return e}function cf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var cp={clone:Ka,merge:pn},Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ka(e.uniforms),this.uniformsGroups=Gg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(a.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(a.value);break;case"v3":this.uniforms[n].value=new z().fromArray(a.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(a.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(a.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ac=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Va=class extends dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ns=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function la(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ur(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Xg(i){function e(a,s){return i[a]-i[s]}let t=i.length,n=new Array(t);for(let a=0;a!==t;++a)n[a]=a;return n.sort(e),n}function lf(i,e,t){let n=i.length,a=new i.constructor(n);for(let s=0,r=0;r!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)a[r++]=i[o+c]}return a}function qg(i,e,t,n){let a=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[a++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push(...r)),s=i[a++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=i[a++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=i[a++];while(s!==void 0)}var _i=class{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,a=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<a)){for(let o=n+2;;){if(a===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=a,a=t[++n],e<a)break t}r=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(a=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(a=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,a)}return this.interpolate_(n,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wc=class extends _i{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ca,endingEnd:Ca}}intervalChanged_(e,t,n){let a=this.parameterPositions,s=e-2,r=e+1,o=a[s],c=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case Na:s=e,o=2*t-n;break;case br:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Na:r=e,c=2*n-t;break;case br:r=1,c=n+a[1]-a[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,u=(n-t)/(a-t),y=u*u,m=y*u,x=-f*m+2*f*y-f*u,b=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*u+1,_=(-1-p)*m+(1.5+p)*y+.5*u,v=p*m-p*y;for(let S=0;S!==o;++S)s[S]=x*r[h+S]+b*r[l+S]+_*r[c+S]+v*r[d+S];return s}},Gr=class extends _i{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(a-t),d=1-h;for(let f=0;f!==o;++f)s[f]=r[l+f]*d+r[c+f]*h;return s}},Rc=class extends _i{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Ic=class extends _i{interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let u=(n-t)/(a-t),y=1-u;for(let m=0;m!==o;++m)s[m]=r[l+m]*y+r[c+m]*u;return s}let f=o*2,p=e-1;for(let u=0;u!==o;++u){let y=r[l+u],m=r[c+u],x=p*f+u*2,b=d[x],_=d[x+1],v=e*f+u*2,S=h[v],M=h[v+1],g=Kg(n,t,b,S,a);s[u]=lp(g,y,_,M,m)}return s}};function lp(i,e,t,n,a){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*a}function Yg(i,e,t,n,a){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(a-n)}function Kg(i,e,t,n,a){let s=(i-e)/(a-e);for(let r=0;r<8;r++){let o=lp(s,e,t,n,a)-i;if(Math.abs(o)<1e-10)break;let c=Yg(s,e,t,n,a);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var Sn=class{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a),ur(e.settings)&&(n.settings={inTangents:la(e.settings.inTangents,Array),outTangents:la(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case La:t=this.InterpolantFactoryMethodLinear;break;case ic:t=this.InterpolantFactoryMethodSmooth;break;case Th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return ic;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e;ur(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e;ur(this.settings)&&(df(this.settings.inTangents,e),df(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,a=n.length,s=0,r=a-1;for(;s!==a&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,a=this.values,s=n.length;s===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){lt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){lt("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(a!==void 0&&Lm(a))for(let o=0,c=a.length;o!==c;++o){let l=a[o];if(isNaN(l)){lt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===ic,s=e.length-1,r=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(a)c=!0;else{let d=o*n,f=d-n,p=d+n;for(let u=0;u!==n;++u){let y=t[d+u];if(y!==t[f+u]||y!==t[p+u]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let d=o*n,f=r*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,ur(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function hf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function df(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=La;var Vi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Pa;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends Sn{constructor(e,t,n,a){super(e,t,n,a)}};Wr.prototype.ValueTypeName="color";var Gi=class extends Sn{constructor(e,t,n,a){super(e,t,n,a)}};Gi.prototype.ValueTypeName="number";var Cc=class extends _i{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(a-t),l=e*o;for(let h=l+o;l!==h;l+=4)yt.slerpFlat(s,0,r,l-o,r,l,c);return s}},Wi=class extends Sn{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion";Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Sn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Pa;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends Sn{constructor(e,t,n,a){super(e,t,n,a)}};ba.prototype.ValueTypeName="vector";var ii=class{constructor(e="",t=-1,n=[],a=vl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=a,this.uuid=si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,a=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(Zg(n[r]).scale(a));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(Sn.toJSON(n[s]));return a}static CreateFromMorphTargetSequence(e,t,n,a){let s=t.length,r=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=Xg(c);c=lf(c,1,h),l=lf(l,1,h),!a&&c[0]===0&&(c.push(s),l.push(l[0])),r.push(new Gi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let a=e;n=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<n.length;a++)if(n[a].name===t)return n[a];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let a={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let d=h[1],f=a[d];f||(a[d]=f=[]),f.push(l)}}let r=[];for(let o in a)r.push(this.CreateFromMorphTargetSequence(o,a[o],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,a=e.length;n!==a;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Jg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return ba;case"color":return Wr;case"quaternion":return Wi;case"bool":case"boolean":return Vi;case"string":return ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Zg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Jg(i.type);if(i.times===void 0){let n=[],a=[];qg(i.keys,n,a,"value"),i.times=n,i.values=a}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ur(i.settings)&&(t.settings={inTangents:la(i.settings.inTangents,Float32Array),outTangents:la(i.settings.outTangents,Float32Array)}),t}var bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(uf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!uf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function uf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Nc=class{constructor(e,t,n){let a=this,s=!1,r=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&a.onStart!==void 0&&a.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,a.onProgress!==void 0&&a.onProgress(h,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],u=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hp=new Nc,Mi=class{constructor(e){this.manager=e!==void 0?e:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(a,s){n.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi={},Ph=class extends Error{constructor(e,t){super(e),this.response=t}},Ps=class extends Mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=bi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:n,onError:a});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:n,onError:a});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&et("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Fi[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,u=p!==0,y=0,m=new ReadableStream({start(x){b();function b(){d.read().then(({done:_,value:v})=>{if(_)x.close();else{y+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:u,loaded:y,total:p});for(let M=0,g=h.length;M<g;M++){let E=h[M];E.onProgress&&E.onProgress(S)}x.enqueue(v),b()}},_=>{x.error(_)})}}});return new Response(m)}else throw new Ph(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(u=>p.decode(u))}}}).then(l=>{bi.add(`file:${e}`,l);let h=Fi[e];delete Fi[e];for(let d=0,f=h.length;d<f;d++){let p=h[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Fi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Fi[e];for(let d=0,f=h.length;d<f;d++){let p=h[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var us=new WeakMap,Pc=class extends Mi{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=bi.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let d=us.get(r);d===void 0&&(d=[],us.set(r,d)),d.push({onLoad:t,onError:a})}return r}let o=ys("img");function c(){h(),t&&t(this);let d=us.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onLoad&&p.onLoad(this)}us.delete(this),s.manager.itemEnd(e)}function l(d){h(),a&&a(d),bi.remove(`image:${e}`);let f=us.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onError&&u.onError(d)}us.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bi.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var jr=class extends Mi{constructor(e){super(e)}load(e,t,n,a){let s=new Zt,r=new Pc(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,a),s}},Ls=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Sh=new tt,ff=new z,pf=new z,Us=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,c=a?a.x/s.x:0,l=a?a.y/s.y:0;e.coordinateSystem===xs||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ec=new z,tc=new yt,mi=new z,Xr=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ec,tc,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let a=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ec,tc,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,mi.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},ca=new z,mf=new xe,gf=new xe,Wt=class extends Xr{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ca.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ca.x,ca.y).multiplyScalar(-e/ca.z),ca.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ca.x,ca.y).multiplyScalar(-e/ca.z)}getViewSize(e,t){return this.getViewBounds(e,mf,gf),t.subVectors(gf,mf)}setViewOffset(e,t,n,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fr*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,s=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*a/c,t-=r.offsetY*n/l,a*=r.width/c,n*=r.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lh=class extends Us{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ua*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||a!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=a,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},qr=class extends Ls{constructor(e,t,n=0,a=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=a,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Uh=class extends Us{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},Ga=class extends Ls{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Wa=class extends Xr{constructor(e=-1,t=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=n-e,r=n+e,o=a+t,c=a-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dh=class extends Us{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xa=class extends Ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Eh=new WeakMap,Yr=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&et("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&et("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=bi.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(l=>{Eh.has(r)===!0?(a&&a(Eh.get(r)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return bi.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){a&&a(l),Eh.set(c,l),bi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});bi.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fs=-90,ps=1,Ds=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Wt(fs,ps,e,t);a.layers=this.layers,this.add(a);let s=new Wt(fs,ps,e,t);s.layers=this.layers,this.add(s);let r=new Wt(fs,ps,e,t);r.layers=this.layers,this.add(r);let o=new Wt(fs,ps,e,t);o.layers=this.layers,this.add(o);let c=new Wt(fs,ps,e,t);c.layers=this.layers,this.add(c);let l=new Wt(fs,ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,a,s,r,o,c]=t;for(let l of t)this.remove(l);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Lc=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Kr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=$g.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function $g(){this._document.hidden===!1&&this.reset()}var Uc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let a,s,r;switch(t){case"quaternion":a=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":a=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:a=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=a,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,a=this.valueSize,s=e*a+a,r=this.cumulativeWeight;if(r===0){for(let o=0;o!==a;++o)n[s+o]=n[o];r=t}else{r+=t;let o=t/r;this._mixBufferRegion(n,s,0,o,a)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,a=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,a,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,a=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,a,c,1-s,t)}r>0&&this._mixBufferRegionAdditive(n,a,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,a);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,a=n*this._origIndex;e.getValue(t,a);for(let s=n,r=a;s!==r;++s)t[s]=t[a+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,a,s){if(a>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,a){yt.slerpFlat(e,t,e,t,e,n,a)}_slerpAdditive(e,t,n,a,s){let r=this._workIndex*s;yt.multiplyQuaternionsFlat(e,r,e,t,e,n),yt.slerpFlat(e,t,e,t,e,r,a)}_lerp(e,t,n,a,s){let r=1-a;for(let o=0;o!==s;++o){let c=t+o;e[c]=e[c]*r+e[n+o]*a}}_lerpAdditive(e,t,n,a,s){for(let r=0;r!==s;++r){let o=t+r;e[o]=e[o]+e[n+r]*a}}},pd="\\[\\]\\.:\\/",Qg=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",e0="[^"+pd.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",md),n0=/(WCOD+)?/.source.replace("WCOD",e0),i0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),a0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),s0=new RegExp("^"+t0+n0+i0+a0+"$"),r0=["material","materials","bones","map"],nc=["__proto__","constructor","prototype"],Fh=class{constructor(e,t,n){let a=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=n.length;a!==s;++a)n[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(e){let t=s0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=n.nodeName.substring(a+1);r0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,a=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(nc.includes(n)||nc.includes(t.objectIndex)||nc.includes(a)||nc.includes(s)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[a];if(r===void 0){let l=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+l+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Fh;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dc=class{constructor(e,t,n=null,a=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=a;let s=t.tracks,r=s.length,o=new Array(r),c={endingStart:Ca,endingEnd:Ca};for(let l=0;l!==r;++l){let h=s[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Vf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let a=this._clip.duration,s=e._clip.duration,r=s/a,o=a/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let a=this._mixer,s=a.time,r=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=a._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/r,l[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,a){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let r=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Wf:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(r),l[h].accumulateAdditive(o);break;case vl:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(r),l[h].accumulate(a,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let a=n.evaluate(e)[0];t*=a,e>n.parameterPositions[1]&&(this.stopFading(),a===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let a=n.evaluate(e)[0];t*=a,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,a=this.time+e,s=this._loopCount,r=n===Gf;if(e===0)return s===-1?a:r&&(s&1)===1?t-a:a;if(n===Hf){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(a>=t)a=t;else if(a<0)a=0;else{this.time=a;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),a>=t||a<0){let o=Math.floor(a/t);a-=t*o,s+=Math.abs(o);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,a=e>0?t:0,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=a,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=a;if(r&&(s&1)===1)return t-a}return a}_setEndings(e,t,n){let a=this._interpolantSettings,s=a.endingStart,r=a.endingEnd;if(n?(a.endingStart=Na,a.endingEnd=Na):(e?a.endingStart=this.zeroSlopeAtStart?Na:Ca:a.endingStart=br,t?a.endingEnd=this.zeroSlopeAtEnd?Na:Ca:a.endingEnd=br),a.endingStart!==s||a.endingEnd!==r){let o=this._interpolants;for(let c=0,l=o.length;c!==l;++c)o[c]._cachedIndex=0}}_scheduleFading(e,t,n){let a=this._mixer,s=a.time,r=this._weightInterpolant;r===null&&(r=a._lendControlInterpolant(),this._weightInterpolant=r);let o=r.parameterPositions,c=r.sampleValues;return o[0]=s,c[0]=t,o[1]=s+e,c[1]=n,this}},o0=new Float32Array(1),ja=class extends ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,a=e._clip.tracks,s=a.length,r=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l.get(c);h===void 0&&(h=new Map,l.set(c,h));for(let d=0;d!==s;++d){let f=a[d],p=f.name,u=h.get(p);if(u!==void 0)++u.referenceCount,r[d]=u;else{if(u=r[d],u!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,c,p));continue}let y=t&&t._propertyBindings[d].binding.parsedPath;u=new Uc(Pt.create(n,p,y),f.ValueTypeName,f.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,c,p),r[d]=u}o[d].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,a=e._clip.uuid,s=this._actionsByClip.get(a);this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,a,n)}let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let a=this._actions,s=this._actionsByClip,r=s.get(t);if(r===void 0)r={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,s.set(t,r);else{let o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=a.length,a.push(e),r.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],a=e._cacheIndex;n._cacheIndex=a,t[a]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,r=this._actionsByClip,o=r.get(s),c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,f=(e._localRoot||this._root).uuid;d.delete(f),c.length===0&&r.delete(s),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,a=this._nActiveActions++,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,a=--this._nActiveActions,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let a=this._bindingsByRootAndName,s=this._bindings,r=a.get(t);r===void 0&&(r=new Map,a.set(t,r)),r.set(n,e),e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,a=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,o=r.get(a),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),o.delete(s),o.size===0&&r.delete(a)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,a=this._nActiveBindings++,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,a=--this._nActiveBindings,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Gr(new Float32Array(2),new Float32Array(2),1,o0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,a=--this._nActiveControlInterpolants,s=t[a];e.__cacheIndex=a,t[a]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let a=t||this._root,s=a.uuid,r=typeof e=="string"?ii.findByName(a,e):e,o=r!==null?r.uuid:e,c=this._actionsByClip.get(o),l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=vl),c!==void 0){let d=c.actionByRoot.get(s);if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;let h=new Dc(this,r,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,a=n.uuid,s=typeof e=="string"?ii.findByName(n,e):e,r=s?s.uuid:e,o=this._actionsByClip.get(r);return o!==void 0&&o.actionByRoot.get(a)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,a=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(a,e,s,r);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,a=this._actionsByClip,s=a.get(n);if(s!==void 0){let r=s.knownActions;for(let o=0,c=r.length;o!==c;++o){let l=r[o];this._deactivateAction(l);let h=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(l)}a.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let r of n.values()){let o=r.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let a=this._bindingsByRootAndName,s=a.get(t);if(s!==void 0)for(let r of s.values())r.restoreOriginalState(),this._removeInactiveBinding(r)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Oh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,a){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=a,this}};var Oi=c0();function c0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),a=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,a[c]=24,a[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,a[c]=-l-1,a[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,a[c]=13,a[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,a[c]=24,a[c|256]=24):(n[c]=31744,n[c|256]=64512,a[c]=13,a[c|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:a,mantissaTable:s,exponentTable:r,offsetTable:o}}function l0(i){Math.abs(i)>65504&&et("DataUtils.toHalfFloat(): Value out of range."),i=ut(i,-65504,65504),Oi.floatView[0]=i;let e=Oi.uint32View[0],t=e>>23&511;return Oi.baseTable[t]+((e&8388607)>>Oi.shiftTable[t])}function h0(i){let e=i>>10;return Oi.uint32View[0]=Oi.mantissaTable[Oi.offsetTable[e]+(i&1023)]+Oi.exponentTable[e],Oi.floatView[0]}var Jr=class{static toHalfFloat(e){return l0(e)}static fromHalfFloat(e){return h0(e)}};function gd(i,e,t,n){let a=d0(n);switch(t){case ed:return i*e;case ks:return i*e/a.components*a.byteLength;case Hc:return i*e/a.components*a.byteLength;case va:return i*e*2/a.components*a.byteLength;case Vc:return i*e*2/a.components*a.byteLength;case td:return i*e*3/a.components*a.byteLength;case Wn:return i*e*4/a.components*a.byteLength;case Gc:return i*e*4/a.components*a.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ao:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jc:case qc:return Math.max(i,16)*Math.max(e,8)/4;case Wc:case Xc:return Math.max(i,8)*Math.max(e,8)/2;case Yc:case Kc:case Zc:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jc:case ro:case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oo:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d0(i){switch(i){case En:case Jh:return{byteLength:1,components:1};case zs:case Zh:case An:return{byteLength:2,components:1};case zc:case kc:return{byteLength:2,components:4};case ai:case Bc:case fn:return{byteLength:4,components:1};case $h:case Qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pp(){let i=null,e=!1,t=null,n=null;function a(s,r){n=i.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function f0(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,d),c.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=i.HALF_FLOAT;else if(h instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let d=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,d);else{f.sort(a);let p=0;for(let u=1;u<f.length;u++){let y=f[p],m=f[u];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,f[p]=m)}f.length=p+1;for(let u=0,y=f.length;u<y;u++){let m=f[u];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:s,remove:r,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eb=`#ifdef USE_GRADIENTMAP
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
}`,tb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ab=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sb=`#ifdef USE_ANISOTROPY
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
#endif`,rb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hb=`PhysicalMaterial material;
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
#endif`,db=`uniform sampler2D dfgLUT;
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
}`,ub=`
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
#endif`,fb=`#if defined( RE_IndirectDiffuse )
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
#endif`,pb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_b=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sb=`#if defined( USE_POINTS_UV )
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
#endif`,Eb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ab=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ib=`#ifdef USE_MORPHTARGETS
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
#endif`,Cb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Db=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fb=`#ifdef USE_NORMALMAP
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
#endif`,Ob=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$b=`float getShadowMask() {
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
}`,Qb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform float backgroundBlurriness;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,_x=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Nx=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Lx=`#define NORMAL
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
}`,Ux=`#define NORMAL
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
}`,Dx=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,kx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:b0,alphatest_fragment:x0,alphatest_pars_fragment:y0,aomap_fragment:v0,aomap_pars_fragment:_0,batching_pars_vertex:M0,batching_vertex:S0,begin_vertex:E0,beginnormal_vertex:A0,bsdfs:T0,iridescence_fragment:w0,bumpmap_pars_fragment:R0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:P0,color_fragment:L0,color_pars_fragment:U0,color_pars_vertex:D0,color_vertex:F0,common:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:H0,emissivemap_pars_fragment:V0,colorspace_fragment:G0,colorspace_pars_fragment:W0,envmap_fragment:j0,envmap_common_pars_fragment:X0,envmap_pars_fragment:q0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:sb,envmap_vertex:K0,fog_vertex:J0,fog_pars_vertex:Z0,fog_fragment:$0,fog_pars_fragment:Q0,gradientmap_pars_fragment:eb,lightmap_pars_fragment:tb,lights_lambert_fragment:nb,lights_lambert_pars_fragment:ib,lights_pars_begin:ab,lights_toon_fragment:rb,lights_toon_pars_fragment:ob,lights_phong_fragment:cb,lights_phong_pars_fragment:lb,lights_physical_fragment:hb,lights_physical_pars_fragment:db,lights_fragment_begin:ub,lights_fragment_maps:fb,lights_fragment_end:pb,lightprobes_pars_fragment:mb,logdepthbuf_fragment:gb,logdepthbuf_pars_fragment:bb,logdepthbuf_pars_vertex:xb,logdepthbuf_vertex:yb,map_fragment:vb,map_pars_fragment:_b,map_particle_fragment:Mb,map_particle_pars_fragment:Sb,metalnessmap_fragment:Eb,metalnessmap_pars_fragment:Ab,morphinstance_vertex:Tb,morphcolor_vertex:wb,morphnormal_vertex:Rb,morphtarget_pars_vertex:Ib,morphtarget_vertex:Cb,normal_fragment_begin:Nb,normal_fragment_maps:Pb,normal_pars_fragment:Lb,normal_pars_vertex:Ub,normal_vertex:Db,normalmap_pars_fragment:Fb,clearcoat_normal_fragment_begin:Ob,clearcoat_normal_fragment_maps:Bb,clearcoat_pars_fragment:zb,iridescence_pars_fragment:kb,opaque_fragment:Hb,packing:Vb,premultiplied_alpha_fragment:Gb,project_vertex:Wb,dithering_fragment:jb,dithering_pars_fragment:Xb,roughnessmap_fragment:qb,roughnessmap_pars_fragment:Yb,shadowmap_pars_fragment:Kb,shadowmap_pars_vertex:Jb,shadowmap_vertex:Zb,shadowmask_pars_fragment:$b,skinbase_vertex:Qb,skinning_pars_vertex:ex,skinning_vertex:tx,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:ax,tonemapping_fragment:sx,tonemapping_pars_fragment:rx,transmission_fragment:ox,transmission_pars_fragment:cx,uv_pars_fragment:lx,uv_pars_vertex:hx,uv_vertex:dx,worldpos_vertex:ux,background_vert:fx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:bx,cube_frag:xx,depth_vert:yx,depth_frag:vx,distance_vert:_x,distance_frag:Mx,equirect_vert:Sx,equirect_frag:Ex,linedashed_vert:Ax,linedashed_frag:Tx,meshbasic_vert:wx,meshbasic_frag:Rx,meshlambert_vert:Ix,meshlambert_frag:Cx,meshmatcap_vert:Nx,meshmatcap_frag:Px,meshnormal_vert:Lx,meshnormal_frag:Ux,meshphong_vert:Dx,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:zx,meshtoon_frag:kx,points_vert:Hx,points_frag:Vx,shadow_vert:Gx,shadow_frag:Wx,sprite_vert:jx,sprite_frag:Xx},po=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new Ir(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new xn(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:Ka(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:qi});s.uniforms.tEquirect.value=t;let r=new Mt(a,s),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Ht),new Ds(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,a);e.setRenderTarget(s)}},El=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new Mt(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Yi||e.mapping===ya?(this._cubemapMaterial===null&&(this._cubemapMaterial=up(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let a=this._boxMesh,s=this._cubeCamera;a.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Al(i,e,t){return new po(i,{minFilter:Ai,generateMipmaps:e,type:An,colorSpace:gn,depthBuffer:t})}function Ws(i,e,t){return new sn({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:rn,blending:qi,depthTest:!1,depthWrite:!1})}function dp(i){return Ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function up(i){return Ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qx=256,fp=256,Yx=512,yd=class{constructor(e){this._cubeMapGenerator=new El(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let a=t*9-1,s=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,r=Math.min(Math.max(ho(6/s),16),qx),o=Math.min(2*r,fp),c=2/o,l=2/r,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Al(r,!1,!1),n.texture.minFilter=Ht);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Kx());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=r>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,a=e.mapping===Yi||e.mapping===ya?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(ho(a),fp),Yx);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Al(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Kx(){return Ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ri={basic:{uniforms:pn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:pn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:pn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:pn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:pn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ge(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:pn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:pn([He.points,He.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:pn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:pn([He.common,He.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:pn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:pn([He.sprite,He.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:pn([He.common,He.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:pn([He.lights,He.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ri.physical={uniforms:pn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Ml={r:0,b:0,g:0},Jx=new tt,Lp=new ht;Lp.set(-1,0,0,0,1,0,0,0,1);function Zx(i,e,t,n,a,s){let r=new Ge(0),o=a===!0?0:1,c,l,h=null,d=0,f=null,p=new WeakMap,u=null;function y(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let g=M.mapping;(g===Yi||g===ya||g===Qr||g===eo)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(S):M=e.get(M)}return M}function m(S){let M=S.background,g=p.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(S,g));let E=S.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==E){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;u===null&&(u=new yd(i)),g.renderTarget=u.fromTexture(M,E,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function x(S){let M=!1,g=y(S);g===null?_(r,o):g&&g.isColor&&(_(g,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(S,M){let g=y(M);g&&g.isCubeTexture?(l===void 0&&(l=new Mt(new xn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ka(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lp),l.material.toneMapped=bt.getTransfer(g.colorSpace)!==wt,(h!==g||d!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Mt(new Gn(2,2),new sn({name:"BackgroundMaterial",uniforms:Ka(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=bt.getTransfer(g.colorSpace)!==wt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function _(S,M){S.getRGB(Ml,fd(i)),t.buffers.color.setClear(Ml.r,Ml.g,Ml.b,M,s)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return r},setClearColor:function(S,M=1){r.set(S),o=M,_(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(r,o)},render:x,addToRenderList:b,dispose:v}}function $x(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=f(null),s=a,r=!1;function o(R,D,F,O,P){let X=!1,W=d(R,O,F,D);s!==W&&(s=W,l(s.object)),X=p(R,O,F,P),X&&u(R,O,F,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,v(R,D,F,O),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function d(R,D,F,O){let P=O.wireframe===!0,X=n[D.id];X===void 0&&(X={},n[D.id]=X);let W=R.isInstancedMesh===!0?R.id:0,G=X[W];G===void 0&&(G={},X[W]=G);let Q=G[F.id];Q===void 0&&(Q={},G[F.id]=Q);let k=Q[P];return k===void 0&&(k=f(c()),Q[P]=k),k}function f(R){let D=[],F=[],O=[];for(let P=0;P<t;P++)D[P]=0,F[P]=0,O[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:O,object:R,attributes:{},index:null}}function p(R,D,F,O){let P=s.attributes,X=D.attributes,W=0,G=F.getAttributes();for(let Q in G)if(G[Q].location>=0){let re=P[Q],le=X[Q];if(le===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(le=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(le=R.instanceColor)),re===void 0||re.attribute!==le||le&&re.data!==le.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function u(R,D,F,O){let P={},X=D.attributes,W=0,G=F.getAttributes();for(let Q in G)if(G[Q].location>=0){let re=X[Q];re===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(re=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(re=R.instanceColor));let le={};le.attribute=re,re&&re.data&&(le.data=re.data),P[Q]=le,W++}s.attributes=P,s.attributesNum=W,s.index=O}function y(){let R=s.newAttributes;for(let D=0,F=R.length;D<F;D++)R[D]=0}function m(R){x(R,0)}function x(R,D){let F=s.newAttributes,O=s.enabledAttributes,P=s.attributeDivisors;F[R]=1,O[R]===0&&(i.enableVertexAttribArray(R),O[R]=1),P[R]!==D&&(i.vertexAttribDivisor(R,D),P[R]=D)}function b(){let R=s.newAttributes,D=s.enabledAttributes;for(let F=0,O=D.length;F<O;F++)D[F]!==R[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function _(R,D,F,O,P,X,W){W===!0?i.vertexAttribIPointer(R,D,F,P,X):i.vertexAttribPointer(R,D,F,O,P,X)}function v(R,D,F,O){y();let P=O.attributes,X=F.getAttributes(),W=D.defaultAttributeValues;for(let G in X){let Q=X[G];if(Q.location>=0){let k=P[G];if(k===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(k=R.instanceColor)),k!==void 0){let re=k.normalized,le=k.itemSize,ye=e.get(k);if(ye===void 0)continue;let K=ye.buffer,ue=ye.type,ve=ye.bytesPerElement,Ee=ue===i.INT||ue===i.UNSIGNED_INT||k.gpuType===Bc;if(k.isInterleavedBufferAttribute){let Te=k.data,Oe=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,ct=k.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let ze=0;ze<Q.locationSize;ze++)x(Q.location+ze,Te.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let ze=0;ze<Q.locationSize;ze++)m(Q.location+ze);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ze=0;ze<Q.locationSize;ze++)_(Q.location+ze,le/Q.locationSize,ue,re,Oe*ve,(ct+le/Q.locationSize*ze)*ve,Ee)}else{if(k.isInstancedBufferAttribute){for(let Te=0;Te<Q.locationSize;Te++)x(Q.location+Te,k.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Te=0;Te<Q.locationSize;Te++)m(Q.location+Te);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Te=0;Te<Q.locationSize;Te++)_(Q.location+Te,le/Q.locationSize,ue,re,le*ve,le/Q.locationSize*Te*ve,Ee)}}else if(W!==void 0){let re=W[G];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(Q.location,re);break;case 3:i.vertexAttrib3fv(Q.location,re);break;case 4:i.vertexAttrib4fv(Q.location,re);break;default:i.vertexAttrib1fv(Q.location,re)}}}}b()}function S(){A();for(let R in n){let D=n[R];for(let F in D){let O=D[F];for(let P in O){let X=O[P];for(let W in X)h(X[W].object),delete X[W];delete O[P]}}delete n[R]}}function M(R){if(n[R.id]===void 0)return;let D=n[R.id];for(let F in D){let O=D[F];for(let P in O){let X=O[P];for(let W in X)h(X[W].object),delete X[W];delete O[P]}}delete n[R.id]}function g(R){for(let D in n){let F=n[D];for(let O in F){let P=F[O];if(P[R.id]===void 0)continue;let X=P[R.id];for(let W in X)h(X[W].object),delete X[W];delete P[R.id]}}}function E(R){for(let D in n){let F=n[D],O=R.isInstancedMesh===!0?R.id:0,P=F[O];if(P!==void 0){for(let X in P){let W=P[X];for(let G in W)h(W[G].object),delete W[G];delete P[X]}delete F[O],Object.keys(F).length===0&&delete n[D]}}}function A(){w(),r=!0,s!==a&&(s=a,l(s.object))}function w(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Qx(i,e,t){let n;function a(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function r(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];t.update(f,n,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function ey(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(g){return!(g!==Wn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let E=g===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==En&&g!==fn&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(et("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:u,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,maxSamples:S,samples:M}}function ty(i){let e=this,t=null,n=0,a=!1,s=!1,r=new Nn,o=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||a;return a=f,n=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let u=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!a||u===null||u.length===0||s&&!m)s?h(null):l();else{let b=s?0:n,_=b*4,v=x.clippingState||null;c.value=v,v=h(u,f,_,p);for(let S=0;S!==_;++S)v[S]=t[S];x.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,u){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,u!==!0||m===null){let x=p+y*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<x)&&(m=new Float32Array(x));for(let _=0,v=p;_!==y;++_,v+=4)r.copy(d[_]).applyMatrix4(b,o),r.normal.toArray(m,v),m[v+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var pp=256,ny=3,iy=20,Up=256,Dp=16,ay=3,sy=new z,ry=new Ge,Gs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new El(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,a=100,s={}){let{size:r=256,position:o=sy}=s,c=this._renderer;this._setSize(r);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,u=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(ry));let m=new Ds(n,a,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=u,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pp,ho(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===ya?this._setSize(e.image.length===0?pp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Al(e,!1,!1),n=Math.log2(e)-ny;for(let a=0;a<=n;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Al(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oy(),this._integrationMaterial=cy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Dp);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-ay)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Up*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=c,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ly());let n=this._blurMaterial,a=n.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),a.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function oy(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Up}u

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
	`)}function cy(){return Ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dp}},`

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
	`)}function ly(){return Ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iy}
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
	`)}function hy(i){let e=new WeakMap,t=new WeakMap,n=null;function a(f,p=!1){return f==null?null:p?r(f):s(f)}function s(f){if(f&&f.isTexture){let p=f.mapping;if(p===Qr||p===eo)if(e.has(f)){let u=e.get(f).texture;return o(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let y=new po(u.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,u=p===Qr||p===eo,y=p===Yi||p===ya;if(u||y){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Gs(i)),m=u?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return u&&b&&b.height>0||y&&b&&c(b)?(n===null&&(n=new Gs(i)),m=u?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===Qr?f.mapping=Yi:p===eo&&(f.mapping=ya),f}function c(f){let p=0,u=6;for(let y=0;y<u;y++)f[y]!==void 0&&p++;return p===u}function l(f){let p=f.target;p.removeEventListener("dispose",l);let u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:d}}function dy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let a=t(n);return a===null&&Vn("WebGLRenderer: "+n+" extension not supported."),a}}}function uy(i,e,t,n){let a={},s=new WeakMap,r=new FinalizationRegistry(u=>delete a[u]);function o(u){c(u.target)}function c(u){u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete a[u.id],r.unregister(u);let y=s.get(u);y&&(e.remove(y),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function l(u,y){return a[y.id]!==void 0||(y.addEventListener("dispose",o),a[y.id]=new WeakRef(y),r.register(y,y.id,y),t.memory.geometries++),y}function h(u){let y=u.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(u){let y=u.index,m=u.attributes.position,x=0;if(m===void 0)return;let b=y!==null?y.count:m.count-1,_=m.count>=65535?da:Ms,v=new _(Math.ceil(b/3)*6,1),S=v.array;if(y!==null){let g=y.array;x=y.version;for(let E=0,A=0;E<b;E+=3){let w=g[E+0],R=g[E+1],D=g[E+2];S[A++]=w,S[A++]=R,S[A++]=R,S[A++]=D,S[A++]=D,S[A++]=w}}else{x=m.version;for(let g=0,E=0;g<b;g+=3){let A=g+0,w=g+1,R=g+2;S[E++]=A,S[E++]=w,S[E++]=w,S[E++]=R,S[E++]=R,S[E++]=A}}v.version=x;let M=s.get(u);M&&e.remove(M),s.set(u,v)}function f(u){let y=s.get(u);if(y){let m=u.index;m!==null&&y.version<m.version&&d(u)}else d(u);return s.get(u)}function p(){for(let u in a){let y=a[u].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:p}}function fy(i,e,t){let n;function a(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*r),t.update(f,n,1)}function l(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,s,d*r,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let y=0;for(let m=0;m<p;m++)y+=f[m];t.update(y,n,1)}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function py(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:lt("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function my(i,e,t){let n=new WeakMap,a=new pt;function s(r,o,c){let l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let A=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;p===!0&&(_=1),u===!0&&(_=2),y===!0&&(_=3);let v=o.attributes.position.count*_,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*S*4*d),g=new vr(M,v,S,d);g.type=fn,g.needsUpdate=!0;let E=_*4;for(let w=0;w<d;w++){let R=m[w],D=x[w],F=b[w],O=v*S*4*w;for(let P=0;P<R.count;P++){let X=P*E;p===!0&&(a.fromBufferAttribute(R,P),M[O+X+0]=a.x,M[O+X+1]=a.y,M[O+X+2]=a.z,M[O+X+3]=0),u===!0&&(a.fromBufferAttribute(D,P),M[O+X+4]=a.x,M[O+X+5]=a.y,M[O+X+6]=a.z,M[O+X+7]=0),y===!0&&(a.fromBufferAttribute(F,P),M[O+X+8]=a.x,M[O+X+9]=a.y,M[O+X+10]=a.z,M[O+X+11]=F.itemSize===4?a.w:1)}}f={count:d,texture:g,size:new xe(v,S)},n.set(o,f),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let u=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",u),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function gy(i,e,t,n,a){let s=new WeakMap;function r(l){let h=a.render.frame,d=l.geometry,f=e.get(l,d);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return f}function o(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var by={[Gh]:"LINEAR_TONE_MAPPING",[Wh]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[Xh]:"ACES_FILMIC_TONE_MAPPING",[Yh]:"AGX_TONE_MAPPING",[$r]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};function xy(i,e,t,n,a,s){let r=new bn(e,t,{type:i,depthBuffer:a,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new _t;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let d=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Mt(h,d),p=new Wa(-1,1,1,-1,0,1),u=null,y=null,m=!1,x,b=null,_=[],v=!1,S=performance.now();this.setSize=function(M,g){r.setSize(M,g),o!==null&&o.setSize(M,g),c!==null&&c.setSize(M,g);for(let E=0;E<_.length;E++){let A=_[E];A.setSize&&A.setSize(M,g)}},this.setEffects=function(M){_=M,v=_.length>0&&_[0].isRenderPass===!0;let g=r.width,E=r.height;_.length>0&&o===null&&(o=new bn(g,E,{type:An,depthBuffer:!1,stencilBuffer:!1}),c=new bn(g,E,{type:An,depthBuffer:!1,stencilBuffer:!1}));let A=a===!0&&_.some(w=>w.needsDepthTexture===!0);A!==(r.depthTexture!==null)&&(A===!0&&l===null&&(l=new ki(g,E),s===!0&&(l.format=Ti,l.type=Ya)),r.dispose(),r.depthTexture=A?l:null,r.resolveDepthBuffer=A,r.storeMultisampledDepthBuffer=A);for(let w=0;w<_.length;w++){let R=_[w];R.setSize&&R.setSize(g,E),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(M,g){if(m||M.toneMapping===Ei&&_.length===0)return!1;if(b=g,g!==null){let E=g.width,A=g.height;(r.width!==E||r.height!==A)&&this.setSize(E,A)}return v===!1&&M.setRenderTarget(r),x=M.toneMapping,M.toneMapping=Ei,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,m=!0;let g=performance.now(),E=(g-S)/1e3;S=g;let A=r,w=o;for(let R=0;R<_.length;R++){let D=_[R];D.enabled!==!1&&(D.render(M,w,A,E),D.needsSwap!==!1&&(A=w,w=w===o?c:o))}if(u!==M.outputColorSpace||y!==M.toneMapping){u=M.outputColorSpace,y=M.toneMapping,d.defines={},bt.getTransfer(u)===wt&&(d.defines.SRGB_TRANSFER="");let R=by[y];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(b),M.render(f,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Fp=new Zt,Op=new ki(1,1),Bp=new Cr(1),zp=new vr,kp=new pc,Hp=new Ir,mp=[],gp=[],bp=new Float32Array(16),xp=new Float32Array(9),yp=new Float32Array(4);function js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let a=e*t,s=mp[a];if(s===void 0&&(s=new Float32Array(a),mp[a]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(s,o)}return s}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wl(i,e){let t=gp[e];t===void 0&&(t=new Int32Array(e),gp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;yp.set(n),i.uniformMatrix2fv(this.addr,!1,yp),tn(t,n)}}function Ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;xp.set(n),i.uniformMatrix3fv(this.addr,!1,xp),tn(t,n)}}function Ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;bp.set(n),i.uniformMatrix4fv(this.addr,!1,bp),tn(t,n)}}function Ty(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function Cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function Rl(i){return i.version===0&&(i.compareFunction=sd,i.needsUpdate=!0),i}function Uy(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?s=Rl(Op):s=Fp,t.setTexture2D(e||s,a)}function Dy(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||kp,a)}function Fy(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Rl(Bp):s=Hp,t.setTextureCube(e||s,a)}function Oy(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||zp,a)}function By(i){switch(i){case 5126:return yy;case 35664:return vy;case 35665:return _y;case 35666:return My;case 35674:return Sy;case 35675:return Ey;case 35676:return Ay;case 5124:case 35670:return Ty;case 35667:case 35671:return wy;case 35668:case 35672:return Ry;case 35669:case 35673:return Iy;case 5125:return Cy;case 36294:return Ny;case 36295:return Py;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Oy}}function zy(i,e){i.uniform1fv(this.addr,e)}function ky(i,e){let t=js(e,this.size,2);i.uniform2fv(this.addr,t)}function Hy(i,e){let t=js(e,this.size,3);i.uniform3fv(this.addr,t)}function Vy(i,e){let t=js(e,this.size,4);i.uniform4fv(this.addr,t)}function Gy(i,e){let t=js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wy(i,e){let t=js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jy(i,e){let t=js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xy(i,e){i.uniform1iv(this.addr,e)}function qy(i,e){i.uniform2iv(this.addr,e)}function Yy(i,e){i.uniform3iv(this.addr,e)}function Ky(i,e){i.uniform4iv(this.addr,e)}function Jy(i,e){i.uniform1uiv(this.addr,e)}function Zy(i,e){i.uniform2uiv(this.addr,e)}function $y(i,e){i.uniform3uiv(this.addr,e)}function Qy(i,e){i.uniform4uiv(this.addr,e)}function ev(i,e,t){let n=this.cache,a=e.length,s=wl(t,a);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=Rl(Op):r=Fp;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function tv(i,e,t){let n=this.cache,a=e.length,s=wl(t,a);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||kp,s[r])}function nv(i,e,t){let n=this.cache,a=e.length,s=wl(t,a);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rl(Bp):r=Hp;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function iv(i,e,t){let n=this.cache,a=e.length,s=wl(t,a);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||zp,s[r])}function av(i){switch(i){case 5126:return zy;case 35664:return ky;case 35665:return Hy;case 35666:return Vy;case 35674:return Gy;case 35675:return Wy;case 35676:return jy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return Ky;case 5125:return Jy;case 36294:return Zy;case 36295:return $y;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=By(t.type)}},_d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=av(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let a=this.seq;for(let s=0,r=a.length;s!==r;++s){let o=a[s];o.setValue(e,t[o.id],n)}}},bd=/(\w+)(\])?(\[|\.)?/g;function vp(i,e){i.seq.push(e),i.map[e.id]=e}function sv(i,e,t){let n=i.name,a=n.length;for(bd.lastIndex=0;;){let s=bd.exec(n),r=bd.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===a){vp(t,l===void 0?new vd(o,i,e):new _d(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Md(o),vp(t,d)),t=d}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);sv(o,c,this)}let a=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,n,a){let s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){let a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,r=t.length;s!==r;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){let n=[];for(let a=0,s=e.length;a!==s;++a){let r=e[a];r.id in t&&n.push(r)}return n}};function _p(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rv=37297,ov=0;function cv(i,e){let t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var Mp=new ht;function lv(i){bt._getMatrix(Mp,bt.workingColorSpace,i);let e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case xr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+cv(i.getShaderSource(e),o)}else return s}function hv(i,e){let t=lv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dv={[Gh]:"Linear",[Wh]:"Reinhard",[jh]:"Cineon",[Xh]:"ACESFilmic",[Yh]:"AgX",[$r]:"Neutral",[qh]:"Custom"};function uv(i,e){let t=dv[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new z;function fv(){bt.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function mv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=i.getActiveAttrib(e,a),r=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function fo(i){return i!==""}function Ep(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ap(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(i){return i.replace(bv,xv)}function xv(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sd(t)}var yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(i){return i.replace(yv,vv)}function vv(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function wp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _v={[Xa]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Mv(i){return _v[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[ya]:"ENVMAP_MODE_REFRACTION"};function Ev(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Av={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[Bf]:"ENVMAP_BLENDING_MIX",[zf]:"ENVMAP_BLENDING_ADD"};function Tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Av[i.combine]||"ENVMAP_BLENDING_NONE"}function wv(i,e,t,n){let a=i.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,c=Mv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ev(t),d=Tv(t),f=pv(t),p=mv(s),u=a.createProgram(),y,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fo).join(`
`),m.length>0&&(m+=`
`)):(y=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),m=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?mt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,hv("linearToOutputTexel",t.outputColorSpace),fv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),r=Sd(r),r=Ep(r,t),r=Ap(r,t),o=Sd(o),o=Ep(o,t),o=Ap(o,t),r=Tp(r),o=Tp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=x+y+r,_=x+m+o,v=_p(a,a.VERTEX_SHADER,b),S=_p(a,a.FRAGMENT_SHADER,_);a.attachShader(u,v),a.attachShader(u,S),t.index0AttributeName!==void 0?a.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(u,0,"position"),a.linkProgram(u);function M(w){if(i.debug.checkShaderErrors){let R=a.getProgramInfoLog(u)||"",D=a.getShaderInfoLog(v)||"",F=a.getShaderInfoLog(S)||"",O=R.trim(),P=D.trim(),X=F.trim(),W=!0,G=!0;if(a.getProgramParameter(u,a.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,u,v,S);else{let Q=Sp(a,v,"vertex"),k=Sp(a,S,"fragment");lt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(u,a.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+Q+`
`+k)}else O!==""?et("WebGLProgram: Program Info Log:",O):(P===""||X==="")&&(G=!1);G&&(w.diagnostics={runnable:W,programLog:O,vertexShader:{log:P,prefix:y},fragmentShader:{log:X,prefix:m}})}a.deleteShader(v),a.deleteShader(S),g=new Vs(a,u),E=gv(a,u)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(u,rv)),A},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ov++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=v,this.fragmentShader=S,this}var Rv=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ad(e),t.set(e,n)),n}},Ad=class{constructor(e){this.id=Rv++,this.code=e,this.usedTimes=0}};function Iv(i){return i===va||i===ro||i===oo}function Cv(i,e,t,n,a,s){let r=new _r,o=new Ed,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function u(g,E,A,w,R,D){let F=w.fog,O=R.geometry,P=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,W=e.get(g.envMap||P,X),G=f[g.type],Q=n.precision;g.precision!==null&&(Q=n.getMaxPrecision(g.precision),Q!==g.precision&&et("WebGLProgram.getParameters:",g.precision,"not supported, using",Q,"instead."));let k=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,re=k!==void 0?k.length:0,le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let ye,K,ue,ve;if(G){let Ce=Ri[G];ye=Ce.vertexShader,K=Ce.fragmentShader}else{ye=g.vertexShader,K=g.fragmentShader;let Ce=o.getVertexShaderStage(g),rt=o.getFragmentShaderStage(g);o.update(g,Ce,rt),ue=Ce.id,ve=rt.id}let Ee=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Oe=R.isInstancedMesh===!0,ct=R.isBatchedMesh===!0,ze=!!g.map,Ye=!!g.matcap,Ze=!!W,oe=Ze&&W.isPMREMTexture===!0,fe=!!g.aoMap,he=!!g.lightMap,be=!!g.bumpMap&&g.wireframe===!1,_e=!!g.normalMap,We=!!g.displacementMap,we=!!g.emissiveMap,Ke=!!g.metalnessMap,ee=!!g.roughnessMap,ke=g.anisotropy>0,B=g.clearcoat>0,se=g.diffuseRoughness>0,Ae=g.dispersion>0,Re=g.retroreflectivity>0,ce=g.iridescence>0,Qe=g.sheen>0,Pe=g.transmission>0,De=ke&&!!g.anisotropyMap,L=B&&!!g.clearcoatMap,I=B&&!!g.clearcoatNormalMap,te=B&&!!g.clearcoatRoughnessMap,ge=se&&!!g.diffuseRoughnessMap,U=ce&&!!g.iridescenceMap,ne=ce&&!!g.iridescenceThicknessMap,ie=Qe&&!!g.sheenColorMap,q=Qe&&!!g.sheenRoughnessMap,Y=!!g.specularMap,V=!!g.specularColorMap,$=!!g.specularIntensityMap,C=Pe&&!!g.transmissionMap,j=Pe&&!!g.thicknessMap,ae=!!g.gradientMap,pe=!!g.alphaMap,de=g.alphaTest>0,Le=!!g.alphaHash,Be=!!g.extensions,me=Ei;g.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(me=i.toneMapping);let it=oe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Se={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:ye,fragmentShader:K,defines:g.defines,customVertexShaderID:ue,customFragmentShaderID:ve,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Q,batching:ct,batchingColor:ct&&R._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&R.instanceColor!==null,instancingMorph:Oe&&R.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ze,matcap:Ye,envMap:Ze,envMapMode:Ze&&W.mapping,envMapPMREM:oe,envMapMaxLod:oe?it.length-1:null,envMapSize:oe?it[0].width:null,aoMap:fe,lightMap:he,bumpMap:be,normalMap:_e,displacementMap:We,emissiveMap:we,normalMapObjectSpace:_e&&g.normalMapType===Xf,normalMapTangentSpace:_e&&g.normalMapType===lo,packedNormalMap:_e&&g.normalMapType===lo&&Iv(g.normalMap.format),metalnessMap:Ke,roughnessMap:ee,anisotropy:ke,anisotropyMap:De,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:I,clearcoatRoughnessMap:te,diffuseRoughness:se,diffuseRoughnessMap:ge,dispersion:Ae,retroreflection:Re,iridescence:ce,iridescenceMap:U,iridescenceThicknessMap:ne,sheen:Qe,sheenColorMap:ie,sheenRoughnessMap:q,specularMap:Y,specularColorMap:V,specularIntensityMap:$,transmission:Pe,transmissionMap:C,thicknessMap:j,gradientMap:ae,opaque:g.transparent===!1&&g.blending===Os&&g.alphaToCoverage===!1,alphaMap:pe,alphaTest:de,alphaHash:Le,combine:g.combine,mapUv:ze&&p(g.map.channel),aoMapUv:fe&&p(g.aoMap.channel),lightMapUv:he&&p(g.lightMap.channel),bumpMapUv:be&&p(g.bumpMap.channel),normalMapUv:_e&&p(g.normalMap.channel),displacementMapUv:We&&p(g.displacementMap.channel),emissiveMapUv:we&&p(g.emissiveMap.channel),metalnessMapUv:Ke&&p(g.metalnessMap.channel),roughnessMapUv:ee&&p(g.roughnessMap.channel),anisotropyMapUv:De&&p(g.anisotropyMap.channel),clearcoatMapUv:L&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:I&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:U&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(g.sheenRoughnessMap.channel),specularMapUv:Y&&p(g.specularMap.channel),specularColorMapUv:V&&p(g.specularColorMap.channel),specularIntensityMapUv:$&&p(g.specularIntensityMap.channel),transmissionMapUv:C&&p(g.transmissionMap.channel),thicknessMapUv:j&&p(g.thicknessMap.channel),alphaMapUv:pe&&p(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_e||ke),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!O.attributes.uv&&(ze||pe),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&_e===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Te,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:le,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:ze&&g.map.isVideoTexture===!0&&bt.getTransfer(g.map.colorSpace)===wt,decodeVideoTextureEmissive:we&&g.emissiveMap.isVideoTexture===!0&&bt.getTransfer(g.emissiveMap.colorSpace)===wt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ut,flipSided:g.side===rn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Be&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&g.extensions.multiDraw===!0||ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function y(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)E.push(A),E.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(m(E,g),x(E,g)),E.push(g.customProgramCacheKey),E.join()}function m(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function x(g,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function b(g){let E=f[g.type],A;if(E){let w=Ri[E];A=cp.clone(w.uniforms)}else A=g.uniforms;return A}function _(g,E){let A=h.get(E);return A!==void 0?++A.usedTimes:(A=new wv(i,E,g,a),l.push(A),h.set(E,A)),A}function v(g){if(--g.usedTimes===0){let E=l.indexOf(g);l[E]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){o.remove(g)}function M(){o.dispose()}return{getParameters:u,getProgramCacheKey:y,getUniforms:b,acquireProgram:_,releaseProgram:v,releaseShaderCache:S,programs:l,dispose:M}}function Nv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,c){i.get(r)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function Pv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ip(){let i=[],e=0,t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function r(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,u,y,m,x){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:p,material:u,materialVariant:r(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:x},i[e]=b):(b.id=f.id,b.object=f,b.geometry=p,b.material=u,b.materialVariant=r(f),b.groupOrder=y,b.renderOrder=f.renderOrder,b.z=m,b.group=x),e++,b}function c(f,p,u,y,m,x,b){b.reversedDepth===!0&&(m=-m);let _=o(f,p,u,y,m,x);u.transmission>0?n.push(_):u.transparent===!0?a.push(_):t.push(_)}function l(f,p,u,y,m,x){let b=o(f,p,u,y,m,x);u.transmission>0?n.unshift(b):u.transparent===!0?a.unshift(b):t.unshift(b)}function h(f,p){t.length>1&&t.sort(f||Pv),n.length>1&&n.sort(p||Rp),a.length>1&&a.sort(p||Rp)}function d(){for(let f=e,p=i.length;f<p;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:c,unshift:l,finish:d,sort:h}}function Lv(){let i=new WeakMap;function e(n,a){let s=i.get(n),r;return s===void 0?(r=new Ip,i.set(n,[r])):a>=s.length?(r=new Ip,s.push(r)):r=s[a],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ge};break;case"SpotLight":t={position:new z,direction:new z,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Dv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fv=0;function Ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bv(i){let e=new Uv,t=Dv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new z,s=new tt,r=new tt;function o(l){let h=0,d=0,f=0,p=0,u=0,y=0,m=0,x=0,b=0,_=0,v=0,S=0,M=0,g=0,E=0,A=0;l.sort(Ov);for(let R=0,D=l.length;R<D;R++){let F=l[R],O=F.color,P=F.intensity,X=F.distance,W=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===va?W=F.shadow.map.texture:W=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=O.r*P,d+=O.g*P,f+=O.b*P;else if(F.isSunLight){let G=e.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Q=F.shadow,k=t.get(F);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[u]=k,n.sunShadowMap[u]=W;let re=Q.getViewportCount();for(let le=0;le<re;le++)n.sunShadowMatrix[y+le]=Q.getMatrix(le),n.sunShadowCascade[y+le]=Q._cascadeData[le];y+=re,u++}n.sun[p]=G,p++}else if(F.isDirectionalLight){let G=e.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Q=F.shadow,k=t.get(F);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=F.shadow.matrix,S++}n.directional[m]=G,m++}else if(F.isSpotLight){let G=e.get(F);G.position.setFromMatrixPosition(F.matrixWorld),G.color.copy(O).multiplyScalar(P),G.distance=X,G.coneCos=Math.cos(F.angle),G.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),G.decay=F.decay,n.spot[b]=G;let Q=F.shadow;if(F.map&&(n.spotLightMap[E]=F.map,E++,Q.updateMatrices(F),F.castShadow&&A++),n.spotLightMatrix[b]=Q.matrix,F.castShadow){let k=t.get(F);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,n.spotShadow[b]=k,n.spotShadowMap[b]=W,g++}b++}else if(F.isRectAreaLight){let G=e.get(F);G.color.copy(O).multiplyScalar(P),G.halfWidth.set(F.width*.5,0,0),G.halfHeight.set(0,F.height*.5,0),n.rectArea[_]=G,_++}else if(F.isPointLight){let G=e.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),G.distance=F.distance,G.decay=F.decay,F.castShadow){let Q=F.shadow,k=t.get(F);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,k.shadowCameraNear=Q.camera.near,k.shadowCameraFar=Q.camera.far,n.pointShadow[x]=k,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=F.shadow.matrix,M++}n.point[x]=G,x++}else if(F.isHemisphereLight){let G=e.get(F);G.skyColor.copy(F.color).multiplyScalar(P),G.groundColor.copy(F.groundColor).multiplyScalar(P),n.hemi[v]=G,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let w=n.hash;(w.sunLength!==p||w.directionalLength!==m||w.pointLength!==x||w.spotLength!==b||w.rectAreaLength!==_||w.hemiLength!==v||w.numSunShadows!==u||w.numDirectionalShadows!==S||w.numPointShadows!==M||w.numSpotShadows!==g||w.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=m,n.spot.length=b,n.rectArea.length=_,n.point.length=x,n.hemi.length=v,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,w.sunLength=p,w.directionalLength=m,w.pointLength=x,w.spotLength=b,w.rectAreaLength=_,w.hemiLength=v,w.numSunShadows=u,w.numDirectionalShadows=S,w.numPointShadows=M,w.numSpotShadows=g,w.numSpotMaps=E,n.version=Fv++)}function c(l,h){let d=0,f=0,p=0,u=0,y=0,m=0,x=h.matrixWorldInverse;for(let b=0,_=l.length;b<_;b++){let v=l[b];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(x),d++}else if(v.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(x),f++}else if(v.isSpotLight){let S=n.spot[u];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(x),u++}else if(v.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),r.identity(),s.copy(v.matrixWorld),s.premultiply(x),r.extractRotation(s),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),y++}else if(v.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),p++}else if(v.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:n}}function Cp(i){let e=new Bv(i),t=[],n=[],a=[];function s(d){h.camera=d,t.length=0,n.length=0,a.length=0}function r(d){d.isLightProbeGrid?a.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),a.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function zv(i){let e=new WeakMap;function t(a,s=0){let r=e.get(a),o;return r===void 0?(o=new Cp(i),e.set(a,[o])):s>=r.length?(o=new Cp(i),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hv=`uniform sampler2D shadow_pass;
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
}`,Vv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Gv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Np=new tt,uo=new z,xd=new z;function Wv(i,e,t){let n=new yi,a=new xe,s=new xe,r=new pt,o=new Ns,c=new Tc,l={},h=t.maxTextureSize,d={[Si]:rn,[rn]:Si,[Ut]:Ut},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:kv,fragmentShader:Hv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let u=new _t;u.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Mt(u,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xa;let x=this.type;this.render=function(M,g,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===yf&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xa);let A=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(qi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=x!==this.type;F&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(P=>P.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,P=M.length;O<P;O++){let X=M[O],W=X.shadow;if(W===void 0){et("WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;a.copy(W.mapSize);let G=W.getFrameExtents();a.multiply(G),s.copy(W.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/G.x),a.x=s.x*G.x,W.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/G.y),a.y=s.y*G.y,W.mapSize.y=s.y));let Q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Q,W.map===null||F===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Fs){if(X.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new bn(a.x,a.y,{format:va,type:An,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),W.map.texture.name=X.name+".shadowMap",W.map.depthTexture=new ki(a.x,a.y,fn),W.map.depthTexture.name=X.name+".shadowMapDepth",W.map.depthTexture.format=xi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Lt,W.map.depthTexture.magFilter=Lt}else X.isPointLight?(W.map=new po(a.x),W.map.depthTexture=new Cr(a.x,ai)):(W.map=new bn(a.x,a.y),W.map.depthTexture=new ki(a.x,a.y,ai)),W.map.depthTexture.name=X.name+".shadowMap",W.map.depthTexture.format=xi,this.type===Xa?(W.map.depthTexture.compareFunction=Q?ad:id,W.map.depthTexture.minFilter=Ht,W.map.depthTexture.magFilter=Ht):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Lt,W.map.depthTexture.magFilter=Lt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==a.x||W.map.height!==a.y)&&W.map.setSize(a.x,a.y);let k=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();X.isPointLight!==!0&&W.updateMatrices(X,E);let re=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let le=0;le<k;le++){let ye=W.getCamera(le);if(X.isPointLight){let K=W.camera,ue=W.matrix,ve=X.distance||K.far;ve!==K.far&&(K.far=ve,K.updateProjectionMatrix()),uo.setFromMatrixPosition(X.matrixWorld),K.position.copy(uo),xd.copy(K.position),xd.add(Vv[le]),K.up.copy(Gv[le]),K.lookAt(xd),K.updateMatrixWorld(),ue.makeTranslation(-uo.x,-uo.y,-uo.z),Np.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Np,K.coordinateSystem,K.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,le),i.clear();else{le===0&&(i.setRenderTarget(W.map),i.clear());let K=W.getViewport(le);r.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),D.viewport(r)}n=W.getFrustum(le),v(g,E,ye,X,re,this.type)}W.isPointLightShadow!==!0&&this.type===Fs&&b(W,E),W.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(A,w,R)};function b(M,g){let E=e.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new bn(a.x,a.y,{format:va,type:An}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,E,f,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,E,p,y,null)}function _(M,g,E,A){let w=null,R=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)w=R;else if(w=E.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=w.uuid,F=g.uuid,O=l[D];O===void 0&&(O={},l[D]=O);let P=O[F];P===void 0&&(P=w.clone(),O[F]=P,g.addEventListener("dispose",S)),w=P}if(w.visible=g.visible,w.wireframe=g.wireframe,A===Fs?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:d[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=E}return w}function v(M,g,E,A,w,R){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Fs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let O=e.update(M),P=M.material;if(Array.isArray(P)){let X=O.groups;for(let W=0,G=X.length;W<G;W++){let Q=X[W],k=P[Q.materialIndex];if(k&&k.visible){let re=_(M,k,A,R);M.onBeforeShadow(i,M,g,E,O,re,Q),i.renderBufferDirect(E,null,O,re,M,Q),M.onAfterShadow(i,M,g,E,O,re,Q)}}}else if(P.visible){let X=_(M,P,A,R);M.onBeforeShadow(i,M,g,E,O,X,null),i.renderBufferDirect(E,null,O,X,M,null),M.onAfterShadow(i,M,g,E,O,X,null)}}let F=M.children;for(let O=0,P=F.length;O<P;O++)v(F[O],g,E,A,w,R)}function S(M){M.target.removeEventListener("dispose",S);for(let E in l){let A=l[E],w=M.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function jv(i,e){function t(){let C=!1,j=new pt,ae=null,pe=new pt(0,0,0,0);return{setMask:function(de){ae!==de&&!C&&(i.colorMask(de,de,de,de),ae=de)},setLocked:function(de){C=de},setClear:function(de,Le,Be,me,it){it===!0&&(de*=me,Le*=me,Be*=me),j.set(de,Le,Be,me),pe.equals(j)===!1&&(i.clearColor(de,Le,Be,me),pe.copy(j))},reset:function(){C=!1,ae=null,pe.set(-1,0,0,0)}}}function n(){let C=!1,j=!1,ae=null,pe=null,de=null;return{setReversed:function(Le){if(j!==Le){let Be=e.get("EXT_clip_control");Le?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),j=Le;let me=de;de=null,this.setClear(me)}},getReversed:function(){return j},setTest:function(Le){Le?Te(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(Le){ae!==Le&&!C&&(i.depthMask(Le),ae=Le)},setFunc:function(Le){if(j&&(Le=np[Le]),pe!==Le){switch(Le){case sc:i.depthFunc(i.NEVER);break;case rc:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Le}},setLocked:function(Le){C=Le},setClear:function(Le){de!==Le&&(de=Le,j&&(Le=1-Le),i.clearDepth(Le))},reset:function(){C=!1,ae=null,pe=null,de=null,j=!1}}}function a(){let C=!1,j=null,ae=null,pe=null,de=null,Le=null,Be=null,me=null,it=null;return{setTest:function(Se){C||(Se?Te(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Se){j!==Se&&!C&&(i.stencilMask(Se),j=Se)},setFunc:function(Se,Ce,rt){(ae!==Se||pe!==Ce||de!==rt)&&(i.stencilFunc(Se,Ce,rt),ae=Se,pe=Ce,de=rt)},setOp:function(Se,Ce,rt){(Le!==Se||Be!==Ce||me!==rt)&&(i.stencilOp(Se,Ce,rt),Le=Se,Be=Ce,me=rt)},setLocked:function(Se){C=Se},setClear:function(Se){it!==Se&&(i.clearStencil(Se),it=Se)},reset:function(){C=!1,j=null,ae=null,pe=null,de=null,Le=null,Be=null,me=null,it=null}}}let s=new t,r=new n,o=new a,c={},l=new WeakMap,h={},d={},f={},p=new WeakMap,u=[],y=null,m=!1,x=null,b=null,_=null,v=null,S=null,M=null,g=null,E=new Ge(0,0,0),A=0,w=!1,R=null,D=null,F=null,O=null,P=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,G=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=G>=1):Q.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=G>=2);let k=null,re={},le=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),K=new pt().fromArray(le),ue=new pt().fromArray(ye);function ve(C,j,ae,pe){let de=new Uint8Array(4),Le=i.createTexture();i.bindTexture(C,Le),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ae;Be++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(j+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return Le}let Ee={};Ee[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Te(i.DEPTH_TEST),r.setFunc(gs),_e(!1),We(Bh),Te(i.CULL_FACE),he(qi);function Te(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Oe(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function ct(C,j){return C===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[C]===j?!1:(i.bindFramebuffer(C,j),f[C]=j,!0)}function ze(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),f[C]||null}function Ye(C,j){let ae=u,pe=!1;if(C){ae=p.get(j),ae===void 0&&(ae=[],p.set(j,ae));let de=C.textures;if(ae.length!==de.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,Be=de.length;Le<Be;Le++)ae[Le]=i.COLOR_ATTACHMENT0+Le;ae.length=de.length,pe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,pe=!0);pe&&i.drawBuffers(ae)}function Ze(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let oe={[qa]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[Mf]:i.FUNC_REVERSE_SUBTRACT};oe[Sf]=i.MIN,oe[Ef]=i.MAX;let fe={[Af]:i.ZERO,[Tf]:i.ONE,[wf]:i.SRC_COLOR,[Hh]:i.SRC_ALPHA,[Lf]:i.SRC_ALPHA_SATURATE,[Nf]:i.DST_COLOR,[If]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[Vh]:i.ONE_MINUS_SRC_ALPHA,[Pf]:i.ONE_MINUS_DST_COLOR,[Cf]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Df]:i.ONE_MINUS_CONSTANT_COLOR,[Ff]:i.CONSTANT_ALPHA,[Of]:i.ONE_MINUS_CONSTANT_ALPHA};function he(C,j,ae,pe,de,Le,Be,me,it,Se){if(C===qi){m===!0&&(Oe(i.BLEND),m=!1);return}if(m===!1&&(Te(i.BLEND),m=!0),C!==vf){if(C!==x||Se!==w){if((b!==qa||S!==qa)&&(i.blendEquation(i.FUNC_ADD),b=qa,S=qa),Se)switch(C){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",C);break}else switch(C){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zh:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",C);break}_=null,v=null,M=null,g=null,E.set(0,0,0),A=0,x=C,w=Se}return}de=de||j,Le=Le||ae,Be=Be||pe,(j!==b||de!==S)&&(i.blendEquationSeparate(oe[j],oe[de]),b=j,S=de),(ae!==_||pe!==v||Le!==M||Be!==g)&&(i.blendFuncSeparate(fe[ae],fe[pe],fe[Le],fe[Be]),_=ae,v=pe,M=Le,g=Be),(me.equals(E)===!1||it!==A)&&(i.blendColor(me.r,me.g,me.b,it),E.copy(me),A=it),x=C,w=!1}function be(C,j){C.side===Ut?Oe(i.CULL_FACE):Te(i.CULL_FACE);let ae=C.side===rn;j&&(ae=!ae),_e(ae),C.blending===Os&&C.transparent===!1?he(qi):he(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),s.setMask(C.colorWrite);let pe=C.stencilWrite;o.setTest(pe),pe&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ke(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(C){R!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),R=C)}function We(C){C!==bf?(Te(i.CULL_FACE),C!==D&&(C===Bh?i.cullFace(i.BACK):C===xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),D=C}function we(C){C!==F&&(W&&i.lineWidth(C),F=C)}function Ke(C,j,ae){C?(Te(i.POLYGON_OFFSET_FILL),(O!==j||P!==ae)&&(O=j,P=ae,r.getReversed()&&(j=-j,ae=-ae),i.polygonOffset(j,ae))):Oe(i.POLYGON_OFFSET_FILL)}function ee(C){C?Te(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function ke(C){C===void 0&&(C=i.TEXTURE0+X-1),k!==C&&(i.activeTexture(C),k=C)}function B(C,j,ae){ae===void 0&&(k===null?ae=i.TEXTURE0+X-1:ae=k);let pe=re[ae];pe===void 0&&(pe={type:void 0,texture:void 0},re[ae]=pe),(pe.type!==C||pe.texture!==j)&&(k!==ae&&(i.activeTexture(ae),k=ae),i.bindTexture(C,j||Ee[C]),pe.type=C,pe.texture=j)}function se(){let C=re[k];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ae(){try{i.compressedTexImage2D(...arguments)}catch(C){lt("WebGLState:",C)}}function Re(){try{i.compressedTexImage3D(...arguments)}catch(C){lt("WebGLState:",C)}}function ce(){try{i.texSubImage2D(...arguments)}catch(C){lt("WebGLState:",C)}}function Qe(){try{i.texSubImage3D(...arguments)}catch(C){lt("WebGLState:",C)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(C){lt("WebGLState:",C)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(C){lt("WebGLState:",C)}}function L(){try{i.texStorage2D(...arguments)}catch(C){lt("WebGLState:",C)}}function I(){try{i.texStorage3D(...arguments)}catch(C){lt("WebGLState:",C)}}function te(){try{i.texImage2D(...arguments)}catch(C){lt("WebGLState:",C)}}function ge(){try{i.texImage3D(...arguments)}catch(C){lt("WebGLState:",C)}}function U(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function ne(C,j){d[C]!==j&&(i.pixelStorei(C,j),d[C]=j)}function ie(C){K.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function q(C){ue.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ue.copy(C))}function Y(C,j){let ae=l.get(j);ae===void 0&&(ae=new WeakMap,l.set(j,ae));let pe=ae.get(C);pe===void 0&&(pe=i.getUniformBlockIndex(j,C.name),i.uniformBlockBinding(j,pe,pe),ae.set(C,pe))}function V(C,j,ae){let de=l.get(j).get(C);c[de]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,ae),c[de]=ae)}function $(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},k=null,re={},f={},c={},p=new WeakMap,u=[],y=null,m=!1,x=null,b=null,_=null,v=null,S=null,M=null,g=null,E=new Ge(0,0,0),A=0,w=!1,R=null,D=null,F=null,O=null,P=null,K.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Te,disable:Oe,bindFramebuffer:ct,getBoundFramebuffer:ze,drawBuffers:Ye,useProgram:Ze,setBlending:he,setMaterial:be,setFlipSided:_e,setCullFace:We,setLineWidth:we,setPolygonOffset:Ke,setScissorTest:ee,activeTexture:ke,bindTexture:B,unbindTexture:se,compressedTexImage2D:Ae,compressedTexImage3D:Re,texImage2D:te,texImage3D:ge,pixelStorei:ne,getParameter:U,updateUBOMapping:Y,uniformBlockBinding:V,texStorage2D:L,texStorage3D:I,texSubImage2D:ce,texSubImage3D:Qe,compressedTexSubImage2D:Pe,compressedTexSubImage3D:De,scissor:ie,viewport:q,reset:$}}function Xv(i,e,t,n,a,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,h=new WeakMap,d=new Set,f,p=new WeakMap,u=new Set,y=new FinalizationRegistry(L=>u.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,I){return m?new OffscreenCanvas(L,I):ys("canvas")}function b(L,I,te){let ge=1,U=De(L);if((U.width>te||U.height>te)&&(ge=te/Math.max(U.width,U.height)),ge<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ne=Math.floor(ge*U.width),ie=Math.floor(ge*U.height);f===void 0&&(f=x(ne,ie));let q=I?x(ne,ie):f;return q.width=ne,q.height=ie,q.getContext("2d").drawImage(L,0,0,ne,ie),et("WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+ne+"x"+ie+")."),q}else return"data"in L&&et("WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),L;return L}function _(L){return L.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function v(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,I,te,ge,U,ne=!1){if(L!==null){if(i[L]!==void 0)return i[L];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ie;ge&&(ie=e.get("EXT_texture_norm16"),ie||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=I;if(I===i.RED&&(te===i.FLOAT&&(q=i.R32F),te===i.HALF_FLOAT&&(q=i.R16F),te===i.UNSIGNED_BYTE&&(q=i.R8),te===i.UNSIGNED_SHORT&&ie&&(q=ie.R16_EXT),te===i.SHORT&&ie&&(q=ie.R16_SNORM_EXT)),I===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(q=i.R8UI),te===i.UNSIGNED_SHORT&&(q=i.R16UI),te===i.UNSIGNED_INT&&(q=i.R32UI),te===i.BYTE&&(q=i.R8I),te===i.SHORT&&(q=i.R16I),te===i.INT&&(q=i.R32I)),I===i.RG&&(te===i.FLOAT&&(q=i.RG32F),te===i.HALF_FLOAT&&(q=i.RG16F),te===i.UNSIGNED_BYTE&&(q=i.RG8),te===i.UNSIGNED_SHORT&&ie&&(q=ie.RG16_EXT),te===i.SHORT&&ie&&(q=ie.RG16_SNORM_EXT)),I===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(q=i.RG8UI),te===i.UNSIGNED_SHORT&&(q=i.RG16UI),te===i.UNSIGNED_INT&&(q=i.RG32UI),te===i.BYTE&&(q=i.RG8I),te===i.SHORT&&(q=i.RG16I),te===i.INT&&(q=i.RG32I)),I===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(q=i.RGB8UI),te===i.UNSIGNED_SHORT&&(q=i.RGB16UI),te===i.UNSIGNED_INT&&(q=i.RGB32UI),te===i.BYTE&&(q=i.RGB8I),te===i.SHORT&&(q=i.RGB16I),te===i.INT&&(q=i.RGB32I)),I===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),te===i.UNSIGNED_INT&&(q=i.RGBA32UI),te===i.BYTE&&(q=i.RGBA8I),te===i.SHORT&&(q=i.RGBA16I),te===i.INT&&(q=i.RGBA32I)),I===i.RGB&&(te===i.UNSIGNED_SHORT&&ie&&(q=ie.RGB16_EXT),te===i.SHORT&&ie&&(q=ie.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),I===i.RGBA){let Y=ne?xr:bt.getTransfer(U);te===i.FLOAT&&(q=i.RGBA32F),te===i.HALF_FLOAT&&(q=i.RGBA16F),te===i.UNSIGNED_BYTE&&(q=Y===wt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&ie&&(q=ie.RGBA16_EXT),te===i.SHORT&&ie&&(q=ie.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function g(L,I){let te;return L?I===null||I===ai||I===Ya?te=i.DEPTH24_STENCIL8:I===fn?te=i.DEPTH32F_STENCIL8:I===zs&&(te=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ai||I===Ya?te=i.DEPTH_COMPONENT24:I===fn?te=i.DEPTH_COMPONENT32F:I===zs&&(te=i.DEPTH_COMPONENT16),te}function E(L,I){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==Lt&&L.minFilter!==Ht?Math.log2(Math.max(I.width,I.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?I.mipmaps.length:1}function A(L){let I=new WeakRef(L);n.get(L).__ref=I,u.add(I),y.register(L,I,I)}function w(L){let I=n.get(L).__ref;I!==void 0&&(u.delete(I),y.unregister(I))}function R(L){F(L.target)}function D(L){O(L.target)}function F(L){L.removeEventListener("dispose",R),w(L),X(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function O(L){L.removeEventListener("dispose",D),w(L),G(L)}function P(){for(let L of u){let I=L.deref();I!==void 0&&(I.isRenderTarget===!0?O(I):F(I))}u.clear(),d.clear()}function X(L){let I=n.get(L);if(I.__webglInit===void 0)return;let te=L.source,ge=p.get(te);if(ge){let U=ge[I.__cacheKey];U.usedTimes--,U.usedTimes===0&&W(L),Object.keys(ge).length===0&&p.delete(te)}n.remove(L)}function W(L){let I=n.get(L);i.deleteTexture(I.__webglTexture);let te=L.source,ge=p.get(te);delete ge[I.__cacheKey],r.memory.textures--}function G(L){let I=n.get(L);I.__depthDisposeCallback&&I.__depthDisposeCallback();let te=L.depthTexture;if(te&&te.renderTarget===L&&F(te),L.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(I.__webglFramebuffer[U]))for(let ne=0;ne<I.__webglFramebuffer[U].length;ne++)i.deleteFramebuffer(I.__webglFramebuffer[U][ne]);else i.deleteFramebuffer(I.__webglFramebuffer[U]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[U])}else{if(Array.isArray(I.__webglFramebuffer))for(let U=0;U<I.__webglFramebuffer.length;U++)i.deleteFramebuffer(I.__webglFramebuffer[U]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let U=0;U<I.__webglColorRenderbuffer.length;U++)I.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[U]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ge=L.textures;for(let U=0,ne=ge.length;U<ne;U++){let ie=n.get(ge[U]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),r.memory.textures--),n.remove(ge[U])}n.remove(L)}let Q=0;function k(){Q=0}function re(){return Q}function le(L){Q=L}function ye(){let L=Q;return L>=a.maxTextures&&et("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+a.maxTextures),Q+=1,L}function K(L){let I=[];return I.push(L.wrapS),I.push(L.wrapT),I.push(L.wrapR||0),I.push(L.magFilter),I.push(L.minFilter),I.push(L.anisotropy),I.push(L.internalFormat),I.push(L.format),I.push(L.type),I.push(L.generateMipmaps),I.push(L.mipmapsAutoUpdate),I.push(L.premultiplyAlpha),I.push(L.flipY),I.push(L.unpackAlignment),I.push(L.colorSpace),I.join()}function ue(L,I){let te=n.get(L);if(L.isVideoTexture&&Qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&te.__version!==L.version){let ge=L.image;if(ge===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{he(te,L,I);return}}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+I)}function ve(L,I){let te=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){he(te,L,I);return}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+I)}function Ee(L,I){let te=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){he(te,L,I);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+I)}function Te(L,I){let te=n.get(L);if(L.version>0&&te.__version!==L.version){be(te,L,I);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+I)}let Oe={[ha]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[bs]:i.MIRRORED_REPEAT},ct={[Lt]:i.NEAREST,[Bs]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[Oc]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},ze={[Yf]:i.NEVER,[sd]:i.ALWAYS,[Kf]:i.LESS,[id]:i.LEQUAL,[Jf]:i.EQUAL,[ad]:i.GEQUAL,[Zf]:i.GREATER,[$f]:i.NOTEQUAL};function Ye(L,I){let te=I.magFilter,ge=I.minFilter;if(I.type===fn&&I.format!==xi&&I.format!==Ti&&e.has("OES_texture_float_linear")===!1&&((te!==Lt||ge!==Lt&&ge!==Bs)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=Lt,ge=ge!==Lt&&ge!==Ht&&I.mipmaps.length>0?Bs:Lt),i.texParameteri(L,i.TEXTURE_WRAP_S,Oe[I.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Oe[I.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Oe[I.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ct[te]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ct[ge]),I.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ze[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Lt||I.minFilter!==to&&I.minFilter!==Ai||I.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,a.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Ze(L,I){let te=!1;L.__webglInit===void 0&&(L.__webglInit=!0,I.addEventListener("dispose",R),A(I));let ge=I.source,U=p.get(ge);U===void 0&&(U={},p.set(ge,U));let ne=K(I);if(ne!==L.__cacheKey){U[ne]===void 0&&(U[ne]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,te=!0),U[ne].usedTimes++;let ie=U[L.__cacheKey];ie!==void 0&&(U[L.__cacheKey].usedTimes--,ie.usedTimes===0&&W(I)),L.__cacheKey=ne,L.__webglTexture=U[ne].texture}return te}function oe(L,I,te){return Math.floor(Math.floor(L/te)/I)}function fe(L,I,te,ge){let ne=L.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,te,ge,I.data);else{ne.sort(($,C)=>$.start-C.start);let ie=0;for(let $=1;$<ne.length;$++){let C=ne[ie],j=ne[$],ae=C.start+C.count,pe=oe(j.start,I.width,4),de=oe(C.start,I.width,4);j.start<=ae+1&&pe===de&&oe(j.start+j.count-1,I.width,4)===pe?C.count=Math.max(C.count,j.start+j.count-C.start):(++ie,ne[ie]=j)}ne.length=ie+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),V=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let $=0,C=ne.length;$<C;$++){let j=ne[$],ae=Math.floor(j.start/4),pe=Math.ceil(j.count/4),de=ae%I.width,Le=Math.floor(ae/I.width),Be=pe,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,de,Le,Be,me,te,ge,I.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,V)}}function he(L,I,te){let ge=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ge=i.TEXTURE_3D);let U=Ze(L,I),ne=I.source;t.bindTexture(ge,L.__webglTexture,i.TEXTURE0+te);let ie=n.get(ne);if(ne.version!==ie.__version||U===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let me=bt.getPrimaries(bt.workingColorSpace),it=I.colorSpace===Ki?null:bt.getPrimaries(I.colorSpace),Se=I.colorSpace===Ki||me===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment);let Y=b(I.image,!1,a.maxTextureSize);Y=Pe(I,Y);let V=s.convert(I.format,I.colorSpace),$=s.convert(I.type),C=M(I.internalFormat,V,$,I.normalized,I.colorSpace,I.isVideoTexture);Ye(ge,I);let j,ae=I.mipmaps,pe=I.isVideoTexture!==!0,de=ie.__version===void 0||U===!0,Le=ne.dataReady,Be=E(I,Y);if(I.isDepthTexture)C=g(I.format===Ti,I.type),de&&(pe?t.texStorage2D(i.TEXTURE_2D,1,C,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,V,$,null));else if(I.isDataTexture)if(ae.length>0){pe&&de&&t.texStorage2D(i.TEXTURE_2D,Be,C,ae[0].width,ae[0].height);for(let me=0,it=ae.length;me<it;me++)j=ae[me],pe?Le&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,j.width,j.height,V,$,j.data):t.texImage2D(i.TEXTURE_2D,me,C,j.width,j.height,0,V,$,j.data);I.generateMipmaps=!1}else pe?(de&&t.texStorage2D(i.TEXTURE_2D,Be,C,Y.width,Y.height),Le&&fe(I,Y,V,$)):t.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,V,$,Y.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){pe&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,C,ae[0].width,ae[0].height,Y.depth);for(let me=0,it=ae.length;me<it;me++)if(j=ae[me],I.format!==Wn)if(V!==null)if(pe){if(Le)if(I.layerUpdates.size>0){let Se=gd(j.width,j.height,I.format,I.type);for(let Ce of I.layerUpdates){let rt=j.data.subarray(Ce*Se/j.data.BYTES_PER_ELEMENT,(Ce+1)*Se/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ce,j.width,j.height,1,V,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,j.width,j.height,Y.depth,V,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,C,j.width,j.height,Y.depth,0,j.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,j.width,j.height,Y.depth,V,$,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,C,j.width,j.height,Y.depth,0,V,$,j.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{pe&&de&&t.texStorage2D(i.TEXTURE_2D,Be,C,ae[0].width,ae[0].height);for(let me=0,it=ae.length;me<it;me++)j=ae[me],I.format!==Wn?V!==null?pe?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,j.width,j.height,V,j.data):t.compressedTexImage2D(i.TEXTURE_2D,me,C,j.width,j.height,0,j.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Le&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,j.width,j.height,V,$,j.data):t.texImage2D(i.TEXTURE_2D,me,C,j.width,j.height,0,V,$,j.data)}else if(I.isDataArrayTexture)if(pe){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,C,Y.width,Y.height,Y.depth),Le)if(I.layerUpdates.size>0){let me=gd(Y.width,Y.height,I.format,I.type);for(let it of I.layerUpdates){let Se=Y.data.subarray(it*me/Y.data.BYTES_PER_ELEMENT,(it+1)*me/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,Y.width,Y.height,1,V,$,Se)}I.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,V,$,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Y.width,Y.height,Y.depth,0,V,$,Y.data);else if(I.isData3DTexture)pe?(de&&t.texStorage3D(i.TEXTURE_3D,Be,C,Y.width,Y.height,Y.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,V,$,Y.data)):t.texImage3D(i.TEXTURE_3D,0,C,Y.width,Y.height,Y.depth,0,V,$,Y.data);else if(I.isFramebufferTexture){if(de)if(pe)t.texStorage2D(i.TEXTURE_2D,Be,C,Y.width,Y.height);else{let me=Y.width,it=Y.height;for(let Se=0;Se<Be;Se++)t.texImage2D(i.TEXTURE_2D,Se,C,me,it,0,V,$,null),me>>=1,it>>=1}}else if(I.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==me){me.appendChild(Y),d.add(I),me.onpaint=rt=>{let ft=rt.changedElements;for(let kt of d)ft.includes(kt.image)&&(kt.needsUpdate=!0)},me.requestPaint();return}let it;try{it=me.getElementImageDefaultSize(Y)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;me.requestPaint();return}let Se=Math.ceil(it.width),Ce=Math.ceil(it.height);if(Se===0||Ce===0)return;(de||L.__width!==Se||L.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Se,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Se,L.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Se,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(pe&&de){let me=De(ae[0]);t.texStorage2D(i.TEXTURE_2D,Be,C,me.width,me.height)}for(let me=0,it=ae.length;me<it;me++)j=ae[me],pe?Le&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,V,$,j):t.texImage2D(i.TEXTURE_2D,me,C,V,$,j);I.generateMipmaps=!1}else if(pe){if(de){let me=De(Y);t.texStorage2D(i.TEXTURE_2D,Be,C,me.width,me.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,V,$,Y)}else t.texImage2D(i.TEXTURE_2D,0,C,V,$,Y);_(I)&&I.mipmapsAutoUpdate===!0&&v(ge),ie.__version=ne.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function be(L,I,te){if(I.image.length!==6)return;let ge=Ze(L,I),U=I.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+te);let ne=n.get(U);if(U.version!==ne.__version||ge===!0){t.activeTexture(i.TEXTURE0+te);let ie=bt.getPrimaries(bt.workingColorSpace),q=I.colorSpace===Ki?null:bt.getPrimaries(I.colorSpace),Y=I.colorSpace===Ki||ie===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let V=I.isCompressedTexture||I.image[0].isCompressedTexture,$=I.image[0]&&I.image[0].isDataTexture,C=[];for(let Ce=0;Ce<6;Ce++)!V&&!$?C[Ce]=b(I.image[Ce],!0,a.maxCubemapSize):C[Ce]=$?I.image[Ce].image:I.image[Ce],C[Ce]=Pe(I,C[Ce]);let j=C[0],ae=s.convert(I.format,I.colorSpace),pe=s.convert(I.type),de=M(I.internalFormat,ae,pe,I.normalized,I.colorSpace),Le=I.isVideoTexture!==!0,Be=ne.__version===void 0||ge===!0,me=U.dataReady,it=E(I,j);Ye(i.TEXTURE_CUBE_MAP,I);let Se;if(I.isDepthTexture){if(de=g(I.format===Ti,I.type),Be)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,j.width,j.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,de,j.width,j.height,0,ae,pe,null)}else if(V){Le&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,de,j.width,j.height);for(let Ce=0;Ce<6;Ce++){Se=C[Ce].mipmaps;for(let rt=0;rt<Se.length;rt++){let ft=Se[rt];I.format!==Wn?ae!==null?Le?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt,0,0,ft.width,ft.height,ae,ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt,de,ft.width,ft.height,0,ft.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt,0,0,ft.width,ft.height,ae,pe,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt,de,ft.width,ft.height,0,ae,pe,ft.data)}}}else{if(Se=I.mipmaps,Le&&Be){Se.length>0&&it++;let Ce=De(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,de,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if($){Le?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,C[Ce].width,C[Ce].height,ae,pe,C[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,de,C[Ce].width,C[Ce].height,0,ae,pe,C[Ce].data);for(let rt=0;rt<Se.length;rt++){let kt=Se[rt].image[Ce].image;Le?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt+1,0,0,kt.width,kt.height,ae,pe,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt+1,de,kt.width,kt.height,0,ae,pe,kt.data)}}else{Le?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ae,pe,C[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,de,ae,pe,C[Ce]);for(let rt=0;rt<Se.length;rt++){let ft=Se[rt];Le?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt+1,0,0,ae,pe,ft.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt+1,de,ae,pe,ft.image[Ce])}}}_(I)&&I.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ne.__version=U.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function _e(L,I,te,ge,U,ne){let ie=s.convert(te.format,te.colorSpace),q=s.convert(te.type),Y=M(te.internalFormat,ie,q,te.normalized,te.colorSpace),V=n.get(I),$=n.get(te);if($.__renderTarget=I,!V.__hasExternalTextures){let C=Math.max(1,I.width>>ne),j=Math.max(1,I.height>>ne);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?t.texImage3D(U,ne,Y,C,j,I.depth,0,ie,q,null):t.texImage2D(U,ne,Y,C,j,0,ie,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ce(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,U,$.__webglTexture,0,Re(I)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,U,$.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(L,I,te){if(i.bindRenderbuffer(i.RENDERBUFFER,L),I.depthBuffer){let ge=I.depthTexture,U=ge&&ge.isDepthTexture?ge.type:null,ne=g(I.stencilBuffer,U),ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(I)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(I),ne,I.width,I.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(I),ne,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,ne,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,L)}else{let ge=I.textures;for(let U=0;U<ge.length;U++){let ne=ge[U],ie=s.convert(ne.format,ne.colorSpace),q=s.convert(ne.type),Y=M(ne.internalFormat,ie,q,ne.normalized,ne.colorSpace);ce(I)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(I),Y,I.width,I.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(I),Y,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Y,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(L,I,te){let ge=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let U=n.get(I.depthTexture);U.__renderTarget=I;let ne=ge?I.depthTexture.image[0]:I.depthTexture.image;(!U.__webglTexture||ne.width!==I.width||ne.height!==I.height)&&(ne.width=I.width,ne.height=I.height,I.depthTexture.needsUpdate=!0),ge?Te(I.depthTexture,0):ue(I.depthTexture,0);let ie=U.__webglTexture,q=Re(I),Y=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,V=I.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===xi)ce(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,Y,ie,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,V,Y,ie,0);else if(I.depthTexture.format===Ti)ce(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,Y,ie,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,V,Y,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(L){let I=n.get(L),te=L.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==L.depthTexture){let ge=L.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ge){let U=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ge.removeEventListener("dispose",U)};ge.addEventListener("dispose",U),I.__depthDisposeCallback=U}I.__boundDepthTexture=ge}if(L.depthTexture&&!I.__autoAllocateDepthBuffer)if(te)for(let ge=0;ge<6;ge++)we(I.__webglFramebuffer[ge],L,ge);else L.texture.mipmaps.length>0?we(I.__webglFramebuffer[0],L,0):we(I.__webglFramebuffer,L,0);else if(te){I.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[ge]),I.__webglDepthbuffer[ge]===void 0)I.__webglDepthbuffer[ge]=i.createRenderbuffer(),We(I.__webglDepthbuffer[ge],L,!1);else{let U=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=I.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,ne)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),We(I.__webglDepthbuffer,L,!1);else{let U=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(L,I,te){let ge=n.get(L);I!==void 0&&_e(ge.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Ke(L)}function ke(L){let I=L.texture,te=n.get(L),ge=n.get(I);L.addEventListener("dispose",D),A(L);let U=L.textures,ne=L.isWebGLCubeRenderTarget===!0,ie=U.length>1;if(ie||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=I.version,r.memory.textures++),ne){te.__webglFramebuffer=[];for(let q=0;q<6;q++)if(I.mipmaps.length>0){te.__webglFramebuffer[q]=[];for(let Y=0;Y<I.mipmaps.length;Y++)te.__webglFramebuffer[q][Y]=i.createFramebuffer()}else te.__webglFramebuffer[q]=i.createFramebuffer()}else{if(I.mipmaps.length>0){te.__webglFramebuffer=[];for(let q=0;q<I.mipmaps.length;q++)te.__webglFramebuffer[q]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(ie)for(let q=0,Y=U.length;q<Y;q++){let V=n.get(U[q]);V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&ce(L)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let q=0;q<U.length;q++){let Y=U[q];te.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[q]);let V=s.convert(Y.format,Y.colorSpace),$=s.convert(Y.type),C=M(Y.internalFormat,V,$,Y.normalized,Y.colorSpace,L.isXRRenderTarget===!0),j=Re(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,C,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,te.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),We(te.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,I);for(let q=0;q<6;q++)if(I.mipmaps.length>0)for(let Y=0;Y<I.mipmaps.length;Y++)_e(te.__webglFramebuffer[q][Y],L,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else _e(te.__webglFramebuffer[q],L,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);_(I)?v(i.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let q=0,Y=U.length;q<Y;q++){let V=U[q],$=n.get(V),C=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(C=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,$.__webglTexture),Ye(C,V),_e(te.__webglFramebuffer,L,V,i.COLOR_ATTACHMENT0+q,C,0),_(V)&&v(C)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(q=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,ge.__webglTexture),Ye(q,I),I.mipmaps.length>0)for(let Y=0;Y<I.mipmaps.length;Y++)_e(te.__webglFramebuffer[Y],L,I,i.COLOR_ATTACHMENT0,q,Y);else _e(te.__webglFramebuffer,L,I,i.COLOR_ATTACHMENT0,q,0);_(I)?v(q):I.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ke(L)}function B(L){let I=L.textures;for(let te=0,ge=I.length;te<ge;te++){let U=I[te];if(_(U)&&U.mipmapsAutoUpdate===!0){let ne=S(L),ie=n.get(U).__webglTexture;t.bindTexture(ne,ie),v(ne),t.unbindTexture()}}}let se=[];function Ae(L){if(L.samples>0){if(ce(L)===!1){let I=L.textures,te=L.width,ge=L.height,U=i.COLOR_BUFFER_BIT,ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(L),q=I.length>1;if(q)for(let V=0;V<I.length;V++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let V=0;V<I.length;V++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[V]);let $=n.get(I[V]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,te,ge,0,0,te,ge,U,i.NEAREST),c===!0&&(se.length=0,se.push(i.COLOR_ATTACHMENT0+V),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&se.push(ne),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let V=0;V<I.length;V++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,ie.__webglColorRenderbuffer[V]);let $=n.get(I[V]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,$,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let I=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function Re(L){return Math.min(a.maxSamples,L.samples)}function ce(L){let I=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Qe(L){let I=r.render.frame;h.get(L)!==I&&(h.set(L,I),L.update())}function Pe(L,I){let te=L.colorSpace,ge=L.format,U=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||te!==gn&&te!==Ki&&(bt.getTransfer(te)===wt?(ge!==Wn||U!==En)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",te)),I}function De(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=ye,this.resetTextureUnits=k,this.getTextureUnits=re,this.setTextureUnits=le,this.setTexture2D=ue,this.setTexture2DArray=ve,this.setTexture3D=Ee,this.setTextureCube=Te,this.rebindTextures=ee,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ce,this.dispose=P}function qv(i,e){function t(n,a=Ki){let s,r=bt.getTransfer(a);if(n===En)return i.UNSIGNED_BYTE;if(n===zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jh)return i.BYTE;if(n===Zh)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===Bc)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===td)return i.RGB;if(n===Wn)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===ks)return i.RED;if(n===Hc)return i.RED_INTEGER;if(n===va)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Gc)return i.RGBA_INTEGER;if(n===no||n===io||n===ao||n===so)if(r===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===no)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===no)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wc||n===jc||n===Xc||n===qc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Wc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===Kc||n===Jc||n===Zc||n===$c||n===ro||n===Qc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Yc||n===Kc)return r===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Jc)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zc)return s.COMPRESSED_R11_EAC;if(n===$c)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return s.COMPRESSED_RG11_EAC;if(n===Qc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===tl||n===nl||n===il||n===al||n===sl||n===rl||n===ol||n===cl||n===ll||n===hl||n===dl||n===ul||n===fl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===el)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===pl)return r===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===xl||n===oo||n===yl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===bl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ya?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Nr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:Yv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wd=class extends ti{constructor(e,t){super();let n=this,a=null,s=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,u=null,y=typeof XRWebGLBinding<"u",m=new Td,x={},b=t.getContextAttributes(),_=null,v=null,S=[],M=[],g=new xe,E=null,A=null,w=new Wt;w.viewport=new pt;let R=new Wt;R.viewport=new pt;let D=[w,R],F=new Lc,O=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ue=S[K];return ue===void 0&&(ue=new _s,S[K]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(K){let ue=S[K];return ue===void 0&&(ue=new _s,S[K]=ue),ue.getGripSpace()},this.getHand=function(K){let ue=S[K];return ue===void 0&&(ue=new _s,S[K]=ue),ue.getHandSpace()};function X(K){let ue=M.indexOf(K.inputSource);if(ue===-1)return;let ve=S[ue];ve!==void 0&&(ve.update(K.inputSource,K.frame,l||r),ve.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){a.removeEventListener("select",X),a.removeEventListener("selectstart",X),a.removeEventListener("selectend",X),a.removeEventListener("squeeze",X),a.removeEventListener("squeezestart",X),a.removeEventListener("squeezeend",X),a.removeEventListener("end",W),a.removeEventListener("inputsourceschange",G);for(let K=0;K<S.length;K++){let ue=M[K];ue!==null&&(M[K]=null,S[K].disconnect(ue))}O=null,P=null,m.reset();for(let K in x)delete x[K];if(e.setRenderTarget(_),p=null,f=null,d=null,a=null,v=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),A!==null){let K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return u},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(_=e.getRenderTarget(),a.addEventListener("select",X),a.addEventListener("selectstart",X),a.addEventListener("selectend",X),a.addEventListener("squeeze",X),a.addEventListener("squeezestart",X),a.addEventListener("squeezeend",X),a.addEventListener("end",W),a.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ee=null,Te=null;b.depth&&(Te=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=b.stencil?Ti:xi,Ee=b.stencil?Ya:ai);let Oe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Oe),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new bn(f.textureWidth,f.textureHeight,{format:Wn,type:En,depthTexture:new ki(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,ve),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new bn(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await a.requestReferenceSpace(o),ye.setContext(a),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(K){for(let ue=0;ue<K.removed.length;ue++){let ve=K.removed[ue],Ee=M.indexOf(ve);Ee>=0&&(M[Ee]=null,S[Ee].disconnect(ve))}for(let ue=0;ue<K.added.length;ue++){let ve=K.added[ue],Ee=M.indexOf(ve);if(Ee===-1){for(let Oe=0;Oe<S.length;Oe++)if(Oe>=M.length){M.push(ve),Ee=Oe;break}else if(M[Oe]===null){M[Oe]=ve,Ee=Oe;break}if(Ee===-1)break}let Te=S[Ee];Te&&Te.connect(ve)}}function Q(K,ue){ue===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ue.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;let ue=K.near,ve=K.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),F.near=R.near=w.near=ue,F.far=R.far=w.far=ve,(O!==F.near||P!==F.far)&&(a.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,P=F.far),F.layers.mask=K.layers.mask|6,w.layers.mask=F.layers.mask&-5,R.layers.mask=F.layers.mask&-3;let Ee=K.parent,Te=F.cameras;Q(F,Ee);for(let Oe=0;Oe<Te.length;Oe++)Q(Te[Oe],Ee);F.projectionMatrix.copy(w.projectionMatrix),F.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),k(K,F,Ee)};function k(K,ue,ve){ve===null?K.matrix.copy(ue.matrixWorld):(K.matrix.copy(ve.matrixWorld),K.matrix.invert(),K.matrix.multiply(ue.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ue.projectionMatrix),K.projectionMatrixInverse.copy(ue.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ua*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(K){return x[K]};let re=null;function le(K,ue){if(h=ue.getViewerPose(l||r),u=ue,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ee=!1;ve.length!==F.cameras.length&&(F.cameras.length=0,Ee=!0);for(let ze=0;ze<ve.length;ze++){let Ye=ve[ze],Ze=null;if(p!==null)Ze=p.getViewport(Ye);else{let fe=d.getViewSubImage(f,Ye);Ze=fe.viewport,ze===0&&(e.setRenderTargetTextures(v,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(v))}let oe=D[ze];oe===void 0&&(oe=new Wt,oe.layers.enable(ze),oe.viewport=new pt,D[ze]=oe),oe.matrix.fromArray(Ye.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ye.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),ze===0&&(F.matrix.copy(oe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ee===!0&&F.cameras.push(oe)}let Te=a.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let ze=d.getDepthInformation(ve[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,a.renderState)}if(Te&&Te.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let ze=0;ze<ve.length;ze++){let Ye=ve[ze].camera;if(Ye){let Ze=x[Ye];Ze||(Ze=new Nr,x[Ye]=Ze);let oe=d.getCameraImage(Ye);Ze.sourceTexture=oe}}}}for(let ve=0;ve<S.length;ve++){let Ee=M[ve],Te=S[ve];Ee!==null&&Te!==void 0&&Te.update(Ee,ue,l||r)}re&&re(K,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),u=null}let ye=new Pp;ye.setAnimationLoop(le),this.setAnimationLoop=function(K){re=K},this.dispose=function(){}}},Jv=new tt,Vp=new ht;Vp.set(-1,0,0,0,1,0,0,0,1);function Zv(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,fd(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function a(m,x,b,_,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),d(m,x)):x.isMeshPhongMaterial?(s(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),f(m,x),x.isMeshPhysicalMaterial&&p(m,x,v)):x.isMeshMatcapMaterial?(s(m,x),u(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),y(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(r(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?c(m,x,b,_):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===rn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===rn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let b=e.get(x),_=b.envMap,v=b.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vp),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function r(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,b,_){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*b,m.scale.value=_*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,b){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===rn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let b=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function $v(i,e,t,n){let a={},s={};function r(b,_){let v=_.program;n.uniformBlockBinding(b,v,a[b.id])}function o(b,_){let v=a[b.id];v===void 0&&(u(b),v=c(b),a[b.id]=v,b.addEventListener("dispose",m));let S=_.program;n.updateUBOMapping(b,S);let M=e.render.frame;s[b.id]!==M&&(l(b),s[b.id]=M)}function c(b){let _=i.createBuffer(),v=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(b){let _=a[b.id],v=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,g=v.length;M<g;M++){let E=v[M];if(Array.isArray(E))for(let A=0,w=E.length;A<w;A++)h(E[A],M,A,S);else h(E,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,_,v,S){if(f(b,_,v,S)===!0){let M=b.__offset,g=b.value;if(Array.isArray(g)){let E=0;for(let A=0;A<g.length;A++){let w=g[A],R=y(w,!0);d(w,b.__data,E),E+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function d(b,_,v){typeof b=="number"||typeof b=="boolean"?_[v]=b:b.isMatrix3?(_[v]=b.elements[0],_[v+1]=b.elements[1],_[v+2]=b.elements[2],_[v+3]=0,_[v+4]=b.elements[3],_[v+5]=b.elements[4],_[v+6]=b.elements[5],_[v+7]=0,_[v+8]=b.elements[6],_[v+9]=b.elements[7],_[v+10]=b.elements[8],_[v+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-v),v):b.toArray(_,v)}function f(b,_,v,S){let M=b.value,g=_+"_"+v;if(Array.isArray(M)){S[g]===void 0&&(S[g]=[]);let E=S[g],A=!1;for(let w=0;w<M.length;w++)p(M[w],E,w)===!0&&(A=!0);return A}return p(M,S,g)}function p(b,_,v){if(_[v]===void 0)return typeof b=="number"||typeof b=="boolean"?_[v]=b:ArrayBuffer.isView(b)?_[v]=b.slice():_[v]=b.clone(),!0;{let S=_[v];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return _[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function u(b){let _=b.uniforms,v=0,S=16;for(let g=0,E=_.length;g<E;g++){let A=Array.isArray(_[g])?_[g]:[_[g]];for(let w=0,R=A.length;w<R;w++){let D=A[w],F=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(_[g])||Array.isArray(D.value),P=v;for(let W=0,G=F.length;W<G;W++){let Q=F[W],k=y(Q,O),re=v%S,le=re%k.boundary,ye=re+le;v+=le,ye!==0&&S-ye<k.storage&&(v+=S-ye),W===0&&(P=v),v+=k.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((v-P)/Float32Array.BYTES_PER_ELEMENT),D.__offset=P}}let M=v%S;return M>0&&(v+=S-M),b.__size=v,b.__cache={},this}function y(b,_){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):et("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let _=b.target;_.removeEventListener("dispose",m),i.deleteBuffer(a[_.id]),delete a[_.id],delete s[_.id]}function x(){for(let b in a)i.deleteBuffer(a[b]);a={},s={}}return{bind:r,update:o,dispose:x}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function e_(){return wi===null&&(wi=new ua(Qv,16,16,va,An),wi.name="DFG_LUT",wi.minFilter=Ht,wi.magFilter=Ht,wi.wrapS=kn,wi.wrapT=kn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Tl=class{constructor(e={}){let{canvas:t=Qf(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=En}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let y=p,m=new Set([Gc,Vc,Hc]),x=new Set([En,ai,zs,Ya,zc,kc]),b=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,g=[],E=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,D=null,F=null,O=null,P=null;this._outputColorSpace=Gt;let X=0,W=0,G=null,Q=-1,k=null,re=new pt,le=new pt,ye=null,K=new Ge(0),ue=0,ve=t.width,Ee=t.height,Te=1,Oe=null,ct=null,ze=new pt(0,0,ve,Ee),Ye=new pt(0,0,ve,Ee),Ze=!1,oe=new yi,fe=new mc,he=!1,be=!1,_e=new tt,We=new z,we=new pt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ke(){return G===null?Te:1}let B=n;function se(N,T){return t.getContext(N,T)}let Ae,Re,ce,Qe,Pe,De,L,I,te,ge,U,ne,ie,q,Y,V,$,C,j,ae,pe,de,Le;try{let N={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),B===null){let T="webgl2";if(B=se(T,N),B===null)throw se(T)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(N){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),lt("WebGLRenderer: "+N.message),N}function Be(){Ae=new dy(B),Ae.init(),pe=new qv(B,Ae),Re=new ey(B,Ae,e,pe),ce=new jv(B,Ae),Re.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),F=B.createFramebuffer(),O=B.createFramebuffer(),P=B.createFramebuffer(),Qe=new py(B),Pe=new Nv,De=new Xv(B,Ae,ce,Pe,Re,pe,Qe),L=new hy(w),I=new f0(B),de=new $x(B,I),te=new uy(B,I,Qe,de),ge=new gy(B,te,I,de,Qe),C=new my(B,Re,De),Y=new ty(Pe),U=new Cv(w,L,Ae,Re,de,Y),ne=new Zv(w,Pe),ie=new Lv,q=new zv(Ae),$=new Zx(w,L,ce,ge,u,c),V=new Wv(w,ge,Re),Le=new $v(B,Qe,Re,ce),j=new Qx(B,Ae,Qe),ae=new fy(B,Ae,Qe),Qe.programs=U.programs,w.capabilities=Re,w.extensions=Ae,w.properties=Pe,w.renderLists=ie,w.shadowMap=V,w.state=ce,w.info=Qe}y!==En&&(A=new xy(y,t.width,t.height,o,a,s));let me=new wd(w,B);this.xr=me,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let N=Ae.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Ae.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(N){N===void 0||N===Te||(Te=N,this.setSize(ve,Ee,!1))},this.getSize=function(N){return N.set(ve,Ee)},this.setSize=function(N,T,H=!0){if(me.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=N,Ee=T,t.width=Math.floor(N*Te),t.height=Math.floor(T*Te),H===!0&&(t.style.width=N+"px",t.style.height=T+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,N,T)},this.getDrawingBufferSize=function(N){return N.set(ve*Te,Ee*Te).floor()},this.setDrawingBufferSize=function(N,T,H){ve=N,Ee=T,Te=H,t.width=Math.floor(N*H),t.height=Math.floor(T*H),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,N,T)},this.setEffects=function(N){if(y===En){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let T=0;T<N.length;T++)if(N[T].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(re)},this.getViewport=function(N){return N.copy(ze)},this.setViewport=function(N,T,H,J){N.isVector4?ze.set(N.x,N.y,N.z,N.w):ze.set(N,T,H,J),ce.viewport(re.copy(ze).multiplyScalar(ke()).round())},this.getScissor=function(N){return N.copy(Ye)},this.setScissor=function(N,T,H,J){N.isVector4?Ye.set(N.x,N.y,N.z,N.w):Ye.set(N,T,H,J),ce.scissor(le.copy(Ye).multiplyScalar(ke()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(N){ce.setScissorTest(Ze=N)},this.setOpaqueSort=function(N){Oe=N},this.setTransparentSort=function(N){ct=N},this.getClearColor=function(N){return N.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(N=!0,T=!0,H=!0){let J=0;if(N){let Z=!1;if(G!==null){let Me=G.texture.format;Z=m.has(Me)}if(Z){let Me=G.texture.type,Ie=x.has(Me),Ue=$.getClearColor(),Ne=$.getClearAlpha(),Je=Ue.r,ot=Ue.g,gt=Ue.b;Ie?(b[0]=Je,b[1]=ot,b[2]=gt,b[3]=Ne,B.clearBufferuiv(B.COLOR,0,b)):(_[0]=Je,_[1]=ot,_[2]=gt,_[3]=Ne,B.clearBufferiv(B.COLOR,0,_))}else J|=B.COLOR_BUFFER_BIT}T&&(J|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),D=N},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),A!==null&&A.dispose(),$.dispose(),ie.dispose(),q.dispose(),De.dispose(),Pe.dispose(),L.dispose(),ge.dispose(),te.dispose(),de.dispose(),Le.dispose(),U.dispose(),me.dispose(),me.removeEventListener("sessionstart",na),me.removeEventListener("sessionend",It),Dt.stop()};function it(N){N.preventDefault(),yr("WebGLRenderer: Context Lost."),R=!0}function Se(){yr("WebGLRenderer: Context Restored."),R=!1;let N=Qe.autoReset,T=V.enabled,H=V.autoUpdate,J=V.needsUpdate,Z=V.type;Be(),Qe.autoReset=N,V.enabled=T,V.autoUpdate=H,V.needsUpdate=J,V.type=Z}function Ce(N){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function rt(N){let T=N.target;T.removeEventListener("dispose",rt),ft(T)}function ft(N){kt(N),Pe.remove(N)}function kt(N){let T=Pe.get(N).programs;T!==void 0&&(T.forEach(function(H){U.releaseProgram(H)}),(N.isShaderMaterial||N.isNodeMaterial)&&U.releaseShaderCache(N))}this.renderBufferDirect=function(N,T,H,J,Z,Me){T===null&&(T=Ke);let Ie=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ue=er(N,T,H,J,Z);ce.setMaterial(J,Ie);let Ne=H.index,Je=1;if(J.wireframe===!0){if(Ne=te.getWireframeAttribute(H),Ne===void 0)return;Je=2}let ot=H.drawRange,gt=H.attributes.position,je=ot.start*Je,at=(ot.start+ot.count)*Je;Me!==null&&(je=Math.max(je,Me.start*Je),at=Math.min(at,(Me.start+Me.count)*Je)),Ne!==null?(je=Math.max(je,0),at=Math.min(at,Ne.count)):gt!=null&&(je=Math.max(je,0),at=Math.min(at,gt.count));let At=at-je;if(At<0||At===1/0)return;de.setup(Z,J,Ue,H,Ne);let Tt,Ct=j;if(Ne!==null&&(Tt=I.get(Ne),Ct=ae,Ct.setIndex(Tt)),Z.isMesh)J.wireframe===!0?(ce.setLineWidth(J.wireframeLinewidth*ke()),Ct.setMode(B.LINES)):Ct.setMode(B.TRIANGLES);else if(Z.isLine){let Nt=J.linewidth;Nt===void 0&&(Nt=1),ce.setLineWidth(Nt*ke()),Z.isLineSegments?Ct.setMode(B.LINES):Z.isLineLoop?Ct.setMode(B.LINE_LOOP):Ct.setMode(B.LINE_STRIP)}else Z.isPoints?Ct.setMode(B.POINTS):Z.isSprite&&Ct.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Nt=Z._multiDrawStarts,Xe=Z._multiDrawCounts,nn=Z._multiDrawCount,St=Ne?I.get(Ne).bytesPerElement:1,fi=Pe.get(J).currentProgram.getUniforms();for(let Qt=0;Qt<nn;Qt++)fi.setValue(B,"_gl_DrawID",Qt),Ct.render(Nt[Qt]/St,Xe[Qt])}else if(Z.isInstancedMesh)Ct.renderInstances(je,At,Z.count);else if(H.isInstancedBufferGeometry){let Nt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Xe=Math.min(H.instanceCount,Nt);Ct.renderInstances(je,At,Xe)}else Ct.render(je,At)};function Kn(N,T,H,J){D!==null&&N.isNodeMaterial&&D.setObject(J,N),he===!0&&Y.setState(N,H,!1),N.transparent===!0&&N.side===Ut&&N.forceSinglePass===!1?(N.side=rn,N.needsUpdate=!0,ui(N,T,J),N.side=Si,N.needsUpdate=!0,ui(N,T,J),N.side=Ut):ui(N,T,J)}this.compile=function(N,T,H=null){H===null&&(H=N),D!==null&&D.renderStart(N,T,H),M=q.get(H),M.init(T),E.push(M),H.traverseVisible(function(Z){Z.isLight&&Z.layers.test(T.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),N!==H&&N.traverseVisible(function(Z){Z.isLight&&Z.layers.test(T.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),be=this.localClippingEnabled,he=Y.init(this.clippingPlanes,be),he===!0&&Y.setGlobalState(this.clippingPlanes,T),D!==null&&V.render(M.state.shadowsArray,H,T);let J=new Set;return N.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Me=Z.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){let Ue=Me[Ie];Kn(Ue,H,T,Z),J.add(Ue)}else Kn(Me,H,T,Z),J.add(Me)}),M=E.pop(),D!==null&&D.renderEnd(),J},this.compileAsync=function(N,T,H=null){let J=this.compile(N,T,H);return new Promise(Z=>{function Me(){if(J.forEach(function(Ie){let Ne=Pe.get(Ie).currentProgram;(Ne===void 0||Ne.isReady())&&J.delete(Ie)}),J.size===0){Z(N);return}setTimeout(Me,10)}Ae.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ta=null;function li(N){ta&&ta(N)}function na(){Dt.stop()}function It(){Dt.start()}let Dt=new Pp;Dt.setAnimationLoop(li),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(N){ta=N,me.setAnimationLoop(N),N===null?Dt.stop():Dt.start()},me.addEventListener("sessionstart",na),me.addEventListener("sessionend",It),this.render=function(N,T){if(T!==void 0&&T.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(N,T);let H=me.enabled===!0&&me.isPresenting===!0,J=A!==null&&(G===null||H)&&A.begin(w,G);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(T),T=me.getCamera()),N.isScene===!0&&N.onBeforeRender(w,N,T,G),M=q.get(N,E.length),M.init(T),M.state.textureUnits=De.getTextureUnits(),E.push(M),_e.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera?fe.setFromArrayCamera(T):oe.setFromProjectionMatrix(_e,Hn,T.reversedDepth),be=this.localClippingEnabled,he=Y.init(this.clippingPlanes,be),S=ie.get(N,g.length),S.init(),g.push(S),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Ie=w.xr.getDepthSensingMesh();Ie!==null&&Jn(Ie,T,-1/0,w.sortObjects)}Jn(N,T,0,w.sortObjects),S.finish(),D!==null&&D.updateLights(M.state.lightsArray),w.sortObjects===!0&&S.sort(Oe,ct),ee=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ee&&$.addToRenderList(S,N),this.info.autoReset===!0&&this.info.reset(),he===!0&&Y.beginShadows();let Z=M.state.shadowsArray;if(V.render(Z,N,T),he===!0&&Y.endShadows(),(J&&A.hasRenderPass())===!1){let Ie=S.opaque,Ue=S.transmissive;if(M.setupLights(),T.isArrayCamera){let Ne=T.cameras;if(Ue.length>0)for(let Je=0,ot=Ne.length;Je<ot;Je++){let gt=Ne[Je];di(Ie,Ue,N,gt)}ee&&$.render(N);for(let Je=0,ot=Ne.length;Je<ot;Je++){let gt=Ne[Je];hi(S,N,gt,gt.viewport)}}else Ue.length>0&&di(Ie,Ue,N,T),ee&&$.render(N),hi(S,N,T)}G!==null&&W===0&&(De.updateMultisampleRenderTarget(G),De.updateRenderTargetMipmap(G)),J&&A.end(w),N.isScene===!0&&N.onAfterRender(w,N,T),de.resetDefaultState(),Q=-1,k=null,E.pop(),E.length>0?(M=E[E.length-1],De.setTextureUnits(M.state.textureUnits),he===!0&&Y.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,D!==null&&D.renderEnd()};function Jn(N,T,H,J){if(N.visible===!1)return;if(N.layers.test(T.layers)){if(N.isGroup)H=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(T);else if(N.isLight)M.pushLight(N),N.castShadow&&M.pushShadow(N);else if(N.isSprite){let Ie=T.isArrayCamera?fe:oe;if(!N.frustumCulled||N.intersectsFrustum(Ie)){J&&we.setFromMatrixPosition(N.matrixWorld).applyMatrix4(_e);let Ue=ge.update(N),Ne=N.material;Ne.visible&&S.push(N,Ue,Ne,H,we.z,null,T)}}else if(N.isMesh||N.isLine||N.isPoints){let Ie=T.isArrayCamera?fe:oe;if(!N.frustumCulled||N.intersectsFrustum(Ie)){let Ue=ge.update(N),Ne=N.material;if(J&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),we.copy(N.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),we.copy(Ue.boundingSphere.center)),we.applyMatrix4(N.matrixWorld).applyMatrix4(_e)),Array.isArray(Ne)){let Je=Ue.groups;for(let ot=0,gt=Je.length;ot<gt;ot++){let je=Je[ot],at=Ne[je.materialIndex];at&&at.visible&&S.push(N,Ue,at,H,we.z,je,T)}}else Ne.visible&&S.push(N,Ue,Ne,H,we.z,null,T)}}}let Me=N.children;for(let Ie=0,Ue=Me.length;Ie<Ue;Ie++)Jn(Me[Ie],T,H,J)}function hi(N,T,H,J){let{opaque:Z,transmissive:Me,transparent:Ie}=N;M.setupLightsView(H),he===!0&&Y.setGlobalState(w.clippingPlanes,H),J&&ce.viewport(re.copy(J)),Z.length>0&&Bn(Z,T,H),Me.length>0&&Bn(Me,T,H),Ie.length>0&&Bn(Ie,T,H),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function di(N,T,H,J){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[J.id]===void 0){let je=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[J.id]=new bn(1,1,{generateMipmaps:!0,type:je?An:En,minFilter:Ai,samples:Math.max(4,Re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Me=M.state.transmissionRenderTarget[J.id],Ie=J.viewport||re;Me.setSize(Ie.z*w.transmissionResolutionScale,Ie.w*w.transmissionResolutionScale);let Ue=w.getRenderTarget(),Ne=w.getActiveCubeFace(),Je=w.getActiveMipmapLevel();w.setRenderTarget(Me),w.getClearColor(K),ue=w.getClearAlpha(),ue<1&&w.setClearColor(16777215,.5),w.clear(),ee&&$.render(H);let ot=w.toneMapping;w.toneMapping=Ei;let gt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),M.setupLightsView(J),he===!0&&Y.setGlobalState(w.clippingPlanes,J),Bn(N,H,J),De.updateMultisampleRenderTarget(Me),De.updateRenderTargetMipmap(Me),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let at=0,At=T.length;at<At;at++){let Tt=T[at],{object:Ct,geometry:Nt,material:Xe,group:nn}=Tt;if(Xe.side===Ut&&Ct.layers.test(J.layers)){let St=Xe.side;Xe.side=rn,Xe.needsUpdate=!0,ia(Ct,H,J,Nt,Xe,nn),Xe.side=St,Xe.needsUpdate=!0,je=!0}}je===!0&&(De.updateMultisampleRenderTarget(Me),De.updateRenderTargetMipmap(Me))}w.setRenderTarget(Ue,Ne,Je),w.setClearColor(K,ue),gt!==void 0&&(J.viewport=gt),w.toneMapping=ot}function Bn(N,T,H){let J=T.isScene===!0?T.overrideMaterial:null;for(let Z=0,Me=N.length;Z<Me;Z++){let Ie=N[Z],{object:Ue,geometry:Ne,group:Je}=Ie,ot=Ie.material;ot.allowOverride===!0&&J!==null&&(ot=J),Ue.layers.test(H.layers)&&ia(Ue,T,H,Ne,ot,Je)}}function ia(N,T,H,J,Z,Me){D!==null&&Z.isNodeMaterial&&D.setObject(N,Z),N.onBeforeRender(w,T,H,J,Z,Me),N.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Z.onBeforeRender(w,T,H,J,N,Me),Z.transparent===!0&&Z.side===Ut&&Z.forceSinglePass===!1?(Z.side=rn,Z.needsUpdate=!0,w.renderBufferDirect(H,T,J,Z,N,Me),Z.side=Si,Z.needsUpdate=!0,w.renderBufferDirect(H,T,J,Z,N,Me),Z.side=Ut):w.renderBufferDirect(H,T,J,Z,N,Me),N.onAfterRender(w,T,H,J,Z,Me)}function So(N){let T=0;for(let H of N)H.texture!==null&&T++;return T}function ui(N,T,H){T.isScene!==!0&&(T=Ke);let J=Pe.get(N),Z=M.state.lights,Me=M.state.shadowsArray,Ie=Z.state.version,Ue=U.getParameters(N,Z.state,Me,T,H,M.state.lightProbeGridArray),Ne=U.getProgramCacheKey(Ue),Je=J.programs;J.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?T.environment:null,J.fog=T.fog;let ot=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;J.envMap=L.get(N.envMap||J.environment,ot),J.envMapRotation=J.environment!==null&&N.envMap===null?T.environmentRotation:N.envMapRotation,Je===void 0&&(N.addEventListener("dispose",rt),Je=new Map,J.programs=Je,J.programVariants=new Map);let gt=Je.get(Ne);if(gt!==void 0){if(J.currentProgram===gt&&J.lightsStateVersion===Ie)return Qs(N,Ue),gt}else Ue.uniforms=U.getUniforms(N),D!==null&&N.isNodeMaterial&&D.build(N,H,Ue),N.onBeforeCompile(Ue,w),gt=U.acquireProgram(Ue,Ne),Je.set(Ne,gt),J.uniforms=Ue.uniforms;let je=J.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(je.clippingPlanes=Y.uniform),Qs(N,Ue),J.needsLights=Kl(N),J.lightsStateVersion=Ie,J.needsLights&&(je.ambientLightColor.value=Z.state.ambient,je.sunLights.value=Z.state.sun,je.sunLightShadows.value=Z.state.sunShadow,je.directionalLights.value=Z.state.directional,je.directionalLightShadows.value=Z.state.directionalShadow,je.spotLights.value=Z.state.spot,je.spotLightShadows.value=Z.state.spotShadow,je.rectAreaLights.value=Z.state.rectArea,je.ltc_1.value=Z.state.rectAreaLTC1,je.ltc_2.value=Z.state.rectAreaLTC2,je.pointLights.value=Z.state.point,je.pointLightShadows.value=Z.state.pointShadow,je.hemisphereLights.value=Z.state.hemi,je.sunShadowMatrix.value=Z.state.sunShadowMatrix,je.sunShadowCascade.value=Z.state.sunShadowCascade,je.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,je.spotLightMatrix.value=Z.state.spotLightMatrix,je.spotLightMap.value=Z.state.spotLightMap,je.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.numLightProbeGrids=So(M.state.lightProbeGridArray),J.currentProgram=gt,J.uniformsList=null,gt}function Yl(N,T,H,J,Z){let Me=Pe.get(N),Ie=Me.currentProgram.id+","+J+","+Z,Ue=Me.programVariants.get(Ie);return Ue===void 0?(Ue=ui(N,T,H),Me.programVariants.set(Ie,Ue)):(Me.currentProgram=Ue,Me.uniformsList=null,Me.outputColorSpace=J,Me.toneMapping=Z),Ue}function Ea(N){if(N.uniformsList===null){let T=N.currentProgram.getUniforms();N.uniformsList=Vs.seqWithValue(T.seq,N.uniforms)}return N.uniformsList}function Qs(N,T){let H=Pe.get(N);H.outputColorSpace=T.outputColorSpace,H.batching=T.batching,H.batchingColor=T.batchingColor,H.instancing=T.instancing,H.instancingColor=T.instancingColor,H.instancingMorph=T.instancingMorph,H.skinning=T.skinning,H.morphTargets=T.morphTargets,H.morphNormals=T.morphNormals,H.morphColors=T.morphColors,H.morphTargetsCount=T.morphTargetsCount,H.numClippingPlanes=T.numClippingPlanes,H.numIntersection=T.numClipIntersection,H.vertexAlphas=T.vertexAlphas,H.vertexTangents=T.vertexTangents,H.toneMapping=T.toneMapping}function er(N,T,H,J,Z){T.isScene!==!0&&(T=Ke),De.resetTextureUnits();let Me=T.fog,Ie=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?T.environment:null,Ue=G===null?w.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:bt.workingColorSpace,Ne=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Je=L.get(J.envMap||Ie,Ne),ot=J.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,gt=!!H.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),je=!!H.morphAttributes.position,at=!!H.morphAttributes.normal,At=!!H.morphAttributes.color,Tt=Ei;J.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Tt=w.toneMapping);let Ct=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Nt=Ct!==void 0?Ct.length:0,Xe=Pe.get(J),nn=M.state.lights;if(he===!0&&(be===!0||N!==k)){let Et=N===k&&J.id===Q;Y.setState(J,N,Et)}let St=!1,fi=!1;J.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==nn.state.version||Z.isBatchedMesh&&Xe.batching===!1||!Z.isBatchedMesh&&Xe.batching===!0||Z.isBatchedMesh&&Xe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Xe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Xe.instancing===!1||!Z.isInstancedMesh&&Xe.instancing===!0||Z.isSkinnedMesh&&Xe.skinning===!1||!Z.isSkinnedMesh&&Xe.skinning===!0||Z.isInstancedMesh&&Xe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Xe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Xe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Xe.instancingMorph===!1&&Z.morphTexture!==null||Xe.envMap!==Je||J.fog===!0&&Xe.fog!==Me||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Y.numPlanes||Xe.numIntersection!==Y.numIntersection)||Xe.vertexAlphas!==ot||Xe.vertexTangents!==gt||Xe.morphTargets!==je||Xe.morphNormals!==at||Xe.morphColors!==At||Xe.morphTargetsCount!==Nt||Xe.numLightProbeGrids!==So(M.state.lightProbeGridArray)?St=!0:(Xe.outputColorSpace!==Ue||Xe.toneMapping!==Tt)&&(fi=!0):(St=!0,Xe.__version=J.version);let Qt=Xe.currentProgram;(St===!0||fi===!0)&&(Qt=fi===!0?Yl(J,T,Z,Ue,Tt):ui(J,T,Z),D&&J.isNodeMaterial&&D.onUpdateProgram(J,Qt,Xe));let aa=!1,wn=!1,Fe=!1,qe=Qt.getUniforms(),dt=Xe.uniforms;if(ce.useProgram(Qt.program)&&(aa=!0,wn=!0,Fe=!0),J.id!==Q&&(Q=J.id,wn=!0),aa||k!==N){ce.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),qe.setValue(B,"projectionMatrix",N.projectionMatrix),qe.setValue(B,"viewMatrix",N.matrixWorldInverse);let Vt=qe.map.cameraPosition;Vt!==void 0&&Vt.setValue(B,We.setFromMatrixPosition(N.matrixWorld)),Re.logarithmicDepthBuffer&&qe.setValue(B,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&qe.setValue(B,"isOrthographic",N.isOrthographicCamera===!0),k!==N&&(k=N,wn=!0,Fe=!0)}if(Xe.needsLights&&(nn.state.sunShadowMap.length>0&&qe.setValue(B,"sunShadowMap",nn.state.sunShadowMap,De),nn.state.directionalShadowMap.length>0&&qe.setValue(B,"directionalShadowMap",nn.state.directionalShadowMap,De),nn.state.spotShadowMap.length>0&&qe.setValue(B,"spotShadowMap",nn.state.spotShadowMap,De),nn.state.pointShadowMap.length>0&&qe.setValue(B,"pointShadowMap",nn.state.pointShadowMap,De)),Z.isSkinnedMesh){qe.setOptional(B,Z,"bindMatrix"),qe.setOptional(B,Z,"bindMatrixInverse");let Et=Z.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),qe.setValue(B,"boneTexture",Et.boneTexture,De))}Z.isBatchedMesh&&(qe.setOptional(B,Z,"batchingTexture"),qe.setValue(B,"batchingTexture",Z._matricesTexture,De),qe.setOptional(B,Z,"batchingIdTexture"),qe.setValue(B,"batchingIdTexture",Z._indirectTexture,De),qe.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&qe.setValue(B,"batchingColorTexture",Z._colorsTexture,De));let an=H.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&C.update(Z,H,Qt),(wn||Xe.receiveShadow!==Z.receiveShadow)&&(Xe.receiveShadow=Z.receiveShadow,qe.setValue(B,"receiveShadow",Z.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&T.environment!==null&&(dt.envMapIntensity.value=T.environmentIntensity),dt.dfgLUT!==void 0&&(dt.dfgLUT.value=e_()),wn){if(qe.setValue(B,"toneMappingExposure",w.toneMappingExposure),Xe.needsLights&&Eo(dt,Fe),Me&&J.fog===!0&&ne.refreshFogUniforms(dt,Me),ne.refreshMaterialUniforms(dt,J,Te,Ee,M.state.transmissionRenderTarget[N.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Et=v,Vt=0;for(let Rn of M.state.lightProbeGridArray)Rn.texture!==null&&(Et.textures[Vt]=Rn.texture,Et.min[Vt]=Rn.boundingBox.min,Et.max[Vt]=Rn.boundingBox.max,Et.resolution[Vt]=Rn.resolution,Et.intensity[Vt]=Rn.intensity,Vt++);for(let Rn in Et)Et[Rn].length=Vt;dt.probesSH.value=Et.textures,dt.probesMin.value=Et.min,dt.probesMax.value=Et.max,dt.probesResolution.value=Et.resolution,dt.probesIntensity.value=Et.intensity}Vs.upload(B,Ea(Xe),dt,De)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Vs.upload(B,Ea(Xe),dt,De),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&qe.setValue(B,"center",Z.center),qe.setValue(B,"modelViewMatrix",Z.modelViewMatrix),qe.setValue(B,"normalMatrix",Z.normalMatrix),qe.setValue(B,"modelMatrix",Z.matrixWorld),J.uniformsGroups!==void 0){let Et=J.uniformsGroups;for(let Vt=0,Rn=Et.length;Vt<Rn;Vt++){let vu=Et[Vt];Le.update(vu,Qt),Le.bind(vu,Qt)}}return Qt}function Eo(N,T){N.ambientLightColor.needsUpdate=T,N.sunLights.needsUpdate=T,N.sunLightShadows.needsUpdate=T,N.directionalLights.needsUpdate=T,N.directionalLightShadows.needsUpdate=T,N.pointLights.needsUpdate=T,N.pointLightShadows.needsUpdate=T,N.spotLights.needsUpdate=T,N.spotLightShadows.needsUpdate=T,N.rectAreaLights.needsUpdate=T,N.hemisphereLights.needsUpdate=T}function Kl(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(N,T,H){let J=Pe.get(N);J.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Pe.get(N.texture).__webglTexture=T,Pe.get(N.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:H,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,T){let H=Pe.get(N);H.__webglFramebuffer=T,H.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(N,T=0,H=0){G=N,X=T,W=H;let J=null,Z=!1,Me=!1;if(N){let Ue=Pe.get(N);if(Ue.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(B.FRAMEBUFFER,Ue.__webglFramebuffer),re.copy(N.viewport),le.copy(N.scissor),ye=N.scissorTest,ce.viewport(re),ce.scissor(le),ce.setScissorTest(ye),Q=-1;return}else if(Ue.__webglFramebuffer===void 0)De.setupRenderTarget(N);else if(Ue.__hasExternalTextures)De.rebindTextures(N,Pe.get(N.texture).__webglTexture,Pe.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ot=N.depthTexture;if(Ue.__boundDepthTexture!==ot){if(ot!==null&&Pe.has(ot)&&(N.width!==ot.image.width||N.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(N)}}let Ne=N.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Me=!0);let Je=Pe.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Je[T])?J=Je[T][H]:J=Je[T],Z=!0):N.samples>0&&De.useMultisampledRTT(N)===!1?J=Pe.get(N).__webglMultisampledFramebuffer:Array.isArray(Je)?J=Je[H]:J=Je,re.copy(N.viewport),le.copy(N.scissor),ye=N.scissorTest}else re.copy(ze).multiplyScalar(Te).round(),le.copy(Ye).multiplyScalar(Te).round(),ye=Ze;if(H!==0&&(J=F),ce.bindFramebuffer(B.FRAMEBUFFER,J)&&ce.drawBuffers(N,J),ce.viewport(re),ce.scissor(le),ce.setScissorTest(ye),Z){let Ue=Pe.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+T,Ue.__webglTexture,H)}else if(Me){let Ue=T;for(let Ne=0;Ne<N.textures.length;Ne++){let Je=Pe.get(N.textures[Ne]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ne,Je.__webglTexture,H,Ue)}}else if(N!==null&&H!==0){let Ue=Pe.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ue.__webglTexture,H)}Q=-1};function tr(N){let T=Pe.get(N);return(T.__readFormat!==N.format||T.__readType!==N.type)&&(T.__readFormat=N.format,T.__readType=N.type,T.__formatReadable=Re.textureFormatReadable(N.format),T.__typeReadable=Re.textureTypeReadable(N.type)),T}this.readRenderTargetPixels=function(N,T,H,J,Z,Me,Ie,Ue=0){if(!(N&&N.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Pe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Je=ce.getBoundFramebuffer(B.READ_FRAMEBUFFER);ce.bindFramebuffer(B.READ_FRAMEBUFFER,Ne);try{let ot=N.textures[Ue],gt=ot.format,je=ot.type;N.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ue);let at=tr(ot);if(at.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=N.width-J&&H>=0&&H<=N.height-Z&&B.readPixels(T,H,J,Z,pe.convert(gt),pe.convert(je),Me)}finally{ce.bindFramebuffer(B.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(N,T,H,J,Z,Me,Ie,Ue=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Pe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(T>=0&&T<=N.width-J&&H>=0&&H<=N.height-Z){let Je=ce.getBoundFramebuffer(B.READ_FRAMEBUFFER);ce.bindFramebuffer(B.READ_FRAMEBUFFER,Ne);let ot=N.textures[Ue],gt=ot.format,je=ot.type;N.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ue);let at=tr(ot);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,At),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(T,H,J,Z,pe.convert(gt),pe.convert(je),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(B.READ_FRAMEBUFFER,Je);let Tt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await tp(B,Tt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,At),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(At),B.deleteSync(Tt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,T=null,H=0){let J=Math.pow(2,-H),Z=Math.floor(N.image.width*J),Me=Math.floor(N.image.height*J),Ie=T!==null?T.x:0,Ue=T!==null?T.y:0;De.setTexture2D(N,0),ce.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,H,0,0,Ie,Ue,Z,Me),ce.unbindTexture()},this.copyTextureToTexture=function(N,T,H=null,J=null,Z=0,Me=0){let Ie,Ue,Ne,Je,ot,gt,je,at,At,Tt=N.isCompressedTexture?N.mipmaps[Me]:N.image;if(H!==null)Ie=H.max.x-H.min.x,Ue=H.max.y-H.min.y,Ne=H.isBox3?H.max.z-H.min.z:1,Je=H.min.x,ot=H.min.y,gt=H.isBox3?H.min.z:0;else{let qe=Math.pow(2,-Z);Ie=Math.floor(N.width*qe),Ue=Math.floor(N.height*qe),N.isDataArrayTexture?Ne=Tt.depth:N.isData3DTexture?Ne=Math.floor(Tt.depth*qe):Ne=1,Je=0,ot=0,gt=0}J!==null?(je=J.x,at=J.y,At=J.z):(je=0,at=0,At=0);let Ct=pe.convert(T.format),Nt=pe.convert(T.type),Xe;T.isData3DTexture?(De.setTexture3D(T,0),Xe=B.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(De.setTexture2DArray(T,0),Xe=B.TEXTURE_2D_ARRAY):(De.setTexture2D(T,0),Xe=B.TEXTURE_2D),ce.activeTexture(B.TEXTURE0),ce.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,T.flipY),ce.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),ce.pixelStorei(B.UNPACK_ALIGNMENT,T.unpackAlignment);let nn=ce.getParameter(B.UNPACK_ROW_LENGTH),St=ce.getParameter(B.UNPACK_IMAGE_HEIGHT),fi=ce.getParameter(B.UNPACK_SKIP_PIXELS),Qt=ce.getParameter(B.UNPACK_SKIP_ROWS),aa=ce.getParameter(B.UNPACK_SKIP_IMAGES);ce.pixelStorei(B.UNPACK_ROW_LENGTH,Tt.width),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tt.height),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,Je),ce.pixelStorei(B.UNPACK_SKIP_ROWS,ot),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,gt);let wn=N.isDataArrayTexture||N.isData3DTexture,Fe=T.isDataArrayTexture||T.isData3DTexture;if(N.isDepthTexture){let qe=Pe.get(N),dt=Pe.get(T),an=Pe.get(qe.__renderTarget),Et=Pe.get(dt.__renderTarget);ce.bindFramebuffer(B.READ_FRAMEBUFFER,an.__webglFramebuffer),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Vt=0;Vt<Ne;Vt++)wn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.get(N).__webglTexture,Z,gt+Vt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.get(T).__webglTexture,Me,At+Vt)),B.blitFramebuffer(Je,ot,Je+Ie,ot+Ue,je,at,je+Ie,at+Ue,B.DEPTH_BUFFER_BIT,B.NEAREST);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||N.isRenderTargetTexture||Pe.has(N)){let qe=Pe.get(N),dt=Pe.get(T);ce.bindFramebuffer(B.READ_FRAMEBUFFER,O),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,P);for(let an=0;an<Ne;an++)wn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.__webglTexture,Z,gt+an):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qe.__webglTexture,Z),Fe?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dt.__webglTexture,Me,At+an):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dt.__webglTexture,Me),Z!==0?B.blitFramebuffer(Je,ot,Je+Ie,ot+Ue,je,at,je+Ie,at+Ue,B.COLOR_BUFFER_BIT,B.NEAREST):Fe?B.copyTexSubImage3D(Xe,Me,je,at,At+an,Je,ot,Ie,Ue):B.copyTexSubImage2D(Xe,Me,je,at,Je,ot,Ie,Ue);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Fe?N.isDataTexture||N.isData3DTexture?B.texSubImage3D(Xe,Me,je,at,At,Ie,Ue,Ne,Ct,Nt,Tt.data):T.isCompressedArrayTexture?B.compressedTexSubImage3D(Xe,Me,je,at,At,Tt.width,Tt.height,Ne,Ct,Tt.data):B.texSubImage3D(Xe,Me,je,at,At,Ie,Ue,Ne,Ct,Nt,Tt):N.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,je,at,Ie,Ue,Ct,Nt,Tt.data):N.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,je,at,Tt.width,Tt.height,Ct,Tt.data):B.texSubImage2D(B.TEXTURE_2D,Me,je,at,Ie,Ue,Ct,Nt,Tt);ce.pixelStorei(B.UNPACK_ROW_LENGTH,nn),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,St),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,fi),ce.pixelStorei(B.UNPACK_SKIP_ROWS,Qt),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,aa),Me===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0&&B.generateMipmap(Xe),ce.unbindTexture()},this.initRenderTarget=function(N){Pe.get(N).__webglFramebuffer===void 0&&De.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?De.setTextureCube(N,0):N.isData3DTexture?De.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?De.setTexture2DArray(N,0):De.setTexture2D(N,0),ce.unbindTexture()},this.resetState=function(){X=0,W=0,G=null,ce.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var nt=(...i)=>new z(...i),mo=nt(0,1,0),ri=$t.clamp,Ji=$t.smoothstep,Il={value:Array.from({length:5},()=>new z)};function Gp(i){let e=null;if(i.traverse(U=>{e??=U.userData.fisica}),!e)return null;i.updateMatrixWorld(!0);let t=U=>i.getObjectByName(U),n=new Map,a=U=>(n.has(U)||n.set(U,{b:t(U),p:nt(),q:new yt,p0:nt(),q0:new yt,pm:nt(),qm:new yt}),n.get(U)),s=nt(),r=Math.cos(26*Math.PI/180),o=Math.sin(26*Math.PI/180),c={cuerpo:!0,ropa:!0,pelo:!0},l=new yt,h=nt(),d=nt(),f=nt(),p=nt(),u=nt(),y=new yt,m=new yt,x=new yt,b=nt(),_=[...e.blando.map(([U,ne,ie,q])=>({g:"cuerpo",n:U,om:ne,ze:ie,hi:q,lo:q,ci:e.inercia,cp:.05,ej:[nt(1,0,0),nt(0,1,0),nt(0,0,1)],lim:14})),...e.tela.map(([U,ne,ie,q,Y,V,$,C],j)=>{let ae=nt(...ne).normalize(),pe=nt().crossVectors(mo,ae).normalize(),de=nt().crossVectors(ae,pe);return{g:"ropa",n:U,om:ie,ze:q,hi:[$[1],$[2],$[3]],lo:[$[0],$[2],$[3]],ci:Y,cp:V,ai:C,ej:[ae,pe,de],lim:16,i:j,hem:U.includes("Hem")}})];_.forEach(U=>{U.b=t(U.n),U.q=U.b.position.clone(),U.f=a(U.b.parent.name),U.x=[0,0,0],U.v=[0,0,0],U.a=nt(),U.vf=nt(),U.ac=nt(),U.F=[0,0,0],U.o=nt(),U.fin=nt()});let v=_.filter(U=>U.g==="ropa");v.forEach(U=>{let ne=U.n.slice(0,-1),ie=+U.n.slice(-1),q=v.filter(Y=>Y.hem&&Y.n.slice(0,-1)===ne);U.ve=U.hem?ne!=="JacketHem"?[q[(ie+q.length-2)%q.length],q[ie%q.length]]:[q[ie-2],q[ie]].filter(Boolean):[]});let S=v.filter(U=>U.hem&&U.n[0]==="F");S.forEach(U=>U.y0=U.b.getWorldPosition(nt()).y);let M=["LeftUpLeg","RightUpLeg"].map(t),g=$t.DEG2RAD,E=[.45,.7,.5,.75,.5,.7,.45,.75],A=[-.05,-.02,-.04,-.04,-.02,-.05],w=[.165,.125,.012,.012,.125,.165],R=3,D=e.cadenas.map(([U,ne,ie,q,Y,V,$])=>{let C=ie.map(ft=>nt(...ft)),j=C.length-1,ae=ne==="Head";for(;C.length<R+1;)C.push(C.at(-1).clone().addScaledVector(C[j].clone().sub(C[j-1]),.5));let pe=a(ne),de=a(ae?"Spine2":"RightUpLeg"),Le=nt(...e.base[ne]),Be=nt(...e.base[ae?"Spine2":"RightUpLeg"]),me=ae?[0,-14*e.S]:[-56*e.S,-10*e.S],it=[],Se=[],Ce=[],rt=[];for(let ft=0;ft<R;ft++){let kt=C[ft+1].clone().sub(C[ft]);Se.push(kt.length()),it.push(kt.normalize()),Ce.push(Math.hypot(C[ft+1].x-me[0],C[ft+1].z-me[1])-(ae?3.5:1.5)*e.S),rt.push(nt(C[ft+1].x-me[0],0,C[ft+1].z-me[1]).normalize())}return{n:U,f:pe,tp:de,bt:Be,ce:me,dr:it,L:Se,rad:Ce,fue:rt,real:j,pelo:ae,om:q,ze:Y,gr:V,cm:Math.cos($*g),sm:Math.sin($*g),an:C[0].clone().sub(Le),b:Array.from({length:j},(ft,kt)=>t(U+(kt+1))),p:[nt(),nt(),nt()],v:[nt(),nt(),nt()],a0:nt(),va:nt(),ac:nt(),RR:[nt(),nt(),nt()]}}),F=e.cabeza,O=1072,P=(U,ne)=>{let ie=ri((U-100)/10,0,15.999),q=ri((ne+40)/10,0,11.999),Y=Math.floor(ie),V=Math.floor(q),$=ie-Y,C=q-V;return(F[Y][V]*(1-C)+F[Y][V+1]*C)*(1-$)+(F[Y+1][V]*(1-C)+F[Y+1][V+1]*C)*$},X=nt(...e.base.Head);D.filter(U=>U.pelo).forEach(U=>{let ne=U.an.clone().add(X);U.sg=U.n.includes("Back")?0:Math.sign(ne.x),U.rn=[],U.ma=[];for(let ie=0;ie<R;ie++){ne.addScaledVector(U.dr[ie],U.L[ie]);let q=ne.x/e.S,Y=O-ne.y/e.S,V=ne.z/e.S,$=U.n.includes("Front")?0:Math.hypot(q,V+14)-2;U.rn.push($),U.ma.push(ri(Math.abs(q)-P(Y,V-10)-.5,2,$?26:10))}});let W=(U,ne,ie,q)=>{for(let Y=0;Y<2;Y++){x.copy(U.f.qm).invert(),ie.sub(U.f.pm).applyQuaternion(x).add(X);let V=O-ie.y/e.S,$=ie.x/e.S,C=ie.z/e.S;U.sg&&($=U.sg*Math.max(U.sg*$,P(V,C-10)+U.ma[ne]));let j=Math.max(U.rn[ne]*(1-Ji(V,230,256))/Math.max(Math.hypot($,C+14),1e-6),1);ie.x=$*j*e.S,ie.z=((C+14)*j-14)*e.S,ie.sub(X).applyQuaternion(U.f.qm).add(U.f.pm).sub(q).normalize().multiplyScalar(U.L[ne]).add(q)}},G=e.ropa,[Q,k,re]=G.n,le=U=>Int8Array.from(atob(G[U]),ne=>ne.charCodeAt(0)<<24>>24),ye=Object.fromEntries(["calle","deporte","urbano","vestido"].filter(U=>G[U]).map(U=>[U,le(U)])),K=nt(...e.base.Spine2),ue=nt(),ve=nt(),Ee=nt(),Te=nt(),Oe="calle",ct=(U,ne,ie,q)=>{let Y=ri((ne-G.o[0])/G.h,0,Q-1.001),V=ri((ie-G.o[1])/G.h,0,k-1.001),$=ri((q-G.o[2])/G.h,0,re-1.001),C=Y|0,j=V|0,ae=$|0,pe=Y-C,de=V-j,Le=$-ae,Be=(C*k+j)*re+ae,me=k*re,it=Se=>U[Se]*(1-Le)+U[Se+1]*Le;return((it(Be)*(1-de)+it(Be+re)*de)*(1-pe)+(it(Be+me)*(1-de)+it(Be+me+re)*de)*pe)/4},ze=[1,-1].map(U=>{let ne=U>0?"LeftShoulder":"RightShoulder";return{s:U,f:a(ne),b:nt(...e.base[ne])}}),Ye=nt(),Ze=new yt,oe=nt(),fe=(U,ne)=>{Ye.copy(U);for(let ie of ze){let q=.85*Ji(Ye.x*ie.s,16,66)*(1-Ji(Ye.y,296,350));q<=0||(oe.set(U.x*e.S,(O-U.y)*e.S,U.z*e.S).sub(K).applyQuaternion(ne.qm).add(ne.pm).sub(ie.f.pm).applyQuaternion(Ze.copy(ie.f.qm).invert()).add(ie.b),_e(oe,oe),Ye.lerp(oe,q))}return Ye},he=(U,ne,ie,q,Y)=>{let V=fe(ne,Y),$=ct(U,V.x,V.y,V.z);return $>=ie?0:(ue.set(ct(U,V.x+4,V.y,V.z)-ct(U,V.x-4,V.y,V.z),ct(U,V.x,V.y+4,V.z)-ct(U,V.x,V.y-4,V.z),ct(U,V.x,V.y,V.z+4)-ct(U,V.x,V.y,V.z-4)).normalize().multiplyScalar(Math.min(ie-$,12)*q),1)},be=[0,0,.24],_e=(U,ne)=>ne.set(U.x/e.S,O-U.y/e.S,U.z/e.S);D.filter(U=>U.pelo).forEach(U=>{let ne=U.n.includes("Front")?17:14;U.me={};for(let ie in ye){let q=U.an.clone().add(X),Y=q.clone();U.me[ie]=[];for(let V=0;V<R;V++){Y.addScaledVector(U.dr[V],U.L[V]);let $=C=>(_e(C,ve),Math.min(ct(ye[ie],ve.x,ve.y,ve.z)+10,ne));U.me[ie].push([$(Y.clone().addScaledVector(Y.clone().sub(q),be[V])),$(q.clone().add(Y).multiplyScalar(.5))]),q.copy(Y)}}});let We=nt(),we=(U,ne,ie,q)=>{let Y=ye[Oe];if(!Y)return;let V=U.me[Oe][ne];for(let $=0;$<3;$++){x.copy(U.tp.qm).invert(),_e(Ee.copy(ie).sub(U.tp.pm).applyQuaternion(x).add(K),Ee),_e(Te.copy(q).sub(U.tp.pm).applyQuaternion(x).add(K),Te);let C=0;if(he(Y,We.copy(Ee).sub(Te).multiplyScalar(be[ne]).add(Ee),V[0],1,U.tp)&&(Ee.add(ue),C=1),ve.copy(Ee).add(Te).multiplyScalar(.5),he(Y,ve,V[1],1.6,U.tp)&&(Ee.add(ue),C=1),!C)return;ie.set(Ee.x*e.S,(O-Ee.y)*e.S,Ee.z*e.S).sub(K).applyQuaternion(U.tp.qm).add(U.tp.pm).sub(q).normalize().multiplyScalar(U.L[ne]).add(q)}},Ke=!0,ee=0,ke=0,B=0,se=0,Ae={viento:0,atras:0,rizo:.2,f1:.5,f2:.8},Re=()=>n.forEach(U=>{U.p0.copy(U.p),U.q0.copy(U.q),U.b.matrixWorld.decompose(U.p,U.q,b),U.p.applyQuaternion(l),U.q.premultiply(l),Ke&&(U.p0.copy(U.p),U.q0.copy(U.q))}),ce=(U,ne)=>{let ie=U/ne,q=1-Math.exp(-U/.022);for(let $ of _){h.copy($.q).applyQuaternion($.f.q).add($.f.p),Ke&&$.a.copy(h),d.copy(h).sub($.a).divideScalar(U),$.a.copy(h),f.copy($.vf),$.vf.lerp(d,q),Ke&&$.vf.copy(d),$.ac.copy($.vf).sub(f).divideScalar(U),Ke&&$.ac.set(0,0,0),["x","y","z"].forEach(C=>$.ac[C]=$.lim*Math.tanh($.ac[C]/$.lim)),x.copy($.f.q).invert(),h.copy($.ac).applyQuaternion(x).multiplyScalar(-$.ci),d.copy(mo).applyQuaternion(x).sub(mo).multiplyScalar(-9.8*$.cp),h.add(d),$.g==="ropa"&&h.add(d.set(0,0,-$.ai*Ae.atras).applyQuaternion(y.copy(x).multiply(l)));for(let C=0;C<3;C++)$.F[C]=h.dot($.ej[C]);$.hem&&($.F[0]-=.26*$.ac.y)}for(let $=0;$<ne;$++){B+=6.2832*Ae.f1*ie,se+=6.2832*Ae.f2*ie;for(let C of _)for(let j=0;j<3;j++){let ae=C.F[j]-C.om*C.om*C.x[j]-2*C.ze*C.om*C.v[j];if(C.g==="ropa"&&(j===0&&(ae+=Ae.rizo*(Math.sin(B+1.9*C.i)*.6+Math.sin(se+4.37*C.i)*.4)*C.ai),C.ve.length)){let pe=0;for(let de of C.ve)pe+=de.x[j];ae+=.28*C.om*C.om*(pe/C.ve.length-C.x[j])}C.v[j]+=ae*ie}for(let C of _)for(let j=0;j<3;j++)C.x[j]+=C.v[j]*ie}let Y=M.map($=>2*Math.atan2(Math.abs($.quaternion.x),Math.abs($.quaternion.w))/g);for(let $ of _)$.c=$.x.map((C,j)=>{let ae=C>0?$.hi[j]:$.lo[j];return ae*Math.tanh(C/ae)});if(ee>.002){let $=S,C=[0,1,2].map(j=>$.reduce((ae,pe)=>ae+pe.c[j],0)/$.length);$.forEach(j=>{j.c[0]+=(Math.max(C[0],0)+.25*(j.c[0]-C[0])-j.c[0])*ee,j.c[1]+=(C[1]-j.c[1])*.8*ee,j.c[2]+=(Math.min(C[2],.004)+.2*Math.min(j.c[2]-C[2],0)-j.c[2])*ee})}for(let $ of _){let C=$.ve?.length?$.c.map((j,ae)=>{let pe=0;for(let de of $.ve)pe+=de.c[ae];return(.5*j+.5*pe/$.ve.length)*(ae?1:1.12)}):$.c.slice();if($.hem&&$.n[0]==="S"){let j=$.i*45,ae=Math.max(Ji(Y[0],25,85)*Math.max(0,Math.cos((j-50)*g)),Ji(Y[1],25,85)*Math.max(0,Math.cos((j+50)*g)));C[0]+=E[$.i]*Math.max(-C[2],0)*(1-ae),C[1]*=1-.7*ae,C[2]=C[2]*(1-ae)+e.sube*ae}if($.hem&&$.n[0]==="F"){let j=+$.n.slice(-1)-1,ae=Y[j<3?0:1],pe=Ji(ae,20,80);C[0]+=A[j]*Ji(ae,55,90)+(j%5?0:.075*Ji(Y[j<3?1:0]-ae,8,45)),C[2]-=w[j]*pe}$.fin.set(0,0,0);for(let j=0;j<3;j++)$.fin.addScaledVector($.ej[j],C[j])}let V=Math.max(ee,.7*(1-Ji(Math.max(...Y),16,34)));if(V>.002){let $=0;S.forEach(C=>$+=(C.a.y-C.y0)/S.length),S.forEach(C=>C.fin.add(d.copy(mo).applyQuaternion(x.copy(C.f.q).invert()).multiplyScalar(-(C.a.y-C.y0-$)*V)))}},Qe=(U,ne)=>{let ie=U/ne;for(let q=1;q<=ne;q++){let Y=q/ne;n.forEach(V=>{V.pm.lerpVectors(V.p0,V.p,Y),V.qm.slerpQuaternions(V.q0,V.q,Y)}),ke+=ie;for(let V of D){let $=h.copy(V.an).applyQuaternion(V.f.qm).add(V.f.pm),C=V.om*V.om;for(let Se=0;Se<R;Se++)V.RR[Se].copy(V.dr[Se]).applyQuaternion(V.f.qm);if(Ke&&q===1){V.a0.copy($),V.va.set(0,0,0),V.ac.set(0,0,0);let Se=$;for(let Ce=0;Ce<R;Ce++)V.p[Ce].copy(Se).addScaledVector(V.RR[Ce],V.L[Ce]),V.v[Ce].set(0,0,0),Se=V.p[Ce]}let j=($.x-V.a0.x)/ie,ae=($.y-V.a0.y)/ie,pe=($.z-V.a0.z)/ie,de=V.pelo?.15:.62;V.ac.x=V.ac.x*.85+.15*(j-V.va.x)/ie,V.ac.y=V.ac.y*.85+.15*(ae-V.va.y)/ie,d.set((j-V.va.x)*de,(ae-V.va.y)*de,(pe-V.va.z)*de);for(let Se=0;Se<R;Se++)V.v[Se].add(d);V.va.set(j,ae,pe);let Le=ri(-V.ac.y/9.8,0,1.3),Be=f.copy($),me=p.copy($).sub(V.a0);V.a0.copy($);let it=Ae.viento+(V.pelo?.9:.35)*Math.sin(ke*1.1+V.an.x*30)*Math.sin(ke*.47+1);for(let Se=0;Se<R;Se++){let Ce=V.p[Se],rt=V.v[Se],ft=u.copy(V.RR[Se]).multiplyScalar(1-V.gr);V.pelo?ft.addScaledVector(V.dr[Se].clone().applyQuaternion(l),V.gr):ft.y-=V.gr,ft.normalize();let kt=Ce.clone(),Kn=ft.multiplyScalar(V.L[Se]).add(Be).sub(Ce).multiplyScalar(C);Kn.x-=2*V.ze*V.om*(rt.x-.55*j),Kn.y-=2*V.ze*V.om*(rt.y-.55*ae),Kn.z-=2*V.ze*V.om*(rt.z-.55*pe),Kn.addScaledVector(d.copy(V.fue[Se]).applyQuaternion(V.f.qm),Le*1.5),Kn.add(d.set(0,0,it).applyQuaternion(l));let ta=d.copy(rt).addScaledVector(Kn,ie).addScaledVector(me,-1/ie);ta.clampLength(0,8.5*V.L[Se]);let li=kt.clone().add(me).addScaledVector(ta,ie).sub(Be).normalize(),na=li.dot(V.RR[Se]);if(na<V.cm&&li.addScaledVector(V.RR[Se],-na).normalize().multiplyScalar(V.sm).addScaledVector(V.RR[Se],V.cm),Se&&V.pelo){let Bn=V.RR[Se].clone().applyQuaternion(y.setFromUnitVectors(V.RR[Se-1],s)),ia=li.dot(Bn);ia<r&&li.addScaledVector(Bn,-ia).normalize().multiplyScalar(o).addScaledVector(Bn,r)}let It=li.multiplyScalar(V.L[Se]).add(Be);x.copy(V.tp.qm).invert(),It.sub(V.tp.pm).applyQuaternion(x).add(V.bt);let Dt=It.x-V.ce[0],Jn=It.z-V.ce[1],hi=Math.hypot(Dt,Jn),di=Math.max(V.rad[Se]/Math.max(hi,1e-6),1);It.x=V.ce[0]+Dt*di,It.z=V.ce[1]+Jn*di,It.sub(V.bt).applyQuaternion(V.tp.qm).add(V.tp.pm),V.pelo&&(we(V,Se,It,Be),W(V,Se,It,Be)),It.sub(Be).normalize(),s.copy(It),It.multiplyScalar(V.L[Se]).add(Be),me.copy(It).sub(kt),rt.copy(me).divideScalar(ie),Ce.copy(It),Be.copy(It)}}}},Pe=U=>{let ne=y.copy(U.f.q),ie=h.copy(U.an).applyQuaternion(U.f.q).add(U.f.p);for(let q=0;q<U.real;q++){let Y=d.copy(U.p[q]).sub(ie).normalize().applyQuaternion(m.copy(ne).invert());U.b[q].quaternion.setFromUnitVectors(U.dr[q],Y),ne.multiply(U.b[q].quaternion),ie.copy(U.p[q])}},De=[[10.5,.13,.45],[6.4,.11,1],[11.3,.13,.45],[7.1,.11,1],[17,.16,.22]].map(([U,ne,ie],q)=>({om:U,ze:ne,k:ie,i:q,x:nt(),v:nt(),s:q===4?nt(.012,.022,.018):q%2?nt(.075,.05,.15):nt(.034,.02,.06)})),L={f:a("Hips"),a:nt(),v:nt(),ac:nt(),w:0,t:0},I=nt(0,.2,-.1),te=(U,ne,ie)=>{let q=L.f;h.copy(I).applyQuaternion(q.q).add(q.p),Ke&&L.a.copy(h),d.copy(h).sub(L.a).divideScalar(U),L.a.copy(h),f.copy(L.v),L.v.lerp(d,1-Math.exp(-U/.022)),Ke&&L.v.copy(d),L.ac.copy(L.v).sub(f).divideScalar(U),Ke&&L.ac.set(0,0,0),L.ac.clampLength(0,28);let Y=ri(ie/U,-12,12),V=ri((Y-L.w)/U,-60,60);L.w=Y,x.copy(q.q).invert();let $=p.copy(L.ac).applyQuaternion(x),C=u.copy(L.v).applyQuaternion(x),j=U/ne,ae=ri(1+$.y/9.8,.25,2.2);for(let pe=0;pe<ne;pe++){L.t+=j;for(let de of De){let Le=de.om*de.om*ae,Be=Ae.rizo*(Math.sin(L.t*6.2832*Ae.f1+de.i*1.7)*.6+Math.sin(L.t*6.2832*Ae.f2+de.i*2.9)*.4);de.v.x+=((-$.x-C.x*2.2+V*.13+Y*1.1)*de.k+Be*1.5*de.k-Le*de.x.x-2*de.ze*de.om*de.v.x)*j,de.v.y+=(-$.y*.35*de.k-Le*de.x.y-2*de.ze*de.om*de.v.y)*j,de.v.z+=(($.z+1.5*Ae.atras+Y*Y*.1+Math.max(-$.y,0)*.3-Math.min(C.y,0)*2.4)*de.k+Be*2.6*de.k-Le*de.x.z-2*de.ze*de.om*de.v.z)*j,de.x.addScaledVector(de.v,j),de.x.z<0&&(de.x.z=0,de.v.z<0&&(de.v.z*=-.25))}}m.copy(l).invert().multiply(q.q),De.forEach((pe,de)=>Il.value[de].set(pe.s.x*Math.tanh(pe.x.x/pe.s.x),pe.s.y*Math.tanh(pe.x.y/pe.s.y),-pe.s.z*Math.tanh(pe.x.z/pe.s.z)).applyQuaternion(m))},ge={Correr:[-3.2,1.8,1.7,2.6,4.1],Caminar:[-.8,.8,.8,.5,.8],Ejercicio:[0,0,.4,.5,.8]};return{on:c,viste:U=>{Oe=U},paso(U,ne,ie=0,q=!1){if(!(U>0))return;U=Math.min(U,.25),ee+=((q?1:0)-ee)*(1-Math.exp(-U*(q?14:3.5)));let Y=ge[ne]||[0,0,.2,.5,.8],V=1-Math.exp(-U*5);["viento","atras","rizo","f1","f2"].forEach(($,C)=>Ae[$]+=(Y[C]-Ae[$])*V),l.premultiply(y.setFromAxisAngle(mo,ri(ie,-7*U,7*U))).normalize(),i.updateMatrixWorld(!0),Re(),ce(U,Math.max(1,Math.ceil(U*240))),Qe(U,Math.max(1,Math.ceil(U*180))),te(U,Math.max(1,Math.ceil(U*180)),ie),Ke=!1},pon(U){(!c.ropa||U)&&Il.value.forEach(ne=>ne.set(0,0,0)),_.forEach(ne=>{c[ne.g]?U||ne.b.position.copy(ne.q).add(ne.fin):ne.b.position.copy(ne.q)}),D.forEach(ne=>{c.pelo?U||Pe(ne):ne.b.forEach(ie=>ie.quaternion.identity())})},roza(U,ne,ie=.09){let q=0,Y=ne.clone().applyQuaternion(l),V=l.clone().invert(),$=(C,j)=>{d.copy(C).applyQuaternion(V);let ae=Math.sqrt(U.distanceSqToPoint(d));ae<ie&&(j(1-ae/ie),q++)};return D.forEach(C=>C.p.forEach((j,ae)=>$(j,pe=>C.v[ae].addScaledVector(Y,pe)))),De.forEach(C=>{Ee.set(C.i===4?0:C.i<2?.02:-.02,C.i===4?0:C.i%2?-.16:-.08,-.03*(C.i%2+1)).add(I).applyQuaternion(L.f.q).add(L.f.p),$(Ee,j=>{f.copy(Y).applyQuaternion(x.copy(L.f.q).invert()),C.v.x+=f.x*j,C.v.z+=Math.abs(f.z)*j*.8})}),v.forEach(C=>$(C.a,j=>{f.copy(Y).applyQuaternion(x.copy(C.f.q).invert());for(let ae=0;ae<3;ae++)C.v[ae]+=f.dot(C.ej[ae])*j*.6})),q},estado:()=>({res:_,cad:D})}}var bo={calle:["Ropa_","Calle"],deporte:["Depor_","Deportiva"],urbano:["Urba_","Sudadera"],vestido:["Vest_","Vestido"]},t_=/^Urba_Medias$/,n_={calle:null,deporte:1,urbano:0,vestido:1},Rd=i=>i==="urbano"||i==="vestido",Cl={value:new pt(0,0,0,0)},Wp=i=>{let e=i.material;if(/Falda/.test(i.name))return i_(i);if(/Vest_Lazo/.test(i.name))return a_(i);!/Medias/.test(i.name)||e.userData.detras||(e.userData.detras="detras",e.onBeforeCompile=t=>{t.uniforms.asi=Cl,t.vertexShader=`uniform vec4 asi;
`+t.vertexShader.replace("#include <project_vertex>",`if(asi.w>0.&&position.y>.68&&transformed.z<asi.z)transformed.y=max(transformed.y,asi.x+.002);
#include <project_vertex>
    {float dt=.02*smoothstep(.62,.72,position.y), dl=max(length(mvPosition.xyz),.05); vec4 dq=projectionMatrix*vec4(mvPosition.xyz*(1.+dt/dl),1.); gl_Position.z=dq.z/dq.w*gl_Position.w;}`),t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    {float bo=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.); reflectedLight.indirectDiffuse+=(irradiance*.032+diffuseColor.rgb*irradiance*.4)*bo*bo*bo;}`)},e.customProgramCacheKey=()=>"detras",e.needsUpdate=!0)},go=()=>new z,i_=i=>{let e=i.material;if(e.userData.detras)return;e.userData.detras="posa";let t={pa:{value:go()},pb:{value:go()},pc:{value:go()},pd:{value:go()},cu:{value:0},ca:{value:0},cb:{value:0}},n=["LeftUpLeg","LeftLeg","RightUpLeg","RightLeg"].map(r=>i.skeleton?.bones.find(o=>o.name===r)),a=new tt,s=go();n.every(Boolean)&&(i.onBeforeRender=()=>{a.copy(i.matrixWorld).invert(),[t.pa,t.pb,t.pc,t.pd].forEach((h,d)=>h.value.setFromMatrixPosition(n[d].matrixWorld).applyMatrix4(a));let r=(h,d)=>1+s.subVectors(d.value,h.value).normalize().y,o=r(t.pa,t.pb),c=r(t.pc,t.pd),l=$t.smoothstep;t.cu.value=l(Math.min(o,c),.35,.85),t.ca.value=l(o,.05,.36),t.cb.value=l(c,.05,.36)}),e.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.uniforms.asi=Cl,r.vertexShader=`uniform vec4 asi; uniform vec3 pa,pb,pc,pd; uniform float cu,ca,cb; varying float vAm;
vec4 muslo(vec3 p,vec3 a,vec3 b){vec3 e=b-a; float t=clamp(dot(p-a,e)/dot(e,e),0.,1.15); vec3 f=vec3(0.,1.,0.)-e*(e.y/dot(e,e)); vec3 q=p-a-e*t-f/max(length(f),.2)*.018*sin(3.14*min(t,1.)); float l=max(length(q),1e-4); return vec4(q/l,l-mix(.112,.074,smoothstep(.4,1.,t)));}
`+r.vertexShader.replace("#include <project_vertex>",`float ba=smoothstep(.86,.71,position.y), am=cu*ba; vAm=0.;
if(max(am,max(ca,cb)*ba)>0.){vec4 A=muslo(transformed,pa,pb), B=muslo(transformed,pc,pd); float h=clamp(.5+.5*(B.w-A.w)/.09,0.,1.), d=mix(B.w,A.w,h)-.09*h*(1.-h), g=.010; vec3 di=mix(B.xyz,A.xyz,h), e=normalize(mix(pd-pc,pb-pa,h)), fr=normalize(vec3(0.,0.,1.)-e*e.z); di/=max(length(di),.35);
float un=(1.-cu)*mix(cb,ca,h)*ba*smoothstep(-.6,.3,dot(di,fr)); vAm=am+un*.6; am+=un*.9; float n=d>g?g+(d-g)*.28:g*exp((d-g)/g); transformed+=di*(n-d)*am+e*.075*un; transformed.y-=.062*cu*ba*smoothstep(.25,.8,di.y)*4.*h*(1.-h);}
if(asi.w>0.){float cae=max(smoothstep(asi.z+.012,asi.z+.075,transformed.z),smoothstep(-asi.y+.012,-asi.y+.075,-transformed.z)), to=asi.x+.003-cae*.05, dy=transformed.y-to; transformed.y=mix(transformed.y,dy<0.?to+.012*exp(dy/.06):transformed.y+.012*exp(-dy/.012),asi.w);}
#include <project_vertex>`),r.fragmentShader=`varying float vAm;
`+r.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    reflectedLight.directSpecular*=1.-.75*clamp(vAm,0.,1.); reflectedLight.indirectSpecular*=1.-.75*clamp(vAm,0.,1.);`)},e.customProgramCacheKey=()=>"posa",e.needsUpdate=!0},a_=i=>{let e=i.material;e.userData.detras||(e.userData.detras="ata",e.onBeforeCompile=t=>{t.uniforms.lazo=Il,t.vertexShader=`uniform vec3 lazo[5];
`+t.vertexShader.replace("#include <project_vertex>",`if(position.z<-.075){float u=clamp((1.090-position.y)/.165,0.,1.), iz=smoothstep(-.004,.004,position.x); vec3 me=mix(lazo[2],lazo[0],iz), pu=mix(lazo[3],lazo[1],iz), d=me*4.*u*(1.-u)+pu*u*(2.*u-1.); d.y+=dot(d.xz,d.xz)/max(.34*u,.03); transformed+=d;
transformed+=lazo[4]*smoothstep(.014,.062,abs(position.x))*smoothstep(1.070,1.085,position.y);}
#include <project_vertex>`)},e.customProgramCacheKey=()=>"ata",e.needsUpdate=!0)};function jp(i){let e={calle:[],deporte:[],urbano:[],vestido:[]},t=u=>{let y=n(u);y&&e[y].push(u),t_.test(u.name)&&e.vestido.push(u)},n=u=>Object.keys(e).find(y=>u.name.startsWith(bo[y][0])),a=[];i.traverse(u=>{t(u);let y=u.isMesh&&u.geometry.userData;y&&(y.sinTapar??y.urbano)!==void 0&&a.push(u.geometry)});let s="calle",r=!1,o=.195,c=new Map,l=u=>{let y=u.userData,m=u.index,x=u.attributes.position,b=[];for(let _=0;_<m.count;_+=3){let v=[m.getX(_),m.getX(_+1),m.getX(_+2)];(_<y.urbano||v.some(S=>x.getY(S)<o))&&b.push(...v)}return new da(b,1)},h=()=>{for(let u in e)e[u].forEach(y=>y.visible=e[s].includes(y)&&!(r&&/_(Zapatillas|Botas|Botines)$/.test(y.name)));return a.forEach(u=>{let y=u.userData;if(c.has(u)&&(u.setIndex(c.get(u)),c.delete(u)),r&&s==="urbano"){let m=l(u);c.set(u,u.index),u.setIndex(m)}y.corte=r&&s==="urbano"?null:n_[s],u.setDrawRange(0,y.corte===null?1/0:y.corte?r?y.descalza??y.sinTapar:y.sinTapar:y.urbano)}),s},d=u=>!!e[u]?.some(y=>y.name.startsWith(bo[u][0])),f=u=>(s=d(u)?u:"calle",h()),p=u=>{r=u,h()};return[...e.urbano,...e.vestido].forEach(Wp),f("calle"),{pon:f,descalza:p,asiento(u,y=1){u&&y?Cl.value.set(u[0]-.004,u[1]-.02,u[1]+.4,y):Cl.value.w=0},suma(u){u.forEach(y=>{t(y),Wp(y)}),h()},tiene:d,get cual(){return s},get hay(){return e.deporte.length>0}}}var Nl={original:{nombre:"Original",ve:["#5b5e40","#7d1238","#731636","#26523c","#6a4b93","#24463a","#222c54","#b08a4c"]},oceano:{nombre:"Oc\xE9ano",tela:"#2c4a6e",pelo:"#9c917a",venda:"#c98f2c",lazo:"#c98f2c",cuero:"#1b2331",sandalia:"#1b2331",cam:"#1b4679",cam2:"#d99a2b",malla:"#141b2b",malla2:"#d99a2b",zapa:"#23507f",zapa2:"#d99a2b",sud:"#2b5a8f",ves:"#17606b",cin:"#d99a2b",bot:"#6b4426",falda:"#b98425",media:"#131a29",bota:"#1c2536"},rosa:{nombre:"Rosa",tela:"#b86379",pelo:"#c39a98",venda:"#573087",lazo:"#573087",cuero:null,sandalia:null,cam:"#b04f70",cam2:"#532c80",malla:"#1d1730",malla2:"#d0668a",zapa:"#532c80",zapa2:"#d0668a",sud:"#c06a86",ves:"#a84c68",cin:"#d9b27c",bot:"#5a2030",falda:"#4a2a72",media:"#1d1730",bota:null},canela:{nombre:"Canela",tela:"#7d4c2b",pelo:"#ab8354",venda:"#ae431f",lazo:"#ae431f",cuero:"#3f2417",sandalia:"#4a2a1a",cam:"#9c4018",cam2:"#4a2a1a",malla:"#33201a",malla2:"#cf7a35",zapa:"#74401f",zapa2:"#cf7a35",sud:"#a8562a",ves:"#7a3a1e",cin:"#cf9a4a",bot:"#3b2015",falda:"#4d2d1c",media:"#2a1b16",bota:"#4a2917"},violeta:{nombre:"Violeta",tela:"#45346b",pelo:"#6a5a92",venda:"#16756a",lazo:"#16756a",cuero:null,sandalia:null,cam:"#432a74",cam2:"#1a8276",malla:"#191430",malla2:"#1f9385",zapa:"#1a7d71",zapa2:"#6b4bb0",sud:"#1c7c70",ves:"#3f2a70",cin:"#1f9385",bot:"#33245c",falda:"#432a74",media:"#171229",bota:null},carbon:{nombre:"Carb\xF3n",tela:"#2b2d33",pelo:"#6f727a",venda:"#a81f36",lazo:"#a81f36",cuero:null,sandalia:null,cam:"#292b31",cam2:"#a81f36",malla:null,malla2:"#a81f36",zapa:"#3a3d45",zapa2:"#b8243c",sud:"#34373e",ves:"#26282e",cin:"#b8243c",bot:"#7d1a2a",falda:"#9c1d33",media:null,bota:null}},s_={Ropa_Chaqueta:{T:["tela",.106]},Ropa_Chaqueta_pelo:{T:["pelo",.078]},Ropa_Chaqueta_forro:{T:["pelo",.078]},Ropa_Vendas:{T:["venda",.12]},Ropa_Lazo:{T:["lazo",.078]},Ropa_Top:{T:["cuero",.0138]},Ropa_Pantalon:{T:["cuero",.0131]},Ropa_Sandalias:{T:["sandalia",.0174]},Depor_Camiseta:{R:["cam",.0458],V:["cam2",.0498]},Depor_Mallas:{V:["malla2",.0782],O:["malla",.0112]},Depor_Zapatillas:{R:["zapa2",.0693],V:["zapa",.0688]},Urba_Sudadera:{R:["sud",.095]},Urba_Falda:{T:["falda",.047]},Urba_Medias:{T:["media",.0116]},Urba_Botas:{O:["bota",.0108]},Vest_Talle:{R:["cin",.28],V:["ves",.028]},Vest_Falda:{T:["ves",.024]},Vest_Lazo:{T:["cin",.27]},Vest_Botines:{R:["bot",.064]}},r_=i=>i.r*.2126+i.g*.7152+i.b*.0722,o_=`{float L=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)), M=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)), N=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)), sat=smoothstep(.36,.62,(M-N)/(M+1e-4)), ro=smoothstep(.0,.3,(diffuseColor.r-diffuseColor.g)/(M+1e-4)), os=(1.-sat)*(1.-smoothstep(.05,.16,L));
  vec3 q=diffuseColor.rgb; float kT=tnE[0].y,kR=tnE[1].y*sat*ro,kV=tnE[2].y*sat*(1.-ro),kO=tnE[3].y*os;
  #define TN(i,k) if(k>0.){float z=L/tnE[i].z; q=mix(q,min(tnC[i]*pow(max(z,1e-3),tnE[i].x),vec3(.92)),k);}
  TN(0,kT) TN(1,kR) TN(2,kV) TN(3,kO) diffuseColor.rgb=q;}`;function Xp({raiz:i,boton:e,tr:t}){let n=[],a=new Set,s="original";try{let S=localStorage.getItem("dise-color");Nl[S]&&(s=S)}catch{}let r=()=>{i.traverse(S=>{let M=S.isMesh&&s_[S.name];if(!M||a.has(S.material))return;let g=S.material,E=[0,1,2,3].map(()=>new Ge(0)),A=[0,1,2,3].map(()=>new z(1,0,1));a.add(g),n.push({D:M,C:E,E:A});let w=g.onBeforeCompile,R=g.userData.detras||"";g.onBeforeCompile=(D,F)=>{w?.call(g,D,F),D.uniforms.tnC={value:E},D.uniforms.tnE={value:A},D.fragmentShader=`uniform vec3 tnC[4]; uniform vec3 tnE[4];
`+D.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+o_)},g.customProgramCacheKey=()=>"tinte"+R,g.needsUpdate=!0}),o()},o=()=>n.forEach(({D:S,C:M,E:g})=>["T","R","V","O"].forEach((E,A)=>{let w=S[E]&&Nl[s][S[E][0]];g[A].y=w?1:0,w&&(M[A].set(w),g[A].z=S[E][1],g[A].x=1/(1+.22*Math.max(0,Math.log2(r_(M[A])/S[E][1]))))})),c=(S,M=t.cual)=>{let g=Nl[S];return g.ve?g.ve.slice(...{calle:[0,2],deporte:[2,4],urbano:[4,6],vestido:[6,8]}[M]):M==="calle"?[g.tela,g.venda]:M==="deporte"?[g.cam,g.cam2]:M==="vestido"?[g.ves,g.cin]:[g.sud,g.falda]},l=(S,M)=>{let[g,E]=c(M);S.style.background=`linear-gradient(135deg,${g} 50%,${E} 50%)`},h=(S,M={})=>Object.assign(document.createElement(S),M),d=h("div",{id:"paleta",hidden:!0}),f=(S,M)=>{let g=h("div",{className:S});return g.setAttribute("role","group"),g.setAttribute("aria-label",M),d.append(g),g},p=f("trajes","Conjunto"),u=f("tonos","Colores de la ropa");e.after(d),e.prepend(h("i")),e.setAttribute("aria-expanded",!1);let y=Object.entries(bo).map(([S,[,M]])=>{let g=h("button",{textContent:M});return g.onclick=()=>b(S),p.append(g),[S,g]}),m=Object.entries(Nl).map(([S,M])=>{let g=h("button",{title:M.nombre}),E=h("i");return g.append(E),g.setAttribute("aria-label",M.nombre),g.onclick=()=>_(S),u.append(g),[S,g,E]}),x=()=>{l(e.firstChild,s),m.forEach(([S,M,g])=>{l(g,S),M.setAttribute("aria-pressed",S===s)}),y.forEach(([S,M])=>M.setAttribute("aria-pressed",S===t.cual))},b=async S=>{let M=y.find(A=>A[0]===S)[1],g=bo[S][1],E=t.tiene(S)?0:setTimeout(()=>M.textContent="Cargando\u2026",250);M.setAttribute("aria-busy",!0);try{await t.pon(S,()=>{clearTimeout(E),M.textContent=g})}catch(A){console.error(A),M.textContent="Sin conexi\xF3n",setTimeout(()=>M.textContent=g,2500)}clearTimeout(E),M.removeAttribute("aria-busy"),x()},_=S=>{s=S;try{localStorage.setItem("dise-color",S)}catch{}o(),x()},v=S=>{S&&t.prepara(),d.hidden=!S,e.setAttribute("aria-expanded",S)};return e.onclick=()=>v(d.hidden),addEventListener("pointerdown",S=>{!d.hidden&&!d.contains(S.target)&&!e.contains(S.target)&&v(!1)}),addEventListener("keydown",S=>{S.key==="Escape"&&!d.hidden&&(v(!1),e.focus())}),r(),x(),e.hidden=!1,{viste:r,pinta:x,prepara:()=>t.prepara(),pon:_,tono:l,ponTraje:b,tintas:S=>c(s,S),get cual(){return s}}}var qp=()=>{"serviceWorker"in navigator&&navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(i=>console.warn("sin copia local",i.message))};function Yp(i){let e=["Sonrisa","Enojo","Sorpresa"],t={Sonrisa:0,Enojo:0,Sorpresa:0},n={...t},a=[];i.traverse(r=>{r.isMesh&&r.morphTargetDictionary&&"Sonrisa"in r.morphTargetDictionary&&a.push(r)});let s=()=>a.forEach(r=>{let o=r.morphTargetDictionary,c=r.morphTargetInfluences,l=1-(c[o.Blink]||0);e.forEach(h=>{c[o[h]]=t[h],h+"_Ojos"in o&&(c[o[h+"_Ojos"]]=t[h]*l)})});return{hay:a.length>0,pon(r,o=1,c){e.forEach(l=>{n[l]=r&&r.trim===void 0?r[l]||0:l===r?o:0,c&&(t[l]=n[l])}),s()},paso(r){e.forEach(o=>{t[o]+=(n[o]-t[o])*(1-Math.exp(-r*9)),Math.abs(n[o]-t[o])<.001&&(t[o]=n[o])}),s()}}}var c_=.21,l_=.285,Id=(i,e,t)=>$t.smoothstep(i,e,t);function Kp(i){let e=f=>i.getObjectByName(f),t=e("Hips"),n=[1,-1].map(f=>({s:f,b:e((f>0?"Left":"Right")+"Arm"),m:e((f>0?"Left":"Right")+"Hand"),q:new yt,puesto:!1,g:0})),a=new z,s=new z,r=new z,o=new z,c=new yt,l=new yt;return{suelta:()=>n.forEach(f=>{f.puesto&&(f.b.quaternion.copy(f.q),f.puesto=!1)}),abre:(f,p,u=0)=>{i.getWorldQuaternion(l);let y=l.clone().invert();t.getWorldPosition(s);for(let m of n){let x=0;if(p){m.m.getWorldPosition(a),m.b.getWorldPosition(r);let _=a.distanceTo(r);a.sub(s).applyQuaternion(y);let v=a.x*m.s,S=Id(-a.y,-.1,.02)*(1-Id(Math.abs(a.z),.16,.3))*Id(v,.04,.14);x=Math.min(c_,Math.max(0,l_-v)/_)*S}m.g+=(x-m.g)*(1-Math.exp(-f*9));let b=Math.max(m.g,u);b<1e-4||(m.q.copy(m.b.quaternion),m.puesto=!0,o.set(0,0,1).applyQuaternion(l),m.b.parent.getWorldQuaternion(c).invert(),o.applyQuaternion(c),m.b.quaternion.premultiply(c.setFromAxisAngle(o,b*m.s)))}}}}var Jp=new pt,_a=(i=()=>{})=>new Promise(e=>{let t=!1,n=a=>{if(!t){if(t=!0,a)try{i()}catch(s){console.warn(s)}e()}};requestAnimationFrame(()=>n(!0)),setTimeout(()=>n(!1),400)});async function Zp({R:i,s:e,c:t,raiz:n,P:a}){let s=new Set;a.forEach(r=>Object.values(r.material).forEach(o=>{o?.isTexture&&s.add(o)}));for(let r of s)await _a(()=>i.initTexture(r));await Promise.race([Promise.all(a.map(r=>i.compileAsync(r,t,e).catch(()=>{}))),new Promise(r=>setTimeout(r,2500))]);for(let r of a)await _a(()=>{let o=[],c=i.getScissorTest();n.traverse(l=>{l.isMesh&&(o.push([l,l.visible]),l.visible=l===r)}),i.setScissorTest(!0),i.getScissor(Jp),i.setScissor(0,0,1,1);try{i.render(e,t)}finally{o.forEach(([l,h])=>l.visible=h),i.setScissor(Jp),i.setScissorTest(c)}})}var Cd=1,Xs=110,$p=1.5,h_=i=>i*i*i*(i*(i*6-15)+10);function Qp(i,{suena:e}={}){let t=new Float32Array(Xs*4),n=new Float32Array(Xs*3),a=new st(new Float32Array(Xs*3),3),s=1234567,r=()=>(s=s*16807%2147483647)/2147483647;for(let b=0;b<Xs;b++){let _=b%3===0;t.set([r()*6.2832,.26+r()*.24,_?1.05+r()*.6:r()*1.55,_?.42+r()*.14:r()*.42],b*4),n.set([r()*.7+.55,r()*6.28,_?-1:1],b*3)}let o=new _t;o.setAttribute("position",new Rt(new Float32Array(Xs*3),3)),o.setAttribute("a",new Rt(t,4)),o.setAttribute("b",new Rt(n,3)),o.setAttribute("col",a);let c={t:{value:0},alto:{value:800}},l=new sn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:c,vertexShader:`attribute vec4 a; attribute vec3 b, col; uniform float t, alto; varying vec3 vC; varying float vA, vG;
      void main(){float u=(t-a.w)/${($p-.58).toFixed(2)}, q=clamp(u,0.,1.), g=a.x+5.2*q*(1.-.4*q), r=a.y+.34*sqrt(q); vec3 p=vec3(sin(g)*r,a.z+(b.z>0.?.42*q:-.75*q*q),cos(g)*r);
        vA=u<=0.||u>=1.?0.:smoothstep(0.,.12,q)*(1.-smoothstep(.6,1.,q))*(.75+.25*sin(t*17.+b.y)); vC=col; vG=b.y+t*2.; vec4 v=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=vA>0.?.098*b.x*(.55+.45*vA)*alto*projectionMatrix[1][1]*.5/-v.z:0.;}`,fragmentShader:`varying vec3 vC; varying float vA, vG;
      void main(){vec2 p=gl_PointCoord*2.-1.; float c=cos(vG*.4), s=sin(vG*.4); p=mat2(c,-s,s,c)*p; vec2 q=abs(p); float e=pow(q.x+1e-4,.66)+pow(q.y+1e-4,.66); float k=1.-smoothstep(.86,1.,e); if(k<=.01)discard; gl_FragColor=vec4(mix(vC,vec3(1.),smoothstep(.75,.2,e)*.75),k*vA);
        #include <colorspace_fragment>
      }`}),h=new ni(o,l),d=new xe;h.frustumCulled=!1,h.visible=!1,h.renderOrder=5,h.name="Destellos",h.onBeforeRender=b=>{let _=b.getRenderTarget();c.alto.value=_?_.height:b.getDrawingBufferSize(d).y},i.add(h);let f=b=>{let _=[...b,"#fff4d6","#e8b84a"].map(v=>new Ge(v));for(let v=0;v<Xs;v++)_[v%_.length].toArray(a.array,v*3);a.needsUpdate=!0},p=-1,u=!1,y=null,m=0,x={ang:0,d:0,alza:0,brazos:0,grupo:h,get activa(){return p>=0},get gira(){return u&&p>=0&&p<Cd},da(b,_,v=!1){return new Promise((S,M)=>{let g=()=>{try{b(),S()}catch(E){M(E)}};if(f(_),p>=0&&y){let E=y;y=()=>{E(),g()};return}if(p>=0&&u&&p<Cd){g();return}p=0,m=0,u=!v,y=g,h.visible=!0,e?.()})},ya(){if(y){let b=y;y=null,b()}p=-1,x.ang=x.d=x.alza=x.brazos=0,h.visible=!1},paso(b){if(p<0){x.d=0;return}p+=Math.min(b,.05);let _=Math.min(1,p/Cd),v=u?6.28318*h_(_):0;x.d=v-m,m=v,x.ang=_<1?v:0;let S=u?Math.sin(Math.PI*_):0;if(x.alza=.085*S*S,x.brazos=.55*S*S,c.t.value=p,y&&_>=.5){let M=y;y=null,M()}p>=$p&&x.ya()}};return x}var em={Ropa_Sandalias:[.5,.22],Ropa_Pantalon:[.75,.16],Depor_Zapatillas:[.62,.3],Depor_Mallas:[.55,.3],Urba_Botas:[.7,.24],Vest_Botines:[.6,.22],Urba_Medias:[.6,.3],Cuerpo:[.86,.2],Unas:[.95,.1]};function tm(i,e){let t={hasta:{value:new xe},cant:{value:new xe},gotea:{value:new xe},y0:{value:e}},n=new Set,a=()=>i.traverse(r=>{if(!r.isMesh)return;let o=Object.keys(em).find(d=>r.name.startsWith(d)||r.parent?.name.startsWith(d));if(!o||n.has(r.material))return;let c=r.material,l=c.onBeforeCompile,h=c.customProgramCacheKey();n.add(c),c.onBeforeCompile=(d,f)=>{l?.call(c,d,f),Object.assign(d.uniforms,{mjHasta:t.hasta,mjCant:t.cant,mjGotea:t.gotea,mjY:t.y0,mjTono:{value:new xe(...em[o])}}),d.vertexShader=`varying vec3 vMj;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMj=position;`),d.fragmentShader=`varying vec3 vMj; uniform vec2 mjHasta,mjCant,mjGotea,mjTono; uniform float mjY;
        float mjA(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
        float mjR(vec3 p){vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(mjA(i),mjA(i+vec3(1,0,0)),f.x),mix(mjA(i+vec3(0,1,0)),mjA(i+vec3(1,1,0)),f.x),f.y),mix(mix(mjA(i+vec3(0,0,1)),mjA(i+vec3(1,0,1)),f.x),mix(mjA(i+vec3(0,1,1)),mjA(i+vec3(1,1,1)),f.x),f.y),f.z);}
        float mjW(){vec2 l=vMj.x>0.?vec2(1,0):vec2(0,1); float h=vMj.y-mjY, a=dot(mjHasta,l)+.022*(mjR(vMj*55.)-.5)+.03*(mjR(vMj*17.)-.5); float w=(1.-smoothstep(a-.012,a+.004,h))*dot(mjCant,l);
          float g=dot(mjGotea,l); if(g>.01&&h<.62){vec3 q=vMj*85.; float n=mjA(floor(q)+3.), d=length(fract(q)-.5); w=max(w,(1.-smoothstep(.22,.42,d))*step(1.-.34*g*(1.-h/.62),n)*min(1.,g*1.6));} return w;}
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float mjw=mjW(); diffuseColor.rgb*=mix(1.,mjTono.x,mjw);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,min(roughnessFactor,mjTono.y),mjw);`)},c.customProgramCacheKey=()=>"mojado"+h,c.needsUpdate=!0});a();let s=["x","y"];return{viste:a,moja(r,o){let c=s[r];o<=0||(t.hasta.value[c]=Math.max(t.hasta.value[c]*(t.cant.value[c]>.03?1:0),o+.012),t.cant.value[c]=1)},salpica(r,o){t.gotea.value[s[r]]=Math.min(1,t.gotea.value[s[r]]+o)},paso(r,o){for(let[c,l]of s.entries())o[c]||(t.cant.value[l]*=Math.exp(-r/14)),t.gotea.value[l]*=Math.exp(-r/16)},get estado(){return[t.hasta.value.toArray(),t.cant.value.toArray(),t.gotea.value.toArray()]}}}var Yt=160,Bt=1.12,Zi=Bt+.04,Ii=2*Zi/Yt,d_=.075,u_=.8,Pd=1/120,Pl=.03;function f_(){let i=new Float32Array(Yt*Yt),e=new Float32Array(Yt*Yt),t=d=>(d+.5)*Ii-Zi,n,a,s,r=0,o=(d=null)=>{let f=[],p=[],u=[],y=(x,b)=>d&&x>d.x0&&x<d.x1&&b>d.z0&&b<d.z1,m=(x,b)=>x>=0&&b>=0&&x<Yt&&b<Yt&&Math.hypot(t(x),t(b))<Bt&&!y(t(x),t(b));for(let x=0;x<Yt;x++)for(let b=0;b<Yt;b++){let _=x*Yt+b;if(m(b,x)){f.push(_);for(let[v,S]of[[1,0],[-1,0],[0,1],[0,-1]])p.push(m(b+v,x+S)?_+S*Yt+v:_)}else if(y(t(b),t(x))){let v=null;for(let S=1;S<4&&!v;S++)for(let[M,g]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]])if(m(b+M*S,x+g*S)){v=[b+M*S,x+g*S];break}v&&u.push(_,v[1]*Yt+v[0]),i[_]=e[_]=0}else{let v=Math.hypot(t(b),t(x));if(v<Bt+3*Ii){let S=(Bt-1.5*Ii)/v,M=Math.floor((t(b)*S+Zi)/Ii),g=Math.floor((t(x)*S+Zi)/Ii);u.push(_,g*Yt+M)}}}n=Int32Array.from(f),a=Int32Array.from(p),s=Int32Array.from(u)};o();let c=(u_*Pd/Ii)**2;return{u:i,v:e,suma:(d,f,p,u)=>{if(Math.hypot(d,f)>Bt+p*2)return;r=1;let y=Math.ceil(2.5*p/Ii),m=Math.floor((d+Zi)/Ii),x=Math.floor((f+Zi)/Ii);for(let b=Math.max(0,x-y);b<=Math.min(Yt-1,x+y);b++)for(let _=Math.max(0,m-y);_<=Math.min(Yt-1,m+y);_++)i[b*Yt+_]+=u*Math.exp(-((t(_)-d)**2+(t(b)-f)**2)/(p*p))},paso:()=>{let d=0;for(let p=0,u=0;p<n.length;p++,u+=4){let y=n[p],m=i[a[u]]+i[a[u+1]]+i[a[u+2]]+i[a[u+3]]-4*i[y];e[y]=(e[y]+m*c)*.9925}for(let p=0;p<n.length;p++){let u=n[p],y=i[u]+e[u];(y>Pl||y<-Pl)&&(y=y>0?Pl:-Pl,e[u]=0),i[u]=y,d+=y}d/=n.length;let f=0;for(let p=0;p<n.length;p++){let u=n[p],y=i[u]-=d,m=e[u]*20;f=Math.max(f,y<0?-y:y,m<0?-m:m)}r=f;for(let p=0;p<s.length;p+=2)i[s[p]]=i[s[p+1]]},N:Yt,arma:o,get ola(){return r},quieta(){r=0,i.fill(0),e.fill(0)}}}var nm="float brisa(vec2 p,float t){return sin(p.x*9.+p.y*4.+t*1.3)+sin(p.y*11.-p.x*5.-t*1.1)+.6*sin(p.x*17.+p.y*13.+t*1.9)+.6*sin(p.x*-15.+p.y*19.+t*1.7);}",Nd=`uniform sampler2D tAlt; const float LADO=${(2*Zi).toFixed(4)}, H=${Ii.toFixed(5)}; float alt(vec2 p){return texture2D(tAlt,p/LADO+.5).r;}`;function im({R:i,s:e,c:t,m:n,suelo:a,quita:s,fondo:r,sinReflejo:o,tope:c=900,malla:l=128,salto:h=1}){let d=a.position.y,f=d+d_,p=new jt,u=f_(),y=new Uint16Array(Yt*Yt),m=new ua(y,Yt,Yt,ks,An);m.minFilter=m.magFilter=Ht,m.needsUpdate=!0,p.visible=!1,e.add(p);let x={tAlt:{value:m},t:{value:0},tFondo:{value:null},tRef:{value:null},mRef:{value:new tt},res:{value:new xe},cielo:{value:new Ge},luz:{value:new z(-1.6,3,2.6).normalize()}},b=new Mt(new kr([[Bt,0],[Bt,.088],[Bt+.008,.096],[Bt+.052,.096],[Bt+.062,.088],[Bt+.066,0]].map(B=>new xe(...B)),128),new qt({color:"#dfe0d2",roughness:.75,side:Ut}));b.position.y=d,b.receiveShadow=!0,p.add(b);let _=new Mt(new za(Bt+.004,96),new sn({uniforms:x,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p; void main(){vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 p; uniform float t; ${Nd} ${nm}
      float red(vec2 q){float o=0.; for(int i=0;i<3;i++){q+=.45*vec2(sin(q.y*1.7+t*.9),cos(q.x*1.5-t*.7)); q=mat2(.8,.6,-.6,.8)*q*1.3; o+=pow(1.-abs(sin(q.x)*cos(q.y)),6.);} return o/3.;}
      void main(){float e=H*1.5, l=(alt(p+vec2(e,0))+alt(p-vec2(e,0))+alt(p+vec2(0,e))+alt(p-vec2(0,e))-4.*alt(p))/(e*e);
        float r=length(p)/${Bt.toFixed(2)}; vec3 k=mix(vec3(.50,.79,.76),vec3(.27,.60,.60),smoothstep(.1,1.,r));
        k+=vec3(.30,.32,.27)*red(p*7.)+vec3(.9,1.,.92)*clamp(-l*.035,-.12,.42); gl_FragColor=vec4(k,1.);}`}));_.rotation.x=-Math.PI/2,_.position.y=d-.001,_.renderOrder=-1,p.add(_);let v=new Mt(new Gn(2*Zi,2*Zi,l,l).rotateX(-Math.PI/2),new sn({uniforms:x,transparent:!0,depthWrite:!1,blending:qi,vertexShader:`varying vec3 w; uniform mat4 mRef; varying vec4 q; ${Nd} void main(){w=(modelMatrix*vec4(position,1.)).xyz; q=mRef*vec4(w,1.); w.y+=alt(w.xz); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 w; varying vec4 q; uniform float t; uniform sampler2D tFondo,tRef; uniform vec2 res; uniform vec3 cielo,luz; ${Nd} ${nm}
      void main(){vec2 p=w.xz; float r=length(p); if(r>${(Bt+.002).toFixed(3)})discard; float e=H;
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
        o+=vec3(.9,1.,1.)*clamp(dot(d,vec2(.55,-.8))*.75,-.2,.4); o+=br*.9+clamp(alt(p)*6.,-.05,.14); o*=1.-.25*smoothstep(${(Bt-.03).toFixed(3)},${Bt.toFixed(3)},r); gl_FragColor=vec4(o,1.);}`}));v.position.y=f,v.renderOrder=5,v.frustumCulled=!1,p.add(v);let S=null,M=new xe;v.onBeforeRender=B=>{B.getDrawingBufferSize(M),(!S||S.image.width!==M.x||S.image.height!==M.y)&&(S?.dispose(),S=new Rr(M.x,M.y),S.minFilter=S.magFilter=Ht,x.tFondo.value=S,x.res.value.copy(M)),B.copyFramebufferToTexture(S)};let g=new bn(16,16,{type:An,samples:matchMedia("(pointer:coarse)").matches?0:4}),E=new Wt,A=new Nn,w=new pt,R=new pt,D=new z,F=new z,O=new Ge,P=new yi,X=new tt,W=new hn(new z(0,f,0),Bt),G=matchMedia("(pointer:coarse)").matches,Q=0,k=G?2:h,re=c;x.tRef.value=g.texture;let le=()=>{if(t.updateMatrixWorld(),t.position.y<f+.01||!P.setFromProjectionMatrix(X.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)).intersectsSphere(W)||Q++%k)return;i.getDrawingBufferSize(M);let B=Math.min(1,re/Math.max(M.x,M.y)),se=Math.max(1,Math.round(M.x*B)),Ae=Math.max(1,Math.round(M.y*B));(g.width!==se||g.height!==Ae)&&g.setSize(se,Ae),E.position.copy(t.position),E.position.y=2*f-t.position.y,t.getWorldDirection(D),D.y*=-1,F.set(0,1,0).applyQuaternion(t.quaternion),F.y*=-1,E.up.copy(F).negate(),E.up.set(-F.x,-F.y,-F.z),E.lookAt(D.add(E.position)),E.projectionMatrix.copy(t.projectionMatrix),E.updateMatrixWorld(),x.mRef.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(E.projectionMatrix).multiply(E.matrixWorldInverse),A.set(F.set(0,1,0),-f+.004).applyMatrix4(E.matrixWorldInverse),w.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let Re=E.projectionMatrix.elements;R.set((Math.sign(w.x)+Re[8])/Re[0],(Math.sign(w.y)+Re[9])/Re[5],-1,(1+Re[10])/Re[14]),w.multiplyScalar(2/w.dot(R)),Re[2]=w.x,Re[6]=w.y,Re[10]=w.z+1,Re[14]=w.w,E.projectionMatrixInverse.copy(E.projectionMatrix).invert();let ce=[p,...s,...o?.()||[]].map(De=>[De,De.visible]);ce.forEach(De=>De[0].visible=!1);let Qe=i.shadowMap.autoUpdate,Pe=i.getClearAlpha();i.getClearColor(O),i.shadowMap.autoUpdate=!1,i.setClearColor(0,0),i.setRenderTarget(g),i.clear(),i.render(e,E),i.setRenderTarget(null),i.setClearColor(O,Pe),i.shadowMap.autoUpdate=Qe,ce.forEach(De=>De[0].visible=De[1])},ye=320,K=new un(new vi(1,1),new qt({color:"#d9f1ee",roughness:.06,transparent:!0,opacity:.82,envMapIntensity:1.6}),ye),ue=Array.from({length:ye},()=>({r:0,p:new z,v:new z})),ve=new z(0,1,0),Ee=new yt,Te=new z,Oe=new tt,ct=new z,ze=0,Ye=null;K.frustumCulled=!1,K.renderOrder=6,K.instanceMatrix.setUsage(od),p.add(K);let Ze=(B,se)=>B+Math.random()*(se-B),oe=(B,se,Ae,Re,ce,Qe,Pe)=>{let De=ue[ze++%ye];De.r=Pe,De.p.set(B,se,Ae),De.v.set(Re,ce,Qe)},fe=(B,se,Ae,Re,ce=0,Qe=0)=>{for(let Pe=0;Pe<Re;Pe++){let De=Ze(0,6.283),L=Ze(.25,1)*Ae;oe(B+Math.cos(De)*.045,f+.01,se+Math.sin(De)*.05,Math.cos(De)*L*.55+ce*.3,Ze(.5,1.15)*Ae,Math.sin(De)*L*.55+Qe*.3,Ze(.0022,.0058)*(.7+.3*Math.min(Ae,1.6)))}},he=B=>{ue.forEach((se,Ae)=>{if(se.r){se.v.y-=9.8*B,se.p.addScaledVector(se.v,B);let Re=Math.hypot(se.p.x,se.p.z),ce=Ye&&se.p.x>Ye.x0&&se.p.x<Ye.x1&&se.p.z>Ye.z0&&se.p.z<Ye.z1;se.v.y<0&&se.p.y<(ce?Ye.y:Re<Bt?f:Re<Bt+.066?d+.096:d)&&(Re<Bt&&!ce&&u.suma(se.p.x,se.p.z,.022,-se.r*.55),Re<Bt&&!ce&&Math.random()<.3&&ke.suena?.("gota"),se.r=0)}if(se.r){let Re=se.v.length();Ee.setFromUnitVectors(ve,ct.copy(se.v).divideScalar(Re||1)),Oe.compose(se.p,Ee,Te.set(se.r*.9,se.r*(1+Math.min(Re*.35,1.3)),se.r*.9))}else Oe.makeScale(0,0,0);K.setMatrixAt(Ae,Oe)}),K.instanceMatrix.needsUpdate=!0};n.updateMatrixWorld(!0);let be=[];for(let B of["Left","Right"]){let se=n.getObjectByName(B+"Foot"),Ae=n.getObjectByName(B+"ToeBase");if(!se||!Ae)continue;let Re=se.getWorldPosition(new z),ce=Ae.getWorldPosition(new z);for(let[Qe,Pe,De,L,I,te]of[[se,Re.x,d+.02,Re.z-.035,.045,.011],[Ae,ce.x,d+.02,ce.z+.01,.05,.012],[se,(Re.x+ce.x)/2,d+.03,(Re.z+ce.z)/2,.045,.009]])be.push({h:Qe,i:B==="Left"?0:1,l:Qe.worldToLocal(new z(Pe,De,L)),r:I,q:te,alt:De-d,p:new z,o:new z,d:0,e:0,moja:0,nueva:!0})}let _e=B=>$t.clamp((f+.02-B)/.055,0,1),We=0,we=tm(n,d),Ke=[0,0],ee=B=>{Ke[0]=Ke[1]=0;for(let se of be){se.o.copy(se.p),se.h.localToWorld(se.p.copy(se.l)),se.nueva&&(se.o.copy(se.p),se.nueva=!1,se.d=_e(se.p.y)),se.e=se.d,se.d=_e(se.p.y);let Ae=(se.p.x-se.o.x)/B,Re=(se.p.y-se.o.y)/B,ce=(se.p.z-se.o.z)/B;if(!(Math.hypot(se.p.x,se.p.z)>Bt)){if(se.d>0){let Pe=f-(se.p.y-se.alt);Ke[se.i]=1,we.moja(se.i,Math.min(Pe,.3))}if(se.o.y>f&&se.p.y<=f){let Pe=Math.min(2.1,-Re*.85+Math.hypot(Ae,ce)*.25);Pe>.3&&(fe(se.p.x,se.p.z,Pe,Math.round(Pe*13),Ae,ce),we.salpica(se.i,Pe*.22),we.salpica(1-se.i,Pe*.12))}if(se.o.y<=f&&se.p.y>f){se.moja=.9;let Pe=Math.min(1.3,Re*.6);Pe>.3&&fe(se.p.x,se.p.z,Pe,Math.round(Pe*7),Ae,ce)}se.moja>0&&se.p.y>f&&(se.moja-=B,Math.random()<B*22*se.moja&&oe(se.p.x+Ze(-.03,.03),se.p.y-.01,se.p.z+Ze(-.03,.03),Ae*.4,Math.min(Re*.4,.6),ce*.4,Ze(.002,.0042)))}}},ke={nivel:f,ligera(B){k=Math.max(G?2:h,B>1?B:1),re=Math.min(c,[900,800,560,400][B])},get puesta(){return p.visible},pon(B){B&&!p.visible&&(u.quieta(),ue.forEach(se=>se.r=0),be.forEach(se=>se.nueva=!0),We=0),p.visible=B},toca(B,se){let Ae=(f-B.origin.y)/B.direction.y;if(!p.visible||!(Ae>0))return!1;let Re=B.origin.x+B.direction.x*Ae,ce=B.origin.z+B.direction.z*Ae;return Math.hypot(Re,ce)>Bt-.02?!1:(u.suma(Re,ce,se?.05:.032,se?-.02:-.0035),se&&fe(Re,ce,1.25,16),!0)},asiento(B){if(!!B!=!!Ye&&(Ye=B,u.arma(B),p.visible)){let se=B||{x0:-.31,x1:.31,z0:-.7,z1:-.28};for(let Ae=0;Ae<=8;Ae++){let Re=Ae/8,ce=se.x0+(se.x1-se.x0)*Re,Qe=se.z0+(se.z1-se.z0)*Re;for(let[Pe,De]of[[ce,se.z0-.03],[ce,se.z1+.03],[se.x0-.03,Qe],[se.x1+.03,Qe]])u.suma(Pe,De,.035,B?.0045:-.0045)}}},get mojado(){return we.estado},viste:we.viste,paso(B){if(!B)return;if(B=Math.min(B,.06),!p.visible){we.paso(B,[0,0]);return}x.t.value+=B,x.cielo.value.lerp(O.set(r()).convertLinearToSRGB(),1-Math.exp(-B*5)),ee(B),we.paso(B,Ke),he(B),We+=B;let se=Math.floor(We/Pd);We-=se*Pd;let Ae=u.ola>4e-5||Ke[0]||Ke[1];if(Ae)for(let Re=0;Re<se;Re++){for(let ce of be){let Qe=Re/se,Pe=(Re+1)/se,De=$t.lerp,L=De(ce.e,ce.d,Qe),I=De(ce.e,ce.d,Pe);L&&u.suma(De(ce.o.x,ce.p.x,Qe),De(ce.o.z,ce.p.z,Qe),ce.r,ce.q*L),I&&u.suma(De(ce.o.x,ce.p.x,Pe),De(ce.o.z,ce.p.z,Pe),ce.r,-ce.q*I)}u.paso()}if(se&&Ae){for(let Re=0;Re<y.length;Re++)y[Re]=Jr.toHalfFloat(u.u[Re]);m.needsUpdate=!0}le()}};return ke}function Ll(i){let e=new DataView(i),t=e.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),a=new Uint8Array(i,4+t),s=new TextEncoder().encode(JSON.stringify(n.gltf)),r=s.length+3&-4,o=28+r,c=new ArrayBuffer(o+n.bin),l=new DataView(c),h=new Uint8Array(c);l.setUint32(0,1179937895,!0),l.setUint32(4,2,!0),l.setUint32(8,c.byteLength,!0),l.setUint32(12,r,!0),l.setUint32(16,1313821514,!0),h.fill(32,20,20+r),h.set(s,20),l.setUint32(20+r,n.bin,!0),l.setUint32(24+r,5130562,!0);let d=0,f=(u,y)=>{let m=new Uint32Array(u);for(let x=0;x<y;x++)for(let b=0;b<u;b++)m[b]|=a[d++]<<8*x;return m},p=(u,y,m)=>{let x=m===4?4294967295:2**(8*m)-1,b=f(u*y,m);for(let _=0;_<y;_++){let v=0;for(let S=_;S<u*y;S+=y){let M=b[S];v=v+(M>>>1^-(M&1))&x,b[S]=v>>>0}}return b};for(let[u,y,m,x,b]of n.b){let _=o+y;if(u==="i"){let v=p(m,1,4);(b===2?new Uint16Array(c,_,m):new Uint32Array(c,_,m)).set(v)}else if(u==="q"){let v=p(m,x,2),S=new Float32Array(c,_,m*x);for(let M=0;M<S.length;M++)S[M]=b[M%x]+v[M]*b[x]}else if(u==="n"){let v=p(m,2,2),S=new Float32Array(c,_,m*3);for(let M=0;M<m;M++){let g=v[2*M]/b-1,E=v[2*M+1]/b-1,A=1-Math.abs(g)-Math.abs(E);if(A<0){let R=g;g=(1-Math.abs(E))*(R>=0?1:-1),E=(1-Math.abs(R))*(E>=0?1:-1)}let w=Math.hypot(g,E,A);S[3*M]=g/w,S[3*M+1]=E/w,S[3*M+2]=A/w}}else if(u==="h"){let v=p(m,x,2);new Uint16Array(c,_,m*x).set(v)}else if(u==="b"){let v=p(m,x,1);h.set(v,_)}else h.set(a.subarray(d,d+m),_),d+=m}return c}function Ul(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),a=new Set(Object.keys(i[0].morphAttributes)),s={},r={},o=i[0].morphTargetsRelative,c=new _t;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let d=i[h],f=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!a.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.morphAttributes[u]),p++}if(p!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let u;if(t)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(t){let h=0,d=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let u=0;u<p.count;++u)d.push(p.getX(u)+h);h+=i[f].attributes.position.count}c.setIndex(d)}for(let h in s){let d=am(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in r){let d=r[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){let p=[];for(let y=0;y<r[h].length;++y)p.push(r[h][y][f]);let u=am(p);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(u)}}}return c}function am(i){let e,t,n,a=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?fn:h.gpuType;if(a===-1&&(a=d),a!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let r=new e(s),o=new Rt(r,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let f=0,p=h.count;f<p;f++)for(let u=0;u<t;u++){let y=h.getComponent(f,u);o.setComponent(f+d,u,y)}}else r.set(h.array,c);c+=h.count*t}return a!==void 0&&(o.gpuType=a),o}var p_=new Float64Array(1),BS=new Int32Array(p_.buffer);function Ld(i,e){if(e===nd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Hs||e===co){let t=i.getIndex();if(t===null){let s=[],r=i.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,a=[];if(e===Hs)for(let s=1;s<=n;s++)a.push(t.getX(0)),a.push(t.getX(s)),a.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(a.push(t.getX(s)),a.push(t.getX(s+1)),a.push(t.getX(s+2))):(a.push(t.getX(s+2)),a.push(t.getX(s+1)),a.push(t.getX(s)));return a.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(a),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Dl(i){let e=new Map,t=new Map,n=i.clone();return sm(i,n,function(a,s){e.set(s,a),t.set(a,s)}),n.traverse(function(a){if(!a.isSkinnedMesh)return;let s=a,r=e.get(a),o=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function sm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)sm(i.children[n],e.children[n],t)}var Ys=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Fl(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fl(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new eu(t)})}load(e,t,n,a){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let l=Xi.extractUrlBase(e);r=Xi.resolveURL(l,this.path)}else r=Xi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){a?a(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ps(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,r,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,a){let s,r={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===hm){try{r[xt.KHR_BINARY_GLTF]=new tu(e)}catch(d){a&&a(d);return}s=JSON.parse(r[xt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new cu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,r[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(d){case xt.KHR_MATERIALS_UNLIT:r[d]=new Bd;break;case xt.KHR_DRACO_MESH_COMPRESSION:r[d]=new nu(s,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:r[d]=new iu;break;case xt.KHR_MESH_QUANTIZATION:r[d]=new au;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,a)}parseAsync(e,t){let n=this;return new Promise(function(a,s){n.parse(e,t,a,s)})}};function m_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Od=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,a=t.length;n<a;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,a=t.cache.get(n);if(a)return a;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Ge(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],gn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new xa(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ga(h),l.distance=d;break;case"spot":l=new qr(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),a=Promise.resolve(l),t.cache.add(n,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Bd=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,n){let a=[];e.color=new Ge(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],gn),e.opacity=r[3]}s.baseColorTexture!==void 0&&a.push(n.assignTexture(e,"map",s.baseColorTexture,Gt))}return Promise.all(a)}},zd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},kd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(s,s)}return Promise.all(a)}},Hd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(a)}},Vd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Gd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(a)}},Wd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];if(t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Gt)),n.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(a)}},jd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(a)}},Xd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(s[0],s[1],s[2],gn),Promise.all(a)}},qd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Yd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(s[0],s[1],s[2],gn),n.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Gt)),Promise.all(a)}},Kd=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(a)}},Jd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return zt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(a)}},Zd=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,a=n.textures[e];if(!a.extensions||!a.extensions[this.name])return null;let s=a.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}},$d=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,a=n.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=a.images[r.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}},Qd=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,a=n.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=a.images[r.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}},Fl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let a=n.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=a.byteOffset||0,l=a.byteLength||0,h=a.count,d=a.byteStride,f=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,d,f,a.mode,a.filter).then(function(p){return p.buffer}):r.ready.then(function(){let p=new ArrayBuffer(h*d);return r.decodeGltfBuffer(new Uint8Array(p),h,d,f,a.mode,a.filter),p})})}else return null}},eu=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let a=t.meshes[n.mesh];for(let l of a.primitives)if(l.mode!==Xn.TRIANGLES&&l.mode!==Xn.TRIANGLE_STRIP&&l.mode!==Xn.TRIANGLE_FAN&&l.mode!==void 0)return null;let r=n.extensions[this.name].attributes,o=[],c={};for(let l in r)o.push(this.parser.getDependency("accessor",r[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],f=l[0].count,p=[];for(let u of d){let y=new tt,m=new z,x=new yt,b=new z(1,1,1),_=new un(u.geometry,u.material,f);for(let S=0;S<f;S++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,S),c.SCALE&&b.fromBufferAttribute(c.SCALE,S),_.setMatrixAt(S,y.compose(m,x,b));let v=null;for(let S in c)if(S==="_COLOR_0"){let M=c[S];_.instanceColor=new zi(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let g=_.geometry;v=new _t,v.name=g.name;for(let E in g.attributes)v.setAttribute(E,g.attributes[E]);for(let E in g.morphAttributes)v.morphAttributes[E]=g.morphAttributes[E];g.index!==null&&v.setIndex(g.index),v.morphTargetsRelative=g.morphTargetsRelative;for(let E of g.groups)v.addGroup(E.start,E.count,E.materialIndex);g.boundingBox!==null&&(v.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(v.boundingSphere=g.boundingSphere.clone()),v.drawRange.start=g.drawRange.start,v.drawRange.count=g.drawRange.count,v.userData=Object.assign({},g.userData),_.geometry=v}let M=c[S];v.setAttribute(S,new zi(M.array,M.itemSize,M.normalized))}Ot.prototype.copy.call(_,u),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},hm="glTF",xo=12,rm={JSON:1313821514,BIN:5130562},tu=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let a=this.header.length-xo,s=new DataView(e,xo),r=0;for(;r<a;){let o=s.getUint32(r,!0);r+=4;let c=s.getUint32(r,!0);if(r+=4,c===rm.JSON){let l=new Uint8Array(e,xo+r,o);this.content=n.decode(l)}else if(c===rm.BIN){let l=xo+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,a=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(let h in r){let d=ru[h]||h.toLowerCase();o[d]=r[h]}for(let h in e.attributes){let d=ru[h]||h.toLowerCase();if(r[h]!==void 0){let f=n.accessors[e.attributes[h]],p=qs[f.componentType];l[d]=p.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,f){a.decodeDracoFile(h,function(p){for(let u in p.attributes){let y=p.attributes[u],m=c[u];m!==void 0&&(y.normalized=m)}d(p)},o,l,gn,f)})})}},iu=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),a=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*a,e.offset.x,-e.repeat.x*a,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},au=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},Ol=class extends _i{constructor(e,t,n,a){super(e,t,n,a)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a*3+a;for(let r=0;r!==a;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=a-t,d=(n-t)/h,f=d*d,p=f*d,u=e*l,y=u-l,m=-2*p+3*f,x=p-f,b=1-m,_=x-f+d;for(let v=0;v!==o;v++){let S=r[y+v+o],M=r[y+v+c]*h,g=r[u+v+o],E=r[u+v]*h;s[v]=b*S+_*M+m*g+x*E}return s}},g_=new yt,su=class extends Ol{interpolate_(e,t,n,a){let s=super.interpolate_(e,t,n,a);return g_.fromArray(s).normalize().toArray(s),s}},Xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},om={9728:Lt,9729:Ht,9984:Bs,9985:Oc,9986:to,9987:Ai},cm={33071:kn,33648:bs,10497:ha},Ud={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ru={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ma={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},b_={CUBICSPLINE:void 0,LINEAR:La,STEP:Pa},Dd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function x_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Si})),i.DefaultMaterial}function Ja(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function y_(i,e,t){let n=!1,a=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(a=!0),d.COLOR_0!==void 0&&(s=!0),n&&a&&s)break}if(!n&&!a&&!s)return Promise.resolve(i);let r=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;r.push(f)}if(a){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(f)}if(s){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],f=l[2];return n&&(i.morphAttributes.position=h),a&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function v_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,a=t.length;n<a;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function __(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fd(t.attributes):e=i.indices+":"+Fd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,a=i.targets.length;n<a;n++)e+=":"+Fd(i.targets[n]);return e}function Fd(i){let e="",t=Object.keys(i).sort();for(let n=0,a=t.length;n<a;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ou(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function M_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var S_=new tt,cu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new m_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,a=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);a=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||s&&r<98?(this.textureLoader=new jr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Yr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ps(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let o={scene:r[0][a.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:a.asset,parser:n,userData:{}};return Ja(s,o,a),Ci(o,a),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let a=0,s=t.length;a<s;a++){let r=t[a].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let a=0,s=e.length;a<s;a++){let r=e[a];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let a=n.clone(),s=(r,o)=>{let c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(let[l,h]of r.children.entries())s(h,o.children[l])};return s(n,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let a=e(t[n]);if(a)return a}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let a=0;a<t.length;a++){let s=e(t[a]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,a=this.cache.get(n);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(n,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let a=this.options;return new Promise(function(s,r){n.load(Xi.resolveURL(t.uri,a.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let a=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+a)})}loadAccessor(e){let t=this,n=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){let r=Ud[a.type],o=qs[a.componentType],c=a.normalized===!0,l=new o(a.count*r);return Promise.resolve(new Rt(l,r,c))}let s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(r){let o=r[0],c=Ud[a.type],l=qs[a.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,f=a.byteOffset||0,p=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,u=a.normalized===!0,y,m;if(p&&p!==d){let x=Math.floor(f/p),b="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+x+":"+a.count,_=t.cache.get(b);_||(y=new l(o,x*p,a.count*p/h),_=new Ss(y,p/h),t.cache.add(b,_)),m=new Es(_,c,f%p/h,u)}else o===null?y=new l(a.count*c):y=new l(o,f,a.count*c),m=new Rt(y,c,u);if(a.sparse!==void 0){let x=Ud.SCALAR,b=qs[a.sparse.indices.componentType],_=a.sparse.indices.byteOffset||0,v=a.sparse.values.byteOffset||0,S=new b(r[1],_,a.sparse.count*x),M=new l(r[2],v,a.sparse.count*c);o!==null&&(m=new Rt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,E=S.length;g<E;g++){let A=S[g];if(m.setX(A,M[g*c]),c>=2&&m.setY(A,M[g*c+1]),c>=3&&m.setZ(A,M[g*c+2]),c>=4&&m.setW(A,M[g*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=u}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],o=this.textureLoader;if(r.uri){let c=n.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let a=this,s=this.json,r=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(s.samplers||{})[r.sampler]||{};return h.magFilter=om[f.magFilter]||Ht,h.minFilter=om[f.minFilter]||Ai,h.wrapS=cm[f.wrapS]||ha,h.wrapT=cm[f.wrapT]||ha,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Lt&&h.minFilter!==Ht,a.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,a=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let r=a.images[e],o=self.URL||self.webkitURL,c=r.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=n.getDependency("bufferView",r.bufferView).then(function(f){return new Promise(function(p,u){t.parse(f,p,u)})});else{if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(f){l=!0;let p=new Blob([f],{type:r.mimeType});return c=o.createObjectURL(p),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(p,u){let y=p;t.isImageBitmapLoader===!0&&(y=function(m){let x=new Zt(m);x.needsUpdate=!0,p(x)}),t.load(Xi.resolveURL(f,s.path),y,void 0,u)})})}let d=h.then(function(f){return l===!0&&o.revokeObjectURL(c),Ci(f,r),f.userData.mimeType=r.mimeType||M_(r.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,a){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[xt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(r);r=s.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,c)}}return a!==void 0&&(r.colorSpace=a),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,a=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new fa,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ts,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(a||s||r){let o="ClonedMaterial:"+n.uuid+":";a&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),r&&(c.flatShading=!0),a&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return qt}loadMaterial(e){let t=this,n=this.json,a=this.extensions,s=n.materials[e],r,o={},c=s.extensions||{},l=[];if(c[xt.KHR_MATERIALS_UNLIT]){let d=a[xt.KHR_MATERIALS_UNLIT];r=d.getMaterialType(),l.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new Ge(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],gn),o.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Gt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Ut);let h=s.alphaMode||Dd.OPAQUE;if(h===Dd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Dd.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Xt&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new xe(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&r!==Xt&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Xt){let d=s.emissiveFactor;o.emissive=new Ge().setRGB(d[0],d[1],d[2],gn)}return s.emissiveTexture!==void 0&&r!==Xt&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Gt)),Promise.all(l).then(function(){let d=new r(o);return s.name&&(d.name=s.name),Ci(d,s),t.associations.set(d,{materials:e}),s.extensions&&Ja(a,d,s),d})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,a=this.primitiveCache;function s(o){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return lm(c,o,t)})}let r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=__(l),d=a[h];if(d)r.push(d.promise);else{let f;l.extensions&&l.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=lm(new _t,l,t),l.mode===Xn.TRIANGLE_STRIP?f=f.then(p=>Ld(p,co)):l.mode===Xn.TRIANGLE_FAN&&(f=f.then(p=>Ld(p,Hs))),a[h]={primitive:l,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,a=this.extensions,s=n.meshes[e],r=s.primitives,o=[];for(let c=0,l=r.length;c<l;c++){let h=r[c].material===void 0?x_(this.cache):this.getDependency("material",r[c].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let p=0,u=h.length;p<u;p++){let y=h[p],m=r[p],x,b=l[p];if(m.mode===Xn.TRIANGLES||m.mode===Xn.TRIANGLE_STRIP||m.mode===Xn.TRIANGLE_FAN||m.mode===void 0){let _=s.isSkinnedMesh===!0,v=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");_&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=_&&v?new Er(y,b):new Mt(y,b),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===Xn.LINES)x=new Tr(y,b);else if(m.mode===Xn.LINE_STRIP)x=new Ba(y,b);else if(m.mode===Xn.LINE_LOOP)x=new wr(y,b);else if(m.mode===Xn.POINTS)x=new ni(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&v_(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Ci(x,s),m.extensions&&Ja(a,x,m),t.assignFinalMaterial(x),d.push(x)}for(let p=0,u=d.length;p<u;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&Ja(a,d[0],s),d[0];let f=new jt;s.extensions&&Ja(a,f,s),t.associations.set(f,{meshes:e});for(let p=0,u=d.length;p<u;p++)f.add(d[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt($t.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(t=new Wa(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let a=0,s=t.joints.length;a<s;a++)n.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){let s=a.pop(),r=a,o=[],c=[];for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d){o.push(d);let f=new tt;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ar(o,c)})}loadAnimation(e){let t=this.json,n=this,a=t.animations[e],s=a.name?a.name:"animation_"+e,r=[],o=[],c=[],l=[],h=[];for(let d=0,f=a.channels.length;d<f;d++){let p=a.channels[d],u=a.samplers[p.sampler],y=p.target,m=y.node,x=a.parameters!==void 0?a.parameters[u.input]:u.input,b=a.parameters!==void 0?a.parameters[u.output]:u.output;y.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",b)),l.push(u),h.push(y))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let f=d[0],p=d[1],u=d[2],y=d[3],m=d[4],x=[];for(let _=0,v=f.length;_<v;_++){let S=f[_],M=p[_],g=u[_],E=y[_],A=m[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let w=n._createAnimationTracks(S,M,g,E,A);if(w)for(let R=0;R<w.length;R++)x.push(w[R])}let b=new ii(s,void 0,x);return Ci(b,a),b})}createNodeMesh(e){let t=this.json,n=this,a=t.nodes[e];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,a.mesh,s);return a.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=a.weights.length;c<l;c++)o.morphTargetInfluences[c]=a.weights[c]}),r})}loadNode(e){let t=this.json,n=this,a=t.nodes[e],s=n._loadNodeShallow(e),r=[],o=a.children||[];for(let l=0,h=o.length;l<h;l++)r.push(n.getDependency("node",o[l]));let c=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([s,Promise.all(r),c]).then(function(l){let h=l[0],d=l[1],f=l[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,S_)});for(let p=0,u=d.length;p<u;p++)h.add(d[p]);if(h.userData.pivot!==void 0&&d.length>0){let p=h.userData.pivot,u=d[0];h.pivot=new z().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],u.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?a.createUniqueName(s.name):"",o=[],c=a._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(a.getDependency("camera",s.camera).then(function(l){return a._getNodeRef(a.cameraCache,s.camera,l)})),a._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new As:l.length>1?h=new jt:l.length===1?h=l[0]:h=new Ot,h!==l[0])for(let d=0,f=l.length;d<f;d++)h.add(l[d]);if(s.name&&(h.userData.name=s.name,h.name=r),Ci(h,s),s.extensions&&Ja(n,h,s),s.matrix!==void 0){let d=new tt;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!a.associations.has(h))a.associations.set(h,{});else if(s.mesh!==void 0&&a.meshCache.refs[s.mesh]>1){let d=a.associations.get(h);a.associations.set(h,{...d})}return a.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],a=this,s=new jt;n.name&&(s.name=a.createUniqueName(n.name)),Ci(s,n),n.extensions&&Ja(t,s,n);let r=n.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(a.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let f=c[h];f.parent!==null?s.add(Dl(f)):s.add(f)}let l=h=>{let d=new Map;for(let[f,p]of a.associations)(f instanceof dn||f instanceof Zt)&&d.set(f,p);return h.traverse(f=>{let p=a.associations.get(f);p!=null&&d.set(f,p)}),d};return a.associations=l(s),s})}_createAnimationTracks(e,t,n,a,s){let r=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Ma[s.path]===Ma.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Ma[s.path]){case Ma.weights:h=Gi;break;case Ma.rotation:h=Wi;break;case Ma.translation:case Ma.scale:h=ba;break;default:n.itemSize===1?h=Gi:h=ba;break}let d=a.interpolation!==void 0?b_[a.interpolation]:La,f=this._getArrayFromAccessor(n);for(let p=0,u=c.length;p<u;p++){let y=new h(c[p]+"."+Ma[s.path],t.array,f,d);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),r.push(y)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ou(t.constructor),a=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)a[s]=t[s]*n;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let a=this instanceof Wi?su:Ol;return new a(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function E_(i,e,t){let n=e.attributes,a=new Pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(a.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),o.normalized){let h=ou(qs[o.componentType]);a.min.multiplyScalar(h),a.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new z,c=new z;for(let l=0,h=s.length;l<h;l++){let d=s[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],p=f.min,u=f.max;if(p!==void 0&&u!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(u[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(u[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(u[2]))),f.normalized){let y=ou(qs[f.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}i.boundingBox=a;let r=new hn;a.getCenter(r.center),r.radius=a.min.distanceTo(a.max)/2,i.boundingSphere=r}function lm(i,e,t){let n=e.attributes,a=[];function s(r,o){return t.getDependency("accessor",r).then(function(c){i.setAttribute(o,c)})}for(let r in n){let o=ru[r]||r.toLowerCase();o in i.attributes||a.push(s(n[r],o))}if(e.indices!==void 0&&!i.index){let r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});a.push(r)}return bt.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),Ci(i,e),E_(i,e,t),Promise.all(a).then(function(){return e.targets!==void 0?y_(i,e.targets,t):i})}async function hu(i){let e=new Uint8Array(await new Blob(i).arrayBuffer());return e[0]!==31||e[1]!==139?e.buffer:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var lu={},Bl=i=>lu[i]??=fetch(i+".bin.gz?v=1d3a361ed8").then(e=>{if(!e.ok)throw Error(e.status);return e.arrayBuffer()}).catch(e=>{throw delete lu[i],e}),dm=()=>{Bl("deporte").catch(()=>{}).then(()=>Bl("urbano")).then(()=>Bl("vestido")).catch(()=>{})};function um({raiz:i,ropa:e,filtro:t=8,nueva:n,cambia:a,gira:s}){let r={calle:Promise.resolve()},o="calle",c=l=>r[l]??=(async()=>{l==="vestido"&&await c("urbano");let h=await hu([await Bl(l)]);await _a();let d=Ll(h);await _a();let f=await new Ys().parseAsync(d,""),p=[];await _a(),lu[l]=null;let u=null;i.traverse(m=>{m.name.startsWith("Ropa_")&&m.isSkinnedMesh&&(u??=m)}),f.scene.traverse(m=>{m.isSkinnedMesh&&p.push(m)});let y=new Map(u.skeleton.bones.map((m,x)=>[m.name,x]));if(!p.length||p.some(m=>m.skeleton.bones.some((x,b)=>y.get(x.name)!==b)))throw Error("huesos");for(let m of p)m.visible=!1,m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0,m.material.map&&(m.material.map.anisotropy=t),u.parent.add(m),m.bind(u.skeleton,u.bindMatrix);e.suma(p),await n?.(p)})().catch(h=>{throw delete r[l],h});return{trae:c,prepara(){return c("deporte").catch(()=>{}).then(()=>c("urbano")).then(()=>c("vestido")).catch(()=>{})},async pon(l,h){if(o=l,await c(l),h?.(),o!==l)return;let d=()=>{if(o===l){e.pon(l);try{localStorage.setItem("dise-traje",l)}catch{}a(l)}};s&&e.cual!==l?await s(d,l):d()},tiene:l=>e.tiene(l),get cual(){return e.cual},get guardado(){try{let l=localStorage.getItem("dise-traje");return["deporte","urbano","vestido"].includes(l)?l:"calle"}catch{return"calle"}}}}var du=(function(){var i="b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuecj:Gdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXq;y;WeQdbk;r:herYue99iuY99Xue9:D998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:H:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd:m:H:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbhLasc:Cefasyd;8egecdtfaLBdbasaLBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:H:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:H:cjbHjjjjbbhOasc:Cefasyd;8egHcdtfaOBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhQasc:Cefasyd;8egHcdtfaQBdbasaHcefBd;8eaOaQaialavazasc:Cefz:djjjbalcbyd1:H:cjbHjjjjbbhYasc:Cefasyd;8egHcdtfaYBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8ea3cbyd1:H:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaHcFeaez:tjjjbh5aAcFeaez:tjjjbh8EdnalTmbindnaLa8AgAcefg8AcdtfydbgCaLaAcdtgefydbgHSmbaCaH9Rh8FaEaHcitfhaa8Eaefhha5aefhKcbhCindndnaaaCcitfydbgXaA9hmbaKaABdbahaABdbxekdnaLaXcdtggfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheinaeydbaASmdaecwfheaHcufgHmbkka8EagfgeaAaXaeydbcuSEBdbaKaXaAaKydbcuSEBdbkaCcefgCa8F9hmbkka8Aal9hmbkaOhHaQhAa5hXa8EhCcbheindndnaeaHydbgK9hmbdnaeaAydbgK9hmbaXydbhKdnaCydbg8Fcu9hmbaKcu9hmbaYaefcb86bbxikdna8FcuSmbaKcuSmbaea8FSmbaOa8FcdtfydbaOaKcdtfydb9hmbaYaefcd86bbxikaYaefhadnaea8FSmbaeaKSmbaace86bbxikaacl86bbxdkdnaeaQaKcdtg8Ffydb9hmbdnaCydbgacuSmbaeaaSmbaXydbggcuSmbaeagSmba8Ea8FfydbghcuSmbahaKSmba5a8Ffydbg8FcuSmba8FaKSmbdnaOaacdtfydbgKaOa8Fcdtfydb9hmbaKaOagcdtfydbg8FSmba8FaOahcdtfydb9hmbaYaefcd86bbxlkaYaefcl86bbxikaYaefcl86bbxdkaYaefcl86bbxekaYaefaYaKfRbb86bbkaHclfhHaAclfhAaXclfhXaCclfhCalaecefge9hmbkdnamcaGTmbcbh8JindndnaYa8Jfg8KRbbg8Lc9:fPibebekdndndnaOa8Jcdtfydbgea8J9hmbdnaqmbcbh8FxdkdnazTmbcbh8Fa8JheinaqazaecdtgefydbfRbbce4a8FVceGh8FaQaefydbgea8J9hmbxikkcbh8Fa8JheinaqaefRbbce4a8FVceGh8FaQaecdtfydbgea8J9hmbxdkkaYaefRbbhexeka8JheindnaLaecdtg8AfgeclfydbgHaeydbgeSmbaHae9RhgaEaecitfhhaOa8AfhacbhKinahaKcitfydbgXhednindnaLaecdtgCfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheaaydbhAdninaOaeydbcdtfydbaASmeaecwfheaHcufgHTmdxbkkcbhexdkaQaCfydbgeaX9hmbkceheka8FaeVh8FaKcefgKag9hmbkkaQa8Afydbgea8J9hmbka8Lcia8FceGEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaOhHalhAindnaqaeydbfRbbceGTmbaYaHydbfcl86bbkaeclfheaHclfhHaAcufgAmbxdkkaqheaOhHalhAindnaeRbbceGTmbaYaHydbfcl86bbkaecefheaHclfhHaAcufgAmbkkaOhealhAaYhHindnaYaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaAcufgAmbkkamceGTmbaYhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbh8Mcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh8Nasc:Cefasyd;8egecdtfa8NBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Naialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4hgdnazTmbaCcdthhcbh8Fa8Phainaoaza8Fcdtfydbag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbxdkkaCcdthhcbh8Fa8Phainaoa8Fag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbkkcualc8S2gHalc;D;O;f8U0EgXcbyd1:H:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaHz:tjjjbhIcbh8RcbhgdnaCTmbcbh8MaXcbyd1:H:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:H:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:H:cjbHjjjjbbh8Masc:Cefasyd;8egHcdtfa8MBdbasaHcefBd;8ea8Mcbaez:tjjjb8AkdnadTmbcbhKabhHina8NaHclfydbg8Fcx2fgeIdba8NaHydbgacx2fgAIdbg8S:tgRa8NaHcwfydbghcx2fgXIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaXIdba8S:tg8XN:tg8Ya8YNa8WaXIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaOaacdtfydbgXc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaOa8Fcdtfydbg8Fc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaOahcdtfydbgac8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8MTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8MaXcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8Ma8Fcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8Maacltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaHcxfhHaKcifgKad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhHaOhXazhKaIhea8NhAindnaHaXydb9hmbaHh8FdnazTmbaKydbh8Fka80hRdnaqTmbJbbjZa80aqa8FfRbbclGEhRkaecxfg8Fa8FIdbJbbbbMUdbaeczfg8Fa8FIdbJbbbbMUdbaecCfg8Fa8FIdbJbbbbMUdbaeaRaecyfg8FIdbg8YNgRaeIdbMUdbaeclfgaaRaaIdbMUdbaecwfgaaRaaIdbMUdbaecKfgaaaIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgaaaIdbaRaAclfIdbg8XN:tUdbaecafgaaaIdbaRa8VN:tUdbaec8KfgaIdbh81a8Fa8YaRMUdbaaa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaXclfhXaKclfhKaec8SfheaAcxfhAalaHcefgH9hmbkkdnadTmbcbh8Aabhainaba8Acdtfh8FcbhHinaYa8FaHc:G:G:cjbfydbcdtfydbgAfRbbhedndnaYaaaHfydbgXfRbbgKc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaKcufcFeGce0mba5aXcdtfydbaA9hmekdnaecufcFeGce0mba8EaAcdtfydbaX9hmekJbbacJbbacJbbbZaecFeGceSEaKcFeGceSEhUdna8Na8FaHc:K:G:cjbfydbcdtfydbcx2fgeIdwa8NaXcx2fgKIdwg86:tg8Sa8NaAcx2fghIdwa86:tg8Xa8XNahIdbaKIdbg8U:tg80a80NahIdlaKIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaeIdba8U:tg83a80Na8VaeIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaOaXcdtfydbc8S2fgeaeIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaea8Wa8XaRa8XNg8SNMg83aeIdlMUdlaea8Ya81aRa81Ng8WNMg8YaeIdwMUdwaeaca8Va8SNMg8SaeIdxMUdxaeaZa8Wa8VNMgUaeIdzMUdzaea8:a8Xa8WNMg8WaeIdCMUdCaea87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaeIdKMUdKaea89a8XaRNMg8XaeId3MUd3aea85a81aRNMg81aeIdaMUdaaea88a86aRN:tgRaeId8KMUd8KaeaBaeIdyMUdyaIaOaAcdtfydbc8S2fgea80aeIdbMUdbaea83aeIdlMUdlaea8YaeIdwMUdwaea8SaeIdxMUdxaeaUaeIdzMUdzaea8WaeIdCMUdCaea8VaeIdKMUdKaea8XaeId3MUd3aea81aeIdaMUdaaeaRaeId8KMUd8KaeaBaeIdyMUdykaHclfgHcx9hmbkaacxfhaa8Acifg8Aad6mbkaCTmbcbhainJbbbbh80a8Nabaacdtfgeclfydbg8Fcx2fgHIdwa8Naeydbghcx2fgAIdwg8Z:tg8Va8VNaHIdbaAIdbg83:tg8Wa8WNaHIdlaAIdlg85:tg8Xa8XNMMg8Sa8Naecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8PahaC2g8JcdtfhHa8Pa8AaC2gDcdtfhAa8Pa8FaC2g8KcdtfhXa8Z:mh9ca85:mhJa83:mh9eascjdfheaChKJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aXIdbaHIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRa9ca8VNaJa8WNa8Ya9ea8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aHclfhHaXclfhXaAclfhAaeczfheaKcufgKmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Fc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8Jcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8Ra8Kcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8RaDcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbkaacifgaad6mbkkcbhAdndnamcwGgTmbJbbbbh8ScbhScbh9hcbh9ixekcbhSa3cbyd1:H:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ecua9ialabadaOz:fjjjbgXcltaXcjjjjiGEcbyd1:H:cjbHjjjjbbh9hasc:Cefasyd;8egecdtfa9hBdbasaecefBd;8ea9haXa9ia8Nalz:gjjjbJFFuuh8SaXTmba9hheaXhHinaeIdbgRa8Sa8SaR9EEh8SaeclfheaHcufgHmbkaXhSkdnalTmbaLclfheaLydbhXaYhHalhKcbhAincbaeydbg8FaX9RaHRbbcpeGEaAfhAaHcefhHaeclfhea8FhXaKcufgKmbkaAce4hAkcuadaA9Rcifg6cx2a6c;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ecua6cdta6cFFFFi0Ecbyd1:H:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ea3cbyd1:H:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ealcbyd1:H:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8eaxaxNayJbbjZamclGEgZaZN:vh87JbbbbhUdnadak9nmbdna6ci6mbaCclth9oa9kcwfh9pJbbbbh85JbbbbhUinascNefabadalaOz:cjjjbabh8Acbh9qcbh9rinaba9rcdtfhDcbheindnaOa8AaefydbgAcdtghfydbgXaOaDaec:W:G:cjbfydbcdtfydbgHcdtg8JfydbgKSmbaYaHfRbbgacv2aYaAfRbbg8FfRb;a:G:cjbg8La8Fcv2aafg8KRb;a:G:cjbg3VcFeGTmbdnaKaX9nmba8KRb;G:G:cjbcFeGmekdna8FcufcFeGce0mbaaTmba5ahfydbaH9hmekdna8FTmbaacufcFeGce0mba8Ea8JfydbaA9hmeka9ka9qcx2fgXaHaAa3cFeGgKEBdlaXaAaHaKEBdbaXaKa8LGcb9hBdwa9qcefh9qkaeclfgecx9hmbkdna9rcifg9rad9pmba8Acxfh8Aa9qcifa69nmekka9qTmdcbh8KinaIaOa9ka8Kcx2fghydbgKcdtgXfydbg8Ac8S2fgeIdwa8Nahydlg8Fcx2fgHIdwg8WNaeIdzaHIdbg8XNaeIdaMgRaRMMa8WNaeIdlaHIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8VdndnahydwgDmbJFFuuh86xekJbbbbJbbjZaIaOa8Fcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8NaKcx2fgHIdwg81NaeIdzaHIdbg80NaeIdaMgBaBMMa81NaeIdlaHIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNh86ka8VaRNhBdnaCTmbagaKc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8FaC2gacdtfhHa8RaKaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8Vxekaga8Fc8S2fgAIdwa8NaKcx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8RaacltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86dndndnaYaKfRbbc9:fPddbekaQaXfydbgXaKSmbaOa8Fcdtfydbh8Jindndna5aXcdtgafydbgecuSmbaOaecdtfydba8JSmekdna8EaafydbgecuSmbaOaecdtfydba8JSmeka8FhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkaBaR:lMhBaQaafydbgXaK9hmbkkaYa8FfRbbci9hmeaDTmeaQa8FcdtfydbgXa8FSmeindndna5aXcdtgafydbgecuSmbaOaecdtfydba8ASmekdna8EaafydbgecuSmbaOaecdtfydba8ASmekaKhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbka86aR:lMh86aQaafydbgXa8F9hmbxdkkdna8Ea5a5aXfydba8FSEaQaXfydbgacdtfydbgXcu9hmbaQa8FcdtfydbhXkagaac8S2fgAIdwa8NaXcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaXaC2g8AcdtfhHa8RaaaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8VxekagaXc8S2fgAIdwa8Naacx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8Ra8AcltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86kaha86aBa86aB9DgeEUdwahaKa8FaeaDcb9hGgeEBdlaha8FaKaeEBdba8Kcefg8Ka9q9hmbkascjdfcbcj;qbz:tjjjb8Aa9phea9qhHinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgAydbhXaAaHBdbaXaHfhHaeclfgecj;qb9hmbkcbhea9phHinascjdfaHydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba0aAcdtfaeBdbaHcxfhHa9qaecefge9hmbkadak9RgAci9Uh9sdnalTmbcbhea9mhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9ta9ncbalz:tjjjbh3aAcO9Uh9ua9sce4h9rcbh8Lcbh8Kdnina9ka0a8Kcdtfydbcx2fg8JIdwgRa879Emea8La9s9pmeJFFuuh8Vdna9ra9q9pmba9ka0a9rcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9u0mdkdna3aOa8JydlgDcdtg9vfg8AydbgAfg9wRbba3aOa8Jydbghcdtg9xfydbgefg9yRbbVmbaYahfRbbh9zdndnaLaecdtfgHclfydbgXaHydbgHSmbaXaH9RhXa8NaAcx2fh8Fa8Naecx2fhaaEaHcitfheindna9maeydbcdtfydbgHaASmba9maeclfydbcdtfydbgKaASmbaHaKSmba8NaKcx2fgKIdba8NaHcx2fgHIdbg8W:tgRaaIdlaHIdlg8X:tg80NaKIdla8X:tg8VaaIdba8W:tgBN:tg8YaRa8FIdla8X:tg86Na8Va8FIdba8W:tg8UN:tg8XNa8VaaIdwaHIdwg81:tg8ZNaKIdwa81:tg8Wa80N:tg80a8Va8FIdwa81:tg83Na8Wa86N:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaXcufgXmbkkdndndndna9zc9:fPdebdkahheina8AydbhAdndna5aecdtgHfydbgecuSmbaOaecdtfydbaASmekdna8EaHfydbgecuSmbaOaecdtfydbaASmekaDheka9maHfaeBdbaQaHfydbgeah9hmbxikkdna8Ea5a5a9xfydbaDSEaQa9xfydbghcdtfydbgecu9hmbaQa9vfydbheka9ma9xfaDBdbaehDka9mahcdtfaDBdbka9yce86bba9wce86bba8JIdwgRaUaUaR9DEhUa9tcefh9tcecda9zceSEa8Lfh8Lxeka9rcefh9rka8Kcefg8Ka9q9hmbkka9tTmddnalTmbcbh8Fcbhhindna9mahcdtgefydbgAahSmbaOaAcdtfydbh8AdnahaOaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya8MTmba8Ma8Acltfgea8MahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmbagaAc8S2fgeagahc8S2gDfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9oaA2haa8RhHaChXinaHaafgeaHa8FfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8JmbJbbbbJbbjZaIaDfgeIdygR:vaRJbbbb9BEaeIdwa8Na8Acx2fgHIdwgRNaeIdzaHIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaHIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85ka8Fa9ofh8Fahcefghal9hmbkcbhHa5heindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa5aXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkcbhHa8EheindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa8EaXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkka85aUaCEh85cbhHabhecbhAindnaOa9maeydbcdtfydbg8FcdtfydbgXaOa9maeclfydbcdtfydbgacdtfydbgKSmbaXaOa9maecwfydbcdtfydbg8AcdtfydbghSmbaKahSmbabaHcdtfgXa8FBdbaXcwfa8ABdbaXclfaaBdbaHcifhHkaecxfheaAcifgAad6mbkdndnaTmbaHhdxekdnaHak0mbaHhdxekdna8Sa859FmbaHhdxekJFFuuh8ScbhdabhecbhAindna9ha9iaeydbgXcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9AabadcdtfgKaXBdbaKclfa9A83dbaRa8Sa8SaR9EEh8SadcifhdkaecxfheaAcifgAaH6mbkkadak0mbxdkkascNefabadalaOz:cjjjbkdndnadak0mbadhaxekdnaTmbadhaxekdna8Sa879FmbadhaxekcehKina8SJbb;aZNgRa87aRa879DEh8WJbbbbhRdnaSTmba9hheaShHinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaHcufgHmbkkJFFuuh8ScbhaabhecbhHindna9ha9iaeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9AabaacdtfgXaABdbaXclfa9A83dba8Va8Sa8Sa8V9EEh8SaacifhakaecxfheaHcifgHad6mbkdnaKaaad9hVceGmbadhaxdkaRaUaUaR9DEhUaaak9nmecbhKaahda8Sa879FmbkkdnamcjjjjdGTmba9ncbalz:tjjjbh8AdnaaTmbabheaahHina8AaeydbgAfce86bba8AaOaAcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabaaalaOz:cjjjbdndnalTmbcbhXindna8AaXfRbbTmbdnaYaXfRbbgecl0mbceaetcQGmekdnaOaXcdtg8FfydbgeaXSmba8NaXcx2fgHa8Naecx2fgeydwBdwaHae8Pdb83dbxekaIaXc8S2fgKIdygcacJL:3;rUNgRMh87aKIdwg9BaRMh8SaKIdlg9CaRMh8UaKIdbg9DaRMh81aKIdag9EaRa8NaXcx2fg8JIdwg88N:th8ZaKId3g9FaRa8JIdlg89N:th83aKIdKg9Ga8JIdbg8:aRN:th80JbbbbhnaKIdCg9HJbbbbMh85aKIdzg9IJbbbbMhBaKIdxg9JJbbbbMh86dndnaCTmbaXhAinJbbbba87agaAc8S2fgHIdygR:vaRJbbbb9BEhRa8RaAaC2cltfheaHIdaa87Na8ZMh8ZaHId3a87Na83Mh83aHIdKa87Na80Mh80aHIdCa87Na85Mh85aHIdza87NaBMhBaHIdxa87Na86Mh86aHIdwa87Na8SMh8SaHIdla87Na8UMh8UaHIdba87Na81Mh81aChHina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaHcufgHmbkaQaAcdtfydbgAaX9hmbka8MTmba8MaXcltfgeIdxhxaeIdwh9caeIdlhJaeIdbhRxekJbbbbhxJbbbbh9cJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83a9caRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vg9c:mhJdnJbbbbaRaRa81:vg9eN:ta86a9cN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80Nax:tMMa86:vhnka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:manNa8W:ma8ZanNa83aB:vMgBNa8V:maJanNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aLa8FfgeclfydbgHaeydbge9RhhaEaecitfh8FJbbbbhRdnaHaeSgDmbJbbbbhRa8FheahhAina8Naeclfydbcx2fgHIdwa88:tg8Va8VNaHIdba8::tg8Va8VNaHIdla89:tg8Va8VNMMg8Va8Naeydbcx2fgHIdwa88:tg8Wa8WNaHIdba8::tg8Wa8WNaHIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaKId8KhndnaDmbina8Na8Fclfydbcx2fgeIdba8Na8Fydbcx2fgHIdbg8W:tgRa89aHIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aHIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9Fmda8Fcwfh8FahcufghmbkkJbbbbJbbjZac:vacJbbbb9BEgRa9BaBNa9Ia87Na9EMg8Va8VMMaBNa9Ca85Na9HaBNa9FMg8Va8VMMa85Na9Da87Na9Ja85Na9GMg8Va8VMMa87NanMMM:lNaRa9Ba88Na9Ia8:Na9EMg8Va8VMMa88Na9Ca89Na9Ha88Na9FMg8Va8VMMa89Na9Da8:Na9Ja89Na9GMg8Va8VMMa8:NanMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaXcefgXal9hmbkdnaCmbcbhCxdkcbhXindna8AaXfRbbTmbaOaXcdtgefydbaX9hmbaYaXfhhaQaefh8Ja8NaXcx2fhAa8PaXaC2cdtfhDcbhEincuhLdnahRbbci9hmbaXhLa8JydbgeaXSmba8PaEcdtgHfhKaDaHfIdbhRaXhLinaLhHcuhLdnaKaeaC2cdtfIdbaR9CmbaHcuSmbaHhLagaec8S2fIdyagaHc8S2fIdy9ETmbaehLkaQaecdtfydbgeaX9hmbkka8PaEcdtfhKa8RaEcltfh8FaXheinaKaeaC2cdtfJbbbbJbbjZagaeaLaLcuSEgHc8S2fIdygR:vaRJbbbb9BEa8FaHaC2cltfgHIdwaAIdwNaHIdbaAIdbNaHIdlaAIdlNMMaHIdxMNUdbaQaecdtfydbgeaX9hmbkaEcefgEaC9hmbkkaXcefgXal9hmbxdkkaCmbcbhCkaiavaoarawaCala8Na8Pazasayasc1efaYa8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaaTmbabhecbhLinaYaeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna5aAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8EaOcdtfydbaASEhCkaeaQaCVaAVBdbaYaOfRbbc3th8Fcjjjj94hCcjjjj94hQdna5aOcdtfydbaHSmbcjjjj94cba8EaHcdtfydbaOSEhQkaKa8FaQVaOVBdbaYaHfRbbc3thOdna5aHcdtfydbaASmbcjjjj94cba8EaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaa6mbkkdnazTmbaaTmbaaheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPaZaU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd:m:H:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8Kjjjjbaak;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:H:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:H:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:g8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:H:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:H:cjbHjjjjbbgKBdCaqciBd2aqamcbyd1:H:cjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0EhvkcbhXaqavcbyd1:H:cjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinaxaiclfydbgrcx2fgvIdbaxaiydbgocx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaocdtfydbgvazarcdtfydbgASavazaYcdtfydbgrSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOarc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiaXcifgXad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:H:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:H:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaPmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd1:H:cjbHjjjjbbgHBdyaHcFeaiz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd:m:H:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:H:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd1:H:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:H:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd:m:H:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk:WCoDud99vue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:H:cjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:H:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhCcbhXadhQcbhLinaeaCcufgiaeai9iEaPcefaeaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kdnaQ:ZgKaH:taD:YgOaC:Y:tg8ENaX:Zg8Fa3:Zga:tNa8FaH:taOaP:Y:tghNaaaK:tNMggJbbbb9BmbaKa8F:taha8EaaaH:tNNNag:vaOMhOkaPaDa3ar0giEhPaXa3aiEhXdna3arSmbaDaCaiEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaCfcd9Theka3aQaiEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekcbhiawakcbyd1:H:cjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgCfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aCfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:H:cjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgCaDcFFFFi0Egicbyd1:H:cjbHjjjjbbgeBdaawcoBd2awaicbyd1:H:cjbHjjjjbbgEBd8KaecFeaCz:tjjjbh3dnadTmbaoJbbjZJbbjZaK:vaPceSENgOaONhKaxcdthxalheinaKaec;8:G:cjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aCzMjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd:m:H:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:H:cjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd:m:H:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd:q:H:cjbgeabcifc98GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:H:cjbgeabcrfc94GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:H:cjbge9Rcifc98GaefgbBd:q:H:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Kedbcj:Gdk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1:Hdkxebbbdbbb:G:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(a(i),{}).then(function(b){t=b.instance,t.exports.__wasm_call_ctors()});function a(b){for(var _=new Uint8Array(b.length),v=0;v<b.length;++v){var S=b.charCodeAt(v);_[v]=S>96?S-97:S>64?S-39:S+4}for(var M=0,v=0;v<b.length;++v)_[M++]=_[v]<60?e[_[v]]:(_[v]-60)*64+_[++v];return _.buffer.slice(0,M)}function s(b){if(!b)throw new Error("Assertion failed")}function r(b){return new Uint8Array(b.buffer,b.byteOffset,b.byteLength)}function o(b,_,v,S){var M=t.exports.sbrk,g=M(v*4),E=M(v*S*4),A=new Uint8Array(t.exports.memory.buffer);A.set(r(_),E),b(g,E,v,S*4),A=new Uint8Array(t.exports.memory.buffer);var w=new Uint32Array(v);return new Uint8Array(w.buffer).set(A.subarray(g,g+v*4)),M(g-M(0)),w}function c(b,_,v){var S=t.exports.sbrk,M=S(_.length*4),g=S(v*4),E=new Uint8Array(t.exports.memory.buffer),A=r(_);E.set(A,M);var w=b(g,M,_.length,v);E=new Uint8Array(t.exports.memory.buffer);var R=new Uint32Array(v);new Uint8Array(R.buffer).set(E.subarray(g,g+v*4)),S(M-S(0));for(var D=0;D<_.length;++D)_[D]=R[_[D]];return[R,w]}function l(b){for(var _=0,v=0;v<b.length;++v){var S=b[v];_=_<S?S:_}return _}function h(b,_,v,S,M,g,E,A,w){var R=t.exports.sbrk,D=R(4),F=R(v*4),O=R(M*g),P=R(v*4),X=new Uint8Array(t.exports.memory.buffer);X.set(r(S),O),X.set(r(_),P);var W=b(F,P,v,O,M,g,E,A,w,D);X=new Uint8Array(t.exports.memory.buffer);var G=new Uint32Array(W);r(G).set(X.subarray(F,F+W*4));var Q=new Float32Array(1);return r(Q).set(X.subarray(D,D+4)),R(D-R(0)),[G,Q[0]]}function d(b,_,v,S,M,g,E,A,w,R,D,F,O){var P=t.exports.sbrk,X=P(4),W=P(v*4),G=P(M*g),Q=P(M*A),k=P(w.length*4),re=P(v*4),le=R?P(M):0,ye=new Uint8Array(t.exports.memory.buffer);ye.set(r(S),G),ye.set(r(E),Q),ye.set(r(w),k),ye.set(r(_),re),R&&ye.set(r(R),le);var K=b(W,re,v,G,M,g,Q,A,k,w.length,le,D,F,O,X);ye=new Uint8Array(t.exports.memory.buffer);var ue=new Uint32Array(K);r(ue).set(ye.subarray(W,W+K*4));var ve=new Float32Array(1);return r(ve).set(ye.subarray(X,X+4)),P(X-P(0)),[ue,ve[0]]}function f(b,_,v,S,M,g,E,A,w,R,D,F,O){var P=t.exports.sbrk,X=P(4),W=P(M*g),G=P(M*A),Q=P(w.length*4),k=P(v*4),re=R?P(M):0,le=new Uint8Array(t.exports.memory.buffer);le.set(r(S),W),le.set(r(E),G),le.set(r(w),Q),le.set(r(_),k),R&&le.set(r(R),re);var ye=b(k,v,W,M,g,G,A,Q,w.length,re,D,F,O,X);le=new Uint8Array(t.exports.memory.buffer),r(_).set(le.subarray(k,k+ye*4)),r(S).set(le.subarray(W,W+M*g)),r(E).set(le.subarray(G,G+M*A));var K=new Float32Array(1);return r(K).set(le.subarray(X,X+4)),P(X-P(0)),[ye,K[0]]}function p(b,_,v,S){var M=t.exports.sbrk,g=M(v*S),E=new Uint8Array(t.exports.memory.buffer);E.set(r(_),g);var A=b(g,v,S);return M(g-M(0)),A}function u(b,_,v,S,M,g,E,A){var w=t.exports.sbrk,R=w(A*4),D=w(v*S),F=M?w(v*g):0,O=new Uint8Array(t.exports.memory.buffer);O.set(r(_),D),M&&O.set(r(M),F);var P=b(R,D,v,S,F,g,E,A);O=new Uint8Array(t.exports.memory.buffer);var X=new Uint32Array(P);return r(X).set(O.subarray(R,R+P*4)),w(R-w(0)),X}function y(b,_,v,S,M,g,E,A,w){var R=t.exports.sbrk,D=R(4),F=R(v*4),O=R(M*g),P=R(v*4),X=E?R(M):0,W=new Uint8Array(t.exports.memory.buffer);W.set(r(S),O),W.set(r(_),P),E&&W.set(r(E),X);var G=b(F,P,v,O,M,g,X,A,w,D);W=new Uint8Array(t.exports.memory.buffer);var Q=new Uint32Array(G);r(Q).set(W.subarray(F,F+G*4));var k=new Float32Array(1);return r(k).set(W.subarray(D,D+4)),R(D-R(0)),[Q,k[0]]}function m(b,_,v,S,M,g,E){var A=t.exports.sbrk,w=A(v*4),R=A(M*g),D=A(v*4),F=new Uint8Array(t.exports.memory.buffer);F.set(r(S),R),F.set(r(_),D);var O=b(w,D,v,R,M,g,E);F=new Uint8Array(t.exports.memory.buffer);var P=new Uint32Array(O);return r(P).set(F.subarray(w,w+O*4)),A(w-A(0)),P}var x={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(b){s(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),s(b.length%3==0);var _=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),v=c(t.exports.meshopt_optimizeVertexFetchRemap,_,l(b)+1);if(b!==_)for(var S=0;S<_.length;++S)b[S]=_[S];return v},generatePositionRemap:function(b,_){return s(b instanceof Float32Array),s(b.length%_==0),s(_>=3),o(t.exports.meshopt_generatePositionRemap,b,b.length/_,_)},simplify:function(b,_,v,S,M,g){s(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),s(b.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(S>=0&&S<=b.length),s(S%3==0),s(M>=0);for(var E=0,A=0;A<(g?g.length:0);++A)s(g[A]in x),E|=x[g[A]];var w=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),R=h(t.exports.meshopt_simplify,w,b.length,_,_.length/v,v*4,S,M,E);return R[0]=b instanceof Uint32Array?R[0]:new b.constructor(R[0]),R},simplifyWithAttributes:function(b,_,v,S,M,g,E,A,w,R){s(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),s(b.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(S instanceof Float32Array),s(S.length==M*(_.length/v)),s(M>=0),s(E==null||E instanceof Uint8Array),s(E==null||E.length==_.length/v),s(A>=0&&A<=b.length),s(A%3==0),s(w>=0),s(Array.isArray(g)),s(M>=g.length),s(g.length<=32);for(var D=0;D<g.length;++D)s(g[D]>=0);for(var F=0,D=0;D<(R?R.length:0);++D)s(R[D]in x),F|=x[R[D]];var O=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),P=d(t.exports.meshopt_simplifyWithAttributes,O,b.length,_,_.length/v,v*4,S,M*4,new Float32Array(g),E,A,w,F);return P[0]=b instanceof Uint32Array?P[0]:new b.constructor(P[0]),P},simplifyWithUpdate:function(b,_,v,S,M,g,E,A,w,R){s(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),s(b.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(S instanceof Float32Array),s(S.length==M*(_.length/v)),s(M>=0),s(E==null||E instanceof Uint8Array),s(E==null||E.length==_.length/v),s(A>=0&&A<=b.length),s(A%3==0),s(w>=0),s(Array.isArray(g)),s(M>=g.length),s(g.length<=32);for(var D=0;D<g.length;++D)s(g[D]>=0);for(var F=0,D=0;D<(R?R.length:0);++D)s(R[D]in x),F|=x[R[D]];var O=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),P=f(t.exports.meshopt_simplifyWithUpdate,O,b.length,_,_.length/v,v*4,S,M*4,new Float32Array(g),E,A,w,F);if(b!==O)for(var D=0;D<P[0];++D)b[D]=O[D];return P},getScale:function(b,_){return s(b instanceof Float32Array),s(b.length%_==0),s(_>=3),p(t.exports.meshopt_simplifyScale,b,b.length/_,_*4)},simplifyPoints:function(b,_,v,S,M,g){return s(b instanceof Float32Array),s(b.length%_==0),s(_>=3),s(v>=0&&v<=b.length/_),S?(s(S instanceof Float32Array),s(S.length%M==0),s(M>=3),s(b.length/_==S.length/M),u(t.exports.meshopt_simplifyPoints,b,b.length/_,_*4,S,M*4,g||0,v)):u(t.exports.meshopt_simplifyPoints,b,b.length/_,_*4,void 0,0,0,v)},simplifySloppy:function(b,_,v,S,M,g){s(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),s(b.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(S==null||S instanceof Uint8Array),s(S==null||S.length==_.length/v),s(M>=0&&M<=b.length),s(M%3==0),s(g>=0);var E=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),A=y(t.exports.meshopt_simplifySloppy,E,b.length,_,_.length/v,v*4,S,M,g);return A[0]=b instanceof Uint32Array?A[0]:new b.constructor(A[0]),A},simplifyPrune:function(b,_,v,S){s(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),s(b.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(S>=0);var M=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),g=m(t.exports.meshopt_simplifyPrune,M,b.length,_,_.length/v,v*4,S);return g=b instanceof Uint32Array?g:new b.constructor(g),g}}})();var A_=[.13,.06],T_=[.02,.05],fm=2.6,uu=(i,e)=>{let t=new Float32Array(i.count*e),n=i.isInterleavedBufferAttribute?i.data.array:i.array,a=i.isInterleavedBufferAttribute?i.data.stride:i.itemSize,s=i.offset||0,r=i.normalized?1/(2**(8*n.BYTES_PER_ELEMENT-(n instanceof Uint8Array||n instanceof Uint16Array?0:1))-1):1;for(let o=0;o<i.count;o++)for(let c=0;c<e;c++)t[o*e+c]=n[o*a+s+c]*r;return t};async function pm(i){await du.ready;let e=new WeakMap,t=new z,n=(o,c)=>{let l=c==="Pelo"?[.3,.08]:o.index.count<3e4?[.4,.12]:A_,h=c==="Pelo"?[.006,.05]:o.index.count<3e4?[.006,.05]:T_,d=new Uint32Array(o.index.array),f=o.userData,p=[f.urbano,f.sinTapar].map(A=>A??d.length),u=[0,...p,d.length],y=p[0]<d.length,m=uu(o.attributes.position,3),x=o.attributes.normal&&uu(o.attributes.normal,3),b=o.attributes.uv&&uu(o.attributes.uv,2),_=o.attributes.position.count,v=new Float32Array(_*5);for(let A=0;A<_;A++)x&&v.set(x.subarray(A*3,A*3+3),A*5),b&&v.set(b.subarray(A*2,A*2+2),A*5+3);let S=(A,w,R)=>A.length<900?A:du.simplifyWithAttributes(A,m,3,v,5,[.4,.4,.4,.3,.3],null,Math.floor(A.length/3*w)*3,R,y?["LockBorder"]:[])[0],M=[0,1,2].map(A=>d.subarray(u[A],u[A+1])),g=M.slice(),E=_>65535?Uint32Array:Uint16Array;return[{i:o.index,n:p},...l.map((A,w)=>{let R=g.map((P,X)=>g[X]=S(P,A*M[X].length/Math.max(P.length,1),h[w])),D=new E(R.reduce((P,X)=>P+X.length,0)),F=[],O=0;for(let P of R)D.set(P,O),F.push(O+=P.length);return{i:new Rt(D,1),n:F}})]},a=(o,c)=>{let l=e.get(o)[c],h=o.userData.corte,d=h==null?1/0:l.n[h];o.index===l.i&&o.userData.ver===c&&(d===1/0||d===o.drawRange.count)||(o.index=l.i,o.userData.ver=c,o.setDrawRange(0,d))},s=0,r={fuerza:null,lejos(o,c=null){o.onBeforeRender=()=>{let l=o.geometry,h=e.get(l)?.[2];h&&(l.index=h.i,l.userData.ver=-1,l.setDrawRange(0,c===null?1/0:h.n[c]))},o.onBeforeShadow=()=>{}},suma(o){(o.isObject3D?[o]:o).forEach(c=>c.traverse(l=>{if(!l.isMesh||!l.geometry.index)return;let h=l.geometry;e.has(h)||e.set(h,n(h,l.name)),l.onBeforeRender=(d,f,p)=>a(h,r.fuerza??(p!==i?2:s)),l.onBeforeShadow=()=>a(h,2)}))},mira(o){s=i.position.distanceTo(t.copy(o))*Math.tan(i.fov*Math.PI/360)/.384<(s?fm-.15:fm+.15)?0:1}};return r}var yo=[[2,2048,1],[1.5,2048,1],[1.2,1024,2],[.9,1024,3]];function mm(i,e,t){let n=-1,a=0,s=[],r=0,o=0,c=!1,l=performance.now(),h=60,d=f=>{n=f;let[p,u]=yo[f];i.setPixelRatio(Math.min(devicePixelRatio,p)),e.shadow.mapSize.x!==u&&(e.shadow.mapSize.set(u,u),e.shadow.map?.dispose(),e.shadow.map=null),i.shadowMap.autoUpdate=yo[f][2]===1,i.shadowMap.needsUpdate=!0,s=[],h=20,t(f)};return d(matchMedia("(pointer:coarse)").matches?1:0),document.addEventListener("visibilitychange",()=>{s=[],h=20}),{get nivel(){return n},pon:d,paso(){let f=performance.now(),p=f-l;if(l=f,a++,yo[n][2]>1&&a%yo[n][2]===0&&(i.shadowMap.needsUpdate=!0),c||document.hidden||p>400){p>400&&(s=[],h=20);return}if(h>0){h--;return}if(s.push(p),s.length<50)return;let u=s.sort((y,m)=>y-m)[25];if(s=[],u<=24){r=0;return}if(n<yo.length-1){r||(r=u,o=n),d(n+1);return}c=!0,r&&u>r*.93&&d(o)}}}var w_=.01,gm=.017;function bm(i,e){i.updateMatrixWorld(!0);let t=new z,n=new z,a=["Left","Right"].map(c=>{let l=i.getObjectByName(c+"Foot"),h=i.getObjectByName(c+"ToeBase");return l.getWorldPosition(t),h.getWorldPosition(n),{q:[[l,l.worldToLocal(new z(t.x,e,t.z-.035))],[h,h.worldToLocal(new z(n.x,e,n.z+.01))]],aire:!1,alto:0,calla:0,solto:9}}),s=!1,r=!0,o=[];return{olvida(){r=!0,s=!1},mira(c,l=e){return o.length=0,a.forEach((h,d)=>{let f=9;for(let[p,u]of h.q)f=Math.min(f,p.localToWorld(t.copy(u)).y-l);if(h.calla-=c,h.solto+=c,r){h.aire=f>gm,h.alto=0,h.solto=9;return}if(h.aire){if(h.alto=Math.max(h.alto,f),f<w_&&(h.aire=!1,h.calla<=0)){let p=Math.min(1,.14+h.alto*1.5);o.push({tipo:s?"cae":"paso",pie:d,f:p}),s&&(s=!1,a[1-d].calla=.18),h.calla=.12}}else if(f>gm){h.aire=!0,h.alto=f,h.solto=0;let p=a[1-d];p.aire&&p.solto<.05?(s=!0,o.push({tipo:"despega",f:.6})):s=!1}}),r=!1,o}}}var R_={Aplaudir:[.4,(i,e,t)=>i.toca("palmada",t*(.75+Math.random()*.25))],Bailar:[.25,(i,e)=>i.toca("ritmo",e%32)]};function xm(i){let e="",t=0;return{mira(n,a,s=1){n!==e&&(e=n,t=a<.05?-1e-6:a);let r=R_[n];if(r){let o=Math.floor(t/r[0]+1e-4),c=Math.floor(a/r[0]+1e-4);(t<0||o!==c)&&r[1](i,c,s)}else n==="Beso"&&t<1.52&&a>=1.52&&i.toca("beso");t=a}}}var I_=[0,2,4,7,9,12,14,16,19,21],vt=i=>523.25*2**(i/12);function C_(i,e){let t=(u,y)=>u+Math.random()*(y-u),n=i.sampleRate*2,a=i.createBuffer(1,n,i.sampleRate),s=a.getChannelData(0);for(let u=0;u<n;u++)s[u]=Math.random()*2-1;let r=u=>{if(!u||!i.createStereoPanner)return e;let y=i.createStereoPanner();return y.pan.value=u,y.connect(e),y},o=(u,y,m,x,b)=>{let _=i.createGain();return _.gain.setValueAtTime(0,u),_.gain.linearRampToValueAtTime(y,u+m),_.gain.exponentialRampToValueAtTime(y*.001,u+m+x),_.gain.linearRampToValueAtTime(0,u+m+x+.01),_.connect(b),_},c=(u,y,m,x,b,_,v,S,M=e)=>{let g=i.createBufferSource(),E=i.createBiquadFilter();g.buffer=a,g.loop=!0,E.type=y,E.Q.value=b,E.frequency.setValueAtTime(m,u),E.frequency.exponentialRampToValueAtTime(x,u+v+S),g.connect(E).connect(o(u,_,v,S,M)),g.start(u,Math.random()*1.9),g.stop(u+v+S+.02)},l=(u,y,m,x,b,_,v,S=e)=>{let M=i.createOscillator();M.type=y,M.frequency.setValueAtTime(m,u),M.frequency.exponentialRampToValueAtTime(x,u+_+v),M.connect(o(u,b,_,v,S)),M.start(u),M.stop(u+_+v+.02)},h=(u,y,m)=>{let x=t(420,1300);l(u,"sine",x,x*t(1.4,1.9),y,.004,t(.03,.07),m)},d={paso(u,y=.4,m=0,x=!1,b=i.currentTime){let _=r(m*.12),v=t(.92,1.08),S=x?.62:1,M=.25+.75*y;if(u==="agua"){d.salpica(.16+y*.4,m,b);return}if(u==="hierba"){c(b,"bandpass",2600*v,1500*v,.7,.42*M,.012,.1,_);for(let A=0;A<3;A++)c(b+t(.01,.08),"highpass",3800,3e3,.5,.12*M,.002,.018,_);l(b,"sine",105*v,62,.28*M,.004,.07,_);return}if(u==="caja"){l(b,"sine",150*v,96,.5*M,.003,.13,_),l(b,"triangle",262*v,215,.14*M,.002,.07,_),c(b,"bandpass",1500*S*v,900,1,.42*M,.002,.03,_);return}let g=u==="piedra"?1.35:1;l(b,"sine",165*v*g,72,.42*M,.003,.065,_),c(b,"bandpass",2100*S*v*g,1100*S,1.1,.62*M*S,.002,.032,_);let E=b+.052-.022*y;c(E,"bandpass",1500*S*v*g,900*S,1,.34*M*S,.003,.028,_)},despega(u=.6,y=i.currentTime){c(y,"bandpass",420,1500,.9,.7*u,.07,.17)},cae(u,y=.7,m=!1,x=i.currentTime){if(u==="agua"){d.salpica(.5+.5*y,0,x);return}l(x,"sine",112,46,.62*y,.003,.15),d.paso(u,y,-1,m,x),d.paso(u,y*.8,1,m,x+.018)},salpica(u=.5,y=0,m=i.currentTime){let x=r(y*.12),b=t(.9,1.1);c(m,"bandpass",760*b,1900*b,.8,.95*u,.008,.1+.24*u,x),c(m+.012,"highpass",3600,5200,.5,.24*u,.012,.08+.2*u,x);for(let _=0,v=2+Math.round(6*u);_<v;_++)h(m+t(.02,.1+.3*u),t(.07,.17)*(.4+u*.6),x)},gota(u=i.currentTime){h(u,t(.05,.11),r(t(-.3,.3)))},corazon(u=0,y=i.currentTime){let m=(b,_,v)=>{l(_,"sine",vt(b),vt(b),v,.004,.55),l(_,"sine",vt(b)*2,vt(b)*2,v*.35,.003,.28),l(_,"triangle",vt(b)*3.01,vt(b)*3.01,v*.1,.002,.09)},x=I_[Math.max(0,Math.min(9,u))];m(x,y,.24),m(x+7,y+.085,.2)},aleteo(u=.6,y=i.currentTime){let m=r(t(-.4,.4));for(let x=0;x<8;x++)c(y+x*.052,"bandpass",900,520,.8,.55*u*(1-x*.09),.008,.03,m)},trino(u=.6,y=0,m=i.currentTime){let x=r(y),b=t(.85,1.2),_=2+Math.floor(t(0,4)),v=Math.random()<.5;for(let S=0;S<_;S++){let M=m+S*t(.1,.13),g=(v?2900+S*170:3700-S*150)*b;l(M,"sine",g,g*(S%2?1.28:.82),.11*u,.012,.055,x),l(M,"sine",g*2,g*1.7,.018*u,.01,.03,x)}},grillo(u=.6,y=0,m=i.currentTime){let x=r(y),b=t(3900,4500);for(let _=0;_<3;_++)for(let v=0;v<3;v++)l(m+_*.17+v*.024,"sine",b,b*.985,.055*u,.006,.012,x)},palmada(u=.8,y=i.currentTime){let m=t(.92,1.1);c(y,"bandpass",1250*m,1e3*m,1.3,.75*u,.001,.055),c(y+.004,"highpass",2600,2200,.6,.3*u,.001,.03),c(y+.02,"bandpass",900*m,700,.8,.14*u,.004,.11)},beso(u=i.currentTime){c(u,"bandpass",1900,3600,3,.34,.03,.035),l(u+.045,"sine",900,2100,.13,.004,.05),l(u+.16,"sine",vt(7),vt(7),.09,.02,.5),l(u+.27,"sine",vt(12),vt(12),.08,.02,.7)},cambio(u=i.currentTime){c(u,"bandpass",380,2300,.9,.55,.42,.32),c(u+.1,"highpass",3200,6500,.5,.07,.35,.45),[0,4,7,12,16,19,24].forEach((y,m)=>{let x=u+.4+m*.055,b=r(.35*Math.sin(m*2.1));l(x,"sine",vt(y)*2,vt(y)*2,.075-.005*m,.004,.42,b),l(x,"sine",vt(y)*4,vt(y)*4,.018,.003,.18,b)})},pip(u=i.currentTime){l(u,"triangle",vt(0),vt(0),.22,.004,.16)},ya(u=i.currentTime){for(let y of[12,16,19])l(u,"triangle",vt(y),vt(y),.13,.004,.5)},tarde(u=i.currentTime){[7,4,0].forEach((y,m)=>l(u+m*.17,"triangle",vt(y),vt(y)*.985,.17,.006,.34))},medalla(u=2,y=i.currentTime){let m=[[0,4,7,12,16,19,24],[0,4,7,12,16],[0,4,7]][u];for(let[b,_]of[[1,.13],[2.76,.07],[5.4,.035]])l(y,"sine",vt(12)*b,vt(12)*b,_,.002,.9/b+.3);m.forEach((b,_)=>{let v=y+.16+_*.075;l(v,"triangle",vt(b),vt(b),.15,.005,.4),l(v,"sine",vt(b)*2,vt(b)*2,.05,.004,.3)});let x=y+.22+m.length*.075;if(m.slice(0,4).forEach(b=>l(x,"triangle",vt(b),vt(b),.1,.02,[1.8,1.2,.8][u])),!u)for(let b=0;b<9;b++)l(x+b*.06,"sine",vt(24+[0,4,7,12][b%4]),vt(24+[0,4,7,12][b%4]),.035,.003,.22,r(Math.sin(b*2)*.5))},ritmo(u,y=i.currentTime){let m=u>>1,x=[0,0,-4,-4,3,3,-2,-2,0,0,-4,-4,5,5,-2,0];u&1?c(y,"highpass",7e3,6500,.5,.055,.001,.035):(l(y,"sine",128,44,.36,.002,.17),m&1&&(c(y,"bandpass",1500,1200,.9,.22,.001,.1),c(y,"highpass",3500,3e3,.5,.07,.001,.06)));let b=110*2**(x[m]/12);u%4!==2&&l(y,"triangle",b,b,.24,.006,u&1?.12:.2),(u%8===3||u%8===6)&&[12,12+(x[m]===0||x[m]===5?3:4),19].forEach(_=>{let v=220*2**((x[m]+_-12)/12);l(y,"triangle",v,v,.06,.005,.16)})},victoria(u=i.currentTime){[0,4,7,12,7,12,16].forEach((y,m)=>{let x=u+m*.13;l(x,"triangle",vt(y),vt(y),.2,.006,.42),l(x,"sine",vt(y)*2,vt(y)*2,.07,.004,.25)}),[0,4,7,12,16].forEach(y=>l(u+.95,"triangle",vt(y),vt(y),.11,.02,1.5))}},f=null;d.agua=u=>{if(!f){if(u<.01)return;let y=i.createBufferSource(),m=i.createBiquadFilter(),x=i.createBiquadFilter(),b=i.createGain(),_=i.createOscillator(),v=i.createGain();y.buffer=a,y.loop=!0,m.type="bandpass",m.frequency.value=620,m.Q.value=.6,x.type="lowpass",x.frequency.value=1500,b.gain.value=0,_.frequency.value=.23,v.gain.value=170,_.connect(v).connect(m.frequency),y.connect(m).connect(x).connect(b).connect(e),y.start(),_.start(),f={g:b,v:-1}}(Math.abs(u-f.v)>.01||!u&&f.v)&&(f.v=u,f.g.gain.setTargetAtTime(u*.12,i.currentTime,.25)),u>.05&&Math.random()<u*.035&&d.gota()};let p=null;return d.brisa=u=>{if(!p){let m=i.createBufferSource(),x=i.createBiquadFilter(),b=i.createGain();m.buffer=a,m.loop=!0,x.type="bandpass",x.frequency.value=380,x.Q.value=.5,b.gain.value=0,m.connect(x).connect(b).connect(e),m.start(),p={f:x,g:b,t:-9}}let y=i.currentTime;y-p.t>.4&&(p.t=y,p.g.gain.setTargetAtTime(u*.05,y,.8),p.f.frequency.setTargetAtTime(300+260*u,y,.8))},d}var N_='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>',P_='<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>',L_='<path d="M16 9.500l5 5M21 9.500l-5 5"/></svg>';function ym(i){let e=window.AudioContext||window.webkitAudioContext;if(!e)return i.hidden=!0,{toca(){},agua(){},brisa(){},cambia(){},hace(){return null}};let t=!0,n=null,a=null,s=null;try{t=localStorage.getItem("dise-sonido")!=="no"}catch{}let r=()=>{i.innerHTML=N_+(t?P_:L_),i.title=t?"Silenciar":"Activar sonido",i.setAttribute("aria-label",i.title)},o=()=>{if(!(!t||document.hidden)){if(!n){try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}n=new e({latencyHint:"interactive"});let f=n.createDynamicsCompressor();f.threshold.value=-14,f.ratio.value=5,f.attack.value=.002,f.release.value=.12,s=n.createGain(),s.gain.value=.8,s.connect(f).connect(n.destination),a=C_(n,s)}n.state!=="running"&&n.resume().catch(()=>{})}},c=()=>{t=!t;try{localStorage.setItem("dise-sonido",t?"si":"no")}catch{}r(),t?o():n?.suspend().catch(()=>{})};for(let f of["pointerdown","pointerup","keydown","click"])addEventListener(f,p=>{i.contains(p.target)||o()},{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{n&&(document.hidden?n.suspend().catch(()=>{}):o())}),i.addEventListener("click",()=>{c(),i.blur()}),r(),i.hidden=!1;let l={},h={},d=()=>t&&a&&n.state==="running";return{cambia:c,toca(f,...p){if(!d())return;let u=n.currentTime,y={salpica:.07,gota:.05}[f]||0;y&&u-(l[f]??-9)<y||(l[f]=u,a[f](...p))},agua(f){d()&&a.agua(f)},brisa(f){d()&&a.brisa(f)},hace(f,p){return d()?h[f]??=p(n,s):null}}}var xu={};Cm(xu,{ANCHO:()=>Yn,ANDA:()=>zl,ARBOLES:()=>Ks,BANCO:()=>Tn,CAJAS:()=>$i,CAMINO:()=>Mo,CARRERA:()=>_n,CORAZONES:()=>$a,CORRE:()=>pu,CUERPO:()=>U_,G:()=>F_,LETRAS:()=>_o,NIVEL:()=>Mn,NIVELES:()=>Qi,PASO:()=>D_,PILA:()=>Za,RADIO:()=>qn,SALTO:()=>O_,SOLIDOS:()=>Sa,VIA:()=>oi,mueve:()=>bu,nueva:()=>Vl,pisado:()=>kl,pon:()=>Hl,suelo:()=>fu});var Za=1.12,U_=.24,D_=.23,F_=11.5,O_=4.35,zl=1.6,pu=4,Ve=(i,e,t,n,a,s)=>({x0:i-t/2,x1:i+t/2,z0:e-n/2,z1:e+n/2,h:a,color:s}),vn=(i,e,t,n,a=0)=>({...i,mov:{eje:e,a:t,per:n,f:a,x0:i.x0,x1:i.x1,z0:i.z0,z1:i.z1,h:i.h}}),vo=i=>i.map(([e,t,n])=>({x:e,z:t,t:n,r:.2*n})),Qi=[{nombre:"El jard\xEDn",letras:[["D",-2.55],["I",-1.1],["S",.2],["E",1.85]].map(([i,e])=>({l:i,x:e,z:-5.2,a:i==="I"?.5:1.25,h:1.55,f:.7})),cajas:[Ve(4.1,-3.2,1.2,1.2,.5,"crema"),Ve(4.4,-4.4,1.1,1.1,1.02,"venda"),Ve(3.35,-5.2,.95,.95,1.3,"crema"),Ve(-5.4,1.4,1.3,1.3,.45,"crema"),Ve(-6.6,2.3,1.1,1.1,.95,"pelo"),Ve(-6.6,3.8,1.1,1.1,1.45,"crema"),Ve(5.6,3.6,2.4,.5,.42,"venda"),Ve(2.6,7.2,1,1,.55,"pelo"),Ve(-3,-1.9,.8,.8,.4,"crema")],banco:[-1.2,4.6],arboles:vo([[-8.6,-2.8,1.1],[-7.6,-5.8,1.3],[8.4,-4.8,1.2],[8.9,.4,.95],[7.4,7,1.25],[-1.9,9.6,1.15],[-8.3,6.6,1],[-4.8,8.4,.85],[4.7,9.4,.95],[-9.8,1,.9],[.8,-9.2,1.2],[-4.2,-8.9,1],[5.6,-8.4,.9]]),corazones:[[0,.55,0],[4.4,1.52,-4.4],[-2.55,2.05,-5.2],[1.85,2.05,-5.2],[-6.6,1.95,3.8],[5.6,.9199999999999999,3.6],[2.6,1.6,7.2],[-7,.5,-3.6],[7.2,.5,-1.4],[-3.4,.5,6.9]],camino:[[-1.2,3.2],[-1.3,4],[1.9,3.4],[2.3,4.5],[2.5,5.6],[2.9,-1.6],[3.5,-2.2],[-2.9,.6],[-3.7,.9],[-4.4,1.2],[-2.2,-2.6],[-2,-3.6],[3.4,1.6],[4.4,2.3]]},{nombre:"El mirador",letras:[],cajas:[Ve(-4.1,-3.3,1.3,1.3,.6,"crema"),Ve(-4.1,-4.6,1.3,1.3,1.2,"venda"),Ve(-4.1,-5.9,1.3,1.3,1.8,"crema"),Ve(-5.4,-5.9,1.3,1.3,2.4,"pelo"),Ve(-5.4,-4.6,1.3,1.3,3,"venda"),Ve(-6.2,4.8,3,3,.45,"crema"),Ve(-6.2,4.8,2,2,.9,"pelo"),Ve(-6.2,4.8,1,1,1.35,"crema"),Ve(3.1,-7.4,1,1,.5,"crema"),Ve(0,-7.4,5,.5,1,"pelo"),Ve(6.6,6.4,1.1,1.1,.5,"crema"),Ve(8,5.1,1.1,1.1,1,"venda"),Ve(8.8,2.9,1.1,1.1,1,"crema"),Ve(8.9,.75,1.1,1.1,1.2,"pelo"),Ve(8.6,-1.4,1.1,1.1,1.4,"venda")],banco:[2.2,5],arboles:vo([[-9.2,-2.2,1.1],[-8.4,-6.6,1.25],[-2,-9.6,1.1],[3.6,-9.4,.95],[6.6,-7.2,1.2],[9.3,-5,.9],[-10,2.4,.95],[-7.4,8.2,1.15],[-3,9.7,.9],[4.4,9.4,1.2]]),corazones:[[0,.55,0],[-4.1,2.3,-5.9],[-5.4,3.5,-4.6],[-6.2,1.85,4.8],[-2.1,1.5,-7.4],[8.8,1.5,2.9],[8.6,1.9,-1.4],[3.6,.5,-3.4],[-9.3,.5,.2],[1.4,.5,8.8]],camino:[[1.6,3.2],[2,4],[-1.9,2.8],[-2.9,3.5],[-3.9,4.2],[-2.2,-1.9],[-3,-2.4],[2.5,-1.9],[3,-2.6],[3.3,2.9],[4.3,4],[5.3,5.2],[1.6,-4.6],[2.3,-5.8]]},{nombre:"La noche",letras:[],cajas:[vn(Ve(-5.2,-4.2,1.3,1.3,1.2,"movil"),"h",1.08,7,.75),Ve(-6.6,-4.2,1.3,1.3,2.6,"pelo"),Ve(2.6,-6.4,1.1,1.1,.5,"crema"),vn(Ve(5.37,-6.4,1.2,1.2,1,"movil"),"x",1.1,6),Ve(8.2,-6.4,1.2,1.2,1.5,"venda"),Ve(8.4,-.6,1.1,1.1,.6,"crema"),vn(Ve(8.4,2.4,1.1,1.1,1.1,"movil"),"z",1.2,6),Ve(8.4,5.4,1.1,1.1,1.6,"venda"),vn(Ve(-7.4,3.4,1.2,1.2,.91,"movil"),"h",.79,6,.25),Ve(-7.4,4.75,1.2,1.2,2,"crema"),vn(Ve(0,-3.4,1.4,.8,.42,"movil"),"x",1.9,7)],banco:[1.6,4.8],arboles:vo([[-9.4,-1.9,1.1],[-8,-7,1.25],[-2.4,-9.4,1.15],[1.4,-9.8,.9],[5.4,-9,1.1],[10.2,-3.4,.85],[-10.2,3.2,.9],[-6.4,8.4,1.2],[-.6,10,.95],[5.8,8.4,1.15]]),corazones:[[0,.55,0],[-6.6,3.1,-4.2],[5.4,2,-6.4],[8.2,2,-6.4],[8.4,2.1,5.4],[-7.4,2.5,4.75],[0,1.3,-3.4],[-3,.5,7.4],[3.4,.5,7.9],[-9.3,.5,.8]],camino:[[1.2,3.1],[1.5,3.9],[-1.8,2.9],[-2.4,4],[-2.7,5.2],[-2.6,-1.6],[-3.4,-2.4],[2.5,-1.8],[2.7,-3],[2.7,-4.2],[3.4,.2],[4.7,0],[6,-.2]]},{nombre:"La carrera",letras:[],radio:16,carrera:{sale:[-3,13.5,Math.PI/2],plazo:[8,4,5,3.5,3,4,4,5,3.5,5],oro:30,plata:38},via:[[-4.6,13.5],[0,13.5],[5,13.5],[9.3,11.7],[12.6,9.2],[13.5,6.6],[13.5,1],[13.5,-4.8],[12.4,-7.9],[9.4,-10.2],[5.2,-12.2],[1,-12.5],[-3.4,-12.5],[-7.4,-11.6],[-10.9,-10.1],[-13.1,-8],[-13.5,-5],[-13.5,0],[-13.5,3.6],[-12.6,5.7],[-10.4,6.2],[-6,6.2],[-3.2,5.2],[-1.2,2.8],[0,0]],cajas:[Ve(1.2,13.5,.36,2.3,.45,"venda"),Ve(4.9,13.5,.36,2.3,.45,"venda"),Ve(13.5,5.7,1.7,2.6,.5,"crema"),Ve(13.5,2.55,1.6,2.5,1,"venda"),Ve(13.5,-1.1,1.6,2.2,1,"crema"),Ve(13.5,-4.4,1.6,2.1,1.2,"pelo"),Ve(12.2,-1.1,1,1,.5,"crema"),Ve(12.2,-4.4,1,1,.6,"crema"),vn(Ve(2.6,-12.5,.36,1.7,.45,"movil"),"z",1,3.2),vn(Ve(-2.2,-12.5,.36,1.7,.45,"movil"),"z",1,3.2,.5),Ve(-13.5,-6.1,1.7,2.6,.5,"crema"),Ve(-13.5,-1.8,.9,5,1,"pelo"),Ve(-13.5,2.9,1.7,2.2,1.2,"venda"),Ve(-12.5,-1.2,1.1,1,.5,"crema"),Ve(-12.2,2.9,1,1,.6,"crema"),Ve(-9.2,6.2,.36,2.2,.45,"venda"),Ve(-5.4,6.2,.36,2.2,.45,"venda")],banco:[4.6,6],arboles:vo([[9.3,-6.3,1],[6.6,-8.6,1],[-6.2,-8.7,.95],[-9.4,-6.8,.95],[6.2,-5.4,1.2],[-6.4,-5.8,1.25],[7.6,2.2,1],[-7.4,.8,1.1],[-3.2,-15,1],[1.4,-7.6,.9],[8.2,7.4,.9],[-8.4,11.4,1.2],[-3.6,9.6,.85],[-12.6,9,1]]),corazones:[[1.2,1.5,13.5],[9.3,.5,11.7],[13.5,1.5,-1.1],[13.5,1.7,-4.4],[9.9,.5,-9.7],[.2,.5,-12.5],[-9.7,.5,-10.7],[-13.5,1.5,-1.8],[-13.5,1.7,2.9],[0,.55,0]],camino:[]},{nombre:"Carrera de noche",letras:[],radio:16,carrera:{sale:[9,-10.8,-Math.PI/2],plazo:[8,4,4.5,6,4,4.5,5,5.5,5,6],oro:35,plata:45},via:[[10.4,-10.8],[6,-10.8],[1,-10.8],[-4,-10.8],[-8.4,-10.7],[-11.3,-9.8],[-12.4,-7.9],[-11.5,-5.9],[-9,-5],[-5,-5],[0,-5],[5,-5],[9,-4.9],[11.8,-3.7],[13.2,-1.2],[13.4,2.2],[13.1,5.6],[11.8,8.5],[9.2,10.6],[5.6,11.2],[1,11.2],[-4,11.2],[-8,10.9],[-10.8,9.8],[-11.9,7.8],[-11,5.8],[-8.6,4.9],[-5,4.7],[-2.3,3.1],[0,0]],cajas:[vn(Ve(5.6,-10.8,.4,1.3,1.4,"movil"),"z",1.05,3.4),vn(Ve(3.2,-10.8,.4,1.3,1.4,"movil"),"z",1.05,3.4,.5),Ve(-1,-11.4,.36,1.6,1.2,"venda"),Ve(-4,-10.2,.36,1.6,1.2,"crema"),Ve(-7,-11.4,.36,1.6,1.2,"venda"),Ve(-7.55,-5,2.4,1.8,.5,"crema"),Ve(-5.2,-5,2.3,1.8,1,"venda"),vn(Ve(-2,-5,2.3,1.5,1,"movil"),"z",.7,4),Ve(1.2,-5,2.3,1.8,1.1,"crema"),vn(Ve(4.4,-5,2.3,1.5,1.1,"movil"),"z",.7,4,.5),Ve(7.6,-5,2.3,1.8,1.2,"pelo"),Ve(1.2,-3.6,1,1,.55,"crema"),Ve(7.6,-3.6,1,1,.6,"crema"),vn(Ve(13.3,-.1,2.3,.4,.5,"movil"),"h",.42,2.6),vn(Ve(13.4,3.5,2.3,.4,.5,"movil"),"h",.42,2.6,.5),Ve(6.4,11.15,2,2,.5,"crema"),Ve(4.4,11.2,2,2,1.05,"venda"),Ve(2.4,11.2,2,2,1.6,"crema"),Ve(-1.1,11.2,5,1.1,2.1,"pelo"),vn(Ve(-8.3,4.85,.4,1.3,1.4,"movil"),"z",1.05,3.4),vn(Ve(-5.6,4.7,.4,1.3,1.4,"movil"),"z",1.05,3.4,.5)],banco:[5.6,4],arboles:vo([[4.4,-7.9,.8],[-7.2,-7.9,.8],[13.6,-7.4,1.1],[-15,-3.2,1],[-7,-1,1.2],[-11.4,.6,1.25],[9.4,-.6,1.15],[8.9,6,1.1],[4.2,7.6,1],[-1.8,7.4,1],[-6.8,7.8,.8],[2,14.6,1],[8,-14.2,.9]]),corazones:[[1.6,.5,-10.8],[-4,.5,-11.5],[-12.4,.5,-7.9],[1.2,1.6,-5],[7.6,1.7,-5],[13.4,.5,1.7],[9.4,.5,10.5],[-2,2.6,11.2],[-11.9,.5,7.8],[0,.55,0]],camino:[]}];function B_(i){let e=[];for(let t=0;t<i.length-1;t++){let[n,a,s,r]=[i[Math.max(0,t-1)],i[t],i[t+1],i[Math.min(i.length-1,t+2)]],o=Math.ceil(Math.hypot(s[0]-a[0],s[1]-a[1])/.25);for(let c=0;c<o;c++){let l=c/o;e.push([0,1].map(h=>.5*(2*a[h]+(s[h]-n[h])*l+(2*n[h]-5*a[h]+4*s[h]-r[h])*l*l+(3*a[h]-n[h]-3*s[h]+r[h])*l*l*l)))}}return e.push(i.at(-1)),e}var _o,$i,Tn,Ks,$a,Mo,Sa,_n=null,oi=[],qn=11.5,Mn=0,Yn=1.15,mu=[],kl=(i,e,t=0)=>Mo.some(n=>Math.hypot(i-n[0],e-n[1])<.4+t)||oi.some(n=>Math.hypot(i-n[0],e-n[1])<Yn+t);function Hl(i){let e=Qi[i];Mn=i,qn=e.radio||11.5,_n=e.carrera||null,oi=e.via?B_(e.via):[],_o=e.letras,$i=e.cajas,Tn={x:e.banco[0],z:e.banco[1],giro:Math.PI,ancho:1.5,h:.4},Ks=e.arboles,$a=e.corazones,Mo=e.camino,Sa=[...$i,..._o.map(t=>Ve(t.x,t.z,t.a,t.f,t.h)),Ve(Tn.x,Tn.z,Tn.ancho,.42,Tn.h)],mu=$i.filter(t=>t.mov),gu(0)}function gu(i,e){for(let t of mu){let n=t.mov,a=n.a*Math.sin((i/n.per+n.f)*Math.PI*2),s=t.x0,r=t.z0,o=e&&!e.aire&&e.x>t.x0&&e.x<t.x1&&e.z>t.z0&&e.z<t.z1&&Math.abs(e.y-t.h)<.12;n.eje==="h"?t.h=n.h+a:n.eje==="x"?(t.x0=n.x0+a,t.x1=n.x1+a):(t.z0=n.z0+a,t.z1=n.z1+a),o&&(e.x+=t.x0-s,e.z+=t.z0-r,n.eje==="h"&&(e.y=t.h))}}Hl(0);function fu(i,e,t,n=.07){let a=0,s=Math.hypot(i,e);s>1.12&&s<1.12+.075&&(a=.096);for(let r of Sa)r.h>a&&r.h<=t+.23&&i>r.x0-n&&i<r.x1+n&&e>r.z0-n&&e<r.z1+n&&(a=r.h);return a}function Vl(){gu(0);let[i,e,t]=_n?.sale||[0,3,0];return{t:0,x:i,y:0,z:e,vx:0,vy:0,vz:0,giro:t,aire:!1,prepara:0,tAire:0,cae:0,dura:.7,cogidos:new Set}}var z_=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i));function bu(i,e,t){i.t+=t,mu.length&&gu(i.t,i);let n={},a=Math.min(1,Math.hypot(e.x,e.z)),s=a<.08?0:a*(e.corre?4:1.6),r=1-Math.exp(-t*(i.aire?4:s?8:11)),o=a>.08?e.x/Math.hypot(e.x,e.z):0,c=a>.08?e.z/Math.hypot(e.x,e.z):0;if(i.vx+=(o*s-i.vx)*r,i.vz+=(c*s-i.vz)*r,!s&&Math.hypot(i.vx,i.vz)<.03&&(i.vx=i.vz=0),a>.08){let h=z_(i.giro,Math.atan2(o,c)),d=(i.aire?4:11)*t;i.giro+=Math.max(-d,Math.min(d,h*Math.min(1,t*13)))}i.cae=Math.max(0,i.cae-t),e.salta&&!i.prepara&&(i.aire?i.cae>0&&(i.prepara=1e-4):i.prepara=.11),i.prepara&&(i.prepara-=t,i.prepara<=0&&(i.prepara=0,(!i.aire||i.cae>0)&&(i.aire=!0,i.cae=0,i.vy=4.35,i.tAire=0,i.dura=2*4.35/11.5,n.salto=!0))),i.x+=i.vx*t,i.z+=i.vz*t;for(let h=0;h<2;h++){for(let f of Sa){if(f.h<=i.y+(i.aire&&i.vy<=0?.12:i.aire?.02:.23))continue;let p=Math.max(f.x0,Math.min(f.x1,i.x)),u=Math.max(f.z0,Math.min(f.z1,i.z)),y=i.x-p,m=i.z-u,x=Math.hypot(y,m);if(!(x>=.24))if(x>1e-6)i.x=p+y/x*.24,i.z=u+m/x*.24;else{let b=[[i.x-f.x0,-1,0],[f.x1-i.x,1,0],[i.z-f.z0,0,-1],[f.z1-i.z,0,1]].sort((_,v)=>_[0]-v[0])[0];i.x+=b[1]*(b[0]+.24),i.z+=b[2]*(b[0]+.24)}}for(let f of Ks){let p=i.x-f.x,u=i.z-f.z,y=Math.hypot(p,u)||1e-6,m=f.r+.24;y<m&&(i.x=f.x+p/y*m,i.z=f.z+u/y*m)}let d=Math.hypot(i.x,i.z);d>qn&&(i.x*=qn/d,i.z*=qn/d)}let l=fu(i.x,i.z,i.y+(i.aire?-.11:0));if(i.aire){i.tAire+=t,i.vy-=11.5*t,i.y+=i.vy*t;let h=fu(i.x,i.z,i.y+.12-.23+Math.max(0,-i.vy*t));i.vy<=0&&i.y<=h&&(n.aterriza=-i.vy,i.y=h,i.vy=0,i.aire=!1)}else l<i.y-.23?(i.aire=!0,i.vy=0,i.tAire=.36,i.dura=.7,i.cae=.15,n.cae=!0):i.y+=(l-i.y)*(1-Math.exp(-t*16));return $a.forEach(([h,d,f],p)=>{!i.cogidos.has(p)&&(!_n||p===i.cogidos.size)&&Math.hypot(i.x-h,i.z-f)<.5&&d>i.y-.35&&d<i.y+1.75&&(i.cogidos.add(p),n.corazon=p)}),n.v=Math.hypot(i.vx,i.vz),n}var vm=i=>440*2**((i-69)/12),k_=[0,2,4,7,9],yu=[{paso:.36,suelto:.62,tono:60,onda:"triangle",acordes:[[48,55,60,64,71],[45,52,60,64,67],[41,53,57,60,64],[43,55,59,62,64]]},{paso:.42,suelto:.55,tono:53,onda:"triangle",acordes:[[41,53,57,60,64],[38,53,57,60,65],[46,53,58,62,65],[43,53,58,60,64]]},{paso:.52,suelto:.4,tono:60,onda:"sine",acordes:[[45,52,59,64,67],[41,52,57,60,67],[48,55,59,64,67],[40,52,55,59,62]]},{paso:.235,suelto:.74,tono:60,onda:"triangle",acordes:[[48,55,60,64,67],[43,55,59,62,67],[45,52,60,64,69],[41,53,57,60,65]]},{paso:.215,suelto:.68,tono:57,onda:"triangle",acordes:[[45,52,57,60,64],[41,53,57,60,65],[48,55,60,64,67],[43,55,59,62,67]]}];function Gl(i,e){let t=i.createGain(),n=i.createGain(),a=i.createConvolver(),s=i.createGain();t.gain.value=0,s.gain.value=.5;{let b=Math.floor(i.sampleRate*1.9),_=i.createBuffer(2,b,i.sampleRate);for(let v=0;v<2;v++){let S=_.getChannelData(v),M=0;for(let g=0;g<b;g++)M+=(Math.random()*2-1-M)*.35,S[g]=M*(1-g/b)**3}a.buffer=_}n.connect(t),n.connect(s).connect(a).connect(t),t.connect(e);let r=yu[0],o=0,c=0,l=0,h=!1,d=null,f=0,p=(b,_,v,S,M,g)=>{let E=i.createOscillator(),A=i.createGain();return E.type=S,E.frequency.value=vm(_),A.gain.setValueAtTime(0,b),A.gain.linearRampToValueAtTime(v,b+M),A.gain.exponentialRampToValueAtTime(v*.002,b+M+g),E.connect(A).connect(n),E.start(b),E.stop(b+M+g+.03),E},u=(b,_,v)=>{p(b,_,v,r.onda,.006,1.5),p(b,_+12,v*.28,"sine",.004,.7),p(b,_+19.02,v*.07,"sine",.003,.25)},y=(b,_,v)=>{let S=i.createBiquadFilter(),M=i.createGain();S.type="lowpass",S.frequency.setValueAtTime(420,b),S.frequency.linearRampToValueAtTime(900,b+v*.5),S.frequency.linearRampToValueAtTime(420,b+v+1.2),M.gain.setValueAtTime(0,b),M.gain.linearRampToValueAtTime(1,b+1.3),M.gain.setValueAtTime(1,b+v-.3),M.gain.linearRampToValueAtTime(0,b+v+1.2),S.connect(M).connect(n),_.forEach((g,E)=>{for(let A of E?[-4,4]:[0]){let w=i.createOscillator();w.type=E?"sawtooth":"sine",w.frequency.value=vm(g),w.detune.value=A;let R=i.createGain();R.gain.value=E?.011:.085,w.connect(R).connect(S),w.start(b),w.stop(b+v+1.25)}})},m=()=>{let b=5+Math.floor(Math.random()*3),_=v=>r.tono+12*Math.floor(v/5)+k_[(v%5+5)%5];return Array.from({length:32},(v,S)=>{let M=S%4===0;if(S%8===7||Math.random()>(M?r.suelto+.25:r.suelto*.62))return null;b+=Math.floor(Math.random()*5)-2,b=Math.max(1,Math.min(10,b));let g=_(b);return M&&(g=r.acordes[Math.floor(S/8)].slice(1).flatMap(A=>[A,A+12]).reduce((A,w)=>Math.abs(w-g)<Math.abs(A-g)?w:A)),g})},x=(b,_)=>{let v=Math.floor(b/8)%4,S=b%8,M=Math.floor(b/32);if(S===0&&y(_,r.acordes[v],r.paso*8),b%32===0){if(!d||M%4===0)d=m();else if(M%2){let A=m();d=d.map((w,R)=>R>=24?A[R]:w)}}let g=.9+Math.random()*.2,E=_+Math.random()*.012;if(M%4!==3&&d[b%32]!==null&&u(E,d[b%32],.05*g),S%2===0&&Math.random()<r.suelto+.2){let A=r.acordes[v];p(E,A[1+[0,2,1,3][S/2]],.03*g,"sine",.012,1.1)}};return{nivel(b){r!==yu[b]&&(r=yu[b],o=0,d=null,c=Math.max(c,i.currentTime+.6))},pon(b){b!==h&&(h=b,t.gain.cancelScheduledValues(i.currentTime),t.gain.setTargetAtTime(b?.75:0,i.currentTime,b?.9:.18),b&&c<i.currentTime&&(c=i.currentTime+.15))},calla(b){l=i.currentTime+b},paso(b=i.currentTime+.5){let _=i.currentTime;if(!h)return;let v=_<l;for(v!==f&&(f=v,t.gain.setTargetAtTime(v?.12:.75,_,.35)),c<_-.2&&(c=_+.1);c<b;)x(o++,c),c+=r.paso}}}var Js=140;function _m(i){let e=new _t,t=new Float32Array(Js*3),n=new Float32Array(Js*2),a=new Float32Array(Js*3),s=[];for(let p=0;p<Js;p++)s.push({t:9,d:1,v:new z,r:0});e.setAttribute("position",new Rt(t,3)),e.setAttribute("dato",new Rt(n,2)),e.setAttribute("tono",new Rt(a,3));let r={alto:{value:700}},o=new sn({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:"attribute vec2 dato; attribute vec3 tono; varying float a; varying vec3 c; uniform float alto; void main(){a=dato.y; c=tono; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=a>0.?dato.x*projectionMatrix[1][1]*alto/max(-p.z,.3):0.;}",fragmentShader:`varying float a; varying vec3 c; void main(){float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c,a*(1.-smoothstep(.1,1.,d))); if(gl_FragColor.a<.004)discard;
#include <colorspace_fragment>
}`}),c=new ni(e,o);c.frustumCulled=!1,c.renderOrder=3,c.visible=!1,i.add(c);let l=0,h=0,d=new Ge,f=(p,u)=>p+Math.random()*(u-p);return{echa(p,u,y,m,x,b,_,v,S=!1){d.set(v);for(let M=0;M<p;M++){let g=l++%Js,E=s[g],A=S?(M+Math.random()*.6)/p*6.2832:Math.random()*6.2832,w=S?f(.7,1.2)*_:f(0,.28);E.t=0,E.d=f(.5,.95)*(.7+.5*_),E.r=f(.07,.14)*(.6+.7*_),E.a=f(.5,.8)*(.55+.45*_),E.v.set(x*f(.5,1)+Math.sin(A)*w,f(.18,.55)*_,b*f(.5,1)+Math.cos(A)*w);let R=S?.1:.05;t[g*3]=u+Math.sin(A)*R,t[g*3+1]=y+.03,t[g*3+2]=m+Math.cos(A)*R;let D=f(.94,1.08);a[g*3]=d.r*D,a[g*3+1]=d.g*D,a[g*3+2]=d.b*D}},paso(p,u){r.alto.value=u/2,h=0;for(let y=0;y<Js;y++){let m=s[y];if(m.t>=m.d){n[y*2+1]=0;continue}m.t+=p,h++;let x=Math.min(1,m.t/m.d),b=Math.exp(-p*3.2);m.v.x*=b,m.v.z*=b,m.v.y=m.v.y*b-.12*p;for(let _=0;_<3;_++)t[y*3+_]+=m.v.getComponent(_)*p;n[y*2]=m.r*(1+2.6*Math.sqrt(x)),n[y*2+1]=m.a*Math.min(1,x*9)*(1-x)**1.4}if(c.visible=h>0,h)for(let y of["position","dato","tono"])e.attributes[y].needsUpdate=!0}}}var Wl=.1,H_=["Reposo","Caminar","Correr","Saltar"],jl=(i,e,t)=>i+(e-i)*t,V_=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t,Zs=$t.clamp;function Mm({escena:i,m:e,lig:t,y0:n,marca:a,trae:s,ropa:r}){let o=A=>"dise-fantasma-"+(A+1),c=A=>{try{let w=JSON.parse(localStorage.getItem(o(A)));return w&&w.c===a()&&w.d.length>=12?w:null}catch{return null}},l=[],h=[],d=null,f=null,p=null,u={},y=null,m=0,x="",b="",_=null,v={fuerza:{value:0}},S=!0;try{S=localStorage.getItem("dise-sombra")!=="no"}catch{}let M=new Xt({color:"#3f86e8",transparent:!0,fog:!1});M.onBeforeCompile=A=>{A.uniforms.fuerza=v.fuerza,A.vertexShader=`varying vec3 vN, vP;
`+A.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vN=transformedNormal; vP=-mvPosition.xyz;`),A.fragmentShader=`uniform float fuerza; varying vec3 vN, vP;
`+A.fragmentShader.replace("#include <opaque_fragment>",`float bo=1.-abs(dot(normalize(vN),normalize(vP))); diffuseColor.a=fuerza*(.38+.55*bo*bo); outgoingLight=mix(outgoingLight,vec3(.86,.95,1.),bo*bo*.75);
#include <opaque_fragment>`)};let g={calle:["Ropa_",null],deporte:["Depor_",1],urbano:["Urba_",0],vestido:["Vest_",1]},E=A=>{f&&(i.remove(f),_?.dispose()),x=A;let[w,R]=g[A],D=P=>/^(Cuerpo|Cara|Pelo)/.test(P)||P.startsWith(w)||A==="vestido"&&/^Urba_Medias/.test(P);f=new jt;let F=Dl(e.scene),O=[];_=null,u={},F.traverse(P=>{if(P.isMesh){if(!D(P.name)&&!D(P.parent?.name||"")){O.push(P);return}P.material=M,P.visible=!0,P.castShadow=P.receiveShadow=!1,P.frustumCulled=!1,P.renderOrder=2,_&&_.bones.every((X,W)=>X===P.skeleton.bones[W])?P.skeleton=_:_??=P.skeleton,t.lejos(P,R)}}),O.forEach(P=>P.removeFromParent()),f.add(F),f.visible=!1,i.add(f),p=new ja(F);for(let P of H_){let X=p.clipAction(ii.findByName(e.animations,P));X.play(),X.timeScale=0,u[P]={a:X,w:P==="Reposo"?1:0,d:X.getClip().duration}}};return{get si(){return S},hay:A=>!!c(A),tiempo:A=>c(A)?.t||0,cambia(){S=!S;try{localStorage.setItem("dise-sombra",S?"si":"no")}catch{}return S},sale(A,w){if(l=[],h=[],m=0,y=w?c(A):null,f&&(f.visible=!1),d=null,y&&S){let R=b=g[y.r]?y.r:r(),D=F=>{b===F&&x!==F&&E(F)};x!==R&&s(R).then(()=>D(R),()=>{!f&&b===R&&E("calle")})}if(f)for(let R in u)u[R].w=R==="Reposo"?1:0},graba(A,w,R,D){for(;l.length/6<=A/Wl;)l.push(...[w.x,w.y,w.z,w.giro,R%12,D].map(F=>Math.round(F*100)))},corte(A){h.push(+A.toFixed(2));let w=y?.s[h.length-1];return w?A-w:null},guarda(A,w,R,D){let F=c(A);if(!(F&&F.t<=w)){this.graba(w+Wl,R,D,0);try{localStorage.setItem(o(A),JSON.stringify({c:a(),t:+w.toFixed(2),r:r(),s:h,d:l}))}catch{}}},paso(A,w,R,D){if(!y||!S||!f)return;let F=y.d,O=F.length/6,P=Zs(w/Wl,0,O-1.001),X=Math.floor(P),W=P-X,G=X*6,Q=G+6,k=be=>F[G+be]/100,re=be=>F[Q+be]/100,le=jl(k(0),re(0),W),ye=jl(k(2),re(2),W),K=R?Math.hypot(re(0)-k(0),re(2)-k(2))/Wl:0,ue=Zs((y.t+.5-w)/.5,0,1),ve=Math.hypot(le-D.x,ye-D.z);if(v.fuerza.value+=((R||w===0?1:0)*ue*Zs((ve-.25)/.9,0,1)-v.fuerza.value)*(1-Math.exp(-A*7)),f.visible=v.fuerza.value>.02,!f.visible)return;m+=A;let Ee=k(5)>0||re(5)>0,Te=k(5)&&re(5)>=k(5)?jl(k(5),re(5),W):Math.max(k(5),re(5)),Oe=re(4)-k(4);Oe<-6&&(Oe+=12);let ct=k(4)+Oe*W,ze=Zs((K-1.98)/2.2,0,1),Ye=Zs(K/.55,0,1),Ze=Ee?{Saltar:1}:{Reposo:1-Ye,Caminar:Ye*(1-ze),Correr:Ye*ze},oe=0;for(let be in u){let _e=u[be];_e.w+=((Ze[be]||0)-_e.w)*(1-Math.exp(-A*(Ee?24:13))),oe+=_e.w}u.Reposo.a.time=m%u.Reposo.d,u.Caminar.a.time=ct%3*1.1,u.Correr.a.time=(ct+3.75)%4*.7,Ee&&(u.Saltar.a.time=Te);for(let be in u)u[be].a.setEffectiveWeight(u[be].w/oe);p.update(0);let fe=Zs((u.Saltar.a.time-.56)/.51,0,1),he=.32*4*fe*(1-fe)*u.Saltar.w/oe;f.position.set(le,jl(k(1),re(1),W)-he-n,ye),f.rotation.y=V_(k(3),re(3),W)}}}var Xl={vT:{value:0},vElla:{value:new z(0,9,0)},vF:{value:1}},G_=`vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
 mvPosition=instanceMatrix*mvPosition;
#endif
 mvPosition=modelMatrix*mvPosition; {vec3 w=mvPosition.xyz; float r=sin(w.x*.55+w.z*.35-vT*1.25)*.5+.5; r=.3+.7*r*r;
 float h=vAlto>0.?clamp(position.y/vAlto,0.,1.):0., k=vAlto>0.?h*h*vAlto*.42:.055*smoothstep(.2,2.6,w.y);
 mvPosition.xyz+=vF*k*r*vec3(.55+.6*sin(vT*2.6+w.x*1.7+w.z*2.1),.12*sin(vT*3.1+w.x*3.),.2+.45*sin(vT*2.1+w.x*2.3));
 if(vAlto>0.){vec2 d=w.xz-vElla.xz; float l=length(d), q=(1.-smoothstep(.12,.46,l))*(1.-smoothstep(.05,.3,vElla.y))*h; mvPosition.xz+=d/max(l,.02)*q*vAlto*.75; mvPosition.y-=q*vAlto*.45;}}
 mvPosition=viewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`;function Qa(i,e=0){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Xl,{vAlto:{value:e}}),t.vertexShader=`uniform float vT,vF,vAlto; uniform vec3 vElla;
`+t.vertexShader.replace("#include <project_vertex>",G_)},i.customProgramCacheKey=()=>"viento",i}var Em=()=>Qa(new Ns),Fn=(i,e)=>{i=i.index?i.toNonIndexed():i;let t=i.attributes.position.count,n=new Float32Array(t*3),a=new Ge(e);for(let s=0;s<t;s++)n.set([a.r,a.g,a.b],s*3);return i.setAttribute("color",new Rt(n,3)),i.deleteAttribute("uv"),i},ea=(i,e,t,n,a=[1,1,1],s=[0,0,0])=>i.applyMatrix4(new tt().compose(new z(e,t,n),new yt().setFromEuler(new ln(...s)),new z(...a)));function W_(){let i=[];for(let e=0;e<5;e++)i.push(Fn(ea(new za(.021,6),0,.02,0,[.8,1.25,1]).rotateX(-1.15).translate(0,.17,0).rotateY(e*1.2566),"#ffffff"));return{petalos:Ul(i),resto:Ul([Fn(new Ln(.0035,.005,.17,4).translate(0,.085,0),"#4f7f48"),Fn(ea(new vi(.013,0),0,.176,0,[1,.6,1]),"#f2c33d"),Fn(ea(new ma(.012,.07,3),.018,.05,0,[1,1,.4],[0,0,-.9]),"#5c8f50")])}}function j_(){let i=new Dn;i.moveTo(0,.012),i.bezierCurveTo(.02,.06,.075,.085,.088,.062),i.bezierCurveTo(.094,.04,.07,.012,.052,.002),i.bezierCurveTo(.075,-.012,.066,-.052,.042,-.054),i.bezierCurveTo(.022,-.054,.006,-.025,0,-.008);let e=i.getPoints(7),t=e.length,n=[],a=[],s=new xe(.034,.008);for(let o=0;o<t;o++){let c=e[o],l=e[(o+1)%t],h=y=>y.clone().lerp(s,.24),d=y=>y.x<.012?.8:.16,f=h(c),p=h(l),u=(y,m)=>{n.push(y.x,0,-y.y),a.push(m,m,m)};u(s,1),u(f,1),u(p,1),u(f,d(c)),u(c,d(c)),u(p,d(l)),u(p,d(l)),u(c,d(c)),u(l,d(l))}let r=new _t;return r.setAttribute("position",new st(n,3)),r.setAttribute("color",new st(a,3)),r.computeVertexNormals(),r}function X_(){let i=new Dn;i.moveTo(0,-.05),i.quadraticCurveTo(.034,-.005,0,.05),i.quadraticCurveTo(-.034,-.005,0,-.05);let e=new ga(i,4),t=e.attributes.position;for(let n=0;n<t.count;n++)t.setZ(n,Math.abs(t.getX(n))*.5);return e.computeVertexNormals(),e}function q_(i){let e=(t,...n)=>ea(new Hi(t,10,7),...n);return{cuerpo:Ul([Fn(e(.048,0,.068,0,[.86,.88,1.3],[-.35,0,0]),i[0]),Fn(e(.042,0,.062,.017,[.84,.86,1.12],[-.45,0,0]),i[1]),Fn(e(.031,0,.118,.045),i[0]),Fn(e(.022,0,.111,.057),i[1]),Fn(ea(new ma(.008,.026,5),0,.114,.085,[1,1,1],[1.6,0,0]),"#e0a030"),Fn(ea(new xn(.03,.007,.075),0,.068,-.082,[1,1,1],[.28,0,0]),i[2]),...[-1,1].flatMap(t=>[Fn(e(.0052,t*.0235,.126,.062),"#15120f"),Fn(ea(new Ln(.0025,.0025,.035,4),t*.015,.016,.004),"#8a5a3a")])]),ala:Fn(ea(new Hi(.04,8,5),.036,0,-.008,[.95,.16,.72]),i[2])}}function Am({s:i,W:e,A:t,calma:n,tactil:a,suena:s,sol:r}){let o=(g,E)=>g+Math.random()*(E-g),c=new tt,l=new tt,h=new yt,d=new ln,f=new z,p=new z,u=new z,y=new Ge,m=[];Xl.vF.value=n?0:1;let x=(g,E,A)=>Math.hypot(g,E)>2.6&&!e.SOLIDOS.some(w=>g>w.x0-A&&g<w.x1+A&&E>w.z0-A&&E<w.z1+A)&&!e.pisado(g,E,A)&&!e.ARBOLES.some(w=>Math.hypot(g-w.x,E-w.z)<w.r+A),b=(g,E=2.7,A=e.RADIO-.5)=>{for(let w=0;w<60;w++){let R=o(0,6.283),D=Math.sqrt(o(E*E,A*A)),F=Math.sin(R)*D,O=Math.cos(R)*D;if(x(F,O,g))return[F,O]}return[0,8]},_=(g,E,A,w)=>{let R=new un(g,E,A);return R.frustumCulled=!1,R.castShadow=!!w,R.receiveShadow=!0,i.add(R),R},v=g=>new qt({color:"#ffffff",roughness:.85,...g}),S=[];{let g=a?96:180,E=W_(),A=_(E.petalos,Qa(v({vertexColors:!0,side:Ut}),.19),g),w=_(E.resto,Qa(v({vertexColors:!0}),.19),g),R=null,D=0;for(let F=0;F<g;F++){F%6===0&&(R=b(.35),D=Math.floor(o(0,t.flores.length)));let O,P,X=0;do O=R[0]+o(-.55,.55),P=R[1]+o(-.55,.55);while(!x(O,P,.06)&&X++<9);let W=o(1.15,1.9);c.compose(f.set(O,0,P),h.setFromEuler(d.set(o(-.12,.12),o(0,6.28),o(-.12,.12))),p.set(W,W,W)),A.setMatrixAt(F,c),w.setMatrixAt(F,c),A.setColorAt(F,y.set(t.flores[D]).multiplyScalar(o(.88,1.08))),S.push([O,.19*W,P])}}let M=(g,E={})=>new Xt({color:g,fog:!1,...E});if(t.disco){let g=new jt,[E,A,w]=t.disco,R=Math.atan2(r.x,r.z);g.position.set(Math.sin(R)*44,w,Math.cos(R)*44),g.lookAt(0,1,0);let D=document.createElement("canvas");D.width=D.height=128;let F=D.getContext("2d"),O=F.createRadialGradient(64,64,0,64,64,64),P=new Ge(A).getStyle().slice(4,-1);[[0,1],[.18,.8],[.21,.34],[.5,.1],[1,0]].forEach(([W,G])=>O.addColorStop(W,`rgba(${P},${G})`)),F.fillStyle=O,F.fillRect(0,0,128,128);let X=new pa(D);X.colorSpace=Gt,g.add(new Mt(new Gn(E*10,E*10),M("#ffffff",{map:X,transparent:!0,depthWrite:!1,toneMapped:!1}))),i.add(g)}if(t.estrellas){let g=[];for(let D=0;D<3;D++){let F=[];for(let X=0;X<90;X++){let W=o(0,6.283),G=Math.asin(o(.03,.8));F.push(Math.sin(W)*Math.cos(G)*50,Math.sin(G)*50,Math.cos(W)*Math.cos(G)*50)}let O=new _t;O.setAttribute("position",new st(F,3));let P=new ni(O,new fa({color:["#ffffff","#cfdcff","#ffe9c4"][D],size:(D?1.6:2.3)*Math.min(devicePixelRatio,2),sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1}));P.frustumCulled=!1,i.add(P),g.push(P)}let E=new Mt(new Gn(4.5,.07).translate(-2.25,0,0),M("#ffffff",{transparent:!0,opacity:0,depthWrite:!1,side:Ut}));E.frustumCulled=!1,i.add(E);let A=9,w=0,R=2;m.push((D,F)=>{if(g.forEach((O,P)=>O.material.opacity=.72+.28*Math.sin(F*(1.1+P*.5)+P*2)),!n)if((A-=D)<0&&(A=o(9,20),R=0,w=o(0,6.283)),R<1){R+=D/.9;let O=w+R*.32;E.position.set(Math.sin(O)*42,15-R*6,Math.cos(O)*42),E.lookAt(0,1,0),E.rotateZ(.42),E.material.opacity=Math.sin(Math.min(1,R)*Math.PI)*.85}else E.material.opacity=0})}if(n)return{paso(g,E){m.forEach(A=>A(g,E))}};if(t.bandada){let g=new _t;g.setAttribute("position",new st([0,0,.12,.62,.05,-.12,0,0,-.12],3));let E=7,A=_(g,M(t.bandada,{side:Ut}),E*2);A.receiveShadow=!1,m.push((w,R)=>{for(let D=0;D<E;D++){let F=Math.ceil(D/2)*(D%2?1:-1),O=R*.075-Math.abs(F)*.045,P=27+F*.9,X=Math.sin(R*6.5+D*1.3)*.5*(.45+.55*Math.sin(R*.5+D*.2))+.34;c.compose(f.set(Math.sin(O)*P,7.2+Math.sin(R*.4+D)*.35,Math.cos(O)*P),h.setFromEuler(d.set(0,O+1.5708,0)),p.set(1,1,1)),A.setMatrixAt(D*2,l.makeRotationZ(X).premultiply(c)),A.setMatrixAt(D*2+1,l.makeRotationZ(-X).multiply(new tt().makeScale(-1,1,1)).premultiply(c))}A.instanceMatrix.needsUpdate=!0})}{let g=Math.round(t.caen*(a?.6:1)),E=_(X_(),v({side:Ut,roughness:.8}),g,!0),A=Array.from({length:g},()=>({})),w=(R,D)=>{let F=e.ARBOLES[Math.floor(o(0,e.ARBOLES.length))],O=o(0,.8)*F.t,P=o(0,6.283);Object.assign(R,{x:F.x+Math.sin(P)*O,z:F.z+Math.cos(P)*O,y:o(1.5,2.3)*F.t,f:o(0,6),g:o(0,6),w:o(1.6,2.8),v:o(.32,.52),t:D?-o(0,22):-o(0,8),q:0,e:o(1.3,2.1)})};A.forEach((R,D)=>{if(w(R,!0),D%5<3){let F=o(0,6.283),O=o(.3,1.9);R.x+=Math.sin(F)*O+.5,R.z+=Math.cos(F)*O,R.y=0,R.t=1,R.q=o(0,21)}E.setColorAt(D,y.set(t.hojas[D%t.hojas.length]).multiplyScalar(o(.95,1.35)))}),m.push((R,D,F)=>{A.forEach((O,P)=>{if(O.t+=R,O.t<0){E.setMatrixAt(P,c.makeScale(0,0,0));return}let X=Math.min(1,O.t*3),W=e.suelo(O.x,O.z,O.y+.2)+.014;if(O.y>W)O.y=Math.max(W,O.y-O.v*R*(1+.5*Math.sin(O.t*O.w*2))),O.x+=(.24+.42*Math.cos(O.t*O.w+O.f))*R,O.z+=(.09+.34*Math.sin(O.t*O.w*.8+O.f))*R,O.g+=R*1.1,h.setFromEuler(d.set(-1.57+Math.sin(O.t*O.w)*.75,O.g,Math.cos(O.t*O.w+O.f)*.7,"YXZ"));else{O.q+=R;let Q=Math.hypot(O.x-F.x,O.z-F.z);Q<.34&&F.v>.8&&F.y<.2&&(O.y+=.04+F.v*.045,O.x+=(O.x-F.x)/Q*.12,O.z+=(O.z-F.z)/Q*.12,O.q=0),h.setFromEuler(d.set(-1.5,O.g,0,"YXZ")),O.q>22&&(X=Math.max(0,1-(O.q-22)),X||w(O))}X*=O.e,E.setMatrixAt(P,c.compose(f.set(O.x,O.y,O.z),h,p.set(X,X,X)))}),E.instanceMatrix.needsUpdate=!0})}if(t.mariposas.length){let g=t.mariposas.length*(a?1:2),E=_(j_(),v({vertexColors:!0,side:Ut,roughness:.6,emissive:"#ffffff",emissiveIntensity:.05}),g*2,!0),A=_(ea(new Pr(.005,.05,2,5),0,0,0,[1,1,1],[1.5708,0,0]),v({color:"#2b211d"}),g),w=[];for(let D=0;D<g;D++){let F=S[Math.floor(o(0,S.length))];for(let O of[0,1])E.setColorAt(D*2+O,y.set(t.mariposas[D%t.mariposas.length]));w.push({p:new z(F[0]+o(-1,1),o(.5,1.1),F[2]+o(-1,1)),v:new z,f:F,posa:0,t:o(0,9),g:0,ab:0,inc:0})}let R=null;m.push((D,F,O)=>{O.sentada>4&&!R&&(R=w.reduce((P,X)=>X.p.distanceTo(O.pelo)<P.p.distanceTo(O.pelo)?X:P),R.posa=0),!O.sentada&&R&&(R.f=S[Math.floor(o(0,S.length))],R.posa=0,R.v.y=1,R=null),w.forEach((P,X)=>{P.t+=D;let W=P===R,G=W?O.pelo:f.set(P.f[0],P.f[1]+.012,P.f[2]),Q=P.p.distanceTo(G);if(!W&&(P.posa||Q<1.5)&&Math.hypot(P.p.x-O.x,P.p.z-O.z)<(O.v>2?1.25:.7)&&(P.posa=0,P.f=S[Math.floor(o(0,S.length))],P.v.y=1.1),P.posa)W?(P.p.copy(O.pelo),P.g=O.giro):(P.posa-=D)<=0&&(P.posa=0,P.f=S[Math.floor(o(0,S.length))],P.v.y=.7),P.ab+=(.75+.62*Math.sin(P.t*1.5)-P.ab)*Math.min(1,D*8),P.inc*=1-Math.min(1,D*6);else{let k=G.y;if(Q>.5){k=Math.max(k,.55+.35*Math.sin(P.t*.6+X));for(let K of e.SOLIDOS)P.p.x>K.x0-.4&&P.p.x<K.x1+.4&&P.p.z>K.z0-.4&&P.p.z<K.z1+.4&&(k=Math.max(k,K.h+.35))}u.set(G.x-P.p.x,0,G.z-P.p.z);let re=u.length()||1,le=Math.min(W?1.7:1.15,re*2.2+.05);u.multiplyScalar(le/re);let ye=Math.min(1,Q*1.6);if(u.x+=Math.sin(P.t*2.3+X*2)*.55*ye,u.z+=Math.cos(P.t*1.9+X)*.55*ye,u.y=Math.max(-1.1,Math.min(1.2,(k-P.p.y)*2.2))+Math.sin(P.t*7+X)*.42*ye,P.v.lerp(u,1-Math.exp(-D*3.6)),P.p.addScaledVector(P.v,D),Math.hypot(P.v.x,P.v.z)>.06){let K=Math.atan2(P.v.x,P.v.z);P.g+=Math.atan2(Math.sin(K-P.g),Math.cos(K-P.g))*Math.min(1,D*7)}P.ab=.35+1*Math.sin(P.t*(21+X%3*2)),P.inc=-.45,Q<.045&&(P.posa=o(3,8),P.v.set(0,0,0),P.p.copy(G))}c.compose(P.p,h.setFromEuler(d.set(P.inc,P.g,0,"YXZ")),p.set(1.5,1.5,1.5)),A.setMatrixAt(X,c),E.setMatrixAt(X*2,l.makeRotationZ(P.ab).premultiply(c)),E.setMatrixAt(X*2+1,l.makeRotationZ(-P.ab).multiply(Sm).premultiply(c))}),E.instanceMatrix.needsUpdate=A.instanceMatrix.needsUpdate=!0})}if(t.pajaro){let g=q_(t.pajaro),E=4,A=v({vertexColors:!0,side:Ut}),w=_(g.cuerpo,A,E,!0),R=_(g.ala,A,E*2,!0),D=e.CAJAS.filter(P=>!P.mov&&P.h<1.9),F=P=>{for(let X=0;X<40;X++){let W,G,Q=0;if(Math.random()<.4&&D.length){let k=D[Math.floor(o(0,D.length))];if(W=o(k.x0+.15,k.x1-.15),G=o(k.z0+.15,k.z1-.15),Q=e.suelo(W,G,5),Math.abs(Q-k.h)>.02)continue}else[W,G]=b(.3);if((!P||Math.hypot(W-P.x,G-P.z)>4.2)&&!e.CORAZONES.some(k=>Math.hypot(W-k[0],G-k[2])<.5))return new z(W,Q,G)}return new z(8,0,-8)},O=Array.from({length:E},()=>({p:F(),g:o(0,6),u:1,t:o(0,3),pico:0,hop:0,ve:null,a:null}));m.push((P,X,W)=>{O.forEach((G,Q)=>{let k=0,re=0,le=-1.25,ye=.35;if(G.t-=P,G.u<1){G.u=Math.min(1,G.u+P/G.dura);let K=G.u,ue=K*K*(3-2*K);f.lerpVectors(G.a,G.ve,ue),f.y+=Math.sin(Math.PI*Math.min(1,K*1.02))*G.alto,G.p.copy(f);let ve=Math.min(1,(1-K)*5);k=-.35*Math.cos(Math.PI*K)*ve,le=Math.sin(X*(K<.8?34:44)+Q)*.95*ve-1.25*(1-ve),ye=1+.75*ve,K===1&&(G.p.copy(G.ve),G.t=o(.6,1.6))}else{let K=Math.hypot(G.p.x-W.x,G.p.z-W.z);if(K<1.5+W.v*.3&&Math.abs(G.p.y-W.y)<1.6){G.a=G.p.clone(),G.ve=F(W);let ue=G.a.distanceTo(G.ve);G.dura=.9+ue/5.2,G.alto=1.3+ue*.13,G.u=0,G.g=Math.atan2(G.ve.x-G.a.x,G.ve.z-G.a.z),s("aleteo",Math.max(.2,1-K/4));return}if(G.t<0){let ue=Math.random();ue<.5?(G.pico=.9,G.t=o(1.1,2.2)):ue<.85?(G.hop=.24,G.dg=o(-.9,.9),G.t=o(.4,1.4)):(G.t=o(1,2.5),K<9&&s("trino",(1-K/9)*.9,o(-.5,.5)))}if(G.pico>0&&(G.pico-=P,k=Math.max(0,Math.sin((.9-G.pico)/.9*Math.PI*3))*.95),G.hop>0){let ue=Math.min(P,G.hop);G.hop-=ue,G.g+=G.dg*ue/.24;let ve=G.p.x+Math.sin(G.g)*ue*.55,Ee=G.p.z+Math.cos(G.g)*ue*.55;Math.abs(e.suelo(ve,Ee,G.p.y+.05)-G.p.y)<.02&&!e.ARBOLES.some(Te=>Math.hypot(ve-Te.x,Ee-Te.z)<Te.r+.1)&&(G.p.x=ve,G.p.z=Ee),re=Math.sin(G.hop/.24*Math.PI)*.045}}c.compose(f.copy(G.p).setY(G.p.y+re),h.setFromEuler(d.set(k,G.g,0,"YXZ")),p.set(1.25,1.25,1.25)),w.setMatrixAt(Q,c);for(let[K,ue]of[[0,1],[1,-1]])l.makeRotationZ(ue*le).setPosition(ue*.032,.083,-.005),ye!==1&&l.scale(p.set(ye,1,1.1)),ue<0&&l.multiply(Sm),R.setMatrixAt(Q*2+K,l.premultiply(c))}),w.instanceMatrix.needsUpdate=R.instanceMatrix.needsUpdate=!0})}return{paso(g,E,A){Xl.vT.value=E,Xl.vElla.value.set(A.x,A.y,A.z),m.forEach(w=>w(g,E,A))}}}var Sm=new tt().makeScale(-1,1,1);var ql=class extends Fa{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new xn;e.deleteAttribute("uv");let t=new qt({side:rn}),n=new qt,a=new Ga(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);let s=new Mt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new un(e,n,6),o=new Ot;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let c=new Mt(e,$s(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Mt(e,$s(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Mt(e,$s(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Mt(e,$s(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new Mt(e,$s(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new Mt(e,$s(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function $s(i){return new Va({color:0,emissive:16777215,emissiveIntensity:i})}var ci=matchMedia("(prefers-reduced-motion: reduce)").matches,$e=i=>document.querySelector(i),Tm=matchMedia("(pointer:coarse)").matches,wm=$t.lerp,On=$t.clamp;$e("#otra").onclick=()=>location.reload();var Kt=ym($e("#sonido")),Rm=i=>{let e=Math.hypot(i.x,i.z);return i.y>.2?"caja":e<1.12&&i.y<.07?"agua":e<2.5||kl(i.x,i.z)?"piedra":"hierba"};async function Y_(){let i=await fetch("modelo.bin.gz?v=1d3a361ed8");if(!i.ok)throw Error(i.status);let e=i.body.getReader(),t=[],n=0;for(;;){let{done:a,value:s}=await e.read();if(a)break;t.push(s),n+=s.length;let r=Math.min(1,n/5207451);$e("#barra").style.transform=`scaleX(${r})`,$e("#estado").textContent=`Cargando ${Math.round(r*100)} %`}return dm(),hu(t)}var K_=new Ge(.018,.018,.021),es=[{cielo:"#d3d8cb",suelo:"#a9bb98",plaza:"#d9d8c6",hojas:["#2f6e52","#3f8261","#5a9470"],tronco:"#7b5a44",hierba:["#a3b98e","#7fa077"],sol:["#fff1e2",2.1,-3.2,6,4.4],contra:["#ffe9dc",1.2],ambiente:.62,brillo:.35,flores:["#fffdf6","#f7d154","#e58bb0","#a48be0"],caen:22,mariposas:["#f2a03a","#fff4d8","#7fb2f0","#e86f9a"],pajaro:["#7b5a42","#e07b43","#5a4032"],bandada:"#5d7266"},{cielo:"#efc4a0",suelo:"#b5a272",plaza:"#e2cdac",hojas:["#a4432e","#c46732","#d29a45"],tronco:"#6b4636",hierba:["#c2a35e","#97804a"],sol:["#ffc48c",2.5,-5.2,4.2,3.4],contra:["#ff9f7c",1.7],ambiente:.5,brillo:.45,flores:["#f6e3c0","#e8743c","#c9405a"],caen:80,mariposas:["#f6c443","#e8612f","#fff0d0"],pajaro:["#57617a","#e9c9a0","#3a4258"],bandada:"#8a5548",disco:[2.3,"#fff0cf",8]},{cielo:"#1d2943",suelo:"#3a5d54",plaza:"#6c7a86",hojas:["#1f4d46","#2a5e52","#376f60"],tronco:"#40383c",hierba:["#4a7a69","#30594f"],sol:["#c3d2ff",1.7,3.4,6,3.8],contra:["#93a8ff",1.8],ambiente:.4,brillo:1.7,flores:["#b9c6f2","#8f9fe0","#e6e4ff"],caen:16,mariposas:[],estrellas:!0,noche:!0,disco:[1.7,"#f3f0dc",14]},{cielo:"#b9dbe0",suelo:"#93b877",plaza:"#ead9b6",hojas:["#3a8a52","#55a05a","#86b85c"],tronco:"#80593e",hierba:["#9cc079","#6fa262"],sol:["#fff3dc",2.4,3.6,6,4.2],contra:["#e4f1ff",1.2],ambiente:.62,brillo:.45,flores:["#ffffff","#ffd23f","#ff7d9c","#7f8cf0"],caen:12,mariposas:["#ffb02e","#ffffff","#5aa2f0"],pajaro:["#5a6f9a","#f2c14b","#3a4a70"],bandada:"#4f7486",pista:"#e7c79a"},{cielo:"#2c2149",suelo:"#454a6b",plaza:"#7f7796",hojas:["#4a3a78","#6a4a8f","#37507a"],tronco:"#3a2f45",hierba:["#6b6aa0","#474d7c"],sol:["#d5c6ff",1.9,-3.6,6,3.6],contra:["#ff9ecb",1.9],ambiente:.44,brillo:1.7,flores:["#f2b8e6","#a9b6ff","#ffe1f2"],caen:16,mariposas:[],estrellas:!0,disco:[2.1,"#ffe9d2",15],noche:!0,pista:"#8d7fa6",faroles:["#ffc56b","#ff7fae","#6fe0d2"]}];function J_(i,e,t){let n=null,a=new Mt(new Cs(0,1.12+.03,96),new Vr({opacity:.26}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let s={sombra:a,corazones:[],nivel(r){n&&(i.remove(n),n.traverse(o=>{o.geometry?.dispose(),o.material?.dispose()})),n=new jt,i.add(n),Object.assign(s,Z_(n,e,es[r],!!es[r].noche,t))}};return s}function Z_(i,e,t,n,a){let s=(k=>()=>(k=k*16807%2147483647)/2147483647)(41),r=(k,re=.85,le={})=>new qt({color:k,roughness:re,...le}),o={crema:r("#e2e1d2"),venda:r("#8a1a43"),pelo:r("#1d5a43"),movil:r("#d99a2b",.7,{emissive:"#d98a1a",emissiveIntensity:n?t.faroles?.22:.42:.12})},c=(k,re,le,ye,K,ue=!0)=>{let ve=new Mt(k,re);return ve.position.set(le,ye,K),ve.castShadow=ue,ve.receiveShadow=!0,i.add(ve),ve},l=k=>new Va({color:k,emissive:K_}),h=(k,re,le,ye,K=96)=>{let ue=c(new Cs(k,re,K),le,0,ye,0,!1);return ue.rotation.x=-Math.PI/2,ue};for(let k of[h(2.5,60,l(t.suelo),0),h(1.12+.03,2.5,l(t.plaza),.001)])k.renderOrder=2;let d=r(t.plaza,.95);Mo.forEach(([k,re],le)=>{let ye=c(new Ln(.34+.05*(le%3),.34+.05*(le%3),.02,7),d,k,.002,re,!1);ye.rotation.y=le*1.3});let p=(k,re)=>c(new xn(k.x1-k.x0,k.h,k.z1-k.z0),re,(k.x0+k.x1)/2,k.h/2,(k.z0+k.z1)/2),u=[];$i.forEach(k=>{let re=k.mov?.eje==="h"?k.mov.h+k.mov.a+.05:k.h,le=p({...k,h:re},o[k.color]);k.mov&&u.push([k,le,re])});let y=Tn,m=e?e[0]-.004:y.h;c(new xn(y.ancho,.07,.42),o.venda,y.x,m-.035,y.z);for(let k of[-1,1])c(new xn(.1,m-.07,.36),o.crema,y.x+k*(y.ancho/2-.16),(m-.07)/2,y.z);let x={D:[[0,0],[.62,0],[1.25,.42],[1.25,1.13],[.62,1.55],[0,1.55]],I:[[0,0],[.5,0],[.5,1.55],[0,1.55]],S:[[0,0],[1.25,0],[1.25,.93],[.42,.93],[.42,1.21],[1.25,1.21],[1.25,1.55],[0,1.55],[0,.62],[.83,.62],[.83,.34],[0,.34]],E:[[0,0],[1.25,0],[1.25,.36],[.42,.36],[.42,.62],[1.05,.62],[1.05,.93],[.42,.93],[.42,1.19],[1.25,1.19],[1.25,1.55],[0,1.55]]};_o.forEach(k=>{let re=new Dn(x[k.l].map(le=>new xe(...le)));k.l==="D"&&re.holes.push(new ka([[.42,.36],[.6,.36],[.83,.56],[.83,.99],[.6,1.19],[.42,1.19]].map(le=>new xe(...le)))),c(new Is(re,{depth:k.f,bevelEnabled:!1}),o.pelo,k.x-k.a/2,0,k.z-k.f/2)});let b=t.hojas.map(k=>Qa(r(k,.95,{flatShading:!0}))),_=Em(),v=r(t.tronco,.95),S=new vi(1,1);Ks.forEach((k,re)=>{c(new Ln(.09*k.t,.15*k.t,1.5*k.t,7),v,k.x,.75*k.t,k.z),[[0,1.95,0,.82],[.42,1.6,.2,.56],[-.4,1.7,-.18,.6],[.05,2.55,.05,.55]].forEach(([le,ye,K,ue],ve)=>{let Ee=c(S,b[(re+ve)%3],k.x+le*k.t,ye*k.t,k.z+K*k.t);Ee.customDepthMaterial=_,Ee.scale.set(ue*k.t,ue*k.t*.9,ue*k.t),Ee.rotation.set(re,ve*2,re+ve)})});let M=new tt,g=new z,E=new yt,A=new ln,w=new z,R=new Ge,D=(k,re,le,ye,K)=>{let ue=new un(k,re,le),ve=0;for(let Ee=0;Ee<le*3&&ve<le;Ee++)ye(Ee,ve)&&(ue.setMatrixAt(ve,M.compose(g,E,w)),ue.setColorAt(ve++,R));ue.count=ve,ue.castShadow=K,ue.receiveShadow=!0,i.add(ue)},F=Math.round(84*qn/11.5);D(S,Qa(r("#ffffff",.95,{flatShading:!0})),F,(k,re)=>{let le=re/F*6.2832,ye=qn+.85+.35*s();return g.set(Math.sin(le)*ye,.35,Math.cos(le)*ye),E.setFromEuler(A.set(s()*3,s()*3,0)),w.set(.62,.55+.2*s(),.62),R.set(b[re%3].color),!0},!1),D(new ma(.016,.13,3).translate(0,.07,0),Qa(r("#ffffff",1),.135),Math.round((Tm?1400:3600)*(oi.length?1.4:1)),()=>{let k=s()*6.2832,re=2.6+(qn-2.1)*Math.sqrt(s());if(g.set(Math.sin(k)*re,0,Math.cos(k)*re),Sa.some(ye=>!ye.mov&&g.x>ye.x0-.03&&g.x<ye.x1+.03&&g.z>ye.z0-.03&&g.z<ye.z1+.03)||kl(g.x,g.z,.06))return!1;E.setFromEuler(A.set((s()-.5)*.6,s()*6,(s()-.5)*.6));let le=.6+.9*s();return w.set(le,le,le),R.set(t.hierba[0]).lerp(new Ge(t.hierba[1]),s()),!0},!1);let O=null;if(oi.length){let k=oi.filter(fe=>Math.hypot(...fe)>1.12+.2),re=k.length,le=fe=>{let he=k[Math.max(0,fe-1)],be=k[Math.min(re-1,fe+1)],_e=Math.hypot(be[0]-he[0],be[1]-he[1])||1;return[(be[0]-he[0])/_e,(be[1]-he[1])/_e]},ye=(fe,he,be,_e,We)=>{let we=[],Ke=[],ee=new Ge;for(let Ae=0;Ae<re-1;Ae++){let Re=[[Ae,fe],[Ae,he],[Ae+1,he],[Ae,fe],[Ae+1,he],[Ae+1,fe]].map(([ce,Qe])=>{let Pe=le(ce);return[k[ce][0]-Pe[1]*Qe,be,k[ce][1]+Pe[0]*Qe]});ee.set(_e(Ae)),Re.forEach(ce=>{we.push(...ce),Ke.push(ee.r,ee.g,ee.b)})}let ke=new _t;ke.setAttribute("position",new st(we,3)),ke.setAttribute("color",new st(Ke,3)),ke.setAttribute("normal",new st(we.map((Ae,Re)=>Re%3===1?1:0),3));let B=We?new Xt:l("#ffffff");B.vertexColors=!0,B.side=Ut;let se=c(ke,B,0,0,0,!1);return se.renderOrder=1,se},K=fe=>Math.floor(fe/3)%2?n?"#c2336b":"#8a1a43":n?"#ffd9a0":"#f1ead8";ye(-Yn,Yn,.01,()=>t.pista),ye(Yn,Yn+.13,.014,K,n),ye(-Yn-.13,-Yn,.014,K,n);let ue=new Dn([[-.34,-.22],[0,.12],[.34,-.22],[.34,.06],[0,.4],[-.34,.06]].map(fe=>new xe(...fe))),ve=new ga(ue).rotateX(Math.PI/2),Ee=n?new Xt({color:"#d9c8f0"}):l("#f7ecd2");Ee.side=Ut;for(let fe=14;fe<re-8;fe+=15){let[he,be]=k[fe],_e=le(fe);if($i.some(we=>he>we.x0-.6&&he<we.x1+.6&&be>we.z0-.6&&be<we.z1+.6))continue;let We=c(ve,Ee,he,.017,be,!1);We.rotation.y=Math.atan2(_e[0],_e[1])}let Te=_n.sale[0]+1.3*Math.sin(_n.sale[2]),Oe=_n.sale[1];for(let fe of[-1.45,1.45])c(new Ln(.06,.07,3.85,10),o.venda,Te,1.925,Oe+fe),c(new Hi(.11,12,8),o.movil,Te,3.9,Oe+fe);for(let fe=0;fe<14;fe++)for(let he=0;he<3;he++)c(new xn(.05,.18,2.9/14),(fe+he)%2?o.crema:o.pelo,Te,3.34+he*.18,Oe-1.45+(fe+.5)*2.9/14);if(t.faroles){let fe=[];for(let We=6,we=1;We<re-6;We+=17,we=-we)for(let Ke of[we,-we]){let ee=le(We),ke=k[We][0]-ee[1]*Ke*(Yn+.5),B=k[We][1]+ee[0]*Ke*(Yn+.5);if(!(Math.hypot(ke,B)>qn-.2||Math.hypot(ke,B)<2.4||k.some(se=>Math.hypot(se[0]-ke,se[1]-B)<Yn+.35)||$i.some(se=>{let Ae=se.mov&&se.mov.eje!=="h"?se.mov.a:0;return ke>se.x0-.3&&ke<se.x1+.3&&B>se.z0-.3-Ae&&B<se.z1+.3+Ae})||Ks.some(se=>Math.hypot(se.x-ke,se.z-B)<.6))){fe.push([ke,B]);break}}let he=document.createElement("canvas");he.width=he.height=64;{let We=he.getContext("2d"),we=We.createRadialGradient(32,32,1,32,32,32);we.addColorStop(0,"#ffffff"),we.addColorStop(.35,"#ffffff66"),we.addColorStop(1,"#ffffff00"),We.fillStyle=we,We.fillRect(0,0,64,64)}let be=(We,we,Ke)=>{let ee=new un(We,we,fe.length);return fe.forEach(([ke,B],se)=>{ee.setMatrixAt(se,M.makeTranslation(ke,Ke,B)),ee.setColorAt(se,R.set(t.faroles[se%t.faroles.length]))}),ee.frustumCulled=!1,i.add(ee),ee},_e=be(new Ln(.022,.035,1.35,7),new qt({color:"#3a2f45",roughness:.7}),.675);_e.instanceColor=null,_e.castShadow=!0,be(new Hi(.13,14,10).scale(1,1.15,1),new Xt({fog:!1}),1.45),be(new Gn(3.6,3.6).rotateX(-Math.PI/2),new Xt({map:new pa(he),transparent:!0,opacity:.34,blending:Zr,depthWrite:!1}),.02).renderOrder=3}let ct=new jt,ze=document.createElement("canvas");ze.width=4,ze.height=64;{let fe=ze.getContext("2d"),he=fe.createLinearGradient(0,0,0,64);he.addColorStop(0,"#ffffff00"),he.addColorStop(1,"#ffffff"),fe.fillStyle=he,fe.fillRect(0,0,4,64)}let Ye=new pa(ze),Ze=new Mt(new Ln(.46,.46,3.2,28,1,!0),new Xt({color:"#f0487c",map:Ye,transparent:!0,opacity:.55,side:Ut,depthWrite:!1,fog:!1})),oe=new Mt(new Hr(.4,.028,10,40),new qt({color:"#e8b23c",emissive:"#d98a1a",emissiveIntensity:.5,roughness:.4}));Ze.position.y=1.6,ct.add(Ze,oe),ct.userData.aro=oe,i.add(ct),O=(fe,he)=>{let be=$a[fe];if(ct.visible=!!be,!be)return;let _e=Sa.reduce((We,we)=>be[0]>we.x0&&be[0]<we.x1&&be[2]>we.z0&&be[2]<we.z1?Math.max(We,we.h):We,0);ct.position.set(be[0],_e,be[2]),oe.position.y=be[1]-_e,oe.rotation.y=he*1.8,oe.scale.setScalar(1+.06*Math.sin(he*5))}}let P=new Dn;P.moveTo(0,-.17),P.bezierCurveTo(-.09,-.09,-.2,-.01,-.2,.08),P.bezierCurveTo(-.2,.19,-.05,.21,0,.1),P.bezierCurveTo(.05,.21,.2,.19,.2,.08),P.bezierCurveTo(.2,-.01,.09,-.09,0,-.17);let X=new Is(P,{depth:.05,bevelSize:.025,bevelThickness:.025,bevelSegments:4,curveSegments:14}).translate(0,0,-.025),W=new qt({color:"#c21f56",roughness:.25,emissive:"#7d1238",emissiveIntensity:t.brillo}),G=null;if(n){let k=Math.round(4*qn),re=[];for(let ye=0;ye<k;ye++){let K=s()*6.2832,ue=2+(qn-2)*Math.sqrt(s());re.push([Math.sin(K)*ue,.35+s()*1.7,Math.cos(K)*ue,s()*6])}let le=new un(new vi(.018,1),new Xt({color:"#ffe28a",fog:!1}),k);le.frustumCulled=!1,i.add(le),G=ye=>{re.forEach(([K,ue,ve,Ee],Te)=>{let Oe=Math.max(0,.35+.65*Math.sin(ye*1.3+Ee*3));le.setMatrixAt(Te,M.makeScale(Oe,Oe,Oe).setPosition(K+Math.sin(ye*.4+Ee)*.5,ue+Math.sin(ye*.7+Ee*2)*.2,ve+Math.cos(ye*.33+Ee)*.5))}),le.instanceMatrix.needsUpdate=!0}}let Q=Am({s:i,W:xu,A:t,calma:ci,tactil:Tm,suena:a,sol:new z(...t.sol.slice(2))});return{guia:O,luces:G,vida:Q,bajos:i.children.filter(k=>k.isInstancedMesh&&k.count>100),mueve(){for(let[k,re,le]of u)re.position.set((k.x0+k.x1)/2,k.h-le/2,(k.z0+k.z1)/2)},corazones:$a.map(([k,re,le])=>{let ye=c(X,W,k,re,le);return ye.userData={y:re,t:-1},ye})}}function $_(i){let e=new Dn;e.moveTo(0,-.17),e.bezierCurveTo(-.09,-.09,-.2,-.01,-.2,.08),e.bezierCurveTo(-.2,.19,-.05,.21,0,.1),e.bezierCurveTo(.05,.21,.2,.19,.2,.08),e.bezierCurveTo(.2,-.01,.09,-.09,0,-.17);let t=170,n=new un(new ga(e,6),new qt({color:"#ffffff",roughness:.6,side:Ut,emissive:"#ffffff",emissiveIntensity:.06}),t),a=Array.from({length:t},()=>({p:new z,v:new z})),s=new tt,r=new yt,o=new ln,c=new z,l=(p,u)=>p+Math.random()*(u-p),h=["#c21f56","#f0668f","#e8b23c","#2f8f68","#f4efe2"].map(p=>new Ge(p)),d=-1,f=0;return n.visible=!1,n.frustumCulled=!1,i.add(n),a.forEach((p,u)=>n.setColorAt(u,h[u%5])),{quita(){d=-1,n.visible=!1},lanza(p,u,y){d=0,f=u,n.visible=!0,a.forEach((m,x)=>{let b=l(0,6.283),_=l(.35,.6),v=l(.3,1.9);m.p.set(p+Math.sin(b)*_,u+l(.1,.9),y+Math.cos(b)*_),m.v.set(Math.sin(b)*v,l(2.6,5.4),Math.cos(b)*v),m.e=x%3*.28,m.g=l(0,6),m.w=l(2,6),m.s=l(.16,.34)})},paso(p){if(!(d<0)){if(d+=p,d>7){this.quita();return}a.forEach((u,y)=>{if(d<u.e){n.setMatrixAt(y,s.makeScale(0,0,0));return}if(u.p.y>f+.02||u.v.y>0){let x=Math.exp(-p*1.5);u.v.y=u.v.y*x-3.3*p,u.v.x*=x,u.v.z*=x,u.p.addScaledVector(u.v,p),u.p.x+=Math.sin(d*2.2+u.g)*p*.22,u.g+=u.w*p,u.p.y=Math.max(u.p.y,f+.02)}let m=u.s*Math.min(1,(d-u.e)*8)*Math.min(1,(7-d)/.8);n.setMatrixAt(y,s.compose(u.p,r.setFromEuler(o.set(u.p.y<=f+.021?-1.57:u.g,u.g*.7,u.g*.4)),c.set(m,m,m)))}),n.instanceMatrix.needsUpdate=!0}}}}async function Q_(){let i=new Tl({antialias:!0,alpha:!0});i.toneMapping=$r,i.shadowMap.enabled=!0,i.shadowMap.type=Xa,$e("#escena").append(i.domElement),i.domElement.setAttribute("role","img"),i.domElement.setAttribute("aria-label","Juego: Dise en un jard\xEDn");let e=new Fa;e.environment=new Gs(i).fromScene(new ql,.04).texture,e.environmentIntensity=.62,e.fog=new Mr(es[0].cielo,13,34);let t=new z(-3.2,6,4.4),n=new xa("#fff1e2",2.1);n.castShadow=!0,Object.assign(n.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:16}),n.shadow.mapSize.set(2048,2048),n.shadow.normalBias=.012,n.shadow.radius=3,e.add(n,n.target);let a=new xa("#ffe9dc",1.2);a.position.set(2.4,2,-2.4),e.add(a);let s=null,r=mm(i,n,T=>s?.ligera(T)),o=new Wt(42,1,.05,70),c=await new Ys().parseAsync(Ll(await Y_()),""),l=new jt,h=null,d=["Ojos","Tatuajes","Marca_codo","Pestanas"];c.scene.traverse(T=>{T.frustumCulled=!1,T.isMesh&&(T.material.map&&(T.material.map.anisotropy=4),T.castShadow=!d.includes(T.name),T.receiveShadow=!0),h??=T.userData.asiento});let f=await pm(o);f.suma(c.scene);let p=jp(c.scene);l.add(c.scene),e.add(l);let u;c.scene.traverse(T=>u??=T.userData.suelo);let y=bm(c.scene,u),m=0;l.position.y=-u,l.updateMatrixWorld(!0);let x=J_(e,h,(...T)=>Kt.toca(...T)),b=$_(e),_=Qi.length,v=T=>T?"dise-mejor-"+(T+1):"dise-mejor",S=T=>{try{return+localStorage.getItem(v(T))||0}catch{return 0}},M=T=>{let H=es[T];Hl(T),x.nivel(T),document.documentElement.style.background=document.body.style.background=H.cielo,$e("meta[name=theme-color]").content=H.cielo,e.fog.color.set(H.cielo),e.environmentIntensity=H.ambiente,n.color.set(H.sol[0]),n.intensity=H.sol[1],t.set(H.sol[2],H.sol[3],H.sol[4]),a.color.set(H.contra[0]),a.intensity=H.contra[1],$e("#nivel").textContent="Nivel "+(T+1),document.body.classList.toggle("carrera",!!_n),document.body.classList.toggle("noche",!!H.noche);try{localStorage.setItem("dise-nivel",T)}catch{}};{let T=0;try{T=+localStorage.getItem("dise-nivel")||0}catch{}let H=/nivel=(\d)/.exec(location.hash);H&&(T=H[1]-1),M(Qi[T]?T:0)}s=im({R:i,s:e,c:o,m:c.scene,suelo:x.sombra,quita:[x.sombra],tope:600,malla:72,salto:2,sinReflejo:()=>x.bajos,fondo:()=>es[Mn].cielo}),s.ligera(r.nivel),s.pon(!0),s.suena=T=>Kt.toca(T);let g=Gp(c.scene),E=Yp(c.scene),A=new ja(c.scene),w=["Peso","Mirar","Melena","Estirar"],R={};for(let T of["Reposo","Caminar","Correr","Saltar","Sentarse","Sentada","Saludo","Bailar","Aplaudir","Agachada",...w]){let H=A.clipAction(ii.findByName(c.animations,T));H.play(),H.timeScale=0,H.setEffectiveWeight(T==="Reposo"?1:0),R[T]={a:H,w:T==="Reposo"?1:0,t:0,d:H.getClip().duration}}let D=!1,F=!0,O=Kp(c.scene),P=Qp(e,{suena:()=>Kt.toca("cambio")}),X=um({raiz:c.scene,ropa:p,filtro:4,gira:(T,H)=>!D||ci?T():P.da(T,W.tintas(H),!F),nueva:async T=>{for(let H of T)f.suma([H]),await _a();W.viste(),s?.viste(),await Zp({R:i,s:e,c:o,raiz:c.scene,P:T})},cambia:T=>{g?.viste(T),W.pinta()}}),W=Xp({raiz:c.scene,boton:$e("#vestuario"),tr:X});(X.guardado==="calle"?Promise.resolve():W.ponTraje(X.guardado)).then(()=>D=!0),$e("#vestuario").parentNode.addEventListener("click",T=>T.target.closest("#paleta button,#vestuario")?.blur());let G=$e("#musica"),Q=!0;try{Q=localStorage.getItem("dise-musica")!=="no"}catch{}let k=()=>{G.classList.toggle("no",!Q),G.title=Q?"Quitar m\xFAsica":"Poner m\xFAsica",G.setAttribute("aria-label",G.title)};G.onclick=()=>{Q=!Q;try{localStorage.setItem("dise-musica",Q?"si":"no")}catch{}k(),G.blur()},k();let re=3,le=T=>{let H=Kt.hace("musica",Gl);if(H&&(H.nivel(Mn),H.pon(Q),H.paso(),Kt.brisa(.35+.65*(Math.sin(he*.31)*.5+.5)*(Math.sin(he*.13+1)*.5+.5)),(re-=T)<0)){let J=es[Mn].noche;re=J?.9+Math.random()*2.2:3+Math.random()*6,Kt.toca(J?"grillo":"trino",.25+Math.random()*.3,Math.random()*1.4-.7)}},ye=_m(e),K=Mm({escena:e,m:c,lig:f,y0:u,trae:T=>X.trae(T),ropa:()=>D?X.cual:X.guardado,marca:()=>[oi,$i.map(T=>[T.mov?0:T.x0+T.z0,+(T.x1-T.x0+(T.z1-T.z0)*3).toFixed(6),T.mov?T.mov.h:T.h])].map(T=>Math.round(T.flat().reduce((H,J,Z)=>H+J*(1+Z%7),0)*10)).join("_")}),ue=["oro","plata","bronce"],ve=(T,H)=>{let J=Qi[T].carrera;return!J||!H?-1:H<=J.oro?0:H<=J.plata?1:2},Ee=new Set,Te={KeyW:"n",ArrowUp:"n",KeyS:"s",ArrowDown:"s",KeyA:"o",ArrowLeft:"o",KeyD:"e",ArrowRight:"e",ShiftLeft:"corre",ShiftRight:"corre"},Oe=0,ct=!1,ze=0,Ye=.2,Ze=null,oe=null,fe=-9,he=0;addEventListener("keydown",T=>{if(T.ctrlKey||T.metaKey||T.altKey||$e("#fin").open||$e("#niveles").open)return;let H=Te[T.code];if(H)Ee.add(H),T.preventDefault();else if(T.code==="Space"){if(T.target.closest?.("button,a")&&!T.target.closest("#saltar"))return;T.repeat||(Oe=.14),T.preventDefault()}else T.code==="KeyE"&&!T.repeat?ct=!0:T.code==="KeyM"&&!T.repeat?Kt.cambia():T.code==="KeyN"&&!T.repeat&&G.click()}),addEventListener("keyup",T=>{let H=Te[T.code];H&&Ee.delete(H)}),addEventListener("blur",()=>{Ee.clear(),Ze=oe=null,_e()});let be=$e("#palo"),_e=()=>{$e("#palo i").style.transform=Ze?`translate(${Ze.x*38}px,${Ze.y*38}px)`:""},We=T=>{let H=be.getBoundingClientRect(),J=(T.clientX-H.left-H.width/2)/46,Z=(T.clientY-H.top-H.height/2)/46,Me=Math.hypot(J,Z);Me>1&&(J/=Me,Z/=Me),Ze={id:T.pointerId,x:J,y:Z},_e()};be.addEventListener("pointerdown",T=>{be.setPointerCapture(T.pointerId),We(T)}),be.addEventListener("pointermove",T=>{Ze?.id===T.pointerId&&We(T)});for(let T of["pointerup","pointercancel"])be.addEventListener(T,H=>{Ze?.id===H.pointerId&&(Ze=null,_e())});$e("#saltar").addEventListener("pointerdown",T=>{T.preventDefault(),Oe=.14}),$e("#saltar").addEventListener("click",T=>{T.detail||(Oe=.14)}),$e("#sentar").onclick=()=>{ct=!0,$e("#sentar").blur()},i.domElement.addEventListener("pointerdown",T=>{oe||(oe={id:T.pointerId,x:T.clientX,y:T.clientY},i.domElement.setPointerCapture(T.pointerId))}),i.domElement.addEventListener("pointermove",T=>{oe?.id===T.pointerId&&(ze-=(T.clientX-oe.x)*.0055,Ye=On(Ye+(T.clientY-oe.y)*.004,-.12,1.15),oe.x=T.clientX,oe.y=T.clientY,fe=he)});for(let T of["pointerup","pointercancel"])i.domElement.addEventListener(T,H=>{oe?.id===H.pointerId&&(oe=null)});let we=4.7;i.domElement.addEventListener("wheel",T=>{T.preventDefault(),we=On(we*Math.exp(T.deltaY*.001),2.2,7)},{passive:!1});let Ke=()=>{i.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.fov=o.aspect<.8?54:42,o.updateProjectionMatrix()};Ke(),addEventListener("resize",Ke);let ee=Vl(),ke=0,B=!1,se=0,Ae=0,Re="",ce=0,Qe=!1,Pe=0,De=.4,L=ee.giro,I=0,te=-1,ge=3.4,U=-1;E.pon("Sonrisa");let ne=$e("#cuenta"),ie=$e("#tiempo"),q=T=>`${Math.floor(T/60)}:${String(Math.floor(T%60)).padStart(2,"0")}`,Y=$a.length,V=T=>T.toFixed(1).replace(".",",")+" s",$=(T,H)=>Qi[T].carrera?V(H):q(H),C="",j=-1,ae=0,pe=0,de=9,Le=0,Be=0,me=0,it=$e("#salida"),Se=(T,H="")=>{it.textContent!==T&&(it.textContent=T,it.className="hud "+H,it.offsetWidth,T&&it.classList.add("sale"))},Ce=T=>{let H=_n;C=H?T?"cuenta":"espera":"",Le=3,me=4,Be=H?H.plazo[0]:0,ze=H?ee.giro-Math.PI:0,Ye=H?.26:.2,H&&(ge=0),ie.classList.remove("poco"),Se(H&&!T?"\xBFLista?":""),$e("#pista").classList.remove("fuera"),K.sale(Mn,!!H),$e("#dif").textContent=""},rt=()=>{ne.textContent=`${ee.cogidos.size} de ${Y}`;let T=S(Mn);$e("#mejor").textContent=T?`Mejor ${$(Mn,T)}`:""},ft=()=>{ee=Vl(),U=j=-1,ae=pe=0,de=9,b.quita(),te=-1,Kt.hace("musica",Gl)?.calla(0),L=ee.giro,ke=0,B=!1,Qe=!1,ge=3.4,ze=0,Ye=.2,x.corazones.forEach(T=>{T.visible=!0,T.userData.t=-1,T.scale.setScalar(1)}),E.pon("Sonrisa"),ce=2,Ce(!0),rt()};$e("#otravez").onclick=()=>{$e("#fin").close(),ft(),i.domElement.focus?.()},Ce(!1),rt();let kt=T=>{M(T),ft(),Dt.set(ee.x,1.1,ee.z)};$e("#siguiente").onclick=()=>{$e("#fin").close(),kt(Mn+1)},$e("#nivel").onclick=()=>{$e("#lista").replaceChildren(...Qi.map((J,Z)=>{let Me=document.createElement("button"),Ie=S(Z);return Me.innerHTML=`<b>${Z+1}. ${J.nombre}</b><span>${ve(Z,Ie)<0?"":`<i class="medalla mini ${ue[ve(Z,Ie)]}"></i>`}${Ie?"Mejor "+$(Z,Ie):"Sin completar"}</span>`,Z===Mn&&Me.setAttribute("aria-current","true"),Me.onclick=()=>{$e("#niveles").close(),kt(Z)},Me})),Ee.clear();let H=$e("#sombra");H.hidden=!_n||!K.hay(Mn),H.setAttribute("aria-pressed",K.si),$e("#niveles").showModal()},$e("#sombra").onclick=()=>{$e("#sombra").setAttribute("aria-pressed",K.cambia()),C!=="corre"&&K.sale(Mn,!!_n)};let Kn=()=>{B=!1;let T=Mn,H=S(T),J=ee;_n&&K.guarda(T,ke,ee,se);let Z=ve(T,ke);if(!H||ke<H)try{localStorage.setItem(v(T),ke.toFixed(2))}catch{}U=0,j=Z,R.Estirar.t=0,Re="",Kt.hace("musica",Gl)?.calla(9999),ci||b.lanza(ee.x,ee.y,ee.z),setTimeout(()=>Kt.toca("victoria"),420);let Me=Qi.every((Ne,Je)=>Je===T||S(Je)),Ie=_n,Ue=Ie?ke<=Ie.oro?" Medalla de oro.":ke<=Ie.plata?` Medalla de plata. Para el oro, baja de ${Ie.oro} s.`:` Medalla de bronce. Para la plata, baja de ${Ie.plata} s.`:"";$e("#titulo").textContent=Ie?"\xA1Llegaste a la meta!":"\xA1Los diez corazones!",$e("#insignia").className="medalla "+(ue[Z]||""),$e("#insignia").hidden=Z<0,Z<0?Se(""):(Se(["\xA1Oro!","\xA1Plata!","\xA1Bronce!"][Z],ue[Z]),setTimeout(()=>{ee===J&&Se("")},2600)),$e("#resultado").textContent=(!H||ke<H?`Tardaste ${$(T,ke)}. Es tu mejor tiempo.`:`Tardaste ${$(T,ke)}. Tu mejor tiempo es ${$(T,H)}.`)+Ue+(Me?" Ya completaste los cinco niveles.":""),$e("#siguiente").hidden=T+1>=_,$e("#otravez").classList.toggle("fuerte",T+1>=_),ge=3.6,E.pon("Sonrisa"),setTimeout(()=>{ee===J&&($e("#niveles").close(),$e("#fin").showModal(),rt(),Z>=0&&Kt.toca("medalla",Z))},6400)},ta=()=>{C="tarde",B=!1;let T=ee;Kt.toca("tarde"),E.pon({Sorpresa:.8,Enojo:.25}),ce=0,Se("\xA1Tiempo!"),$e("#insignia").hidden=!0,$e("#titulo").textContent="Se acab\xF3 el tiempo";let H=ee.cogidos.size;$e("#resultado").textContent=H?`Llegaste a ${H} de ${Y} corazones. Cada uno te da unos segundos m\xE1s.`:"Cada coraz\xF3n te da unos segundos m\xE1s: ve primero a por el de la luz rosa.",$e("#siguiente").hidden=!0,$e("#otravez").classList.add("fuerte"),setTimeout(()=>{ee===T&&(Se(""),$e("#niveles").close(),$e("#fin").showModal())},2600)},li=h?h[1]+.19:-.2,na=()=>!ee.aire&&Math.hypot(ee.x-Tn.x,ee.z-(Tn.z+li))<1.15,It={x:0,z:0,corre:!1,salta:!1},Dt=new z(ee.x,1.1,ee.z),Jn=new z,hi=new z,di=4.7,Bn=0,ia=xm(Kt),So=c.scene.getObjectByName("Head"),ui={x:0,y:0,z:0,v:0,giro:0,sentada:0,pelo:new z},Yl=(T,H,J)=>{let Z=0;for(let Me in R){let Ie=R[Me];Ie.w+=((T[Me]||0)-Ie.w)*(1-Math.exp(-H*J)),Ie.w<.002&&!T[Me]&&(Ie.w=0),Z+=Ie.w}for(let Me in R){let Ie=R[Me];Ie.a.setEffectiveWeight(Ie.w/Z),Ie.a.time=Ie.t}},Ea=["Spine2","Neck","Head"].map(T=>c.scene.getObjectByName(T)),Qs=Ea.map(T=>T.quaternion.clone()),er=(T,H,J,Z,Me)=>{let Ie=Math.sin(ee.giro),Ue=Math.cos(ee.giro),Ne=es[Mn],Je=Rm(ee),ot=Je==="hierba"?Ne.hierba[0]:Je==="caja"?"#efe4cf":Ne.pista&&Math.hypot(ee.x,ee.z)>2.6?Ne.pista:Ne.plaza;Eo.set(ot).lerp(Kl,Je==="hierba"?.35:.72).multiplyScalar(Ne.faroles?.85:Ne.noche?.42:1),ye.echa(T,ee.x+Ue*H+Ie*J,ee.y,ee.z-Ie*H+Ue*J,-Ie*.75*Z*(Me?0:1),-Ue*.75*Z*(Me?0:1),Z,Eo,Me)},Eo=new Ge,Kl=new Ge("#fff"),tr=T=>{he+=T;let H=(Ee.has("e")?1:0)-(Ee.has("o")?1:0),J=(Ee.has("s")?1:0)-(Ee.has("n")?1:0),Z=Math.hypot(H,J);Z>1&&(H/=Z,J/=Z),Ze&&(H=Ze.x,J=Ze.y);let Me=Math.hypot(H,J),Ie=$e("#niveles").open,Ue=$e("#fin").open||Ie||ge>1&&ee.cogidos.size===Y,Ne=_n,Je=Ne&&C!=="corre"&&ee.cogidos.size<Y;if(Je&&C==="espera"&&!Ie&&(Me>.08||Oe>0)&&(C="cuenta",$e("#pista").classList.add("fuera")),Je&&(Oe=0),C==="cuenta"&&!Ie){Le-=T;let Fe=Math.ceil(Le);if(Fe<me)if(me=Fe,Fe>0)Se(String(Fe)),Kt.toca("pip");else{C="corre",B=!0,Se("\xA1Ya!","ya"),Kt.toca("ya");let qe=ee;setTimeout(()=>{ee===qe&&C==="corre"&&Se("")},700)}}if((Ue||Je)&&(H=J=0),It.x=H*Math.cos(ze)+J*Math.sin(ze),It.z=J*Math.cos(ze)-H*Math.sin(ze),It.corre=Ee.has("corre")||!!Ze&&Me>.86||!!Ne&&(!Ze||Me>.45),Ze&&!It.corre){let Fe=Math.min(1,Me/.7)/Math.max(Me,.001);It.x*=Fe,It.z*=Fe}Oe=Math.max(0,Oe-T),U>=0&&(U+=T);let ot=!ci&&(j<2&&U>.2&&U<.3||j<1&&U>1.35&&U<1.45);It.salta=Oe>0&&!Ue||ot;let gt=Math.hypot(It.x,It.z)>.08||It.salta&&!ot;gt&&(Ae=0,Re="",ge=Math.min(ge,0),!B&&!Ne&&ee.cogidos.size<Y&&(B=!0),$e("#pista").classList.add("fuera")),ct&&(Qe||na())&&(Qe=!Qe,Qe&&(R.Sentarse.t=.25,Re="",ge=0)),ct=!1,Qe&&gt&&(Qe=!1);let je={v:0};if(Qe)ee.x+=(Tn.x-ee.x)*(1-Math.exp(-T*7)),ee.z+=(Tn.z+li-ee.z)*(1-Math.exp(-T*7)),ee.giro+=Math.atan2(Math.sin(Tn.giro-ee.giro),Math.cos(Tn.giro-ee.giro))*(1-Math.exp(-T*9)),ee.vx=ee.vz=0,ee.y+=(0-ee.y)*(1-Math.exp(-T*12));else{let Fe=Math.max(1,Math.ceil(T/.017));for(let qe=0;qe<Fe;qe++){let dt=bu(ee,It,T/Fe);je={...je,...dt}}(je.salto||ee.prepara)&&(Oe=0),(Ue&&ee.cogidos.size===Y||C==="tarde")&&!ee.aire&&(ee.giro+=Math.atan2(Math.sin(ze-ee.giro),Math.cos(ze-ee.giro))*(1-Math.exp(-T*5)))}if(Ne){if(B&&!Ie){ke+=T;let Fe=Math.ceil(Be);Be=Math.max(0,Be-T),Be<5&&Math.ceil(Be)<Fe&&Be>0&&Kt.toca("pip"),Be||ta()}ie.textContent=C==="corre"&&ee.cogidos.size===Y?V(ke):V(Be),ie.classList.toggle("poco",B&&Be<5)}else B&&!Ie?(ke+=T,Math.floor(ke)!==te&&(te=Math.floor(ke),ie.textContent=q(ke))):ke||(ie.textContent="0:00");if(je.corazon!==void 0){if(x.corazones[je.corazon].userData.t=0,Kt.toca("corazon",ee.cogidos.size-1),rt(),ne.classList.remove("salta"),ne.offsetWidth,ne.classList.add("salta"),E.pon("Sonrisa"),ce=1.8,Ne&&ee.cogidos.size<Y){let Fe=Ne.plazo[ee.cogidos.size];Be+=Fe;let qe=$e("#mas");qe.textContent=`+${String(Fe).replace(".",",")} s`,qe.classList.remove("sube"),qe.offsetWidth,qe.classList.add("sube")}if(Ne){let Fe=K.corte(ke),qe=$e("#dif");qe.textContent=Fe===null?"":Math.abs(Fe)<.05?"Igual que tu mejor":`${V(Math.abs(Fe))} ${Fe<0?"por delante":"por detr\xE1s"}`,qe.className=Fe<0?"bien":"",qe.offsetWidth,qe.classList.add("ve")}ee.cogidos.size===Y&&Kn()}ce>0&&ee.cogidos.size<Y&&(ce-=T)<=0&&E.pon("");let at=je.v||0,At=On((at-1.6)/(4-1.6),0,1),Tt=On(at/.55,0,1),Ct=wm(1.98*1.1,4.18*.7,At);se+=at/Ct*T*(at<.8?1.25:1),R.Caminar.t=se%3*1.1,R.Correr.t=(se+3.75)%4*.7;for(let Fe of["Reposo","Sentada","Saludo"])R[Fe].t=(R[Fe].t+T)%R[Fe].d;ee.prepara?(Pe=1,De=wm(.5,.38,On(ee.prepara/.11,0,1))):ee.aire?(Pe=1,De=.56+.51*Math.min(1,ee.tAire/ee.dura)):Pe>0&&(De=Math.min(1.7,De+T*(at>.6?1.6:1)),Pe=Math.max(0,Pe-T*(at>.6?5.5:2.1))),R.Saltar.t=De;let Nt={},Xe=11;if(Qe){R.Sentarse.t=Math.min(R.Sentarse.d,R.Sentarse.t+T);let Fe=R.Sentarse.t>=R.Sentarse.d-.02;Fe&&!R.Sentada.w&&(R.Sentada.t=0),Nt[Fe?"Sentada":"Sentarse"]=1,Xe=8}else if(Pe>.35)Nt.Saltar=1,Xe=24;else if(C==="tarde"&&!ci&&!Rd(X.cual))R.Agachada.t=(R.Agachada.t+T)%R.Agachada.d,Nt.Agachada=1,Xe=4;else if(!ci&&j===1&&U>1.35){let Fe=R.Aplaudir;Fe.t=Fe.w?(Fe.t+T)%Fe.d:0,Nt.Aplaudir=1,Xe=7,ia.mira("Aplaudir",Fe.t)}else if(!ci&&j===2&&U>.5&&R.Estirar.t<R.Estirar.d-.3&&U<9){let Fe=R.Estirar;Fe.t=Fe.w?Fe.t+T:0,Nt.Estirar=1,Xe=6}else if(!ci&&j<1&&U>2.35){let Fe=R.Bailar;Fe.w?Fe.t=(Fe.t+T)%Fe.d:Fe.t=0,Nt.Bailar=1,Xe=7,ia.mira("Bailar",Fe.t)}else ge>0&&at<.1?(ge-=T,Nt.Saludo=1,Xe=7,ge<=0&&ee.cogidos.size<Y&&E.pon("")):(at<.05&&!Re&&(Ae+=T,Ae>5&&(Ae=0,Re=w[Math.floor(Math.random()*w.length)],R[Re].t=0)),Re&&(R[Re].t+=T,R[Re].t>=R[Re].d-.25&&(Re="")),Nt[Re||"Reposo"]=1-Tt,Nt.Caminar=Tt*(1-At),Nt.Correr=Tt*At,Xe=Re||at<.05?8:13);F=!Qe&&!ee.aire&&at<.3,P.paso(T),Yl(Nt,T,Xe),O.suelta(),Ea.forEach((Fe,qe)=>Fe.quaternion.copy(Qs[qe])),A.update(0),Ea.forEach((Fe,qe)=>Qs[qe].copy(Fe.quaternion)),O.abre(T,Rd(X.cual),P.brazos),ae=On(ae+(At>.5&&!ee.aire?T/7:-T/4),0,1),pe-=T,de+=T;let nn=Ne&&B&&Be<4&&ee.cogidos.size<Y;if(nn&&pe<=0&&!ee.aire&&at>1&&(pe=7,de=0),ee.cogidos.size<Y&&C!=="tarde"&&ce<=0&&ge<=0){let Fe=.5+.5*Math.sin(he*7.5);E.pon(nn?{Sorpresa:.75,Enojo:.3}:C==="cuenta"?{Enojo:.5,Sonrisa:.25}:At>.5?{Enojo:.18+.3*ae,Sorpresa:ae*(.12+.26*Fe)}:ae>.1?{Sorpresa:ae*(.1+.25*Fe)}:"")}else j===2&&U<3.5?E.pon({Sonrisa:.45,Sorpresa:.15+.2*Math.sin(he*6)**2}):j===2&&E.pon("Sonrisa",.8);if(de<1.3&&!ci){let Fe=On(de/.25,0,1)*On((1.3-de)/.35,0,1),qe=Fe*Fe*(3-2*Fe);Ea.forEach((dt,an)=>dt.rotateY(-qe*[.42,.5,.68][an]))}E.paso(T);let St=On((De-.56)/.51,0,1),fi=.32*4*St*(1-St)*R.Saltar.a.getEffectiveWeight(),Qt=Math.atan2(Math.sin(ee.giro-L),Math.cos(ee.giro-L));L=ee.giro,I+=(at-I)*(1-Math.exp(-T*3)),l.rotation.set(0,0,0),l.position.set(0,ee.y-fi-u,(at-I)*.1),l.updateMatrixWorld(!0),g&&(g.paso(T,Tt>.5&&!Qe?At>.5?"Correr":"Caminar":"",Qt+P.d,P.gira),g.pon(!1)),l.position.set(ee.x,ee.y-fi-u+P.alza,ee.z),P.grupo.position.set(ee.x,ee.y,ee.z),l.rotation.set(0,ee.giro+P.ang,On(-Qt/T*at*.012,-.12,.12)*(ee.aire?0:1),"YXZ"),l.updateMatrixWorld(!0);{let Fe=X.cual==="deporte",qe=Rm(ee);if(m-=T,je.salto&&Kt.toca("despega",.6),je.aterriza!==void 0&&(Kt.toca("cae",qe,On(je.aterriza/5.2,.2,1),Fe),m=.2),ee.aire||ee.prepara||m>0)y.olvida();else for(let dt of y.mira(T,ee.y))dt.tipo==="paso"&&(Kt.toca("paso",qe,dt.f,dt.pie?1:-1,Fe),At>.4&&qe!=="agua"&&!ci&&er(qe==="caja"?3:6,dt.pie?-.09:.09,-.1,.35+.45*At));!ci&&qe!=="agua"&&(je.salto&&er(8,0,-.05,.75),je.aterriza!==void 0&&er(14,0,.02,On(je.aterriza/5.2,.3,1),!0)),ye.paso(T,i.domElement.height),Kt.agua(On(1-(Math.hypot(ee.x,ee.z)-1.12)/5,0,1)**2)}if(Ne&&(C==="corre"&&ee.cogidos.size<Y&&K.graba(ke,ee,se,Pe>.35?De:0),K.paso(T,C==="corre"||C==="tarde"||ee.cogidos.size===Y?ke:0,C==="corre"&&ee.cogidos.size<Y,ee)),x.mueve(),x.luces?.(he),x.guia?.(ee.cogidos.size,he),b.paso(T),Bn=Qe?Bn+T:0,p.asiento(Qe?h:null),Object.assign(ui,{x:ee.x,y:ee.y,z:ee.z,v:at,giro:ee.giro,sentada:Bn}),So.localToWorld(ui.pelo.set(-.035,.205,.02)),x.vida.paso(T,he,ui),le(T),x.corazones.forEach((Fe,qe)=>{let dt=Fe.userData;Fe.rotation.y=he*1.6+qe,Fe.position.y=dt.y+Math.sin(he*2+qe)*.05+(dt.t>=0?dt.t*1.4:0),Ne&&dt.t<0&&Fe.scale.setScalar(qe===ee.cogidos.size?1.3:.7),dt.t>=0&&(dt.t+=T,Fe.scale.setScalar(Math.max(.001,1+dt.t*2-(dt.t/.4)**3*1.8)),dt.t>.4&&(Fe.visible=!1))}),Ne&&at>.4&&he-fe>1.2&&!oe&&ee.cogidos.size<Y){let Fe=0,qe=1e9;oi.forEach((Et,Vt)=>{let Rn=Math.hypot(Et[0]-ee.x,Et[1]-ee.z);Rn<qe&&(qe=Rn,Fe=Vt)});let dt=oi[Math.min(oi.length-1,Fe+16)],an=Math.atan2(Math.sin(Math.atan2(dt[0]-ee.x,dt[1]-ee.z)+Math.PI-ze),Math.cos(Math.atan2(dt[0]-ee.x,dt[1]-ee.z)+Math.PI-ze));ze+=an*(1-Math.exp(-T*2.4))}else if(at>.4&&Me>.08&&!Qe&&he-fe>1.2&&!oe){let Fe=Math.atan2(-H,-J);Math.abs(Fe)<2.6&&(ze+=Fe*(1-Math.exp(-T*.75)))}Jn.set(ee.x,ee.y+(Qe?.85:1.28),ee.z),Dt.x+=(Jn.x-Dt.x)*(1-Math.exp(-T*12)),Dt.z+=(Jn.z-Dt.z)*(1-Math.exp(-T*12)),Dt.y+=(Jn.y-Dt.y)*(1-Math.exp(-T*7)),hi.set(Math.sin(ze)*Math.cos(Ye),Math.sin(Ye),Math.cos(ze)*Math.cos(Ye));let aa=we;for(let Fe=.5;Fe<we;Fe+=.15){let qe=Dt.x+hi.x*Fe,dt=Dt.y+hi.y*Fe,an=Dt.z+hi.z*Fe;if(dt<.12||Sa.some(Et=>dt<Et.h+.1&&qe>Et.x0-.12&&qe<Et.x1+.12&&an>Et.z0-.12&&an<Et.z1+.12)){aa=Math.max(.8,Fe-.15);break}}di+=(aa-di)*(1-Math.exp(-T*(aa<di?16:3))),o.position.copy(Dt).addScaledVector(hi,di),o.lookAt(Dt);let wn=10/2048;n.target.position.set(Math.round(ee.x/wn)*wn,0,Math.round(ee.z/wn)*wn),n.position.copy(n.target.position).add(t),$e("#sentar").hidden=!(Qe||na()),$e("#sentar").textContent=Qe?"Levantarse":"Sentarse",f.mira(ui.pelo),s.paso(T),r.paso(),i.render(e,o)},N=new Kr;tr(1/60),$e("#carga").hidden=!0,document.body.classList.add("listo"),qp(),setTimeout(()=>$e("#pista").classList.add("fuera"),12e3),i.setAnimationLoop(()=>{N.update();let T=Math.min(N.getDelta(),.1);T>0&&tr(T)})}Q_().catch(i=>{console.error(i),$e("#carga").hidden=!1,$e("#carga").classList.add("error"),$e("#otra").hidden=!1,$e("#estado").textContent=/WebGL/i.test(i.message)?"Este navegador no puede mostrar 3D. Prueba con otro.":"No se pudo cargar el juego. Revisa tu conexi\xF3n."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
