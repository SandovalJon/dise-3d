(()=>{var Sm=Object.defineProperty;var Em=(i,e)=>{for(var t in e)Sm(i,t,{get:e[t],enumerable:!0})};var uf=0,Uh=1,ff=2;var Va=1,pf=2,Ds=3,ui=0,an=1,Lt=2,Oi=0,Fs=1,Dh=2,Fh=3,Oh=4,mf=5;var Ga=100,gf=101,bf=102,xf=103,yf=104,vf=200,_f=201,Mf=202,Sf=203,Bh=204,kh=205,Ef=206,Af=207,Tf=208,wf=209,Rf=210,If=211,Cf=212,Nf=213,Pf=214,nc=0,ic=1,ac=2,ms=3,sc=4,rc=5,oc=6,cc=7,Lc=0,Lf=1,Uf=2,fi=0,zh=1,Hh=2,Vh=3,Gh=4,Wh=5,jh=6,Kr=7,_h="attached",Df="detached",Xh=300,Bi=301,ca=302,Jr=303,Zr=304,Qi=1e3,Fn=1001,gs=1002,Pt=1003,Os=1004;var $r=1005;var kt=1006,Uc=1007;var pi=1008;var _n=1009,qh=1010,Yh=1011,Bs=1012,Dc=1013,Zn=1014,dn=1015,Mn=1016,Fc=1017,Oc=1018,Wa=1020,Kh=35902,Jh=35899,Zh=1021,$h=1022,zn=1023,ri=1026,mi=1027,ks=1028,Bc=1029,la=1030,kc=1031;var zc=1033,Qr=33776,eo=33777,to=33778,no=33779,Hc=35840,Vc=35841,Gc=35842,Wc=35843,jc=36196,Xc=37492,qc=37496,Yc=37488,Kc=37489,io=37490,Jc=37491,Zc=37808,$c=37809,Qc=37810,el=37811,tl=37812,nl=37813,il=37814,al=37815,sl=37816,rl=37817,ol=37818,cl=37819,ll=37820,hl=37821,dl=36492,ul=36494,fl=36495,pl=36283,ml=36284,ao=36285,gl=36286,Ff=2200,Of=2201,Bf=2202,wa=2300,Ra=2301,ec=2302,Mh=2303,Aa=2400,Ta=2401,mr=2402,bl=2500,kf=2501,Qh=0,so=1,zs=2,zf=3200;var ro=0,Hf=1,ki="",zt="srgb",mn="srgb-linear",gr="linear",Rt="srgb";var tc=7680;var Vf=519,Gf=512,Wf=513,jf=514,ed=515,Xf=516,qf=517,td=518,nd=519,id=35044,ad=35048;var sd="300 es",On=2e3,bs=2001;function Am(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Tm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tm.Float16Array=Float16Array);function wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yf(){let i=xs("canvas");return i.style.display="block",i}var gu={},ys=null;function br(...i){let e="THREE."+i.shift();ys?ys("log",e,...i):console.log(e,...i)}function Kf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Kf(i);let e="THREE."+i.shift();if(ys)ys("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=Kf(i);let e="THREE."+i.shift();if(ys)ys("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bn(...i){let e=i.join(" ");e in gu||(gu[e]=!0,Ze(...i))}function Jf(i,e,t){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Zf={[nc]:nc,[ac]:oc,[sc]:sc,[ms]:rc,[ic]:ic,[oc]:ac,[cc]:cc,[rc]:ms},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let a=n[e];if(a!==void 0){let s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,dr=Math.PI/180,Ia=180/Math.PI;function $n(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function Rm(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function Im(i,e,t){return i!==e?(t-i)/(e-i):0}function ur(i,e,t){return(1-t)*i+t*e}function Cm(i,e,t,n){return ur(i,e,1-Math.exp(-t*n))}function Nm(i,e=1){return e-Math.abs(rd(i,e*2)-e)}function Pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Um(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dm(i,e){return i+Math.random()*(e-i)}function Fm(i){return i*(.5-Math.random())}function Om(i){i!==void 0&&(bu=i);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bm(i){return i*dr}function km(i){return i*Ia}function zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function oo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vm(i,e,t,n,a){let s=Math.cos,r=Math.sin,o=s(t/2),c=r(t/2),l=s((e+n)/2),h=r((e+n)/2),u=s((e-n)/2),d=r((e-n)/2),p=s((n-e)/2),f=r((n-e)/2);switch(a){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*f,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*f,o*l);break;case"ZYZ":i.set(c*f,c*p,o*h,o*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function xl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function od(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Qt={DEG2RAD:dr,RAD2DEG:Ia,generateUUID:$n,clamp:dt,euclideanModulo:rd,mapLinear:Rm,inverseLerp:Im,lerp:ur,damp:Cm,pingpong:Nm,smoothstep:Pm,smootherstep:Lm,randInt:Um,randFloat:Dm,randFloatSpread:Fm,seededRandom:Om,degToRad:Bm,radToDeg:km,isPowerOfTwo:zm,ceilPowerOfTwo:Hm,floorPowerOfTwo:oo,setQuaternionFromProperEuler:Vm,normalize:cd,denormalize:od},_e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*a+e.x,this.y=s*a+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,s,r,o){let c=n[a+0],l=n[a+1],h=n[a+2],u=n[a+3],d=s[r+0],p=s[r+1],f=s[r+2],y=s[r+3];if(u!==y||c!==d||l!==p||h!==f){let b=c*d+l*p+h*f+u*y;b<0&&(d=-d,p=-p,f=-f,y=-y,b=-b);let x=1-o;if(b<.9995){let g=Math.acos(b),_=Math.sin(g);x=Math.sin(x*g)/_,o=Math.sin(o*g)/_,c=c*x+d*o,l=l*x+p*o,h=h*x+f*o,u=u*x+y*o}else{c=c*x+d*o,l=l*x+p*o,h=h*x+f*o,u=u*x+y*o;let g=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=g,l*=g,h*=g,u*=g}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,a,s,r){let o=n[a],c=n[a+1],l=n[a+2],h=n[a+3],u=s[r],d=s[r+1],p=s[r+2],f=s[r+3];return e[t]=o*f+h*u+c*p-l*d,e[t+1]=c*f+h*d+l*u-o*p,e[t+2]=l*f+h*p+o*d-c*u,e[t+3]=h*f-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(a/2),u=o(s/2),d=c(n/2),p=c(a/2),f=c(s/2);switch(r){case"XYZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"YZX":this._x=d*h*u+l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u-d*p*f;break;case"XZY":this._x=d*h*u-l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u+d*p*f;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],a=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(r-a)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(r-a)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*o+a*l-s*c,this._y=a*h+r*c+s*o-n*l,this._z=s*h+r*l+n*c-a*o,this._w=r*h-n*o-a*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,s=-s,r=-r,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*a,this.y=s[1]*t+s[4]*n+s[7]*a,this.z=s[2]*t+s[5]*n+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,a=this.z,s=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*a-o*n),h=2*(o*t-s*a),u=2*(s*n-r*t);return this.x=t+c*l+r*u-o*h,this.y=n+c*h+o*l-s*u,this.z=a+c*u+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a,this.y=s[1]*t+s[5]*n+s[9]*a,this.z=s[2]*t+s[6]*n+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,a=e.y,s=e.z,r=t.x,o=t.y,c=t.z;return this.x=a*c-s*o,this.y=s*r-n*c,this.z=n*o-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xl.copy(this).projectOnVector(e),this.sub(Xl)}reflect(e){return this.sub(Xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new B,xu=new vt,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,a,s,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,c,l)}set(e,t,n,a,s,r,o,c,l){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],y=a[0],b=a[3],x=a[6],g=a[1],_=a[4],v=a[7],E=a[2],M=a[5],m=a[8];return s[0]=r*y+o*g+c*E,s[3]=r*b+o*_+c*M,s[6]=r*x+o*v+c*m,s[1]=l*y+h*g+u*E,s[4]=l*b+h*_+u*M,s[7]=l*x+h*v+u*m,s[2]=d*y+p*g+f*E,s[5]=d*b+p*_+f*M,s[8]=d*x+p*v+f*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*s*h+n*o*c+a*s*l-a*r*c}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*r-o*l,d=o*c-h*s,p=l*s-r*c,f=t*u+n*d+a*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=u*y,e[1]=(a*l-h*n)*y,e[2]=(o*n-a*r)*y,e[3]=d*y,e[4]=(h*t-a*c)*y,e[5]=(a*s-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(r*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,s,r,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-a*l,a*c,-a*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(e,t)),this}rotate(e){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-e)),this}translate(e,t){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ql=new ht,yu=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let i={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Rt&&(a.r=Ii(a.r),a.g=Ii(a.g),a.b=Ii(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Rt&&(a.r=ps(a.r),a.g=ps(a.g),a.b=ps(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ki?gr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mn]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:yu,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:yu,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var gt=Gm();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,lc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=xs("canvas")),es.width=e.width,es.height=e.height;let a=es.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let a=n.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Ii(s[r]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wm=0,Ca=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Yl(a[r].image)):s.push(Yl(a[r]))}else s=Yl(a);n.url=s}return t||(e.images[this.uuid]=n),n}};function Yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var jm=0,Kl=new B,Xt=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fn,a=Fn,s=kt,r=pi,o=zn,c=_n,l=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=$n(),this.name="",this.source=new Ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Xh;Xt.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,a,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],f=c[9],y=c[2],b=c[6],x=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(f-b)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(f+b)<.1&&Math.abs(l+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(p+1)/2,E=(x+1)/2,M=(h+d)/4,m=(u+y)/4,S=(f+b)/4;return _>v&&_>E?_<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(_),a=M/n,s=m/n):v>E?v<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(v),n=M/a,s=S/a):E<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(E),n=m/s,a=S/s),this.set(n,a,s,t),this}let g=Math.sqrt((b-f)*(b-f)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(b-f)/g,this.y=(u-y)/g,this.z=(d-h)/g,this.w=Math.acos((l+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hc=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let a=n.count;for(let s=0;s<a;s++)this.textures[s]=new Xt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Ca(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends hc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends Xt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends Xt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $e=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,a,s,r,o,c,l,h,u,d,p,f,y,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,c,l,h,u,d,p,f,y,b)}set(e,t,n,a,s,r,o,c,l,h,u,d,p,f,y,b){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=a,x[1]=s,x[5]=r,x[9]=o,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=f,x[11]=y,x[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,a=1/ts.setFromMatrixColumn(e,0).length(),s=1/ts.setFromMatrixColumn(e,1).length(),r=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,a=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(a),l=Math.sin(a),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=r*h,p=r*u,f=o*h,y=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+f*l,t[5]=d-y*l,t[9]=-o*c,t[2]=y-d*l,t[6]=f+p*l,t[10]=r*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,f=l*h,y=l*u;t[0]=d+y*o,t[4]=f*o-p,t[8]=r*l,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=p*o-f,t[6]=y+d*o,t[10]=r*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,f=l*h,y=l*u;t[0]=d-y*o,t[4]=-r*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=r*h,t[9]=y-d*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let d=r*h,p=r*u,f=o*h,y=o*u;t[0]=c*h,t[4]=f*l-p,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=p*l-f,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,p=r*l,f=o*c,y=o*l;t[0]=c*h,t[4]=y-d*u,t[8]=f*u+p,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+f,t[10]=d-y*u}else if(e.order==="XZY"){let d=r*c,p=r*l,f=o*c,y=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=r*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,qm)}lookAt(e,t,n){let a=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Yi.crossVectors(n,En),Yi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Yi.crossVectors(n,En)),Yi.normalize(),Mo.crossVectors(En,Yi),a[0]=Yi.x,a[4]=Mo.x,a[8]=En.x,a[1]=Yi.y,a[5]=Mo.y,a[9]=En.y,a[2]=Yi.z,a[6]=Mo.z,a[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],y=n[6],b=n[10],x=n[14],g=n[3],_=n[7],v=n[11],E=n[15],M=a[0],m=a[4],S=a[8],w=a[12],T=a[1],R=a[5],L=a[9],U=a[13],F=a[2],P=a[6],q=a[10],G=a[14],W=a[3],Z=a[7],z=a[11],ie=a[15];return s[0]=r*M+o*T+c*F+l*W,s[4]=r*m+o*R+c*P+l*Z,s[8]=r*S+o*L+c*q+l*z,s[12]=r*w+o*U+c*G+l*ie,s[1]=h*M+u*T+d*F+p*W,s[5]=h*m+u*R+d*P+p*Z,s[9]=h*S+u*L+d*q+p*z,s[13]=h*w+u*U+d*G+p*ie,s[2]=f*M+y*T+b*F+x*W,s[6]=f*m+y*R+b*P+x*Z,s[10]=f*S+y*L+b*q+x*z,s[14]=f*w+y*U+b*G+x*ie,s[3]=g*M+_*T+v*F+E*W,s[7]=g*m+_*R+v*P+E*Z,s[11]=g*S+_*L+v*q+E*z,s[15]=g*w+_*U+v*G+E*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],a=e[8],s=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],f=e[3],y=e[7],b=e[11],x=e[15],g=c*p-l*d,_=o*p-l*u,v=o*d-c*u,E=r*p-l*h,M=r*d-c*h,m=r*u-o*h;return t*(y*g-b*_+x*v)-n*(f*g-b*E+x*M)+a*(f*_-y*E+x*m)-s*(f*v-y*M+b*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],a=e[8],s=e[1],r=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(r*h-o*l)-n*(s*h-o*c)+a*(s*l-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],y=e[13],b=e[14],x=e[15],g=t*o-n*r,_=t*c-a*r,v=t*l-s*r,E=n*c-a*o,M=n*l-s*o,m=a*l-s*c,S=h*y-u*f,w=h*b-d*f,T=h*x-p*f,R=u*b-d*y,L=u*x-p*y,U=d*x-p*b,F=g*U-_*L+v*R+E*T-M*w+m*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/F;return e[0]=(o*U-c*L+l*R)*P,e[1]=(a*L-n*U-s*R)*P,e[2]=(y*m-b*M+x*E)*P,e[3]=(d*M-u*m-p*E)*P,e[4]=(c*T-r*U-l*w)*P,e[5]=(t*U-a*T+s*w)*P,e[6]=(b*v-f*m-x*_)*P,e[7]=(h*m-d*v+p*_)*P,e[8]=(r*L-o*T+l*S)*P,e[9]=(n*T-t*L-s*S)*P,e[10]=(f*M-y*v+x*g)*P,e[11]=(u*v-h*M-p*g)*P,e[12]=(o*w-r*R-c*S)*P,e[13]=(t*R-n*w+a*S)*P,e[14]=(y*_-f*E-b*g)*P,e[15]=(h*E-u*_+d*g)*P,this}scale(e){let t=this.elements,n=e.x,a=e.y,s=e.z;return t[0]*=n,t[4]*=a,t[8]*=s,t[1]*=n,t[5]*=a,t[9]*=s,t[2]*=n,t[6]*=a,t[10]*=s,t[3]*=n,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),a=Math.sin(t),s=1-n,r=e.x,o=e.y,c=e.z,l=s*r,h=s*o;return this.set(l*r+n,l*o-a*c,l*c+a*o,0,l*o+a*c,h*o+n,h*c-a*r,0,l*c-a*o,h*c+a*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,s,r){return this.set(1,n,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){let a=this.elements,s=t._x,r=t._y,o=t._z,c=t._w,l=s+s,h=r+r,u=o+o,d=s*l,p=s*h,f=s*u,y=r*h,b=r*u,x=o*u,g=c*l,_=c*h,v=c*u,E=n.x,M=n.y,m=n.z;return a[0]=(1-(y+x))*E,a[1]=(p+v)*E,a[2]=(f-_)*E,a[3]=0,a[4]=(p-v)*M,a[5]=(1-(d+x))*M,a[6]=(b+g)*M,a[7]=0,a[8]=(f+_)*m,a[9]=(b-g)*m,a[10]=(1-(d+y))*m,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=ts.set(a[0],a[1],a[2]).length(),o=ts.set(a[4],a[5],a[6]).length(),c=ts.set(a[8],a[9],a[10]).length();s<0&&(r=-r),Wn.copy(this);let l=1/r,h=1/o,u=1/c;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=c,this}makePerspective(e,t,n,a,s,r,o=On,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-a),d=(t+e)/(t-e),p=(n+a)/(n-a),f,y;if(c)f=s/(r-s),y=r*s/(r-s);else if(o===On)f=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(o===bs)f=-r/(r-s),y=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,s,r,o=On,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-a),d=-(t+e)/(t-e),p=-(n+a)/(n-a),f,y;if(c)f=1/(r-s),y=r/(r-s);else if(o===On)f=-2/(r-s),y=-(r+s)/(r-s);else if(o===bs)f=-1/(r-s),y=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new B,Wn=new $e,Xm=new B(0,0,0),qm=new B(1,1,1),Yi=new B,Mo=new B,En=new B,_u=new $e,Mu=new vt,cn=class i{constructor(e=0,t=0,n=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let a=e.elements,s=a[0],r=a[4],o=a[8],c=a[1],l=a[5],h=a[9],u=a[2],d=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ym=0,Su=new B,ns=new vt,Mi=new $e,So=new B,er=new B,Km=new B,Jm=new vt,Eu=new B(1,0,0),Au=new B(0,1,0),Tu=new B(0,0,1),wu={type:"added"},Zm={type:"removed"},is={type:"childadded",child:null},Jl={type:"childremoved",child:null},Zl=!0,$l=!0,Ft=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new cn,n=new vt,a=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new $e},normalMatrix:{value:new ht}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=Zl,this.matrixWorldAutoUpdate=$l,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Au,e)}rotateZ(e){return this.rotateOnAxis(Tu,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Au,e)}translateZ(e){return this.translateOnAxis(Tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);let a=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(er,So,this.up):Mi.lookAt(So,er,this.up),this.quaternion.setFromRotationMatrix(Mi),a&&(Mi.extractRotation(a.matrixWorld),ns.setFromRotationMatrix(Mi),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),is.child=e,this.dispatchEvent(is),is.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*a,s[13]+=n-s[1]*t-s[5]*n-s[9]*a,s[14]+=a-s[2]*t-s[6]*n-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];a.animations.push(s(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),p=r(e.animations),f=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=a,n;function r(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l=e}};Ft.DEFAULT_UP=new B(0,1,0);var Vt=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},$m={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,r=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let b=t.getJointPose(y,n),x=this._getHandJoint(l,y);b!==null&&(x.matrix.fromArray(b.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=b.radius),x.visible=b!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($m)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},va={h:0,s:0,l:0};function Ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=gt.workingColorSpace){if(e=rd(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ql(r,s,e+1/3),this.g=Ql(r,s,e),this.b=Ql(r,s,e-1/3)}return gt.colorSpaceToWorking(this,a),this}setStyle(e,t=zt){function n(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=$f[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return gt.workingToColorSpace(on.copy(this),e),Math.round(dt(on.r*255,0,255))*65536+Math.round(dt(on.g*255,0,255))*256+Math.round(dt(on.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(on.copy(this),t);let n=on.r,a=on.g,s=on.b,r=Math.max(n,a,s),o=Math.min(n,a,s),c,l,h=(o+r)/2;if(o===r)c=0,l=0;else{let u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(a-s)/u+(a<s?6:0);break;case a:c=(s-n)/u+2;break;case s:c=(n-a)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=zt){gt.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,a=on.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(va),jn.s===0&&(jn.h=va.h),va.s===0&&(va.h=jn.h);let n=ur(jn.h,va.h,t),a=ur(jn.s,va.s,t),s=ur(jn.l,va.l,t);return this.setHSL(n,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*a,this.g=s[1]*t+s[4]*n+s[7]*a,this.b=s[2]*t+s[5]*n+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new ke;ke.NAMES=$f;var vr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Na=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new B,Si=new B,eh=new B,Ei=new B,as=new B,ss=new B,Ru=new B,th=new B,nh=new B,ih=new B,ah=new yt,sh=new yt,rh=new yt,_r=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),Xn.subVectors(e,t),a.cross(Xn);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,n,a,s){Xn.subVectors(a,t),Si.subVectors(n,t),eh.subVectors(e,t);let r=Xn.dot(Xn),o=Xn.dot(Si),c=Xn.dot(eh),l=Si.dot(Si),h=Si.dot(eh),u=r*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,f=(r*h-o*c)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,a,s,r,o,c){return this.getBarycoord(e,t,n,a,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ei.x),c.addScaledVector(r,Ei.y),c.addScaledVector(o,Ei.z),c)}static getInterpolatedAttribute(e,t,n,a,s,r){return ah.setScalar(0),sh.setScalar(0),rh.setScalar(0),ah.fromBufferAttribute(e,t),sh.fromBufferAttribute(e,n),rh.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(ah,s.x),r.addScaledVector(sh,s.y),r.addScaledVector(rh,s.z),r}static isFrontFacing(e,t,n,a){return Xn.subVectors(n,t),Si.subVectors(e,t),Xn.cross(Si).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Xn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,a,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,a=this.b,s=this.c,r,o;as.subVectors(a,n),ss.subVectors(s,n),th.subVectors(e,n);let c=as.dot(th),l=ss.dot(th);if(c<=0&&l<=0)return t.copy(n);nh.subVectors(e,a);let h=as.dot(nh),u=ss.dot(nh);if(h>=0&&u<=h)return t.copy(a);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),t.copy(n).addScaledVector(as,r);ih.subVectors(e,s);let p=as.dot(ih),f=ss.dot(ih);if(f>=0&&p<=f)return t.copy(s);let y=p*l-c*f;if(y<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(ss,o);let b=h*f-p*u;if(b<=0&&u-h>=0&&p-f>=0)return Ru.subVectors(s,a),o=(u-h)/(u-h+(p-f)),t.copy(a).addScaledVector(Ru,o);let x=1/(b+y+d);return r=y*x,o=d*x,t.copy(n).addScaledVector(as,r).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,qn):qn.fromBufferAttribute(s,r),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tr),Ao.subVectors(this.max,tr),rs.subVectors(e.a,tr),os.subVectors(e.b,tr),cs.subVectors(e.c,tr),!oh(Qm,rs,os,cs,Ao)))return!1;Ki.subVectors(os,rs),Ji.subVectors(cs,os),_a.subVectors(rs,cs);let t=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-_a.z,_a.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,_a.z,0,-_a.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-_a.y,_a.x,0];return oh(t,rs,os,cs,Ao)?(To.crossVectors(Ki,Ji),t=[To.x,To.y,To.z],oh(t,rs,os,cs,Ao)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new B,new B,new B,new B,new B,new B,new B,new B],qn=new B,Eo=new wn,rs=new B,os=new B,cs=new B,Ki=new B,Ji=new B,_a=new B,tr=new B,Ao=new B,To=new B,Ma=new B,Qm=[1,0,0,0,1,0,0,0,1];function oh(i,e,t,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){Ma.fromArray(i,s);let o=a.x*Math.abs(Ma.x)+a.y*Math.abs(Ma.y)+a.z*Math.abs(Ma.z),c=e.dot(Ma),l=t.dot(Ma),h=n.dot(Ma);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var jt=new B,wo=new _e,eg=0,It=class extends Yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=id,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?xl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):od(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cd(e,this.array)}};var _s=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ea=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},tg=new wn,nr=new B,ch=new B,ln=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tg.setFromPoints(e).getCenter(n);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(nr,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(ch)),this.expandByPoint(nr.copy(e.center).sub(ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ng=0,Dn=new $e,lh=new Ft,ls=new B,An=new wn,ir=new wn,ni=new B,Ro=new B,Io=new B,St=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Am(e)?ea:_s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ht().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let a=0,s=e.length;a<s;a++){let r=e[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let a=0;a<n;a++){let s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let s=t[n];An.setFromBufferAttribute(s),this.morphTargetsRelative?(Ro.addVectors(this.boundingBox.min,An.min),Io.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ro),this.boundingBox.expandByPoint(Io)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ro.addVectors(An.min,ir.min),Io.addVectors(An.max,ir.max),An.expandByPoint(Ro),An.expandByPoint(Io)):(An.expandByPoint(ir.min),An.expandByPoint(ir.max))}An.getCenter(n);let a=0;for(let s=0,r=e.count;s<r;s++)ni.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(ni));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ni.fromBufferAttribute(o,l),c&&(ls.fromBufferAttribute(e,l),ni.add(ls)),a=Math.max(a,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,a=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],c=[],l=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new B,c[w]=new B;let h=new B,u=new B,d=new B,p=new _e,f=new _e,y=new _e,b=new B,x=new B;function g(w,T,R){l[w]=l[T]=l[R]=1,h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,R),p.fromBufferAttribute(s,w),f.fromBufferAttribute(s,T),y.fromBufferAttribute(s,R),u.sub(h),d.sub(h),f.sub(p),y.sub(p);let L=1/(f.x*y.y-y.x*f.y);isFinite(L)&&(b.copy(u).multiplyScalar(y.y).addScaledVector(d,-f.y).multiplyScalar(L),x.copy(d).multiplyScalar(f.x).addScaledVector(u,-y.x).multiplyScalar(L),o[w].add(b),o[T].add(b),o[R].add(b),c[w].add(x),c[T].add(x),c[R].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let w=0,T=_.length;w<T;++w){let R=_[w],L=R.start,U=R.count;for(let F=L,P=Math.min(e.count,L+U);F<P;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new B,E=new B,M=new B,m=new B;function S(w){M.fromBufferAttribute(a,w),m.copy(M);let T=o[w];v.copy(T),v.sub(M.multiplyScalar(M.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),E.crossVectors(m,T);let L=E.dot(c[w])<0?-1:1;r.setXYZW(w,v.x,v.y,v.z,L)}for(let w=0,T=n.count;w<T;++w)l[w]&&S(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let a=new B,s=new B,r=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),y=e.getX(d+1),b=e.getX(d+2);a.fromBufferAttribute(t,f),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,b),h.subVectors(r,s),u.subVectors(a,s),h.cross(u),o.fromBufferAttribute(n,f),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,b),o.add(h),c.add(h),l.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)a.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),u.subVectors(a,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,f=0;for(let y=0,b=c.length;y<b;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*h;for(let x=0;x<h;x++)d[f++]=l[p++]}return new It(d,h,u)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,a=this.attributes;for(let o in a){let c=a[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let a={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(a[c]=h,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let a=e.attributes;for(let l in a){let h=a[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=id,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[n+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Iu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Iu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Iu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$n()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new B,Ss=class i{constructor(e,t,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=a,this._normalizationScale=e!==void 0?xl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):od(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cd(e,this.data.array)}},hh=new B,ig=new B,ag=new ht,Tn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let a=hh.subVectors(n,t).cross(ig.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let a=e.delta(hh),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ag.getNormalMatrix(e),a=this.coplanarPoint(hh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sg=0,hn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Fs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=kh,this.blendEquation=Ga,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tc,this.stencilZFail=tc,this.stencilZPass=tc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){let r=[];for(let o in s){let c=s[o];delete c.metadata,r.push(c)}return r}if(t){let s=a(e.textures),r=a(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let a=t.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ti=new B,dh=new B,Co=new B,No=new B,Pa=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){dh.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),No.copy(this.origin).sub(dh);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Co),o=No.dot(this.direction),c=-No.dot(Co),l=No.lengthSq(),h=Math.abs(1-r*r),u,d,p,f;if(h>0)if(u=r*c-o,d=r*o-c,f=s*h,u>=0)if(d>=-f)if(d<=f){let y=1/h;u*=y,d*=y,p=u*(u+r*d+2*o)+d*(r*u+d+2*c)+l}else d=s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-f?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=f?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),a&&a.copy(dh).addScaledVector(Co,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),a=Ti.dot(Ti)-n*n,s=e.radius*e.radius;if(a>s)return null;let r=Math.sqrt(s-a),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,s,r,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,a=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,a=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>a)||((o>n||n!==n)&&(n=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,a,s){let r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-r.x,d=e.y-r.y,p=e.z-r.z,f=t.x-r.x,y=t.y-r.y,b=t.z-r.z,x=n.x-r.x,g=n.y-r.y,_=n.z-r.z,v=Math.abs(c),E=Math.abs(l),M=Math.abs(h),m,S,w,T,R,L,U,F,P,q,G,W;if(v>=E&&v>=M?(w=c,L=u,P=f,W=x,c>=0?(m=l,S=h,T=d,R=p,U=y,F=b,q=g,G=_):(m=h,S=l,T=p,R=d,U=b,F=y,q=_,G=g)):E>=M?(w=l,L=d,P=y,W=g,l>=0?(m=h,S=c,T=p,R=u,U=b,F=f,q=_,G=x):(m=c,S=h,T=u,R=p,U=f,F=b,q=x,G=_)):(w=h,L=p,P=b,W=_,h>=0?(m=c,S=l,T=u,R=d,U=f,F=y,q=x,G=g):(m=l,S=c,T=d,R=u,U=y,F=f,q=g,G=x)),w===0)return null;let Z=m/w,z=S/w,ie=1/w,le=T-Z*L,Me=R-z*L,K=U-Z*P,ce=F-z*P,be=q-Z*W,Ce=G-z*W,Ae=be*ce-Ce*K,Ue=le*Ce-Me*be,ot=K*Me-ce*le;if(a){if(Ae<0||Ue<0||ot<0)return null}else if((Ae<0||Ue<0||ot<0)&&(Ae>0||Ue>0||ot>0))return null;let ze=Ae+Ue+ot;if(ze===0)return null;let He=ie*(Ae*L+Ue*P+ot*W);return(ze>0?He<0:He>0)?null:this.at(He/ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cu=new $e,Sa=new Pa,Po=new ln,Nu=new B,Lo=new B,Uo=new B,Do=new B,Pu=new B,Lu=new B,Uu=new B,Fo=new _e,Oo=new _e,Bo=new _e,uh=new yt,ko=new yt,Du=new B,zo=new B,Et=class extends Ft{constructor(e=new St,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let a=this.geometry,s=a.attributes[e],r=a.morphAttributes[e],o=a.morphTargetsRelative;n.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){ko.setScalar(0);for(let l=0,h=r.length;l<h;l++){let u=c[l];u!==0&&(uh.fromBufferAttribute(r[l],t),o?ko.addScaledVector(uh,u):ko.addScaledVector(uh.sub(n),u))}n.add(ko)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Sa.copy(e.ray).recast(e.near),!(Po.containsPoint(Sa.origin)===!1&&(Sa.intersectSphere(Po,Nu)===null||Sa.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Cu.copy(s).invert(),Sa.copy(e.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&Sa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Sa)))}_computeIntersections(e,t,n){let a,s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let f=0,y=d.length;f<y;f++){let b=d[f],x=r[b.materialIndex],g=Math.max(b.start,p.start),_=Math.min(o.count,Math.min(b.start+b.count,p.start+p.count));for(let v=g,E=_;v<E;v+=3){let M=o.getX(v),m=o.getX(v+1),S=o.getX(v+2);a=Ho(this,x,e,n,l,h,u,M,m,S),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=b.materialIndex,t.push(a))}}else{let f=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let b=f,x=y;b<x;b+=3){let g=o.getX(b),_=o.getX(b+1),v=o.getX(b+2);a=Ho(this,r,e,n,l,h,u,g,_,v),a&&(a.faceIndex=Math.floor(b/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(r))for(let f=0,y=d.length;f<y;f++){let b=d[f],x=r[b.materialIndex],g=Math.max(b.start,p.start),_=Math.min(c.count,Math.min(b.start+b.count,p.start+p.count));for(let v=g,E=_;v<E;v+=3){let M=v,m=v+1,S=v+2;a=Ho(this,x,e,n,l,h,u,M,m,S),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=b.materialIndex,t.push(a))}}else{let f=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let b=f,x=y;b<x;b+=3){let g=b,_=b+1,v=b+2;a=Ho(this,r,e,n,l,h,u,g,_,v),a&&(a.faceIndex=Math.floor(b/3),t.push(a))}}}};function rg(i,e,t,n,a,s,r,o){let c;if(e.side===an?c=n.intersectTriangle(r,s,a,!0,o):c=n.intersectTriangle(a,s,r,e.side===ui,o),c===null)return null;zo.copy(o),zo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(zo);return l<t.near||l>t.far?null:{distance:l,point:zo.clone(),object:i}}function Ho(i,e,t,n,a,s,r,o,c,l){i.getVertexAttribute("position",o,Lo),i.getVertexAttribute("position",c,Uo),i.getVertexAttribute("position",l,Do);let h=rg(i,e,t,n,Lo,Uo,Do,Du);if(h){let u=new B;_r.getBarycoord(Du,Lo,Uo,Do,u),a&&(i.getVertexAttribute("uv",o,Fo),i.getVertexAttribute("uv",c,Oo),i.getVertexAttribute("uv",l,Bo),h.uv=new _e().addScaledVector(Fo,u.x).addScaledVector(Oo,u.y).addScaledVector(Bo,u.z)),s&&(i.getVertexAttribute("uv1",o,Fo),i.getVertexAttribute("uv1",c,Oo),i.getVertexAttribute("uv1",l,Bo),h.uv1=new _e().addScaledVector(Fo,u.x).addScaledVector(Oo,u.y).addScaledVector(Bo,u.z)),r&&(i.getVertexAttribute("normal",o,Pu),i.getVertexAttribute("normal",c,Lu),i.getVertexAttribute("normal",l,Uu),h.normal=new B().addScaledVector(Pu,u.x).addScaledVector(Lu,u.y).addScaledVector(Uu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new B,materialIndex:0};_r.getNormal(Lo,Uo,Do,d.normal),h.face=d,h.barycoord=u}return h}var ar=new yt,Fu=new yt,Ou=new yt,Bu=new yt,sr=new yt,Vo=new B,fh=new ln,ku=new $e,ph=new Pa,Mr=class extends Et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_h,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vo),this.boundingBox.expandByPoint(Vo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vo),this.boundingSphere.expandByPoint(Vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,a=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fh.copy(this.boundingSphere),fh.applyMatrix4(a),e.ray.intersectsSphere(fh)!==!1&&(ku.copy(a).invert(),ph.copy(e.ray).applyMatrix4(ku),!(this.boundingBox!==null&&ph.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ph)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(sr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,sr),n.x=sr.x,n.y=sr.y,n.z=sr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,a=t.count;n<a;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Df?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,a=this.geometry;Fu.fromBufferAttribute(a.attributes.skinIndex,e),Ou.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(ar.copy(t),t.set(0,0,0,0)):(ar.set(t.x,t.y,t.z,1),t.set(0,0,0)),ar.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=Ou.getComponent(s);if(r!==0){let o=Fu.getComponent(s);Bu.copy(ar).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Bu,r)}}return t.isVector4&&(t.w=ar.w),t.applyMatrix4(this.bindMatrixInverse)}},Es=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},ta=class extends Xt{constructor(e=null,t=1,n=1,a,s,r,o,c,l=Pt,h=Pt,u,d){super(null,r,o,c,l,h,a,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zu=new $e,og=new $e,Sr=class i{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,a=this.bones.length;n<a;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,a=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:og;zu.multiplyMatrices(o,t[s]),zu.toArray(n,s*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ta(t,e,e,zn,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,a=e.bones.length;n<a;n++){let s=e.bones[n],r=t[s];r===void 0&&(Ze("Skeleton: No bone found with UUID:",s),r=new Es),this.bones.push(r),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let a=0,s=t.length;a<s;a++){let r=t[a];e.bones.push(r.uuid);let o=n[a];e.boneInverses.push(o.toArray())}return e}},Ci=class extends It{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new $e,Hu=new $e,Go=[],Vu=new wn,cg=new $e,rr=new Et,or=new ln,bn=class extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,cg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Vu.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(Vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),or.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=a[r+o]}raycast(e,t){let n=this.matrixWorld,a=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),e.ray.intersectsSphere(or)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,hs),Hu.multiplyMatrices(n,hs),rr.matrixWorld=Hu,rr.raycast(e,Go);for(let r=0,o=Go.length;r<o;r++){let c=Go[r];c.instanceId=s,c.object=this,t.push(c)}Go.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(a*this.count),a,this.count,ks,dn));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,c=a*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ea=new ln,lg=new _e(.5,.5),Wo=new B,oi=class{constructor(e=new Tn,t=new Tn,n=new Tn,a=new Tn,s=new Tn,r=new Tn){this.planes=[e,t,n,a,s,r]}set(e,t,n,a,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let a=this.planes,s=e.elements,r=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],f=s[8],y=s[9],b=s[10],x=s[11],g=s[12],_=s[13],v=s[14],E=s[15];if(a[0].setComponents(l-r,p-h,x-f,E-g).normalize(),a[1].setComponents(l+r,p+h,x+f,E+g).normalize(),a[2].setComponents(l+o,p+u,x+y,E+_).normalize(),a[3].setComponents(l-o,p-u,x-y,E-_).normalize(),n)a[4].setComponents(c,d,b,v).normalize(),a[5].setComponents(l-c,p-d,x-b,E-v).normalize();else if(a[4].setComponents(l-c,p-d,x-b,E-v).normalize(),t===On)a[5].setComponents(l+c,p+d,x+b,E+v).normalize();else if(t===bs)a[5].setComponents(c,d,b,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ea.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ea.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ea)}intersectsSprite(e){Ea.center.set(0,0,0);let t=lg.distanceTo(e.center);return Ea.radius=.7071067811865476+t,Ea.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ea)}intersectsSphere(e){let t=this.planes,n=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let a=t[n];if(Wo.x=a.normal.x>0?e.max.x:e.min.x,Wo.y=a.normal.y>0?e.max.y:e.min.y,Wo.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gu=new $e,uc=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let a=0;a<t.length;a++){let s=t[a];Gu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[a]===void 0&&(n[a]=new oi),n[a].setFromProjectionMatrix(Gu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new oi),t[a].copy(n[a]);return this._count=e._count,this}clone(){return new i().copy(this)}};var As=class extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new B,pc=new B,Wu=new $e,cr=new Pa,jo=new ln,mh=new B,ju=new B,La=class extends Ft{constructor(e=new St,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let a=1,s=t.count;a<s;a++)fc.fromBufferAttribute(t,a-1),pc.fromBufferAttribute(t,a),n[a]=n[a-1],n[a]+=fc.distanceTo(pc);e.setAttribute("lineDistance",new et(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(a),jo.radius+=s,e.ray.intersectsSphere(jo)===!1)return;Wu.copy(a).invert(),cr.copy(e.ray).applyMatrix4(Wu);let o=s/a.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let y=p,b=f-1;y<b;y+=l){let x=h.getX(y),g=h.getX(y+1),_=Xo(this,e,cr,c,x,g,y);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(f-1),b=h.getX(p),x=Xo(this,e,cr,c,y,b,f-1);x&&t.push(x)}}else{let p=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let y=p,b=f-1;y<b;y+=l){let x=Xo(this,e,cr,c,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=Xo(this,e,cr,c,f-1,p,f-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Xo(i,e,t,n,a,s,r){let o=i.geometry.attributes.position;if(fc.fromBufferAttribute(o,a),pc.fromBufferAttribute(o,s),t.distanceSqToSegment(fc,pc,mh,ju)>n)return;mh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(mh);if(!(l<e.near||l>e.far))return{distance:l,point:ju.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Xu=new B,qu=new B,Er=class extends La{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let a=0,s=t.count;a<s;a+=2)Xu.fromBufferAttribute(t,a),qu.fromBufferAttribute(t,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+Xu.distanceTo(qu);e.setAttribute("lineDistance",new et(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ar=class extends La{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},na=class extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yu=new $e,Sh=new Pa,qo=new ln,Yo=new B,Kn=class extends Ft{constructor(e=new St,t=new na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(a),qo.radius+=s,e.ray.intersectsSphere(qo)===!1)return;Yu.copy(a).invert(),Sh.copy(e.ray).applyMatrix4(Yu);let o=s/a.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let f=d,y=p;f<y;f++){let b=l.getX(f);Yo.fromBufferAttribute(u,b),Ku(Yo,b,c,a,e,t,this)}}else{let d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let f=d,y=p;f<y;f++)Yo.fromBufferAttribute(u,f),Ku(Yo,f,c,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ku(i,e,t,n,a,s,r){let o=Sh.distanceSqToPoint(i);if(o<t){let c=new B;Sh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=a.ray.origin.distanceTo(c);if(l<a.near||l>a.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Tr=class extends Xt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Pt,this.minFilter=Pt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Ca(Object.assign({},e.image)),this}};var wr=class extends Xt{constructor(e=[],t=Bi,n,a,s,r,o,c,l,h){super(e,t,n,a,s,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Xt{constructor(e,t,n,a,s,r,o,c,l){super(e,t,n,a,s,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Xt{constructor(e,t,n=Zn,a,s,r,o=Pt,c=Pt,l,h=ri,u=1){if(h!==ri&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,a,s,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ca(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rr=class extends Ni{constructor(e,t=Zn,n=Bi,a,s,r=Pt,o=Pt,c,l=ri){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,a,s,r,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class i extends St{constructor(e=1,t=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};let o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);let c=[],l=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,a,r,2),f("x","z","y",1,-1,e,n,-t,a,r,3),f("x","y","z",1,-1,e,t,n,a,s,4),f("x","y","z",-1,-1,e,t,-n,a,s,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function f(y,b,x,g,_,v,E,M,m,S,w){let T=v/m,R=E/S,L=v/2,U=E/2,F=M/2,P=m+1,q=S+1,G=0,W=0,Z=new B;for(let z=0;z<q;z++){let ie=z*R-U;for(let le=0;le<P;le++){let Me=le*T-L;Z[y]=Me*g,Z[b]=ie*_,Z[x]=F,l.push(Z.x,Z.y,Z.z),Z[y]=0,Z[b]=0,Z[x]=M>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(le/m),u.push(1-z/S),G+=1}}for(let z=0;z<S;z++)for(let ie=0;ie<m;ie++){let le=d+ie+P*z,Me=d+ie+P*(z+1),K=d+(ie+1)+P*(z+1),ce=d+(ie+1)+P*z;c.push(le,Me,ce),c.push(Me,K,ce),W+=6}o.addGroup(p,W,w),p+=W,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Cr=class i extends St{constructor(e=1,t=1,n=4,a=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:a,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),a=Math.max(3,Math.floor(a)),s=Math.max(1,Math.floor(s));let r=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=n*2+s,y=a+1,b=new B,x=new B;for(let g=0;g<=f;g++){let _=0,v=0,E=0,M=0;if(g<=n){let w=g/n,T=w*Math.PI/2;v=-h-e*Math.cos(T),E=e*Math.sin(T),M=-e*Math.cos(T),_=w*u}else if(g<=n+s){let w=(g-n)/s;v=-h+w*t,E=e,M=0,_=u+w*d}else{let w=(g-n-s)/n,T=w*Math.PI/2;v=h+e*Math.sin(T),E=e*Math.cos(T),M=e*Math.sin(T),_=u+d+w*u}let m=Math.max(0,Math.min(1,_/p)),S=0;g===0?S=-.5/a:g===f&&(S=.5/a);for(let w=0;w<=a;w++){let T=w/a,R=T*Math.PI*2,L=Math.sin(R),U=Math.cos(R);x.x=-E*U,x.y=v,x.z=E*L,o.push(x.x,x.y,x.z),b.set(-E*U,M,E*L),b.normalize(),c.push(b.x,b.y,b.z),l.push(T+S,m)}if(g>0){let w=(g-1)*y;for(let T=0;T<a;T++){let R=w+T,L=w+T+1,U=g*y+T,F=g*y+T+1;r.push(R,L,U),r.push(L,F,U)}}}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Da=class i extends St{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);let s=[],r=[],o=[],c=[],l=new B,h=new _e;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*a;l.x=e*Math.cos(p),l.y=e*Math.sin(p),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kn=class i extends St{constructor(e=1,t=1,n=1,a=32,s=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c};let l=this;a=Math.floor(a),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,y=[],b=n/2,x=0;g(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(p,2));function g(){let v=new B,E=new B,M=0,m=(t-e)/n;for(let S=0;S<=s;S++){let w=[],T=S/s,R=T*(t-e)+e;for(let L=0;L<=a;L++){let U=L/a,F=U*c+o,P=Math.sin(F),q=Math.cos(F);E.x=R*P,E.y=-T*n+b,E.z=R*q,u.push(E.x,E.y,E.z),v.set(P,m,q).normalize(),d.push(v.x,v.y,v.z),p.push(U,1-T),w.push(f++)}y.push(w)}for(let S=0;S<a;S++)for(let w=0;w<s;w++){let T=y[w][S],R=y[w+1][S],L=y[w+1][S+1],U=y[w][S+1];(e>0||w!==0)&&(h.push(T,R,U),M+=3),(t>0||w!==s-1)&&(h.push(R,L,U),M+=3)}l.addGroup(x,M,0),x+=M}function _(v){let E=f,M=new _e,m=new B,S=0,w=v===!0?e:t,T=v===!0?1:-1;for(let L=1;L<=a;L++)u.push(0,b*T,0),d.push(0,T,0),p.push(.5,.5),f++;let R=f;for(let L=0;L<=a;L++){let F=L/a*c+o,P=Math.cos(F),q=Math.sin(F);m.x=w*q,m.y=b*T,m.z=w*P,u.push(m.x,m.y,m.z),d.push(0,T,0),M.x=P*.5+.5,M.y=q*.5*T+.5,p.push(M.x,M.y),f++}for(let L=0;L<a;L++){let U=E+L,F=R+L;v===!0?h.push(F,F+1,U):h.push(F+1,F,U),S+=3}l.addGroup(x,S,v===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ia=class i extends kn{constructor(e=1,t=1,n=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mc=class i extends St{constructor(e=[],t=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:a};let s=[],r=[];o(a),l(n),h(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(g){let _=new B,v=new B,E=new B;for(let M=0;M<t.length;M+=3)p(t[M+0],_),p(t[M+1],v),p(t[M+2],E),c(_,v,E,g)}function c(g,_,v,E){let M=E+1,m=[];for(let S=0;S<=M;S++){m[S]=[];let w=g.clone().lerp(v,S/M),T=_.clone().lerp(v,S/M),R=M-S;for(let L=0;L<=R;L++)L===0&&S===M?m[S][L]=w:m[S][L]=w.clone().lerp(T,L/R)}for(let S=0;S<M;S++)for(let w=0;w<2*(M-S)-1;w++){let T=Math.floor(w/2);w%2===0?(d(m[S][T+1]),d(m[S+1][T]),d(m[S][T])):(d(m[S][T+1]),d(m[S+1][T+1]),d(m[S+1][T]))}}function l(g){let _=new B;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(g),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function h(){let g=new B;for(let _=0;_<s.length;_+=3){g.x=s[_+0],g.y=s[_+1],g.z=s[_+2];let v=b(g)/2/Math.PI+.5,E=x(g)/Math.PI+.5;r.push(v,1-E)}f(),u()}function u(){for(let g=0;g<r.length;g+=6){let _=r[g+0],v=r[g+2],E=r[g+4],M=Math.max(_,v,E),m=Math.min(_,v,E);M>.9&&m<.1&&(_<.2&&(r[g+0]+=1),v<.2&&(r[g+2]+=1),E<.2&&(r[g+4]+=1))}}function d(g){s.push(g.x,g.y,g.z)}function p(g,_){let v=g*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function f(){let g=new B,_=new B,v=new B,E=new B,M=new _e,m=new _e,S=new _e;for(let w=0,T=0;w<s.length;w+=9,T+=6){g.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),M.set(r[T+0],r[T+1]),m.set(r[T+2],r[T+3]),S.set(r[T+4],r[T+5]),E.copy(g).add(_).add(v).divideScalar(3);let R=b(E);y(M,T+0,g,R),y(m,T+2,_,R),y(S,T+4,v,R)}}function y(g,_,v,E){E<0&&g.x===1&&(r[_]=g.x-1),v.x===0&&v.z===0&&(r[_]=E/2/Math.PI+.5)}function b(g){return Math.atan2(g.z,-g.x)}function x(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,a=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(a),t.push(s),a=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),a=0,s=n.length,r;t?r=t:r=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(a=Math.floor(o+(c-o)/2),l=n[a]-r,l<0)o=a+1;else if(l>0)c=a-1;else{c=a;break}if(a=c,n[a]===r)return a/(s-1);let h=n[a],d=n[a+1]-h,p=(r-h)/d;return(a+p)/(s-1)}getTangent(e,t){let a=e-1e-4,s=e+1e-4;a<0&&(a=0),s>1&&(s=1);let r=this.getPoint(a),o=this.getPoint(s),c=t||(r.isVector2?new _e:new B);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,a=[],s=[],r=[],o=new B,c=new $e;for(let p=0;p<=e;p++){let f=p/e;a[p]=this.getTangentAt(f,new B)}s[0]=new B,r[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(a[0].x),u=Math.abs(a[0].y),d=Math.abs(a[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(a[p-1],a[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(dt(a[p-1].dot(a[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,f))}r[p].crossVectors(a[p],s[p])}if(t===!0){let p=Math.acos(dt(s[0].dot(s[e]),-1,1));p/=e,a[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(a[f],p*f)),r[f].crossVectors(a[f],s[f])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ts=class extends Rn{constructor(e=0,t=0,n=1,a=1,s=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new _e){let n=t,a=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gc=class extends Ts{constructor(e,t,n,a,s,r){super(e,t,n,n,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function ld(){let i=0,e=0,t=0,n=0;function a(s,r,o,c){i=s,e=o,t=-3*s+3*r-2*o-c,n=2*s-2*r+o+c}return{initCatmullRom:function(s,r,o,c,l){a(r,o,l*(o-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,o,c,l,h,u){let d=(r-s)/l-(o-s)/(l+h)+(o-r)/h,p=(o-r)/h-(c-r)/(h+u)+(c-o)/u;d*=h,p*=h,a(r,o,d,p)},calc:function(s){let r=s*s,o=r*s;return i+e*s+t*r+n*o}}}var Ju=new B,Zu=new B,gh=new ld,bh=new ld,xh=new ld,bc=class extends Rn{constructor(e=[],t=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=a}getPoint(e,t=new B){let n=t,a=this.points,s=a.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=a[(o-1)%s]:(Zu.subVectors(a[0],a[1]).add(a[0]),l=Zu);let u=a[o%s],d=a[(o+1)%s];if(this.closed||o+2<s?h=a[(o+2)%s]:(Ju.subVectors(a[s-1],a[s-2]).add(a[s-1]),h=Ju),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),b=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),f<1e-4&&(f=y),b<1e-4&&(b=y),gh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,f,y,b),bh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,f,y,b),xh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,f,y,b)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),bh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),xh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(gh.calc(c),bh.calc(c),xh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(new B().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $u(i,e,t,n,a){let s=(n-e)*.5,r=(a-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+r)*c+(-3*t+3*n-2*s-r)*o+s*i+t}function hg(i,e){let t=1-i;return t*t*e}function dg(i,e){return 2*(1-i)*i*e}function ug(i,e){return i*i*e}function fr(i,e,t,n){return hg(i,e)+dg(i,t)+ug(i,n)}function fg(i,e){let t=1-i;return t*t*t*e}function pg(i,e){let t=1-i;return 3*t*t*i*e}function mg(i,e){return 3*(1-i)*i*i*e}function gg(i,e){return i*i*i*e}function pr(i,e,t,n,a){return fg(i,e)+pg(i,t)+mg(i,n)+gg(i,a)}var Nr=class extends Rn{constructor(e=new _e,t=new _e,n=new _e,a=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new _e){let n=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(pr(e,a.x,s.x,r.x,o.x),pr(e,a.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends Rn{constructor(e=new B,t=new B,n=new B,a=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new B){let n=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(pr(e,a.x,s.x,r.x,o.x),pr(e,a.y,s.y,r.y,o.y),pr(e,a.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pr=class extends Rn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends Rn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends Rn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,a=this.v0,s=this.v1,r=this.v2;return n.set(fr(e,a.x,s.x,r.x),fr(e,a.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends Rn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,a=this.v0,s=this.v1,r=this.v2;return n.set(fr(e,a.x,s.x,r.x),fr(e,a.y,s.y,r.y),fr(e,a.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,a=this.points,s=(a.length-1)*e,r=Math.floor(s),o=s-r,c=a[r===0?r:r-1],l=a[r],h=a[r>a.length-2?a.length-1:r+1],u=a[r>a.length-3?a.length-1:r+2];return n.set($u(o,c.x,l.x,h.x,u.x),$u(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(new _e().fromArray(a))}return this}},Eh=Object.freeze({__proto__:null,ArcCurve:gc,CatmullRomCurve3:bc,CubicBezierCurve:Nr,CubicBezierCurve3:xc,EllipseCurve:Ts,LineCurve:Pr,LineCurve3:yc,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:vc,SplineCurve:Ur}),_c=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),a=this.getCurveLengths(),s=0;for(;s<a.length;){if(a[s]>=n){let r=a[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,a=this.curves.length;n<a;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let a=0,s=this.curves;a<s.length;a++){let r=s[a],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let a=e.curves[t];this.curves.push(new Eh[a.type]().fromJSON(a))}return this.cacheLengths=null,this}},Fa=class extends _c{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Pr(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,a){let s=new Lr(this.currentPoint.clone(),new _e(e,t),new _e(n,a));return this.curves.push(s),this.currentPoint.set(n,a),this}bezierCurveTo(e,t,n,a,s,r){let o=new Nr(this.currentPoint.clone(),new _e(e,t),new _e(n,a),new _e(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,a,s,r){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,a,s,r),this}absarc(e,t,n,a,s,r){return this.absellipse(e,t,n,n,a,s,r),this}ellipse(e,t,n,a,s,r,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,a,s,r,o,c),this}absellipse(e,t,n,a,s,r,o,c){let l=new Ts(e,t,n,a,s,r,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},In=class extends Fa{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,a=this.holes.length;n<a;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let a=e.holes[t];this.holes.push(new Fa().fromJSON(a))}return this}};function bg(i,e,t=2){let n=e&&e.length,a=n?e[0]*t:i.length,s=Qf(i,0,a,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,c,l;if(n&&(s=Mg(i,e,s,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<a;d+=t){let p=i[d],f=i[d+1];p<o&&(o=p),f<c&&(c=f),p>h&&(h=p),f>u&&(u=f)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Dr(s,r,t,o,c,l,0),r}function Qf(i,e,t,n,a){let s;if(a===Lg(i,e,t,n)>0)for(let r=e;r<t;r+=n)s=Qu(r/n|0,i[r],i[r+1],s);else for(let r=t-n;r>=e;r-=n)s=Qu(r/n|0,i[r],i[r+1],s);return s&&ws(s,s.next)&&(Or(s),s=s.next),s}function Oa(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ws(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Or(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Dr(i,e,t,n,a,s,r){if(!i)return;!r&&s&&wg(i,n,a,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?yg(i,n,a,s):xg(i)){e.push(c.i,i.i,l.i),Or(i),i=l.next,o=l.next;continue}if(i=l,i===o){r?r===1?(i=vg(Oa(i),e),Dr(i,e,t,n,a,s,2)):r===2&&_g(i,e,t,n,a,s):Dr(Oa(i),e,t,n,a,s,1);break}}}function xg(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let a=e.x,s=t.x,r=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(a,s,r),u=Math.min(o,c,l),d=Math.max(a,s,r),p=Math.max(o,c,l),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&lr(a,o,s,c,r,l,f.x,f.y)&&Dt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function yg(i,e,t,n){let a=i.prev,s=i,r=i.next;if(Dt(a,s,r)>=0)return!1;let o=a.x,c=s.x,l=r.x,h=a.y,u=s.y,d=r.y,p=Math.min(o,c,l),f=Math.min(h,u,d),y=Math.max(o,c,l),b=Math.max(h,u,d),x=Ah(p,f,e,t,n),g=Ah(y,b,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=x&&v&&v.z<=g;){if(_.x>=p&&_.x<=y&&_.y>=f&&_.y<=b&&_!==a&&_!==r&&lr(o,h,c,u,l,d,_.x,_.y)&&Dt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=p&&v.x<=y&&v.y>=f&&v.y<=b&&v!==a&&v!==r&&lr(o,h,c,u,l,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=x;){if(_.x>=p&&_.x<=y&&_.y>=f&&_.y<=b&&_!==a&&_!==r&&lr(o,h,c,u,l,d,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=g;){if(v.x>=p&&v.x<=y&&v.y>=f&&v.y<=b&&v!==a&&v!==r&&lr(o,h,c,u,l,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function vg(i,e){let t=i;do{let n=t.prev,a=t.next.next;!ws(n,a)&&tp(n,t,t.next,a)&&Fr(n,a)&&Fr(a,n)&&(e.push(n.i,t.i,a.i),Or(t),Or(t.next),t=i=a),t=t.next}while(t!==i);return Oa(t)}function _g(i,e,t,n,a,s){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Cg(r,o)){let c=np(r,o);r=Oa(r,r.next),c=Oa(c,c.next),Dr(r,e,t,n,a,s,0),Dr(c,e,t,n,a,s,0);return}o=o.next}r=r.next}while(r!==i)}function Mg(i,e,t,n){let a=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*n,c=s<r-1?e[s+1]*n:i.length,l=Qf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),a.push(Ig(l))}a.sort(Sg);for(let s=0;s<a.length;s++)t=Eg(a[s],t);return t}function Sg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=n-a}return t}function Eg(i,e){let t=Ag(i,e);if(!t)return e;let n=np(t,i);return Oa(n,n.next),Oa(t,t.next)}function Ag(i,e){let t=e,n=i.x,a=i.y,s=-1/0,r;if(ws(i,t))return t;do{if(ws(i,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,l=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ep(a<l?n:s,a,c,l,a<l?s:n,a,t.x,t.y)){let u=Math.abs(a-t.y)/(n-t.x);Fr(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&Tg(r,t)))&&(r=t,h=u)}t=t.next}while(t!==o);return r}function Tg(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function wg(i,e,t,n){let a=i;do a.z===0&&(a.z=Ah(a.x,a.y,e,t,n)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,Rg(a)}function Rg(i){let e,t=1;do{let n=i,a;i=null;let s=null;for(e=0;n;){e++;let r=n,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let c=t;for(;o>0||c>0&&r;)o!==0&&(c===0||!r||n.z<=r.z)?(a=n,n=n.nextZ,o--):(a=r,r=r.nextZ,c--),s?s.nextZ=a:i=a,a.prevZ=s,s=a;n=r}s.nextZ=null,t*=2}while(e>1);return i}function Ah(i,e,t,n,a){return i=(i-t)*a|0,e=(e-n)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ig(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ep(i,e,t,n,a,s,r,o){return(a-r)*(e-o)>=(i-r)*(s-o)&&(i-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(a-r)*(n-o)}function lr(i,e,t,n,a,s,r,o){return!(i===r&&e===o)&&ep(i,e,t,n,a,s,r,o)}function Cg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ng(i,e)&&(Fr(i,e)&&Fr(e,i)&&Pg(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||ws(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ws(i,e){return i.x===e.x&&i.y===e.y}function tp(i,e,t,n){let a=Jo(Dt(i,e,t)),s=Jo(Dt(i,e,n)),r=Jo(Dt(t,n,i)),o=Jo(Dt(t,n,e));return!!(a!==s&&r!==o||a===0&&Ko(i,t,e)||s===0&&Ko(i,n,e)||r===0&&Ko(t,i,n)||o===0&&Ko(t,e,n))}function Ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jo(i){return i>0?1:i<0?-1:0}function Ng(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&tp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Fr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function Pg(i,e){let t=i,n=!1,a=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&a<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function np(i,e){let t=Th(i.i,i.x,i.y),n=Th(e.i,e.x,e.y),a=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=a,a.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Qu(i,e,t,n){let a=Th(i,e,t);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function Or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Th(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lg(i,e,t,n){let a=0;for(let s=e,r=t-n;s<t;s+=n)a+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return a}var wh=class{static triangulate(e,t,n=2){return bg(e,t,n)}},ai=class i{static area(e){let t=e.length,n=0;for(let a=t-1,s=0;s<t;a=s++)n+=e[a].x*e[s].y-e[s].x*e[a].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],a=[],s=[];ef(e),tf(n,e);let r=e.length;t.forEach(ef);for(let c=0;c<t.length;c++)a.push(r),r+=t[c].length,tf(n,t[c]);let o=wh.triangulate(n,a);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function ef(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function tf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Rs=class i extends St{constructor(e=new In([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,a=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];r(l)}this.setAttribute("position",new et(a,3)),this.setAttribute("uv",new et(s,2)),this.computeVertexNormals();function r(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,b=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Ug,_,v=!1,E,M,m,S;if(x){_=x.getSpacedPoints(h),v=!0,d=!1;let oe=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,oe),M=new B,m=new B,S=new B}d||(b=0,p=0,f=0,y=0);let w=o.extractPoints(l),T=w.shape,R=w.holes;!ai.isClockWise(T)&&(T=T.reverse());for(let oe=0,he=R.length;oe<he;oe++){let fe=R[oe];ai.isClockWise(fe)&&(R[oe]=fe.reverse())}function U(oe){let fe=10000000000000001e-36,ge=oe[0];for(let Ee=1;Ee<=oe.length;Ee++){let je=Ee%oe.length,Ne=oe[je],Ke=Ne.x-ge.x,rt=Ne.y-ge.y,te=Ke*Ke+rt*rt,O=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(ge.x),Math.abs(ge.y)),ne=fe*O*O;if(te<=ne){oe.splice(je,1),Ee--;continue}ge=Ne}}U(T),R.forEach(U);let F=R.length,P=T;for(let oe=0;oe<F;oe++){let he=R[oe];T=T.concat(he)}function q(oe,he,fe){return he||st("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(he,fe)}let G=T.length;function W(oe,he,fe){let ge,Ee,je,Ne=oe.x-he.x,Ke=oe.y-he.y,rt=fe.x-oe.x,te=fe.y-oe.y,O=Ne*Ne+Ke*Ke,ne=Ne*te-Ke*rt;if(Math.abs(ne)>Number.EPSILON){let De=Math.sqrt(O),Pe=Math.sqrt(rt*rt+te*te),se=he.x-Ke/De,it=he.y+Ne/De,k=fe.x-te/Pe,ae=fe.y+rt/Pe,I=((k-se)*te-(ae-it)*rt)/(Ne*te-Ke*rt);ge=se+Ne*I-oe.x,Ee=it+Ke*I-oe.y;let A=ge*ge+Ee*Ee;if(A<=2)return new _e(ge,Ee);je=Math.sqrt(A/2)}else{let De=!1;Ne>Number.EPSILON?rt>Number.EPSILON&&(De=!0):Ne<-Number.EPSILON?rt<-Number.EPSILON&&(De=!0):Math.sign(Ke)===Math.sign(te)&&(De=!0),De?(ge=-Ke,Ee=Ne,je=Math.sqrt(O)):(ge=Ne,Ee=Ke,je=Math.sqrt(O/2))}return new _e(ge/je,Ee/je)}let Z=[];for(let oe=0,he=P.length,fe=he-1,ge=oe+1;oe<he;oe++,fe++,ge++)fe===he&&(fe=0),ge===he&&(ge=0),Z[oe]=W(P[oe],P[fe],P[ge]);let z=[],ie,le=Z.concat();for(let oe=0,he=F;oe<he;oe++){let fe=R[oe];ie=[];for(let ge=0,Ee=fe.length,je=Ee-1,Ne=ge+1;ge<Ee;ge++,je++,Ne++)je===Ee&&(je=0),Ne===Ee&&(Ne=0),ie[ge]=W(fe[ge],fe[je],fe[Ne]);z.push(ie),le=le.concat(ie)}let Me;if(b===0)Me=ai.triangulateShape(P,R);else{let oe=[],he=[];for(let fe=0;fe<b;fe++){let ge=fe/b,Ee=p*Math.cos(ge*Math.PI/2),je=f*Math.sin(ge*Math.PI/2)+y;for(let Ne=0,Ke=P.length;Ne<Ke;Ne++){let rt=q(P[Ne],Z[Ne],je);Ue(rt.x,rt.y,-Ee),ge===0&&oe.push(rt)}for(let Ne=0,Ke=F;Ne<Ke;Ne++){let rt=R[Ne];ie=z[Ne];let te=[];for(let O=0,ne=rt.length;O<ne;O++){let De=q(rt[O],ie[O],je);Ue(De.x,De.y,-Ee),ge===0&&te.push(De)}ge===0&&he.push(te)}}Me=ai.triangulateShape(oe,he)}let K=Me.length,ce=f+y;for(let oe=0;oe<G;oe++){let he=d?q(T[oe],le[oe],ce):T[oe];v?(m.copy(E.normals[0]).multiplyScalar(he.x),M.copy(E.binormals[0]).multiplyScalar(he.y),S.copy(_[0]).add(m).add(M),Ue(S.x,S.y,S.z)):Ue(he.x,he.y,0)}for(let oe=1;oe<=h;oe++)for(let he=0;he<G;he++){let fe=d?q(T[he],le[he],ce):T[he];v?(m.copy(E.normals[oe]).multiplyScalar(fe.x),M.copy(E.binormals[oe]).multiplyScalar(fe.y),S.copy(_[oe]).add(m).add(M),Ue(S.x,S.y,S.z)):Ue(fe.x,fe.y,u/h*oe)}for(let oe=b-1;oe>=0;oe--){let he=oe/b,fe=p*Math.cos(he*Math.PI/2),ge=f*Math.sin(he*Math.PI/2)+y;for(let Ee=0,je=P.length;Ee<je;Ee++){let Ne=q(P[Ee],Z[Ee],ge);Ue(Ne.x,Ne.y,u+fe)}for(let Ee=0,je=R.length;Ee<je;Ee++){let Ne=R[Ee];ie=z[Ee];for(let Ke=0,rt=Ne.length;Ke<rt;Ke++){let te=q(Ne[Ke],ie[Ke],ge);v?Ue(te.x,te.y+_[h-1].y,_[h-1].x+fe):Ue(te.x,te.y,u+fe)}}}be(),Ce();function be(){let oe=a.length/3;if(d){let he=0,fe=G*he;for(let ge=0;ge<K;ge++){let Ee=Me[ge];ot(Ee[2]+fe,Ee[1]+fe,Ee[0]+fe)}he=h+b*2,fe=G*he;for(let ge=0;ge<K;ge++){let Ee=Me[ge];ot(Ee[0]+fe,Ee[1]+fe,Ee[2]+fe)}}else{for(let he=0;he<K;he++){let fe=Me[he];ot(fe[2],fe[1],fe[0])}for(let he=0;he<K;he++){let fe=Me[he];ot(fe[0]+G*h,fe[1]+G*h,fe[2]+G*h)}}n.addGroup(oe,a.length/3-oe,0)}function Ce(){let oe=a.length/3,he=0;Ae(P,he),he+=P.length;for(let fe=0,ge=R.length;fe<ge;fe++){let Ee=R[fe];Ae(Ee,he),he+=Ee.length}n.addGroup(oe,a.length/3-oe,1)}function Ae(oe,he){let fe=oe.length;for(;--fe>=0;){let ge=fe,Ee=fe-1;Ee<0&&(Ee=oe.length-1);for(let je=0,Ne=h+b*2;je<Ne;je++){let Ke=G*je,rt=G*(je+1),te=he+ge+Ke,O=he+Ee+Ke,ne=he+Ee+rt,De=he+ge+rt;ze(te,O,ne,De)}}}function Ue(oe,he,fe){c.push(oe),c.push(he),c.push(fe)}function ot(oe,he,fe){He(oe),He(he),He(fe);let ge=a.length/3,Ee=g.generateTopUV(n,a,ge-3,ge-2,ge-1);Ye(Ee[0]),Ye(Ee[1]),Ye(Ee[2])}function ze(oe,he,fe,ge){He(oe),He(he),He(ge),He(he),He(fe),He(ge);let Ee=a.length/3,je=g.generateSideWallUV(n,a,Ee-6,Ee-3,Ee-2,Ee-1);Ye(je[0]),Ye(je[1]),Ye(je[3]),Ye(je[1]),Ye(je[2]),Ye(je[3])}function He(oe){a.push(c[oe*3+0]),a.push(c[oe*3+1]),a.push(c[oe*3+2])}function Ye(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Eh[a.type]().fromJSON(a)),new i(n,e.options)}},Ug={generateTopUV:function(i,e,t,n,a){let s=e[t*3],r=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[a*3],h=e[a*3+1];return[new _e(s,r),new _e(o,c),new _e(l,h)]},generateSideWallUV:function(i,e,t,n,a,s){let r=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[a*3],p=e[a*3+1],f=e[a*3+2],y=e[s*3],b=e[s*3+1],x=e[s*3+2];return Math.abs(o-h)<Math.abs(r-l)?[new _e(r,1-c),new _e(l,1-u),new _e(d,1-f),new _e(y,1-x)]:[new _e(o,1-c),new _e(h,1-u),new _e(p,1-f),new _e(b,1-x)]}};function Dg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,a=i.length;n<a;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ci=class i extends mc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Br=class i extends St{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:a},t=Math.floor(t),a=dt(a,0,Math.PI*2);let s=[],r=[],o=[],c=[],l=[],h=1/t,u=new B,d=new _e,p=new B,f=new B,y=new B,b=0,x=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:b=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=x*1,p.y=-b,p.z=x*0,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:b=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=x*1,p.y=-b,p.z=x*0,f.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(f)}for(let g=0;g<=t;g++){let _=n+g*h*a,v=Math.sin(_),E=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*v,u.y=e[M].y,u.z=e[M].x*E,r.push(u.x,u.y,u.z),d.x=g/t,d.y=M/(e.length-1),o.push(d.x,d.y);let m=c[3*M+0]*v,S=c[3*M+1],w=c[3*M+0]*E;l.push(m,S,w)}}for(let g=0;g<t;g++)for(let _=0;_<e.length-1;_++){let v=_+g*e.length,E=v,M=v+e.length,m=v+e.length+1,S=v+1;s.push(E,M,S),s.push(m,S,M)}this.setIndex(s),this.setAttribute("position",new et(r,3)),this.setAttribute("uv",new et(o,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var li=class i extends St{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};let s=e/2,r=t/2,o=Math.floor(n),c=Math.floor(a),l=o+1,h=c+1,u=e/o,d=t/c,p=[],f=[],y=[],b=[];for(let x=0;x<h;x++){let g=x*d-r;for(let _=0;_<l;_++){let v=_*u-s;f.push(v,-g,0),y.push(0,0,1),b.push(_/o),b.push(1-x/c)}}for(let x=0;x<c;x++)for(let g=0;g<o;g++){let _=g+l*x,v=g+l*(x+1),E=g+1+l*(x+1),M=g+1+l*x;p.push(_,v,M),p.push(v,E,M)}this.setIndex(p),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Is=class i extends St{constructor(e=.5,t=1,n=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:a,thetaStart:s,thetaLength:r},n=Math.max(3,n),a=Math.max(1,a);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/a,p=new B,f=new _e;for(let y=0;y<=a;y++){for(let b=0;b<=n;b++){let x=s+b/n*r;p.x=u*Math.cos(x),p.y=u*Math.sin(x),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let y=0;y<a;y++){let b=y*(n+1);for(let x=0;x<n;x++){let g=x+b,_=g,v=g+n+1,E=g+n+2,M=g+1;o.push(_,v,M),o.push(v,E,M)}}this.setIndex(o),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},aa=class i extends St{constructor(e=new In([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],a=[],s=[],r=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(s,3)),this.setAttribute("uv",new et(r,2));function l(h){let u=a.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;ai.isClockWise(p)===!1&&(p=p.reverse());for(let b=0,x=f.length;b<x;b++){let g=f[b];ai.isClockWise(g)===!0&&(f[b]=g.reverse())}let y=ai.triangulateShape(p,f);for(let b=0,x=f.length;b<x;b++){let g=f[b];p=p.concat(g)}for(let b=0,x=p.length;b<x;b++){let g=p[b];a.push(g.x,g.y,0),s.push(0,0,1),r.push(g.x,g.y)}for(let b=0,x=y.length;b<x;b++){let g=y[b],_=g[0]+u,v=g[1]+u,E=g[2]+u;n.push(_,v,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Fg(t,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let r=t[e.shapes[a]];n.push(r)}return new i(n,e.curveSegments)}};function Fg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let a=i[t];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e}var sa=class i extends St{constructor(e=1,t=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+o,Math.PI),l=0,h=[],u=new B,d=new B,p=[],f=[],y=[],b=[];for(let x=0;x<=n;x++){let g=[],_=x/n,v=r+_*o,E=e*Math.cos(v),M=Math.sqrt(e*e-E*E),m=0;x===0&&r===0?m=.5/t:x===n&&c===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let w=S/t,T=a+w*s;u.x=-M*Math.cos(T),u.y=E,u.z=M*Math.sin(T),f.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),b.push(w+m,1-_),g.push(l++)}h.push(g)}for(let x=0;x<n;x++)for(let g=0;g<t;g++){let _=h[x][g+1],v=h[x][g],E=h[x+1][g],M=h[x+1][g+1];(x!==0||r>0)&&p.push(_,v,M),(x!==n-1||c<Math.PI)&&p.push(v,E,M)}this.setIndex(p),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kr=class i extends St{constructor(e=1,t=.4,n=12,a=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=new B,p=new B,f=new B;for(let y=0;y<=n;y++){let b=r+y/n*o;for(let x=0;x<=a;x++){let g=x/a*s;p.x=(e+t*Math.cos(b))*Math.cos(g),p.y=(e+t*Math.cos(b))*Math.sin(g),p.z=t*Math.sin(b),l.push(p.x,p.y,p.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(x/a),u.push(y/n)}}for(let y=1;y<=n;y++)for(let b=1;b<=a;b++){let x=(a+1)*y+b-1,g=(a+1)*(y-1)+b-1,_=(a+1)*(y-1)+b,v=(a+1)*y+b;c.push(x,g,v),c.push(g,_,v)}this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var zr=class extends hn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ja(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let a=i[t][n];if(nf(a))a.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(nf(a[0])){let s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][n]=s}else e[t][n]=a.slice();else e[t][n]=a}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=ja(i[t]);for(let a in n)e[a]=n[a]}return e}function nf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Og(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var ip={clone:ja,merge:un},Bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bg,this.fragmentShader=kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ja(e.uniforms),this.uniformsGroups=Og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(a.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(a.value);break;case"v3":this.uniforms[n].value=new B().fromArray(a.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(a.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(a.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mc=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ba=class extends hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cs=class extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $i(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function zg(i){function e(a,s){return i[a]-i[s]}let t=i.length,n=new Array(t);for(let a=0;a!==t;++a)n[a]=a;return n.sort(e),n}function af(i,e,t){let n=i.length,a=new i.constructor(n);for(let s=0,r=0;r!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)a[r++]=i[o+c]}return a}function Hg(i,e,t,n){let a=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[a++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push(...r)),s=i[a++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=i[a++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=i[a++];while(s!==void 0)}var hi=class{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,a=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<a)){for(let o=n+2;;){if(a===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=a,a=t[++n],e<a)break t}r=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(a=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(a=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,a)}return this.interpolate_(n,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ec=class extends hi{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Aa,endingEnd:Aa}}intervalChanged_(e,t,n){let a=this.parameterPositions,s=e-2,r=e+1,o=a[s],c=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ta:s=e,o=2*t-n;break;case mr:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ta:r=e,c=2*n-t;break;case mr:r=1,c=n+a[1]-a[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(a-t),y=f*f,b=y*f,x=-d*b+2*d*y-d*f,g=(1+d)*b+(-1.5-2*d)*y+(-.5+d)*f+1,_=(-1-p)*b+(1.5+p)*y+.5*f,v=p*b-p*y;for(let E=0;E!==o;++E)s[E]=x*r[h+E]+g*r[l+E]+_*r[c+E]+v*r[u+E];return s}},Hr=class extends hi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(a-t),u=1-h;for(let d=0;d!==o;++d)s[d]=r[l+d]*u+r[c+d]*h;return s}},Ac=class extends hi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Tc=class extends hi{interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-t)/(a-t),y=1-f;for(let b=0;b!==o;++b)s[b]=r[l+b]*y+r[c+b]*f;return s}let d=o*2,p=e-1;for(let f=0;f!==o;++f){let y=r[l+f],b=r[c+f],x=p*d+f*2,g=u[x],_=u[x+1],v=e*d+f*2,E=h[v],M=h[v+1],m=Gg(n,t,g,E,a);s[f]=ap(m,y,_,M,b)}return s}};function ap(i,e,t,n,a){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*a}function Vg(i,e,t,n,a){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(a-n)}function Gg(i,e,t,n,a){let s=(i-e)/(a-e);for(let r=0;r<8;r++){let o=ap(s,e,t,n,a)-i;if(Math.abs(o)<1e-10)break;let c=Vg(s,e,t,n,a);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var vn=class{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$i(t,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$i(e.times,Array),values:$i(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a),hr(e.settings)&&(n.settings={inTangents:$i(e.settings.inTangents,Array),outTangents:$i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case Ra:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break;case Mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return ec;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e;hr(this.settings)&&(sf(this.settings.inTangents,e),sf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e;hr(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,a=n.length,s=0,r=a-1;for(;s!==a&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,a=this.values,s=n.length;s===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){st("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){st("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(a!==void 0&&wm(a))for(let o=0,c=a.length;o!==c;++o){let l=a[o];if(isNaN(l)){st("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===ec,s=e.length-1,r=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(a)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let y=t[u+f];if(y!==t[d+f]||y!==t[p+f]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let u=o*n,d=r*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,hr(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function sf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function rf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Ra;var Pi=class extends vn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=wa;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends vn{constructor(e,t,n,a){super(e,t,n,a)}};Vr.prototype.ValueTypeName="color";var Li=class extends vn{constructor(e,t,n,a){super(e,t,n,a)}};Li.prototype.ValueTypeName="number";var wc=class extends hi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(a-t),l=e*o;for(let h=l+o;l!==h;l+=4)vt.slerpFlat(s,0,r,l-o,r,l,c);return s}},Ui=class extends vn{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName="quaternion";Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends vn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=wa;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends vn{constructor(e,t,n,a){super(e,t,n,a)}};ra.prototype.ValueTypeName="vector";var Jn=class{constructor(e="",t=-1,n=[],a=bl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=a,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,a=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(jg(n[r]).scale(a));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(vn.toJSON(n[s]));return a}static CreateFromMorphTargetSequence(e,t,n,a){let s=t.length,r=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=zg(c);c=af(c,1,h),l=af(l,1,h),!a&&c[0]===0&&(c.push(s),l.push(l[0])),r.push(new Li(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let a=e;n=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<n.length;a++)if(n[a].name===t)return n[a];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let a={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=a[u];d||(a[u]=d=[]),d.push(l)}}let r=[];for(let o in a)r.push(this.CreateFromMorphTargetSequence(o,a[o],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,a=e.length;n!==a;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Wg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Li;case"vector":case"vector2":case"vector3":case"vector4":return ra;case"color":return Vr;case"quaternion":return Ui;case"bool":case"boolean":return Pi;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function jg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Wg(i.type);if(i.times===void 0){let n=[],a=[];Hg(i.keys,n,a,"value"),i.times=n,i.values=a}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),hr(i.settings)&&(t.settings={inTangents:$i(i.settings.inTangents,Float32Array),outTangents:$i(i.settings.outTangents,Float32Array)}),t}var si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(of(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!of(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function of(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Rc=class{constructor(e,t,n){let a=this,s=!1,r=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&a.onStart!==void 0&&a.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,a.onProgress!==void 0&&a.onProgress(h,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sp=new Rc,di=class{constructor(e){this.manager=e!==void 0?e:sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(a,s){n.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};di.DEFAULT_MATERIAL_NAME="__DEFAULT";var wi={},Rh=class extends Error{constructor(e,t){super(e),this.response=t}},Ns=class extends di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=si.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(wi[e]!==void 0){wi[e].push({onLoad:t,onProgress:n,onError:a});return}wi[e]=[],wi[e].push({onLoad:t,onProgress:n,onError:a});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=wi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,y=0,b=new ReadableStream({start(x){g();function g(){u.read().then(({done:_,value:v})=>{if(_)x.close();else{y+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:f,loaded:y,total:p});for(let M=0,m=h.length;M<m;M++){let S=h[M];S.onProgress&&S.onProgress(E)}x.enqueue(v),g()}},_=>{x.error(_)})}}});return new Response(b)}else throw new Rh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(f=>p.decode(f))}}}).then(l=>{si.add(`file:${e}`,l);let h=wi[e];delete wi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=wi[e];if(h===void 0)throw this.manager.itemError(e),l;delete wi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ds=new WeakMap,Ic=class extends di{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=si.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let u=ds.get(r);u===void 0&&(u=[],ds.set(r,u)),u.push({onLoad:t,onError:a})}return r}let o=xs("img");function c(){h(),t&&t(this);let u=ds.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}ds.delete(this),s.manager.itemEnd(e)}function l(u){h(),a&&a(u),si.remove(`image:${e}`);let d=ds.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}ds.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),si.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Gr=class extends di{constructor(e){super(e)}load(e,t,n,a){let s=new Xt,r=new Ic(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,a),s}},Ps=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var yh=new $e,cf=new B,lf=new B,Ls=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oi,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(cf),lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){yh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,c=a?a.x/s.x:0,l=a?a.y/s.y:0;e.coordinateSystem===bs||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zo=new B,$o=new vt,ii=new B,Wr=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zo,$o,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,$o,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let a=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Zo,$o,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,$o,ii.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},Zi=new B,hf=new _e,df=new _e,Ht=class extends Wr{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,hf,df),t.subVectors(df,hf)}setViewOffset(e,t,n,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dr*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,s=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*a/c,t-=r.offsetY*n/l,a*=r.width/c,n*=r.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ih=class extends Ls{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ia*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||a!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=a,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},jr=class extends Ps{constructor(e,t,n=0,a=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=a,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ch=class extends Ls{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}},ka=class extends Ps{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new Ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},za=class extends Wr{constructor(e=-1,t=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=n-e,r=n+e,o=a+t,c=a-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nh=class extends Ls{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends Ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var vh=new WeakMap,Xr=class extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=si.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(l=>{vh.has(r)===!0?(a&&a(vh.get(r)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return si.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){a&&a(l),vh.set(c,l),si.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});si.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var us=-90,fs=1,Us=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Ht(us,fs,e,t);a.layers=this.layers,this.add(a);let s=new Ht(us,fs,e,t);s.layers=this.layers,this.add(s);let r=new Ht(us,fs,e,t);r.layers=this.layers,this.add(r);let o=new Ht(us,fs,e,t);o.layers=this.layers,this.add(o);let c=new Ht(us,fs,e,t);c.layers=this.layers,this.add(c);let l=new Ht(us,fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,a,s,r,o,c]=t;for(let l of t)this.remove(l);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Cc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},qr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Xg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Xg(){this._document.hidden===!1&&this.reset()}var Nc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let a,s,r;switch(t){case"quaternion":a=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":a=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:a=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=a,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,a=this.valueSize,s=e*a+a,r=this.cumulativeWeight;if(r===0){for(let o=0;o!==a;++o)n[s+o]=n[o];r=t}else{r+=t;let o=t/r;this._mixBufferRegion(n,s,0,o,a)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,a=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,a,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,a=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,a,c,1-s,t)}r>0&&this._mixBufferRegionAdditive(n,a,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,a);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,a=n*this._origIndex;e.getValue(t,a);for(let s=n,r=a;s!==r;++s)t[s]=t[a+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,a,s){if(a>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,a){vt.slerpFlat(e,t,e,t,e,n,a)}_slerpAdditive(e,t,n,a,s){let r=this._workIndex*s;vt.multiplyQuaternionsFlat(e,r,e,t,e,n),vt.slerpFlat(e,t,e,t,e,r,a)}_lerp(e,t,n,a,s){let r=1-a;for(let o=0;o!==s;++o){let c=t+o;e[c]=e[c]*r+e[n+o]*a}}_lerpAdditive(e,t,n,a,s){for(let r=0;r!==s;++r){let o=t+r;e[o]=e[o]+e[n+r]*a}}},dd="\\[\\]\\.:\\/",qg=new RegExp("["+dd+"]","g"),ud="[^"+dd+"]",Yg="[^"+dd.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",ud),Jg=/(WCOD+)?/.source.replace("WCOD",Yg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),$g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),Qg=new RegExp("^"+Kg+Jg+Zg+$g+"$"),e0=["material","materials","bones","map"],Qo=["__proto__","constructor","prototype"],Ph=class{constructor(e,t,n){let a=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=n.length;a!==s;++a)n[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(e){let t=Qg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=n.nodeName.substring(a+1);e0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,a=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qo.includes(n)||Qo.includes(t.objectIndex)||Qo.includes(a)||Qo.includes(s)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[a];if(r===void 0){let l=t.nodeName;st("PropertyBinding: Trying to update property for track: "+l+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Ph;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pc=class{constructor(e,t,n=null,a=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=a;let s=t.tracks,r=s.length,o=new Array(r),c={endingStart:Aa,endingEnd:Aa};for(let l=0;l!==r;++l){let h=s[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Of,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let a=this._clip.duration,s=e._clip.duration,r=s/a,o=a/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let a=this._mixer,s=a.time,r=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=a._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/r,l[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,a){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let r=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case kf:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(r),l[h].accumulateAdditive(o);break;case bl:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(r),l[h].accumulate(a,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let a=n.evaluate(e)[0];t*=a,e>n.parameterPositions[1]&&(this.stopFading(),a===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let a=n.evaluate(e)[0];t*=a,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,a=this.time+e,s=this._loopCount,r=n===Bf;if(e===0)return s===-1?a:r&&(s&1)===1?t-a:a;if(n===Ff){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(a>=t)a=t;else if(a<0)a=0;else{this.time=a;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),a>=t||a<0){let o=Math.floor(a/t);a-=t*o,s+=Math.abs(o);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,a=e>0?t:0,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=a,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=a;if(r&&(s&1)===1)return t-a}return a}_setEndings(e,t,n){let a=this._interpolantSettings,s=a.endingStart,r=a.endingEnd;if(n?(a.endingStart=Ta,a.endingEnd=Ta):(e?a.endingStart=this.zeroSlopeAtStart?Ta:Aa:a.endingStart=mr,t?a.endingEnd=this.zeroSlopeAtEnd?Ta:Aa:a.endingEnd=mr),a.endingStart!==s||a.endingEnd!==r){let o=this._interpolants;for(let c=0,l=o.length;c!==l;++c)o[c]._cachedIndex=0}}_scheduleFading(e,t,n){let a=this._mixer,s=a.time,r=this._weightInterpolant;r===null&&(r=a._lendControlInterpolant(),this._weightInterpolant=r);let o=r.parameterPositions,c=r.sampleValues;return o[0]=s,c[0]=t,o[1]=s+e,c[1]=n,this}},t0=new Float32Array(1),Ha=class extends Yn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,a=e._clip.tracks,s=a.length,r=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l.get(c);h===void 0&&(h=new Map,l.set(c,h));for(let u=0;u!==s;++u){let d=a[u],p=d.name,f=h.get(p);if(f!==void 0)++f.referenceCount,r[u]=f;else{if(f=r[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,c,p));continue}let y=t&&t._propertyBindings[u].binding.parsedPath;f=new Nc(Nt.create(n,p,y),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,c,p),r[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,a=e._clip.uuid,s=this._actionsByClip.get(a);this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,a,n)}let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let a=this._actions,s=this._actionsByClip,r=s.get(t);if(r===void 0)r={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,s.set(t,r);else{let o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=a.length,a.push(e),r.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],a=e._cacheIndex;n._cacheIndex=a,t[a]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,r=this._actionsByClip,o=r.get(s),c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),c.length===0&&r.delete(s),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,a=this._nActiveActions++,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,a=--this._nActiveActions,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let a=this._bindingsByRootAndName,s=this._bindings,r=a.get(t);r===void 0&&(r=new Map,a.set(t,r)),r.set(n,e),e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,a=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,o=r.get(a),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),o.delete(s),o.size===0&&r.delete(a)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,a=this._nActiveBindings++,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,a=--this._nActiveBindings,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Hr(new Float32Array(2),new Float32Array(2),1,t0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,a=--this._nActiveControlInterpolants,s=t[a];e.__cacheIndex=a,t[a]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let a=t||this._root,s=a.uuid,r=typeof e=="string"?Jn.findByName(a,e):e,o=r!==null?r.uuid:e,c=this._actionsByClip.get(o),l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=bl),c!==void 0){let u=c.actionByRoot.get(s);if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;let h=new Pc(this,r,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,a=n.uuid,s=typeof e=="string"?Jn.findByName(n,e):e,r=s?s.uuid:e,o=this._actionsByClip.get(r);return o!==void 0&&o.actionByRoot.get(a)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,a=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(a,e,s,r);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,a=this._actionsByClip,s=a.get(n);if(s!==void 0){let r=s.knownActions;for(let o=0,c=r.length;o!==c;++o){let l=r[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}a.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let r of n.values()){let o=r.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let a=this._bindingsByRootAndName,s=a.get(t);if(s!==void 0)for(let r of s.values())r.restoreOriginalState(),this._removeInactiveBinding(r)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Lh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,a){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=a,this}};var Ri=n0();function n0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),a=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,a[c]=24,a[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,a[c]=-l-1,a[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,a[c]=13,a[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,a[c]=24,a[c|256]=24):(n[c]=31744,n[c|256]=64512,a[c]=13,a[c|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:a,mantissaTable:s,exponentTable:r,offsetTable:o}}function i0(i){Math.abs(i)>65504&&Ze("DataUtils.toHalfFloat(): Value out of range."),i=dt(i,-65504,65504),Ri.floatView[0]=i;let e=Ri.uint32View[0],t=e>>23&511;return Ri.baseTable[t]+((e&8388607)>>Ri.shiftTable[t])}function a0(i){let e=i>>10;return Ri.uint32View[0]=Ri.mantissaTable[Ri.offsetTable[e]+(i&1023)]+Ri.exponentTable[e],Ri.floatView[0]}var Yr=class{static toHalfFloat(e){return i0(e)}static fromHalfFloat(e){return a0(e)}};function fd(i,e,t,n){let a=s0(n);switch(t){case Zh:return i*e;case ks:return i*e/a.components*a.byteLength;case Bc:return i*e/a.components*a.byteLength;case la:return i*e*2/a.components*a.byteLength;case kc:return i*e*2/a.components*a.byteLength;case $h:return i*e*3/a.components*a.byteLength;case zn:return i*e*4/a.components*a.byteLength;case zc:return i*e*4/a.components*a.byteLength;case Qr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:case Wc:return Math.max(i,16)*Math.max(e,8)/4;case Hc:case Gc:return Math.max(i,8)*Math.max(e,8)/2;case jc:case Xc:case Yc:case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qc:case io:case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dl:case ul:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s0(i){switch(i){case _n:case qh:return{byteLength:1,components:1};case Bs:case Yh:case Mn:return{byteLength:2,components:1};case Fc:case Oc:return{byteLength:2,components:4};case Zn:case Dc:case dn:return{byteLength:4,components:1};case Kh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wp(){let i=null,e=!1,t=null,n=null;function a(s,r){n=i.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function o0(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,u),c.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(a);let p=0;for(let f=1;f<d.length;f++){let y=d[p],b=d[f];b.start<=y.start+y.count+1?y.count=Math.max(y.count,b.start+b.count-y.start):(++p,d[p]=b)}d.length=p+1;for(let f=0,y=d.length;f<y;f++){let b=d[f];i.bufferSubData(h,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:s,remove:r,update:o}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N0=`#define PI 3.141592653589793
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
} // validated`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Q0=`#ifdef USE_ANISOTROPY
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
#endif`,eb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ab=`PhysicalMaterial material;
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
#endif`,sb=`uniform sampler2D dfgLUT;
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
}`,rb=`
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
#endif`,ob=`#if defined( RE_IndirectDiffuse )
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
#endif`,cb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bb=`#if defined( USE_POINTS_UV )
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
#endif`,xb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_b=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`#ifdef USE_MORPHTARGETS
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
#endif`,Eb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ab=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ib=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cb=`#ifdef USE_NORMALMAP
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
#endif`,Nb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ob=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xb=`float getShadowMask() {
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
}`,qb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yb=`#ifdef USE_SKINNING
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
#endif`,Kb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jb=`#ifdef USE_SKINNING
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
#endif`,Zb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$b=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform float backgroundBlurriness;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#define LAMBERT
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
}`,Ex=`#define LAMBERT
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
}`,Ax=`#define MATCAP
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
}`,Tx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Rx=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Nx=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,kx=`uniform float rotation;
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
}`,zx=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:c0,alphahash_pars_fragment:l0,alphamap_fragment:h0,alphamap_pars_fragment:d0,alphatest_fragment:u0,alphatest_pars_fragment:f0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:b0,begin_vertex:x0,beginnormal_vertex:y0,bsdfs:v0,iridescence_fragment:_0,bumpmap_pars_fragment:M0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:T0,color_fragment:w0,color_pars_fragment:R0,color_pars_vertex:I0,color_vertex:C0,common:N0,defaultnormal_vertex:P0,displacementmap_pars_vertex:L0,displacementmap_vertex:U0,emissivemap_fragment:D0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:k0,envmap_common_pars_fragment:z0,envmap_pars_fragment:H0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:Q0,envmap_vertex:G0,fog_vertex:W0,fog_pars_vertex:j0,fog_fragment:X0,fog_pars_fragment:q0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:K0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:Z0,lights_pars_begin:$0,lights_toon_fragment:eb,lights_toon_pars_fragment:tb,lights_phong_fragment:nb,lights_phong_pars_fragment:ib,lights_physical_fragment:ab,lights_physical_pars_fragment:sb,lights_fragment_begin:rb,lights_fragment_maps:ob,lights_fragment_end:cb,lightprobes_pars_fragment:lb,logdepthbuf_fragment:hb,logdepthbuf_pars_fragment:db,logdepthbuf_pars_vertex:ub,logdepthbuf_vertex:fb,map_fragment:pb,map_pars_fragment:mb,map_particle_fragment:gb,map_particle_pars_fragment:bb,metalnessmap_fragment:xb,metalnessmap_pars_fragment:yb,morphinstance_vertex:vb,morphcolor_vertex:_b,morphnormal_vertex:Mb,morphtarget_pars_vertex:Sb,morphtarget_vertex:Eb,normal_fragment_begin:Ab,normal_fragment_maps:Tb,normal_pars_fragment:wb,normal_pars_vertex:Rb,normal_vertex:Ib,normalmap_pars_fragment:Cb,clearcoat_normal_fragment_begin:Nb,clearcoat_normal_fragment_maps:Pb,clearcoat_pars_fragment:Lb,iridescence_pars_fragment:Ub,opaque_fragment:Db,packing:Fb,premultiplied_alpha_fragment:Ob,project_vertex:Bb,dithering_fragment:kb,dithering_pars_fragment:zb,roughnessmap_fragment:Hb,roughnessmap_pars_fragment:Vb,shadowmap_pars_fragment:Gb,shadowmap_pars_vertex:Wb,shadowmap_vertex:jb,shadowmask_pars_fragment:Xb,skinbase_vertex:qb,skinning_pars_vertex:Yb,skinning_vertex:Kb,skinnormal_vertex:Jb,specularmap_fragment:Zb,specularmap_pars_fragment:$b,tonemapping_fragment:Qb,tonemapping_pars_fragment:ex,transmission_fragment:tx,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:ax,uv_vertex:sx,worldpos_vertex:rx,background_vert:ox,background_frag:cx,backgroundCube_vert:lx,backgroundCube_frag:hx,cube_vert:dx,cube_frag:ux,depth_vert:fx,depth_frag:px,distance_vert:mx,distance_frag:gx,equirect_vert:bx,equirect_frag:xx,linedashed_vert:yx,linedashed_frag:vx,meshbasic_vert:_x,meshbasic_frag:Mx,meshlambert_vert:Sx,meshlambert_frag:Ex,meshmatcap_vert:Ax,meshmatcap_frag:Tx,meshnormal_vert:wx,meshnormal_frag:Rx,meshphong_vert:Ix,meshphong_frag:Cx,meshphysical_vert:Nx,meshphysical_frag:Px,meshtoon_vert:Lx,meshtoon_frag:Ux,points_vert:Dx,points_frag:Fx,shadow_vert:Ox,shadow_frag:Bx,sprite_vert:kx,sprite_frag:zx},ho=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new wr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new xn(5,5,5),s=new nn({name:"CubemapFromEquirect",uniforms:ja(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Oi});s.uniforms.tEquirect.value=t;let r=new Et(a,s),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=kt),new Us(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,a);e.setRenderTarget(s)}},_l=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Us(1,10,null),this._boxMesh=new Et(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Bi||e.mapping===ca?(this._cubemapMaterial===null&&(this._cubemapMaterial=op(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let a=this._boxMesh,s=this._cubeCamera;a.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ml(i,e,t){return new ho(i,{minFilter:pi,generateMipmaps:e,type:Mn,colorSpace:mn,depthBuffer:t})}function Gs(i,e,t){return new nn({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:an,blending:Oi,depthTest:!1,depthWrite:!1})}function rp(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function op(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hx=256,cp=256,Vx=512,gd=class{constructor(e){this._cubeMapGenerator=new _l(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let a=t*9-1,s=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,r=Math.min(Math.max(oo(6/s),16),Hx),o=Math.min(2*r,cp),c=2/o,l=2/r,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Ml(r,!1,!1),n.texture.minFilter=kt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Gx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,a=e.mapping===Bi||e.mapping===ca?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(oo(a),cp),Vx);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ml(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Gx(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Be={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},bi={basic:{uniforms:un([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:un([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:un([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:un([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:un([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new ke(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:un([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:un([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:un([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:un([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:un([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:un([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:un([Be.common,Be.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:un([Be.lights,Be.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};bi.physical={uniforms:un([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var yl={r:0,b:0,g:0},Wx=new $e,Rp=new ht;Rp.set(-1,0,0,0,1,0,0,0,1);function jx(i,e,t,n,a,s){let r=new ke(0),o=a===!0?0:1,c,l,h=null,u=0,d=null,p=new WeakMap,f=null;function y(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let m=M.mapping;(m===Bi||m===ca||m===Jr||m===Zr)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=b(E):M=e.get(M)}return M}function b(E){let M=E.background,m=p.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(E,m));let S=E.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==S){let w=M.image;if(!(w&&(M.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;f===null&&(f=new gd(i)),m.renderTarget=f.fromTexture(M,S,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function x(E){let M=!1,m=y(E);m===null?_(r,o):m&&m.isColor&&(_(m,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,M){let m=y(M);m&&m.isCubeTexture?(l===void 0&&(l=new Et(new xn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ja(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rp),l.material.toneMapped=gt.getTransfer(m.colorSpace)!==Rt,(h!==m||u!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new Et(new li(2,2),new nn({name:"BackgroundMaterial",uniforms:ja(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=gt.getTransfer(m.colorSpace)!==Rt,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function _(E,M){E.getRGB(yl,hd(i)),t.buffers.color.setClear(yl.r,yl.g,yl.b,M,s)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return r},setClearColor:function(E,M=1){r.set(E),o=M,_(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,_(r,o)},render:x,addToRenderList:g,dispose:v}}function Xx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=d(null),s=a,r=!1;function o(R,L,U,F,P){let q=!1,G=u(R,F,U,L);s!==G&&(s=G,l(s.object)),q=p(R,F,U,P),q&&f(R,F,U,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,v(R,L,U,F),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,L,U,F){let P=F.wireframe===!0,q=n[L.id];q===void 0&&(q={},n[L.id]=q);let G=R.isInstancedMesh===!0?R.id:0,W=q[G];W===void 0&&(W={},q[G]=W);let Z=W[U.id];Z===void 0&&(Z={},W[U.id]=Z);let z=Z[P];return z===void 0&&(z=d(c()),Z[P]=z),z}function d(R){let L=[],U=[],F=[];for(let P=0;P<t;P++)L[P]=0,U[P]=0,F[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:F,object:R,attributes:{},index:null}}function p(R,L,U,F){let P=s.attributes,q=L.attributes,G=0,W=U.getAttributes();for(let Z in W)if(W[Z].location>=0){let ie=P[Z],le=q[Z];if(le===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(le=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(le=R.instanceColor)),ie===void 0||ie.attribute!==le||le&&ie.data!==le.data)return!0;G++}return s.attributesNum!==G||s.index!==F}function f(R,L,U,F){let P={},q=L.attributes,G=0,W=U.getAttributes();for(let Z in W)if(W[Z].location>=0){let ie=q[Z];ie===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor));let le={};le.attribute=ie,ie&&ie.data&&(le.data=ie.data),P[Z]=le,G++}s.attributes=P,s.attributesNum=G,s.index=F}function y(){let R=s.newAttributes;for(let L=0,U=R.length;L<U;L++)R[L]=0}function b(R){x(R,0)}function x(R,L){let U=s.newAttributes,F=s.enabledAttributes,P=s.attributeDivisors;U[R]=1,F[R]===0&&(i.enableVertexAttribArray(R),F[R]=1),P[R]!==L&&(i.vertexAttribDivisor(R,L),P[R]=L)}function g(){let R=s.newAttributes,L=s.enabledAttributes;for(let U=0,F=L.length;U<F;U++)L[U]!==R[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function _(R,L,U,F,P,q,G){G===!0?i.vertexAttribIPointer(R,L,U,P,q):i.vertexAttribPointer(R,L,U,F,P,q)}function v(R,L,U,F){y();let P=F.attributes,q=U.getAttributes(),G=L.defaultAttributeValues;for(let W in q){let Z=q[W];if(Z.location>=0){let z=P[W];if(z===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(z=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(z=R.instanceColor)),z!==void 0){let ie=z.normalized,le=z.itemSize,Me=e.get(z);if(Me===void 0)continue;let K=Me.buffer,ce=Me.type,be=Me.bytesPerElement,Ce=ce===i.INT||ce===i.UNSIGNED_INT||z.gpuType===Dc;if(z.isInterleavedBufferAttribute){let Ae=z.data,Ue=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,ot=z.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let ze=0;ze<Z.locationSize;ze++)x(Z.location+ze,Ae.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let ze=0;ze<Z.locationSize;ze++)b(Z.location+ze);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ze=0;ze<Z.locationSize;ze++)_(Z.location+ze,le/Z.locationSize,ce,ie,Ue*be,(ot+le/Z.locationSize*ze)*be,Ce)}else{if(z.isInstancedBufferAttribute){for(let Ae=0;Ae<Z.locationSize;Ae++)x(Z.location+Ae,z.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Ae=0;Ae<Z.locationSize;Ae++)b(Z.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ae=0;Ae<Z.locationSize;Ae++)_(Z.location+Ae,le/Z.locationSize,ce,ie,le*be,le/Z.locationSize*Ae*be,Ce)}}else if(G!==void 0){let ie=G[W];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Z.location,ie);break;case 3:i.vertexAttrib3fv(Z.location,ie);break;case 4:i.vertexAttrib4fv(Z.location,ie);break;default:i.vertexAttrib1fv(Z.location,ie)}}}}g()}function E(){w();for(let R in n){let L=n[R];for(let U in L){let F=L[U];for(let P in F){let q=F[P];for(let G in q)h(q[G].object),delete q[G];delete F[P]}}delete n[R]}}function M(R){if(n[R.id]===void 0)return;let L=n[R.id];for(let U in L){let F=L[U];for(let P in F){let q=F[P];for(let G in q)h(q[G].object),delete q[G];delete F[P]}}delete n[R.id]}function m(R){for(let L in n){let U=n[L];for(let F in U){let P=U[F];if(P[R.id]===void 0)continue;let q=P[R.id];for(let G in q)h(q[G].object),delete q[G];delete P[R.id]}}}function S(R){for(let L in n){let U=n[L],F=R.isInstancedMesh===!0?R.id:0,P=U[F];if(P!==void 0){for(let q in P){let G=P[q];for(let W in G)h(G[W].object),delete G[W];delete P[q]}delete U[F],Object.keys(U).length===0&&delete n[L]}}}function w(){T(),r=!0,s!==a&&(s=a,l(s.object))}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:w,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:b,disableUnusedAttributes:g}}function qx(i,e,t){let n;function a(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function r(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];t.update(d,n,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Yx(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(m){return!(m!==zn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==_n&&m!==dn&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ze("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:b,maxAttributes:x,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,maxSamples:E,samples:M}}function Kx(i){let e=this,t=null,n=0,a=!1,s=!1,r=new Tn,o=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||a;return a=d,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,y=u.clipIntersection,b=u.clipShadows,x=i.get(u);if(!a||f===null||f.length===0||s&&!b)s?h(null):l();else{let g=s?0:n,_=g*4,v=x.clippingState||null;c.value=v,v=h(f,d,_,p);for(let E=0;E!==_;++E)v[E]=t[E];x.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,f){let y=u!==null?u.length:0,b=null;if(y!==0){if(b=c.value,f!==!0||b===null){let x=p+y*4,g=d.matrixWorldInverse;o.getNormalMatrix(g),(b===null||b.length<x)&&(b=new Float32Array(x));for(let _=0,v=p;_!==y;++_,v+=4)r.copy(u[_]).applyMatrix4(g,o),r.normal.toArray(b,v),b[v+3]=r.constant}c.value=b,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,b}}var lp=256,Jx=3,Zx=20,Ip=256,Cp=16,$x=3,Qx=new B,ey=new ke,Vs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _l(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,a=100,s={}){let{size:r=256,position:o=Qx}=s,c=this._renderer;this._setSize(r);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,f=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(ey));let b=new Us(n,a,h);return b.position.copy(o),b.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=f,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lp,oo(e))}_fromTexture(e,t){e.mapping===Bi||e.mapping===ca?this._setSize(e.image.length===0?lp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ml(e,!1,!1),n=Math.log2(e)-Jx;for(let a=0;a<=n;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ml(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ty(),this._integrationMaterial=ny());let t=this._cubeSize,n=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Cp);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-$x)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Ip*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=c,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=iy());let n=this._blurMaterial,a=n.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),a.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function ty(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ip}u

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
	`)}function ny(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cp}},`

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
	`)}function iy(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zx}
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
	`)}function ay(i){let e=new WeakMap,t=new WeakMap,n=null;function a(d,p=!1){return d==null?null:p?r(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===Jr||p===Zr)if(e.has(d)){let f=e.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let y=new ho(f.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",l),o(y.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Jr||p===Zr,y=p===Bi||p===ca;if(f||y){let b=t.get(d),x=b!==void 0?b.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Vs(i)),b=f?n.fromEquirectangular(d,b):n.fromCubemap(d,b),b.texture.pmremVersion=d.pmremVersion,t.set(d,b),b.texture;if(b!==void 0)return b.texture;{let g=d.image;return f&&g&&g.height>0||y&&g&&c(g)?(n===null&&(n=new Vs(i)),b=f?n.fromEquirectangular(d):n.fromCubemap(d),b.texture.pmremVersion=d.pmremVersion,t.set(d,b),d.addEventListener("dispose",h),b.texture):null}}}return d}function o(d,p){return p===Jr?d.mapping=Bi:p===Zr&&(d.mapping=ca),d}function c(d){let p=0,f=6;for(let y=0;y<f;y++)d[y]!==void 0&&p++;return p===f}function l(d){let p=d.target;p.removeEventListener("dispose",l);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:u}}function sy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let a=t(n);return a===null&&Bn("WebGLRenderer: "+n+" extension not supported."),a}}}function ry(i,e,t,n){let a={},s=new WeakMap,r=new FinalizationRegistry(f=>delete a[f]);function o(f){c(f.target)}function c(f){f.index!==null&&e.remove(f.index);for(let b in f.attributes)e.remove(f.attributes[b]);f.removeEventListener("dispose",o),delete a[f.id],r.unregister(f);let y=s.get(f);y&&(e.remove(y),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(f,y){return a[y.id]!==void 0||(y.addEventListener("dispose",o),a[y.id]=new WeakRef(y),r.register(y,y.id,y),t.memory.geometries++),y}function h(f){let y=f.attributes;for(let b in y)e.update(y[b],i.ARRAY_BUFFER)}function u(f){let y=f.index,b=f.attributes.position,x=0;if(b===void 0)return;let g=y!==null?y.count:b.count-1,_=b.count>=65535?ea:_s,v=new _(Math.ceil(g/3)*6,1),E=v.array;if(y!==null){let m=y.array;x=y.version;for(let S=0,w=0;S<g;S+=3){let T=m[S+0],R=m[S+1],L=m[S+2];E[w++]=T,E[w++]=R,E[w++]=R,E[w++]=L,E[w++]=L,E[w++]=T}}else{x=b.version;for(let m=0,S=0;m<g;m+=3){let w=m+0,T=m+1,R=m+2;E[S++]=w,E[S++]=T,E[S++]=T,E[S++]=R,E[S++]=R,E[S++]=w}}v.version=x;let M=s.get(f);M&&e.remove(M),s.set(f,v)}function d(f){let y=s.get(f);if(y){let b=f.index;b!==null&&y.version<b.version&&u(f)}else u(f);return s.get(f)}function p(){for(let f in a){let y=a[f].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function oy(i,e,t){let n;function a(u){n=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function c(u,d){i.drawElements(n,d,s,u*r),t.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,s,u*r,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,p);let y=0;for(let b=0;b<p;b++)y+=d[b];t.update(y,n,1)}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function cy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:st("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function ly(i,e,t){let n=new WeakMap,a=new yt;function s(r,o,c){let l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],_=0;p===!0&&(_=1),f===!0&&(_=2),y===!0&&(_=3);let v=o.attributes.position.count*_,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*E*4*u),m=new xr(M,v,E,u);m.type=dn,m.needsUpdate=!0;let S=_*4;for(let T=0;T<u;T++){let R=b[T],L=x[T],U=g[T],F=v*E*4*T;for(let P=0;P<R.count;P++){let q=P*S;p===!0&&(a.fromBufferAttribute(R,P),M[F+q+0]=a.x,M[F+q+1]=a.y,M[F+q+2]=a.z,M[F+q+3]=0),f===!0&&(a.fromBufferAttribute(L,P),M[F+q+4]=a.x,M[F+q+5]=a.y,M[F+q+6]=a.z,M[F+q+7]=0),y===!0&&(a.fromBufferAttribute(U,P),M[F+q+8]=a.x,M[F+q+9]=a.y,M[F+q+10]=a.z,M[F+q+11]=U.itemSize===4?a.w:1)}}d={count:u,texture:m,size:new _e(v,E)},n.set(o,d),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let f=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",f),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function hy(i,e,t,n,a){let s=new WeakMap;function r(l){let h=a.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function o(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var dy={[zh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[jh]:"AGX_TONE_MAPPING",[Kr]:"NEUTRAL_TONE_MAPPING",[Wh]:"CUSTOM_TONE_MAPPING"};function uy(i,e,t,n,a,s){let r=new gn(e,t,{type:i,depthBuffer:a,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new St;h.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new et([0,2,0,0,2,0],2));let u=new Mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Et(h,u),p=new za(-1,1,1,-1,0,1),f=null,y=null,b=!1,x,g=null,_=[],v=!1,E=performance.now();this.setSize=function(M,m){r.setSize(M,m),o!==null&&o.setSize(M,m),c!==null&&c.setSize(M,m);for(let S=0;S<_.length;S++){let w=_[S];w.setSize&&w.setSize(M,m)}},this.setEffects=function(M){_=M,v=_.length>0&&_[0].isRenderPass===!0;let m=r.width,S=r.height;_.length>0&&o===null&&(o=new gn(m,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),c=new gn(m,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let w=a===!0&&_.some(T=>T.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&l===null&&(l=new Ni(m,S),s===!0&&(l.format=mi,l.type=Wa)),r.dispose(),r.depthTexture=w?l:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let T=0;T<_.length;T++){let R=_[T];R.setSize&&R.setSize(m,S),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(M,m){if(b||M.toneMapping===fi&&_.length===0)return!1;if(g=m,m!==null){let S=m.width,w=m.height;(r.width!==S||r.height!==w)&&this.setSize(S,w)}return v===!1&&M.setRenderTarget(r),x=M.toneMapping,M.toneMapping=fi,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,b=!0;let m=performance.now(),S=(m-E)/1e3;E=m;let w=r,T=o;for(let R=0;R<_.length;R++){let L=_[R];L.enabled!==!1&&(L.render(M,T,w,S),L.needsSwap!==!1&&(w=T,T=T===o?c:o))}if(f!==M.outputColorSpace||y!==M.toneMapping){f=M.outputColorSpace,y=M.toneMapping,u.defines={},gt.getTransfer(f)===Rt&&(u.defines.SRGB_TRANSFER="");let R=dy[y];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(g),M.render(d,p),g=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Np=new Xt,Pp=new Ni(1,1),Lp=new Rr(1),Up=new xr,Dp=new dc,Fp=new wr,hp=[],dp=[],up=new Float32Array(16),fp=new Float32Array(9),pp=new Float32Array(4);function Ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let a=e*t,s=hp[a];if(s===void 0&&(s=new Float32Array(a),hp[a]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(s,o)}return s}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function El(i,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function by(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,n))return;pp.set(n),i.uniformMatrix2fv(this.addr,!1,pp),Zt(t,n)}}function xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,n))return;fp.set(n),i.uniformMatrix3fv(this.addr,!1,fp),Zt(t,n)}}function yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,n))return;up.set(n),i.uniformMatrix4fv(this.addr,!1,up),Zt(t,n)}}function vy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Al(i){return i.version===0&&(i.compareFunction=nd,i.needsUpdate=!0),i}function Ry(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?s=Al(Pp):s=Np,t.setTexture2D(e||s,a)}function Iy(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||Dp,a)}function Cy(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Al(Lp):s=Fp,t.setTextureCube(e||s,a)}function Ny(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Up,a)}function Py(i){switch(i){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return by;case 35675:return xy;case 35676:return yy;case 5124:case 35670:return vy;case 35667:case 35671:return _y;case 35668:case 35672:return My;case 35669:case 35673:return Sy;case 5125:return Ey;case 36294:return Ay;case 36295:return Ty;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Ny}}function Ly(i,e){i.uniform1fv(this.addr,e)}function Uy(i,e){let t=Ws(e,this.size,2);i.uniform2fv(this.addr,t)}function Dy(i,e){let t=Ws(e,this.size,3);i.uniform3fv(this.addr,t)}function Fy(i,e){let t=Ws(e,this.size,4);i.uniform4fv(this.addr,t)}function Oy(i,e){let t=Ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function By(i,e){let t=Ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ky(i,e){let t=Ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zy(i,e){i.uniform1iv(this.addr,e)}function Hy(i,e){i.uniform2iv(this.addr,e)}function Vy(i,e){i.uniform3iv(this.addr,e)}function Gy(i,e){i.uniform4iv(this.addr,e)}function Wy(i,e){i.uniform1uiv(this.addr,e)}function jy(i,e){i.uniform2uiv(this.addr,e)}function Xy(i,e){i.uniform3uiv(this.addr,e)}function qy(i,e){i.uniform4uiv(this.addr,e)}function Yy(i,e,t){let n=this.cache,a=e.length,s=El(t,a);Jt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=Al(Pp):r=Np;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function Ky(i,e,t){let n=this.cache,a=e.length,s=El(t,a);Jt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Dp,s[r])}function Jy(i,e,t){let n=this.cache,a=e.length,s=El(t,a);Jt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Al(Lp):r=Fp;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function Zy(i,e,t){let n=this.cache,a=e.length,s=El(t,a);Jt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Up,s[r])}function $y(i){switch(i){case 5126:return Ly;case 35664:return Uy;case 35665:return Dy;case 35666:return Fy;case 35674:return Oy;case 35675:return By;case 35676:return ky;case 5124:case 35670:return zy;case 35667:case 35671:return Hy;case 35668:case 35672:return Vy;case 35669:case 35673:return Gy;case 5125:return Wy;case 36294:return jy;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return Zy}}var bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Py(t.type)}},xd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$y(t.type)}},yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let a=this.seq;for(let s=0,r=a.length;s!==r;++s){let o=a[s];o.setValue(e,t[o.id],n)}}},pd=/(\w+)(\])?(\[|\.)?/g;function mp(i,e){i.seq.push(e),i.map[e.id]=e}function Qy(i,e,t){let n=i.name,a=n.length;for(pd.lastIndex=0;;){let s=pd.exec(n),r=pd.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===a){mp(t,l===void 0?new bd(o,i,e):new xd(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new yd(o),mp(t,u)),t=u}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);Qy(o,c,this)}let a=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,n,a){let s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){let a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,r=t.length;s!==r;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){let n=[];for(let a=0,s=e.length;a!==s;++a){let r=e[a];r.id in t&&n.push(r)}return n}};function gp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ev=37297,tv=0;function nv(i,e){let t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var bp=new ht;function iv(i){gt._getMatrix(bp,gt.workingColorSpace,i);let e=`mat3( ${bp.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case gr:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+nv(i.getShaderSource(e),o)}else return s}function av(i,e){let t=iv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sv={[zh]:"Linear",[Hh]:"Reinhard",[Vh]:"Cineon",[Gh]:"ACESFilmic",[jh]:"AgX",[Kr]:"Neutral",[Wh]:"Custom"};function rv(i,e){let t=sv[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vl=new B;function ov(){gt.getLuminanceCoefficients(vl);let i=vl.x.toFixed(4),e=vl.y.toFixed(4),t=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function lv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=i.getActiveAttrib(e,a),r=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function lo(i){return i!==""}function yp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(i){return i.replace(dv,uv)}function uv(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vd(t)}var fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(fv,pv)}function pv(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Mp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var mv={[Va]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function gv(i){return mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[ca]:"ENVMAP_MODE_REFRACTION"};function xv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yv={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function vv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yv[i.combine]||"ENVMAP_BLENDING_NONE"}function _v(i,e,t,n){let a=i.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,c=gv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xv(t),u=vv(t),d=cv(t),p=lv(s),f=a.createProgram(),y,b,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),y.length>0&&(y+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),b.length>0&&(b+=`
`)):(y=[Mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),b=[Mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?mt.tonemapping_pars_fragment:"",t.toneMapping!==fi?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,av("linearToOutputTexel",t.outputColorSpace),ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),r=vd(r),r=yp(r,t),r=vp(r,t),o=vd(o),o=yp(o,t),o=vp(o,t),r=_p(r),o=_p(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,b=["#define varying in",t.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let g=x+y+r,_=x+b+o,v=gp(a,a.VERTEX_SHADER,g),E=gp(a,a.FRAGMENT_SHADER,_);a.attachShader(f,v),a.attachShader(f,E),t.index0AttributeName!==void 0?a.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(f,0,"position"),a.linkProgram(f);function M(T){if(i.debug.checkShaderErrors){let R=a.getProgramInfoLog(f)||"",L=a.getShaderInfoLog(v)||"",U=a.getShaderInfoLog(E)||"",F=R.trim(),P=L.trim(),q=U.trim(),G=!0,W=!0;if(a.getProgramParameter(f,a.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,f,v,E);else{let Z=xp(a,v,"vertex"),z=xp(a,E,"fragment");st("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(f,a.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+Z+`
`+z)}else F!==""?Ze("WebGLProgram: Program Info Log:",F):(P===""||q==="")&&(W=!1);W&&(T.diagnostics={runnable:G,programLog:F,vertexShader:{log:P,prefix:y},fragmentShader:{log:q,prefix:b}})}a.deleteShader(v),a.deleteShader(E),m=new Hs(a,f),S=hv(a,f)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(f,ev)),w},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tv++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=v,this.fragmentShader=E,this}var Mv=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Md(e),t.set(e,n)),n}},Md=class{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}};function Sv(i){return i===la||i===io||i===ao}function Ev(i,e,t,n,a,s){let r=new yr,o=new _d,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return c.add(m),m===0?"uv":`uv${m}`}function f(m,S,w,T,R,L){let U=T.fog,F=R.geometry,P=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,G=e.get(m.envMap||P,q),W=d[m.type],Z=n.precision;m.precision!==null&&(Z=n.getMaxPrecision(m.precision),Z!==m.precision&&Ze("WebGLProgram.getParameters:",m.precision,"not supported, using",Z,"instead."));let z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ie=z!==void 0?z.length:0,le=0;F.morphAttributes.position!==void 0&&(le=1),F.morphAttributes.normal!==void 0&&(le=2),F.morphAttributes.color!==void 0&&(le=3);let Me,K,ce,be;if(W){let Re=bi[W];Me=Re.vertexShader,K=Re.fragmentShader}else{Me=m.vertexShader,K=m.fragmentShader;let Re=o.getVertexShaderStage(m),lt=o.getFragmentShaderStage(m);o.update(m,Re,lt),ce=Re.id,be=lt.id}let Ce=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Ue=R.isInstancedMesh===!0,ot=R.isBatchedMesh===!0,ze=!!m.map,He=!!m.matcap,Ye=!!G,oe=Ye&&G.isPMREMTexture===!0,he=!!m.aoMap,fe=!!m.lightMap,ge=!!m.bumpMap&&m.wireframe===!1,Ee=!!m.normalMap,je=!!m.displacementMap,Ne=!!m.emissiveMap,Ke=!!m.metalnessMap,rt=!!m.roughnessMap,te=m.anisotropy>0,O=m.clearcoat>0,ne=m.diffuseRoughness>0,De=m.dispersion>0,Pe=m.retroreflectivity>0,se=m.iridescence>0,it=m.sheen>0,k=m.transmission>0,ae=te&&!!m.anisotropyMap,I=O&&!!m.clearcoatMap,A=O&&!!m.clearcoatNormalMap,X=O&&!!m.clearcoatRoughnessMap,D=ne&&!!m.diffuseRoughnessMap,j=se&&!!m.iridescenceMap,$=se&&!!m.iridescenceThicknessMap,ue=it&&!!m.sheenColorMap,Q=it&&!!m.sheenRoughnessMap,re=!!m.specularMap,ye=!!m.specularColorMap,Fe=!!m.specularIntensityMap,H=k&&!!m.transmissionMap,ee=k&&!!m.thicknessMap,me=!!m.gradientMap,de=!!m.alphaMap,Te=m.alphaTest>0,we=!!m.alphaHash,Ge=!!m.extensions,pe=fi;m.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(pe=i.toneMapping);let nt=oe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,We={shaderID:W,shaderType:m.type,shaderName:m.name,vertexShader:Me,fragmentShader:K,defines:m.defines,customVertexShaderID:ce,customFragmentShaderID:be,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:Z,batching:ot,batchingColor:ot&&R._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&R.instanceColor!==null,instancingMorph:Ue&&R.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ze,matcap:He,envMap:Ye,envMapMode:Ye&&G.mapping,envMapPMREM:oe,envMapMaxLod:oe?nt.length-1:null,envMapSize:oe?nt[0].width:null,aoMap:he,lightMap:fe,bumpMap:ge,normalMap:Ee,displacementMap:je,emissiveMap:Ne,normalMapObjectSpace:Ee&&m.normalMapType===Hf,normalMapTangentSpace:Ee&&m.normalMapType===ro,packedNormalMap:Ee&&m.normalMapType===ro&&Sv(m.normalMap.format),metalnessMap:Ke,roughnessMap:rt,anisotropy:te,anisotropyMap:ae,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:ne,diffuseRoughnessMap:D,dispersion:De,retroreflection:Pe,iridescence:se,iridescenceMap:j,iridescenceThicknessMap:$,sheen:it,sheenColorMap:ue,sheenRoughnessMap:Q,specularMap:re,specularColorMap:ye,specularIntensityMap:Fe,transmission:k,transmissionMap:H,thicknessMap:ee,gradientMap:me,opaque:m.transparent===!1&&m.blending===Fs&&m.alphaToCoverage===!1,alphaMap:de,alphaTest:Te,alphaHash:we,combine:m.combine,mapUv:ze&&p(m.map.channel),aoMapUv:he&&p(m.aoMap.channel),lightMapUv:fe&&p(m.lightMap.channel),bumpMapUv:ge&&p(m.bumpMap.channel),normalMapUv:Ee&&p(m.normalMap.channel),displacementMapUv:je&&p(m.displacementMap.channel),emissiveMapUv:Ne&&p(m.emissiveMap.channel),metalnessMapUv:Ke&&p(m.metalnessMap.channel),roughnessMapUv:rt&&p(m.roughnessMap.channel),anisotropyMapUv:ae&&p(m.anisotropyMap.channel),clearcoatMapUv:I&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:D&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:$&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(m.sheenRoughnessMap.channel),specularMapUv:re&&p(m.specularMap.channel),specularColorMapUv:ye&&p(m.specularColorMap.channel),specularIntensityMapUv:Fe&&p(m.specularIntensityMap.channel),transmissionMapUv:H&&p(m.transmissionMap.channel),thicknessMapUv:ee&&p(m.thicknessMap.channel),alphaMapUv:de&&p(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ee||te),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(ze||de),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&Ee===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ae,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:le,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Re=>Re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:ze&&m.map.isVideoTexture===!0&&gt.getTransfer(m.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ne&&m.emissiveMap.isVideoTexture===!0&&gt.getTransfer(m.emissiveMap.colorSpace)===Rt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Lt,flipSided:m.side===an,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ge&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&m.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function y(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let w in m.defines)S.push(w),S.push(m.defines[w]);return m.isRawShaderMaterial===!1&&(b(S,m),x(S,m)),S.push(m.customProgramCacheKey),S.join()}function b(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function x(m,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),m.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),m.push(r.mask)}function g(m){let S=d[m.type],w;if(S){let T=bi[S];w=ip.clone(T.uniforms)}else w=m.uniforms;return w}function _(m,S){let w=h.get(S);return w!==void 0?++w.usedTimes:(w=new _v(i,S,m,a),l.push(w),h.set(S,w)),w}function v(m){if(--m.usedTimes===0){let S=l.indexOf(m);l[S]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function M(){o.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:g,acquireProgram:_,releaseProgram:v,releaseShaderCache:E,programs:l,dispose:M}}function Av(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,c){i.get(r)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function Tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Sp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ep(){let i=[],e=0,t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function r(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,y,b,x){let g=i[e];return g===void 0?(g={id:d.id,object:d,geometry:p,material:f,materialVariant:r(d),groupOrder:y,renderOrder:d.renderOrder,z:b,group:x},i[e]=g):(g.id=d.id,g.object=d,g.geometry=p,g.material=f,g.materialVariant=r(d),g.groupOrder=y,g.renderOrder=d.renderOrder,g.z=b,g.group=x),e++,g}function c(d,p,f,y,b,x,g){g.reversedDepth===!0&&(b=-b);let _=o(d,p,f,y,b,x);f.transmission>0?n.push(_):f.transparent===!0?a.push(_):t.push(_)}function l(d,p,f,y,b,x){let g=o(d,p,f,y,b,x);f.transmission>0?n.unshift(g):f.transparent===!0?a.unshift(g):t.unshift(g)}function h(d,p){t.length>1&&t.sort(d||Tv),n.length>1&&n.sort(p||Sp),a.length>1&&a.sort(p||Sp)}function u(){for(let d=e,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:c,unshift:l,finish:u,sort:h}}function wv(){let i=new WeakMap;function e(n,a){let s=i.get(n),r;return s===void 0?(r=new Ep,i.set(n,[r])):a>=s.length?(r=new Ep,s.push(r)):r=s[a],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new ke};break;case"SpotLight":t={position:new B,direction:new B,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Iv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cv=0;function Nv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Pv(i){let e=new Rv,t=Iv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new B,s=new $e,r=new $e;function o(l){let h=0,u=0,d=0,p=0,f=0,y=0,b=0,x=0,g=0,_=0,v=0,E=0,M=0,m=0,S=0,w=0;l.sort(Nv);for(let R=0,L=l.length;R<L;R++){let U=l[R],F=U.color,P=U.intensity,q=U.distance,G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===la?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=F.r*P,u+=F.g*P,d+=F.b*P;else if(U.isSunLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,z=t.get(U);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[f]=z,n.sunShadowMap[f]=G;let ie=Z.getViewportCount();for(let le=0;le<ie;le++)n.sunShadowMatrix[y+le]=Z.getMatrix(le),n.sunShadowCascade[y+le]=Z._cascadeData[le];y+=ie,f++}n.sun[p]=W,p++}else if(U.isDirectionalLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,z=t.get(U);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,n.directionalShadow[b]=z,n.directionalShadowMap[b]=G,n.directionalShadowMatrix[b]=U.shadow.matrix,E++}n.directional[b]=W,b++}else if(U.isSpotLight){let W=e.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(F).multiplyScalar(P),W.distance=q,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,n.spot[g]=W;let Z=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,Z.updateMatrices(U),U.castShadow&&w++),n.spotLightMatrix[g]=Z.matrix,U.castShadow){let z=t.get(U);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=G,m++}g++}else if(U.isRectAreaLight){let W=e.get(U);W.color.copy(F).multiplyScalar(P),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),n.rectArea[_]=W,_++}else if(U.isPointLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){let Z=U.shadow,z=t.get(U);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,z.shadowCameraNear=Z.camera.near,z.shadowCameraFar=Z.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=U.shadow.matrix,M++}n.point[x]=W,x++}else if(U.isHemisphereLight){let W=e.get(U);W.skyColor.copy(U.color).multiplyScalar(P),W.groundColor.copy(U.groundColor).multiplyScalar(P),n.hemi[v]=W,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==p||T.directionalLength!==b||T.pointLength!==x||T.spotLength!==g||T.rectAreaLength!==_||T.hemiLength!==v||T.numSunShadows!==f||T.numDirectionalShadows!==E||T.numPointShadows!==M||T.numSpotShadows!==m||T.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=b,n.spot.length=g,n.rectArea.length=_,n.point.length=x,n.hemi.length=v,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,T.sunLength=p,T.directionalLength=b,T.pointLength=x,T.spotLength=g,T.rectAreaLength=_,T.hemiLength=v,T.numSunShadows=f,T.numDirectionalShadows=E,T.numPointShadows=M,T.numSpotShadows=m,T.numSpotMaps=S,n.version=Cv++)}function c(l,h){let u=0,d=0,p=0,f=0,y=0,b=0,x=h.matrixWorldInverse;for(let g=0,_=l.length;g<_;g++){let v=l[g];if(v.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),u++}else if(v.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(x),d++}else if(v.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(x),f++}else if(v.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),r.identity(),s.copy(v.matrixWorld),s.premultiply(x),r.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),y++}else if(v.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),p++}else if(v.isHemisphereLight){let E=n.hemi[b];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),b++}}}return{setup:o,setupView:c,state:n}}function Ap(i){let e=new Pv(i),t=[],n=[],a=[];function s(u){h.camera=u,t.length=0,n.length=0,a.length=0}function r(u){u.isLightProbeGrid?a.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),a.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function Lv(i){let e=new WeakMap;function t(a,s=0){let r=e.get(a),o;return r===void 0?(o=new Ap(i),e.set(a,[o])):s>=r.length?(o=new Ap(i),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`,Fv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Ov=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Tp=new $e,co=new B,md=new B;function Bv(i,e,t){let n=new oi,a=new _e,s=new _e,r=new yt,o=new Cs,c=new Sc,l={},h=t.maxTextureSize,u={[ui]:an,[an]:ui,[Lt]:Lt},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Uv,fragmentShader:Dv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new St;f.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Et(f,d),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Va;let x=this.type;this.render=function(M,m,S){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||M.length===0)return;this.type===pf&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Va);let w=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Oi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=x!==this.type;U&&m.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(P=>P.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,P=M.length;F<P;F++){let q=M[F],G=q.shadow;if(G===void 0){Ze("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);let W=G.getFrameExtents();a.multiply(W),s.copy(G.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/W.x),a.x=s.x*W.x,G.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/W.y),a.y=s.y*W.y,G.mapSize.y=s.y));let Z=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Z,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ds){if(q.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new gn(a.x,a.y,{format:la,type:Mn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Ni(a.x,a.y,dn),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=ri,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pt,G.map.depthTexture.magFilter=Pt}else q.isPointLight?(G.map=new ho(a.x),G.map.depthTexture=new Rr(a.x,Zn)):(G.map=new gn(a.x,a.y),G.map.depthTexture=new Ni(a.x,a.y,Zn)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=ri,this.type===Va?(G.map.depthTexture.compareFunction=Z?td:ed,G.map.depthTexture.minFilter=kt,G.map.depthTexture.magFilter=kt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pt,G.map.depthTexture.magFilter=Pt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==a.x||G.map.height!==a.y)&&G.map.setSize(a.x,a.y);let z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,S);let ie=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let le=0;le<z;le++){let Me=G.getCamera(le);if(q.isPointLight){let K=G.camera,ce=G.matrix,be=q.distance||K.far;be!==K.far&&(K.far=be,K.updateProjectionMatrix()),co.setFromMatrixPosition(q.matrixWorld),K.position.copy(co),md.copy(K.position),md.add(Fv[le]),K.up.copy(Ov[le]),K.lookAt(md),K.updateMatrixWorld(),ce.makeTranslation(-co.x,-co.y,-co.z),Tp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Tp,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,le),i.clear();else{le===0&&(i.setRenderTarget(G.map),i.clear());let K=G.getViewport(le);r.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),L.viewport(r)}n=G.getFrustum(le),v(m,S,Me,q,ie,this.type)}G.isPointLightShadow!==!0&&this.type===Ds&&g(G,S),G.needsUpdate=!1}x=this.type,b.needsUpdate=!1,i.setRenderTarget(w,T,R)};function g(M,m){let S=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new gn(a.x,a.y,{format:la,type:Mn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,S,d,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,S,p,y,null)}function _(M,m,S,w){let T=null,R=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?c:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let L=T.uuid,U=m.uuid,F=l[L];F===void 0&&(F={},l[L]=F);let P=F[U];P===void 0&&(P=T.clone(),F[U]=P,m.addEventListener("dispose",E)),T=P}if(T.visible=m.visible,T.wireframe=m.wireframe,w===Ds?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:u[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=S}return T}function v(M,m,S,w,T,R){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Ds)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let F=e.update(M),P=M.material;if(Array.isArray(P)){let q=F.groups;for(let G=0,W=q.length;G<W;G++){let Z=q[G],z=P[Z.materialIndex];if(z&&z.visible){let ie=_(M,z,w,R);M.onBeforeShadow(i,M,m,S,F,ie,Z),i.renderBufferDirect(S,null,F,ie,M,Z),M.onAfterShadow(i,M,m,S,F,ie,Z)}}}else if(P.visible){let q=_(M,P,w,R);M.onBeforeShadow(i,M,m,S,F,q,null),i.renderBufferDirect(S,null,F,q,M,null),M.onAfterShadow(i,M,m,S,F,q,null)}}let U=M.children;for(let F=0,P=U.length;F<P;F++)v(U[F],m,S,w,T,R)}function E(M){M.target.removeEventListener("dispose",E);for(let S in l){let w=l[S],T=M.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function kv(i,e){function t(){let H=!1,ee=new yt,me=null,de=new yt(0,0,0,0);return{setMask:function(Te){me!==Te&&!H&&(i.colorMask(Te,Te,Te,Te),me=Te)},setLocked:function(Te){H=Te},setClear:function(Te,we,Ge,pe,nt){nt===!0&&(Te*=pe,we*=pe,Ge*=pe),ee.set(Te,we,Ge,pe),de.equals(ee)===!1&&(i.clearColor(Te,we,Ge,pe),de.copy(ee))},reset:function(){H=!1,me=null,de.set(-1,0,0,0)}}}function n(){let H=!1,ee=!1,me=null,de=null,Te=null;return{setReversed:function(we){if(ee!==we){let Ge=e.get("EXT_clip_control");we?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ee=we;let pe=Te;Te=null,this.setClear(pe)}},getReversed:function(){return ee},setTest:function(we){we?Ae(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(we){me!==we&&!H&&(i.depthMask(we),me=we)},setFunc:function(we){if(ee&&(we=Zf[we]),de!==we){switch(we){case nc:i.depthFunc(i.NEVER);break;case ic:i.depthFunc(i.ALWAYS);break;case ac:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=we}},setLocked:function(we){H=we},setClear:function(we){Te!==we&&(Te=we,ee&&(we=1-we),i.clearDepth(we))},reset:function(){H=!1,me=null,de=null,Te=null,ee=!1}}}function a(){let H=!1,ee=null,me=null,de=null,Te=null,we=null,Ge=null,pe=null,nt=null;return{setTest:function(We){H||(We?Ae(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(We){ee!==We&&!H&&(i.stencilMask(We),ee=We)},setFunc:function(We,Re,lt){(me!==We||de!==Re||Te!==lt)&&(i.stencilFunc(We,Re,lt),me=We,de=Re,Te=lt)},setOp:function(We,Re,lt){(we!==We||Ge!==Re||pe!==lt)&&(i.stencilOp(We,Re,lt),we=We,Ge=Re,pe=lt)},setLocked:function(We){H=We},setClear:function(We){nt!==We&&(i.clearStencil(We),nt=We)},reset:function(){H=!1,ee=null,me=null,de=null,Te=null,we=null,Ge=null,pe=null,nt=null}}}let s=new t,r=new n,o=new a,c={},l=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],y=null,b=!1,x=null,g=null,_=null,v=null,E=null,M=null,m=null,S=new ke(0,0,0),w=0,T=!1,R=null,L=null,U=null,F=null,P=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,W=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=W>=1):Z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=W>=2);let z=null,ie={},le=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),K=new yt().fromArray(le),ce=new yt().fromArray(Me);function be(H,ee,me,de){let Te=new Uint8Array(4),we=i.createTexture();i.bindTexture(H,we),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<me;Ge++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ee+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return we}let Ce={};Ce[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),r.setFunc(ms),Ee(!1),je(Uh),Ae(i.CULL_FACE),fe(Oi);function Ae(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function Ue(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function ot(H,ee){return H===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ee&&d[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),d[i.DRAW_FRAMEBUFFER]=ee,d[i.READ_FRAMEBUFFER]=ee,!0):d[H]===ee?!1:(i.bindFramebuffer(H,ee),d[H]=ee,!0)}function ze(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),d[H]||null}function He(H,ee){let me=f,de=!1;if(H){me=p.get(ee),me===void 0&&(me=[],p.set(ee,me));let Te=H.textures;if(me.length!==Te.length||me[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Ge=Te.length;we<Ge;we++)me[we]=i.COLOR_ATTACHMENT0+we;me.length=Te.length,de=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,de=!0);de&&i.drawBuffers(me)}function Ye(H){return y!==H?(i.useProgram(H),y=H,!0):!1}let oe={[Ga]:i.FUNC_ADD,[gf]:i.FUNC_SUBTRACT,[bf]:i.FUNC_REVERSE_SUBTRACT};oe[xf]=i.MIN,oe[yf]=i.MAX;let he={[vf]:i.ZERO,[_f]:i.ONE,[Mf]:i.SRC_COLOR,[Bh]:i.SRC_ALPHA,[Rf]:i.SRC_ALPHA_SATURATE,[Tf]:i.DST_COLOR,[Ef]:i.DST_ALPHA,[Sf]:i.ONE_MINUS_SRC_COLOR,[kh]:i.ONE_MINUS_SRC_ALPHA,[wf]:i.ONE_MINUS_DST_COLOR,[Af]:i.ONE_MINUS_DST_ALPHA,[If]:i.CONSTANT_COLOR,[Cf]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Pf]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(H,ee,me,de,Te,we,Ge,pe,nt,We){if(H===Oi){b===!0&&(Ue(i.BLEND),b=!1);return}if(b===!1&&(Ae(i.BLEND),b=!0),H!==mf){if(H!==x||We!==T){if((g!==Ga||E!==Ga)&&(i.blendEquation(i.FUNC_ADD),g=Ga,E=Ga),We)switch(H){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",H);break}else switch(H){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fh:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",H);break}_=null,v=null,M=null,m=null,S.set(0,0,0),w=0,x=H,T=We}return}Te=Te||ee,we=we||me,Ge=Ge||de,(ee!==g||Te!==E)&&(i.blendEquationSeparate(oe[ee],oe[Te]),g=ee,E=Te),(me!==_||de!==v||we!==M||Ge!==m)&&(i.blendFuncSeparate(he[me],he[de],he[we],he[Ge]),_=me,v=de,M=we,m=Ge),(pe.equals(S)===!1||nt!==w)&&(i.blendColor(pe.r,pe.g,pe.b,nt),S.copy(pe),w=nt),x=H,T=!1}function ge(H,ee){H.side===Lt?Ue(i.CULL_FACE):Ae(i.CULL_FACE);let me=H.side===an;ee&&(me=!me),Ee(me),H.blending===Fs&&H.transparent===!1?fe(Oi):fe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),s.setMask(H.colorWrite);let de=H.stencilWrite;o.setTest(de),de&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ke(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(H){R!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),R=H)}function je(H){H!==uf?(Ae(i.CULL_FACE),H!==L&&(H===Uh?i.cullFace(i.BACK):H===ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),L=H}function Ne(H){H!==U&&(G&&i.lineWidth(H),U=H)}function Ke(H,ee,me){H?(Ae(i.POLYGON_OFFSET_FILL),(F!==ee||P!==me)&&(F=ee,P=me,r.getReversed()&&(ee=-ee,me=-me),i.polygonOffset(ee,me))):Ue(i.POLYGON_OFFSET_FILL)}function rt(H){H?Ae(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function te(H){H===void 0&&(H=i.TEXTURE0+q-1),z!==H&&(i.activeTexture(H),z=H)}function O(H,ee,me){me===void 0&&(z===null?me=i.TEXTURE0+q-1:me=z);let de=ie[me];de===void 0&&(de={type:void 0,texture:void 0},ie[me]=de),(de.type!==H||de.texture!==ee)&&(z!==me&&(i.activeTexture(me),z=me),i.bindTexture(H,ee||Ce[H]),de.type=H,de.texture=ee)}function ne(){let H=ie[z];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function De(){try{i.compressedTexImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function se(){try{i.texSubImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function it(){try{i.texSubImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function I(){try{i.texStorage2D(...arguments)}catch(H){st("WebGLState:",H)}}function A(){try{i.texStorage3D(...arguments)}catch(H){st("WebGLState:",H)}}function X(){try{i.texImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function D(){try{i.texImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function j(H){return u[H]!==void 0?u[H]:i.getParameter(H)}function $(H,ee){u[H]!==ee&&(i.pixelStorei(H,ee),u[H]=ee)}function ue(H){K.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),K.copy(H))}function Q(H){ce.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ce.copy(H))}function re(H,ee){let me=l.get(ee);me===void 0&&(me=new WeakMap,l.set(ee,me));let de=me.get(H);de===void 0&&(de=i.getUniformBlockIndex(ee,H.name),i.uniformBlockBinding(ee,de,de),me.set(H,de))}function ye(H,ee,me){let Te=l.get(ee).get(H);c[Te]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,me),c[Te]=me)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,ie={},d={},c={},p=new WeakMap,f=[],y=null,b=!1,x=null,g=null,_=null,v=null,E=null,M=null,m=null,S=new ke(0,0,0),w=0,T=!1,R=null,L=null,U=null,F=null,P=null,K.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Ae,disable:Ue,bindFramebuffer:ot,getBoundFramebuffer:ze,drawBuffers:He,useProgram:Ye,setBlending:fe,setMaterial:ge,setFlipSided:Ee,setCullFace:je,setLineWidth:Ne,setPolygonOffset:Ke,setScissorTest:rt,activeTexture:te,bindTexture:O,unbindTexture:ne,compressedTexImage2D:De,compressedTexImage3D:Pe,texImage2D:X,texImage3D:D,pixelStorei:$,getParameter:j,updateUBOMapping:re,uniformBlockBinding:ye,texStorage2D:I,texStorage3D:A,texSubImage2D:se,texSubImage3D:it,compressedTexSubImage2D:k,compressedTexSubImage3D:ae,scissor:ue,viewport:Q,reset:Fe}}function zv(i,e,t,n,a,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,y=new FinalizationRegistry(I=>f.delete(I)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,A){return b?new OffscreenCanvas(I,A):xs("canvas")}function g(I,A,X){let D=1,j=ae(I);if((j.width>X||j.height>X)&&(D=X/Math.max(j.width,j.height)),D<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(D*j.width),ue=Math.floor(D*j.height);d===void 0&&(d=x($,ue));let Q=A?x($,ue):d;return Q.width=$,Q.height=ue,Q.getContext("2d").drawImage(I,0,0,$,ue),Ze("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+ue+")."),Q}else return"data"in I&&Ze("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function _(I){return I.type===dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,A,X,D,j,$=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ue;D&&(ue=e.get("EXT_texture_norm16"),ue||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=A;if(A===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8),X===i.UNSIGNED_SHORT&&ue&&(Q=ue.R16_EXT),X===i.SHORT&&ue&&(Q=ue.R16_SNORM_EXT)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),A===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8),X===i.UNSIGNED_SHORT&&ue&&(Q=ue.RG16_EXT),X===i.SHORT&&ue&&(Q=ue.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),A===i.RGB&&(X===i.UNSIGNED_SHORT&&ue&&(Q=ue.RGB16_EXT),X===i.SHORT&&ue&&(Q=ue.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),A===i.RGBA){let re=$?gr:gt.getTransfer(j);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=re===Rt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ue&&(Q=ue.RGBA16_EXT),X===i.SHORT&&ue&&(Q=ue.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function m(I,A){let X;return I?A===null||A===Zn||A===Wa?X=i.DEPTH24_STENCIL8:A===dn?X=i.DEPTH32F_STENCIL8:A===Bs&&(X=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zn||A===Wa?X=i.DEPTH_COMPONENT24:A===dn?X=i.DEPTH_COMPONENT32F:A===Bs&&(X=i.DEPTH_COMPONENT16),X}function S(I,A){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pt&&I.minFilter!==kt?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=new WeakRef(I);n.get(I).__ref=A,f.add(A),y.register(I,A,A)}function T(I){let A=n.get(I).__ref;A!==void 0&&(f.delete(A),y.unregister(A))}function R(I){U(I.target)}function L(I){F(I.target)}function U(I){I.removeEventListener("dispose",R),T(I),q(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function F(I){I.removeEventListener("dispose",L),T(I),W(I)}function P(){for(let I of f){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?F(A):U(A))}f.clear(),u.clear()}function q(I){let A=n.get(I);if(A.__webglInit===void 0)return;let X=I.source,D=p.get(X);if(D){let j=D[A.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(I),Object.keys(D).length===0&&p.delete(X)}n.remove(I)}function G(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let X=I.source,D=p.get(X);delete D[A.__cacheKey],r.memory.textures--}function W(I){let A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&U(X),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let $=0;$<A.__webglFramebuffer[j].length;$++)i.deleteFramebuffer(A.__webglFramebuffer[j][$]);else i.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)i.deleteFramebuffer(A.__webglFramebuffer[j]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let D=I.textures;for(let j=0,$=D.length;j<$;j++){let ue=n.get(D[j]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),r.memory.textures--),n.remove(D[j])}n.remove(I)}let Z=0;function z(){Z=0}function ie(){return Z}function le(I){Z=I}function Me(){let I=Z;return I>=a.maxTextures&&Ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+a.maxTextures),Z+=1,I}function K(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ce(I,A){let X=n.get(I);if(I.isVideoTexture&&it(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let D=I.image;if(D===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(X,I,A);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function be(I,A){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){fe(X,I,A);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function Ce(I,A){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){fe(X,I,A);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function Ae(I,A){let X=n.get(I);if(I.version>0&&X.__version!==I.version){ge(X,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}let Ue={[Qi]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[gs]:i.MIRRORED_REPEAT},ot={[Pt]:i.NEAREST,[Os]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[Uc]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},ze={[Gf]:i.NEVER,[nd]:i.ALWAYS,[Wf]:i.LESS,[ed]:i.LEQUAL,[jf]:i.EQUAL,[td]:i.GEQUAL,[Xf]:i.GREATER,[qf]:i.NOTEQUAL};function He(I,A){let X=A.magFilter,D=A.minFilter;if(A.type===dn&&A.format!==ri&&A.format!==mi&&e.has("OES_texture_float_linear")===!1&&((X!==Pt||D!==Pt&&D!==Os)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Pt,D=D!==Pt&&D!==kt&&A.mipmaps.length>0?Os:Pt),i.texParameteri(I,i.TEXTURE_WRAP_S,Ue[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ue[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ue[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ot[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ot[D]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ze[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pt||A.minFilter!==$r&&A.minFilter!==pi||A.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ye(I,A){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",R),w(A));let D=A.source,j=p.get(D);j===void 0&&(j={},p.set(D,j));let $=K(A);if($!==I.__cacheKey){j[$]===void 0&&(j[$]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,X=!0),j[$].usedTimes++;let ue=j[I.__cacheKey];ue!==void 0&&(j[I.__cacheKey].usedTimes--,ue.usedTimes===0&&G(A)),I.__cacheKey=$,I.__webglTexture=j[$].texture}return X}function oe(I,A,X){return Math.floor(Math.floor(I/X)/A)}function he(I,A,X,D){let $=I.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,X,D,A.data);else{$.sort((Fe,H)=>Fe.start-H.start);let ue=0;for(let Fe=1;Fe<$.length;Fe++){let H=$[ue],ee=$[Fe],me=H.start+H.count,de=oe(ee.start,A.width,4),Te=oe(H.start,A.width,4);ee.start<=me+1&&de===Te&&oe(ee.start+ee.count-1,A.width,4)===de?H.count=Math.max(H.count,ee.start+ee.count-H.start):(++ue,$[ue]=ee)}$.length=ue+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Fe=0,H=$.length;Fe<H;Fe++){let ee=$[Fe],me=Math.floor(ee.start/4),de=Math.ceil(ee.count/4),Te=me%A.width,we=Math.floor(me/A.width),Ge=de,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,Te,we,Ge,pe,X,D,A.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function fe(I,A,X){let D=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(D=i.TEXTURE_3D);let j=Ye(I,A),$=A.source;t.bindTexture(D,I.__webglTexture,i.TEXTURE0+X);let ue=n.get($);if($.version!==ue.__version||j===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let pe=gt.getPrimaries(gt.workingColorSpace),nt=A.colorSpace===ki?null:gt.getPrimaries(A.colorSpace),We=A.colorSpace===ki||pe===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let re=g(A.image,!1,a.maxTextureSize);re=k(A,re);let ye=s.convert(A.format,A.colorSpace),Fe=s.convert(A.type),H=M(A.internalFormat,ye,Fe,A.normalized,A.colorSpace,A.isVideoTexture);He(D,A);let ee,me=A.mipmaps,de=A.isVideoTexture!==!0,Te=ue.__version===void 0||j===!0,we=$.dataReady,Ge=S(A,re);if(A.isDepthTexture)H=m(A.format===mi,A.type),Te&&(de?t.texStorage2D(i.TEXTURE_2D,1,H,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,H,re.width,re.height,0,ye,Fe,null));else if(A.isDataTexture)if(me.length>0){de&&Te&&t.texStorage2D(i.TEXTURE_2D,Ge,H,me[0].width,me[0].height);for(let pe=0,nt=me.length;pe<nt;pe++)ee=me[pe],de?we&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,ye,Fe,ee.data):t.texImage2D(i.TEXTURE_2D,pe,H,ee.width,ee.height,0,ye,Fe,ee.data);A.generateMipmaps=!1}else de?(Te&&t.texStorage2D(i.TEXTURE_2D,Ge,H,re.width,re.height),we&&he(A,re,ye,Fe)):t.texImage2D(i.TEXTURE_2D,0,H,re.width,re.height,0,ye,Fe,re.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){de&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,H,me[0].width,me[0].height,re.depth);for(let pe=0,nt=me.length;pe<nt;pe++)if(ee=me[pe],A.format!==zn)if(ye!==null)if(de){if(we)if(A.layerUpdates.size>0){let We=fd(ee.width,ee.height,A.format,A.type);for(let Re of A.layerUpdates){let lt=ee.data.subarray(Re*We/ee.data.BYTES_PER_ELEMENT,(Re+1)*We/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Re,ee.width,ee.height,1,ye,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,re.depth,ye,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,H,ee.width,ee.height,re.depth,0,ee.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,re.depth,ye,Fe,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,H,ee.width,ee.height,re.depth,0,ye,Fe,ee.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{de&&Te&&t.texStorage2D(i.TEXTURE_2D,Ge,H,me[0].width,me[0].height);for(let pe=0,nt=me.length;pe<nt;pe++)ee=me[pe],A.format!==zn?ye!==null?de?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,ye,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,H,ee.width,ee.height,0,ee.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?we&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,ye,Fe,ee.data):t.texImage2D(i.TEXTURE_2D,pe,H,ee.width,ee.height,0,ye,Fe,ee.data)}else if(A.isDataArrayTexture)if(de){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,H,re.width,re.height,re.depth),we)if(A.layerUpdates.size>0){let pe=fd(re.width,re.height,A.format,A.type);for(let nt of A.layerUpdates){let We=re.data.subarray(nt*pe/re.data.BYTES_PER_ELEMENT,(nt+1)*pe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,re.width,re.height,1,ye,Fe,We)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Fe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,H,re.width,re.height,re.depth,0,ye,Fe,re.data);else if(A.isData3DTexture)de?(Te&&t.texStorage3D(i.TEXTURE_3D,Ge,H,re.width,re.height,re.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Fe,re.data)):t.texImage3D(i.TEXTURE_3D,0,H,re.width,re.height,re.depth,0,ye,Fe,re.data);else if(A.isFramebufferTexture){if(Te)if(de)t.texStorage2D(i.TEXTURE_2D,Ge,H,re.width,re.height);else{let pe=re.width,nt=re.height;for(let We=0;We<Ge;We++)t.texImage2D(i.TEXTURE_2D,We,H,pe,nt,0,ye,Fe,null),pe>>=1,nt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==pe){pe.appendChild(re),u.add(A),pe.onpaint=lt=>{let ft=lt.changedElements;for(let en of u)ft.includes(en.image)&&(en.needsUpdate=!0)},pe.requestPaint();return}let nt;try{nt=pe.getElementImageDefaultSize(re)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;pe.requestPaint();return}let We=Math.ceil(nt.width),Re=Math.ceil(nt.height);if(We===0||Re===0)return;(Te||I.__width!==We||I.__height!==Re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,We,Re,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=We,I.__height=Re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:We,height:Re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(de&&Te){let pe=ae(me[0]);t.texStorage2D(i.TEXTURE_2D,Ge,H,pe.width,pe.height)}for(let pe=0,nt=me.length;pe<nt;pe++)ee=me[pe],de?we&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ye,Fe,ee):t.texImage2D(i.TEXTURE_2D,pe,H,ye,Fe,ee);A.generateMipmaps=!1}else if(de){if(Te){let pe=ae(re);t.texStorage2D(i.TEXTURE_2D,Ge,H,pe.width,pe.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Fe,re)}else t.texImage2D(i.TEXTURE_2D,0,H,ye,Fe,re);_(A)&&A.mipmapsAutoUpdate===!0&&v(D),ue.__version=$.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ge(I,A,X){if(A.image.length!==6)return;let D=Ye(I,A),j=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let $=n.get(j);if(j.version!==$.__version||D===!0){t.activeTexture(i.TEXTURE0+X);let ue=gt.getPrimaries(gt.workingColorSpace),Q=A.colorSpace===ki?null:gt.getPrimaries(A.colorSpace),re=A.colorSpace===ki||ue===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ye=A.isCompressedTexture||A.image[0].isCompressedTexture,Fe=A.image[0]&&A.image[0].isDataTexture,H=[];for(let Re=0;Re<6;Re++)!ye&&!Fe?H[Re]=g(A.image[Re],!0,a.maxCubemapSize):H[Re]=Fe?A.image[Re].image:A.image[Re],H[Re]=k(A,H[Re]);let ee=H[0],me=s.convert(A.format,A.colorSpace),de=s.convert(A.type),Te=M(A.internalFormat,me,de,A.normalized,A.colorSpace),we=A.isVideoTexture!==!0,Ge=$.__version===void 0||D===!0,pe=j.dataReady,nt=S(A,ee);He(i.TEXTURE_CUBE_MAP,A);let We;if(A.isDepthTexture){if(Te=m(A.format===mi,A.type),Ge)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,ee.width,ee.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,ee.width,ee.height,0,me,de,null)}else if(ye){we&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Te,ee.width,ee.height);for(let Re=0;Re<6;Re++){We=H[Re].mipmaps;for(let lt=0;lt<We.length;lt++){let ft=We[lt];A.format!==zn?me!==null?we?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt,0,0,ft.width,ft.height,me,ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt,Te,ft.width,ft.height,0,ft.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt,0,0,ft.width,ft.height,me,de,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt,Te,ft.width,ft.height,0,me,de,ft.data)}}}else{if(We=A.mipmaps,we&&Ge){We.length>0&&nt++;let Re=ae(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Te,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Fe){we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,H[Re].width,H[Re].height,me,de,H[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,H[Re].width,H[Re].height,0,me,de,H[Re].data);for(let lt=0;lt<We.length;lt++){let en=We[lt].image[Re].image;we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt+1,0,0,en.width,en.height,me,de,en.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt+1,Te,en.width,en.height,0,me,de,en.data)}}else{we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,me,de,H[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,me,de,H[Re]);for(let lt=0;lt<We.length;lt++){let ft=We[lt];we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt+1,0,0,me,de,ft.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt+1,Te,me,de,ft.image[Re])}}}_(A)&&A.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),$.__version=j.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ee(I,A,X,D,j,$){let ue=s.convert(X.format,X.colorSpace),Q=s.convert(X.type),re=M(X.internalFormat,ue,Q,X.normalized,X.colorSpace),ye=n.get(A),Fe=n.get(X);if(Fe.__renderTarget=A,!ye.__hasExternalTextures){let H=Math.max(1,A.width>>$),ee=Math.max(1,A.height>>$);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,$,re,H,ee,A.depth,0,ue,Q,null):t.texImage2D(j,$,re,H,ee,0,ue,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,j,Fe.__webglTexture,0,Pe(A)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,j,Fe.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(I,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let D=A.depthTexture,j=D&&D.isDepthTexture?D.type:null,$=m(A.stencilBuffer,j),ue=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(A),$,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(A),$,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,$,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,I)}else{let D=A.textures;for(let j=0;j<D.length;j++){let $=D[j],ue=s.convert($.format,$.colorSpace),Q=s.convert($.type),re=M($.internalFormat,ue,Q,$.normalized,$.colorSpace);se(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(A),re,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(A),re,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,re,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(I,A,X){let D=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(A.depthTexture);j.__renderTarget=A;let $=D?A.depthTexture.image[0]:A.depthTexture.image;(!j.__webglTexture||$.width!==A.width||$.height!==A.height)&&($.width=A.width,$.height=A.height,A.depthTexture.needsUpdate=!0),D?Ae(A.depthTexture,0):ce(A.depthTexture,0);let ue=j.__webglTexture,Q=Pe(A),re=D?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ye=A.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ri)se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,ue,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,ue,0);else if(A.depthTexture.format===mi)se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,ue,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(I){let A=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let D=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),D){let j=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,D.removeEventListener("dispose",j)};D.addEventListener("dispose",j),A.__depthDisposeCallback=j}A.__boundDepthTexture=D}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let D=0;D<6;D++)Ne(A.__webglFramebuffer[D],I,D);else I.texture.mipmaps.length>0?Ne(A.__webglFramebuffer[0],I,0):Ne(A.__webglFramebuffer,I,0);else if(X){A.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[D]),A.__webglDepthbuffer[D]===void 0)A.__webglDepthbuffer[D]=i.createRenderbuffer(),je(A.__webglDepthbuffer[D],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,$)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),je(A.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(I,A,X){let D=n.get(I);A!==void 0&&Ee(D.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ke(I)}function te(I){let A=I.texture,X=n.get(I),D=n.get(A);I.addEventListener("dispose",L),w(I);let j=I.textures,$=I.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=A.version,r.memory.textures++),$){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let re=0;re<A.mipmaps.length;re++)X.__webglFramebuffer[Q][re]=i.createFramebuffer()}else X.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<A.mipmaps.length;Q++)X.__webglFramebuffer[Q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ue)for(let Q=0,re=j.length;Q<re;Q++){let ye=n.get(j[Q]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&se(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<j.length;Q++){let re=j[Q];X.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let ye=s.convert(re.format,re.colorSpace),Fe=s.convert(re.type),H=M(re.internalFormat,ye,Fe,re.normalized,re.colorSpace,I.isXRRenderTarget===!0),ee=Pe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,H,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),je(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),He(i.TEXTURE_CUBE_MAP,A);for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0)for(let re=0;re<A.mipmaps.length;re++)Ee(X.__webglFramebuffer[Q][re],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,re);else Ee(X.__webglFramebuffer[Q],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);_(A)?v(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Q=0,re=j.length;Q<re;Q++){let ye=j[Q],Fe=n.get(ye),H=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(H=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,Fe.__webglTexture),He(H,ye),Ee(X.__webglFramebuffer,I,ye,i.COLOR_ATTACHMENT0+Q,H,0),_(ye)&&v(H)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,D.__webglTexture),He(Q,A),A.mipmaps.length>0)for(let re=0;re<A.mipmaps.length;re++)Ee(X.__webglFramebuffer[re],I,A,i.COLOR_ATTACHMENT0,Q,re);else Ee(X.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,Q,0);_(A)?v(Q):A.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ke(I)}function O(I){let A=I.textures;for(let X=0,D=A.length;X<D;X++){let j=A[X];if(_(j)&&j.mipmapsAutoUpdate===!0){let $=E(I),ue=n.get(j).__webglTexture;t.bindTexture($,ue),v($),t.unbindTexture()}}}let ne=[];function De(I){if(I.samples>0){if(se(I)===!1){let A=I.textures,X=I.width,D=I.height,j=i.COLOR_BUFFER_BIT,$=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(I),Q=A.length>1;if(Q)for(let ye=0;ye<A.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ye=0;ye<A.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ye]);let Fe=n.get(A[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,X,D,0,0,X,D,j,i.NEAREST),c===!0&&(ne.length=0,ne.push(i.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ne.push($),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ye=0;ye<A.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ye]);let Fe=n.get(A[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Pe(I){return Math.min(a.maxSamples,I.samples)}function se(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function it(I){let A=r.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function k(I,A){let X=I.colorSpace,D=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==mn&&X!==ki&&(gt.getTransfer(X)===Rt?(D!==zn||j!==_n)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",X)),A}function ae(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Me,this.resetTextureUnits=z,this.getTextureUnits=ie,this.setTextureUnits=le,this.setTexture2D=ce,this.setTexture2DArray=be,this.setTexture3D=Ce,this.setTextureCube=Ae,this.rebindTextures=rt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=se,this.dispose=P}function Hv(i,e){function t(n,a=ki){let s,r=gt.getTransfer(a);if(n===_n)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===$h)return i.RGB;if(n===zn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===ks)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===la)return i.RG;if(n===kc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===Qr||n===eo||n===to||n===no)if(r===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Qr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Qr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Vc||n===Gc||n===Wc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Hc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Xc||n===qc||n===Yc||n===Kc||n===io||n===Jc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===jc||n===Xc)return r===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qc)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yc)return s.COMPRESSED_R11_EAC;if(n===Kc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===io)return s.COMPRESSED_RG11_EAC;if(n===Jc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zc||n===$c||n===Qc||n===el||n===tl||n===nl||n===il||n===al||n===sl||n===rl||n===ol||n===cl||n===ll||n===hl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Zc)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$c)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return r===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===ul||n===fl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===dl)return r===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===ao||n===gl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===pl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`,Sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:Vv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends Yn{constructor(e,t){super();let n=this,a=null,s=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,f=null,y=typeof XRWebGLBinding<"u",b=new Sd,x={},g=t.getContextAttributes(),_=null,v=null,E=[],M=[],m=new _e,S=null,w=null,T=new Ht;T.viewport=new yt;let R=new Ht;R.viewport=new yt;let L=[T,R],U=new Cc,F=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=E[K];return ce===void 0&&(ce=new vs,E[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=E[K];return ce===void 0&&(ce=new vs,E[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=E[K];return ce===void 0&&(ce=new vs,E[K]=ce),ce.getHandSpace()};function q(K){let ce=M.indexOf(K.inputSource);if(ce===-1)return;let be=E[ce];be!==void 0&&(be.update(K.inputSource,K.frame,l||r),be.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){a.removeEventListener("select",q),a.removeEventListener("selectstart",q),a.removeEventListener("selectend",q),a.removeEventListener("squeeze",q),a.removeEventListener("squeezestart",q),a.removeEventListener("squeezeend",q),a.removeEventListener("end",G),a.removeEventListener("inputsourceschange",W);for(let K=0;K<E.length;K++){let ce=M[K];ce!==null&&(M[K]=null,E[K].disconnect(ce))}F=null,P=null,b.reset();for(let K in x)delete x[K];if(e.setRenderTarget(_),p=null,d=null,u=null,a=null,v=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),w!==null){let K=w.camera;K.fov=w.fov,K.zoom=w.zoom,K.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(a,t)),u},this.getFrame=function(){return f},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(_=e.getRenderTarget(),a.addEventListener("select",q),a.addEventListener("selectstart",q),a.addEventListener("selectend",q),a.addEventListener("squeeze",q),a.addEventListener("squeezestart",q),a.addEventListener("squeezeend",q),a.addEventListener("end",G),a.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ce=null,Ae=null;g.depth&&(Ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=g.stencil?mi:ri,Ce=g.stencil?Wa:Zn);let Ue={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ue),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new gn(d.textureWidth,d.textureHeight,{format:zn,type:_n,depthTexture:new Ni(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,be),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new gn(p.framebufferWidth,p.framebufferHeight,{format:zn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await a.requestReferenceSpace(o),Me.setContext(a),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function W(K){for(let ce=0;ce<K.removed.length;ce++){let be=K.removed[ce],Ce=M.indexOf(be);Ce>=0&&(M[Ce]=null,E[Ce].disconnect(be))}for(let ce=0;ce<K.added.length;ce++){let be=K.added[ce],Ce=M.indexOf(be);if(Ce===-1){for(let Ue=0;Ue<E.length;Ue++)if(Ue>=M.length){M.push(be),Ce=Ue;break}else if(M[Ue]===null){M[Ue]=be,Ce=Ue;break}if(Ce===-1)break}let Ae=E[Ce];Ae&&Ae.connect(be)}}function Z(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;let ce=K.near,be=K.far;b.texture!==null&&(b.depthNear>0&&(ce=b.depthNear),b.depthFar>0&&(be=b.depthFar)),U.near=R.near=T.near=ce,U.far=R.far=T.far=be,(F!==U.near||P!==U.far)&&(a.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,P=U.far),U.layers.mask=K.layers.mask|6,T.layers.mask=U.layers.mask&-5,R.layers.mask=U.layers.mask&-3;let Ce=K.parent,Ae=U.cameras;Z(U,Ce);for(let Ue=0;Ue<Ae.length;Ue++)Z(Ae[Ue],Ce);U.projectionMatrix.copy(T.projectionMatrix),U.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&K.isPerspectiveCamera&&(w={camera:K,fov:K.fov,zoom:K.zoom}),z(K,U,Ce)};function z(K,ce,be){be===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(be.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ia*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(U)},this.getCameraTexture=function(K){return x[K]};let ie=null;function le(K,ce){if(h=ce.getViewerPose(l||r),f=ce,h!==null){let be=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ce=!1;be.length!==U.cameras.length&&(U.cameras.length=0,Ce=!0);for(let ze=0;ze<be.length;ze++){let He=be[ze],Ye=null;if(p!==null)Ye=p.getViewport(He);else{let he=u.getViewSubImage(d,He);Ye=he.viewport,ze===0&&(e.setRenderTargetTextures(v,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(v))}let oe=L[ze];oe===void 0&&(oe=new Ht,oe.layers.enable(ze),oe.viewport=new yt,L[ze]=oe),oe.matrix.fromArray(He.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(He.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),ze===0&&(U.matrix.copy(oe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ce===!0&&U.cameras.push(oe)}let Ae=a.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let ze=u.getDepthInformation(be[0]);ze&&ze.isValid&&ze.texture&&b.init(ze,a.renderState)}if(Ae&&Ae.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let ze=0;ze<be.length;ze++){let He=be[ze].camera;if(He){let Ye=x[He];Ye||(Ye=new Ir,x[He]=Ye);let oe=u.getCameraImage(He);Ye.sourceTexture=oe}}}}for(let be=0;be<E.length;be++){let Ce=M[be],Ae=E[be];Ce!==null&&Ae!==void 0&&Ae.update(Ce,ce,l||r)}ie&&ie(K,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),f=null}let Me=new wp;Me.setAnimationLoop(le),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},Wv=new $e,Op=new ht;Op.set(-1,0,0,0,1,0,0,0,1);function jv(i,e){function t(b,x){b.matrixAutoUpdate===!0&&b.updateMatrix(),x.value.copy(b.matrix)}function n(b,x){x.color.getRGB(b.fogColor.value,hd(i)),x.isFog?(b.fogNear.value=x.near,b.fogFar.value=x.far):x.isFogExp2&&(b.fogDensity.value=x.density)}function a(b,x,g,_,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(b,x):x.isMeshLambertMaterial?(s(b,x),x.envMap&&(b.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(b,x),u(b,x)):x.isMeshPhongMaterial?(s(b,x),h(b,x),x.envMap&&(b.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(b,x),d(b,x),x.isMeshPhysicalMaterial&&p(b,x,v)):x.isMeshMatcapMaterial?(s(b,x),f(b,x)):x.isMeshDepthMaterial?s(b,x):x.isMeshDistanceMaterial?(s(b,x),y(b,x)):x.isMeshNormalMaterial?s(b,x):x.isLineBasicMaterial?(r(b,x),x.isLineDashedMaterial&&o(b,x)):x.isPointsMaterial?c(b,x,g,_):x.isSpriteMaterial?l(b,x):x.isShadowMaterial?(b.color.value.copy(x.color),b.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(b,x){b.opacity.value=x.opacity,x.color&&b.diffuse.value.copy(x.color),x.emissive&&b.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(b.map.value=x.map,t(x.map,b.mapTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,t(x.alphaMap,b.alphaMapTransform)),x.bumpMap&&(b.bumpMap.value=x.bumpMap,t(x.bumpMap,b.bumpMapTransform),b.bumpScale.value=x.bumpScale,x.side===an&&(b.bumpScale.value*=-1)),x.normalMap&&(b.normalMap.value=x.normalMap,t(x.normalMap,b.normalMapTransform),b.normalScale.value.copy(x.normalScale),x.side===an&&b.normalScale.value.negate()),x.displacementMap&&(b.displacementMap.value=x.displacementMap,t(x.displacementMap,b.displacementMapTransform),b.displacementScale.value=x.displacementScale,b.displacementBias.value=x.displacementBias),x.emissiveMap&&(b.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,b.emissiveMapTransform)),x.specularMap&&(b.specularMap.value=x.specularMap,t(x.specularMap,b.specularMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest);let g=e.get(x),_=g.envMap,v=g.envMapRotation;_&&(b.envMap.value=_,b.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(Op),b.reflectivity.value=x.reflectivity,b.ior.value=x.ior,b.refractionRatio.value=x.refractionRatio),x.lightMap&&(b.lightMap.value=x.lightMap,b.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,b.lightMapTransform)),x.aoMap&&(b.aoMap.value=x.aoMap,b.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,b.aoMapTransform))}function r(b,x){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,x.map&&(b.map.value=x.map,t(x.map,b.mapTransform))}function o(b,x){b.dashSize.value=x.dashSize,b.totalSize.value=x.dashSize+x.gapSize,b.scale.value=x.scale}function c(b,x,g,_){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,b.size.value=x.size*g,b.scale.value=_*.5,x.map&&(b.map.value=x.map,t(x.map,b.uvTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,t(x.alphaMap,b.alphaMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest)}function l(b,x){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,b.rotation.value=x.rotation,x.map&&(b.map.value=x.map,t(x.map,b.mapTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,t(x.alphaMap,b.alphaMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest)}function h(b,x){b.specular.value.copy(x.specular),b.shininess.value=Math.max(x.shininess,1e-4)}function u(b,x){x.gradientMap&&(b.gradientMap.value=x.gradientMap)}function d(b,x){b.metalness.value=x.metalness,x.metalnessMap&&(b.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,b.metalnessMapTransform)),b.roughness.value=x.roughness,x.roughnessMap&&(b.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,b.roughnessMapTransform)),x.envMap&&(b.envMapIntensity.value=x.envMapIntensity)}function p(b,x,g){b.ior.value=x.ior,x.diffuseRoughness>0&&(b.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),x.sheen>0&&(b.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),b.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(b.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,b.sheenColorMapTransform)),x.sheenRoughnessMap&&(b.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,b.sheenRoughnessMapTransform))),x.clearcoat>0&&(b.clearcoat.value=x.clearcoat,b.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(b.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,b.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(b.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===an&&b.clearcoatNormalScale.value.negate())),x.dispersion>0&&(b.dispersion.value=x.dispersion),x.retroreflectivity>0&&(b.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(b.iridescence.value=x.iridescence,b.iridescenceIOR.value=x.iridescenceIOR,b.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(b.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,b.iridescenceMapTransform)),x.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),x.transmission>0&&(b.transmission.value=x.transmission,b.transmissionSamplerMap.value=g.texture,b.transmissionSamplerSize.value.set(g.width,g.height),x.transmissionMap&&(b.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,b.transmissionMapTransform)),b.thickness.value=x.thickness,x.thicknessMap&&(b.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=x.attenuationDistance,b.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(b.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(b.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=x.specularIntensity,b.specularColor.value.copy(x.specularColor),x.specularColorMap&&(b.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,b.specularColorMapTransform)),x.specularIntensityMap&&(b.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,b.specularIntensityMapTransform))}function f(b,x){x.matcap&&(b.matcap.value=x.matcap)}function y(b,x){let g=e.get(x).light;b.referencePosition.value.setFromMatrixPosition(g.matrixWorld),b.nearDistance.value=g.shadow.camera.near,b.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Xv(i,e,t,n){let a={},s={};function r(g,_){let v=_.program;n.uniformBlockBinding(g,v,a[g.id])}function o(g,_){let v=a[g.id];v===void 0&&(f(g),v=c(g),a[g.id]=v,g.addEventListener("dispose",b));let E=_.program;n.updateUBOMapping(g,E);let M=e.render.frame;s[g.id]!==M&&(l(g),s[g.id]=M)}function c(g){let _=i.createBuffer(),v=g.__size,E=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(g){let _=a[g.id],v=g.uniforms,E=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,m=v.length;M<m;M++){let S=v[M];if(Array.isArray(S))for(let w=0,T=S.length;w<T;w++)h(S[w],M,w,E);else h(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(g,_,v,E){if(d(g,_,v,E)===!0){let M=g.__offset,m=g.value;if(Array.isArray(m)){let S=0;for(let w=0;w<m.length;w++){let T=m[w],R=y(T,!0);u(T,g.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,g.__data)}}function u(g,_,v){typeof g=="number"||typeof g=="boolean"?_[v]=g:g.isMatrix3?(_[v]=g.elements[0],_[v+1]=g.elements[1],_[v+2]=g.elements[2],_[v+3]=0,_[v+4]=g.elements[3],_[v+5]=g.elements[4],_[v+6]=g.elements[5],_[v+7]=0,_[v+8]=g.elements[6],_[v+9]=g.elements[7],_[v+10]=g.elements[8],_[v+11]=0):ArrayBuffer.isView(g)?_.set(g.subarray(0,_.length-v),v):g.toArray(_,v)}function d(g,_,v,E){let M=g.value,m=_+"_"+v;if(Array.isArray(M)){E[m]===void 0&&(E[m]=[]);let S=E[m],w=!1;for(let T=0;T<M.length;T++)p(M[T],S,T)===!0&&(w=!0);return w}return p(M,E,m)}function p(g,_,v){if(_[v]===void 0)return typeof g=="number"||typeof g=="boolean"?_[v]=g:ArrayBuffer.isView(g)?_[v]=g.slice():_[v]=g.clone(),!0;{let E=_[v];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return _[v]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function f(g){let _=g.uniforms,v=0,E=16;for(let m=0,S=_.length;m<S;m++){let w=Array.isArray(_[m])?_[m]:[_[m]];for(let T=0,R=w.length;T<R;T++){let L=w[T],U=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(_[m])||Array.isArray(L.value),P=v;for(let G=0,W=U.length;G<W;G++){let Z=U[G],z=y(Z,F),ie=v%E,le=ie%z.boundary,Me=ie+le;v+=le,Me!==0&&E-Me<z.storage&&(v+=E-Me),G===0&&(P=v),v+=z.storage}let q=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new q((v-P)/Float32Array.BYTES_PER_ELEMENT),L.__offset=P}}let M=v%E;return M>0&&(v+=E-M),g.__size=v,g.__cache={},this}function y(g,_){let v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=16,v.storage=48):g.isMatrix4?(v.boundary=16,v.storage=64):g.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(v.boundary=16,v.storage=g.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",g),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function b(g){let _=g.target;_.removeEventListener("dispose",b),i.deleteBuffer(a[_.id]),delete a[_.id],delete s[_.id]}function x(){for(let g in a)i.deleteBuffer(a[g]);a={},s={}}return{bind:r,update:o,dispose:x}}var qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function Yv(){return gi===null&&(gi=new ta(qv,16,16,la,Mn),gi.name="DFG_LUT",gi.minFilter=kt,gi.magFilter=kt,gi.wrapS=Fn,gi.wrapT=Fn,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Sl=class{constructor(e={}){let{canvas:t=Yf(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=_n}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let y=p,b=new Set([zc,kc,Bc]),x=new Set([_n,Zn,Bs,Wa,Fc,Oc]),g=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,m=[],S=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,L=null,U=null,F=null,P=null;this._outputColorSpace=zt;let q=0,G=0,W=null,Z=-1,z=null,ie=new yt,le=new yt,Me=null,K=new ke(0),ce=0,be=t.width,Ce=t.height,Ae=1,Ue=null,ot=null,ze=new yt(0,0,be,Ce),He=new yt(0,0,be,Ce),Ye=!1,oe=new oi,he=new uc,fe=!1,ge=!1,Ee=new $e,je=new B,Ne=new yt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function te(){return W===null?Ae:1}let O=n;function ne(N,Y){return t.getContext(N,Y)}let De,Pe,se,it,k,ae,I,A,X,D,j,$,ue,Q,re,ye,Fe,H,ee,me,de,Te,we;try{let N={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Re,!1),O===null){let Y="webgl2";if(O=ne(Y,N),O===null)throw ne(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(N){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),st("WebGLRenderer: "+N.message),N}function Ge(){De=new sy(O),De.init(),de=new Hv(O,De),Pe=new Yx(O,De,e,de),se=new kv(O,De),Pe.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),U=O.createFramebuffer(),F=O.createFramebuffer(),P=O.createFramebuffer(),it=new cy(O),k=new Av,ae=new zv(O,De,se,k,Pe,de,it),I=new ay(T),A=new o0(O),Te=new Xx(O,A),X=new ry(O,A,it,Te),D=new hy(O,X,A,Te,it),H=new ly(O,Pe,ae),re=new Kx(k),j=new Ev(T,I,De,Pe,Te,re),$=new jv(T,k),ue=new wv,Q=new Lv(De),Fe=new jx(T,I,se,D,f,c),ye=new Bv(T,D,Pe),we=new Xv(O,it,Pe,se),ee=new qx(O,De,it),me=new oy(O,De,it),it.programs=j.programs,T.capabilities=Pe,T.extensions=De,T.properties=k,T.renderLists=ue,T.shadowMap=ye,T.state=se,T.info=it}y!==_n&&(w=new uy(y,t.width,t.height,o,a,s));let pe=new Ed(T,O);this.xr=pe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let N=De.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=De.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(N){N===void 0||N===Ae||(Ae=N,this.setSize(be,Ce,!1))},this.getSize=function(N){return N.set(be,Ce)},this.setSize=function(N,Y,C=!0){if(pe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}be=N,Ce=Y,t.width=Math.floor(N*Ae),t.height=Math.floor(Y*Ae),C===!0&&(t.style.width=N+"px",t.style.height=Y+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,N,Y)},this.getDrawingBufferSize=function(N){return N.set(be*Ae,Ce*Ae).floor()},this.setDrawingBufferSize=function(N,Y,C){be=N,Ce=Y,Ae=C,t.width=Math.floor(N*C),t.height=Math.floor(Y*C),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,N,Y)},this.setEffects=function(N){if(y===_n){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let Y=0;Y<N.length;Y++)if(N[Y].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(ie)},this.getViewport=function(N){return N.copy(ze)},this.setViewport=function(N,Y,C,V){N.isVector4?ze.set(N.x,N.y,N.z,N.w):ze.set(N,Y,C,V),se.viewport(ie.copy(ze).multiplyScalar(te()).round())},this.getScissor=function(N){return N.copy(He)},this.setScissor=function(N,Y,C,V){N.isVector4?He.set(N.x,N.y,N.z,N.w):He.set(N,Y,C,V),se.scissor(le.copy(He).multiplyScalar(te()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(N){se.setScissorTest(Ye=N)},this.setOpaqueSort=function(N){Ue=N},this.setTransparentSort=function(N){ot=N},this.getClearColor=function(N){return N.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(N=!0,Y=!0,C=!0){let V=0;if(N){let J=!1;if(W!==null){let xe=W.texture.format;J=b.has(xe)}if(J){let xe=W.texture.type,Ie=x.has(xe),ve=Fe.getClearColor(),Le=Fe.getClearAlpha(),Ve=ve.r,Je=ve.g,ut=ve.b;Ie?(g[0]=Ve,g[1]=Je,g[2]=ut,g[3]=Le,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Ve,_[1]=Je,_[2]=ut,_[3]=Le,O.clearBufferiv(O.COLOR,0,_))}else V|=O.COLOR_BUFFER_BIT}Y&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),C&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),L=N},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),w!==null&&w.dispose(),Fe.dispose(),ue.dispose(),Q.dispose(),ae.dispose(),k.dispose(),I.dispose(),D.dispose(),X.dispose(),Te.dispose(),we.dispose(),j.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",vi),pe.removeEventListener("sessionend",Xi),Yt.stop()};function nt(N){N.preventDefault(),br("WebGLRenderer: Context Lost."),R=!0}function We(){br("WebGLRenderer: Context Restored."),R=!1;let N=it.autoReset,Y=ye.enabled,C=ye.autoUpdate,V=ye.needsUpdate,J=ye.type;Ge(),it.autoReset=N,ye.enabled=Y,ye.autoUpdate=C,ye.needsUpdate=V,ye.type=J}function Re(N){st("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function lt(N){let Y=N.target;Y.removeEventListener("dispose",lt),ft(Y)}function ft(N){en(N),k.remove(N)}function en(N){let Y=k.get(N).programs;Y!==void 0&&(Y.forEach(function(C){j.releaseProgram(C)}),(N.isShaderMaterial||N.isNodeMaterial)&&j.releaseShaderCache(N))}this.renderBufferDirect=function(N,Y,C,V,J,xe){Y===null&&(Y=Ke);let Ie=J.isMesh&&J.matrixWorld.determinantAffine()<0,ve=yo(N,Y,C,V,J);se.setMaterial(V,Ie);let Le=C.index,Ve=1;if(V.wireframe===!0){if(Le=X.getWireframeAttribute(C),Le===void 0)return;Ve=2}let Je=C.drawRange,ut=C.attributes.position,qe=Je.start*Ve,at=(Je.start+Je.count)*Ve;xe!==null&&(qe=Math.max(qe,xe.start*Ve),at=Math.min(at,(xe.start+xe.count)*Ve)),Le!==null?(qe=Math.max(qe,0),at=Math.min(at,Le.count)):ut!=null&&(qe=Math.max(qe,0),at=Math.min(at,ut.count));let pt=at-qe;if(pt<0||pt===1/0)return;Te.setup(J,V,ve,C,Le);let Mt,Tt=ee;if(Le!==null&&(Mt=A.get(Le),Tt=me,Tt.setIndex(Mt)),J.isMesh)V.wireframe===!0?(se.setLineWidth(V.wireframeLinewidth*te()),Tt.setMode(O.LINES)):Tt.setMode(O.TRIANGLES);else if(J.isLine){let $t=V.linewidth;$t===void 0&&($t=1),se.setLineWidth($t*te()),J.isLineSegments?Tt.setMode(O.LINES):J.isLineLoop?Tt.setMode(O.LINE_LOOP):Tt.setMode(O.LINE_STRIP)}else J.isPoints?Tt.setMode(O.POINTS):J.isSprite&&Tt.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Tt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let $t=J._multiDrawStarts,Oe=J._multiDrawCounts,Ut=J._multiDrawCount,At=Le?A.get(Le).bytesPerElement:1,ti=k.get(V).currentProgram.getUniforms();for(let Kt=0;Kt<Ut;Kt++)ti.setValue(O,"_gl_DrawID",Kt),Tt.render($t[Kt]/At,Oe[Kt])}else if(J.isInstancedMesh)Tt.renderInstances(qe,pt,J.count);else if(C.isInstancedBufferGeometry){let $t=C._maxInstanceCount!==void 0?C._maxInstanceCount:1/0,Oe=Math.min(C.instanceCount,$t);Tt.renderInstances(qe,pt,Oe)}else Tt.render(qe,pt)};function ji(N,Y,C,V){L!==null&&N.isNodeMaterial&&L.setObject(V,N),fe===!0&&re.setState(N,C,!1),N.transparent===!0&&N.side===Lt&&N.forceSinglePass===!1?(N.side=an,N.needsUpdate=!0,ba(N,Y,V),N.side=ui,N.needsUpdate=!0,ba(N,Y,V),N.side=Lt):ba(N,Y,V)}this.compile=function(N,Y,C=null){C===null&&(C=N),L!==null&&L.renderStart(N,Y,C),M=Q.get(C),M.init(Y),S.push(M),C.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),N!==C&&N.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),ge=this.localClippingEnabled,fe=re.init(this.clippingPlanes,ge),fe===!0&&re.setGlobalState(this.clippingPlanes,Y),L!==null&&ye.render(M.state.shadowsArray,C,Y);let V=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let xe=J.material;if(xe)if(Array.isArray(xe))for(let Ie=0;Ie<xe.length;Ie++){let ve=xe[Ie];ji(ve,C,Y,J),V.add(ve)}else ji(xe,C,Y,J),V.add(xe)}),M=S.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(N,Y,C=null){let V=this.compile(N,Y,C);return new Promise(J=>{function xe(){if(V.forEach(function(Ie){let Le=k.get(Ie).currentProgram;(Le===void 0||Le.isReady())&&V.delete(Ie)}),V.size===0){J(N);return}setTimeout(xe,10)}De.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let ma=null;function Za(N){ma&&ma(N)}function vi(){Yt.stop()}function Xi(){Yt.start()}let Yt=new wp;Yt.setAnimationLoop(Za),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(N){ma=N,pe.setAnimationLoop(N),N===null?Yt.stop():Yt.start()},pe.addEventListener("sessionstart",vi),pe.addEventListener("sessionend",Xi),this.render=function(N,Y){if(Y!==void 0&&Y.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(N,Y);let C=pe.enabled===!0&&pe.isPresenting===!0,V=w!==null&&(W===null||C)&&w.begin(T,W);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(Y),Y=pe.getCamera()),N.isScene===!0&&N.onBeforeRender(T,N,Y,W),M=Q.get(N,S.length),M.init(Y),M.state.textureUnits=ae.getTextureUnits(),S.push(M),Ee.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?he.setFromArrayCamera(Y):oe.setFromProjectionMatrix(Ee,On,Y.reversedDepth),ge=this.localClippingEnabled,fe=re.init(this.clippingPlanes,ge),E=ue.get(N,m.length),E.init(),m.push(E),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ie=T.xr.getDepthSensingMesh();Ie!==null&&sn(Ie,Y,-1/0,T.sortObjects)}sn(N,Y,0,T.sortObjects),E.finish(),L!==null&&L.updateLights(M.state.lightsArray),T.sortObjects===!0&&E.sort(Ue,ot),rt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,rt&&Fe.addToRenderList(E,N),this.info.autoReset===!0&&this.info.reset(),fe===!0&&re.beginShadows();let J=M.state.shadowsArray;if(ye.render(J,N,Y),fe===!0&&re.endShadows(),(V&&w.hasRenderPass())===!1){let Ie=E.opaque,ve=E.transmissive;if(M.setupLights(),Y.isArrayCamera){let Le=Y.cameras;if(ve.length>0)for(let Ve=0,Je=Le.length;Ve<Je;Ve++){let ut=Le[Ve];qi(Ie,ve,N,ut)}rt&&Fe.render(N);for(let Ve=0,Je=Le.length;Ve<Je;Ve++){let ut=Le[Ve];ga(E,N,ut,ut.viewport)}}else ve.length>0&&qi(Ie,ve,N,Y),rt&&Fe.render(N),ga(E,N,Y)}W!==null&&G===0&&(ae.updateMultisampleRenderTarget(W),ae.updateRenderTargetMipmap(W)),V&&w.end(T),N.isScene===!0&&N.onAfterRender(T,N,Y),Te.resetDefaultState(),Z=-1,z=null,S.pop(),S.length>0?(M=S[S.length-1],ae.setTextureUnits(M.state.textureUnits),fe===!0&&re.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,L!==null&&L.renderEnd()};function sn(N,Y,C,V){if(N.visible===!1)return;if(N.layers.test(Y.layers)){if(N.isGroup)C=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Y);else if(N.isLight)M.pushLight(N),N.castShadow&&M.pushShadow(N);else if(N.isSprite){let Ie=Y.isArrayCamera?he:oe;if(!N.frustumCulled||N.intersectsFrustum(Ie)){V&&Ne.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Ee);let ve=D.update(N),Le=N.material;Le.visible&&E.push(N,ve,Le,C,Ne.z,null,Y)}}else if(N.isMesh||N.isLine||N.isPoints){let Ie=Y.isArrayCamera?he:oe;if(!N.frustumCulled||N.intersectsFrustum(Ie)){let ve=D.update(N),Le=N.material;if(V&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Ne.copy(N.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ne.copy(ve.boundingSphere.center)),Ne.applyMatrix4(N.matrixWorld).applyMatrix4(Ee)),Array.isArray(Le)){let Ve=ve.groups;for(let Je=0,ut=Ve.length;Je<ut;Je++){let qe=Ve[Je],at=Le[qe.materialIndex];at&&at.visible&&E.push(N,ve,at,C,Ne.z,qe,Y)}}else Le.visible&&E.push(N,ve,Le,C,Ne.z,null,Y)}}}let xe=N.children;for(let Ie=0,ve=xe.length;Ie<ve;Ie++)sn(xe[Ie],Y,C,V)}function ga(N,Y,C,V){let{opaque:J,transmissive:xe,transparent:Ie}=N;M.setupLightsView(C),fe===!0&&re.setGlobalState(T.clippingPlanes,C),V&&se.viewport(ie.copy(V)),J.length>0&&_i(J,Y,C),xe.length>0&&_i(xe,Y,C),Ie.length>0&&_i(Ie,Y,C),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function qi(N,Y,C,V){if((C.isScene===!0?C.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let qe=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new gn(1,1,{generateMipmaps:!0,type:qe?Mn:_n,minFilter:pi,samples:Math.max(4,Pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let xe=M.state.transmissionRenderTarget[V.id],Ie=V.viewport||ie;xe.setSize(Ie.z*T.transmissionResolutionScale,Ie.w*T.transmissionResolutionScale);let ve=T.getRenderTarget(),Le=T.getActiveCubeFace(),Ve=T.getActiveMipmapLevel();T.setRenderTarget(xe),T.getClearColor(K),ce=T.getClearAlpha(),ce<1&&T.setClearColor(16777215,.5),T.clear(),rt&&Fe.render(C);let Je=T.toneMapping;T.toneMapping=fi;let ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),fe===!0&&re.setGlobalState(T.clippingPlanes,V),_i(N,C,V),ae.updateMultisampleRenderTarget(xe),ae.updateRenderTargetMipmap(xe),De.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let at=0,pt=Y.length;at<pt;at++){let Mt=Y[at],{object:Tt,geometry:$t,material:Oe,group:Ut}=Mt;if(Oe.side===Lt&&Tt.layers.test(V.layers)){let At=Oe.side;Oe.side=an,Oe.needsUpdate=!0,$a(Tt,C,V,$t,Oe,Ut),Oe.side=At,Oe.needsUpdate=!0,qe=!0}}qe===!0&&(ae.updateMultisampleRenderTarget(xe),ae.updateRenderTargetMipmap(xe))}T.setRenderTarget(ve,Le,Ve),T.setClearColor(K,ce),ut!==void 0&&(V.viewport=ut),T.toneMapping=Je}function _i(N,Y,C){let V=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,xe=N.length;J<xe;J++){let Ie=N[J],{object:ve,geometry:Le,group:Ve}=Ie,Je=Ie.material;Je.allowOverride===!0&&V!==null&&(Je=V),ve.layers.test(C.layers)&&$a(ve,Y,C,Le,Je,Ve)}}function $a(N,Y,C,V,J,xe){L!==null&&J.isNodeMaterial&&L.setObject(N,J),N.onBeforeRender(T,Y,C,V,J,xe),N.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(T,Y,C,V,N,xe),J.transparent===!0&&J.side===Lt&&J.forceSinglePass===!1?(J.side=an,J.needsUpdate=!0,T.renderBufferDirect(C,Y,V,J,N,xe),J.side=ui,J.needsUpdate=!0,T.renderBufferDirect(C,Y,V,J,N,xe),J.side=Lt):T.renderBufferDirect(C,Y,V,J,N,xe),N.onAfterRender(T,Y,C,V,J,xe)}function Zs(N){let Y=0;for(let C of N)C.texture!==null&&Y++;return Y}function ba(N,Y,C){Y.isScene!==!0&&(Y=Ke);let V=k.get(N),J=M.state.lights,xe=M.state.shadowsArray,Ie=J.state.version,ve=j.getParameters(N,J.state,xe,Y,C,M.state.lightProbeGridArray),Le=j.getProgramCacheKey(ve),Ve=V.programs;V.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?Y.environment:null,V.fog=Y.fog;let Je=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;V.envMap=I.get(N.envMap||V.environment,Je),V.envMapRotation=V.environment!==null&&N.envMap===null?Y.environmentRotation:N.envMapRotation,Ve===void 0&&(N.addEventListener("dispose",lt),Ve=new Map,V.programs=Ve,V.programVariants=new Map);let ut=Ve.get(Le);if(ut!==void 0){if(V.currentProgram===ut&&V.lightsStateVersion===Ie)return xa(N,ve),ut}else ve.uniforms=j.getUniforms(N),L!==null&&N.isNodeMaterial&&L.build(N,C,ve),N.onBeforeCompile(ve,T),ut=j.acquireProgram(ve,Le),Ve.set(Le,ut),V.uniforms=ve.uniforms;let qe=V.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(qe.clippingPlanes=re.uniform),xa(N,ve),V.needsLights=vo(N),V.lightsStateVersion=Ie,V.needsLights&&(qe.ambientLightColor.value=J.state.ambient,qe.sunLights.value=J.state.sun,qe.sunLightShadows.value=J.state.sunShadow,qe.directionalLights.value=J.state.directional,qe.directionalLightShadows.value=J.state.directionalShadow,qe.spotLights.value=J.state.spot,qe.spotLightShadows.value=J.state.spotShadow,qe.rectAreaLights.value=J.state.rectArea,qe.ltc_1.value=J.state.rectAreaLTC1,qe.ltc_2.value=J.state.rectAreaLTC2,qe.pointLights.value=J.state.point,qe.pointLightShadows.value=J.state.pointShadow,qe.hemisphereLights.value=J.state.hemi,qe.sunShadowMatrix.value=J.state.sunShadowMatrix,qe.sunShadowCascade.value=J.state.sunShadowCascade,qe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,qe.spotLightMatrix.value=J.state.spotLightMatrix,qe.spotLightMap.value=J.state.spotLightMap,qe.pointShadowMatrix.value=J.state.pointShadowMatrix),V.numLightProbeGrids=Zs(M.state.lightProbeGridArray),V.currentProgram=ut,V.uniformsList=null,ut}function Qa(N,Y,C,V,J){let xe=k.get(N),Ie=xe.currentProgram.id+","+V+","+J,ve=xe.programVariants.get(Ie);return ve===void 0?(ve=ba(N,Y,C),xe.programVariants.set(Ie,ve)):(xe.currentProgram=ve,xe.uniformsList=null,xe.outputColorSpace=V,xe.toneMapping=J),ve}function xo(N){if(N.uniformsList===null){let Y=N.currentProgram.getUniforms();N.uniformsList=Hs.seqWithValue(Y.seq,N.uniforms)}return N.uniformsList}function xa(N,Y){let C=k.get(N);C.outputColorSpace=Y.outputColorSpace,C.batching=Y.batching,C.batchingColor=Y.batchingColor,C.instancing=Y.instancing,C.instancingColor=Y.instancingColor,C.instancingMorph=Y.instancingMorph,C.skinning=Y.skinning,C.morphTargets=Y.morphTargets,C.morphNormals=Y.morphNormals,C.morphColors=Y.morphColors,C.morphTargetsCount=Y.morphTargetsCount,C.numClippingPlanes=Y.numClippingPlanes,C.numIntersection=Y.numClipIntersection,C.vertexAlphas=Y.vertexAlphas,C.vertexTangents=Y.vertexTangents,C.toneMapping=Y.toneMapping}function yo(N,Y,C,V,J){Y.isScene!==!0&&(Y=Ke),ae.resetTextureUnits();let xe=Y.fog,Ie=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?Y.environment:null,ve=W===null?T.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:gt.workingColorSpace,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ve=I.get(V.envMap||Ie,Le),Je=V.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,ut=!!C.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),qe=!!C.morphAttributes.position,at=!!C.morphAttributes.normal,pt=!!C.morphAttributes.color,Mt=fi;V.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Mt=T.toneMapping);let Tt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$t=Tt!==void 0?Tt.length:0,Oe=k.get(V),Ut=M.state.lights;if(fe===!0&&(ge===!0||N!==z)){let wt=N===z&&V.id===Z;re.setState(V,N,wt)}let At=!1,ti=!1;V.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Ut.state.version||J.isBatchedMesh&&Oe.batching===!1||!J.isBatchedMesh&&Oe.batching===!0||J.isBatchedMesh&&Oe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Oe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Oe.instancing===!1||!J.isInstancedMesh&&Oe.instancing===!0||J.isSkinnedMesh&&Oe.skinning===!1||!J.isSkinnedMesh&&Oe.skinning===!0||J.isInstancedMesh&&Oe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Oe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Oe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Oe.instancingMorph===!1&&J.morphTexture!==null||Oe.envMap!==Ve||V.fog===!0&&Oe.fog!==xe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==re.numPlanes||Oe.numIntersection!==re.numIntersection)||Oe.vertexAlphas!==Je||Oe.vertexTangents!==ut||Oe.morphTargets!==qe||Oe.morphNormals!==at||Oe.morphColors!==pt||Oe.morphTargetsCount!==$t||Oe.numLightProbeGrids!==Zs(M.state.lightProbeGridArray)?At=!0:(Oe.outputColorSpace!==ve||Oe.toneMapping!==Mt)&&(ti=!0):(At=!0,Oe.__version=V.version);let Kt=Oe.currentProgram;(At===!0||ti===!0)&&(Kt=ti===!0?Qa(V,Y,J,ve,Mt):ba(V,Y,J),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Kt,Oe));let ya=!1,Pn=!1,Ln=!1,Se=Kt.getUniforms(),Qe=Oe.uniforms;if(se.useProgram(Kt.program)&&(ya=!0,Pn=!0,Ln=!0),V.id!==Z&&(Z=V.id,Pn=!0),ya||z!==N){se.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Se.setValue(O,"projectionMatrix",N.projectionMatrix),Se.setValue(O,"viewMatrix",N.matrixWorldInverse);let Ct=Se.map.cameraPosition;Ct!==void 0&&Ct.setValue(O,je.setFromMatrixPosition(N.matrixWorld)),Pe.logarithmicDepthBuffer&&Se.setValue(O,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Se.setValue(O,"isOrthographic",N.isOrthographicCamera===!0),z!==N&&(z=N,Pn=!0,Ln=!0)}if(Oe.needsLights&&(Ut.state.sunShadowMap.length>0&&Se.setValue(O,"sunShadowMap",Ut.state.sunShadowMap,ae),Ut.state.directionalShadowMap.length>0&&Se.setValue(O,"directionalShadowMap",Ut.state.directionalShadowMap,ae),Ut.state.spotShadowMap.length>0&&Se.setValue(O,"spotShadowMap",Ut.state.spotShadowMap,ae),Ut.state.pointShadowMap.length>0&&Se.setValue(O,"pointShadowMap",Ut.state.pointShadowMap,ae)),J.isSkinnedMesh){Se.setOptional(O,J,"bindMatrix"),Se.setOptional(O,J,"bindMatrixInverse");let wt=J.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),Se.setValue(O,"boneTexture",wt.boneTexture,ae))}J.isBatchedMesh&&(Se.setOptional(O,J,"batchingTexture"),Se.setValue(O,"batchingTexture",J._matricesTexture,ae),Se.setOptional(O,J,"batchingIdTexture"),Se.setValue(O,"batchingIdTexture",J._indirectTexture,ae),Se.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&Se.setValue(O,"batchingColorTexture",J._colorsTexture,ae));let xt=C.morphAttributes;if((xt.position!==void 0||xt.normal!==void 0||xt.color!==void 0)&&H.update(J,C,Kt),(Pn||Oe.receiveShadow!==J.receiveShadow)&&(Oe.receiveShadow=J.receiveShadow,Se.setValue(O,"receiveShadow",J.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&Y.environment!==null&&(Qe.envMapIntensity.value=Y.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Yv()),Pn){if(Se.setValue(O,"toneMappingExposure",T.toneMappingExposure),Oe.needsLights&&$s(Qe,Ln),xe&&V.fog===!0&&$.refreshFogUniforms(Qe,xe),$.refreshMaterialUniforms(Qe,V,Ae,Ce,M.state.transmissionRenderTarget[N.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let wt=v,Ct=0;for(let Un of M.state.lightProbeGridArray)Un.texture!==null&&(wt.textures[Ct]=Un.texture,wt.min[Ct]=Un.boundingBox.min,wt.max[Ct]=Un.boundingBox.max,wt.resolution[Ct]=Un.resolution,wt.intensity[Ct]=Un.intensity,Ct++);for(let Un in wt)wt[Un].length=Ct;Qe.probesSH.value=wt.textures,Qe.probesMin.value=wt.min,Qe.probesMax.value=wt.max,Qe.probesResolution.value=wt.resolution,Qe.probesIntensity.value=wt.intensity}Hs.upload(O,xo(Oe),Qe,ae)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Hs.upload(O,xo(Oe),Qe,ae),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Se.setValue(O,"center",J.center),Se.setValue(O,"modelViewMatrix",J.modelViewMatrix),Se.setValue(O,"normalMatrix",J.normalMatrix),Se.setValue(O,"modelMatrix",J.matrixWorld),V.uniformsGroups!==void 0){let wt=V.uniformsGroups;for(let Ct=0,Un=wt.length;Ct<Un;Ct++){let Qs=wt[Ct];we.update(Qs,Kt),we.bind(Qs,Kt)}}return Kt}function $s(N,Y){N.ambientLightColor.needsUpdate=Y,N.sunLights.needsUpdate=Y,N.sunLightShadows.needsUpdate=Y,N.directionalLights.needsUpdate=Y,N.directionalLightShadows.needsUpdate=Y,N.pointLights.needsUpdate=Y,N.pointLightShadows.needsUpdate=Y,N.spotLights.needsUpdate=Y,N.spotLightShadows.needsUpdate=Y,N.rectAreaLights.needsUpdate=Y,N.hemisphereLights.needsUpdate=Y}function vo(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(N,Y,C){let V=k.get(N);V.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),k.get(N.texture).__webglTexture=Y,k.get(N.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:C,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,Y){let C=k.get(N);C.__webglFramebuffer=Y,C.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(N,Y=0,C=0){W=N,q=Y,G=C;let V=null,J=!1,xe=!1;if(N){let ve=k.get(N);if(ve.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(O.FRAMEBUFFER,ve.__webglFramebuffer),ie.copy(N.viewport),le.copy(N.scissor),Me=N.scissorTest,se.viewport(ie),se.scissor(le),se.setScissorTest(Me),Z=-1;return}else if(ve.__webglFramebuffer===void 0)ae.setupRenderTarget(N);else if(ve.__hasExternalTextures)ae.rebindTextures(N,k.get(N.texture).__webglTexture,k.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Je=N.depthTexture;if(ve.__boundDepthTexture!==Je){if(Je!==null&&k.has(Je)&&(N.width!==Je.image.width||N.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(N)}}let Le=N.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(xe=!0);let Ve=k.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ve[Y])?V=Ve[Y][C]:V=Ve[Y],J=!0):N.samples>0&&ae.useMultisampledRTT(N)===!1?V=k.get(N).__webglMultisampledFramebuffer:Array.isArray(Ve)?V=Ve[C]:V=Ve,ie.copy(N.viewport),le.copy(N.scissor),Me=N.scissorTest}else ie.copy(ze).multiplyScalar(Ae).round(),le.copy(He).multiplyScalar(Ae).round(),Me=Ye;if(C!==0&&(V=U),se.bindFramebuffer(O.FRAMEBUFFER,V)&&se.drawBuffers(N,V),se.viewport(ie),se.scissor(le),se.setScissorTest(Me),J){let ve=k.get(N.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve.__webglTexture,C)}else if(xe){let ve=Y;for(let Le=0;Le<N.textures.length;Le++){let Ve=k.get(N.textures[Le]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Le,Ve.__webglTexture,C,ve)}}else if(N!==null&&C!==0){let ve=k.get(N.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,C)}Z=-1};function _o(N){let Y=k.get(N);return(Y.__readFormat!==N.format||Y.__readType!==N.type)&&(Y.__readFormat=N.format,Y.__readType=N.type,Y.__formatReadable=Pe.textureFormatReadable(N.format),Y.__typeReadable=Pe.textureTypeReadable(N.type)),Y}this.readRenderTargetPixels=function(N,Y,C,V,J,xe,Ie,ve=0){if(!(N&&N.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=k.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ie!==void 0&&(Le=Le[Ie]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ve=se.getBoundFramebuffer(O.READ_FRAMEBUFFER);se.bindFramebuffer(O.READ_FRAMEBUFFER,Le);try{let Je=N.textures[ve],ut=Je.format,qe=Je.type;N.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve);let at=_o(Je);if(at.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=N.width-V&&C>=0&&C<=N.height-J&&O.readPixels(Y,C,V,J,de.convert(ut),de.convert(qe),xe)}finally{se.bindFramebuffer(O.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(N,Y,C,V,J,xe,Ie,ve=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=k.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ie!==void 0&&(Le=Le[Ie]),Array.isArray(Le)&&(Le=Le[0]),Le)if(Y>=0&&Y<=N.width-V&&C>=0&&C<=N.height-J){let Ve=se.getBoundFramebuffer(O.READ_FRAMEBUFFER);se.bindFramebuffer(O.READ_FRAMEBUFFER,Le);let Je=N.textures[ve],ut=Je.format,qe=Je.type;N.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve);let at=_o(Je);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,pt),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(Y,C,V,J,de.convert(ut),de.convert(qe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(O.READ_FRAMEBUFFER,Ve);let Mt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Jf(O,Mt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,pt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(pt),O.deleteSync(Mt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,Y=null,C=0){let V=Math.pow(2,-C),J=Math.floor(N.image.width*V),xe=Math.floor(N.image.height*V),Ie=Y!==null?Y.x:0,ve=Y!==null?Y.y:0;ae.setTexture2D(N,0),se.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,C,0,0,Ie,ve,J,xe),se.unbindTexture()},this.copyTextureToTexture=function(N,Y,C=null,V=null,J=0,xe=0){let Ie,ve,Le,Ve,Je,ut,qe,at,pt,Mt=N.isCompressedTexture?N.mipmaps[xe]:N.image;if(C!==null)Ie=C.max.x-C.min.x,ve=C.max.y-C.min.y,Le=C.isBox3?C.max.z-C.min.z:1,Ve=C.min.x,Je=C.min.y,ut=C.isBox3?C.min.z:0;else{let Se=Math.pow(2,-J);Ie=Math.floor(N.width*Se),ve=Math.floor(N.height*Se),N.isDataArrayTexture?Le=Mt.depth:N.isData3DTexture?Le=Math.floor(Mt.depth*Se):Le=1,Ve=0,Je=0,ut=0}V!==null?(qe=V.x,at=V.y,pt=V.z):(qe=0,at=0,pt=0);let Tt=de.convert(Y.format),$t=de.convert(Y.type),Oe;Y.isData3DTexture?(ae.setTexture3D(Y,0),Oe=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ae.setTexture2DArray(Y,0),Oe=O.TEXTURE_2D_ARRAY):(ae.setTexture2D(Y,0),Oe=O.TEXTURE_2D),se.activeTexture(O.TEXTURE0),se.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),se.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),se.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);let Ut=se.getParameter(O.UNPACK_ROW_LENGTH),At=se.getParameter(O.UNPACK_IMAGE_HEIGHT),ti=se.getParameter(O.UNPACK_SKIP_PIXELS),Kt=se.getParameter(O.UNPACK_SKIP_ROWS),ya=se.getParameter(O.UNPACK_SKIP_IMAGES);se.pixelStorei(O.UNPACK_ROW_LENGTH,Mt.width),se.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Mt.height),se.pixelStorei(O.UNPACK_SKIP_PIXELS,Ve),se.pixelStorei(O.UNPACK_SKIP_ROWS,Je),se.pixelStorei(O.UNPACK_SKIP_IMAGES,ut);let Pn=N.isDataArrayTexture||N.isData3DTexture,Ln=Y.isDataArrayTexture||Y.isData3DTexture;if(N.isDepthTexture){let Se=k.get(N),Qe=k.get(Y),xt=k.get(Se.__renderTarget),wt=k.get(Qe.__renderTarget);se.bindFramebuffer(O.READ_FRAMEBUFFER,xt.__webglFramebuffer),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ct=0;Ct<Le;Ct++)Pn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,k.get(N).__webglTexture,J,ut+Ct),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,k.get(Y).__webglTexture,xe,pt+Ct)),O.blitFramebuffer(Ve,Je,Ve+Ie,Je+ve,qe,at,qe+Ie,at+ve,O.DEPTH_BUFFER_BIT,O.NEAREST);se.bindFramebuffer(O.READ_FRAMEBUFFER,null),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||N.isRenderTargetTexture||k.has(N)){let Se=k.get(N),Qe=k.get(Y);se.bindFramebuffer(O.READ_FRAMEBUFFER,F),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,P);for(let xt=0;xt<Le;xt++)Pn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.__webglTexture,J,ut+xt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,J),Ln?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qe.__webglTexture,xe,pt+xt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qe.__webglTexture,xe),J!==0?O.blitFramebuffer(Ve,Je,Ve+Ie,Je+ve,qe,at,qe+Ie,at+ve,O.COLOR_BUFFER_BIT,O.NEAREST):Ln?O.copyTexSubImage3D(Oe,xe,qe,at,pt+xt,Ve,Je,Ie,ve):O.copyTexSubImage2D(Oe,xe,qe,at,Ve,Je,Ie,ve);se.bindFramebuffer(O.READ_FRAMEBUFFER,null),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ln?N.isDataTexture||N.isData3DTexture?O.texSubImage3D(Oe,xe,qe,at,pt,Ie,ve,Le,Tt,$t,Mt.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(Oe,xe,qe,at,pt,Mt.width,Mt.height,Le,Tt,Mt.data):O.texSubImage3D(Oe,xe,qe,at,pt,Ie,ve,Le,Tt,$t,Mt):N.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xe,qe,at,Ie,ve,Tt,$t,Mt.data):N.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xe,qe,at,Mt.width,Mt.height,Tt,Mt.data):O.texSubImage2D(O.TEXTURE_2D,xe,qe,at,Ie,ve,Tt,$t,Mt);se.pixelStorei(O.UNPACK_ROW_LENGTH,Ut),se.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At),se.pixelStorei(O.UNPACK_SKIP_PIXELS,ti),se.pixelStorei(O.UNPACK_SKIP_ROWS,Kt),se.pixelStorei(O.UNPACK_SKIP_IMAGES,ya),xe===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&O.generateMipmap(Oe),se.unbindTexture()},this.initRenderTarget=function(N){k.get(N).__webglFramebuffer===void 0&&ae.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?ae.setTextureCube(N,0):N.isData3DTexture?ae.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?ae.setTexture2DArray(N,0):ae.setTexture2D(N,0),se.unbindTexture()},this.resetState=function(){q=0,G=0,W=null,se.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var wl={calle:["Ropa_","Calle"],deporte:["Depor_","Deportiva"],urbano:["Urba_","Sudadera"]},Tl={value:new yt(0,0,0,0)},Bp=i=>{let e=i.material;if(/Falda/.test(i.name))return Kv(i);!/Medias/.test(i.name)||e.userData.detras||(e.userData.detras="detras",e.onBeforeCompile=t=>{t.uniforms.asi=Tl,t.vertexShader=`uniform vec4 asi;
`+t.vertexShader.replace("#include <project_vertex>",`if(asi.w>0.&&position.y>.68&&transformed.z<asi.z)transformed.y=max(transformed.y,asi.x+.002);
#include <project_vertex>
    {float dt=.02*smoothstep(.62,.72,position.y), dl=max(length(mvPosition.xyz),.05); vec4 dq=projectionMatrix*vec4(mvPosition.xyz*(1.+dt/dl),1.); gl_Position.z=dq.z/dq.w*gl_Position.w;}`),t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    {float bo=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.); reflectedLight.indirectDiffuse+=(irradiance*.032+diffuseColor.rgb*irradiance*.4)*bo*bo*bo;}`)},e.customProgramCacheKey=()=>"detras",e.needsUpdate=!0)},Kv=i=>{let e=i.material;e.userData.detras||(e.userData.detras="posa",e.onBeforeCompile=t=>{t.uniforms.asi=Tl,t.vertexShader=`uniform vec4 asi;
`+t.vertexShader.replace("#include <project_vertex>",`if(asi.w>0.){float cae=max(smoothstep(asi.z+.012,asi.z+.075,transformed.z),smoothstep(-asi.y+.012,-asi.y+.075,-transformed.z)), to=asi.x+.003-cae*.05, dy=transformed.y-to; transformed.y=mix(transformed.y,dy<0.?to+.012*exp(dy/.06):transformed.y+.012*exp(-dy/.012),asi.w);}
#include <project_vertex>`)},e.customProgramCacheKey=()=>"posa",e.needsUpdate=!0)};function kp(i){let e={calle:[],deporte:[],urbano:[]},t=d=>Object.keys(e).find(p=>d.name.startsWith(wl[p][0])),n=[];i.traverse(d=>{let p=t(d);p&&e[p].push(d);let f=d.isMesh&&d.geometry.userData;f&&(f.sinTapar??f.urbano)!==void 0&&n.push(d.geometry)});let a="calle",s=!1,r=.195,o=new Map,c=d=>{let p=d.userData,f=d.index,y=d.attributes.position,b=[];for(let x=0;x<f.count;x+=3){let g=[f.getX(x),f.getX(x+1),f.getX(x+2)];(x<p.urbano||g.some(_=>y.getY(_)<r))&&b.push(...g)}return new ea(b,1)},l=()=>{for(let d in e)e[d].forEach(p=>p.visible=d===a&&!(s&&/_(Zapatillas|Botas)$/.test(p.name)));return n.forEach(d=>{let p=d.userData;if(o.has(d)&&(d.setIndex(o.get(d)),o.delete(d)),s&&a==="urbano"){let f=c(d);o.set(d,d.index),d.setIndex(f)}p.corte=a==="calle"||s&&a==="urbano"?null:a==="urbano"?0:1,d.setDrawRange(0,p.corte===null?1/0:p.corte?s?p.descalza??p.sinTapar:p.sinTapar:p.urbano)}),a},h=d=>(a=e[d]?.length?d:"calle",l()),u=d=>{s=d,l()};return e.urbano.forEach(Bp),h("calle"),{pon:h,descalza:u,asiento(d,p=1){d&&p?Tl.value.set(d[0]-.004,d[1]-.02,d[1]+.4,p):Tl.value.w=0},suma(d){d.forEach(p=>{e[t(p)].push(p),Bp(p)}),l()},tiene:d=>e[d].length>0,get cual(){return a},get hay(){return e.deporte.length>0}}}var Rl={original:{nombre:"Original",ve:["#5b5e40","#7d1238","#731636","#26523c","#6a4b93","#24463a"]},oceano:{nombre:"Oc\xE9ano",tela:"#2c4a6e",pelo:"#9c917a",venda:"#c98f2c",lazo:"#c98f2c",cuero:"#1b2331",sandalia:"#1b2331",cam:"#1b4679",cam2:"#d99a2b",malla:"#141b2b",malla2:"#d99a2b",zapa:"#23507f",zapa2:"#d99a2b",sud:"#2b5a8f",falda:"#b98425",media:"#131a29",bota:"#1c2536"},rosa:{nombre:"Rosa",tela:"#b86379",pelo:"#c39a98",venda:"#573087",lazo:"#573087",cuero:null,sandalia:null,cam:"#b04f70",cam2:"#532c80",malla:"#1d1730",malla2:"#d0668a",zapa:"#532c80",zapa2:"#d0668a",sud:"#c06a86",falda:"#4a2a72",media:"#1d1730",bota:null},canela:{nombre:"Canela",tela:"#7d4c2b",pelo:"#ab8354",venda:"#ae431f",lazo:"#ae431f",cuero:"#3f2417",sandalia:"#4a2a1a",cam:"#9c4018",cam2:"#4a2a1a",malla:"#33201a",malla2:"#cf7a35",zapa:"#74401f",zapa2:"#cf7a35",sud:"#a8562a",falda:"#4d2d1c",media:"#2a1b16",bota:"#4a2917"},violeta:{nombre:"Violeta",tela:"#45346b",pelo:"#6a5a92",venda:"#16756a",lazo:"#16756a",cuero:null,sandalia:null,cam:"#432a74",cam2:"#1a8276",malla:"#191430",malla2:"#1f9385",zapa:"#1a7d71",zapa2:"#6b4bb0",sud:"#1c7c70",falda:"#432a74",media:"#171229",bota:null},carbon:{nombre:"Carb\xF3n",tela:"#2b2d33",pelo:"#6f727a",venda:"#a81f36",lazo:"#a81f36",cuero:null,sandalia:null,cam:"#292b31",cam2:"#a81f36",malla:null,malla2:"#a81f36",zapa:"#3a3d45",zapa2:"#b8243c",sud:"#34373e",falda:"#9c1d33",media:null,bota:null}},Jv={Ropa_Chaqueta:{T:["tela",.106]},Ropa_Chaqueta_pelo:{T:["pelo",.078]},Ropa_Chaqueta_forro:{T:["pelo",.078]},Ropa_Vendas:{T:["venda",.12]},Ropa_Lazo:{T:["lazo",.078]},Ropa_Top:{T:["cuero",.0138]},Ropa_Pantalon:{T:["cuero",.0131]},Ropa_Sandalias:{T:["sandalia",.0174]},Depor_Camiseta:{R:["cam",.0458],V:["cam2",.0498]},Depor_Mallas:{V:["malla2",.0782],O:["malla",.0112]},Depor_Zapatillas:{R:["zapa2",.0693],V:["zapa",.0688]},Urba_Sudadera:{R:["sud",.095]},Urba_Falda:{T:["falda",.047]},Urba_Medias:{T:["media",.0116]},Urba_Botas:{O:["bota",.0108]}},Zv=i=>i.r*.2126+i.g*.7152+i.b*.0722,$v=`{float L=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)), M=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)), N=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)), sat=smoothstep(.36,.62,(M-N)/(M+1e-4)), ro=smoothstep(.0,.3,(diffuseColor.r-diffuseColor.g)/(M+1e-4)), os=(1.-sat)*(1.-smoothstep(.05,.16,L));
  vec3 q=diffuseColor.rgb; float kT=tnE[0].y,kR=tnE[1].y*sat*ro,kV=tnE[2].y*sat*(1.-ro),kO=tnE[3].y*os;
  #define TN(i,k) if(k>0.){float z=L/tnE[i].z; q=mix(q,min(tnC[i]*pow(max(z,1e-3),tnE[i].x),vec3(.92)),k);}
  TN(0,kT) TN(1,kR) TN(2,kV) TN(3,kO) diffuseColor.rgb=q;}`;function zp({raiz:i,boton:e,tr:t}){let n=[],a=new Set,s="original";try{let E=localStorage.getItem("dise-color");Rl[E]&&(s=E)}catch{}let r=()=>{i.traverse(E=>{let M=E.isMesh&&Jv[E.name];if(!M||a.has(E.material))return;let m=E.material,S=[0,1,2,3].map(()=>new ke(0)),w=[0,1,2,3].map(()=>new B(1,0,1));a.add(m),n.push({D:M,C:S,E:w});let T=m.onBeforeCompile,R=m.userData.detras||"";m.onBeforeCompile=(L,U)=>{T?.call(m,L,U),L.uniforms.tnC={value:S},L.uniforms.tnE={value:w},L.fragmentShader=`uniform vec3 tnC[4]; uniform vec3 tnE[4];
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+$v)},m.customProgramCacheKey=()=>"tinte"+R,m.needsUpdate=!0}),o()},o=()=>n.forEach(({D:E,C:M,E:m})=>["T","R","V","O"].forEach((S,w)=>{let T=E[S]&&Rl[s][E[S][0]];m[w].y=T?1:0,T&&(M[w].set(T),m[w].z=E[S][1],m[w].x=1/(1+.22*Math.max(0,Math.log2(Zv(M[w])/E[S][1]))))})),c=(E,M=t.cual)=>{let m=Rl[E];return m.ve?m.ve.slice(...{calle:[0,2],deporte:[2,4],urbano:[4,6]}[M]):M==="calle"?[m.tela,m.venda]:M==="deporte"?[m.cam,m.cam2]:[m.sud,m.falda]},l=(E,M)=>{let[m,S]=c(M);E.style.background=`linear-gradient(135deg,${m} 50%,${S} 50%)`},h=(E,M={})=>Object.assign(document.createElement(E),M),u=h("div",{id:"paleta",hidden:!0}),d=(E,M)=>{let m=h("div",{className:E});return m.setAttribute("role","group"),m.setAttribute("aria-label",M),u.append(m),m},p=d("trajes","Conjunto"),f=d("tonos","Colores de la ropa");e.after(u),e.prepend(h("i")),e.setAttribute("aria-expanded",!1);let y=Object.entries(wl).map(([E,[,M]])=>{let m=h("button",{textContent:M});return m.onclick=()=>g(E),p.append(m),[E,m]}),b=Object.entries(Rl).map(([E,M])=>{let m=h("button",{title:M.nombre}),S=h("i");return m.append(S),m.setAttribute("aria-label",M.nombre),m.onclick=()=>_(E),f.append(m),[E,m,S]}),x=()=>{l(e.firstChild,s),b.forEach(([E,M,m])=>{l(m,E),M.setAttribute("aria-pressed",E===s)}),y.forEach(([E,M])=>M.setAttribute("aria-pressed",E===t.cual))},g=async E=>{let M=y.find(w=>w[0]===E)[1],m=wl[E][1],S=t.tiene(E)?0:setTimeout(()=>M.textContent="Cargando\u2026",250);M.setAttribute("aria-busy",!0);try{await t.pon(E,()=>{clearTimeout(S),M.textContent=m})}catch(w){console.error(w),M.textContent="Sin conexi\xF3n",setTimeout(()=>M.textContent=m,2500)}clearTimeout(S),M.removeAttribute("aria-busy"),x()},_=E=>{s=E;try{localStorage.setItem("dise-color",E)}catch{}o(),x()},v=E=>{u.hidden=!E,e.setAttribute("aria-expanded",E)};return e.onclick=()=>v(u.hidden),addEventListener("pointerdown",E=>{!u.hidden&&!u.contains(E.target)&&!e.contains(E.target)&&v(!1)}),addEventListener("keydown",E=>{E.key==="Escape"&&!u.hidden&&(v(!1),e.focus())}),r(),x(),e.hidden=!1,{viste:r,pinta:x,pon:_,tono:l,ponTraje:g,tintas:E=>c(s,E),get cual(){return s}}}var Hp=()=>{"serviceWorker"in navigator&&navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(i=>console.warn("sin copia local",i.message))};function Vp(i){let e=["Sonrisa","Enojo","Sorpresa"],t={Sonrisa:0,Enojo:0,Sorpresa:0},n={...t},a=[];i.traverse(r=>{r.isMesh&&r.morphTargetDictionary&&"Sonrisa"in r.morphTargetDictionary&&a.push(r)});let s=()=>a.forEach(r=>{let o=r.morphTargetDictionary,c=r.morphTargetInfluences,l=1-(c[o.Blink]||0);e.forEach(h=>{c[o[h]]=t[h],h+"_Ojos"in o&&(c[o[h+"_Ojos"]]=t[h]*l)})});return{hay:a.length>0,pon(r,o=1,c){e.forEach(l=>{n[l]=r&&r.trim===void 0?r[l]||0:l===r?o:0,c&&(t[l]=n[l])}),s()},paso(r){e.forEach(o=>{t[o]+=(n[o]-t[o])*(1-Math.exp(-r*9)),Math.abs(n[o]-t[o])<.001&&(t[o]=n[o])}),s()}}}var Qv=.21,e_=.285,Ad=(i,e,t)=>Qt.smoothstep(i,e,t);function Gp(i){let e=d=>i.getObjectByName(d),t=e("Hips"),n=[1,-1].map(d=>({s:d,b:e((d>0?"Left":"Right")+"Arm"),m:e((d>0?"Left":"Right")+"Hand"),q:new vt,puesto:!1,g:0})),a=new B,s=new B,r=new B,o=new B,c=new vt,l=new vt;return{suelta:()=>n.forEach(d=>{d.puesto&&(d.b.quaternion.copy(d.q),d.puesto=!1)}),abre:(d,p,f=0)=>{i.getWorldQuaternion(l);let y=l.clone().invert();t.getWorldPosition(s);for(let b of n){let x=0;if(p){b.m.getWorldPosition(a),b.b.getWorldPosition(r);let _=a.distanceTo(r);a.sub(s).applyQuaternion(y);let v=a.x*b.s,E=Ad(-a.y,-.1,.02)*(1-Ad(Math.abs(a.z),.16,.3))*Ad(v,.04,.14);x=Math.min(Qv,Math.max(0,e_-v)/_)*E}b.g+=(x-b.g)*(1-Math.exp(-d*9));let g=Math.max(b.g,f);g<1e-4||(b.q.copy(b.b.quaternion),b.puesto=!0,o.set(0,0,1).applyQuaternion(l),b.b.parent.getWorldQuaternion(c).invert(),o.applyQuaternion(c),b.b.quaternion.premultiply(c.setFromAxisAngle(o,g*b.s)))}}}}var Wp=1,js=110,jp=1.5,t_=i=>i*i*i*(i*(i*6-15)+10);function Xp(i,{suena:e}={}){let t=new Float32Array(js*4),n=new Float32Array(js*3),a=new et(new Float32Array(js*3),3),s=1234567,r=()=>(s=s*16807%2147483647)/2147483647;for(let g=0;g<js;g++){let _=g%3===0;t.set([r()*6.2832,.26+r()*.24,_?1.05+r()*.6:r()*1.55,_?.42+r()*.14:r()*.42],g*4),n.set([r()*.7+.55,r()*6.28,_?-1:1],g*3)}let o=new St;o.setAttribute("position",new It(new Float32Array(js*3),3)),o.setAttribute("a",new It(t,4)),o.setAttribute("b",new It(n,3)),o.setAttribute("col",a);let c={t:{value:0},alto:{value:800}},l=new nn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:c,vertexShader:`attribute vec4 a; attribute vec3 b, col; uniform float t, alto; varying vec3 vC; varying float vA, vG;
      void main(){float u=(t-a.w)/${(jp-.58).toFixed(2)}, q=clamp(u,0.,1.), g=a.x+5.2*q*(1.-.4*q), r=a.y+.34*sqrt(q); vec3 p=vec3(sin(g)*r,a.z+(b.z>0.?.42*q:-.75*q*q),cos(g)*r);
        vA=u<=0.||u>=1.?0.:smoothstep(0.,.12,q)*(1.-smoothstep(.6,1.,q))*(.75+.25*sin(t*17.+b.y)); vC=col; vG=b.y+t*2.; vec4 v=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=vA>0.?.098*b.x*(.55+.45*vA)*alto*projectionMatrix[1][1]*.5/-v.z:0.;}`,fragmentShader:`varying vec3 vC; varying float vA, vG;
      void main(){vec2 p=gl_PointCoord*2.-1.; float c=cos(vG*.4), s=sin(vG*.4); p=mat2(c,-s,s,c)*p; vec2 q=abs(p); float e=pow(q.x+1e-4,.66)+pow(q.y+1e-4,.66); float k=1.-smoothstep(.86,1.,e); if(k<=.01)discard; gl_FragColor=vec4(mix(vC,vec3(1.),smoothstep(.75,.2,e)*.75),k*vA);
        #include <colorspace_fragment>
      }`}),h=new Kn(o,l),u=new _e;h.frustumCulled=!1,h.visible=!1,h.renderOrder=5,h.name="Destellos",h.onBeforeRender=g=>{let _=g.getRenderTarget();c.alto.value=_?_.height:g.getDrawingBufferSize(u).y},i.add(h);let d=g=>{let _=[...g,"#fff4d6","#e8b84a"].map(v=>new ke(v));for(let v=0;v<js;v++)_[v%_.length].toArray(a.array,v*3);a.needsUpdate=!0},p=-1,f=!1,y=null,b=0,x={ang:0,d:0,alza:0,brazos:0,grupo:h,get activa(){return p>=0},da(g,_,v=!1){return new Promise((E,M)=>{let m=()=>{try{g(),E()}catch(S){M(S)}};if(d(_),p>=0&&y){let S=y;y=()=>{S(),m()};return}if(p>=0&&f&&p<Wp){m();return}p=0,b=0,f=!v,y=m,h.visible=!0,e?.()})},ya(){if(y){let g=y;y=null,g()}p=-1,x.ang=x.d=x.alza=x.brazos=0,h.visible=!1},paso(g){if(p<0){x.d=0;return}p+=Math.min(g,.05);let _=Math.min(1,p/Wp),v=f?6.28318*t_(_):0;x.d=v-b,b=v,x.ang=_<1?v:0;let E=f?Math.sin(Math.PI*_):0;if(x.alza=.085*E*E,x.brazos=.55*E*E,c.t.value=p,y&&_>=.5){let M=y;y=null,M()}p>=jp&&x.ya()}};return x}var qp={Ropa_Sandalias:[.5,.22],Ropa_Pantalon:[.75,.16],Depor_Zapatillas:[.62,.3],Depor_Mallas:[.55,.3],Urba_Botas:[.7,.24],Urba_Medias:[.6,.3],Cuerpo:[.86,.2],Unas:[.95,.1]};function Yp(i,e){let t={hasta:{value:new _e},cant:{value:new _e},gotea:{value:new _e},y0:{value:e}},n=new Set,a=()=>i.traverse(r=>{if(!r.isMesh)return;let o=Object.keys(qp).find(u=>r.name.startsWith(u)||r.parent?.name.startsWith(u));if(!o||n.has(r.material))return;let c=r.material,l=c.onBeforeCompile,h=c.customProgramCacheKey();n.add(c),c.onBeforeCompile=(u,d)=>{l?.call(c,u,d),Object.assign(u.uniforms,{mjHasta:t.hasta,mjCant:t.cant,mjGotea:t.gotea,mjY:t.y0,mjTono:{value:new _e(...qp[o])}}),u.vertexShader=`varying vec3 vMj;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMj=position;`),u.fragmentShader=`varying vec3 vMj; uniform vec2 mjHasta,mjCant,mjGotea,mjTono; uniform float mjY;
        float mjA(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
        float mjR(vec3 p){vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(mjA(i),mjA(i+vec3(1,0,0)),f.x),mix(mjA(i+vec3(0,1,0)),mjA(i+vec3(1,1,0)),f.x),f.y),mix(mix(mjA(i+vec3(0,0,1)),mjA(i+vec3(1,0,1)),f.x),mix(mjA(i+vec3(0,1,1)),mjA(i+vec3(1,1,1)),f.x),f.y),f.z);}
        float mjW(){vec2 l=vMj.x>0.?vec2(1,0):vec2(0,1); float h=vMj.y-mjY, a=dot(mjHasta,l)+.022*(mjR(vMj*55.)-.5)+.03*(mjR(vMj*17.)-.5); float w=(1.-smoothstep(a-.012,a+.004,h))*dot(mjCant,l);
          float g=dot(mjGotea,l); if(g>.01&&h<.62){vec3 q=vMj*85.; float n=mjA(floor(q)+3.), d=length(fract(q)-.5); w=max(w,(1.-smoothstep(.22,.42,d))*step(1.-.34*g*(1.-h/.62),n)*min(1.,g*1.6));} return w;}
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float mjw=mjW(); diffuseColor.rgb*=mix(1.,mjTono.x,mjw);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,min(roughnessFactor,mjTono.y),mjw);`)},c.customProgramCacheKey=()=>"mojado"+h,c.needsUpdate=!0});a();let s=["x","y"];return{viste:a,moja(r,o){let c=s[r];o<=0||(t.hasta.value[c]=Math.max(t.hasta.value[c]*(t.cant.value[c]>.03?1:0),o+.012),t.cant.value[c]=1)},salpica(r,o){t.gotea.value[s[r]]=Math.min(1,t.gotea.value[s[r]]+o)},paso(r,o){for(let[c,l]of s.entries())o[c]||(t.cant.value[l]*=Math.exp(-r/14)),t.gotea.value[l]*=Math.exp(-r/16)},get estado(){return[t.hasta.value.toArray(),t.cant.value.toArray(),t.gotea.value.toArray()]}}}var Gt=160,Ot=1.12,zi=Ot+.04,xi=2*zi/Gt,n_=.075,i_=.8,wd=1/120,Il=.03;function a_(){let i=new Float32Array(Gt*Gt),e=new Float32Array(Gt*Gt),t=u=>(u+.5)*xi-zi,n,a,s,r=0,o=(u=null)=>{let d=[],p=[],f=[],y=(x,g)=>u&&x>u.x0&&x<u.x1&&g>u.z0&&g<u.z1,b=(x,g)=>x>=0&&g>=0&&x<Gt&&g<Gt&&Math.hypot(t(x),t(g))<Ot&&!y(t(x),t(g));for(let x=0;x<Gt;x++)for(let g=0;g<Gt;g++){let _=x*Gt+g;if(b(g,x)){d.push(_);for(let[v,E]of[[1,0],[-1,0],[0,1],[0,-1]])p.push(b(g+v,x+E)?_+E*Gt+v:_)}else if(y(t(g),t(x))){let v=null;for(let E=1;E<4&&!v;E++)for(let[M,m]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]])if(b(g+M*E,x+m*E)){v=[g+M*E,x+m*E];break}v&&f.push(_,v[1]*Gt+v[0]),i[_]=e[_]=0}else{let v=Math.hypot(t(g),t(x));if(v<Ot+3*xi){let E=(Ot-1.5*xi)/v,M=Math.floor((t(g)*E+zi)/xi),m=Math.floor((t(x)*E+zi)/xi);f.push(_,m*Gt+M)}}}n=Int32Array.from(d),a=Int32Array.from(p),s=Int32Array.from(f)};o();let c=(i_*wd/xi)**2;return{u:i,v:e,suma:(u,d,p,f)=>{if(Math.hypot(u,d)>Ot+p*2)return;r=1;let y=Math.ceil(2.5*p/xi),b=Math.floor((u+zi)/xi),x=Math.floor((d+zi)/xi);for(let g=Math.max(0,x-y);g<=Math.min(Gt-1,x+y);g++)for(let _=Math.max(0,b-y);_<=Math.min(Gt-1,b+y);_++)i[g*Gt+_]+=f*Math.exp(-((t(_)-u)**2+(t(g)-d)**2)/(p*p))},paso:()=>{let u=0;for(let p=0,f=0;p<n.length;p++,f+=4){let y=n[p],b=i[a[f]]+i[a[f+1]]+i[a[f+2]]+i[a[f+3]]-4*i[y];e[y]=(e[y]+b*c)*.9925}for(let p=0;p<n.length;p++){let f=n[p],y=i[f]+e[f];(y>Il||y<-Il)&&(y=y>0?Il:-Il,e[f]=0),i[f]=y,u+=y}u/=n.length;let d=0;for(let p=0;p<n.length;p++){let f=n[p],y=i[f]-=u,b=e[f]*20;d=Math.max(d,y<0?-y:y,b<0?-b:b)}r=d;for(let p=0;p<s.length;p+=2)i[s[p]]=i[s[p+1]]},N:Gt,arma:o,get ola(){return r},quieta(){r=0,i.fill(0),e.fill(0)}}}var Kp="float brisa(vec2 p,float t){return sin(p.x*9.+p.y*4.+t*1.3)+sin(p.y*11.-p.x*5.-t*1.1)+.6*sin(p.x*17.+p.y*13.+t*1.9)+.6*sin(p.x*-15.+p.y*19.+t*1.7);}",Td=`uniform sampler2D tAlt; const float LADO=${(2*zi).toFixed(4)}, H=${xi.toFixed(5)}; float alt(vec2 p){return texture2D(tAlt,p/LADO+.5).r;}`;function Jp({R:i,s:e,c:t,m:n,suelo:a,quita:s,fondo:r,sinReflejo:o,tope:c=900,malla:l=128,salto:h=1}){let u=a.position.y,d=u+n_,p=new Vt,f=a_(),y=new Uint16Array(Gt*Gt),b=new ta(y,Gt,Gt,ks,Mn);b.minFilter=b.magFilter=kt,b.needsUpdate=!0,p.visible=!1,e.add(p);let x={tAlt:{value:b},t:{value:0},tFondo:{value:null},tRef:{value:null},mRef:{value:new $e},res:{value:new _e},cielo:{value:new ke},luz:{value:new B(-1.6,3,2.6).normalize()}},g=new Et(new Br([[Ot,0],[Ot,.088],[Ot+.008,.096],[Ot+.052,.096],[Ot+.062,.088],[Ot+.066,0]].map(O=>new _e(...O)),128),new qt({color:"#dfe0d2",roughness:.75,side:Lt}));g.position.y=u,g.receiveShadow=!0,p.add(g);let _=new Et(new Da(Ot+.004,96),new nn({uniforms:x,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p; void main(){vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 p; uniform float t; ${Td} ${Kp}
      float red(vec2 q){float o=0.; for(int i=0;i<3;i++){q+=.45*vec2(sin(q.y*1.7+t*.9),cos(q.x*1.5-t*.7)); q=mat2(.8,.6,-.6,.8)*q*1.3; o+=pow(1.-abs(sin(q.x)*cos(q.y)),6.);} return o/3.;}
      void main(){float e=H*1.5, l=(alt(p+vec2(e,0))+alt(p-vec2(e,0))+alt(p+vec2(0,e))+alt(p-vec2(0,e))-4.*alt(p))/(e*e);
        float r=length(p)/${Ot.toFixed(2)}; vec3 k=mix(vec3(.50,.79,.76),vec3(.27,.60,.60),smoothstep(.1,1.,r));
        k+=vec3(.30,.32,.27)*red(p*7.)+vec3(.9,1.,.92)*clamp(-l*.035,-.12,.42); gl_FragColor=vec4(k,1.);}`}));_.rotation.x=-Math.PI/2,_.position.y=u-.001,_.renderOrder=-1,p.add(_);let v=new Et(new li(2*zi,2*zi,l,l).rotateX(-Math.PI/2),new nn({uniforms:x,transparent:!0,depthWrite:!1,blending:Oi,vertexShader:`varying vec3 w; uniform mat4 mRef; varying vec4 q; ${Td} void main(){w=(modelMatrix*vec4(position,1.)).xyz; q=mRef*vec4(w,1.); w.y+=alt(w.xz); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 w; varying vec4 q; uniform float t; uniform sampler2D tFondo,tRef; uniform vec2 res; uniform vec3 cielo,luz; ${Td} ${Kp}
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
        o+=vec3(.9,1.,1.)*clamp(dot(d,vec2(.55,-.8))*.75,-.2,.4); o+=br*.9+clamp(alt(p)*6.,-.05,.14); o*=1.-.25*smoothstep(${(Ot-.03).toFixed(3)},${Ot.toFixed(3)},r); gl_FragColor=vec4(o,1.);}`}));v.position.y=d,v.renderOrder=5,v.frustumCulled=!1,p.add(v);let E=null,M=new _e;v.onBeforeRender=O=>{O.getDrawingBufferSize(M),(!E||E.image.width!==M.x||E.image.height!==M.y)&&(E?.dispose(),E=new Tr(M.x,M.y),E.minFilter=E.magFilter=kt,x.tFondo.value=E,x.res.value.copy(M)),O.copyFramebufferToTexture(E)};let m=new gn(16,16,{type:Mn,samples:matchMedia("(pointer:coarse)").matches?0:4}),S=new Ht,w=new Tn,T=new yt,R=new yt,L=new B,U=new B,F=new ke,P=new oi,q=new $e,G=new ln(new B(0,d,0),Ot),W=matchMedia("(pointer:coarse)").matches,Z=0,z=W?2:h,ie=c;x.tRef.value=m.texture;let le=()=>{if(t.updateMatrixWorld(),t.position.y<d+.01||!P.setFromProjectionMatrix(q.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)).intersectsSphere(G)||Z++%z)return;i.getDrawingBufferSize(M);let O=Math.min(1,ie/Math.max(M.x,M.y)),ne=Math.max(1,Math.round(M.x*O)),De=Math.max(1,Math.round(M.y*O));(m.width!==ne||m.height!==De)&&m.setSize(ne,De),S.position.copy(t.position),S.position.y=2*d-t.position.y,t.getWorldDirection(L),L.y*=-1,U.set(0,1,0).applyQuaternion(t.quaternion),U.y*=-1,S.up.copy(U).negate(),S.up.set(-U.x,-U.y,-U.z),S.lookAt(L.add(S.position)),S.projectionMatrix.copy(t.projectionMatrix),S.updateMatrixWorld(),x.mRef.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(S.projectionMatrix).multiply(S.matrixWorldInverse),w.set(U.set(0,1,0),-d+.004).applyMatrix4(S.matrixWorldInverse),T.set(w.normal.x,w.normal.y,w.normal.z,w.constant);let Pe=S.projectionMatrix.elements;R.set((Math.sign(T.x)+Pe[8])/Pe[0],(Math.sign(T.y)+Pe[9])/Pe[5],-1,(1+Pe[10])/Pe[14]),T.multiplyScalar(2/T.dot(R)),Pe[2]=T.x,Pe[6]=T.y,Pe[10]=T.z+1,Pe[14]=T.w,S.projectionMatrixInverse.copy(S.projectionMatrix).invert();let se=[p,...s,...o?.()||[]].map(ae=>[ae,ae.visible]);se.forEach(ae=>ae[0].visible=!1);let it=i.shadowMap.autoUpdate,k=i.getClearAlpha();i.getClearColor(F),i.shadowMap.autoUpdate=!1,i.setClearColor(0,0),i.setRenderTarget(m),i.clear(),i.render(e,S),i.setRenderTarget(null),i.setClearColor(F,k),i.shadowMap.autoUpdate=it,se.forEach(ae=>ae[0].visible=ae[1])},Me=320,K=new bn(new ci(1,1),new qt({color:"#d9f1ee",roughness:.06,transparent:!0,opacity:.82,envMapIntensity:1.6}),Me),ce=Array.from({length:Me},()=>({r:0,p:new B,v:new B})),be=new B(0,1,0),Ce=new vt,Ae=new B,Ue=new $e,ot=new B,ze=0,He=null;K.frustumCulled=!1,K.renderOrder=6,K.instanceMatrix.setUsage(ad),p.add(K);let Ye=(O,ne)=>O+Math.random()*(ne-O),oe=(O,ne,De,Pe,se,it,k)=>{let ae=ce[ze++%Me];ae.r=k,ae.p.set(O,ne,De),ae.v.set(Pe,se,it)},he=(O,ne,De,Pe,se=0,it=0)=>{for(let k=0;k<Pe;k++){let ae=Ye(0,6.283),I=Ye(.25,1)*De;oe(O+Math.cos(ae)*.045,d+.01,ne+Math.sin(ae)*.05,Math.cos(ae)*I*.55+se*.3,Ye(.5,1.15)*De,Math.sin(ae)*I*.55+it*.3,Ye(.0022,.0058)*(.7+.3*Math.min(De,1.6)))}},fe=O=>{ce.forEach((ne,De)=>{if(ne.r){ne.v.y-=9.8*O,ne.p.addScaledVector(ne.v,O);let Pe=Math.hypot(ne.p.x,ne.p.z),se=He&&ne.p.x>He.x0&&ne.p.x<He.x1&&ne.p.z>He.z0&&ne.p.z<He.z1;ne.v.y<0&&ne.p.y<(se?He.y:Pe<Ot?d:Pe<Ot+.066?u+.096:u)&&(Pe<Ot&&!se&&f.suma(ne.p.x,ne.p.z,.022,-ne.r*.55),Pe<Ot&&!se&&Math.random()<.3&&te.suena?.("gota"),ne.r=0)}if(ne.r){let Pe=ne.v.length();Ce.setFromUnitVectors(be,ot.copy(ne.v).divideScalar(Pe||1)),Ue.compose(ne.p,Ce,Ae.set(ne.r*.9,ne.r*(1+Math.min(Pe*.35,1.3)),ne.r*.9))}else Ue.makeScale(0,0,0);K.setMatrixAt(De,Ue)}),K.instanceMatrix.needsUpdate=!0};n.updateMatrixWorld(!0);let ge=[];for(let O of["Left","Right"]){let ne=n.getObjectByName(O+"Foot"),De=n.getObjectByName(O+"ToeBase");if(!ne||!De)continue;let Pe=ne.getWorldPosition(new B),se=De.getWorldPosition(new B);for(let[it,k,ae,I,A,X]of[[ne,Pe.x,u+.02,Pe.z-.035,.045,.011],[De,se.x,u+.02,se.z+.01,.05,.012],[ne,(Pe.x+se.x)/2,u+.03,(Pe.z+se.z)/2,.045,.009]])ge.push({h:it,i:O==="Left"?0:1,l:it.worldToLocal(new B(k,ae,I)),r:A,q:X,alt:ae-u,p:new B,o:new B,d:0,e:0,moja:0,nueva:!0})}let Ee=O=>Qt.clamp((d+.02-O)/.055,0,1),je=0,Ne=Yp(n,u),Ke=[0,0],rt=O=>{Ke[0]=Ke[1]=0;for(let ne of ge){ne.o.copy(ne.p),ne.h.localToWorld(ne.p.copy(ne.l)),ne.nueva&&(ne.o.copy(ne.p),ne.nueva=!1,ne.d=Ee(ne.p.y)),ne.e=ne.d,ne.d=Ee(ne.p.y);let De=(ne.p.x-ne.o.x)/O,Pe=(ne.p.y-ne.o.y)/O,se=(ne.p.z-ne.o.z)/O;if(!(Math.hypot(ne.p.x,ne.p.z)>Ot)){if(ne.d>0){let k=d-(ne.p.y-ne.alt);Ke[ne.i]=1,Ne.moja(ne.i,Math.min(k,.3))}if(ne.o.y>d&&ne.p.y<=d){let k=Math.min(2.1,-Pe*.85+Math.hypot(De,se)*.25);k>.3&&(he(ne.p.x,ne.p.z,k,Math.round(k*13),De,se),Ne.salpica(ne.i,k*.22),Ne.salpica(1-ne.i,k*.12))}if(ne.o.y<=d&&ne.p.y>d){ne.moja=.9;let k=Math.min(1.3,Pe*.6);k>.3&&he(ne.p.x,ne.p.z,k,Math.round(k*7),De,se)}ne.moja>0&&ne.p.y>d&&(ne.moja-=O,Math.random()<O*22*ne.moja&&oe(ne.p.x+Ye(-.03,.03),ne.p.y-.01,ne.p.z+Ye(-.03,.03),De*.4,Math.min(Pe*.4,.6),se*.4,Ye(.002,.0042)))}}},te={nivel:d,ligera(O){z=Math.max(W?2:h,O>1?O:1),ie=Math.min(c,[900,800,560,400][O])},get puesta(){return p.visible},pon(O){O&&!p.visible&&(f.quieta(),ce.forEach(ne=>ne.r=0),ge.forEach(ne=>ne.nueva=!0),je=0),p.visible=O},toca(O,ne){let De=(d-O.origin.y)/O.direction.y;if(!p.visible||!(De>0))return!1;let Pe=O.origin.x+O.direction.x*De,se=O.origin.z+O.direction.z*De;return Math.hypot(Pe,se)>Ot-.02?!1:(f.suma(Pe,se,ne?.05:.032,ne?-.02:-.0035),ne&&he(Pe,se,1.25,16),!0)},asiento(O){if(!!O!=!!He&&(He=O,f.arma(O),p.visible)){let ne=O||{x0:-.31,x1:.31,z0:-.7,z1:-.28};for(let De=0;De<=8;De++){let Pe=De/8,se=ne.x0+(ne.x1-ne.x0)*Pe,it=ne.z0+(ne.z1-ne.z0)*Pe;for(let[k,ae]of[[se,ne.z0-.03],[se,ne.z1+.03],[ne.x0-.03,it],[ne.x1+.03,it]])f.suma(k,ae,.035,O?.0045:-.0045)}}},get mojado(){return Ne.estado},viste:Ne.viste,paso(O){if(!O)return;if(O=Math.min(O,.06),!p.visible){Ne.paso(O,[0,0]);return}x.t.value+=O,x.cielo.value.lerp(F.set(r()).convertLinearToSRGB(),1-Math.exp(-O*5)),rt(O),Ne.paso(O,Ke),fe(O),je+=O;let ne=Math.floor(je/wd);je-=ne*wd;let De=f.ola>4e-5||Ke[0]||Ke[1];if(De)for(let Pe=0;Pe<ne;Pe++){for(let se of ge){let it=Pe/ne,k=(Pe+1)/ne,ae=Qt.lerp,I=ae(se.e,se.d,it),A=ae(se.e,se.d,k);I&&f.suma(ae(se.o.x,se.p.x,it),ae(se.o.z,se.p.z,it),se.r,se.q*I),A&&f.suma(ae(se.o.x,se.p.x,k),ae(se.o.z,se.p.z,k),se.r,-se.q*A)}f.paso()}if(ne&&De){for(let Pe=0;Pe<y.length;Pe++)y[Pe]=Yr.toHalfFloat(f.u[Pe]);b.needsUpdate=!0}le()}};return te}var ct=(...i)=>new B(...i),Cl=ct(0,1,0),ha=Qt.clamp,da=Qt.smoothstep;function Zp(i){let e=null;if(i.traverse(k=>{e??=k.userData.fisica}),!e)return null;i.updateMatrixWorld(!0);let t=k=>i.getObjectByName(k),n=new Map,a=k=>(n.has(k)||n.set(k,{b:t(k),p:ct(),q:new vt,p0:ct(),q0:new vt,pm:ct(),qm:new vt}),n.get(k)),s=ct(),r=Math.cos(26*Math.PI/180),o=Math.sin(26*Math.PI/180),c={cuerpo:!0,ropa:!0,pelo:!0},l=new vt,h=ct(),u=ct(),d=ct(),p=ct(),f=ct(),y=new vt,b=new vt,x=new vt,g=ct(),_=[...e.blando.map(([k,ae,I,A])=>({g:"cuerpo",n:k,om:ae,ze:I,hi:A,lo:A,ci:e.inercia,cp:.05,ej:[ct(1,0,0),ct(0,1,0),ct(0,0,1)],lim:14})),...e.tela.map(([k,ae,I,A,X,D,j,$],ue)=>{let Q=ct(...ae).normalize(),re=ct().crossVectors(Cl,Q).normalize(),ye=ct().crossVectors(Q,re);return{g:"ropa",n:k,om:I,ze:A,hi:[j[1],j[2],j[3]],lo:[j[0],j[2],j[3]],ci:X,cp:D,ai:$,ej:[Q,re,ye],lim:16,i:ue,hem:k.includes("Hem")}})];_.forEach(k=>{k.b=t(k.n),k.q=k.b.position.clone(),k.f=a(k.b.parent.name),k.x=[0,0,0],k.v=[0,0,0],k.a=ct(),k.vf=ct(),k.ac=ct(),k.F=[0,0,0],k.o=ct(),k.fin=ct()});let v=_.filter(k=>k.g==="ropa");v.forEach(k=>{let ae=k.n.slice(0,-1),I=+k.n.slice(-1),A=v.filter(X=>X.hem&&X.n.slice(0,-1)===ae);k.ve=k.hem?ae!=="JacketHem"?[A[(I+A.length-2)%A.length],A[I%A.length]]:[A[I-2],A[I]].filter(Boolean):[]});let E=["LeftUpLeg","RightUpLeg"].map(t),M=Qt.DEG2RAD,m=[.45,.7,.5,.75,.5,.7,.45,.75],S=[-.05,-.02,-.04,-.04,-.02,-.05],w=[.165,.125,.012,.012,.125,.165],T=3,R=e.cadenas.map(([k,ae,I,A,X,D,j])=>{let $=I.map(Ge=>ct(...Ge)),ue=$.length-1,Q=ae==="Head";for(;$.length<T+1;)$.push($.at(-1).clone().addScaledVector($[ue].clone().sub($[ue-1]),.5));let re=a(ae),ye=a(Q?"Spine2":"RightUpLeg"),Fe=ct(...e.base[ae]),H=ct(...e.base[Q?"Spine2":"RightUpLeg"]),ee=Q?[0,-14*e.S]:[-56*e.S,-10*e.S],me=[],de=[],Te=[],we=[];for(let Ge=0;Ge<T;Ge++){let pe=$[Ge+1].clone().sub($[Ge]);de.push(pe.length()),me.push(pe.normalize()),Te.push(Math.hypot($[Ge+1].x-ee[0],$[Ge+1].z-ee[1])-(Q?3.5:1.5)*e.S),we.push(ct($[Ge+1].x-ee[0],0,$[Ge+1].z-ee[1]).normalize())}return{n:k,f:re,tp:ye,bt:H,ce:ee,dr:me,L:de,rad:Te,fue:we,real:ue,pelo:Q,om:A,ze:X,gr:D,cm:Math.cos(j*M),sm:Math.sin(j*M),an:$[0].clone().sub(Fe),b:Array.from({length:ue},(Ge,pe)=>t(k+(pe+1))),p:[ct(),ct(),ct()],v:[ct(),ct(),ct()],a0:ct(),va:ct(),ac:ct(),RR:[ct(),ct(),ct()]}}),L=e.cabeza,U=1072,F=(k,ae)=>{let I=ha((k-100)/10,0,15.999),A=ha((ae+40)/10,0,11.999),X=Math.floor(I),D=Math.floor(A),j=I-X,$=A-D;return(L[X][D]*(1-$)+L[X][D+1]*$)*(1-j)+(L[X+1][D]*(1-$)+L[X+1][D+1]*$)*j},P=ct(...e.base.Head);R.filter(k=>k.pelo).forEach(k=>{let ae=k.an.clone().add(P);k.sg=k.n.includes("Back")?0:Math.sign(ae.x),k.rn=[],k.ma=[];for(let I=0;I<T;I++){ae.addScaledVector(k.dr[I],k.L[I]);let A=ae.x/e.S,X=U-ae.y/e.S,D=ae.z/e.S,j=k.n.includes("Front")?0:Math.hypot(A,D+14)-2;k.rn.push(j),k.ma.push(ha(Math.abs(A)-F(X,D-10)-.5,2,j?26:10))}});let q=(k,ae,I,A)=>{for(let X=0;X<2;X++){x.copy(k.f.qm).invert(),I.sub(k.f.pm).applyQuaternion(x).add(P);let D=U-I.y/e.S,j=I.x/e.S,$=I.z/e.S;k.sg&&(j=k.sg*Math.max(k.sg*j,F(D,$-10)+k.ma[ae]));let ue=Math.max(k.rn[ae]*(1-da(D,230,256))/Math.max(Math.hypot(j,$+14),1e-6),1);I.x=j*ue*e.S,I.z=(($+14)*ue-14)*e.S,I.sub(P).applyQuaternion(k.f.qm).add(k.f.pm).sub(A).normalize().multiplyScalar(k.L[ae]).add(A)}},G=e.ropa,[W,Z,z]=G.n,ie=k=>Int8Array.from(atob(G[k]),ae=>ae.charCodeAt(0)<<24>>24),le=Object.fromEntries(["calle","deporte","urbano"].filter(k=>G[k]).map(k=>[k,ie(k)])),Me=ct(...e.base.Spine2),K=ct(),ce=ct(),be=ct(),Ce=ct(),Ae="calle",Ue=(k,ae,I,A)=>{let X=ha((ae-G.o[0])/G.h,0,W-1.001),D=ha((I-G.o[1])/G.h,0,Z-1.001),j=ha((A-G.o[2])/G.h,0,z-1.001),$=X|0,ue=D|0,Q=j|0,re=X-$,ye=D-ue,Fe=j-Q,H=($*Z+ue)*z+Q,ee=Z*z,me=de=>k[de]*(1-Fe)+k[de+1]*Fe;return((me(H)*(1-ye)+me(H+z)*ye)*(1-re)+(me(H+ee)*(1-ye)+me(H+ee+z)*ye)*re)/4},ot=[1,-1].map(k=>{let ae=k>0?"LeftShoulder":"RightShoulder";return{s:k,f:a(ae),b:ct(...e.base[ae])}}),ze=ct(),He=new vt,Ye=ct(),oe=(k,ae)=>{ze.copy(k);for(let I of ot){let A=.85*da(ze.x*I.s,16,66)*(1-da(ze.y,296,350));A<=0||(Ye.set(k.x*e.S,(U-k.y)*e.S,k.z*e.S).sub(Me).applyQuaternion(ae.qm).add(ae.pm).sub(I.f.pm).applyQuaternion(He.copy(I.f.qm).invert()).add(I.b),ge(Ye,Ye),ze.lerp(Ye,A))}return ze},he=(k,ae,I,A,X)=>{let D=oe(ae,X),j=Ue(k,D.x,D.y,D.z);return j>=I?0:(K.set(Ue(k,D.x+4,D.y,D.z)-Ue(k,D.x-4,D.y,D.z),Ue(k,D.x,D.y+4,D.z)-Ue(k,D.x,D.y-4,D.z),Ue(k,D.x,D.y,D.z+4)-Ue(k,D.x,D.y,D.z-4)).normalize().multiplyScalar(Math.min(I-j,12)*A),1)},fe=[0,0,.24],ge=(k,ae)=>ae.set(k.x/e.S,U-k.y/e.S,k.z/e.S);R.filter(k=>k.pelo).forEach(k=>{let ae=k.n.includes("Front")?17:14;k.me={};for(let I in le){let A=k.an.clone().add(P),X=A.clone();k.me[I]=[];for(let D=0;D<T;D++){X.addScaledVector(k.dr[D],k.L[D]);let j=$=>(ge($,ce),Math.min(Ue(le[I],ce.x,ce.y,ce.z)+10,ae));k.me[I].push([j(X.clone().addScaledVector(X.clone().sub(A),fe[D])),j(A.clone().add(X).multiplyScalar(.5))]),A.copy(X)}}});let Ee=ct(),je=(k,ae,I,A)=>{let X=le[Ae];if(!X)return;let D=k.me[Ae][ae];for(let j=0;j<3;j++){x.copy(k.tp.qm).invert(),ge(be.copy(I).sub(k.tp.pm).applyQuaternion(x).add(Me),be),ge(Ce.copy(A).sub(k.tp.pm).applyQuaternion(x).add(Me),Ce);let $=0;if(he(X,Ee.copy(be).sub(Ce).multiplyScalar(fe[ae]).add(be),D[0],1,k.tp)&&(be.add(K),$=1),ce.copy(be).add(Ce).multiplyScalar(.5),he(X,ce,D[1],1.6,k.tp)&&(be.add(K),$=1),!$)return;I.set(be.x*e.S,(U-be.y)*e.S,be.z*e.S).sub(Me).applyQuaternion(k.tp.qm).add(k.tp.pm).sub(A).normalize().multiplyScalar(k.L[ae]).add(A)}},Ne=!0,Ke=0,rt=0,te=0,O={viento:0,atras:0,rizo:.2,f1:.5,f2:.8},ne=()=>n.forEach(k=>{k.p0.copy(k.p),k.q0.copy(k.q),k.b.matrixWorld.decompose(k.p,k.q,g),k.p.applyQuaternion(l),k.q.premultiply(l),Ne&&(k.p0.copy(k.p),k.q0.copy(k.q))}),De=(k,ae)=>{let I=k/ae,A=1-Math.exp(-k/.022);for(let D of _){h.copy(D.q).applyQuaternion(D.f.q).add(D.f.p),Ne&&D.a.copy(h),u.copy(h).sub(D.a).divideScalar(k),D.a.copy(h),d.copy(D.vf),D.vf.lerp(u,A),Ne&&D.vf.copy(u),D.ac.copy(D.vf).sub(d).divideScalar(k),Ne&&D.ac.set(0,0,0),["x","y","z"].forEach(j=>D.ac[j]=D.lim*Math.tanh(D.ac[j]/D.lim)),x.copy(D.f.q).invert(),h.copy(D.ac).applyQuaternion(x).multiplyScalar(-D.ci),u.copy(Cl).applyQuaternion(x).sub(Cl).multiplyScalar(-9.8*D.cp),h.add(u),D.g==="ropa"&&h.add(u.set(0,0,-D.ai*O.atras).applyQuaternion(y.copy(x).multiply(l)));for(let j=0;j<3;j++)D.F[j]=h.dot(D.ej[j]);D.hem&&(D.F[0]-=.26*D.ac.y)}for(let D=0;D<ae;D++){rt+=6.2832*O.f1*I,te+=6.2832*O.f2*I;for(let j of _)for(let $=0;$<3;$++){let ue=j.F[$]-j.om*j.om*j.x[$]-2*j.ze*j.om*j.v[$];if(j.g==="ropa"&&($===0&&(ue+=O.rizo*(Math.sin(rt+1.9*j.i)*.6+Math.sin(te+4.37*j.i)*.4)*j.ai),j.ve.length)){let Q=0;for(let re of j.ve)Q+=re.x[$];ue+=.28*j.om*j.om*(Q/j.ve.length-j.x[$])}j.v[$]+=ue*I}for(let j of _)for(let $=0;$<3;$++)j.x[$]+=j.v[$]*I}let X=E.map(D=>2*Math.atan2(Math.abs(D.quaternion.x),Math.abs(D.quaternion.w))/M);for(let D of _)D.c=D.x.map((j,$)=>{let ue=j>0?D.hi[$]:D.lo[$];return ue*Math.tanh(j/ue)});for(let D of _){let j=D.ve?.length?D.c.map(($,ue)=>{let Q=0;for(let re of D.ve)Q+=re.c[ue];return(.5*$+.5*Q/D.ve.length)*(ue?1:1.12)}):D.c.slice();if(D.hem&&D.n[0]==="S"){let $=D.i*45,ue=Math.max(da(X[0],25,85)*Math.max(0,Math.cos(($-50)*M)),da(X[1],25,85)*Math.max(0,Math.cos(($+50)*M)));j[0]+=m[D.i]*Math.max(-j[2],0)*(1-ue),j[1]*=1-.7*ue,j[2]=j[2]*(1-ue)+e.sube*ue}if(D.hem&&D.n[0]==="F"){let $=+D.n.slice(-1)-1,ue=X[$<3?0:1],Q=da(ue,20,80);j[0]+=S[$]*da(ue,55,90)+($%5?0:.075*da(X[$<3?1:0]-ue,8,45)),j[2]-=w[$]*Q}D.fin.set(0,0,0);for(let $=0;$<3;$++)D.fin.addScaledVector(D.ej[$],j[$])}},Pe=(k,ae)=>{let I=k/ae;for(let A=1;A<=ae;A++){let X=A/ae;n.forEach(D=>{D.pm.lerpVectors(D.p0,D.p,X),D.qm.slerpQuaternions(D.q0,D.q,X)}),Ke+=I;for(let D of R){let j=h.copy(D.an).applyQuaternion(D.f.qm).add(D.f.pm),$=D.om*D.om;for(let de=0;de<T;de++)D.RR[de].copy(D.dr[de]).applyQuaternion(D.f.qm);if(Ne&&A===1){D.a0.copy(j),D.va.set(0,0,0),D.ac.set(0,0,0);let de=j;for(let Te=0;Te<T;Te++)D.p[Te].copy(de).addScaledVector(D.RR[Te],D.L[Te]),D.v[Te].set(0,0,0),de=D.p[Te]}let ue=(j.x-D.a0.x)/I,Q=(j.y-D.a0.y)/I,re=(j.z-D.a0.z)/I,ye=D.pelo?.15:.62;D.ac.x=D.ac.x*.85+.15*(ue-D.va.x)/I,D.ac.y=D.ac.y*.85+.15*(Q-D.va.y)/I,u.set((ue-D.va.x)*ye,(Q-D.va.y)*ye,(re-D.va.z)*ye);for(let de=0;de<T;de++)D.v[de].add(u);D.va.set(ue,Q,re);let Fe=ha(-D.ac.y/9.8,0,1.3),H=d.copy(j),ee=p.copy(j).sub(D.a0);D.a0.copy(j);let me=O.viento+(D.pelo?.9:.35)*Math.sin(Ke*1.1+D.an.x*30)*Math.sin(Ke*.47+1);for(let de=0;de<T;de++){let Te=D.p[de],we=D.v[de],Ge=f.copy(D.RR[de]).multiplyScalar(1-D.gr);D.pelo?Ge.addScaledVector(D.dr[de].clone().applyQuaternion(l),D.gr):Ge.y-=D.gr,Ge.normalize();let pe=Te.clone(),nt=Ge.multiplyScalar(D.L[de]).add(H).sub(Te).multiplyScalar($);nt.x-=2*D.ze*D.om*(we.x-.55*ue),nt.y-=2*D.ze*D.om*(we.y-.55*Q),nt.z-=2*D.ze*D.om*(we.z-.55*re),nt.addScaledVector(u.copy(D.fue[de]).applyQuaternion(D.f.qm),Fe*1.5),nt.add(u.set(0,0,me).applyQuaternion(l));let We=u.copy(we).addScaledVector(nt,I).addScaledVector(ee,-1/I);We.clampLength(0,8.5*D.L[de]);let Re=pe.clone().add(ee).addScaledVector(We,I).sub(H).normalize(),lt=Re.dot(D.RR[de]);if(lt<D.cm&&Re.addScaledVector(D.RR[de],-lt).normalize().multiplyScalar(D.sm).addScaledVector(D.RR[de],D.cm),de&&D.pelo){let vi=D.RR[de].clone().applyQuaternion(y.setFromUnitVectors(D.RR[de-1],s)),Xi=Re.dot(vi);Xi<r&&Re.addScaledVector(vi,-Xi).normalize().multiplyScalar(o).addScaledVector(vi,r)}let ft=Re.multiplyScalar(D.L[de]).add(H);x.copy(D.tp.qm).invert(),ft.sub(D.tp.pm).applyQuaternion(x).add(D.bt);let en=ft.x-D.ce[0],ji=ft.z-D.ce[1],ma=Math.hypot(en,ji),Za=Math.max(D.rad[de]/Math.max(ma,1e-6),1);ft.x=D.ce[0]+en*Za,ft.z=D.ce[1]+ji*Za,ft.sub(D.bt).applyQuaternion(D.tp.qm).add(D.tp.pm),D.pelo&&(je(D,de,ft,H),q(D,de,ft,H)),ft.sub(H).normalize(),s.copy(ft),ft.multiplyScalar(D.L[de]).add(H),ee.copy(ft).sub(pe),we.copy(ee).divideScalar(I),Te.copy(ft),H.copy(ft)}}}},se=k=>{let ae=y.copy(k.f.q),I=h.copy(k.an).applyQuaternion(k.f.q).add(k.f.p);for(let A=0;A<k.real;A++){let X=u.copy(k.p[A]).sub(I).normalize().applyQuaternion(b.copy(ae).invert());k.b[A].quaternion.setFromUnitVectors(k.dr[A],X),ae.multiply(k.b[A].quaternion),I.copy(k.p[A])}},it={Correr:[-3.2,1.8,1.7,2.6,4.1],Caminar:[-.8,.8,.8,.5,.8],Ejercicio:[0,0,.4,.5,.8]};return{on:c,viste:k=>{Ae=k},paso(k,ae,I=0){if(!(k>0))return;k=Math.min(k,.25);let A=it[ae]||[0,0,.2,.5,.8],X=1-Math.exp(-k*5);["viento","atras","rizo","f1","f2"].forEach((D,j)=>O[D]+=(A[j]-O[D])*X),l.premultiply(y.setFromAxisAngle(Cl,ha(I,-7*k,7*k))).normalize(),i.updateMatrixWorld(!0),ne(),De(k,Math.max(1,Math.ceil(k*240))),Pe(k,Math.max(1,Math.ceil(k*180))),Ne=!1},pon(k){_.forEach(ae=>{c[ae.g]?k||ae.b.position.copy(ae.q).add(ae.fin):ae.b.position.copy(ae.q)}),R.forEach(ae=>{c.pelo?k||se(ae):ae.b.forEach(I=>I.quaternion.identity())})},roza(k,ae,I=.09){let A=0,X=ae.clone().applyQuaternion(l),D=l.clone().invert(),j=($,ue)=>{u.copy($).applyQuaternion(D);let Q=Math.sqrt(k.distanceSqToPoint(u));Q<I&&(ue(1-Q/I),A++)};return R.forEach($=>$.p.forEach((ue,Q)=>j(ue,re=>$.v[Q].addScaledVector(X,re)))),v.forEach($=>j($.a,ue=>{d.copy(X).applyQuaternion(x.copy($.f.q).invert());for(let Q=0;Q<3;Q++)$.v[Q]+=d.dot($.ej[Q])*ue*.6})),A},estado:()=>({res:_,cad:R})}}function Nl(i){let e=new DataView(i),t=e.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),a=new Uint8Array(i,4+t),s=new TextEncoder().encode(JSON.stringify(n.gltf)),r=s.length+3&-4,o=28+r,c=new ArrayBuffer(o+n.bin),l=new DataView(c),h=new Uint8Array(c);l.setUint32(0,1179937895,!0),l.setUint32(4,2,!0),l.setUint32(8,c.byteLength,!0),l.setUint32(12,r,!0),l.setUint32(16,1313821514,!0),h.fill(32,20,20+r),h.set(s,20),l.setUint32(20+r,n.bin,!0),l.setUint32(24+r,5130562,!0);let u=0,d=(f,y)=>{let b=new Uint32Array(f);for(let x=0;x<y;x++)for(let g=0;g<f;g++)b[g]|=a[u++]<<8*x;return b},p=(f,y,b)=>{let x=b===4?4294967295:2**(8*b)-1,g=d(f*y,b);for(let _=0;_<y;_++){let v=0;for(let E=_;E<f*y;E+=y){let M=g[E];v=v+(M>>>1^-(M&1))&x,g[E]=v>>>0}}return g};for(let[f,y,b,x,g]of n.b){let _=o+y;if(f==="i"){let v=p(b,1,4);(g===2?new Uint16Array(c,_,b):new Uint32Array(c,_,b)).set(v)}else if(f==="q"){let v=p(b,x,2),E=new Float32Array(c,_,b*x);for(let M=0;M<E.length;M++)E[M]=g[M%x]+v[M]*g[x]}else if(f==="n"){let v=p(b,2,2),E=new Float32Array(c,_,b*3);for(let M=0;M<b;M++){let m=v[2*M]/g-1,S=v[2*M+1]/g-1,w=1-Math.abs(m)-Math.abs(S);if(w<0){let R=m;m=(1-Math.abs(S))*(R>=0?1:-1),S=(1-Math.abs(R))*(S>=0?1:-1)}let T=Math.hypot(m,S,w);E[3*M]=m/T,E[3*M+1]=S/T,E[3*M+2]=w/T}}else if(f==="h"){let v=p(b,x,2);new Uint16Array(c,_,b*x).set(v)}else if(f==="b"){let v=p(b,x,1);h.set(v,_)}else h.set(a.subarray(u,u+b),_),u+=b}return c}function Pl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),a=new Set(Object.keys(i[0].morphAttributes)),s={},r={},o=i[0].morphTargetsRelative,c=new St;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f]),p++}if(p!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=$p(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let y=0;y<r[h].length;++y)p.push(r[h][y][d]);let f=$p(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(f)}}}return c}function $p(i){let e,t,n,a=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?dn:h.gpuType;if(a===-1&&(a=u),a!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let r=new e(s),o=new It(r,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let y=h.getComponent(d,f);o.setComponent(d+u,f,y)}}else r.set(h.array,c);c+=h.count*t}return a!==void 0&&(o.gpuType=a),o}var s_=new Float64Array(1),T1=new Int32Array(s_.buffer);function Rd(i,e){if(e===Qh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zs||e===so){let t=i.getIndex();if(t===null){let s=[],r=i.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,a=[];if(e===zs)for(let s=1;s<=n;s++)a.push(t.getX(0)),a.push(t.getX(s)),a.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(a.push(t.getX(s)),a.push(t.getX(s+1)),a.push(t.getX(s+2))):(a.push(t.getX(s+2)),a.push(t.getX(s+1)),a.push(t.getX(s)));return a.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(a),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Ll(i){let e=new Map,t=new Map,n=i.clone();return Qp(i,n,function(a,s){e.set(s,a),t.set(a,s)}),n.traverse(function(a){if(!a.isSkinnedMesh)return;let s=a,r=e.get(a),o=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Qp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Qp(i.children[n],e.children[n],t)}var qs=class extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ul(t,bt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ul(t,bt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kd(t)})}load(e,t,n,a){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let l=Fi.extractUrlBase(e);r=Fi.resolveURL(l,this.path)}else r=Fi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){a?a(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ns(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,r,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,a){let s,r={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===am){try{r[bt.KHR_BINARY_GLTF]=new Jd(e)}catch(u){a&&a(u);return}s=JSON.parse(r[bt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new iu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case bt.KHR_MATERIALS_UNLIT:r[u]=new Ld;break;case bt.KHR_DRACO_MESH_COMPRESSION:r[u]=new Zd(s,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:r[u]=new $d;break;case bt.KHR_MESH_QUANTIZATION:r[u]=new Qd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,a)}parseAsync(e,t){let n=this;return new Promise(function(a,s){n.parse(e,t,a,s)})}};function r_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Bt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Pd=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,a=t.length;n<a;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,a=t.cache.get(n);if(a)return a;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new ke(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],mn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new oa(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ka(h),l.distance=u;break;case"spot":l=new jr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),yi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),a=Promise.resolve(l),t.cache.add(n,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Ld=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let a=[];e.color=new ke(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],mn),e.opacity=r[3]}s.baseColorTexture!==void 0&&a.push(n.assignTexture(e,"map",s.baseColorTexture,zt))}return Promise.all(a)}},Ud=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Dd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(s,s)}return Promise.all(a)}},Fd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(a)}},Od=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Bd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(a)}},kd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];if(t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,zt)),n.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(a)}},zd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(a)}},Hd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(s[0],s[1],s[2],mn),Promise.all(a)}},Vd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Gd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(s[0],s[1],s[2],mn),n.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,zt)),Promise.all(a)}},Wd=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(a)}},jd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(a)}},Xd=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,a=n.textures[e];if(!a.extensions||!a.extensions[this.name])return null;let s=a.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}},qd=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,a=n.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=a.images[r.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}},Yd=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,a=n.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=a.images[r.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}},Ul=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let a=n.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=a.byteOffset||0,l=a.byteLength||0,h=a.count,u=a.byteStride,d=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,a.mode,a.filter).then(function(p){return p.buffer}):r.ready.then(function(){let p=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(p),h,u,d,a.mode,a.filter),p})})}else return null}},Kd=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let a=t.meshes[n.mesh];for(let l of a.primitives)if(l.mode!==Vn.TRIANGLES&&l.mode!==Vn.TRIANGLE_STRIP&&l.mode!==Vn.TRIANGLE_FAN&&l.mode!==void 0)return null;let r=n.extensions[this.name].attributes,o=[],c={};for(let l in r)o.push(this.parser.getDependency("accessor",r[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let f of u){let y=new $e,b=new B,x=new vt,g=new B(1,1,1),_=new bn(f.geometry,f.material,d);for(let E=0;E<d;E++)c.TRANSLATION&&b.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,E),c.SCALE&&g.fromBufferAttribute(c.SCALE,E),_.setMatrixAt(E,y.compose(b,x,g));let v=null;for(let E in c)if(E==="_COLOR_0"){let M=c[E];_.instanceColor=new Ci(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(v===null){let m=_.geometry;v=new St,v.name=m.name;for(let S in m.attributes)v.setAttribute(S,m.attributes[S]);for(let S in m.morphAttributes)v.morphAttributes[S]=m.morphAttributes[S];m.index!==null&&v.setIndex(m.index),v.morphTargetsRelative=m.morphTargetsRelative;for(let S of m.groups)v.addGroup(S.start,S.count,S.materialIndex);m.boundingBox!==null&&(v.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(v.boundingSphere=m.boundingSphere.clone()),v.drawRange.start=m.drawRange.start,v.drawRange.count=m.drawRange.count,v.userData=Object.assign({},m.userData),_.geometry=v}let M=c[E];v.setAttribute(E,new Ci(M.array,M.itemSize,M.normalized))}Ft.prototype.copy.call(_,f),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},am="glTF",uo=12,em={JSON:1313821514,BIN:5130562},Jd=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,uo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==am)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let a=this.header.length-uo,s=new DataView(e,uo),r=0;for(;r<a;){let o=s.getUint32(r,!0);r+=4;let c=s.getUint32(r,!0);if(r+=4,c===em.JSON){let l=new Uint8Array(e,uo+r,o);this.content=n.decode(l)}else if(c===em.BIN){let l=uo+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Zd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,a=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(let h in r){let u=tu[h]||h.toLowerCase();o[u]=r[h]}for(let h in e.attributes){let u=tu[h]||h.toLowerCase();if(r[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Xs[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){a.decodeDracoFile(h,function(p){for(let f in p.attributes){let y=p.attributes[f],b=c[f];b!==void 0&&(y.normalized=b)}u(p)},o,l,mn,d)})})}},$d=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),a=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*a,e.offset.x,-e.repeat.x*a,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Qd=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},Dl=class extends hi{constructor(e,t,n,a){super(e,t,n,a)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a*3+a;for(let r=0;r!==a;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=a-t,u=(n-t)/h,d=u*u,p=d*u,f=e*l,y=f-l,b=-2*p+3*d,x=p-d,g=1-b,_=x-d+u;for(let v=0;v!==o;v++){let E=r[y+v+o],M=r[y+v+c]*h,m=r[f+v+o],S=r[f+v]*h;s[v]=g*E+_*M+b*m+x*S}return s}},o_=new vt,eu=class extends Dl{interpolate_(e,t,n,a){let s=super.interpolate_(e,t,n,a);return o_.fromArray(s).normalize().toArray(s),s}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tm={9728:Pt,9729:kt,9984:Os,9985:Uc,9986:$r,9987:pi},nm={33071:Fn,33648:gs,10497:Qi},Id={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ua={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},c_={CUBICSPLINE:void 0,LINEAR:Ra,STEP:wa},Cd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function l_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ui})),i.DefaultMaterial}function Xa(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function h_(i,e,t){let n=!1,a=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(a=!0),u.COLOR_0!==void 0&&(s=!0),n&&a&&s)break}if(!n&&!a&&!s)return Promise.resolve(i);let r=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;r.push(d)}if(a){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),a&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function d_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,a=t.length;n<a;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function u_(i){let e,t=i.extensions&&i.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Nd(t.attributes):e=i.indices+":"+Nd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,a=i.targets.length;n<a;n++)e+=":"+Nd(i.targets[n]);return e}function Nd(i){let e="",t=Object.keys(i).sort();for(let n=0,a=t.length;n<a;n++)e+=t[n]+":"+i[t[n]]+";";return e}function nu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function f_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var p_=new $e,iu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new r_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,a=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);a=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||s&&r<98?(this.textureLoader=new Gr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Xr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ns(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let o={scene:r[0][a.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:a.asset,parser:n,userData:{}};return Xa(s,o,a),yi(o,a),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let a=0,s=t.length;a<s;a++){let r=t[a].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let a=0,s=e.length;a<s;a++){let r=e[a];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let a=n.clone(),s=(r,o)=>{let c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(let[l,h]of r.children.entries())s(h,o.children[l])};return s(n,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let a=e(t[n]);if(a)return a}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let a=0;a<t.length;a++){let s=e(t[a]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,a=this.cache.get(n);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(n,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let a=this.options;return new Promise(function(s,r){n.load(Fi.resolveURL(t.uri,a.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let a=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+a)})}loadAccessor(e){let t=this,n=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){let r=Id[a.type],o=Xs[a.componentType],c=a.normalized===!0,l=new o(a.count*r);return Promise.resolve(new It(l,r,c))}let s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(r){let o=r[0],c=Id[a.type],l=Xs[a.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=a.byteOffset||0,p=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,f=a.normalized===!0,y,b;if(p&&p!==u){let x=Math.floor(d/p),g="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+x+":"+a.count,_=t.cache.get(g);_||(y=new l(o,x*p,a.count*p/h),_=new Ms(y,p/h),t.cache.add(g,_)),b=new Ss(_,c,d%p/h,f)}else o===null?y=new l(a.count*c):y=new l(o,d,a.count*c),b=new It(y,c,f);if(a.sparse!==void 0){let x=Id.SCALAR,g=Xs[a.sparse.indices.componentType],_=a.sparse.indices.byteOffset||0,v=a.sparse.values.byteOffset||0,E=new g(r[1],_,a.sparse.count*x),M=new l(r[2],v,a.sparse.count*c);o!==null&&(b=new It(b.array.slice(),b.itemSize,b.normalized)),b.normalized=!1;for(let m=0,S=E.length;m<S;m++){let w=E[m];if(b.setX(w,M[m*c]),c>=2&&b.setY(w,M[m*c+1]),c>=3&&b.setZ(w,M[m*c+2]),c>=4&&b.setW(w,M[m*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}b.normalized=f}return b})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],o=this.textureLoader;if(r.uri){let c=n.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let a=this,s=this.json,r=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[r.sampler]||{};return h.magFilter=tm[d.magFilter]||kt,h.minFilter=tm[d.minFilter]||pi,h.wrapS=nm[d.wrapS]||Qi,h.wrapT=nm[d.wrapT]||Qi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pt&&h.minFilter!==kt,a.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,a=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let r=a.images[e],o=self.URL||self.webkitURL,c=r.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(p,f){t.parse(d,p,f)})});else{if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(d){l=!0;let p=new Blob([d],{type:r.mimeType});return c=o.createObjectURL(p),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(p,f){let y=p;t.isImageBitmapLoader===!0&&(y=function(b){let x=new Xt(b);x.needsUpdate=!0,p(x)}),t.load(Fi.resolveURL(d,s.path),y,void 0,f)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),yi(d,r),d.userData.mimeType=r.mimeType||f_(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,a){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[bt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(r);r=s.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,c)}}return a!==void 0&&(r.colorSpace=a),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,a=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new na,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new As,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(a||s||r){let o="ClonedMaterial:"+n.uuid+":";a&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),r&&(c.flatShading=!0),a&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return qt}loadMaterial(e){let t=this,n=this.json,a=this.extensions,s=n.materials[e],r,o={},c=s.extensions||{},l=[];if(c[bt.KHR_MATERIALS_UNLIT]){let u=a[bt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),l.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new ke(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],mn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,zt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Lt);let h=s.alphaMode||Cd.OPAQUE;if(h===Cd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Cd.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==tn&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new _e(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&r!==tn&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==tn){let u=s.emissiveFactor;o.emissive=new ke().setRGB(u[0],u[1],u[2],mn)}return s.emissiveTexture!==void 0&&r!==tn&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,zt)),Promise.all(l).then(function(){let u=new r(o);return s.name&&(u.name=s.name),yi(u,s),t.associations.set(u,{materials:e}),s.extensions&&Xa(a,u,s),u})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,a=this.primitiveCache;function s(o){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return im(c,o,t)})}let r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=u_(l),u=a[h];if(u)r.push(u.promise);else{let d;l.extensions&&l.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=im(new St,l,t),l.mode===Vn.TRIANGLE_STRIP?d=d.then(p=>Rd(p,so)):l.mode===Vn.TRIANGLE_FAN&&(d=d.then(p=>Rd(p,zs))),a[h]={primitive:l,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,a=this.extensions,s=n.meshes[e],r=s.primitives,o=[];for(let c=0,l=r.length;c<l;c++){let h=r[c].material===void 0?l_(this.cache):this.getDependency("material",r[c].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,f=h.length;p<f;p++){let y=h[p],b=r[p],x,g=l[p];if(b.mode===Vn.TRIANGLES||b.mode===Vn.TRIANGLE_STRIP||b.mode===Vn.TRIANGLE_FAN||b.mode===void 0){let _=s.isSkinnedMesh===!0,v=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");_&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=_&&v?new Mr(y,g):new Et(y,g),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(b.mode===Vn.LINES)x=new Er(y,g);else if(b.mode===Vn.LINE_STRIP)x=new La(y,g);else if(b.mode===Vn.LINE_LOOP)x=new Ar(y,g);else if(b.mode===Vn.POINTS)x=new Kn(y,g);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);Object.keys(x.geometry.morphAttributes).length>0&&d_(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),yi(x,s),b.extensions&&Xa(a,x,b),t.assignFinalMaterial(x),u.push(x)}for(let p=0,f=u.length;p<f;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Xa(a,u[0],s),u[0];let d=new Vt;s.extensions&&Xa(a,d,s),t.associations.set(d,{meshes:e});for(let p=0,f=u.length;p<f;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(Qt.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(t=new za(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let a=0,s=t.joints.length;a<s;a++)n.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){let s=a.pop(),r=a,o=[],c=[];for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u){o.push(u);let d=new $e;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Sr(o,c)})}loadAnimation(e){let t=this.json,n=this,a=t.animations[e],s=a.name?a.name:"animation_"+e,r=[],o=[],c=[],l=[],h=[];for(let u=0,d=a.channels.length;u<d;u++){let p=a.channels[u],f=a.samplers[p.sampler],y=p.target,b=y.node,x=a.parameters!==void 0?a.parameters[f.input]:f.input,g=a.parameters!==void 0?a.parameters[f.output]:f.output;y.node!==void 0&&(r.push(this.getDependency("node",b)),o.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",g)),l.push(f),h.push(y))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],f=u[2],y=u[3],b=u[4],x=[];for(let _=0,v=d.length;_<v;_++){let E=d[_],M=p[_],m=f[_],S=y[_],w=b[_];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let T=n._createAnimationTracks(E,M,m,S,w);if(T)for(let R=0;R<T.length;R++)x.push(T[R])}let g=new Jn(s,void 0,x);return yi(g,a),g})}createNodeMesh(e){let t=this.json,n=this,a=t.nodes[e];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,a.mesh,s);return a.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=a.weights.length;c<l;c++)o.morphTargetInfluences[c]=a.weights[c]}),r})}loadNode(e){let t=this.json,n=this,a=t.nodes[e],s=n._loadNodeShallow(e),r=[],o=a.children||[];for(let l=0,h=o.length;l<h;l++)r.push(n.getDependency("node",o[l]));let c=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([s,Promise.all(r),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,p_)});for(let p=0,f=u.length;p<f;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,f=u[0];h.pivot=new B().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],f.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?a.createUniqueName(s.name):"",o=[],c=a._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(a.getDependency("camera",s.camera).then(function(l){return a._getNodeRef(a.cameraCache,s.camera,l)})),a._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new Es:l.length>1?h=new Vt:l.length===1?h=l[0]:h=new Ft,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=r),yi(h,s),s.extensions&&Xa(n,h,s),s.matrix!==void 0){let u=new $e;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!a.associations.has(h))a.associations.set(h,{});else if(s.mesh!==void 0&&a.meshCache.refs[s.mesh]>1){let u=a.associations.get(h);a.associations.set(h,{...u})}return a.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],a=this,s=new Vt;n.name&&(s.name=a.createUniqueName(n.name)),yi(s,n),n.extensions&&Xa(t,s,n);let r=n.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(a.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?s.add(Ll(d)):s.add(d)}let l=h=>{let u=new Map;for(let[d,p]of a.associations)(d instanceof hn||d instanceof Xt)&&u.set(d,p);return h.traverse(d=>{let p=a.associations.get(d);p!=null&&u.set(d,p)}),u};return a.associations=l(s),s})}_createAnimationTracks(e,t,n,a,s){let r=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}ua[s.path]===ua.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(ua[s.path]){case ua.weights:h=Li;break;case ua.rotation:h=Ui;break;case ua.translation:case ua.scale:h=ra;break;default:n.itemSize===1?h=Li:h=ra;break}let u=a.interpolation!==void 0?c_[a.interpolation]:Ra,d=this._getArrayFromAccessor(n);for(let p=0,f=c.length;p<f;p++){let y=new h(c[p]+"."+ua[s.path],t.array,d,u);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),r.push(y)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=nu(t.constructor),a=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)a[s]=t[s]*n;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let a=this instanceof Ui?eu:Dl;return new a(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function m_(i,e,t){let n=e.attributes,a=new wn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(a.set(new B(c[0],c[1],c[2]),new B(l[0],l[1],l[2])),o.normalized){let h=nu(Xs[o.componentType]);a.min.multiplyScalar(h),a.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new B,c=new B;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let y=nu(Xs[d.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}i.boundingBox=a;let r=new ln;a.getCenter(r.center),r.radius=a.min.distanceTo(a.max)/2,i.boundingSphere=r}function im(i,e,t){let n=e.attributes,a=[];function s(r,o){return t.getDependency("accessor",r).then(function(c){i.setAttribute(o,c)})}for(let r in n){let o=tu[r]||r.toLowerCase();o in i.attributes||a.push(s(n[r],o))}if(e.indices!==void 0&&!i.index){let r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});a.push(r)}return gt.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),yi(i,e),m_(i,e,t),Promise.all(a).then(function(){return e.targets!==void 0?h_(i,e.targets,t):i})}async function ru(i){let e=new Uint8Array(await new Blob(i).arrayBuffer());return e[0]!==31||e[1]!==139?e.buffer:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var au={},su=i=>au[i]??=fetch(i+".bin.gz?v=a45d3214d4").then(e=>{if(!e.ok)throw Error(e.status);return e.arrayBuffer()}).catch(e=>{throw delete au[i],e}),sm=()=>{su("deporte").catch(()=>{}).then(()=>su("urbano")).catch(()=>{})};function rm({raiz:i,ropa:e,filtro:t=8,nueva:n,cambia:a,gira:s}){let r={calle:Promise.resolve()},o="calle",c=l=>r[l]??=(async()=>{let h=await new qs().parseAsync(Nl(await ru([await su(l)])),""),u=[];au[l]=null;let d=null;i.traverse(f=>{f.name.startsWith("Ropa_")&&f.isSkinnedMesh&&(d??=f)}),h.scene.traverse(f=>{f.isSkinnedMesh&&u.push(f)});let p=new Map(d.skeleton.bones.map((f,y)=>[f.name,y]));if(!u.length||u.some(f=>f.skeleton.bones.some((y,b)=>p.get(y.name)!==b)))throw Error("huesos");for(let f of u)f.visible=!1,f.frustumCulled=!1,f.castShadow=f.receiveShadow=!0,f.material.map&&(f.material.map.anisotropy=t),d.parent.add(f),f.bind(d.skeleton,d.bindMatrix);e.suma(u),n?.(u)})().catch(h=>{throw delete r[l],h});return{trae:c,async pon(l,h){if(o=l,await c(l),h?.(),o!==l)return;let u=()=>{if(o===l){e.pon(l);try{localStorage.setItem("dise-traje",l)}catch{}a(l)}};s&&e.cual!==l?await s(u,l):u()},tiene:l=>e.tiene(l),get cual(){return e.cual},get guardado(){try{let l=localStorage.getItem("dise-traje");return l==="deporte"||l==="urbano"?l:"calle"}catch{return"calle"}}}}var ou=(function(){var i="b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuecj:Gdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXq;y;WeQdbk;r:herYue99iuY99Xue9:D998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:H:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd:m:H:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbhLasc:Cefasyd;8egecdtfaLBdbasaLBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:H:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:H:cjbHjjjjbbhOasc:Cefasyd;8egHcdtfaOBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhQasc:Cefasyd;8egHcdtfaQBdbasaHcefBd;8eaOaQaialavazasc:Cefz:djjjbalcbyd1:H:cjbHjjjjbbhYasc:Cefasyd;8egHcdtfaYBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8ea3cbyd1:H:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaHcFeaez:tjjjbh5aAcFeaez:tjjjbh8EdnalTmbindnaLa8AgAcefg8AcdtfydbgCaLaAcdtgefydbgHSmbaCaH9Rh8FaEaHcitfhaa8Eaefhha5aefhKcbhCindndnaaaCcitfydbgXaA9hmbaKaABdbahaABdbxekdnaLaXcdtggfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheinaeydbaASmdaecwfheaHcufgHmbkka8EagfgeaAaXaeydbcuSEBdbaKaXaAaKydbcuSEBdbkaCcefgCa8F9hmbkka8Aal9hmbkaOhHaQhAa5hXa8EhCcbheindndnaeaHydbgK9hmbdnaeaAydbgK9hmbaXydbhKdnaCydbg8Fcu9hmbaKcu9hmbaYaefcb86bbxikdna8FcuSmbaKcuSmbaea8FSmbaOa8FcdtfydbaOaKcdtfydb9hmbaYaefcd86bbxikaYaefhadnaea8FSmbaeaKSmbaace86bbxikaacl86bbxdkdnaeaQaKcdtg8Ffydb9hmbdnaCydbgacuSmbaeaaSmbaXydbggcuSmbaeagSmba8Ea8FfydbghcuSmbahaKSmba5a8Ffydbg8FcuSmba8FaKSmbdnaOaacdtfydbgKaOa8Fcdtfydb9hmbaKaOagcdtfydbg8FSmba8FaOahcdtfydb9hmbaYaefcd86bbxlkaYaefcl86bbxikaYaefcl86bbxdkaYaefcl86bbxekaYaefaYaKfRbb86bbkaHclfhHaAclfhAaXclfhXaCclfhCalaecefge9hmbkdnamcaGTmbcbh8JindndnaYa8Jfg8KRbbg8Lc9:fPibebekdndndnaOa8Jcdtfydbgea8J9hmbdnaqmbcbh8FxdkdnazTmbcbh8Fa8JheinaqazaecdtgefydbfRbbce4a8FVceGh8FaQaefydbgea8J9hmbxikkcbh8Fa8JheinaqaefRbbce4a8FVceGh8FaQaecdtfydbgea8J9hmbxdkkaYaefRbbhexeka8JheindnaLaecdtg8AfgeclfydbgHaeydbgeSmbaHae9RhgaEaecitfhhaOa8AfhacbhKinahaKcitfydbgXhednindnaLaecdtgCfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheaaydbhAdninaOaeydbcdtfydbaASmeaecwfheaHcufgHTmdxbkkcbhexdkaQaCfydbgeaX9hmbkceheka8FaeVh8FaKcefgKag9hmbkkaQa8Afydbgea8J9hmbka8Lcia8FceGEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaOhHalhAindnaqaeydbfRbbceGTmbaYaHydbfcl86bbkaeclfheaHclfhHaAcufgAmbxdkkaqheaOhHalhAindnaeRbbceGTmbaYaHydbfcl86bbkaecefheaHclfhHaAcufgAmbkkaOhealhAaYhHindnaYaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaAcufgAmbkkamceGTmbaYhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbh8Mcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh8Nasc:Cefasyd;8egecdtfa8NBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Naialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4hgdnazTmbaCcdthhcbh8Fa8Phainaoaza8Fcdtfydbag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbxdkkaCcdthhcbh8Fa8Phainaoa8Fag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbkkcualc8S2gHalc;D;O;f8U0EgXcbyd1:H:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaHz:tjjjbhIcbh8RcbhgdnaCTmbcbh8MaXcbyd1:H:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:H:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:H:cjbHjjjjbbh8Masc:Cefasyd;8egHcdtfa8MBdbasaHcefBd;8ea8Mcbaez:tjjjb8AkdnadTmbcbhKabhHina8NaHclfydbg8Fcx2fgeIdba8NaHydbgacx2fgAIdbg8S:tgRa8NaHcwfydbghcx2fgXIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaXIdba8S:tg8XN:tg8Ya8YNa8WaXIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaOaacdtfydbgXc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaOa8Fcdtfydbg8Fc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaOahcdtfydbgac8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8MTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8MaXcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8Ma8Fcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8Maacltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaHcxfhHaKcifgKad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhHaOhXazhKaIhea8NhAindnaHaXydb9hmbaHh8FdnazTmbaKydbh8Fka80hRdnaqTmbJbbjZa80aqa8FfRbbclGEhRkaecxfg8Fa8FIdbJbbbbMUdbaeczfg8Fa8FIdbJbbbbMUdbaecCfg8Fa8FIdbJbbbbMUdbaeaRaecyfg8FIdbg8YNgRaeIdbMUdbaeclfgaaRaaIdbMUdbaecwfgaaRaaIdbMUdbaecKfgaaaIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgaaaIdbaRaAclfIdbg8XN:tUdbaecafgaaaIdbaRa8VN:tUdbaec8KfgaIdbh81a8Fa8YaRMUdbaaa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaXclfhXaKclfhKaec8SfheaAcxfhAalaHcefgH9hmbkkdnadTmbcbh8Aabhainaba8Acdtfh8FcbhHinaYa8FaHc:G:G:cjbfydbcdtfydbgAfRbbhedndnaYaaaHfydbgXfRbbgKc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaKcufcFeGce0mba5aXcdtfydbaA9hmekdnaecufcFeGce0mba8EaAcdtfydbaX9hmekJbbacJbbacJbbbZaecFeGceSEaKcFeGceSEhUdna8Na8FaHc:K:G:cjbfydbcdtfydbcx2fgeIdwa8NaXcx2fgKIdwg86:tg8Sa8NaAcx2fghIdwa86:tg8Xa8XNahIdbaKIdbg8U:tg80a80NahIdlaKIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaeIdba8U:tg83a80Na8VaeIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaOaXcdtfydbc8S2fgeaeIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaea8Wa8XaRa8XNg8SNMg83aeIdlMUdlaea8Ya81aRa81Ng8WNMg8YaeIdwMUdwaeaca8Va8SNMg8SaeIdxMUdxaeaZa8Wa8VNMgUaeIdzMUdzaea8:a8Xa8WNMg8WaeIdCMUdCaea87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaeIdKMUdKaea89a8XaRNMg8XaeId3MUd3aea85a81aRNMg81aeIdaMUdaaea88a86aRN:tgRaeId8KMUd8KaeaBaeIdyMUdyaIaOaAcdtfydbc8S2fgea80aeIdbMUdbaea83aeIdlMUdlaea8YaeIdwMUdwaea8SaeIdxMUdxaeaUaeIdzMUdzaea8WaeIdCMUdCaea8VaeIdKMUdKaea8XaeId3MUd3aea81aeIdaMUdaaeaRaeId8KMUd8KaeaBaeIdyMUdykaHclfgHcx9hmbkaacxfhaa8Acifg8Aad6mbkaCTmbcbhainJbbbbh80a8Nabaacdtfgeclfydbg8Fcx2fgHIdwa8Naeydbghcx2fgAIdwg8Z:tg8Va8VNaHIdbaAIdbg83:tg8Wa8WNaHIdlaAIdlg85:tg8Xa8XNMMg8Sa8Naecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8PahaC2g8JcdtfhHa8Pa8AaC2gDcdtfhAa8Pa8FaC2g8KcdtfhXa8Z:mh9ca85:mhJa83:mh9eascjdfheaChKJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aXIdbaHIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRa9ca8VNaJa8WNa8Ya9ea8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aHclfhHaXclfhXaAclfhAaeczfheaKcufgKmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Fc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8Jcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8Ra8Kcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8RaDcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbkaacifgaad6mbkkcbhAdndnamcwGgTmbJbbbbh8ScbhScbh9hcbh9ixekcbhSa3cbyd1:H:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ecua9ialabadaOz:fjjjbgXcltaXcjjjjiGEcbyd1:H:cjbHjjjjbbh9hasc:Cefasyd;8egecdtfa9hBdbasaecefBd;8ea9haXa9ia8Nalz:gjjjbJFFuuh8SaXTmba9hheaXhHinaeIdbgRa8Sa8SaR9EEh8SaeclfheaHcufgHmbkaXhSkdnalTmbaLclfheaLydbhXaYhHalhKcbhAincbaeydbg8FaX9RaHRbbcpeGEaAfhAaHcefhHaeclfhea8FhXaKcufgKmbkaAce4hAkcuadaA9Rcifg6cx2a6c;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ecua6cdta6cFFFFi0Ecbyd1:H:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ea3cbyd1:H:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ealcbyd1:H:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8eaxaxNayJbbjZamclGEgZaZN:vh87JbbbbhUdnadak9nmbdna6ci6mbaCclth9oa9kcwfh9pJbbbbh85JbbbbhUinascNefabadalaOz:cjjjbabh8Acbh9qcbh9rinaba9rcdtfhDcbheindnaOa8AaefydbgAcdtghfydbgXaOaDaec:W:G:cjbfydbcdtfydbgHcdtg8JfydbgKSmbaYaHfRbbgacv2aYaAfRbbg8FfRb;a:G:cjbg8La8Fcv2aafg8KRb;a:G:cjbg3VcFeGTmbdnaKaX9nmba8KRb;G:G:cjbcFeGmekdna8FcufcFeGce0mbaaTmba5ahfydbaH9hmekdna8FTmbaacufcFeGce0mba8Ea8JfydbaA9hmeka9ka9qcx2fgXaHaAa3cFeGgKEBdlaXaAaHaKEBdbaXaKa8LGcb9hBdwa9qcefh9qkaeclfgecx9hmbkdna9rcifg9rad9pmba8Acxfh8Aa9qcifa69nmekka9qTmdcbh8KinaIaOa9ka8Kcx2fghydbgKcdtgXfydbg8Ac8S2fgeIdwa8Nahydlg8Fcx2fgHIdwg8WNaeIdzaHIdbg8XNaeIdaMgRaRMMa8WNaeIdlaHIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8VdndnahydwgDmbJFFuuh86xekJbbbbJbbjZaIaOa8Fcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8NaKcx2fgHIdwg81NaeIdzaHIdbg80NaeIdaMgBaBMMa81NaeIdlaHIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNh86ka8VaRNhBdnaCTmbagaKc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8FaC2gacdtfhHa8RaKaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8Vxekaga8Fc8S2fgAIdwa8NaKcx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8RaacltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86dndndnaYaKfRbbc9:fPddbekaQaXfydbgXaKSmbaOa8Fcdtfydbh8Jindndna5aXcdtgafydbgecuSmbaOaecdtfydba8JSmekdna8EaafydbgecuSmbaOaecdtfydba8JSmeka8FhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkaBaR:lMhBaQaafydbgXaK9hmbkkaYa8FfRbbci9hmeaDTmeaQa8FcdtfydbgXa8FSmeindndna5aXcdtgafydbgecuSmbaOaecdtfydba8ASmekdna8EaafydbgecuSmbaOaecdtfydba8ASmekaKhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbka86aR:lMh86aQaafydbgXa8F9hmbxdkkdna8Ea5a5aXfydba8FSEaQaXfydbgacdtfydbgXcu9hmbaQa8FcdtfydbhXkagaac8S2fgAIdwa8NaXcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaXaC2g8AcdtfhHa8RaaaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8VxekagaXc8S2fgAIdwa8Naacx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8Ra8AcltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86kaha86aBa86aB9DgeEUdwahaKa8FaeaDcb9hGgeEBdlaha8FaKaeEBdba8Kcefg8Ka9q9hmbkascjdfcbcj;qbz:tjjjb8Aa9phea9qhHinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgAydbhXaAaHBdbaXaHfhHaeclfgecj;qb9hmbkcbhea9phHinascjdfaHydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba0aAcdtfaeBdbaHcxfhHa9qaecefge9hmbkadak9RgAci9Uh9sdnalTmbcbhea9mhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9ta9ncbalz:tjjjbh3aAcO9Uh9ua9sce4h9rcbh8Lcbh8Kdnina9ka0a8Kcdtfydbcx2fg8JIdwgRa879Emea8La9s9pmeJFFuuh8Vdna9ra9q9pmba9ka0a9rcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9u0mdkdna3aOa8JydlgDcdtg9vfg8AydbgAfg9wRbba3aOa8Jydbghcdtg9xfydbgefg9yRbbVmbaYahfRbbh9zdndnaLaecdtfgHclfydbgXaHydbgHSmbaXaH9RhXa8NaAcx2fh8Fa8Naecx2fhaaEaHcitfheindna9maeydbcdtfydbgHaASmba9maeclfydbcdtfydbgKaASmbaHaKSmba8NaKcx2fgKIdba8NaHcx2fgHIdbg8W:tgRaaIdlaHIdlg8X:tg80NaKIdla8X:tg8VaaIdba8W:tgBN:tg8YaRa8FIdla8X:tg86Na8Va8FIdba8W:tg8UN:tg8XNa8VaaIdwaHIdwg81:tg8ZNaKIdwa81:tg8Wa80N:tg80a8Va8FIdwa81:tg83Na8Wa86N:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaXcufgXmbkkdndndndna9zc9:fPdebdkahheina8AydbhAdndna5aecdtgHfydbgecuSmbaOaecdtfydbaASmekdna8EaHfydbgecuSmbaOaecdtfydbaASmekaDheka9maHfaeBdbaQaHfydbgeah9hmbxikkdna8Ea5a5a9xfydbaDSEaQa9xfydbghcdtfydbgecu9hmbaQa9vfydbheka9ma9xfaDBdbaehDka9mahcdtfaDBdbka9yce86bba9wce86bba8JIdwgRaUaUaR9DEhUa9tcefh9tcecda9zceSEa8Lfh8Lxeka9rcefh9rka8Kcefg8Ka9q9hmbkka9tTmddnalTmbcbh8Fcbhhindna9mahcdtgefydbgAahSmbaOaAcdtfydbh8AdnahaOaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya8MTmba8Ma8Acltfgea8MahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmbagaAc8S2fgeagahc8S2gDfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9oaA2haa8RhHaChXinaHaafgeaHa8FfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8JmbJbbbbJbbjZaIaDfgeIdygR:vaRJbbbb9BEaeIdwa8Na8Acx2fgHIdwgRNaeIdzaHIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaHIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85ka8Fa9ofh8Fahcefghal9hmbkcbhHa5heindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa5aXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkcbhHa8EheindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa8EaXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkka85aUaCEh85cbhHabhecbhAindnaOa9maeydbcdtfydbg8FcdtfydbgXaOa9maeclfydbcdtfydbgacdtfydbgKSmbaXaOa9maecwfydbcdtfydbg8AcdtfydbghSmbaKahSmbabaHcdtfgXa8FBdbaXcwfa8ABdbaXclfaaBdbaHcifhHkaecxfheaAcifgAad6mbkdndnaTmbaHhdxekdnaHak0mbaHhdxekdna8Sa859FmbaHhdxekJFFuuh8ScbhdabhecbhAindna9ha9iaeydbgXcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9AabadcdtfgKaXBdbaKclfa9A83dbaRa8Sa8SaR9EEh8SadcifhdkaecxfheaAcifgAaH6mbkkadak0mbxdkkascNefabadalaOz:cjjjbkdndnadak0mbadhaxekdnaTmbadhaxekdna8Sa879FmbadhaxekcehKina8SJbb;aZNgRa87aRa879DEh8WJbbbbhRdnaSTmba9hheaShHinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaHcufgHmbkkJFFuuh8ScbhaabhecbhHindna9ha9iaeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9AabaacdtfgXaABdbaXclfa9A83dba8Va8Sa8Sa8V9EEh8SaacifhakaecxfheaHcifgHad6mbkdnaKaaad9hVceGmbadhaxdkaRaUaUaR9DEhUaaak9nmecbhKaahda8Sa879FmbkkdnamcjjjjdGTmba9ncbalz:tjjjbh8AdnaaTmbabheaahHina8AaeydbgAfce86bba8AaOaAcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabaaalaOz:cjjjbdndnalTmbcbhXindna8AaXfRbbTmbdnaYaXfRbbgecl0mbceaetcQGmekdnaOaXcdtg8FfydbgeaXSmba8NaXcx2fgHa8Naecx2fgeydwBdwaHae8Pdb83dbxekaIaXc8S2fgKIdygcacJL:3;rUNgRMh87aKIdwg9BaRMh8SaKIdlg9CaRMh8UaKIdbg9DaRMh81aKIdag9EaRa8NaXcx2fg8JIdwg88N:th8ZaKId3g9FaRa8JIdlg89N:th83aKIdKg9Ga8JIdbg8:aRN:th80JbbbbhnaKIdCg9HJbbbbMh85aKIdzg9IJbbbbMhBaKIdxg9JJbbbbMh86dndnaCTmbaXhAinJbbbba87agaAc8S2fgHIdygR:vaRJbbbb9BEhRa8RaAaC2cltfheaHIdaa87Na8ZMh8ZaHId3a87Na83Mh83aHIdKa87Na80Mh80aHIdCa87Na85Mh85aHIdza87NaBMhBaHIdxa87Na86Mh86aHIdwa87Na8SMh8SaHIdla87Na8UMh8UaHIdba87Na81Mh81aChHina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaHcufgHmbkaQaAcdtfydbgAaX9hmbka8MTmba8MaXcltfgeIdxhxaeIdwh9caeIdlhJaeIdbhRxekJbbbbhxJbbbbh9cJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83a9caRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vg9c:mhJdnJbbbbaRaRa81:vg9eN:ta86a9cN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80Nax:tMMa86:vhnka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:manNa8W:ma8ZanNa83aB:vMgBNa8V:maJanNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aLa8FfgeclfydbgHaeydbge9RhhaEaecitfh8FJbbbbhRdnaHaeSgDmbJbbbbhRa8FheahhAina8Naeclfydbcx2fgHIdwa88:tg8Va8VNaHIdba8::tg8Va8VNaHIdla89:tg8Va8VNMMg8Va8Naeydbcx2fgHIdwa88:tg8Wa8WNaHIdba8::tg8Wa8WNaHIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaKId8KhndnaDmbina8Na8Fclfydbcx2fgeIdba8Na8Fydbcx2fgHIdbg8W:tgRa89aHIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aHIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9Fmda8Fcwfh8FahcufghmbkkJbbbbJbbjZac:vacJbbbb9BEgRa9BaBNa9Ia87Na9EMg8Va8VMMaBNa9Ca85Na9HaBNa9FMg8Va8VMMa85Na9Da87Na9Ja85Na9GMg8Va8VMMa87NanMMM:lNaRa9Ba88Na9Ia8:Na9EMg8Va8VMMa88Na9Ca89Na9Ha88Na9FMg8Va8VMMa89Na9Da8:Na9Ja89Na9GMg8Va8VMMa8:NanMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaXcefgXal9hmbkdnaCmbcbhCxdkcbhXindna8AaXfRbbTmbaOaXcdtgefydbaX9hmbaYaXfhhaQaefh8Ja8NaXcx2fhAa8PaXaC2cdtfhDcbhEincuhLdnahRbbci9hmbaXhLa8JydbgeaXSmba8PaEcdtgHfhKaDaHfIdbhRaXhLinaLhHcuhLdnaKaeaC2cdtfIdbaR9CmbaHcuSmbaHhLagaec8S2fIdyagaHc8S2fIdy9ETmbaehLkaQaecdtfydbgeaX9hmbkka8PaEcdtfhKa8RaEcltfh8FaXheinaKaeaC2cdtfJbbbbJbbjZagaeaLaLcuSEgHc8S2fIdygR:vaRJbbbb9BEa8FaHaC2cltfgHIdwaAIdwNaHIdbaAIdbNaHIdlaAIdlNMMaHIdxMNUdbaQaecdtfydbgeaX9hmbkaEcefgEaC9hmbkkaXcefgXal9hmbxdkkaCmbcbhCkaiavaoarawaCala8Na8Pazasayasc1efaYa8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaaTmbabhecbhLinaYaeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna5aAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8EaOcdtfydbaASEhCkaeaQaCVaAVBdbaYaOfRbbc3th8Fcjjjj94hCcjjjj94hQdna5aOcdtfydbaHSmbcjjjj94cba8EaHcdtfydbaOSEhQkaKa8FaQVaOVBdbaYaHfRbbc3thOdna5aHcdtfydbaASmbcjjjj94cba8EaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaa6mbkkdnazTmbaaTmbaaheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPaZaU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd:m:H:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8Kjjjjbaak;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:H:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:H:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:g8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:H:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:H:cjbHjjjjbbgKBdCaqciBd2aqamcbyd1:H:cjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0EhvkcbhXaqavcbyd1:H:cjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinaxaiclfydbgrcx2fgvIdbaxaiydbgocx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaocdtfydbgvazarcdtfydbgASavazaYcdtfydbgrSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOarc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiaXcifgXad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:H:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:H:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaPmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd1:H:cjbHjjjjbbgHBdyaHcFeaiz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd:m:H:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:H:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd1:H:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:H:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd:m:H:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk:WCoDud99vue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:H:cjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:H:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhCcbhXadhQcbhLinaeaCcufgiaeai9iEaPcefaeaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kdnaQ:ZgKaH:taD:YgOaC:Y:tg8ENaX:Zg8Fa3:Zga:tNa8FaH:taOaP:Y:tghNaaaK:tNMggJbbbb9BmbaKa8F:taha8EaaaH:tNNNag:vaOMhOkaPaDa3ar0giEhPaXa3aiEhXdna3arSmbaDaCaiEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaCfcd9Theka3aQaiEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekcbhiawakcbyd1:H:cjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgCfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aCfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:H:cjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgCaDcFFFFi0Egicbyd1:H:cjbHjjjjbbgeBdaawcoBd2awaicbyd1:H:cjbHjjjjbbgEBd8KaecFeaCz:tjjjbh3dnadTmbaoJbbjZJbbjZaK:vaPceSENgOaONhKaxcdthxalheinaKaec;8:G:cjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aCzMjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd:m:H:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:H:cjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd:m:H:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd:q:H:cjbgeabcifc98GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:H:cjbgeabcrfc94GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:H:cjbge9Rcifc98GaefgbBd:q:H:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Kedbcj:Gdk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1:Hdkxebbbdbbb:G:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(a(i),{}).then(function(g){t=g.instance,t.exports.__wasm_call_ctors()});function a(g){for(var _=new Uint8Array(g.length),v=0;v<g.length;++v){var E=g.charCodeAt(v);_[v]=E>96?E-97:E>64?E-39:E+4}for(var M=0,v=0;v<g.length;++v)_[M++]=_[v]<60?e[_[v]]:(_[v]-60)*64+_[++v];return _.buffer.slice(0,M)}function s(g){if(!g)throw new Error("Assertion failed")}function r(g){return new Uint8Array(g.buffer,g.byteOffset,g.byteLength)}function o(g,_,v,E){var M=t.exports.sbrk,m=M(v*4),S=M(v*E*4),w=new Uint8Array(t.exports.memory.buffer);w.set(r(_),S),g(m,S,v,E*4),w=new Uint8Array(t.exports.memory.buffer);var T=new Uint32Array(v);return new Uint8Array(T.buffer).set(w.subarray(m,m+v*4)),M(m-M(0)),T}function c(g,_,v){var E=t.exports.sbrk,M=E(_.length*4),m=E(v*4),S=new Uint8Array(t.exports.memory.buffer),w=r(_);S.set(w,M);var T=g(m,M,_.length,v);S=new Uint8Array(t.exports.memory.buffer);var R=new Uint32Array(v);new Uint8Array(R.buffer).set(S.subarray(m,m+v*4)),E(M-E(0));for(var L=0;L<_.length;++L)_[L]=R[_[L]];return[R,T]}function l(g){for(var _=0,v=0;v<g.length;++v){var E=g[v];_=_<E?E:_}return _}function h(g,_,v,E,M,m,S,w,T){var R=t.exports.sbrk,L=R(4),U=R(v*4),F=R(M*m),P=R(v*4),q=new Uint8Array(t.exports.memory.buffer);q.set(r(E),F),q.set(r(_),P);var G=g(U,P,v,F,M,m,S,w,T,L);q=new Uint8Array(t.exports.memory.buffer);var W=new Uint32Array(G);r(W).set(q.subarray(U,U+G*4));var Z=new Float32Array(1);return r(Z).set(q.subarray(L,L+4)),R(L-R(0)),[W,Z[0]]}function u(g,_,v,E,M,m,S,w,T,R,L,U,F){var P=t.exports.sbrk,q=P(4),G=P(v*4),W=P(M*m),Z=P(M*w),z=P(T.length*4),ie=P(v*4),le=R?P(M):0,Me=new Uint8Array(t.exports.memory.buffer);Me.set(r(E),W),Me.set(r(S),Z),Me.set(r(T),z),Me.set(r(_),ie),R&&Me.set(r(R),le);var K=g(G,ie,v,W,M,m,Z,w,z,T.length,le,L,U,F,q);Me=new Uint8Array(t.exports.memory.buffer);var ce=new Uint32Array(K);r(ce).set(Me.subarray(G,G+K*4));var be=new Float32Array(1);return r(be).set(Me.subarray(q,q+4)),P(q-P(0)),[ce,be[0]]}function d(g,_,v,E,M,m,S,w,T,R,L,U,F){var P=t.exports.sbrk,q=P(4),G=P(M*m),W=P(M*w),Z=P(T.length*4),z=P(v*4),ie=R?P(M):0,le=new Uint8Array(t.exports.memory.buffer);le.set(r(E),G),le.set(r(S),W),le.set(r(T),Z),le.set(r(_),z),R&&le.set(r(R),ie);var Me=g(z,v,G,M,m,W,w,Z,T.length,ie,L,U,F,q);le=new Uint8Array(t.exports.memory.buffer),r(_).set(le.subarray(z,z+Me*4)),r(E).set(le.subarray(G,G+M*m)),r(S).set(le.subarray(W,W+M*w));var K=new Float32Array(1);return r(K).set(le.subarray(q,q+4)),P(q-P(0)),[Me,K[0]]}function p(g,_,v,E){var M=t.exports.sbrk,m=M(v*E),S=new Uint8Array(t.exports.memory.buffer);S.set(r(_),m);var w=g(m,v,E);return M(m-M(0)),w}function f(g,_,v,E,M,m,S,w){var T=t.exports.sbrk,R=T(w*4),L=T(v*E),U=M?T(v*m):0,F=new Uint8Array(t.exports.memory.buffer);F.set(r(_),L),M&&F.set(r(M),U);var P=g(R,L,v,E,U,m,S,w);F=new Uint8Array(t.exports.memory.buffer);var q=new Uint32Array(P);return r(q).set(F.subarray(R,R+P*4)),T(R-T(0)),q}function y(g,_,v,E,M,m,S,w,T){var R=t.exports.sbrk,L=R(4),U=R(v*4),F=R(M*m),P=R(v*4),q=S?R(M):0,G=new Uint8Array(t.exports.memory.buffer);G.set(r(E),F),G.set(r(_),P),S&&G.set(r(S),q);var W=g(U,P,v,F,M,m,q,w,T,L);G=new Uint8Array(t.exports.memory.buffer);var Z=new Uint32Array(W);r(Z).set(G.subarray(U,U+W*4));var z=new Float32Array(1);return r(z).set(G.subarray(L,L+4)),R(L-R(0)),[Z,z[0]]}function b(g,_,v,E,M,m,S){var w=t.exports.sbrk,T=w(v*4),R=w(M*m),L=w(v*4),U=new Uint8Array(t.exports.memory.buffer);U.set(r(E),R),U.set(r(_),L);var F=g(T,L,v,R,M,m,S);U=new Uint8Array(t.exports.memory.buffer);var P=new Uint32Array(F);return r(P).set(U.subarray(T,T+F*4)),w(T-w(0)),P}var x={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(g){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0);var _=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),v=c(t.exports.meshopt_optimizeVertexFetchRemap,_,l(g)+1);if(g!==_)for(var E=0;E<_.length;++E)g[E]=_[E];return v},generatePositionRemap:function(g,_){return s(g instanceof Float32Array),s(g.length%_==0),s(_>=3),o(t.exports.meshopt_generatePositionRemap,g,g.length/_,_)},simplify:function(g,_,v,E,M,m){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(E>=0&&E<=g.length),s(E%3==0),s(M>=0);for(var S=0,w=0;w<(m?m.length:0);++w)s(m[w]in x),S|=x[m[w]];var T=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),R=h(t.exports.meshopt_simplify,T,g.length,_,_.length/v,v*4,E,M,S);return R[0]=g instanceof Uint32Array?R[0]:new g.constructor(R[0]),R},simplifyWithAttributes:function(g,_,v,E,M,m,S,w,T,R){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(E instanceof Float32Array),s(E.length==M*(_.length/v)),s(M>=0),s(S==null||S instanceof Uint8Array),s(S==null||S.length==_.length/v),s(w>=0&&w<=g.length),s(w%3==0),s(T>=0),s(Array.isArray(m)),s(M>=m.length),s(m.length<=32);for(var L=0;L<m.length;++L)s(m[L]>=0);for(var U=0,L=0;L<(R?R.length:0);++L)s(R[L]in x),U|=x[R[L]];var F=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),P=u(t.exports.meshopt_simplifyWithAttributes,F,g.length,_,_.length/v,v*4,E,M*4,new Float32Array(m),S,w,T,U);return P[0]=g instanceof Uint32Array?P[0]:new g.constructor(P[0]),P},simplifyWithUpdate:function(g,_,v,E,M,m,S,w,T,R){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(E instanceof Float32Array),s(E.length==M*(_.length/v)),s(M>=0),s(S==null||S instanceof Uint8Array),s(S==null||S.length==_.length/v),s(w>=0&&w<=g.length),s(w%3==0),s(T>=0),s(Array.isArray(m)),s(M>=m.length),s(m.length<=32);for(var L=0;L<m.length;++L)s(m[L]>=0);for(var U=0,L=0;L<(R?R.length:0);++L)s(R[L]in x),U|=x[R[L]];var F=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),P=d(t.exports.meshopt_simplifyWithUpdate,F,g.length,_,_.length/v,v*4,E,M*4,new Float32Array(m),S,w,T,U);if(g!==F)for(var L=0;L<P[0];++L)g[L]=F[L];return P},getScale:function(g,_){return s(g instanceof Float32Array),s(g.length%_==0),s(_>=3),p(t.exports.meshopt_simplifyScale,g,g.length/_,_*4)},simplifyPoints:function(g,_,v,E,M,m){return s(g instanceof Float32Array),s(g.length%_==0),s(_>=3),s(v>=0&&v<=g.length/_),E?(s(E instanceof Float32Array),s(E.length%M==0),s(M>=3),s(g.length/_==E.length/M),f(t.exports.meshopt_simplifyPoints,g,g.length/_,_*4,E,M*4,m||0,v)):f(t.exports.meshopt_simplifyPoints,g,g.length/_,_*4,void 0,0,0,v)},simplifySloppy:function(g,_,v,E,M,m){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(E==null||E instanceof Uint8Array),s(E==null||E.length==_.length/v),s(M>=0&&M<=g.length),s(M%3==0),s(m>=0);var S=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),w=y(t.exports.meshopt_simplifySloppy,S,g.length,_,_.length/v,v*4,E,M,m);return w[0]=g instanceof Uint32Array?w[0]:new g.constructor(w[0]),w},simplifyPrune:function(g,_,v,E){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(_ instanceof Float32Array),s(_.length%v==0),s(v>=3),s(E>=0);var M=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),m=b(t.exports.meshopt_simplifyPrune,M,g.length,_,_.length/v,v*4,E);return m=g instanceof Uint32Array?m:new g.constructor(m),m}}})();var g_=[.13,.06],b_=[.02,.05],om=2.6,cu=(i,e)=>{let t=new Float32Array(i.count*e),n=i.isInterleavedBufferAttribute?i.data.array:i.array,a=i.isInterleavedBufferAttribute?i.data.stride:i.itemSize,s=i.offset||0,r=i.normalized?1/(2**(8*n.BYTES_PER_ELEMENT-(n instanceof Uint8Array||n instanceof Uint16Array?0:1))-1):1;for(let o=0;o<i.count;o++)for(let c=0;c<e;c++)t[o*e+c]=n[o*a+s+c]*r;return t};async function cm(i){await ou.ready;let e=new WeakMap,t=new B,n=(o,c)=>{let l=c==="Pelo"?[.3,.08]:o.index.count<3e4?[.4,.12]:g_,h=c==="Pelo"?[.006,.05]:o.index.count<3e4?[.006,.05]:b_,u=new Uint32Array(o.index.array),d=o.userData,p=[d.urbano,d.sinTapar].map(w=>w??u.length),f=[0,...p,u.length],y=p[0]<u.length,b=cu(o.attributes.position,3),x=o.attributes.normal&&cu(o.attributes.normal,3),g=o.attributes.uv&&cu(o.attributes.uv,2),_=o.attributes.position.count,v=new Float32Array(_*5);for(let w=0;w<_;w++)x&&v.set(x.subarray(w*3,w*3+3),w*5),g&&v.set(g.subarray(w*2,w*2+2),w*5+3);let E=(w,T,R)=>w.length<900?w:ou.simplifyWithAttributes(w,b,3,v,5,[.4,.4,.4,.3,.3],null,Math.floor(w.length/3*T)*3,R,y?["LockBorder"]:[])[0],M=[0,1,2].map(w=>u.subarray(f[w],f[w+1])),m=M.slice(),S=_>65535?Uint32Array:Uint16Array;return[{i:o.index,n:p},...l.map((w,T)=>{let R=m.map((P,q)=>m[q]=E(P,w*M[q].length/Math.max(P.length,1),h[T])),L=new S(R.reduce((P,q)=>P+q.length,0)),U=[],F=0;for(let P of R)L.set(P,F),U.push(F+=P.length);return{i:new It(L,1),n:U}})]},a=(o,c)=>{let l=e.get(o)[c],h=o.userData.corte,u=h==null?1/0:l.n[h];o.index===l.i&&o.userData.ver===c&&(u===1/0||u===o.drawRange.count)||(o.index=l.i,o.userData.ver=c,o.setDrawRange(0,u))},s=0,r={fuerza:null,lejos(o,c=null){o.onBeforeRender=()=>{let l=o.geometry,h=e.get(l)?.[2];h&&(l.index=h.i,l.userData.ver=-1,l.setDrawRange(0,c===null?1/0:h.n[c]))},o.onBeforeShadow=()=>{}},suma(o){(o.isObject3D?[o]:o).forEach(c=>c.traverse(l=>{if(!l.isMesh||!l.geometry.index)return;let h=l.geometry;e.has(h)||e.set(h,n(h,l.name)),l.onBeforeRender=(u,d,p)=>a(h,r.fuerza??(p!==i?2:s)),l.onBeforeShadow=()=>a(h,2)}))},mira(o){s=i.position.distanceTo(t.copy(o))*Math.tan(i.fov*Math.PI/360)/.384<(s?om-.15:om+.15)?0:1}};return r}var fo=[[2,2048,1],[1.5,2048,1],[1.2,1024,2],[.9,1024,3]];function lm(i,e,t){let n=-1,a=0,s=[],r=0,o=0,c=!1,l=performance.now(),h=60,u=d=>{n=d;let[p,f]=fo[d];i.setPixelRatio(Math.min(devicePixelRatio,p)),e.shadow.mapSize.x!==f&&(e.shadow.mapSize.set(f,f),e.shadow.map?.dispose(),e.shadow.map=null),i.shadowMap.autoUpdate=fo[d][2]===1,i.shadowMap.needsUpdate=!0,s=[],h=20,t(d)};return u(matchMedia("(pointer:coarse)").matches?1:0),document.addEventListener("visibilitychange",()=>{s=[],h=20}),{get nivel(){return n},pon:u,paso(){let d=performance.now(),p=d-l;if(l=d,a++,fo[n][2]>1&&a%fo[n][2]===0&&(i.shadowMap.needsUpdate=!0),c||document.hidden||p>400){p>400&&(s=[],h=20);return}if(h>0){h--;return}if(s.push(p),s.length<50)return;let f=s.sort((y,b)=>y-b)[25];if(s=[],f<=24){r=0;return}if(n<fo.length-1){r||(r=f,o=n),u(n+1);return}c=!0,r&&f>r*.93&&u(o)}}}var x_=.01,hm=.017;function dm(i,e){i.updateMatrixWorld(!0);let t=new B,n=new B,a=["Left","Right"].map(c=>{let l=i.getObjectByName(c+"Foot"),h=i.getObjectByName(c+"ToeBase");return l.getWorldPosition(t),h.getWorldPosition(n),{q:[[l,l.worldToLocal(new B(t.x,e,t.z-.035))],[h,h.worldToLocal(new B(n.x,e,n.z+.01))]],aire:!1,alto:0,calla:0,solto:9}}),s=!1,r=!0,o=[];return{olvida(){r=!0,s=!1},mira(c,l=e){return o.length=0,a.forEach((h,u)=>{let d=9;for(let[p,f]of h.q)d=Math.min(d,p.localToWorld(t.copy(f)).y-l);if(h.calla-=c,h.solto+=c,r){h.aire=d>hm,h.alto=0,h.solto=9;return}if(h.aire){if(h.alto=Math.max(h.alto,d),d<x_&&(h.aire=!1,h.calla<=0)){let p=Math.min(1,.14+h.alto*1.5);o.push({tipo:s?"cae":"paso",pie:u,f:p}),s&&(s=!1,a[1-u].calla=.18),h.calla=.12}}else if(d>hm){h.aire=!0,h.alto=d,h.solto=0;let p=a[1-u];p.aire&&p.solto<.05?(s=!0,o.push({tipo:"despega",f:.6})):s=!1}}),r=!1,o}}}var y_={Aplaudir:[.4,(i,e,t)=>i.toca("palmada",t*(.75+Math.random()*.25))],Bailar:[.25,(i,e)=>i.toca("ritmo",e%32)]};function um(i){let e="",t=0;return{mira(n,a,s=1){n!==e&&(e=n,t=a<.05?-1e-6:a);let r=y_[n];if(r){let o=Math.floor(t/r[0]+1e-4),c=Math.floor(a/r[0]+1e-4);(t<0||o!==c)&&r[1](i,c,s)}else n==="Beso"&&t<1.52&&a>=1.52&&i.toca("beso");t=a}}}var v_=[0,2,4,7,9,12,14,16,19,21],_t=i=>523.25*2**(i/12);function __(i,e){let t=(f,y)=>f+Math.random()*(y-f),n=i.sampleRate*2,a=i.createBuffer(1,n,i.sampleRate),s=a.getChannelData(0);for(let f=0;f<n;f++)s[f]=Math.random()*2-1;let r=f=>{if(!f||!i.createStereoPanner)return e;let y=i.createStereoPanner();return y.pan.value=f,y.connect(e),y},o=(f,y,b,x,g)=>{let _=i.createGain();return _.gain.setValueAtTime(0,f),_.gain.linearRampToValueAtTime(y,f+b),_.gain.exponentialRampToValueAtTime(y*.001,f+b+x),_.gain.linearRampToValueAtTime(0,f+b+x+.01),_.connect(g),_},c=(f,y,b,x,g,_,v,E,M=e)=>{let m=i.createBufferSource(),S=i.createBiquadFilter();m.buffer=a,m.loop=!0,S.type=y,S.Q.value=g,S.frequency.setValueAtTime(b,f),S.frequency.exponentialRampToValueAtTime(x,f+v+E),m.connect(S).connect(o(f,_,v,E,M)),m.start(f,Math.random()*1.9),m.stop(f+v+E+.02)},l=(f,y,b,x,g,_,v,E=e)=>{let M=i.createOscillator();M.type=y,M.frequency.setValueAtTime(b,f),M.frequency.exponentialRampToValueAtTime(x,f+_+v),M.connect(o(f,g,_,v,E)),M.start(f),M.stop(f+_+v+.02)},h=(f,y,b)=>{let x=t(420,1300);l(f,"sine",x,x*t(1.4,1.9),y,.004,t(.03,.07),b)},u={paso(f,y=.4,b=0,x=!1,g=i.currentTime){let _=r(b*.12),v=t(.92,1.08),E=x?.62:1,M=.25+.75*y;if(f==="agua"){u.salpica(.16+y*.4,b,g);return}if(f==="hierba"){c(g,"bandpass",2600*v,1500*v,.7,.42*M,.012,.1,_);for(let w=0;w<3;w++)c(g+t(.01,.08),"highpass",3800,3e3,.5,.12*M,.002,.018,_);l(g,"sine",105*v,62,.28*M,.004,.07,_);return}if(f==="caja"){l(g,"sine",150*v,96,.5*M,.003,.13,_),l(g,"triangle",262*v,215,.14*M,.002,.07,_),c(g,"bandpass",1500*E*v,900,1,.42*M,.002,.03,_);return}let m=f==="piedra"?1.35:1;l(g,"sine",165*v*m,72,.42*M,.003,.065,_),c(g,"bandpass",2100*E*v*m,1100*E,1.1,.62*M*E,.002,.032,_);let S=g+.052-.022*y;c(S,"bandpass",1500*E*v*m,900*E,1,.34*M*E,.003,.028,_)},despega(f=.6,y=i.currentTime){c(y,"bandpass",420,1500,.9,.7*f,.07,.17)},cae(f,y=.7,b=!1,x=i.currentTime){if(f==="agua"){u.salpica(.5+.5*y,0,x);return}l(x,"sine",112,46,.62*y,.003,.15),u.paso(f,y,-1,b,x),u.paso(f,y*.8,1,b,x+.018)},salpica(f=.5,y=0,b=i.currentTime){let x=r(y*.12),g=t(.9,1.1);c(b,"bandpass",760*g,1900*g,.8,.95*f,.008,.1+.24*f,x),c(b+.012,"highpass",3600,5200,.5,.24*f,.012,.08+.2*f,x);for(let _=0,v=2+Math.round(6*f);_<v;_++)h(b+t(.02,.1+.3*f),t(.07,.17)*(.4+f*.6),x)},gota(f=i.currentTime){h(f,t(.05,.11),r(t(-.3,.3)))},corazon(f=0,y=i.currentTime){let b=(g,_,v)=>{l(_,"sine",_t(g),_t(g),v,.004,.55),l(_,"sine",_t(g)*2,_t(g)*2,v*.35,.003,.28),l(_,"triangle",_t(g)*3.01,_t(g)*3.01,v*.1,.002,.09)},x=v_[Math.max(0,Math.min(9,f))];b(x,y,.24),b(x+7,y+.085,.2)},aleteo(f=.6,y=i.currentTime){let b=r(t(-.4,.4));for(let x=0;x<8;x++)c(y+x*.052,"bandpass",900,520,.8,.55*f*(1-x*.09),.008,.03,b)},trino(f=.6,y=0,b=i.currentTime){let x=r(y),g=t(.85,1.2),_=2+Math.floor(t(0,4)),v=Math.random()<.5;for(let E=0;E<_;E++){let M=b+E*t(.1,.13),m=(v?2900+E*170:3700-E*150)*g;l(M,"sine",m,m*(E%2?1.28:.82),.11*f,.012,.055,x),l(M,"sine",m*2,m*1.7,.018*f,.01,.03,x)}},grillo(f=.6,y=0,b=i.currentTime){let x=r(y),g=t(3900,4500);for(let _=0;_<3;_++)for(let v=0;v<3;v++)l(b+_*.17+v*.024,"sine",g,g*.985,.055*f,.006,.012,x)},palmada(f=.8,y=i.currentTime){let b=t(.92,1.1);c(y,"bandpass",1250*b,1e3*b,1.3,.75*f,.001,.055),c(y+.004,"highpass",2600,2200,.6,.3*f,.001,.03),c(y+.02,"bandpass",900*b,700,.8,.14*f,.004,.11)},beso(f=i.currentTime){c(f,"bandpass",1900,3600,3,.34,.03,.035),l(f+.045,"sine",900,2100,.13,.004,.05),l(f+.16,"sine",_t(7),_t(7),.09,.02,.5),l(f+.27,"sine",_t(12),_t(12),.08,.02,.7)},cambio(f=i.currentTime){c(f,"bandpass",380,2300,.9,.55,.42,.32),c(f+.1,"highpass",3200,6500,.5,.07,.35,.45),[0,4,7,12,16,19,24].forEach((y,b)=>{let x=f+.4+b*.055,g=r(.35*Math.sin(b*2.1));l(x,"sine",_t(y)*2,_t(y)*2,.075-.005*b,.004,.42,g),l(x,"sine",_t(y)*4,_t(y)*4,.018,.003,.18,g)})},pip(f=i.currentTime){l(f,"triangle",_t(0),_t(0),.22,.004,.16)},ya(f=i.currentTime){for(let y of[12,16,19])l(f,"triangle",_t(y),_t(y),.13,.004,.5)},tarde(f=i.currentTime){[7,4,0].forEach((y,b)=>l(f+b*.17,"triangle",_t(y),_t(y)*.985,.17,.006,.34))},medalla(f=2,y=i.currentTime){let b=[[0,4,7,12,16,19,24],[0,4,7,12,16],[0,4,7]][f];for(let[g,_]of[[1,.13],[2.76,.07],[5.4,.035]])l(y,"sine",_t(12)*g,_t(12)*g,_,.002,.9/g+.3);b.forEach((g,_)=>{let v=y+.16+_*.075;l(v,"triangle",_t(g),_t(g),.15,.005,.4),l(v,"sine",_t(g)*2,_t(g)*2,.05,.004,.3)});let x=y+.22+b.length*.075;if(b.slice(0,4).forEach(g=>l(x,"triangle",_t(g),_t(g),.1,.02,[1.8,1.2,.8][f])),!f)for(let g=0;g<9;g++)l(x+g*.06,"sine",_t(24+[0,4,7,12][g%4]),_t(24+[0,4,7,12][g%4]),.035,.003,.22,r(Math.sin(g*2)*.5))},ritmo(f,y=i.currentTime){let b=f>>1,x=[0,0,-4,-4,3,3,-2,-2,0,0,-4,-4,5,5,-2,0];f&1?c(y,"highpass",7e3,6500,.5,.055,.001,.035):(l(y,"sine",128,44,.36,.002,.17),b&1&&(c(y,"bandpass",1500,1200,.9,.22,.001,.1),c(y,"highpass",3500,3e3,.5,.07,.001,.06)));let g=110*2**(x[b]/12);f%4!==2&&l(y,"triangle",g,g,.24,.006,f&1?.12:.2),(f%8===3||f%8===6)&&[12,12+(x[b]===0||x[b]===5?3:4),19].forEach(_=>{let v=220*2**((x[b]+_-12)/12);l(y,"triangle",v,v,.06,.005,.16)})},victoria(f=i.currentTime){[0,4,7,12,7,12,16].forEach((y,b)=>{let x=f+b*.13;l(x,"triangle",_t(y),_t(y),.2,.006,.42),l(x,"sine",_t(y)*2,_t(y)*2,.07,.004,.25)}),[0,4,7,12,16].forEach(y=>l(f+.95,"triangle",_t(y),_t(y),.11,.02,1.5))}},d=null;u.agua=f=>{if(!d){if(f<.01)return;let y=i.createBufferSource(),b=i.createBiquadFilter(),x=i.createBiquadFilter(),g=i.createGain(),_=i.createOscillator(),v=i.createGain();y.buffer=a,y.loop=!0,b.type="bandpass",b.frequency.value=620,b.Q.value=.6,x.type="lowpass",x.frequency.value=1500,g.gain.value=0,_.frequency.value=.23,v.gain.value=170,_.connect(v).connect(b.frequency),y.connect(b).connect(x).connect(g).connect(e),y.start(),_.start(),d={g,v:-1}}(Math.abs(f-d.v)>.01||!f&&d.v)&&(d.v=f,d.g.gain.setTargetAtTime(f*.12,i.currentTime,.25)),f>.05&&Math.random()<f*.035&&u.gota()};let p=null;return u.brisa=f=>{if(!p){let b=i.createBufferSource(),x=i.createBiquadFilter(),g=i.createGain();b.buffer=a,b.loop=!0,x.type="bandpass",x.frequency.value=380,x.Q.value=.5,g.gain.value=0,b.connect(x).connect(g).connect(e),b.start(),p={f:x,g,t:-9}}let y=i.currentTime;y-p.t>.4&&(p.t=y,p.g.gain.setTargetAtTime(f*.05,y,.8),p.f.frequency.setTargetAtTime(300+260*f,y,.8))},u}var M_='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>',S_='<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>',E_='<path d="M16 9.500l5 5M21 9.500l-5 5"/></svg>';function fm(i){let e=window.AudioContext||window.webkitAudioContext;if(!e)return i.hidden=!0,{toca(){},agua(){},brisa(){},cambia(){},hace(){return null}};let t=!0,n=null,a=null,s=null;try{t=localStorage.getItem("dise-sonido")!=="no"}catch{}let r=()=>{i.innerHTML=M_+(t?S_:E_),i.title=t?"Silenciar":"Activar sonido",i.setAttribute("aria-label",i.title)},o=()=>{if(!(!t||document.hidden)){if(!n){try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}n=new e({latencyHint:"interactive"});let d=n.createDynamicsCompressor();d.threshold.value=-14,d.ratio.value=5,d.attack.value=.002,d.release.value=.12,s=n.createGain(),s.gain.value=.8,s.connect(d).connect(n.destination),a=__(n,s)}n.state!=="running"&&n.resume().catch(()=>{})}},c=()=>{t=!t;try{localStorage.setItem("dise-sonido",t?"si":"no")}catch{}r(),t?o():n?.suspend().catch(()=>{})};for(let d of["pointerdown","pointerup","keydown","click"])addEventListener(d,p=>{i.contains(p.target)||o()},{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{n&&(document.hidden?n.suspend().catch(()=>{}):o())}),i.addEventListener("click",()=>{c(),i.blur()}),r(),i.hidden=!1;let l={},h={},u=()=>t&&a&&n.state==="running";return{cambia:c,toca(d,...p){if(!u())return;let f=n.currentTime,y={salpica:.07,gota:.05}[d]||0;y&&f-(l[d]??-9)<y||(l[d]=f,a[d](...p))},agua(d){u()&&a.agua(d)},brisa(d){u()&&a.brisa(d)},hace(d,p){return u()?h[d]??=p(n,s):null}}}var pu={};Em(pu,{ANCHO:()=>Gi,ANDA:()=>Ol,ARBOLES:()=>mo,BANCO:()=>Sn,CAJAS:()=>fa,CAMINO:()=>go,CARRERA:()=>Gn,CORAZONES:()=>Ka,CORRE:()=>hu,CUERPO:()=>A_,G:()=>w_,LETRAS:()=>po,NIVEL:()=>fn,NIVELES:()=>Vi,PASO:()=>T_,PILA:()=>Ya,RADIO:()=>Hi,SALTO:()=>R_,SOLIDOS:()=>pa,VIA:()=>Qn,mueve:()=>fu,nueva:()=>zl,pisado:()=>Bl,pon:()=>kl,suelo:()=>lu});var Ya=1.12,A_=.24,T_=.23,w_=11.5,R_=4.35,Ol=1.6,hu=4,tt=(i,e,t,n,a,s)=>({x0:i-t/2,x1:i+t/2,z0:e-n/2,z1:e+n/2,h:a,color:s}),qa=(i,e,t,n,a=0)=>({...i,mov:{eje:e,a:t,per:n,f:a,x0:i.x0,x1:i.x1,z0:i.z0,z1:i.z1,h:i.h}}),Fl=i=>i.map(([e,t,n])=>({x:e,z:t,t:n,r:.2*n})),Vi=[{nombre:"El jard\xEDn",letras:[["D",-2.55],["I",-1.1],["S",.2],["E",1.85]].map(([i,e])=>({l:i,x:e,z:-5.2,a:i==="I"?.5:1.25,h:1.55,f:.7})),cajas:[tt(4.1,-3.2,1.2,1.2,.5,"crema"),tt(4.4,-4.4,1.1,1.1,1.02,"venda"),tt(3.35,-5.2,.95,.95,1.3,"crema"),tt(-5.4,1.4,1.3,1.3,.45,"crema"),tt(-6.6,2.3,1.1,1.1,.95,"pelo"),tt(-6.6,3.8,1.1,1.1,1.45,"crema"),tt(5.6,3.6,2.4,.5,.42,"venda"),tt(2.6,7.2,1,1,.55,"pelo"),tt(-3,-1.9,.8,.8,.4,"crema")],banco:[-1.2,4.6],arboles:Fl([[-8.6,-2.8,1.1],[-7.6,-5.8,1.3],[8.4,-4.8,1.2],[8.9,.4,.95],[7.4,7,1.25],[-1.9,9.6,1.15],[-8.3,6.6,1],[-4.8,8.4,.85],[4.7,9.4,.95],[-9.8,1,.9],[.8,-9.2,1.2],[-4.2,-8.9,1],[5.6,-8.4,.9]]),corazones:[[0,.55,0],[4.4,1.52,-4.4],[-2.55,2.05,-5.2],[1.85,2.05,-5.2],[-6.6,1.95,3.8],[5.6,.9199999999999999,3.6],[2.6,1.6,7.2],[-7,.5,-3.6],[7.2,.5,-1.4],[-3.4,.5,6.9]],camino:[[-1.2,3.2],[-1.3,4],[1.9,3.4],[2.3,4.5],[2.5,5.6],[2.9,-1.6],[3.5,-2.2],[-2.9,.6],[-3.7,.9],[-4.4,1.2],[-2.2,-2.6],[-2,-3.6],[3.4,1.6],[4.4,2.3]]},{nombre:"El mirador",letras:[],cajas:[tt(-4.1,-3.3,1.3,1.3,.6,"crema"),tt(-4.1,-4.6,1.3,1.3,1.2,"venda"),tt(-4.1,-5.9,1.3,1.3,1.8,"crema"),tt(-5.4,-5.9,1.3,1.3,2.4,"pelo"),tt(-5.4,-4.6,1.3,1.3,3,"venda"),tt(-6.2,4.8,3,3,.45,"crema"),tt(-6.2,4.8,2,2,.9,"pelo"),tt(-6.2,4.8,1,1,1.35,"crema"),tt(3.1,-7.4,1,1,.5,"crema"),tt(0,-7.4,5,.5,1,"pelo"),tt(6.6,6.4,1.1,1.1,.5,"crema"),tt(8,5.1,1.1,1.1,1,"venda"),tt(8.8,2.9,1.1,1.1,1,"crema"),tt(8.9,.75,1.1,1.1,1.2,"pelo"),tt(8.6,-1.4,1.1,1.1,1.4,"venda")],banco:[2.2,5],arboles:Fl([[-9.2,-2.2,1.1],[-8.4,-6.6,1.25],[-2,-9.6,1.1],[3.6,-9.4,.95],[6.6,-7.2,1.2],[9.3,-5,.9],[-10,2.4,.95],[-7.4,8.2,1.15],[-3,9.7,.9],[4.4,9.4,1.2]]),corazones:[[0,.55,0],[-4.1,2.3,-5.9],[-5.4,3.5,-4.6],[-6.2,1.85,4.8],[-2.1,1.5,-7.4],[8.8,1.5,2.9],[8.6,1.9,-1.4],[3.6,.5,-3.4],[-9.3,.5,.2],[1.4,.5,8.8]],camino:[[1.6,3.2],[2,4],[-1.9,2.8],[-2.9,3.5],[-3.9,4.2],[-2.2,-1.9],[-3,-2.4],[2.5,-1.9],[3,-2.6],[3.3,2.9],[4.3,4],[5.3,5.2],[1.6,-4.6],[2.3,-5.8]]},{nombre:"La noche",letras:[],cajas:[qa(tt(-5.2,-4.2,1.3,1.3,1.2,"movil"),"h",1.08,7,.75),tt(-6.6,-4.2,1.3,1.3,2.6,"pelo"),tt(2.6,-6.4,1.1,1.1,.5,"crema"),qa(tt(5.37,-6.4,1.2,1.2,1,"movil"),"x",1.1,6),tt(8.2,-6.4,1.2,1.2,1.5,"venda"),tt(8.4,-.6,1.1,1.1,.6,"crema"),qa(tt(8.4,2.4,1.1,1.1,1.1,"movil"),"z",1.2,6),tt(8.4,5.4,1.1,1.1,1.6,"venda"),qa(tt(-7.4,3.4,1.2,1.2,.91,"movil"),"h",.79,6,.25),tt(-7.4,4.75,1.2,1.2,2,"crema"),qa(tt(0,-3.4,1.4,.8,.42,"movil"),"x",1.9,7)],banco:[1.6,4.8],arboles:Fl([[-9.4,-1.9,1.1],[-8,-7,1.25],[-2.4,-9.4,1.15],[1.4,-9.8,.9],[5.4,-9,1.1],[10.2,-3.4,.85],[-10.2,3.2,.9],[-6.4,8.4,1.2],[-.6,10,.95],[5.8,8.4,1.15]]),corazones:[[0,.55,0],[-6.6,3.1,-4.2],[5.4,2,-6.4],[8.2,2,-6.4],[8.4,2.1,5.4],[-7.4,2.5,4.75],[0,1.3,-3.4],[-3,.5,7.4],[3.4,.5,7.9],[-9.3,.5,.8]],camino:[[1.2,3.1],[1.5,3.9],[-1.8,2.9],[-2.4,4],[-2.7,5.2],[-2.6,-1.6],[-3.4,-2.4],[2.5,-1.8],[2.7,-3],[2.7,-4.2],[3.4,.2],[4.7,0],[6,-.2]]},{nombre:"La carrera",letras:[],radio:16,carrera:{sale:[-3,13.5,Math.PI/2],plazo:[8,4,5,3.5,3,4,4,5,3.5,5],oro:30,plata:38},via:[[-4.6,13.5],[0,13.5],[5,13.5],[9.3,11.7],[12.6,9.2],[13.5,6.6],[13.5,1],[13.5,-4.8],[12.4,-7.9],[9.4,-10.2],[5.2,-12.2],[1,-12.5],[-3.4,-12.5],[-7.4,-11.6],[-10.9,-10.1],[-13.1,-8],[-13.5,-5],[-13.5,0],[-13.5,3.6],[-12.6,5.7],[-10.4,6.2],[-6,6.2],[-3.2,5.2],[-1.2,2.8],[0,0]],cajas:[tt(1.2,13.5,.36,2.3,.45,"venda"),tt(4.9,13.5,.36,2.3,.45,"venda"),tt(13.5,5.7,1.7,2.6,.5,"crema"),tt(13.5,2.55,1.6,2.5,1,"venda"),tt(13.5,-1.1,1.6,2.2,1,"crema"),tt(13.5,-4.4,1.6,2.1,1.2,"pelo"),tt(12.2,-1.1,1,1,.5,"crema"),tt(12.2,-4.4,1,1,.6,"crema"),qa(tt(2.6,-12.5,.36,1.7,.45,"movil"),"z",1,3.2),qa(tt(-2.2,-12.5,.36,1.7,.45,"movil"),"z",1,3.2,.5),tt(-13.5,-6.1,1.7,2.6,.5,"crema"),tt(-13.5,-1.8,.9,5,1,"pelo"),tt(-13.5,2.9,1.7,2.2,1.2,"venda"),tt(-12.5,-1.2,1.1,1,.5,"crema"),tt(-12.2,2.9,1,1,.6,"crema"),tt(-9.2,6.2,.36,2.2,.45,"venda"),tt(-5.4,6.2,.36,2.2,.45,"venda")],banco:[4.6,6],arboles:Fl([[9.3,-6.3,1],[6.6,-8.6,1],[-6.2,-8.7,.95],[-9.4,-6.8,.95],[6.2,-5.4,1.2],[-6.4,-5.8,1.25],[7.6,2.2,1],[-7.4,.8,1.1],[-3.2,-15,1],[1.4,-7.6,.9],[8.2,7.4,.9],[-8.4,11.4,1.2],[-3.6,9.6,.85],[-12.6,9,1]]),corazones:[[1.2,1.5,13.5],[9.3,.5,11.7],[13.5,1.5,-1.1],[13.5,1.7,-4.4],[9.9,.5,-9.7],[.2,.5,-12.5],[-9.7,.5,-10.7],[-13.5,1.5,-1.8],[-13.5,1.7,2.9],[0,.55,0]],camino:[]}];function I_(i){let e=[];for(let t=0;t<i.length-1;t++){let[n,a,s,r]=[i[Math.max(0,t-1)],i[t],i[t+1],i[Math.min(i.length-1,t+2)]],o=Math.ceil(Math.hypot(s[0]-a[0],s[1]-a[1])/.25);for(let c=0;c<o;c++){let l=c/o;e.push([0,1].map(h=>.5*(2*a[h]+(s[h]-n[h])*l+(2*n[h]-5*a[h]+4*s[h]-r[h])*l*l+(3*a[h]-n[h]-3*s[h]+r[h])*l*l*l)))}}return e.push(i.at(-1)),e}var po,fa,Sn,mo,Ka,go,pa,Gn=null,Qn=[],Hi=11.5,fn=0,Gi=1.15,du=[],Bl=(i,e,t=0)=>go.some(n=>Math.hypot(i-n[0],e-n[1])<.4+t)||Qn.some(n=>Math.hypot(i-n[0],e-n[1])<Gi+t);function kl(i){let e=Vi[i];fn=i,Hi=e.radio||11.5,Gn=e.carrera||null,Qn=e.via?I_(e.via):[],po=e.letras,fa=e.cajas,Sn={x:e.banco[0],z:e.banco[1],giro:Math.PI,ancho:1.5,h:.4},mo=e.arboles,Ka=e.corazones,go=e.camino,pa=[...fa,...po.map(t=>tt(t.x,t.z,t.a,t.f,t.h)),tt(Sn.x,Sn.z,Sn.ancho,.42,Sn.h)],du=fa.filter(t=>t.mov),uu(0)}function uu(i,e){for(let t of du){let n=t.mov,a=n.a*Math.sin((i/n.per+n.f)*Math.PI*2),s=t.x0,r=t.z0,o=e&&!e.aire&&e.x>t.x0&&e.x<t.x1&&e.z>t.z0&&e.z<t.z1&&Math.abs(e.y-t.h)<.12;n.eje==="h"?t.h=n.h+a:n.eje==="x"?(t.x0=n.x0+a,t.x1=n.x1+a):(t.z0=n.z0+a,t.z1=n.z1+a),o&&(e.x+=t.x0-s,e.z+=t.z0-r,n.eje==="h"&&(e.y=t.h))}}kl(0);function lu(i,e,t,n=.07){let a=0,s=Math.hypot(i,e);s>1.12&&s<1.12+.075&&(a=.096);for(let r of pa)r.h>a&&r.h<=t+.23&&i>r.x0-n&&i<r.x1+n&&e>r.z0-n&&e<r.z1+n&&(a=r.h);return a}function zl(){uu(0);let[i,e,t]=Gn?.sale||[0,3,0];return{t:0,x:i,y:0,z:e,vx:0,vy:0,vz:0,giro:t,aire:!1,prepara:0,tAire:0,cae:0,dura:.7,cogidos:new Set}}var C_=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i));function fu(i,e,t){i.t+=t,du.length&&uu(i.t,i);let n={},a=Math.min(1,Math.hypot(e.x,e.z)),s=a<.08?0:a*(e.corre?4:1.6),r=1-Math.exp(-t*(i.aire?4:s?8:11)),o=a>.08?e.x/Math.hypot(e.x,e.z):0,c=a>.08?e.z/Math.hypot(e.x,e.z):0;if(i.vx+=(o*s-i.vx)*r,i.vz+=(c*s-i.vz)*r,!s&&Math.hypot(i.vx,i.vz)<.03&&(i.vx=i.vz=0),a>.08){let h=C_(i.giro,Math.atan2(o,c)),u=(i.aire?4:11)*t;i.giro+=Math.max(-u,Math.min(u,h*Math.min(1,t*13)))}i.cae=Math.max(0,i.cae-t),e.salta&&!i.prepara&&(i.aire?i.cae>0&&(i.prepara=1e-4):i.prepara=.11),i.prepara&&(i.prepara-=t,i.prepara<=0&&(i.prepara=0,(!i.aire||i.cae>0)&&(i.aire=!0,i.cae=0,i.vy=4.35,i.tAire=0,i.dura=2*4.35/11.5,n.salto=!0))),i.x+=i.vx*t,i.z+=i.vz*t;for(let h=0;h<2;h++){for(let d of pa){if(d.h<=i.y+(i.aire&&i.vy<=0?.12:i.aire?.02:.23))continue;let p=Math.max(d.x0,Math.min(d.x1,i.x)),f=Math.max(d.z0,Math.min(d.z1,i.z)),y=i.x-p,b=i.z-f,x=Math.hypot(y,b);if(!(x>=.24))if(x>1e-6)i.x=p+y/x*.24,i.z=f+b/x*.24;else{let g=[[i.x-d.x0,-1,0],[d.x1-i.x,1,0],[i.z-d.z0,0,-1],[d.z1-i.z,0,1]].sort((_,v)=>_[0]-v[0])[0];i.x+=g[1]*(g[0]+.24),i.z+=g[2]*(g[0]+.24)}}for(let d of mo){let p=i.x-d.x,f=i.z-d.z,y=Math.hypot(p,f)||1e-6,b=d.r+.24;y<b&&(i.x=d.x+p/y*b,i.z=d.z+f/y*b)}let u=Math.hypot(i.x,i.z);u>Hi&&(i.x*=Hi/u,i.z*=Hi/u)}let l=lu(i.x,i.z,i.y+(i.aire?-.11:0));if(i.aire){i.tAire+=t,i.vy-=11.5*t,i.y+=i.vy*t;let h=lu(i.x,i.z,i.y+.12-.23+Math.max(0,-i.vy*t));i.vy<=0&&i.y<=h&&(n.aterriza=-i.vy,i.y=h,i.vy=0,i.aire=!1)}else l<i.y-.23?(i.aire=!0,i.vy=0,i.tAire=.36,i.dura=.7,i.cae=.15,n.cae=!0):i.y+=(l-i.y)*(1-Math.exp(-t*16));return Ka.forEach(([h,u,d],p)=>{!i.cogidos.has(p)&&(!Gn||p===i.cogidos.size)&&Math.hypot(i.x-h,i.z-d)<.5&&u>i.y-.35&&u<i.y+1.75&&(i.cogidos.add(p),n.corazon=p)}),n.v=Math.hypot(i.vx,i.vz),n}var pm=i=>440*2**((i-69)/12),N_=[0,2,4,7,9],mu=[{paso:.36,suelto:.62,tono:60,onda:"triangle",acordes:[[48,55,60,64,71],[45,52,60,64,67],[41,53,57,60,64],[43,55,59,62,64]]},{paso:.42,suelto:.55,tono:53,onda:"triangle",acordes:[[41,53,57,60,64],[38,53,57,60,65],[46,53,58,62,65],[43,53,58,60,64]]},{paso:.52,suelto:.4,tono:60,onda:"sine",acordes:[[45,52,59,64,67],[41,52,57,60,67],[48,55,59,64,67],[40,52,55,59,62]]},{paso:.235,suelto:.74,tono:60,onda:"triangle",acordes:[[48,55,60,64,67],[43,55,59,62,67],[45,52,60,64,69],[41,53,57,60,65]]}];function Hl(i,e){let t=i.createGain(),n=i.createGain(),a=i.createConvolver(),s=i.createGain();t.gain.value=0,s.gain.value=.5;{let g=Math.floor(i.sampleRate*1.9),_=i.createBuffer(2,g,i.sampleRate);for(let v=0;v<2;v++){let E=_.getChannelData(v),M=0;for(let m=0;m<g;m++)M+=(Math.random()*2-1-M)*.35,E[m]=M*(1-m/g)**3}a.buffer=_}n.connect(t),n.connect(s).connect(a).connect(t),t.connect(e);let r=mu[0],o=0,c=0,l=0,h=!1,u=null,d=0,p=(g,_,v,E,M,m)=>{let S=i.createOscillator(),w=i.createGain();return S.type=E,S.frequency.value=pm(_),w.gain.setValueAtTime(0,g),w.gain.linearRampToValueAtTime(v,g+M),w.gain.exponentialRampToValueAtTime(v*.002,g+M+m),S.connect(w).connect(n),S.start(g),S.stop(g+M+m+.03),S},f=(g,_,v)=>{p(g,_,v,r.onda,.006,1.5),p(g,_+12,v*.28,"sine",.004,.7),p(g,_+19.02,v*.07,"sine",.003,.25)},y=(g,_,v)=>{let E=i.createBiquadFilter(),M=i.createGain();E.type="lowpass",E.frequency.setValueAtTime(420,g),E.frequency.linearRampToValueAtTime(900,g+v*.5),E.frequency.linearRampToValueAtTime(420,g+v+1.2),M.gain.setValueAtTime(0,g),M.gain.linearRampToValueAtTime(1,g+1.3),M.gain.setValueAtTime(1,g+v-.3),M.gain.linearRampToValueAtTime(0,g+v+1.2),E.connect(M).connect(n),_.forEach((m,S)=>{for(let w of S?[-4,4]:[0]){let T=i.createOscillator();T.type=S?"sawtooth":"sine",T.frequency.value=pm(m),T.detune.value=w;let R=i.createGain();R.gain.value=S?.011:.085,T.connect(R).connect(E),T.start(g),T.stop(g+v+1.25)}})},b=()=>{let g=5+Math.floor(Math.random()*3),_=v=>r.tono+12*Math.floor(v/5)+N_[(v%5+5)%5];return Array.from({length:32},(v,E)=>{let M=E%4===0;if(E%8===7||Math.random()>(M?r.suelto+.25:r.suelto*.62))return null;g+=Math.floor(Math.random()*5)-2,g=Math.max(1,Math.min(10,g));let m=_(g);return M&&(m=r.acordes[Math.floor(E/8)].slice(1).flatMap(w=>[w,w+12]).reduce((w,T)=>Math.abs(T-m)<Math.abs(w-m)?T:w)),m})},x=(g,_)=>{let v=Math.floor(g/8)%4,E=g%8,M=Math.floor(g/32);if(E===0&&y(_,r.acordes[v],r.paso*8),g%32===0){if(!u||M%4===0)u=b();else if(M%2){let w=b();u=u.map((T,R)=>R>=24?w[R]:T)}}let m=.9+Math.random()*.2,S=_+Math.random()*.012;if(M%4!==3&&u[g%32]!==null&&f(S,u[g%32],.05*m),E%2===0&&Math.random()<r.suelto+.2){let w=r.acordes[v];p(S,w[1+[0,2,1,3][E/2]],.03*m,"sine",.012,1.1)}};return{nivel(g){r!==mu[g]&&(r=mu[g],o=0,u=null,c=Math.max(c,i.currentTime+.6))},pon(g){g!==h&&(h=g,t.gain.cancelScheduledValues(i.currentTime),t.gain.setTargetAtTime(g?.75:0,i.currentTime,g?.9:.18),g&&c<i.currentTime&&(c=i.currentTime+.15))},calla(g){l=i.currentTime+g},paso(g=i.currentTime+.5){let _=i.currentTime;if(!h)return;let v=_<l;for(v!==d&&(d=v,t.gain.setTargetAtTime(v?.12:.75,_,.35)),c<_-.2&&(c=_+.1);c<g;)x(o++,c),c+=r.paso}}}var Ys=140;function mm(i){let e=new St,t=new Float32Array(Ys*3),n=new Float32Array(Ys*2),a=new Float32Array(Ys*3),s=[];for(let p=0;p<Ys;p++)s.push({t:9,d:1,v:new B,r:0});e.setAttribute("position",new It(t,3)),e.setAttribute("dato",new It(n,2)),e.setAttribute("tono",new It(a,3));let r={alto:{value:700}},o=new nn({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:"attribute vec2 dato; attribute vec3 tono; varying float a; varying vec3 c; uniform float alto; void main(){a=dato.y; c=tono; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=a>0.?dato.x*projectionMatrix[1][1]*alto/max(-p.z,.3):0.;}",fragmentShader:`varying float a; varying vec3 c; void main(){float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c,a*(1.-smoothstep(.1,1.,d))); if(gl_FragColor.a<.004)discard;
#include <colorspace_fragment>
}`}),c=new Kn(e,o);c.frustumCulled=!1,c.renderOrder=3,c.visible=!1,i.add(c);let l=0,h=0,u=new ke,d=(p,f)=>p+Math.random()*(f-p);return{echa(p,f,y,b,x,g,_,v,E=!1){u.set(v);for(let M=0;M<p;M++){let m=l++%Ys,S=s[m],w=E?(M+Math.random()*.6)/p*6.2832:Math.random()*6.2832,T=E?d(.7,1.2)*_:d(0,.28);S.t=0,S.d=d(.5,.95)*(.7+.5*_),S.r=d(.07,.14)*(.6+.7*_),S.a=d(.5,.8)*(.55+.45*_),S.v.set(x*d(.5,1)+Math.sin(w)*T,d(.18,.55)*_,g*d(.5,1)+Math.cos(w)*T);let R=E?.1:.05;t[m*3]=f+Math.sin(w)*R,t[m*3+1]=y+.03,t[m*3+2]=b+Math.cos(w)*R;let L=d(.94,1.08);a[m*3]=u.r*L,a[m*3+1]=u.g*L,a[m*3+2]=u.b*L}},paso(p,f){r.alto.value=f/2,h=0;for(let y=0;y<Ys;y++){let b=s[y];if(b.t>=b.d){n[y*2+1]=0;continue}b.t+=p,h++;let x=Math.min(1,b.t/b.d),g=Math.exp(-p*3.2);b.v.x*=g,b.v.z*=g,b.v.y=b.v.y*g-.12*p;for(let _=0;_<3;_++)t[y*3+_]+=b.v.getComponent(_)*p;n[y*2]=b.r*(1+2.6*Math.sqrt(x)),n[y*2+1]=b.a*Math.min(1,x*9)*(1-x)**1.4}if(c.visible=h>0,h)for(let y of["position","dato","tono"])e.attributes[y].needsUpdate=!0}}}var Vl=.1,P_=["Reposo","Caminar","Correr","Saltar"],Gl=(i,e,t)=>i+(e-i)*t,L_=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t,Ks=Qt.clamp;function gm({escena:i,m:e,lig:t,y0:n,marca:a,trae:s,ropa:r}){let o=w=>"dise-fantasma-"+(w+1),c=w=>{try{let T=JSON.parse(localStorage.getItem(o(w)));return T&&T.c===a()&&T.d.length>=12?T:null}catch{return null}},l=[],h=[],u=null,d=null,p=null,f={},y=null,b=0,x="",g="",_=null,v={fuerza:{value:0}},E=!0;try{E=localStorage.getItem("dise-sombra")!=="no"}catch{}let M=new tn({color:"#3f86e8",transparent:!0,fog:!1});M.onBeforeCompile=w=>{w.uniforms.fuerza=v.fuerza,w.vertexShader=`varying vec3 vN, vP;
`+w.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vN=transformedNormal; vP=-mvPosition.xyz;`),w.fragmentShader=`uniform float fuerza; varying vec3 vN, vP;
`+w.fragmentShader.replace("#include <opaque_fragment>",`float bo=1.-abs(dot(normalize(vN),normalize(vP))); diffuseColor.a=fuerza*(.38+.55*bo*bo); outgoingLight=mix(outgoingLight,vec3(.86,.95,1.),bo*bo*.75);
#include <opaque_fragment>`)};let m={calle:["Ropa_",null],deporte:["Depor_",1],urbano:["Urba_",0]},S=w=>{d&&(i.remove(d),_?.dispose()),x=w;let[T,R]=m[w],L=P=>/^(Cuerpo|Cara|Pelo)/.test(P)||P.startsWith(T);d=new Vt;let U=Ll(e.scene),F=[];_=null,f={},U.traverse(P=>{if(P.isMesh){if(!L(P.name)&&!L(P.parent?.name||"")){F.push(P);return}P.material=M,P.visible=!0,P.castShadow=P.receiveShadow=!1,P.frustumCulled=!1,P.renderOrder=2,_&&_.bones.every((q,G)=>q===P.skeleton.bones[G])?P.skeleton=_:_??=P.skeleton,t.lejos(P,R)}}),F.forEach(P=>P.removeFromParent()),d.add(U),d.visible=!1,i.add(d),p=new Ha(U);for(let P of P_){let q=p.clipAction(Jn.findByName(e.animations,P));q.play(),q.timeScale=0,f[P]={a:q,w:P==="Reposo"?1:0,d:q.getClip().duration}}};return{get si(){return E},hay:w=>!!c(w),tiempo:w=>c(w)?.t||0,cambia(){E=!E;try{localStorage.setItem("dise-sombra",E?"si":"no")}catch{}return E},sale(w,T){if(l=[],h=[],b=0,y=T?c(w):null,d&&(d.visible=!1),u=null,y&&E){let R=g=m[y.r]?y.r:r(),L=U=>{g===U&&x!==U&&S(U)};x!==R&&s(R).then(()=>L(R),()=>{!d&&g===R&&S("calle")})}if(d)for(let R in f)f[R].w=R==="Reposo"?1:0},graba(w,T,R,L){for(;l.length/6<=w/Vl;)l.push(...[T.x,T.y,T.z,T.giro,R%12,L].map(U=>Math.round(U*100)))},corte(w){h.push(+w.toFixed(2));let T=y?.s[h.length-1];return T?w-T:null},guarda(w,T,R,L){let U=c(w);if(!(U&&U.t<=T)){this.graba(T+Vl,R,L,0);try{localStorage.setItem(o(w),JSON.stringify({c:a(),t:+T.toFixed(2),r:r(),s:h,d:l}))}catch{}}},paso(w,T,R,L){if(!y||!E||!d)return;let U=y.d,F=U.length/6,P=Ks(T/Vl,0,F-1.001),q=Math.floor(P),G=P-q,W=q*6,Z=W+6,z=ge=>U[W+ge]/100,ie=ge=>U[Z+ge]/100,le=Gl(z(0),ie(0),G),Me=Gl(z(2),ie(2),G),K=R?Math.hypot(ie(0)-z(0),ie(2)-z(2))/Vl:0,ce=Ks((y.t+.5-T)/.5,0,1),be=Math.hypot(le-L.x,Me-L.z);if(v.fuerza.value+=((R||T===0?1:0)*ce*Ks((be-.25)/.9,0,1)-v.fuerza.value)*(1-Math.exp(-w*7)),d.visible=v.fuerza.value>.02,!d.visible)return;b+=w;let Ce=z(5)>0||ie(5)>0,Ae=z(5)&&ie(5)>=z(5)?Gl(z(5),ie(5),G):Math.max(z(5),ie(5)),Ue=ie(4)-z(4);Ue<-6&&(Ue+=12);let ot=z(4)+Ue*G,ze=Ks((K-1.98)/2.2,0,1),He=Ks(K/.55,0,1),Ye=Ce?{Saltar:1}:{Reposo:1-He,Caminar:He*(1-ze),Correr:He*ze},oe=0;for(let ge in f){let Ee=f[ge];Ee.w+=((Ye[ge]||0)-Ee.w)*(1-Math.exp(-w*(Ce?24:13))),oe+=Ee.w}f.Reposo.a.time=b%f.Reposo.d,f.Caminar.a.time=ot%3*1.1,f.Correr.a.time=(ot+3.75)%4*.7,Ce&&(f.Saltar.a.time=Ae);for(let ge in f)f[ge].a.setEffectiveWeight(f[ge].w/oe);p.update(0);let he=Ks((f.Saltar.a.time-.56)/.51,0,1),fe=.32*4*he*(1-he)*f.Saltar.w/oe;d.position.set(le,Gl(z(1),ie(1),G)-fe-n,Me),d.rotation.y=L_(z(3),ie(3),G)}}}var Wl={vT:{value:0},vElla:{value:new B(0,9,0)},vF:{value:1}},U_=`vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
 mvPosition=instanceMatrix*mvPosition;
#endif
 mvPosition=modelMatrix*mvPosition; {vec3 w=mvPosition.xyz; float r=sin(w.x*.55+w.z*.35-vT*1.25)*.5+.5; r=.3+.7*r*r;
 float h=vAlto>0.?clamp(position.y/vAlto,0.,1.):0., k=vAlto>0.?h*h*vAlto*.42:.055*smoothstep(.2,2.6,w.y);
 mvPosition.xyz+=vF*k*r*vec3(.55+.6*sin(vT*2.6+w.x*1.7+w.z*2.1),.12*sin(vT*3.1+w.x*3.),.2+.45*sin(vT*2.1+w.x*2.3));
 if(vAlto>0.){vec2 d=w.xz-vElla.xz; float l=length(d), q=(1.-smoothstep(.12,.46,l))*(1.-smoothstep(.05,.3,vElla.y))*h; mvPosition.xz+=d/max(l,.02)*q*vAlto*.75; mvPosition.y-=q*vAlto*.45;}}
 mvPosition=viewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`;function Ja(i,e=0){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Wl,{vAlto:{value:e}}),t.vertexShader=`uniform float vT,vF,vAlto; uniform vec3 vElla;
`+t.vertexShader.replace("#include <project_vertex>",U_)},i.customProgramCacheKey=()=>"viento",i}var xm=()=>Ja(new Cs),Cn=(i,e)=>{i=i.index?i.toNonIndexed():i;let t=i.attributes.position.count,n=new Float32Array(t*3),a=new ke(e);for(let s=0;s<t;s++)n.set([a.r,a.g,a.b],s*3);return i.setAttribute("color",new It(n,3)),i.deleteAttribute("uv"),i},Wi=(i,e,t,n,a=[1,1,1],s=[0,0,0])=>i.applyMatrix4(new $e().compose(new B(e,t,n),new vt().setFromEuler(new cn(...s)),new B(...a)));function D_(){let i=[];for(let e=0;e<5;e++)i.push(Cn(Wi(new Da(.021,6),0,.02,0,[.8,1.25,1]).rotateX(-1.15).translate(0,.17,0).rotateY(e*1.2566),"#ffffff"));return{petalos:Pl(i),resto:Pl([Cn(new kn(.0035,.005,.17,4).translate(0,.085,0),"#4f7f48"),Cn(Wi(new ci(.013,0),0,.176,0,[1,.6,1]),"#f2c33d"),Cn(Wi(new ia(.012,.07,3),.018,.05,0,[1,1,.4],[0,0,-.9]),"#5c8f50")])}}function F_(){let i=new In;i.moveTo(0,.012),i.bezierCurveTo(.02,.06,.075,.085,.088,.062),i.bezierCurveTo(.094,.04,.07,.012,.052,.002),i.bezierCurveTo(.075,-.012,.066,-.052,.042,-.054),i.bezierCurveTo(.022,-.054,.006,-.025,0,-.008);let e=i.getPoints(7),t=e.length,n=[],a=[],s=new _e(.034,.008);for(let o=0;o<t;o++){let c=e[o],l=e[(o+1)%t],h=y=>y.clone().lerp(s,.24),u=y=>y.x<.012?.8:.16,d=h(c),p=h(l),f=(y,b)=>{n.push(y.x,0,-y.y),a.push(b,b,b)};f(s,1),f(d,1),f(p,1),f(d,u(c)),f(c,u(c)),f(p,u(l)),f(p,u(l)),f(c,u(c)),f(l,u(l))}let r=new St;return r.setAttribute("position",new et(n,3)),r.setAttribute("color",new et(a,3)),r.computeVertexNormals(),r}function O_(){let i=new In;i.moveTo(0,-.05),i.quadraticCurveTo(.034,-.005,0,.05),i.quadraticCurveTo(-.034,-.005,0,-.05);let e=new aa(i,4),t=e.attributes.position;for(let n=0;n<t.count;n++)t.setZ(n,Math.abs(t.getX(n))*.5);return e.computeVertexNormals(),e}function B_(i){let e=(t,...n)=>Wi(new sa(t,10,7),...n);return{cuerpo:Pl([Cn(e(.048,0,.068,0,[.86,.88,1.3],[-.35,0,0]),i[0]),Cn(e(.042,0,.062,.017,[.84,.86,1.12],[-.45,0,0]),i[1]),Cn(e(.031,0,.118,.045),i[0]),Cn(e(.022,0,.111,.057),i[1]),Cn(Wi(new ia(.008,.026,5),0,.114,.085,[1,1,1],[1.6,0,0]),"#e0a030"),Cn(Wi(new xn(.03,.007,.075),0,.068,-.082,[1,1,1],[.28,0,0]),i[2]),...[-1,1].flatMap(t=>[Cn(e(.0052,t*.0235,.126,.062),"#15120f"),Cn(Wi(new kn(.0025,.0025,.035,4),t*.015,.016,.004),"#8a5a3a")])]),ala:Cn(Wi(new sa(.04,8,5),.036,0,-.008,[.95,.16,.72]),i[2])}}function ym({s:i,W:e,A:t,calma:n,tactil:a,suena:s,sol:r}){let o=(m,S)=>m+Math.random()*(S-m),c=new $e,l=new $e,h=new vt,u=new cn,d=new B,p=new B,f=new B,y=new ke,b=[];Wl.vF.value=n?0:1;let x=(m,S,w)=>Math.hypot(m,S)>2.6&&!e.SOLIDOS.some(T=>m>T.x0-w&&m<T.x1+w&&S>T.z0-w&&S<T.z1+w)&&!e.pisado(m,S,w)&&!e.ARBOLES.some(T=>Math.hypot(m-T.x,S-T.z)<T.r+w),g=(m,S=2.7,w=e.RADIO-.5)=>{for(let T=0;T<60;T++){let R=o(0,6.283),L=Math.sqrt(o(S*S,w*w)),U=Math.sin(R)*L,F=Math.cos(R)*L;if(x(U,F,m))return[U,F]}return[0,8]},_=(m,S,w,T)=>{let R=new bn(m,S,w);return R.frustumCulled=!1,R.castShadow=!!T,R.receiveShadow=!0,i.add(R),R},v=m=>new qt({color:"#ffffff",roughness:.85,...m}),E=[];{let m=a?96:180,S=D_(),w=_(S.petalos,Ja(v({vertexColors:!0,side:Lt}),.19),m),T=_(S.resto,Ja(v({vertexColors:!0}),.19),m),R=null,L=0;for(let U=0;U<m;U++){U%6===0&&(R=g(.35),L=Math.floor(o(0,t.flores.length)));let F,P,q=0;do F=R[0]+o(-.55,.55),P=R[1]+o(-.55,.55);while(!x(F,P,.06)&&q++<9);let G=o(1.15,1.9);c.compose(d.set(F,0,P),h.setFromEuler(u.set(o(-.12,.12),o(0,6.28),o(-.12,.12))),p.set(G,G,G)),w.setMatrixAt(U,c),T.setMatrixAt(U,c),w.setColorAt(U,y.set(t.flores[L]).multiplyScalar(o(.88,1.08))),E.push([F,.19*G,P])}}let M=(m,S={})=>new tn({color:m,fog:!1,...S});if(t.disco){let m=new Vt,[S,w,T]=t.disco,R=Math.atan2(r.x,r.z);m.position.set(Math.sin(R)*44,T,Math.cos(R)*44),m.lookAt(0,1,0);let L=document.createElement("canvas");L.width=L.height=128;let U=L.getContext("2d"),F=U.createRadialGradient(64,64,0,64,64,64),P=new ke(w).getStyle().slice(4,-1);[[0,1],[.18,.8],[.21,.34],[.5,.1],[1,0]].forEach(([G,W])=>F.addColorStop(G,`rgba(${P},${W})`)),U.fillStyle=F,U.fillRect(0,0,128,128);let q=new Ua(L);q.colorSpace=zt,m.add(new Et(new li(S*10,S*10),M("#ffffff",{map:q,transparent:!0,depthWrite:!1,toneMapped:!1}))),i.add(m)}if(t.estrellas){let m=[];for(let L=0;L<3;L++){let U=[];for(let q=0;q<90;q++){let G=o(0,6.283),W=Math.asin(o(.03,.8));U.push(Math.sin(G)*Math.cos(W)*50,Math.sin(W)*50,Math.cos(G)*Math.cos(W)*50)}let F=new St;F.setAttribute("position",new et(U,3));let P=new Kn(F,new na({color:["#ffffff","#cfdcff","#ffe9c4"][L],size:(L?1.6:2.3)*Math.min(devicePixelRatio,2),sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1}));P.frustumCulled=!1,i.add(P),m.push(P)}let S=new Et(new li(4.5,.07).translate(-2.25,0,0),M("#ffffff",{transparent:!0,opacity:0,depthWrite:!1,side:Lt}));S.frustumCulled=!1,i.add(S);let w=9,T=0,R=2;b.push((L,U)=>{if(m.forEach((F,P)=>F.material.opacity=.72+.28*Math.sin(U*(1.1+P*.5)+P*2)),!n)if((w-=L)<0&&(w=o(9,20),R=0,T=o(0,6.283)),R<1){R+=L/.9;let F=T+R*.32;S.position.set(Math.sin(F)*42,15-R*6,Math.cos(F)*42),S.lookAt(0,1,0),S.rotateZ(.42),S.material.opacity=Math.sin(Math.min(1,R)*Math.PI)*.85}else S.material.opacity=0})}if(n)return{paso(m,S){b.forEach(w=>w(m,S))}};if(t.bandada){let m=new St;m.setAttribute("position",new et([0,0,.12,.62,.05,-.12,0,0,-.12],3));let S=7,w=_(m,M(t.bandada,{side:Lt}),S*2);w.receiveShadow=!1,b.push((T,R)=>{for(let L=0;L<S;L++){let U=Math.ceil(L/2)*(L%2?1:-1),F=R*.075-Math.abs(U)*.045,P=27+U*.9,q=Math.sin(R*6.5+L*1.3)*.5*(.45+.55*Math.sin(R*.5+L*.2))+.34;c.compose(d.set(Math.sin(F)*P,7.2+Math.sin(R*.4+L)*.35,Math.cos(F)*P),h.setFromEuler(u.set(0,F+1.5708,0)),p.set(1,1,1)),w.setMatrixAt(L*2,l.makeRotationZ(q).premultiply(c)),w.setMatrixAt(L*2+1,l.makeRotationZ(-q).multiply(new $e().makeScale(-1,1,1)).premultiply(c))}w.instanceMatrix.needsUpdate=!0})}{let m=Math.round(t.caen*(a?.6:1)),S=_(O_(),v({side:Lt,roughness:.8}),m,!0),w=Array.from({length:m},()=>({})),T=(R,L)=>{let U=e.ARBOLES[Math.floor(o(0,e.ARBOLES.length))],F=o(0,.8)*U.t,P=o(0,6.283);Object.assign(R,{x:U.x+Math.sin(P)*F,z:U.z+Math.cos(P)*F,y:o(1.5,2.3)*U.t,f:o(0,6),g:o(0,6),w:o(1.6,2.8),v:o(.32,.52),t:L?-o(0,22):-o(0,8),q:0,e:o(1.3,2.1)})};w.forEach((R,L)=>{if(T(R,!0),L%5<3){let U=o(0,6.283),F=o(.3,1.9);R.x+=Math.sin(U)*F+.5,R.z+=Math.cos(U)*F,R.y=0,R.t=1,R.q=o(0,21)}S.setColorAt(L,y.set(t.hojas[L%t.hojas.length]).multiplyScalar(o(.95,1.35)))}),b.push((R,L,U)=>{w.forEach((F,P)=>{if(F.t+=R,F.t<0){S.setMatrixAt(P,c.makeScale(0,0,0));return}let q=Math.min(1,F.t*3),G=e.suelo(F.x,F.z,F.y+.2)+.014;if(F.y>G)F.y=Math.max(G,F.y-F.v*R*(1+.5*Math.sin(F.t*F.w*2))),F.x+=(.24+.42*Math.cos(F.t*F.w+F.f))*R,F.z+=(.09+.34*Math.sin(F.t*F.w*.8+F.f))*R,F.g+=R*1.1,h.setFromEuler(u.set(-1.57+Math.sin(F.t*F.w)*.75,F.g,Math.cos(F.t*F.w+F.f)*.7,"YXZ"));else{F.q+=R;let Z=Math.hypot(F.x-U.x,F.z-U.z);Z<.34&&U.v>.8&&U.y<.2&&(F.y+=.04+U.v*.045,F.x+=(F.x-U.x)/Z*.12,F.z+=(F.z-U.z)/Z*.12,F.q=0),h.setFromEuler(u.set(-1.5,F.g,0,"YXZ")),F.q>22&&(q=Math.max(0,1-(F.q-22)),q||T(F))}q*=F.e,S.setMatrixAt(P,c.compose(d.set(F.x,F.y,F.z),h,p.set(q,q,q)))}),S.instanceMatrix.needsUpdate=!0})}if(t.mariposas.length){let m=t.mariposas.length*(a?1:2),S=_(F_(),v({vertexColors:!0,side:Lt,roughness:.6,emissive:"#ffffff",emissiveIntensity:.05}),m*2,!0),w=_(Wi(new Cr(.005,.05,2,5),0,0,0,[1,1,1],[1.5708,0,0]),v({color:"#2b211d"}),m),T=[];for(let L=0;L<m;L++){let U=E[Math.floor(o(0,E.length))];for(let F of[0,1])S.setColorAt(L*2+F,y.set(t.mariposas[L%t.mariposas.length]));T.push({p:new B(U[0]+o(-1,1),o(.5,1.1),U[2]+o(-1,1)),v:new B,f:U,posa:0,t:o(0,9),g:0,ab:0,inc:0})}let R=null;b.push((L,U,F)=>{F.sentada>4&&!R&&(R=T.reduce((P,q)=>q.p.distanceTo(F.pelo)<P.p.distanceTo(F.pelo)?q:P),R.posa=0),!F.sentada&&R&&(R.f=E[Math.floor(o(0,E.length))],R.posa=0,R.v.y=1,R=null),T.forEach((P,q)=>{P.t+=L;let G=P===R,W=G?F.pelo:d.set(P.f[0],P.f[1]+.012,P.f[2]),Z=P.p.distanceTo(W);if(!G&&(P.posa||Z<1.5)&&Math.hypot(P.p.x-F.x,P.p.z-F.z)<(F.v>2?1.25:.7)&&(P.posa=0,P.f=E[Math.floor(o(0,E.length))],P.v.y=1.1),P.posa)G?(P.p.copy(F.pelo),P.g=F.giro):(P.posa-=L)<=0&&(P.posa=0,P.f=E[Math.floor(o(0,E.length))],P.v.y=.7),P.ab+=(.75+.62*Math.sin(P.t*1.5)-P.ab)*Math.min(1,L*8),P.inc*=1-Math.min(1,L*6);else{let z=W.y;if(Z>.5){z=Math.max(z,.55+.35*Math.sin(P.t*.6+q));for(let K of e.SOLIDOS)P.p.x>K.x0-.4&&P.p.x<K.x1+.4&&P.p.z>K.z0-.4&&P.p.z<K.z1+.4&&(z=Math.max(z,K.h+.35))}f.set(W.x-P.p.x,0,W.z-P.p.z);let ie=f.length()||1,le=Math.min(G?1.7:1.15,ie*2.2+.05);f.multiplyScalar(le/ie);let Me=Math.min(1,Z*1.6);if(f.x+=Math.sin(P.t*2.3+q*2)*.55*Me,f.z+=Math.cos(P.t*1.9+q)*.55*Me,f.y=Math.max(-1.1,Math.min(1.2,(z-P.p.y)*2.2))+Math.sin(P.t*7+q)*.42*Me,P.v.lerp(f,1-Math.exp(-L*3.6)),P.p.addScaledVector(P.v,L),Math.hypot(P.v.x,P.v.z)>.06){let K=Math.atan2(P.v.x,P.v.z);P.g+=Math.atan2(Math.sin(K-P.g),Math.cos(K-P.g))*Math.min(1,L*7)}P.ab=.35+1*Math.sin(P.t*(21+q%3*2)),P.inc=-.45,Z<.045&&(P.posa=o(3,8),P.v.set(0,0,0),P.p.copy(W))}c.compose(P.p,h.setFromEuler(u.set(P.inc,P.g,0,"YXZ")),p.set(1.5,1.5,1.5)),w.setMatrixAt(q,c),S.setMatrixAt(q*2,l.makeRotationZ(P.ab).premultiply(c)),S.setMatrixAt(q*2+1,l.makeRotationZ(-P.ab).multiply(bm).premultiply(c))}),S.instanceMatrix.needsUpdate=w.instanceMatrix.needsUpdate=!0})}if(t.pajaro){let m=B_(t.pajaro),S=4,w=v({vertexColors:!0,side:Lt}),T=_(m.cuerpo,w,S,!0),R=_(m.ala,w,S*2,!0),L=e.CAJAS.filter(P=>!P.mov&&P.h<1.9),U=P=>{for(let q=0;q<40;q++){let G,W,Z=0;if(Math.random()<.4&&L.length){let z=L[Math.floor(o(0,L.length))];if(G=o(z.x0+.15,z.x1-.15),W=o(z.z0+.15,z.z1-.15),Z=e.suelo(G,W,5),Math.abs(Z-z.h)>.02)continue}else[G,W]=g(.3);if((!P||Math.hypot(G-P.x,W-P.z)>4.2)&&!e.CORAZONES.some(z=>Math.hypot(G-z[0],W-z[2])<.5))return new B(G,Z,W)}return new B(8,0,-8)},F=Array.from({length:S},()=>({p:U(),g:o(0,6),u:1,t:o(0,3),pico:0,hop:0,ve:null,a:null}));b.push((P,q,G)=>{F.forEach((W,Z)=>{let z=0,ie=0,le=-1.25,Me=.35;if(W.t-=P,W.u<1){W.u=Math.min(1,W.u+P/W.dura);let K=W.u,ce=K*K*(3-2*K);d.lerpVectors(W.a,W.ve,ce),d.y+=Math.sin(Math.PI*Math.min(1,K*1.02))*W.alto,W.p.copy(d);let be=Math.min(1,(1-K)*5);z=-.35*Math.cos(Math.PI*K)*be,le=Math.sin(q*(K<.8?34:44)+Z)*.95*be-1.25*(1-be),Me=1+.75*be,K===1&&(W.p.copy(W.ve),W.t=o(.6,1.6))}else{let K=Math.hypot(W.p.x-G.x,W.p.z-G.z);if(K<1.5+G.v*.3&&Math.abs(W.p.y-G.y)<1.6){W.a=W.p.clone(),W.ve=U(G);let ce=W.a.distanceTo(W.ve);W.dura=.9+ce/5.2,W.alto=1.3+ce*.13,W.u=0,W.g=Math.atan2(W.ve.x-W.a.x,W.ve.z-W.a.z),s("aleteo",Math.max(.2,1-K/4));return}if(W.t<0){let ce=Math.random();ce<.5?(W.pico=.9,W.t=o(1.1,2.2)):ce<.85?(W.hop=.24,W.dg=o(-.9,.9),W.t=o(.4,1.4)):(W.t=o(1,2.5),K<9&&s("trino",(1-K/9)*.9,o(-.5,.5)))}if(W.pico>0&&(W.pico-=P,z=Math.max(0,Math.sin((.9-W.pico)/.9*Math.PI*3))*.95),W.hop>0){let ce=Math.min(P,W.hop);W.hop-=ce,W.g+=W.dg*ce/.24;let be=W.p.x+Math.sin(W.g)*ce*.55,Ce=W.p.z+Math.cos(W.g)*ce*.55;Math.abs(e.suelo(be,Ce,W.p.y+.05)-W.p.y)<.02&&!e.ARBOLES.some(Ae=>Math.hypot(be-Ae.x,Ce-Ae.z)<Ae.r+.1)&&(W.p.x=be,W.p.z=Ce),ie=Math.sin(W.hop/.24*Math.PI)*.045}}c.compose(d.copy(W.p).setY(W.p.y+ie),h.setFromEuler(u.set(z,W.g,0,"YXZ")),p.set(1.25,1.25,1.25)),T.setMatrixAt(Z,c);for(let[K,ce]of[[0,1],[1,-1]])l.makeRotationZ(ce*le).setPosition(ce*.032,.083,-.005),Me!==1&&l.scale(p.set(Me,1,1.1)),ce<0&&l.multiply(bm),R.setMatrixAt(Z*2+K,l.premultiply(c))}),T.instanceMatrix.needsUpdate=R.instanceMatrix.needsUpdate=!0})}return{paso(m,S,w){Wl.vT.value=S,Wl.vElla.value.set(w.x,w.y,w.z),b.forEach(T=>T(m,S,w))}}}var bm=new $e().makeScale(-1,1,1);var jl=class extends Na{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new xn;e.deleteAttribute("uv");let t=new qt({side:an}),n=new qt,a=new ka(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);let s=new Et(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new bn(e,n,6),o=new Ft;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let c=new Et(e,Js(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Et(e,Js(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Et(e,Js(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Et(e,Js(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Et(e,Js(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Et(e,Js(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Js(i){return new Ba({color:0,emissive:16777215,emissiveIntensity:i})}var ei=matchMedia("(prefers-reduced-motion: reduce)").matches,Xe=i=>document.querySelector(i),vm=matchMedia("(pointer:coarse)").matches,_m=Qt.lerp,Nn=Qt.clamp;Xe("#otra").onclick=()=>location.reload();var Wt=fm(Xe("#sonido")),Mm=i=>{let e=Math.hypot(i.x,i.z);return i.y>.2?"caja":e<1.12&&i.y<.07?"agua":e<2.5||Bl(i.x,i.z)?"piedra":"hierba"};async function k_(){let i=await fetch("modelo.bin.gz?v=a45d3214d4");if(!i.ok)throw Error(i.status);let e=i.body.getReader(),t=[],n=0;for(;;){let{done:a,value:s}=await e.read();if(a)break;t.push(s),n+=s.length;let r=Math.min(1,n/5202311);Xe("#barra").style.transform=`scaleX(${r})`,Xe("#estado").textContent=`Cargando ${Math.round(r*100)} %`}return sm(),ru(t)}var z_=new ke(.018,.018,.021),bo=[{cielo:"#d3d8cb",suelo:"#a9bb98",plaza:"#d9d8c6",hojas:["#2f6e52","#3f8261","#5a9470"],tronco:"#7b5a44",hierba:["#a3b98e","#7fa077"],sol:["#fff1e2",2.1,-3.2,6,4.4],contra:["#ffe9dc",1.2],ambiente:.62,brillo:.35,flores:["#fffdf6","#f7d154","#e58bb0","#a48be0"],caen:22,mariposas:["#f2a03a","#fff4d8","#7fb2f0","#e86f9a"],pajaro:["#7b5a42","#e07b43","#5a4032"],bandada:"#5d7266"},{cielo:"#efc4a0",suelo:"#b5a272",plaza:"#e2cdac",hojas:["#a4432e","#c46732","#d29a45"],tronco:"#6b4636",hierba:["#c2a35e","#97804a"],sol:["#ffc48c",2.5,-5.2,4.2,3.4],contra:["#ff9f7c",1.7],ambiente:.5,brillo:.45,flores:["#f6e3c0","#e8743c","#c9405a"],caen:80,mariposas:["#f6c443","#e8612f","#fff0d0"],pajaro:["#57617a","#e9c9a0","#3a4258"],bandada:"#8a5548",disco:[2.3,"#fff0cf",8]},{cielo:"#1d2943",suelo:"#3a5d54",plaza:"#6c7a86",hojas:["#1f4d46","#2a5e52","#376f60"],tronco:"#40383c",hierba:["#4a7a69","#30594f"],sol:["#c3d2ff",1.7,3.4,6,3.8],contra:["#93a8ff",1.8],ambiente:.4,brillo:1.7,flores:["#b9c6f2","#8f9fe0","#e6e4ff"],caen:16,mariposas:[],estrellas:!0,disco:[1.7,"#f3f0dc",14]},{cielo:"#b9dbe0",suelo:"#93b877",plaza:"#ead9b6",hojas:["#3a8a52","#55a05a","#86b85c"],tronco:"#80593e",hierba:["#9cc079","#6fa262"],sol:["#fff3dc",2.4,3.6,6,4.2],contra:["#e4f1ff",1.2],ambiente:.62,brillo:.45,flores:["#ffffff","#ffd23f","#ff7d9c","#7f8cf0"],caen:12,mariposas:["#ffb02e","#ffffff","#5aa2f0"],pajaro:["#5a6f9a","#f2c14b","#3a4a70"],bandada:"#4f7486",pista:"#e7c79a"}];function H_(i,e,t){let n=null,a=new Et(new Is(0,1.12+.03,96),new zr({opacity:.26}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let s={sombra:a,corazones:[],nivel(r){n&&(i.remove(n),n.traverse(o=>{o.geometry?.dispose(),o.material?.dispose()})),n=new Vt,i.add(n),Object.assign(s,V_(n,e,bo[r],r===2,t))}};return s}function V_(i,e,t,n,a){let s=(z=>()=>(z=z*16807%2147483647)/2147483647)(41),r=(z,ie=.85,le={})=>new qt({color:z,roughness:ie,...le}),o={crema:r("#e2e1d2"),venda:r("#8a1a43"),pelo:r("#1d5a43"),movil:r("#d99a2b",.7,{emissive:"#d98a1a",emissiveIntensity:n?.42:.12})},c=(z,ie,le,Me,K,ce=!0)=>{let be=new Et(z,ie);return be.position.set(le,Me,K),be.castShadow=ce,be.receiveShadow=!0,i.add(be),be},l=z=>new Ba({color:z,emissive:z_}),h=(z,ie,le,Me,K=96)=>{let ce=c(new Is(z,ie,K),le,0,Me,0,!1);return ce.rotation.x=-Math.PI/2,ce};for(let z of[h(2.5,60,l(t.suelo),0),h(1.12+.03,2.5,l(t.plaza),.001)])z.renderOrder=2;let u=r(t.plaza,.95);go.forEach(([z,ie],le)=>{let Me=c(new kn(.34+.05*(le%3),.34+.05*(le%3),.02,7),u,z,.002,ie,!1);Me.rotation.y=le*1.3});let p=(z,ie)=>c(new xn(z.x1-z.x0,z.h,z.z1-z.z0),ie,(z.x0+z.x1)/2,z.h/2,(z.z0+z.z1)/2),f=[];fa.forEach(z=>{let ie=z.mov?.eje==="h"?z.mov.h+z.mov.a+.05:z.h,le=p({...z,h:ie},o[z.color]);z.mov&&f.push([z,le,ie])});let y=Sn,b=e?e[0]-.004:y.h;c(new xn(y.ancho,.07,.42),o.venda,y.x,b-.035,y.z);for(let z of[-1,1])c(new xn(.1,b-.07,.36),o.crema,y.x+z*(y.ancho/2-.16),(b-.07)/2,y.z);let x={D:[[0,0],[.62,0],[1.25,.42],[1.25,1.13],[.62,1.55],[0,1.55]],I:[[0,0],[.5,0],[.5,1.55],[0,1.55]],S:[[0,0],[1.25,0],[1.25,.93],[.42,.93],[.42,1.21],[1.25,1.21],[1.25,1.55],[0,1.55],[0,.62],[.83,.62],[.83,.34],[0,.34]],E:[[0,0],[1.25,0],[1.25,.36],[.42,.36],[.42,.62],[1.05,.62],[1.05,.93],[.42,.93],[.42,1.19],[1.25,1.19],[1.25,1.55],[0,1.55]]};po.forEach(z=>{let ie=new In(x[z.l].map(le=>new _e(...le)));z.l==="D"&&ie.holes.push(new Fa([[.42,.36],[.6,.36],[.83,.56],[.83,.99],[.6,1.19],[.42,1.19]].map(le=>new _e(...le)))),c(new Rs(ie,{depth:z.f,bevelEnabled:!1}),o.pelo,z.x-z.a/2,0,z.z-z.f/2)});let g=t.hojas.map(z=>Ja(r(z,.95,{flatShading:!0}))),_=xm(),v=r(t.tronco,.95),E=new ci(1,1);mo.forEach((z,ie)=>{c(new kn(.09*z.t,.15*z.t,1.5*z.t,7),v,z.x,.75*z.t,z.z),[[0,1.95,0,.82],[.42,1.6,.2,.56],[-.4,1.7,-.18,.6],[.05,2.55,.05,.55]].forEach(([le,Me,K,ce],be)=>{let Ce=c(E,g[(ie+be)%3],z.x+le*z.t,Me*z.t,z.z+K*z.t);Ce.customDepthMaterial=_,Ce.scale.set(ce*z.t,ce*z.t*.9,ce*z.t),Ce.rotation.set(ie,be*2,ie+be)})});let M=new $e,m=new B,S=new vt,w=new cn,T=new B,R=new ke,L=(z,ie,le,Me,K)=>{let ce=new bn(z,ie,le),be=0;for(let Ce=0;Ce<le*3&&be<le;Ce++)Me(Ce,be)&&(ce.setMatrixAt(be,M.compose(m,S,T)),ce.setColorAt(be++,R));ce.count=be,ce.castShadow=K,ce.receiveShadow=!0,i.add(ce)},U=Math.round(84*Hi/11.5);L(E,Ja(r("#ffffff",.95,{flatShading:!0})),U,(z,ie)=>{let le=ie/U*6.2832,Me=Hi+.85+.35*s();return m.set(Math.sin(le)*Me,.35,Math.cos(le)*Me),S.setFromEuler(w.set(s()*3,s()*3,0)),T.set(.62,.55+.2*s(),.62),R.set(g[ie%3].color),!0},!1),L(new ia(.016,.13,3).translate(0,.07,0),Ja(r("#ffffff",1),.135),Math.round((vm?1400:3600)*(Qn.length?1.4:1)),()=>{let z=s()*6.2832,ie=2.6+(Hi-2.1)*Math.sqrt(s());if(m.set(Math.sin(z)*ie,0,Math.cos(z)*ie),pa.some(Me=>!Me.mov&&m.x>Me.x0-.03&&m.x<Me.x1+.03&&m.z>Me.z0-.03&&m.z<Me.z1+.03)||Bl(m.x,m.z,.06))return!1;S.setFromEuler(w.set((s()-.5)*.6,s()*6,(s()-.5)*.6));let le=.6+.9*s();return T.set(le,le,le),R.set(t.hierba[0]).lerp(new ke(t.hierba[1]),s()),!0},!1);let F=null;if(Qn.length){let z=Qn.filter(he=>Math.hypot(...he)>1.12+.2),ie=z.length,le=he=>{let fe=z[Math.max(0,he-1)],ge=z[Math.min(ie-1,he+1)],Ee=Math.hypot(ge[0]-fe[0],ge[1]-fe[1])||1;return[(ge[0]-fe[0])/Ee,(ge[1]-fe[1])/Ee]},Me=(he,fe,ge,Ee)=>{let je=[],Ne=[],Ke=new ke;for(let ne=0;ne<ie-1;ne++){let De=[[ne,he],[ne,fe],[ne+1,fe],[ne,he],[ne+1,fe],[ne+1,he]].map(([Pe,se])=>{let it=le(Pe);return[z[Pe][0]-it[1]*se,ge,z[Pe][1]+it[0]*se]});Ke.set(Ee(ne)),De.forEach(Pe=>{je.push(...Pe),Ne.push(Ke.r,Ke.g,Ke.b)})}let rt=new St;rt.setAttribute("position",new et(je,3)),rt.setAttribute("color",new et(Ne,3)),rt.setAttribute("normal",new et(je.map((ne,De)=>De%3===1?1:0),3));let te=l("#ffffff");te.vertexColors=!0,te.side=Lt;let O=c(rt,te,0,0,0,!1);return O.renderOrder=1,O},K=he=>Math.floor(he/3)%2?"#8a1a43":"#f1ead8";Me(-Gi,Gi,.01,()=>t.pista),Me(Gi,Gi+.13,.014,K),Me(-Gi-.13,-Gi,.014,K);let ce=new In([[-.34,-.22],[0,.12],[.34,-.22],[.34,.06],[0,.4],[-.34,.06]].map(he=>new _e(...he))),be=new aa(ce).rotateX(Math.PI/2),Ce=l("#f7ecd2");Ce.side=Lt;for(let he=14;he<ie-8;he+=15){let[fe,ge]=z[he],Ee=le(he);if(fa.some(Ne=>fe>Ne.x0-.6&&fe<Ne.x1+.6&&ge>Ne.z0-.6&&ge<Ne.z1+.6))continue;let je=c(be,Ce,fe,.017,ge,!1);je.rotation.y=Math.atan2(Ee[0],Ee[1])}let Ae=-1.7,Ue=13.5;for(let he of[-1.45,1.45])c(new kn(.06,.07,3.85,10),o.venda,Ae,1.925,Ue+he),c(new sa(.11,12,8),o.movil,Ae,3.9,Ue+he);for(let he=0;he<14;he++)for(let fe=0;fe<3;fe++)c(new xn(.05,.18,2.9/14),(he+fe)%2?o.crema:o.pelo,Ae,3.34+fe*.18,Ue-1.45+(he+.5)*2.9/14);let ot=new Vt,ze=document.createElement("canvas");ze.width=4,ze.height=64;{let he=ze.getContext("2d"),fe=he.createLinearGradient(0,0,0,64);fe.addColorStop(0,"#ffffff00"),fe.addColorStop(1,"#ffffff"),he.fillStyle=fe,he.fillRect(0,0,4,64)}let He=new Ua(ze),Ye=new Et(new kn(.46,.46,3.2,28,1,!0),new tn({color:"#f0487c",map:He,transparent:!0,opacity:.55,side:Lt,depthWrite:!1,fog:!1})),oe=new Et(new kr(.4,.028,10,40),new qt({color:"#e8b23c",emissive:"#d98a1a",emissiveIntensity:.5,roughness:.4}));Ye.position.y=1.6,ot.add(Ye,oe),ot.userData.aro=oe,i.add(ot),F=(he,fe)=>{let ge=Ka[he];if(ot.visible=!!ge,!ge)return;let Ee=pa.reduce((je,Ne)=>ge[0]>Ne.x0&&ge[0]<Ne.x1&&ge[2]>Ne.z0&&ge[2]<Ne.z1?Math.max(je,Ne.h):je,0);ot.position.set(ge[0],Ee,ge[2]),oe.position.y=ge[1]-Ee,oe.rotation.y=fe*1.8,oe.scale.setScalar(1+.06*Math.sin(fe*5))}}let P=new In;P.moveTo(0,-.17),P.bezierCurveTo(-.09,-.09,-.2,-.01,-.2,.08),P.bezierCurveTo(-.2,.19,-.05,.21,0,.1),P.bezierCurveTo(.05,.21,.2,.19,.2,.08),P.bezierCurveTo(.2,-.01,.09,-.09,0,-.17);let q=new Rs(P,{depth:.05,bevelSize:.025,bevelThickness:.025,bevelSegments:4,curveSegments:14}).translate(0,0,-.025),G=new qt({color:"#c21f56",roughness:.25,emissive:"#7d1238",emissiveIntensity:t.brillo}),W=null;if(n){let ie=[];for(let Me=0;Me<46;Me++){let K=s()*6.2832,ce=2+9.5*Math.sqrt(s());ie.push([Math.sin(K)*ce,.35+s()*1.7,Math.cos(K)*ce,s()*6])}let le=new bn(new ci(.018,1),new tn({color:"#ffe28a",fog:!1}),46);le.frustumCulled=!1,i.add(le),W=Me=>{ie.forEach(([K,ce,be,Ce],Ae)=>{let Ue=Math.max(0,.35+.65*Math.sin(Me*1.3+Ce*3));le.setMatrixAt(Ae,M.makeScale(Ue,Ue,Ue).setPosition(K+Math.sin(Me*.4+Ce)*.5,ce+Math.sin(Me*.7+Ce*2)*.2,be+Math.cos(Me*.33+Ce)*.5))}),le.instanceMatrix.needsUpdate=!0}}let Z=ym({s:i,W:pu,A:t,calma:ei,tactil:vm,suena:a,sol:new B(...t.sol.slice(2))});return{guia:F,luces:W,vida:Z,bajos:i.children.filter(z=>z.isInstancedMesh&&z.count>100),mueve(){for(let[z,ie,le]of f)ie.position.set((z.x0+z.x1)/2,z.h-le/2,(z.z0+z.z1)/2)},corazones:Ka.map(([z,ie,le])=>{let Me=c(q,G,z,ie,le);return Me.userData={y:ie,t:-1},Me})}}function G_(i){let e=new In;e.moveTo(0,-.17),e.bezierCurveTo(-.09,-.09,-.2,-.01,-.2,.08),e.bezierCurveTo(-.2,.19,-.05,.21,0,.1),e.bezierCurveTo(.05,.21,.2,.19,.2,.08),e.bezierCurveTo(.2,-.01,.09,-.09,0,-.17);let t=170,n=new bn(new aa(e,6),new qt({color:"#ffffff",roughness:.6,side:Lt,emissive:"#ffffff",emissiveIntensity:.06}),t),a=Array.from({length:t},()=>({p:new B,v:new B})),s=new $e,r=new vt,o=new cn,c=new B,l=(p,f)=>p+Math.random()*(f-p),h=["#c21f56","#f0668f","#e8b23c","#2f8f68","#f4efe2"].map(p=>new ke(p)),u=-1,d=0;return n.visible=!1,n.frustumCulled=!1,i.add(n),a.forEach((p,f)=>n.setColorAt(f,h[f%5])),{quita(){u=-1,n.visible=!1},lanza(p,f,y){u=0,d=f,n.visible=!0,a.forEach((b,x)=>{let g=l(0,6.283),_=l(.35,.6),v=l(.3,1.9);b.p.set(p+Math.sin(g)*_,f+l(.1,.9),y+Math.cos(g)*_),b.v.set(Math.sin(g)*v,l(2.6,5.4),Math.cos(g)*v),b.e=x%3*.28,b.g=l(0,6),b.w=l(2,6),b.s=l(.16,.34)})},paso(p){if(!(u<0)){if(u+=p,u>7){this.quita();return}a.forEach((f,y)=>{if(u<f.e){n.setMatrixAt(y,s.makeScale(0,0,0));return}if(f.p.y>d+.02||f.v.y>0){let x=Math.exp(-p*1.5);f.v.y=f.v.y*x-3.3*p,f.v.x*=x,f.v.z*=x,f.p.addScaledVector(f.v,p),f.p.x+=Math.sin(u*2.2+f.g)*p*.22,f.g+=f.w*p,f.p.y=Math.max(f.p.y,d+.02)}let b=f.s*Math.min(1,(u-f.e)*8)*Math.min(1,(7-u)/.8);n.setMatrixAt(y,s.compose(f.p,r.setFromEuler(o.set(f.p.y<=d+.021?-1.57:f.g,f.g*.7,f.g*.4)),c.set(b,b,b)))}),n.instanceMatrix.needsUpdate=!0}}}}async function W_(){let i=new Sl({antialias:!0,alpha:!0});i.toneMapping=Kr,i.shadowMap.enabled=!0,i.shadowMap.type=Va,Xe("#escena").append(i.domElement),i.domElement.setAttribute("role","img"),i.domElement.setAttribute("aria-label","Juego: Dise en un jard\xEDn");let e=new Na;e.environment=new Vs(i).fromScene(new jl,.04).texture,e.environmentIntensity=.62,e.fog=new vr(bo[0].cielo,13,34);let t=new B(-3.2,6,4.4),n=new oa("#fff1e2",2.1);n.castShadow=!0,Object.assign(n.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:16}),n.shadow.mapSize.set(2048,2048),n.shadow.normalBias=.012,n.shadow.radius=3,e.add(n,n.target);let a=new oa("#ffe9dc",1.2);a.position.set(2.4,2,-2.4),e.add(a);let s=null,r=lm(i,n,C=>s?.ligera(C)),o=new Ht(42,1,.05,70),c=await new qs().parseAsync(Nl(await k_()),""),l=new Vt,h=null,u=["Ojos","Tatuajes","Marca_codo","Pestanas"];c.scene.traverse(C=>{C.frustumCulled=!1,C.isMesh&&(C.material.map&&(C.material.map.anisotropy=4),C.castShadow=!u.includes(C.name),C.receiveShadow=!0),h??=C.userData.asiento});let d=await cm(o);d.suma(c.scene);let p=kp(c.scene);l.add(c.scene),e.add(l);let f;c.scene.traverse(C=>f??=C.userData.suelo);let y=dm(c.scene,f),b=0;l.position.y=-f,l.updateMatrixWorld(!0);let x=H_(e,h,(...C)=>Wt.toca(...C)),g=G_(e),_=Vi.length,v=C=>C?"dise-mejor-"+(C+1):"dise-mejor",E=C=>{try{return+localStorage.getItem(v(C))||0}catch{return 0}},M=C=>{let V=bo[C];kl(C),x.nivel(C),document.documentElement.style.background=document.body.style.background=V.cielo,Xe("meta[name=theme-color]").content=V.cielo,e.fog.color.set(V.cielo),e.environmentIntensity=V.ambiente,n.color.set(V.sol[0]),n.intensity=V.sol[1],t.set(V.sol[2],V.sol[3],V.sol[4]),a.color.set(V.contra[0]),a.intensity=V.contra[1],Xe("#nivel").textContent="Nivel "+(C+1),document.body.classList.toggle("carrera",!!Gn);try{localStorage.setItem("dise-nivel",C)}catch{}};{let C=0;try{C=+localStorage.getItem("dise-nivel")||0}catch{}let V=/nivel=(\d)/.exec(location.hash);V&&(C=V[1]-1),M(Vi[C]?C:0)}s=Jp({R:i,s:e,c:o,m:c.scene,suelo:x.sombra,quita:[x.sombra],tope:600,malla:72,salto:2,sinReflejo:()=>x.bajos,fondo:()=>bo[fn].cielo}),s.ligera(r.nivel),s.pon(!0),s.suena=C=>Wt.toca(C);let m=Zp(c.scene),S=Vp(c.scene),w=new Ha(c.scene),T=["Peso","Mirar","Melena","Estirar"],R={};for(let C of["Reposo","Caminar","Correr","Saltar","Sentarse","Sentada","Saludo","Bailar","Aplaudir","Agachada",...T]){let V=w.clipAction(Jn.findByName(c.animations,C));V.play(),V.timeScale=0,V.setEffectiveWeight(C==="Reposo"?1:0),R[C]={a:V,w:C==="Reposo"?1:0,t:0,d:V.getClip().duration}}let L=!1,U=!0,F=()=>{i.compile(e,o),c.scene.traverse(C=>{if(C.isMesh&&/^(Depor|Urba)_/.test(C.name))for(let V of["map","normalMap","roughnessMap"])C.material[V]&&i.initTexture(C.material[V])})},P=Gp(c.scene),q=Xp(e,{suena:()=>Wt.toca("cambio")}),G=rm({raiz:c.scene,ropa:p,filtro:4,gira:(C,V)=>!L||ei?C():q.da(C,W.tintas(V),!U),nueva:C=>{d.suma(C),W.viste(),s?.viste(),F()},cambia:C=>{m?.viste(C),W.pinta()}}),W=zp({raiz:c.scene,boton:Xe("#vestuario"),tr:G});(G.guardado==="calle"?Promise.resolve():W.ponTraje(G.guardado)).then(()=>L=!0),Xe("#vestuario").parentNode.addEventListener("click",C=>C.target.closest("#paleta button,#vestuario")?.blur());let Z=Xe("#musica"),z=!0;try{z=localStorage.getItem("dise-musica")!=="no"}catch{}let ie=()=>{Z.classList.toggle("no",!z),Z.title=z?"Quitar m\xFAsica":"Poner m\xFAsica",Z.setAttribute("aria-label",Z.title)};Z.onclick=()=>{z=!z;try{localStorage.setItem("dise-musica",z?"si":"no")}catch{}ie(),Z.blur()},ie();let le=3,Me=C=>{let V=Wt.hace("musica",Hl);if(V&&(V.nivel(fn),V.pon(z),V.paso(),Wt.brisa(.35+.65*(Math.sin(ge*.31)*.5+.5)*(Math.sin(ge*.13+1)*.5+.5)),(le-=C)<0)){let J=fn===2;le=J?.9+Math.random()*2.2:3+Math.random()*6,Wt.toca(J?"grillo":"trino",.25+Math.random()*.3,Math.random()*1.4-.7)}},K=mm(e),ce=gm({escena:e,m:c,lig:d,y0:f,trae:C=>G.trae(C),ropa:()=>L?G.cual:G.guardado,marca:()=>[Qn,fa.map(C=>[C.mov?0:C.x0+C.z0,C.x1-C.x0+(C.z1-C.z0)*3,C.h])].map(C=>Math.round(C.flat().reduce((V,J,xe)=>V+J*(1+xe%7),0)*10)).join("_")}),be=["oro","plata","bronce"],Ce=(C,V)=>{let J=Vi[C].carrera;return!J||!V?-1:V<=J.oro?0:V<=J.plata?1:2},Ae=new Set,Ue={KeyW:"n",ArrowUp:"n",KeyS:"s",ArrowDown:"s",KeyA:"o",ArrowLeft:"o",KeyD:"e",ArrowRight:"e",ShiftLeft:"corre",ShiftRight:"corre"},ot=0,ze=!1,He=0,Ye=.2,oe=null,he=null,fe=-9,ge=0;addEventListener("keydown",C=>{if(C.ctrlKey||C.metaKey||C.altKey||Xe("#fin").open||Xe("#niveles").open)return;let V=Ue[C.code];if(V)Ae.add(V),C.preventDefault();else if(C.code==="Space"){if(C.target.closest?.("button,a")&&!C.target.closest("#saltar"))return;C.repeat||(ot=.14),C.preventDefault()}else C.code==="KeyE"&&!C.repeat?ze=!0:C.code==="KeyM"&&!C.repeat?Wt.cambia():C.code==="KeyN"&&!C.repeat&&Z.click()}),addEventListener("keyup",C=>{let V=Ue[C.code];V&&Ae.delete(V)}),addEventListener("blur",()=>{Ae.clear(),oe=he=null,je()});let Ee=Xe("#palo"),je=()=>{Xe("#palo i").style.transform=oe?`translate(${oe.x*38}px,${oe.y*38}px)`:""},Ne=C=>{let V=Ee.getBoundingClientRect(),J=(C.clientX-V.left-V.width/2)/46,xe=(C.clientY-V.top-V.height/2)/46,Ie=Math.hypot(J,xe);Ie>1&&(J/=Ie,xe/=Ie),oe={id:C.pointerId,x:J,y:xe},je()};Ee.addEventListener("pointerdown",C=>{Ee.setPointerCapture(C.pointerId),Ne(C)}),Ee.addEventListener("pointermove",C=>{oe?.id===C.pointerId&&Ne(C)});for(let C of["pointerup","pointercancel"])Ee.addEventListener(C,V=>{oe?.id===V.pointerId&&(oe=null,je())});Xe("#saltar").addEventListener("pointerdown",C=>{C.preventDefault(),ot=.14}),Xe("#saltar").addEventListener("click",C=>{C.detail||(ot=.14)}),Xe("#sentar").onclick=()=>{ze=!0,Xe("#sentar").blur()},i.domElement.addEventListener("pointerdown",C=>{he||(he={id:C.pointerId,x:C.clientX,y:C.clientY},i.domElement.setPointerCapture(C.pointerId))}),i.domElement.addEventListener("pointermove",C=>{he?.id===C.pointerId&&(He-=(C.clientX-he.x)*.0055,Ye=Nn(Ye+(C.clientY-he.y)*.004,-.12,1.15),he.x=C.clientX,he.y=C.clientY,fe=ge)});for(let C of["pointerup","pointercancel"])i.domElement.addEventListener(C,V=>{he?.id===V.pointerId&&(he=null)});let Ke=4.7;i.domElement.addEventListener("wheel",C=>{C.preventDefault(),Ke=Nn(Ke*Math.exp(C.deltaY*.001),2.2,7)},{passive:!1});let rt=()=>{i.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.fov=o.aspect<.8?54:42,o.updateProjectionMatrix()};rt(),addEventListener("resize",rt);let te=zl(),O=0,ne=!1,De=0,Pe=0,se="",it=0,k=!1,ae=0,I=.4,A=te.giro,X=0,D=-1,j=3.4,$=-1;S.pon("Sonrisa");let ue=Xe("#cuenta"),Q=Xe("#tiempo"),re=C=>`${Math.floor(C/60)}:${String(Math.floor(C%60)).padStart(2,"0")}`,ye=Ka.length,Fe=C=>C.toFixed(1).replace(".",",")+" s",H=(C,V)=>Vi[C].carrera?Fe(V):re(V),ee="",me=-1,de=0,Te=0,we=9,Ge=0,pe=0,nt=0,We=Xe("#salida"),Re=(C,V="")=>{We.textContent!==C&&(We.textContent=C,We.className="hud "+V,We.offsetWidth,C&&We.classList.add("sale"))},lt=C=>{let V=Gn;ee=V?C?"cuenta":"espera":"",Ge=3,nt=4,pe=V?V.plazo[0]:0,He=V?te.giro-Math.PI:0,Ye=V?.26:.2,V&&(j=0),Q.classList.remove("poco"),Re(V&&!C?"\xBFLista?":""),Xe("#pista").classList.remove("fuera"),ce.sale(fn,!!V),Xe("#dif").textContent=""},ft=()=>{ue.textContent=`${te.cogidos.size} de ${ye}`;let C=E(fn);Xe("#mejor").textContent=C?`Mejor ${H(fn,C)}`:""},en=()=>{te=zl(),$=me=-1,de=Te=0,we=9,g.quita(),D=-1,Wt.hace("musica",Hl)?.calla(0),A=te.giro,O=0,ne=!1,k=!1,j=3.4,He=0,Ye=.2,x.corazones.forEach(C=>{C.visible=!0,C.userData.t=-1,C.scale.setScalar(1)}),S.pon("Sonrisa"),it=2,lt(!0),ft()};Xe("#otravez").onclick=()=>{Xe("#fin").close(),en(),i.domElement.focus?.()},lt(!1),ft();let ji=C=>{M(C),en(),sn.set(te.x,1.1,te.z)};Xe("#siguiente").onclick=()=>{Xe("#fin").close(),ji(fn+1)},Xe("#nivel").onclick=()=>{Xe("#lista").replaceChildren(...Vi.map((J,xe)=>{let Ie=document.createElement("button"),ve=E(xe);return Ie.innerHTML=`<b>${xe+1}. ${J.nombre}</b><span>${Ce(xe,ve)<0?"":`<i class="medalla mini ${be[Ce(xe,ve)]}"></i>`}${ve?"Mejor "+H(xe,ve):"Sin completar"}</span>`,xe===fn&&Ie.setAttribute("aria-current","true"),Ie.onclick=()=>{Xe("#niveles").close(),ji(xe)},Ie})),Ae.clear();let V=Xe("#sombra");V.hidden=!Gn||!ce.hay(fn),V.setAttribute("aria-pressed",ce.si),Xe("#niveles").showModal()},Xe("#sombra").onclick=()=>{Xe("#sombra").setAttribute("aria-pressed",ce.cambia()),ee!=="corre"&&ce.sale(fn,!!Gn)};let ma=()=>{ne=!1;let C=fn,V=E(C),J=te;Gn&&ce.guarda(C,O,te,De);let xe=Ce(C,O);if(!V||O<V)try{localStorage.setItem(v(C),O.toFixed(2))}catch{}$=0,me=xe,R.Estirar.t=0,se="",Wt.hace("musica",Hl)?.calla(9999),ei||g.lanza(te.x,te.y,te.z),setTimeout(()=>Wt.toca("victoria"),420);let Ie=Vi.every((Ve,Je)=>Je===C||E(Je)),ve=Gn,Le=ve?O<=ve.oro?" Medalla de oro.":O<=ve.plata?` Medalla de plata. Para el oro, baja de ${ve.oro} s.`:` Medalla de bronce. Para la plata, baja de ${ve.plata} s.`:"";Xe("#titulo").textContent=ve?"\xA1Llegaste a la meta!":"\xA1Los diez corazones!",Xe("#insignia").className="medalla "+(be[xe]||""),Xe("#insignia").hidden=xe<0,xe<0?Re(""):(Re(["\xA1Oro!","\xA1Plata!","\xA1Bronce!"][xe],be[xe]),setTimeout(()=>{te===J&&Re("")},2600)),Xe("#resultado").textContent=(!V||O<V?`Tardaste ${H(C,O)}. Es tu mejor tiempo.`:`Tardaste ${H(C,O)}. Tu mejor tiempo es ${H(C,V)}.`)+Le+(Ie?" Ya completaste los cuatro niveles.":""),Xe("#siguiente").hidden=C+1>=_,Xe("#otravez").classList.toggle("fuerte",C+1>=_),j=3.6,S.pon("Sonrisa"),setTimeout(()=>{te===J&&(Xe("#niveles").close(),Xe("#fin").showModal(),ft(),xe>=0&&Wt.toca("medalla",xe))},6400)},Za=()=>{ee="tarde",ne=!1;let C=te;Wt.toca("tarde"),S.pon({Sorpresa:.8,Enojo:.25}),it=0,Re("\xA1Tiempo!"),Xe("#insignia").hidden=!0,Xe("#titulo").textContent="Se acab\xF3 el tiempo";let V=te.cogidos.size;Xe("#resultado").textContent=V?`Llegaste a ${V} de ${ye} corazones. Cada uno te da unos segundos m\xE1s.`:"Cada coraz\xF3n te da unos segundos m\xE1s: ve primero a por el de la luz rosa.",Xe("#siguiente").hidden=!0,Xe("#otravez").classList.add("fuerte"),setTimeout(()=>{te===C&&(Re(""),Xe("#niveles").close(),Xe("#fin").showModal())},2600)},vi=h?h[1]+.19:-.2,Xi=()=>!te.aire&&Math.hypot(te.x-Sn.x,te.z-(Sn.z+vi))<1.15,Yt={x:0,z:0,corre:!1,salta:!1},sn=new B(te.x,1.1,te.z),ga=new B,qi=new B,_i=4.7,$a=0,Zs=um(Wt),ba=c.scene.getObjectByName("Head"),Qa={x:0,y:0,z:0,v:0,giro:0,sentada:0,pelo:new B},xo=(C,V,J)=>{let xe=0;for(let Ie in R){let ve=R[Ie];ve.w+=((C[Ie]||0)-ve.w)*(1-Math.exp(-V*J)),ve.w<.002&&!C[Ie]&&(ve.w=0),xe+=ve.w}for(let Ie in R){let ve=R[Ie];ve.a.setEffectiveWeight(ve.w/xe),ve.a.time=ve.t}},xa=["Spine2","Neck","Head"].map(C=>c.scene.getObjectByName(C)),yo=xa.map(C=>C.quaternion.clone()),$s=(C,V,J,xe,Ie)=>{let ve=Math.sin(te.giro),Le=Math.cos(te.giro),Ve=bo[fn],Je=Mm(te),ut=Je==="hierba"?Ve.hierba[0]:Je==="caja"?"#efe4cf":Ve.pista&&Math.hypot(te.x,te.z)>2.6?Ve.pista:Ve.plaza;vo.set(ut).lerp(_o,Je==="hierba"?.35:.72).multiplyScalar(fn===2?.42:1),K.echa(C,te.x+Le*V+ve*J,te.y,te.z-ve*V+Le*J,-ve*.75*xe*(Ie?0:1),-Le*.75*xe*(Ie?0:1),xe,vo,Ie)},vo=new ke,_o=new ke("#fff"),N=C=>{ge+=C;let V=(Ae.has("e")?1:0)-(Ae.has("o")?1:0),J=(Ae.has("s")?1:0)-(Ae.has("n")?1:0),xe=Math.hypot(V,J);xe>1&&(V/=xe,J/=xe),oe&&(V=oe.x,J=oe.y);let Ie=Math.hypot(V,J),ve=Xe("#niveles").open,Le=Xe("#fin").open||ve||j>1&&te.cogidos.size===ye,Ve=Gn,Je=Ve&&ee!=="corre"&&te.cogidos.size<ye;if(Je&&ee==="espera"&&!ve&&(Ie>.08||ot>0)&&(ee="cuenta",Xe("#pista").classList.add("fuera")),Je&&(ot=0),ee==="cuenta"&&!ve){Ge-=C;let Se=Math.ceil(Ge);if(Se<nt)if(nt=Se,Se>0)Re(String(Se)),Wt.toca("pip");else{ee="corre",ne=!0,Re("\xA1Ya!","ya"),Wt.toca("ya");let Qe=te;setTimeout(()=>{te===Qe&&ee==="corre"&&Re("")},700)}}if((Le||Je)&&(V=J=0),Yt.x=V*Math.cos(He)+J*Math.sin(He),Yt.z=J*Math.cos(He)-V*Math.sin(He),Yt.corre=Ae.has("corre")||!!oe&&Ie>.86||!!Ve&&(!oe||Ie>.45),oe&&!Yt.corre){let Se=Math.min(1,Ie/.7)/Math.max(Ie,.001);Yt.x*=Se,Yt.z*=Se}ot=Math.max(0,ot-C),$>=0&&($+=C);let ut=!ei&&(me<2&&$>.2&&$<.3||me<1&&$>1.35&&$<1.45);Yt.salta=ot>0&&!Le||ut;let qe=Math.hypot(Yt.x,Yt.z)>.08||Yt.salta&&!ut;qe&&(Pe=0,se="",j=Math.min(j,0),!ne&&!Ve&&te.cogidos.size<ye&&(ne=!0),Xe("#pista").classList.add("fuera")),ze&&(k||Xi())&&(k=!k,k&&(R.Sentarse.t=.25,se="",j=0)),ze=!1,k&&qe&&(k=!1);let at={v:0};if(k)te.x+=(Sn.x-te.x)*(1-Math.exp(-C*7)),te.z+=(Sn.z+vi-te.z)*(1-Math.exp(-C*7)),te.giro+=Math.atan2(Math.sin(Sn.giro-te.giro),Math.cos(Sn.giro-te.giro))*(1-Math.exp(-C*9)),te.vx=te.vz=0,te.y+=(0-te.y)*(1-Math.exp(-C*12));else{let Se=Math.max(1,Math.ceil(C/.017));for(let Qe=0;Qe<Se;Qe++){let xt=fu(te,Yt,C/Se);at={...at,...xt}}(at.salto||te.prepara)&&(ot=0),(Le&&te.cogidos.size===ye||ee==="tarde")&&!te.aire&&(te.giro+=Math.atan2(Math.sin(He-te.giro),Math.cos(He-te.giro))*(1-Math.exp(-C*5)))}if(Ve){if(ne&&!ve){O+=C;let Se=Math.ceil(pe);pe=Math.max(0,pe-C),pe<5&&Math.ceil(pe)<Se&&pe>0&&Wt.toca("pip"),pe||Za()}Q.textContent=ee==="corre"&&te.cogidos.size===ye?Fe(O):Fe(pe),Q.classList.toggle("poco",ne&&pe<5)}else ne&&!ve?(O+=C,Math.floor(O)!==D&&(D=Math.floor(O),Q.textContent=re(O))):O||(Q.textContent="0:00");if(at.corazon!==void 0){if(x.corazones[at.corazon].userData.t=0,Wt.toca("corazon",te.cogidos.size-1),ft(),ue.classList.remove("salta"),ue.offsetWidth,ue.classList.add("salta"),S.pon("Sonrisa"),it=1.8,Ve&&te.cogidos.size<ye){let Se=Ve.plazo[te.cogidos.size];pe+=Se;let Qe=Xe("#mas");Qe.textContent=`+${Se} s`,Qe.classList.remove("sube"),Qe.offsetWidth,Qe.classList.add("sube")}if(Ve){let Se=ce.corte(O),Qe=Xe("#dif");Qe.textContent=Se===null?"":Math.abs(Se)<.05?"Igual que tu mejor":`${Fe(Math.abs(Se))} ${Se<0?"por delante":"por detr\xE1s"}`,Qe.className=Se<0?"bien":"",Qe.offsetWidth,Qe.classList.add("ve")}te.cogidos.size===ye&&ma()}it>0&&te.cogidos.size<ye&&(it-=C)<=0&&S.pon("");let pt=at.v||0,Mt=Nn((pt-1.6)/(4-1.6),0,1),Tt=Nn(pt/.55,0,1),$t=_m(1.98*1.1,4.18*.7,Mt);De+=pt/$t*C*(pt<.8?1.25:1),R.Caminar.t=De%3*1.1,R.Correr.t=(De+3.75)%4*.7;for(let Se of["Reposo","Sentada","Saludo"])R[Se].t=(R[Se].t+C)%R[Se].d;te.prepara?(ae=1,I=_m(.5,.38,Nn(te.prepara/.11,0,1))):te.aire?(ae=1,I=.56+.51*Math.min(1,te.tAire/te.dura)):ae>0&&(I=Math.min(1.7,I+C*(pt>.6?1.6:1)),ae=Math.max(0,ae-C*(pt>.6?5.5:2.1))),R.Saltar.t=I;let Oe={},Ut=11;if(k){R.Sentarse.t=Math.min(R.Sentarse.d,R.Sentarse.t+C);let Se=R.Sentarse.t>=R.Sentarse.d-.02;Se&&!R.Sentada.w&&(R.Sentada.t=0),Oe[Se?"Sentada":"Sentarse"]=1,Ut=8}else if(ae>.35)Oe.Saltar=1,Ut=24;else if(ee==="tarde"&&!ei&&G.cual!=="urbano")R.Agachada.t=(R.Agachada.t+C)%R.Agachada.d,Oe.Agachada=1,Ut=4;else if(!ei&&me===1&&$>1.35){let Se=R.Aplaudir;Se.t=Se.w?(Se.t+C)%Se.d:0,Oe.Aplaudir=1,Ut=7,Zs.mira("Aplaudir",Se.t)}else if(!ei&&me===2&&$>.5&&R.Estirar.t<R.Estirar.d-.3&&$<9){let Se=R.Estirar;Se.t=Se.w?Se.t+C:0,Oe.Estirar=1,Ut=6}else if(!ei&&me<1&&$>2.35){let Se=R.Bailar;Se.w?Se.t=(Se.t+C)%Se.d:Se.t=0,Oe.Bailar=1,Ut=7,Zs.mira("Bailar",Se.t)}else j>0&&pt<.1?(j-=C,Oe.Saludo=1,Ut=7,j<=0&&te.cogidos.size<ye&&S.pon("")):(pt<.05&&!se&&(Pe+=C,Pe>5&&(Pe=0,se=T[Math.floor(Math.random()*T.length)],R[se].t=0)),se&&(R[se].t+=C,R[se].t>=R[se].d-.25&&(se="")),Oe[se||"Reposo"]=1-Tt,Oe.Caminar=Tt*(1-Mt),Oe.Correr=Tt*Mt,Ut=se||pt<.05?8:13);U=!k&&!te.aire&&pt<.3,q.paso(C),xo(Oe,C,Ut),P.suelta(),xa.forEach((Se,Qe)=>Se.quaternion.copy(yo[Qe])),w.update(0),xa.forEach((Se,Qe)=>yo[Qe].copy(Se.quaternion)),P.abre(C,G.cual==="urbano",q.brazos),de=Nn(de+(Mt>.5&&!te.aire?C/7:-C/4),0,1),Te-=C,we+=C;let At=Ve&&ne&&pe<4&&te.cogidos.size<ye;if(At&&Te<=0&&!te.aire&&pt>1&&(Te=7,we=0),te.cogidos.size<ye&&ee!=="tarde"&&it<=0&&j<=0){let Se=.5+.5*Math.sin(ge*7.5);S.pon(At?{Sorpresa:.75,Enojo:.3}:ee==="cuenta"?{Enojo:.5,Sonrisa:.25}:Mt>.5?{Enojo:.18+.3*de,Sorpresa:de*(.12+.26*Se)}:de>.1?{Sorpresa:de*(.1+.25*Se)}:"")}else me===2&&$<3.5?S.pon({Sonrisa:.45,Sorpresa:.15+.2*Math.sin(ge*6)**2}):me===2&&S.pon("Sonrisa",.8);if(we<1.3&&!ei){let Se=Nn(we/.25,0,1)*Nn((1.3-we)/.35,0,1),Qe=Se*Se*(3-2*Se);xa.forEach((xt,wt)=>xt.rotateY(-Qe*[.42,.5,.68][wt]))}S.paso(C);let ti=Nn((I-.56)/.51,0,1),Kt=.32*4*ti*(1-ti)*R.Saltar.a.getEffectiveWeight(),ya=Math.atan2(Math.sin(te.giro-A),Math.cos(te.giro-A));A=te.giro,X+=(pt-X)*(1-Math.exp(-C*3)),l.rotation.set(0,0,0),l.position.set(0,te.y-Kt-f,(pt-X)*.1),l.updateMatrixWorld(!0),m&&(m.paso(C,Tt>.5&&!k?Mt>.5?"Correr":"Caminar":"",ya+q.d),m.pon(!1)),l.position.set(te.x,te.y-Kt-f+q.alza,te.z),q.grupo.position.set(te.x,te.y,te.z),l.rotation.set(0,te.giro+q.ang,Nn(-ya/C*pt*.012,-.12,.12)*(te.aire?0:1),"YXZ"),l.updateMatrixWorld(!0);{let Se=G.cual==="deporte",Qe=Mm(te);if(b-=C,at.salto&&Wt.toca("despega",.6),at.aterriza!==void 0&&(Wt.toca("cae",Qe,Nn(at.aterriza/5.2,.2,1),Se),b=.2),te.aire||te.prepara||b>0)y.olvida();else for(let xt of y.mira(C,te.y))xt.tipo==="paso"&&(Wt.toca("paso",Qe,xt.f,xt.pie?1:-1,Se),Mt>.4&&Qe!=="agua"&&!ei&&$s(Qe==="caja"?3:6,xt.pie?-.09:.09,-.1,.35+.45*Mt));!ei&&Qe!=="agua"&&(at.salto&&$s(8,0,-.05,.75),at.aterriza!==void 0&&$s(14,0,.02,Nn(at.aterriza/5.2,.3,1),!0)),K.paso(C,i.domElement.height),Wt.agua(Nn(1-(Math.hypot(te.x,te.z)-1.12)/5,0,1)**2)}if(Ve&&(ee==="corre"&&te.cogidos.size<ye&&ce.graba(O,te,De,ae>.35?I:0),ce.paso(C,ee==="corre"||ee==="tarde"||te.cogidos.size===ye?O:0,ee==="corre"&&te.cogidos.size<ye,te)),x.mueve(),x.luces?.(ge),x.guia?.(te.cogidos.size,ge),g.paso(C),$a=k?$a+C:0,p.asiento(k?h:null),Object.assign(Qa,{x:te.x,y:te.y,z:te.z,v:pt,giro:te.giro,sentada:$a}),ba.localToWorld(Qa.pelo.set(-.035,.205,.02)),x.vida.paso(C,ge,Qa),Me(C),x.corazones.forEach((Se,Qe)=>{let xt=Se.userData;Se.rotation.y=ge*1.6+Qe,Se.position.y=xt.y+Math.sin(ge*2+Qe)*.05+(xt.t>=0?xt.t*1.4:0),Ve&&xt.t<0&&Se.scale.setScalar(Qe===te.cogidos.size?1.3:.7),xt.t>=0&&(xt.t+=C,Se.scale.setScalar(Math.max(.001,1+xt.t*2-(xt.t/.4)**3*1.8)),xt.t>.4&&(Se.visible=!1))}),Ve&&pt>.4&&ge-fe>1.2&&!he&&te.cogidos.size<ye){let Se=0,Qe=1e9;Qn.forEach((Ct,Un)=>{let Qs=Math.hypot(Ct[0]-te.x,Ct[1]-te.z);Qs<Qe&&(Qe=Qs,Se=Un)});let xt=Qn[Math.min(Qn.length-1,Se+16)],wt=Math.atan2(Math.sin(Math.atan2(xt[0]-te.x,xt[1]-te.z)+Math.PI-He),Math.cos(Math.atan2(xt[0]-te.x,xt[1]-te.z)+Math.PI-He));He+=wt*(1-Math.exp(-C*2.4))}else if(pt>.4&&Ie>.08&&!k&&ge-fe>1.2&&!he){let Se=Math.atan2(-V,-J);Math.abs(Se)<2.6&&(He+=Se*(1-Math.exp(-C*.75)))}ga.set(te.x,te.y+(k?.85:1.28),te.z),sn.x+=(ga.x-sn.x)*(1-Math.exp(-C*12)),sn.z+=(ga.z-sn.z)*(1-Math.exp(-C*12)),sn.y+=(ga.y-sn.y)*(1-Math.exp(-C*7)),qi.set(Math.sin(He)*Math.cos(Ye),Math.sin(Ye),Math.cos(He)*Math.cos(Ye));let Pn=Ke;for(let Se=.5;Se<Ke;Se+=.15){let Qe=sn.x+qi.x*Se,xt=sn.y+qi.y*Se,wt=sn.z+qi.z*Se;if(xt<.12||pa.some(Ct=>xt<Ct.h+.1&&Qe>Ct.x0-.12&&Qe<Ct.x1+.12&&wt>Ct.z0-.12&&wt<Ct.z1+.12)){Pn=Math.max(.8,Se-.15);break}}_i+=(Pn-_i)*(1-Math.exp(-C*(Pn<_i?16:3))),o.position.copy(sn).addScaledVector(qi,_i),o.lookAt(sn);let Ln=10/2048;n.target.position.set(Math.round(te.x/Ln)*Ln,0,Math.round(te.z/Ln)*Ln),n.position.copy(n.target.position).add(t),Xe("#sentar").hidden=!(k||Xi()),Xe("#sentar").textContent=k?"Levantarse":"Sentarse",d.mira(Qa.pelo),s.paso(C),i.render(e,o),r.paso()},Y=new qr;N(1/60),Xe("#carga").hidden=!0,document.body.classList.add("listo"),Hp(),setTimeout(()=>Xe("#pista").classList.add("fuera"),12e3),i.setAnimationLoop(()=>{Y.update();let C=Math.min(Y.getDelta(),.1);C>0&&N(C)})}W_().catch(i=>{console.error(i),Xe("#carga").hidden=!1,Xe("#carga").classList.add("error"),Xe("#otra").hidden=!1,Xe("#estado").textContent=/WebGL/i.test(i.message)?"Este navegador no puede mostrar 3D. Prueba con otro.":"No se pudo cargar el juego. Revisa tu conexi\xF3n."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
