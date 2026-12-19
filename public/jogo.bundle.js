(()=>{var Tp=0,wh=1,Ap=2;var wa=1,Rp=2,mo=3,Gi=0,Mn=1,Gt=2,gr=0,go=1,Hn=2,Th=3,Ah=4,Cp=5;var xr=100,Ip=101,Pp=102,Lp=103,Dp=104,Np=200,Up=201,Fp=202,Op=203,Rh=204,Ch=205,Bp=206,Hp=207,zp=208,Vp=209,kp=210,Gp=211,Wp=212,Xp=213,qp=214,Gc=0,Wc=1,Xc=2,eo=3,qc=4,Yc=5,jc=6,Zc=7,pl=0,Yp=1,jp=2,Wi=0,Ih=1,Ph=2,Lh=3,Ta=4,Dh=5,Nh=6,Uh=7,mh="attached",Zp="detached",Fh=300,_r=301,xo=302,ml=303,gl=304,Bi=1e3,di=1001,to=1002,dn=1003,xl=1004;var yr=1005;var _n=1006,_o=1007;var $n=1008;var Qn=1009,Oh=1010,Bh=1011,yo=1012,_l=1013,Ai=1014,ai=1015,Ri=1016,yl=1017,vl=1018,vr=1020,Hh=35902,zh=35899,Vh=1021,kh=1022,mi=1023,ls=1026,vs=1027,Ml=1028,El=1029,Hs=1030,Sl=1031;var bl=1033,Aa=33776,Ra=33777,Ca=33778,Ia=33779,wl=35840,Tl=35841,Al=35842,Rl=35843,Cl=36196,Il=37492,Pl=37496,Ll=37488,Dl=37489,Pa=37490,Nl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,Hl=37812,zl=37813,Vl=37814,kl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,jl=37821,Zl=36492,Jl=36494,Kl=36495,$l=36283,Ql=36284,La=36285,eu=36286,zs=2200,Jp=2201,Kp=2202,sr=2300,rr=2301,Vc=2302,gh=2303,tr=2400,nr=2401,sa=2402,tu=2500,$p=2501,Gh=0,Da=1,vo=2,Qp=3200;var Na=0,em=1,Ms="",Lt="srgb",Xn="srgb-linear",ra="linear",Ot="srgb";var kc=7680;var tm=519,nm=512,im=513,sm=514,Wh=515,rm=516,om=517,Xh=518,qh=519,Yh=35044,Ua=35048;var jh="300 es",fi=2e3,no=2001;function x0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function am(){let i=so("canvas");return i.style.display="block",i}var Ff={},ro=null;function oa(...i){let e="THREE."+i.shift();ro?ro("log",e,...i):console.log(e,...i)}function cm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=cm(i);let e="THREE."+i.shift();if(ro)ro("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=cm(i);let e="THREE."+i.shift();if(ro)ro("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ir(...i){let e=i.join(" ");e in Ff||(Ff[e]=!0,Ze(...i))}function lm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var um={[Gc]:Gc,[Xc]:jc,[qc]:qc,[eo]:Yc,[Wc]:Wc,[jc]:Xc,[Zc]:Zc,[Yc]:eo},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Of=1234567,na=Math.PI/180,or=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function Zh(i,e){return(i%e+e)%e}function y0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function v0(i,e,t){return i!==e?(t-i)/(e-i):0}function ia(i,e,t){return(1-t)*i+t*e}function M0(i,e,t,n){return ia(i,e,1-Math.exp(-t*n))}function E0(i,e=1){return e-Math.abs(Zh(i,e*2)-e)}function S0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function b0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function w0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function T0(i,e){return i+Math.random()*(e-i)}function A0(i){return i*(.5-Math.random())}function R0(i){i!==void 0&&(Of=i);let e=Of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function C0(i){return i*na}function I0(i){return i*or}function P0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function L0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function D0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kh(i,e){if(e.constructor===Float32Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $h(i,e){if(e.constructor===Float32Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var iu={DEG2RAD:na,RAD2DEG:or,generateUUID:Xi,clamp:Ct,euclideanModulo:Zh,mapLinear:y0,inverseLerp:v0,lerp:ia,damp:M0,pingpong:E0,smoothstep:S0,smootherstep:b0,randInt:w0,randFloat:T0,randFloatSpread:A0,seededRandom:R0,degToRad:C0,radToDeg:I0,isPowerOfTwo:P0,ceilPowerOfTwo:L0,floorPowerOfTwo:Jh,setQuaternionFromProperEuler:D0,normalize:$h,denormalize:Kh},Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let S=Math.acos(m),A=Math.sin(S);g=Math.sin(g*S)/A,a=Math.sin(a*S)/A,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a;let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wu=new w,Bf=new dt,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],S=s[1],A=s[4],b=s[7],I=s[2],C=s[5],y=s[8];return r[0]=o*x+a*S+l*I,r[3]=o*m+a*A+l*C,r[6]=o*g+a*b+l*y,r[1]=c*x+u*S+h*I,r[4]=c*m+u*A+h*C,r[7]=c*g+u*b+h*y,r[2]=d*x+f*S+p*I,r[5]=d*m+f*A+p*C,r[8]=d*g+f*b+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xu.makeScale(e,t)),this}rotate(e){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xu.makeRotation(-e)),this}translate(e,t){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xu=new ft,Hf=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N0(){let i={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xn]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:Hf,fromXYZ:zf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Hf,fromXYZ:zf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var Et=N0();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,Jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ur===void 0&&(Ur=so("canvas")),Ur.width=e.width,Ur.height=e.height;let s=Ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=so("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U0=0,oo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qu(s[o].image)):r.push(qu(s[o]))}else r=qu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var F0=0,Yu=new w,yn=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,s=di,r=_n,o=$n,a=mi,l=Qn,c=i.DEFAULT_ANISOTROPY,u=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Xi(),this.name="",this.source=new oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bi:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bi:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Fh;yn.DEFAULT_ANISOTROPY=1;var Vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(f+1)/2,I=(g+1)/2,C=(u+d)/4,y=(h+x)/4,T=(p+m)/4;return A>b&&A>I?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=C/n,r=y/n):b>I?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=T/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=y/r,s=T/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(h-x)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new oo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Kc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O0,e,B0)}lookAt(e,t,n){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),As.crossVectors(n,ii),As.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),As.crossVectors(n,ii)),As.normalize(),fc.crossVectors(ii,As),s[0]=As.x,s[4]=fc.x,s[8]=ii.x,s[1]=As.y,s[5]=fc.y,s[9]=ii.y,s[2]=As.z,s[6]=fc.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],S=n[3],A=n[7],b=n[11],I=n[15],C=s[0],y=s[4],T=s[8],W=s[12],F=s[1],X=s[5],k=s[9],Q=s[13],v=s[2],J=s[6],$=s[10],G=s[14],ae=s[3],D=s[7],ee=s[11],te=s[15];return r[0]=o*C+a*F+l*v+c*ae,r[4]=o*y+a*X+l*J+c*D,r[8]=o*T+a*k+l*$+c*ee,r[12]=o*W+a*Q+l*G+c*te,r[1]=u*C+h*F+d*v+f*ae,r[5]=u*y+h*X+d*J+f*D,r[9]=u*T+h*k+d*$+f*ee,r[13]=u*W+h*Q+d*G+f*te,r[2]=p*C+x*F+m*v+g*ae,r[6]=p*y+x*X+m*J+g*D,r[10]=p*T+x*k+m*$+g*ee,r[14]=p*W+x*Q+m*G+g*te,r[3]=S*C+A*F+b*v+I*ae,r[7]=S*y+A*X+b*J+I*D,r[11]=S*T+A*k+b*$+I*ee,r[15]=S*W+A*Q+b*G+I*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],S=l*f-c*d,A=a*f-c*h,b=a*d-l*h,I=o*f-c*u,C=o*d-l*u,y=o*h-a*u;return t*(x*S-m*A+g*b)-n*(p*S-m*I+g*C)+s*(p*A-x*I+g*y)-r*(p*b-x*C+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],S=t*a-n*o,A=t*l-s*o,b=t*c-r*o,I=n*l-s*a,C=n*c-r*a,y=s*c-r*l,T=u*x-h*p,W=u*m-d*p,F=u*g-f*p,X=h*m-d*x,k=h*g-f*x,Q=d*g-f*m,v=S*Q-A*k+b*X+I*F-C*W+y*T;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/v;return e[0]=(a*Q-l*k+c*X)*J,e[1]=(s*k-n*Q-r*X)*J,e[2]=(x*y-m*C+g*I)*J,e[3]=(d*C-h*y-f*I)*J,e[4]=(l*F-o*Q-c*W)*J,e[5]=(t*Q-s*F+r*W)*J,e[6]=(m*b-p*y-g*A)*J,e[7]=(u*y-d*b+f*A)*J,e[8]=(o*k-a*F+c*T)*J,e[9]=(n*F-t*k-r*T)*J,e[10]=(p*C-x*b+g*S)*J,e[11]=(h*b-u*C-f*S)*J,e[12]=(a*W-o*X-l*T)*J,e[13]=(t*X-n*W+s*T)*J,e[14]=(x*A-p*I-m*S)*J,e[15]=(u*I-h*A+d*S)*J,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,m=o*h,g=a*h,S=l*c,A=l*u,b=l*h,I=n.x,C=n.y,y=n.z;return s[0]=(1-(x+g))*I,s[1]=(f+b)*I,s[2]=(p-A)*I,s[3]=0,s[4]=(f-b)*C,s[5]=(1-(d+g))*C,s[6]=(m+S)*C,s[7]=0,s[8]=(p+A)*y,s[9]=(m-S)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Fr.set(s[0],s[1],s[2]).length(),a=Fr.set(s[4],s[5],s[6]).length(),l=Fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,u=1/a,h=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,t.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=fi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===fi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===no)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===fi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===no)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fr=new w,Ei=new nt,O0=new w(0,0,0),B0=new w(1,1,1),As=new w,fc=new w,ii=new w,Vf=new nt,kf=new dt,qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H0=0,Gf=new w,Or=new dt,ts=new nt,pc=new w,Wo=new w,z0=new w,V0=new dt,Wf=new w(1,0,0),Xf=new w(0,1,0),qf=new w(0,0,1),Yf={type:"added"},k0={type:"removed"},Br={type:"childadded",child:null},ju={type:"childremoved",child:null},kt=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new qn,n=new dt,s=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new ft}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(Xf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(Xf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pc.copy(e):pc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Wo,pc,this.up):ts.lookAt(pc,Wo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(ts),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yf),Br.child=e,this.dispatchEvent(Br),Br.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(k0),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yf),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,V0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};kt.DEFAULT_UP=new w(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ut=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},mc={h:0,s:0,l:0};function Zu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=Zh(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zu(o,r,e+1/3),this.g=Zu(o,r,e),this.b=Zu(o,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=hm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return Et.workingToColorSpace(Un.copy(this),e),Math.round(Ct(Un.r*255,0,255))*65536+Math.round(Ct(Un.g*255,0,255))*256+Math.round(Ct(Un.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Lt){Et.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+t,Rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rs),e.getHSL(mc);let n=ia(Rs.h,mc.h,t),s=ia(Rs.s,mc.s,t),r=ia(Rs.l,mc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new He;He.NAMES=hm;var ca=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new w,ns=new w,Ju=new w,is=new w,Hr=new w,zr=new w,jf=new w,Ku=new w,$u=new w,Qu=new w,eh=new Vt,th=new Vt,nh=new Vt,as=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),ns.subVectors(n,t),Ju.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(ns),l=Si.dot(Ju),c=ns.dot(ns),u=ns.dot(Ju),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(o,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,n),nh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(eh,r.x),o.addScaledVector(th,r.y),o.addScaledVector(nh,r.z),o}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),ns.subVectors(e,t),Si.cross(ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Si.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Hr.subVectors(s,n),zr.subVectors(r,n),Ku.subVectors(e,n);let l=Hr.dot(Ku),c=zr.dot(Ku);if(l<=0&&c<=0)return t.copy(n);$u.subVectors(e,s);let u=Hr.dot($u),h=zr.dot($u);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Hr,o);Qu.subVectors(e,r);let f=Hr.dot(Qu),p=zr.dot(Qu);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(zr,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return jf.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(jf,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Hr,o).addScaledVector(zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ln=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gc.copy(n.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),xc.subVectors(this.max,Xo),Vr.subVectors(e.a,Xo),kr.subVectors(e.b,Xo),Gr.subVectors(e.c,Xo),Cs.subVectors(kr,Vr),Is.subVectors(Gr,kr),Ks.subVectors(Vr,Gr);let t=[0,-Cs.z,Cs.y,0,-Is.z,Is.y,0,-Ks.z,Ks.y,Cs.z,0,-Cs.x,Is.z,0,-Is.x,Ks.z,0,-Ks.x,-Cs.y,Cs.x,0,-Is.y,Is.x,0,-Ks.y,Ks.x,0];return!ih(t,Vr,kr,Gr,xc)||(t=[1,0,0,0,1,0,0,0,1],!ih(t,Vr,kr,Gr,xc))?!1:(_c.crossVectors(Cs,Is),t=[_c.x,_c.y,_c.z],ih(t,Vr,kr,Gr,xc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new w,new w,new w,new w,new w,new w,new w,new w],bi=new w,gc=new ln,Vr=new w,kr=new w,Gr=new w,Cs=new w,Is=new w,Ks=new w,Xo=new w,xc=new w,_c=new w,$s=new w;function ih(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),u=n.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var mn=new w,yc=new Ye,W0=0,nn=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yc.fromBufferAttribute(this,t),yc.applyMatrix3(e),this.setXY(t,yc.x,yc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.array)}};var la=class extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},X0=new ln,qo=new w,sh=new w,Jn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):X0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);let t=qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(sh)),this.expandByPoint(qo.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},q0=0,hi=new nt,rh=new kt,Wr=new w,si=new ln,Yo=new ln,Rn=new w,$t=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(x0(e)?ua:la)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(si.min,Yo.min),si.expandByPoint(Rn),Rn.addVectors(si.max,Yo.max),si.expandByPoint(Rn)):(si.expandByPoint(Yo.min),si.expandByPoint(Yo.max))}si.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Rn.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(e,c),Rn.add(Wr)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let W=0;W<n.count;W++)a[W]=new w,l[W]=new w;let u=new w,h=new w,d=new w,f=new Ye,p=new Ye,x=new Ye,m=new w,g=new w;function S(W,F,X){c[W]=c[F]=c[X]=1,u.fromBufferAttribute(n,W),h.fromBufferAttribute(n,F),d.fromBufferAttribute(n,X),f.fromBufferAttribute(r,W),p.fromBufferAttribute(r,F),x.fromBufferAttribute(r,X),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(k),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(k),a[W].add(m),a[F].add(m),a[X].add(m),l[W].add(g),l[F].add(g),l[X].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let W=0,F=A.length;W<F;++W){let X=A[W],k=X.start,Q=X.count;for(let v=k,J=k+Q;v<J;v+=3)S(e.getX(v+0),e.getX(v+1),e.getX(v+2))}let b=new w,I=new w,C=new w,y=new w;function T(W){C.fromBufferAttribute(s,W),y.copy(C);let F=a[W];b.copy(F),b.sub(C.multiplyScalar(C.dot(F))).normalize(),I.crossVectors(y,F);let k=I.dot(l[W])<0?-1:1;o.setXYZW(W,b.x,b.y,b.z,k)}for(let W=0,F=n.count;W<F;++W)c[W]&&T(W);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new w,r=new w,o=new w,a=new w,l=new w,c=new w,u=new w,h=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new nn(d,u,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yh,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new w,Ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?nu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.data.array)}},oh=new w,Y0=new w,j0=new ft,wi=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=oh.subVectors(n,t).cross(Y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||j0.getNormalMatrix(e),s=this.coplanarPoint(oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Z0=0,Fn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=go,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ch,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kc,this.stencilZFail=kc,this.stencilZPass=kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},On=class extends Fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xr,jo=new w,qr=new w,Yr=new w,jr=new Ye,Zo=new Ye,dm=new nt,vc=new w,Jo=new w,Mc=new w,Jf=new Ye,ah=new Ye,Kf=new Ye,Yn=class extends kt{constructor(e=new On){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new $t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cr(t,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new Ds(n,3,0,!1)),Xr.setAttribute("uv",new Ds(n,2,3,!1))}this.geometry=Xr,this.material=e,this.center=new Ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),dm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ec(vc.set(-.5,-.5,0),Yr,o,qr,s,r),Ec(Jo.set(.5,-.5,0),Yr,o,qr,s,r),Ec(Mc.set(.5,.5,0),Yr,o,qr,s,r),Jf.set(0,0),ah.set(1,0),Kf.set(1,1);let a=e.ray.intersectTriangle(vc,Jo,Mc,!1,jo);if(a===null&&(Ec(Jo.set(-.5,.5,0),Yr,o,qr,s,r),ah.set(0,1),a=e.ray.intersectTriangle(vc,Mc,Jo,!1,jo),a===null))return;let l=e.ray.origin.distanceTo(jo);l<e.near||l>e.far||t.push({distance:l,point:jo.clone(),uv:as.getInterpolation(jo,vc,Jo,Mc,Jf,ah,Kf,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ec(i,e,t,n,s,r){jr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Zo.x=r*jr.x-s*jr.y,Zo.y=s*jr.x+r*jr.y):Zo.copy(jr),i.copy(e),i.x+=Zo.x,i.y+=Zo.y,i.applyMatrix4(dm)}var rs=new w,ch=new w,Sc=new w,bc=new w,Ns=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ch.copy(e).add(t).multiplyScalar(.5),Sc.copy(t).sub(e).normalize(),bc.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sc),a=bc.dot(this.direction),l=-bc.dot(Sc),c=bc.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ch).addScaledVector(Sc,d),f}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,S=n.y-o.y,A=n.z-o.z,b=Math.abs(l),I=Math.abs(c),C=Math.abs(u),y,T,W,F,X,k,Q,v,J,$,G,ae;if(b>=I&&b>=C?(W=l,k=h,J=p,ae=g,l>=0?(y=c,T=u,F=d,X=f,Q=x,v=m,$=S,G=A):(y=u,T=c,F=f,X=d,Q=m,v=x,$=A,G=S)):I>=C?(W=c,k=d,J=x,ae=S,c>=0?(y=u,T=l,F=f,X=h,Q=m,v=p,$=A,G=g):(y=l,T=u,F=h,X=f,Q=p,v=m,$=g,G=A)):(W=u,k=f,J=m,ae=A,u>=0?(y=l,T=c,F=h,X=d,Q=p,v=x,$=g,G=S):(y=c,T=l,F=d,X=h,Q=x,v=p,$=S,G=g)),W===0)return null;let D=y/W,ee=T/W,te=1/W,P=F-D*k,he=X-ee*k,K=Q-D*J,me=v-ee*J,ge=$-D*ae,ie=G-ee*ae,ue=ge*me-ie*K,fe=P*ie-he*ge,we=K*he-me*P;if(s){if(ue<0||fe<0||we<0)return null}else if((ue<0||fe<0||we<0)&&(ue>0||fe>0||we>0))return null;let Te=ue+fe+we;if(Te===0)return null;let Ve=te*(ue*k+fe*J+we*ae);return(Te>0?Ve<0:Ve>0)?null:this.at(Ve/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$f=new nt,Qs=new Ns,wc=new Jn,Qf=new w,Tc=new w,Ac=new w,Rc=new w,lh=new w,Cc=new w,ep=new w,Ic=new w,ye=class extends kt{constructor(e=new $t,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Cc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(lh.fromBufferAttribute(h,e),o?Cc.addScaledVector(lh,u):Cc.addScaledVector(lh.sub(t),u))}t.add(Cc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(wc.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(wc,Qf)===null||Qs.origin.distanceToSquared(Qf)>(e.far-e.near)**2))&&($f.copy(r).invert(),Qs.copy(e.ray).applyMatrix4($f),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,I=A;b<I;b+=3){let C=a.getX(b),y=a.getX(b+1),T=a.getX(b+2);s=Pc(this,g,e,n,c,u,h,C,y,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let S=a.getX(m),A=a.getX(m+1),b=a.getX(m+2);s=Pc(this,o,e,n,c,u,h,S,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,I=A;b<I;b+=3){let C=b,y=b+1,T=b+2;s=Pc(this,g,e,n,c,u,h,C,y,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let S=m,A=m+1,b=m+2;s=Pc(this,o,e,n,c,u,h,S,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function J0(i,e,t,n,s,r,o,a){let l;if(e.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Gi,a),l===null)return null;Ic.copy(a),Ic.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ic);return c<t.near||c>t.far?null:{distance:c,point:Ic.clone(),object:i}}function Pc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Tc),i.getVertexPosition(l,Ac),i.getVertexPosition(c,Rc);let u=J0(i,e,t,n,Tc,Ac,Rc,ep);if(u){let h=new w;as.getBarycoord(ep,Tc,Ac,Rc,h),s&&(u.uv=as.getInterpolatedAttribute(s,a,l,c,h,new Ye)),r&&(u.uv1=as.getInterpolatedAttribute(r,a,l,c,h,new Ye)),o&&(u.normal=as.getInterpolatedAttribute(o,a,l,c,h,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new w,materialIndex:0};as.getNormal(Tc,Ac,Rc,d.normal),u.face=d,u.barycoord=h}return u}var Ko=new Vt,tp=new Vt,np=new Vt,K0=new Vt,ip=new nt,Lc=new w,uh=new Jn,sp=new nt,hh=new Ns,ha=class extends ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mh,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lc),this.boundingBox.expandByPoint(Lc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lc),this.boundingSphere.expandByPoint(Lc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uh.copy(this.boundingSphere),uh.applyMatrix4(s),e.ray.intersectsSphere(uh)!==!1&&(sp.copy(s).invert(),hh.copy(e.ray).applyMatrix4(sp),!(this.boundingBox!==null&&hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;tp.fromBufferAttribute(s.attributes.skinIndex,e),np.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ko.copy(t),t.set(0,0,0,0)):(Ko.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ko.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=np.getComponent(r);if(o!==0){let a=tp.getComponent(r);ip.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(K0.copy(Ko).applyMatrix4(ip),o)}}return t.isVector4&&(t.w=Ko.w),t.applyMatrix4(this.bindMatrixInverse)}},lo=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},uo=class extends yn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=dn,u=dn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rp=new nt,$0=new nt,da=class i{constructor(e=[],t=[]){this.uuid=Xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:$0;rp.multiplyMatrices(a,t[r]),rp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new uo(t,e,e,mi,ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ze("Skeleton: No bone found with UUID:",r),o=new lo),this.bones.push(o),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},us=class extends nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zr=new nt,op=new nt,Dc=[],ap=new ln,Q0=new nt,$o=new ye,Qo=new Jn,Bn=class extends ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),ap.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),Qo.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(Qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(n),e.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),op.multiplyMatrices(n,Zr),$o.matrixWorld=op,$o.raycast(e,Dc);for(let o=0,a=Dc.length;o<a;o++){let l=Dc[o];l.instanceId=r,l.object=this,t.push(l)}Dc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,Ml,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},er=new Jn,ex=new Ye(.5,.5),Nc=new w,Us=class{constructor(e=new wi,t=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],S=r[12],A=r[13],b=r[14],I=r[15];if(s[0].setComponents(c-o,f-u,g-p,I-S).normalize(),s[1].setComponents(c+o,f+u,g+p,I+S).normalize(),s[2].setComponents(c+a,f+h,g+x,I+A).normalize(),s[3].setComponents(c-a,f-h,g-x,I-A).normalize(),n)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,g-m,I-b).normalize();else if(s[4].setComponents(c-l,f-d,g-m,I-b).normalize(),t===fi)s[5].setComponents(c+l,f+d,g+m,I+b).normalize();else if(t===no)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=ex.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Nc.x=s.normal.x>0?e.max.x:e.min.x,Nc.y=s.normal.y>0?e.max.y:e.min.y,Nc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new nt,Qc=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fs=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},el=new w,tl=new w,lp=new nt,ea=new Ns,Uc=new Jn,dh=new w,up=new w,lr=class extends kt{constructor(e=new $t,t=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)el.fromBufferAttribute(t,s-1),tl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=el.distanceTo(tl);e.setAttribute("lineDistance",new Bt(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(s),Uc.radius+=r,e.ray.intersectsSphere(Uc)===!1)return;lp.copy(s).invert(),ea.copy(e.ray).applyMatrix4(lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),S=u.getX(x+1),A=Fc(this,e,ea,l,g,S,x);A&&t.push(A)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=Fc(this,e,ea,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=Fc(this,e,ea,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Fc(this,e,ea,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(el.fromBufferAttribute(a,s),tl.fromBufferAttribute(a,r),t.distanceSqToSegment(el,tl,dh,up)>n)return;dh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(dh);if(!(c<e.near||c>e.far))return{distance:c,point:up.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var hp=new w,dp=new w,ur=class extends lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hp.fromBufferAttribute(t,s),dp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hp.distanceTo(dp);e.setAttribute("lineDistance",new Bt(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fa=class extends lr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Hi=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fp=new nt,xh=new Ns,Oc=new Jn,Bc=new w,hs=class extends kt{constructor(e=new $t,t=new Hi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(s),Oc.radius+=r,e.ray.intersectsSphere(Oc)===!1)return;fp.copy(s).invert(),xh.copy(e.ray).applyMatrix4(fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Bc.fromBufferAttribute(h,m),pp(Bc,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Bc.fromBufferAttribute(h,p),pp(Bc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pp(i,e,t,n,s,r,o){let a=xh.distanceSqToPoint(i);if(a<t){let l=new w;xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pa=class extends yn{constructor(e=[],t=_r,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vn=class extends yn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends yn{constructor(e,t,n=Ai,s,r,o,a=dn,l=dn,c,u=ls,h=1){if(u!==ls&&u!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ma=class extends ds{constructor(e,t=Ai,n=_r,s,r,o=dn,a=dn,l,c=ls){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ga=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qe=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2));function p(x,m,g,S,A,b,I,C,y,T,W){let F=b/y,X=I/T,k=b/2,Q=I/2,v=C/2,J=y+1,$=T+1,G=0,ae=0,D=new w;for(let ee=0;ee<$;ee++){let te=ee*X-Q;for(let P=0;P<J;P++){let he=P*F-k;D[x]=he*S,D[m]=te*A,D[g]=v,c.push(D.x,D.y,D.z),D[x]=0,D[m]=0,D[g]=C>0?1:-1,u.push(D.x,D.y,D.z),h.push(P/y),h.push(1-ee/T),G+=1}}for(let ee=0;ee<T;ee++)for(let te=0;te<y;te++){let P=d+te+J*ee,he=d+te+J*(ee+1),K=d+(te+1)+J*(ee+1),me=d+(te+1)+J*ee;l.push(P,he,me),l.push(he,K,me),ae+=6}a.addGroup(f,ae,W),f+=ae,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var oi=class i extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new w,u=new Ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ft=class i extends $t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],m=n/2,g=0;S(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function S(){let b=new w,I=new w,C=0,y=(t-e)/n;for(let T=0;T<=r;T++){let W=[],F=T/r,X=F*(t-e)+e;for(let k=0;k<=s;k++){let Q=k/s,v=Q*l+a,J=Math.sin(v),$=Math.cos(v);I.x=X*J,I.y=-F*n+m,I.z=X*$,h.push(I.x,I.y,I.z),b.set(J,y,$).normalize(),d.push(b.x,b.y,b.z),f.push(Q,1-F),W.push(p++)}x.push(W)}for(let T=0;T<s;T++)for(let W=0;W<r;W++){let F=x[W][T],X=x[W+1][T],k=x[W+1][T+1],Q=x[W][T+1];(e>0||W!==0)&&(u.push(F,X,Q),C+=3),(t>0||W!==r-1)&&(u.push(X,k,Q),C+=3)}c.addGroup(g,C,0),g+=C}function A(b){let I=p,C=new Ye,y=new w,T=0,W=b===!0?e:t,F=b===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,m*F,0),d.push(0,F,0),f.push(.5,.5),p++;let X=p;for(let k=0;k<=s;k++){let v=k/s*l+a,J=Math.cos(v),$=Math.sin(v);y.x=W*$,y.y=m*F,y.z=W*J,h.push(y.x,y.y,y.z),d.push(0,F,0),C.x=J*.5+.5,C.y=$*.5*F+.5,f.push(C.x,C.y),p++}for(let k=0;k<s;k++){let Q=I+k,v=X+k;b===!0?u.push(v,v+1,Q):u.push(v+1,v,Q),T+=3}c.addGroup(g,T,b===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pi=class i extends Ft{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fn=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let S=g*d-o;for(let A=0;A<c;A++){let b=A*h-r;p.push(b,-S,0),x.push(0,0,1),m.push(A/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let A=S+c*g,b=S+c*(g+1),I=S+1+c*(g+1),C=S+1+c*g;f.push(A,b,C),f.push(b,I,C)}this.setIndex(f),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var sn=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new w,d=new w,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let S=[],A=g/n,b=o+A*a,I=e*Math.cos(b),C=Math.sqrt(e*e-I*I),y=0;g===0&&o===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let W=T/t,F=s+W*r;h.x=-C*Math.cos(F),h.y=I,h.z=C*Math.sin(F),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(W+y,1-A),S.push(c++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let A=u[g][S+1],b=u[g][S],I=u[g+1][S],C=u[g+1][S+1];(g!==0||o>0)&&f.push(A,b,C),(g!==n-1||l<Math.PI)&&f.push(b,I,C)}this.setIndex(f),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hr=class i extends $t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new w,f=new w,p=new w;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let S=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(S),f.y=(e+t*Math.cos(m))*Math.sin(S),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,S=(s+1)*(x-1)+m-1,A=(s+1)*(x-1)+m,b=(s+1)*x+m;l.push(g,S,b),l.push(S,A,b)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(mp(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(mp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zn(i){let e={};for(let t=0;t<i.length;t++){let n=Mr(i[t]);for(let s in n)e[s]=n[s]}return e}function mp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var fm={clone:Mr,merge:zn},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=tx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new w().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nl=class extends zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pt=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jn=class extends pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zn=class extends Fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},il=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function sx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function gp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function rx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends Vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tr,endingEnd:tr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nr:r=e,a=2*t-n;break;case sa:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nr:o=e,l=2*n-t;break;case sa:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,A=(-1-f)*m+(1.5+f)*x+.5*p,b=f*m-f*x;for(let I=0;I!==a;++I)r[I]=g*o[u+I]+S*o[c+I]+A*o[l+I]+b*o[h+I];return r}},xa=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},ol=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends Vi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,S=h[g],A=h[g+1],b=e*d+p*2,I=u[b],C=u[b+1],y=ax(n,t,S,I,s);r[p]=pm(y,x,A,C,m)}return r}};function pm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ox(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ax(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=pm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ox(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ta(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case rr:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break;case gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return Vc;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ta(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ta(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ct("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _p(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=rr;var fs=class extends Kn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=sr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="color";var ps=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};ps.prototype.ValueTypeName="number";var cl=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)dt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ms=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};ms.prototype.ValueTypeName="quaternion";ms.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Kn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=sr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Os.prototype.ValueTypeName="vector";var dr=class{constructor(e="",t=-1,n=[],s=tu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(lx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=sx(l);l=gp(l,1,u),c=gp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ps(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function cx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ps;case"vector":case"vector2":case"vector3":case"vector4":return Os;case"color":return _a;case"quaternion":return ms;case"bool":case"boolean":return fs;case"string":return gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function lx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=cx(i.type);if(i.times===void 0){let n=[],s=[];rx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ta(i.settings)&&(t.settings={inTangents:Ls(i.settings.inTangents,Float32Array),outTangents:Ls(i.settings.outTangents,Float32Array)}),t}var Oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(yp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!yp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function yp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ll=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new ll,ki=class{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var os={},_h=class extends Error{constructor(e,t){super(e),this.response=t}},ho=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Oi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(os[e]!==void 0){os[e].push({onLoad:t,onProgress:n,onError:s});return}os[e]=[],os[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=os[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){S();function S(){h.read().then(({done:A,value:b})=>{if(A)g.close();else{x+=b.byteLength;let I=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let C=0,y=u.length;C<y;C++){let T=u[C];T.onProgress&&T.onProgress(I)}g.enqueue(b),S()}},A=>{g.error(A)})}}});return new Response(m)}else throw new _h(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Oi.add(`file:${e}`,c);let u=os[e];delete os[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=os[e];if(u===void 0)throw this.manager.itemError(e),c;delete os[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Jr=new WeakMap,ul=class extends ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Jr.get(o);h===void 0&&(h=[],Jr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=so("img");function l(){u(),t&&t(this);let h=Jr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Jr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Oi.remove(`image:${e}`);let d=Jr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Jr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ya=class extends ki{constructor(e){super(e)}load(e,t,n,s){let r=new yn,o=new ul(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},fr=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},va=class extends fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fh=new nt,vp=new w,Mp=new w,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(vp),Mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===no||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hc=new w,zc=new dt,Fi=new w,Ma=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hc,zc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,zc,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Hc,zc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,zc,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new w,Ep=new Ye,Sp=new Ye,xn=class extends Ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,Ep,Sp),t.subVectors(Sp,Ep)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yh=class extends fo{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=or*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},pr=class extends fr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vh=class extends fo{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},xs=class extends fr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},mr=class extends Ma{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mh=class extends fo{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ph=new WeakMap,Ea=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{ph.has(o)===!0?(s&&s(ph.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Oi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ph.set(l,c),Oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Kr=-90,$r=1,po=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Kr,$r,e,t);s.layers=this.layers,this.add(s);let r=new xn(Kr,$r,e,t);r.layers=this.layers,this.add(r);let o=new xn(Kr,$r,e,t);o.layers=this.layers,this.add(o);let a=new xn(Kr,$r,e,t);a.layers=this.layers,this.add(a);let l=new xn(Kr,$r,e,t);l.layers=this.layers,this.add(l);let c=new xn(Kr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hl=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){dt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;dt.multiplyQuaternionsFlat(e,o,e,t,e,n),dt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},ed="\\[\\]\\.:\\/",ux=new RegExp("["+ed+"]","g"),td="[^"+ed+"]",hx="[^"+ed.replace("\\.","")+"]",dx=/((?:WC+[\/:])*)/.source.replace("WC",td),fx=/(WCOD+)?/.source.replace("WCOD",hx),px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),gx=new RegExp("^"+dx+fx+px+mx+"$"),xx=["material","materials","bones","map"],Eh=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ux,"")}static parseTrackName(e){let t=gx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Eh;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:tr,endingEnd:tr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Jp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case $p:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case tu:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Kp;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===zs){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=nr,s.endingEnd=nr):(e?s.endingStart=this.zeroSlopeAtStart?nr:tr:s.endingStart=sa,t?s.endingEnd=this.zeroSlopeAtEnd?nr:tr:s.endingEnd=sa)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},_x=new Float32Array(1),ys=class extends Ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,p=u[f];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;p=new dl(Yt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new xa(new Float32Array(2),new Float32Array(2),1,_x),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?dr.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=tu),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new fl(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?dr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var bp=new nt,Sa=class{constructor(e,t,n=0,s=1/0){this.ray=new Ns(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(e,t=!0,n=[]){return Sh(e,this,n,t),n.sort(wp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Sh(e[s],this,n,t);return n.sort(wp),n}};function wp(i,e){return i.distance-e.distance}function Sh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Sh(r[o],e,t,!0)}}var ba=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ze("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var bh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function nd(i,e,t,n){let s=yx(n);switch(t){case Vh:return i*e;case Ml:return i*e/s.components*s.byteLength;case El:return i*e/s.components*s.byteLength;case Hs:return i*e*2/s.components*s.byteLength;case Sl:return i*e*2/s.components*s.byteLength;case kh:return i*e*3/s.components*s.byteLength;case mi:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Rl:return Math.max(i,16)*Math.max(e,8)/4;case wl:case Al:return Math.max(i,8)*Math.max(e,8)/2;case Cl:case Il:case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Pa:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case La:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yx(i){switch(i){case Qn:case Oh:return{byteLength:1,components:1};case yo:case Bh:case Ri:return{byteLength:2,components:1};case yl:case vl:return{byteLength:2,components:4};case Ai:case _l:case ai:return{byteLength:4,components:1};case Hh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Om(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sx=`#ifdef USE_ALPHAHASH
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
#endif`,bx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ix=`#ifdef USE_BATCHING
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
#endif`,Px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ux=`#ifdef USE_IRIDESCENCE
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
#endif`,Fx=`#ifdef USE_BUMPMAP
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xx=`#define PI 3.141592653589793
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
} // validated`,qx=`vec3 transformedNormal = objectNormal;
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
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qx=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,l_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,f_=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,p_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,__=`PhysicalMaterial material;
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
#endif`,y_=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,v_=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,M_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P_=`#if defined( USE_POINTS_UV )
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
#endif`,L_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U_=`#if defined( USE_MORPHCOLORS )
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
#endif`,F_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`#ifdef USE_MORPHTARGETS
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
#endif`,B_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W_=`#ifdef USE_NORMALMAP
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
#endif`,X_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oy=`float getShadowMask() {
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
}`,ay=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,My=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ey=`uniform sampler2D t2D;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`#include <common>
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
}`,Ry=`#if DEPTH_PACKING == 3200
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
}`,Cy=`#define DISTANCE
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
}`,Iy=`#define DISTANCE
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`uniform float scale;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Oy=`#define LAMBERT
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
}`,By=`#define LAMBERT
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
}`,Hy=`#define MATCAP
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
}`,zy=`#define MATCAP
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
}`,Vy=`#define NORMAL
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
}`,ky=`#define NORMAL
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
}`,Gy=`#define PHONG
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
}`,Wy=`#define PHONG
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
}`,Xy=`#define STANDARD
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
}`,qy=`#define STANDARD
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
}`,Yy=`#define TOON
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
}`,jy=`#define TOON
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
}`,Zy=`uniform float size;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,$y=`uniform vec3 color;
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
}`,Qy=`uniform float rotation;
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
}`,ev=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:Ex,alphahash_pars_fragment:Sx,alphamap_fragment:bx,alphamap_pars_fragment:wx,alphatest_fragment:Tx,alphatest_pars_fragment:Ax,aomap_fragment:Rx,aomap_pars_fragment:Cx,batching_pars_vertex:Ix,batching_vertex:Px,begin_vertex:Lx,beginnormal_vertex:Dx,bsdfs:Nx,iridescence_fragment:Ux,bumpmap_pars_fragment:Fx,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:Bx,clipping_planes_pars_vertex:Hx,clipping_planes_vertex:zx,color_fragment:Vx,color_pars_fragment:kx,color_pars_vertex:Gx,color_vertex:Wx,common:Xx,defaultnormal_vertex:qx,displacementmap_pars_vertex:Yx,displacementmap_vertex:jx,emissivemap_fragment:Zx,emissivemap_pars_fragment:Jx,colorspace_fragment:Kx,colorspace_pars_fragment:$x,envmap_fragment:Qx,envmap_common_pars_fragment:e_,envmap_pars_fragment:t_,envmap_pars_vertex:n_,envmap_physical_pars_fragment:f_,envmap_vertex:i_,fog_vertex:s_,fog_pars_vertex:r_,fog_fragment:o_,fog_pars_fragment:a_,gradientmap_pars_fragment:c_,lightmap_pars_fragment:l_,lights_lambert_fragment:u_,lights_lambert_pars_fragment:h_,lights_pars_begin:d_,lights_toon_fragment:p_,lights_toon_pars_fragment:m_,lights_phong_fragment:g_,lights_phong_pars_fragment:x_,lights_physical_fragment:__,lights_physical_pars_fragment:y_,lights_fragment_begin:v_,lights_fragment_maps:M_,lights_fragment_end:E_,lightprobes_pars_fragment:S_,logdepthbuf_fragment:b_,logdepthbuf_pars_fragment:w_,logdepthbuf_pars_vertex:T_,logdepthbuf_vertex:A_,map_fragment:R_,map_pars_fragment:C_,map_particle_fragment:I_,map_particle_pars_fragment:P_,metalnessmap_fragment:L_,metalnessmap_pars_fragment:D_,morphinstance_vertex:N_,morphcolor_vertex:U_,morphnormal_vertex:F_,morphtarget_pars_vertex:O_,morphtarget_vertex:B_,normal_fragment_begin:H_,normal_fragment_maps:z_,normal_pars_fragment:V_,normal_pars_vertex:k_,normal_vertex:G_,normalmap_pars_fragment:W_,clearcoat_normal_fragment_begin:X_,clearcoat_normal_fragment_maps:q_,clearcoat_pars_fragment:Y_,iridescence_pars_fragment:j_,opaque_fragment:Z_,packing:J_,premultiplied_alpha_fragment:K_,project_vertex:$_,dithering_fragment:Q_,dithering_pars_fragment:ey,roughnessmap_fragment:ty,roughnessmap_pars_fragment:ny,shadowmap_pars_fragment:iy,shadowmap_pars_vertex:sy,shadowmap_vertex:ry,shadowmask_pars_fragment:oy,skinbase_vertex:ay,skinning_pars_vertex:cy,skinning_vertex:ly,skinnormal_vertex:uy,specularmap_fragment:hy,specularmap_pars_fragment:dy,tonemapping_fragment:fy,tonemapping_pars_fragment:py,transmission_fragment:my,transmission_pars_fragment:gy,uv_pars_fragment:xy,uv_pars_vertex:_y,uv_vertex:yy,worldpos_vertex:vy,background_vert:My,background_frag:Ey,backgroundCube_vert:Sy,backgroundCube_frag:by,cube_vert:wy,cube_frag:Ty,depth_vert:Ay,depth_frag:Ry,distance_vert:Cy,distance_frag:Iy,equirect_vert:Py,equirect_frag:Ly,linedashed_vert:Dy,linedashed_frag:Ny,meshbasic_vert:Uy,meshbasic_frag:Fy,meshlambert_vert:Oy,meshlambert_frag:By,meshmatcap_vert:Hy,meshmatcap_frag:zy,meshnormal_vert:Vy,meshnormal_frag:ky,meshphong_vert:Gy,meshphong_frag:Wy,meshphysical_vert:Xy,meshphysical_frag:qy,meshtoon_vert:Yy,meshtoon_frag:jy,points_vert:Zy,points_frag:Jy,shadow_vert:Ky,shadow_frag:$y,sprite_vert:Qy,sprite_frag:ev},Ue={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Yi={basic:{uniforms:zn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:zn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:zn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:zn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:zn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new He(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:zn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:zn([Ue.points,Ue.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:zn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:zn([Ue.common,Ue.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:zn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:zn([Ue.sprite,Ue.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:zn([Ue.common,Ue.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:zn([Ue.lights,Ue.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Yi.physical={uniforms:zn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var su={r:0,b:0,g:0},tv=new nt,Bm=new ft;Bm.set(-1,0,0,0,1,0,0,0,1);function nv(i,e,t,n,s,r){let o=new He(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){let b=S.backgroundBlurriness>0;A=e.get(A,b)}return A}function p(S){let A=!1,b=f(S);b===null?m(o,a):b&&b.isColor&&(m(b,1),A=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,A){let b=f(A);b&&b.isCubeTexture?(c===void 0&&(c=new ye(new qe(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:Mr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bm),c.material.toneMapped=Et.getTransfer(b.colorSpace)!==Ot,(u!==b||h!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ye(new fn(2,2),new zi({name:"BackgroundMaterial",uniforms:Mr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Et.getTransfer(b.colorSpace)!==Ot,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,A){S.getRGB(su,Qh(i)),t.buffers.color.setClear(su.r,su.g,su.b,A,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,A=1){o.set(S),a=A,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,m(o,a)},render:p,addToRenderList:x,dispose:g}}function iv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(X,k,Q,v,J){let $=!1,G=h(X,v,Q,k);r!==G&&(r=G,c(r.object)),$=f(X,v,Q,J),$&&p(X,v,Q,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,b(X,k,Q,v),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return i.createVertexArray()}function c(X){return i.bindVertexArray(X)}function u(X){return i.deleteVertexArray(X)}function h(X,k,Q,v){let J=v.wireframe===!0,$=n[k.id];$===void 0&&($={},n[k.id]=$);let G=X.isInstancedMesh===!0?X.id:0,ae=$[G];ae===void 0&&(ae={},$[G]=ae);let D=ae[Q.id];D===void 0&&(D={},ae[Q.id]=D);let ee=D[J];return ee===void 0&&(ee=d(l()),D[J]=ee),ee}function d(X){let k=[],Q=[],v=[];for(let J=0;J<t;J++)k[J]=0,Q[J]=0,v[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:Q,attributeDivisors:v,object:X,attributes:{},index:null}}function f(X,k,Q,v){let J=r.attributes,$=k.attributes,G=0,ae=Q.getAttributes();for(let D in ae)if(ae[D].location>=0){let te=J[D],P=$[D];if(P===void 0&&(D==="instanceMatrix"&&X.instanceMatrix&&(P=X.instanceMatrix),D==="instanceColor"&&X.instanceColor&&(P=X.instanceColor)),te===void 0||te.attribute!==P||P&&te.data!==P.data)return!0;G++}return r.attributesNum!==G||r.index!==v}function p(X,k,Q,v){let J={},$=k.attributes,G=0,ae=Q.getAttributes();for(let D in ae)if(ae[D].location>=0){let te=$[D];te===void 0&&(D==="instanceMatrix"&&X.instanceMatrix&&(te=X.instanceMatrix),D==="instanceColor"&&X.instanceColor&&(te=X.instanceColor));let P={};P.attribute=te,te&&te.data&&(P.data=te.data),J[D]=P,G++}r.attributes=J,r.attributesNum=G,r.index=v}function x(){let X=r.newAttributes;for(let k=0,Q=X.length;k<Q;k++)X[k]=0}function m(X){g(X,0)}function g(X,k){let Q=r.newAttributes,v=r.enabledAttributes,J=r.attributeDivisors;Q[X]=1,v[X]===0&&(i.enableVertexAttribArray(X),v[X]=1),J[X]!==k&&(i.vertexAttribDivisor(X,k),J[X]=k)}function S(){let X=r.newAttributes,k=r.enabledAttributes;for(let Q=0,v=k.length;Q<v;Q++)k[Q]!==X[Q]&&(i.disableVertexAttribArray(Q),k[Q]=0)}function A(X,k,Q,v,J,$,G){G===!0?i.vertexAttribIPointer(X,k,Q,J,$):i.vertexAttribPointer(X,k,Q,v,J,$)}function b(X,k,Q,v){x();let J=v.attributes,$=Q.getAttributes(),G=k.defaultAttributeValues;for(let ae in $){let D=$[ae];if(D.location>=0){let ee=J[ae];if(ee===void 0&&(ae==="instanceMatrix"&&X.instanceMatrix&&(ee=X.instanceMatrix),ae==="instanceColor"&&X.instanceColor&&(ee=X.instanceColor)),ee!==void 0){let te=ee.normalized,P=ee.itemSize,he=e.get(ee);if(he===void 0)continue;let K=he.buffer,me=he.type,ge=he.bytesPerElement,ie=me===i.INT||me===i.UNSIGNED_INT||ee.gpuType===_l;if(ee.isInterleavedBufferAttribute){let ue=ee.data,fe=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,we=ee.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Te=0;Te<D.locationSize;Te++)g(D.location+Te,ue.meshPerAttribute);X.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Te=0;Te<D.locationSize;Te++)m(D.location+Te);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Te=0;Te<D.locationSize;Te++)A(D.location+Te,P/D.locationSize,me,te,fe*ge,(we+P/D.locationSize*Te)*ge,ie)}else{if(ee.isInstancedBufferAttribute){for(let ue=0;ue<D.locationSize;ue++)g(D.location+ue,ee.meshPerAttribute);X.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ue=0;ue<D.locationSize;ue++)m(D.location+ue);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ue=0;ue<D.locationSize;ue++)A(D.location+ue,P/D.locationSize,me,te,P*ge,P/D.locationSize*ue*ge,ie)}}else if(G!==void 0){let te=G[ae];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(D.location,te);break;case 3:i.vertexAttrib3fv(D.location,te);break;case 4:i.vertexAttrib4fv(D.location,te);break;default:i.vertexAttrib1fv(D.location,te)}}}}S()}function I(){W();for(let X in n){let k=n[X];for(let Q in k){let v=k[Q];for(let J in v){let $=v[J];for(let G in $)u($[G].object),delete $[G];delete v[J]}}delete n[X]}}function C(X){if(n[X.id]===void 0)return;let k=n[X.id];for(let Q in k){let v=k[Q];for(let J in v){let $=v[J];for(let G in $)u($[G].object),delete $[G];delete v[J]}}delete n[X.id]}function y(X){for(let k in n){let Q=n[k];for(let v in Q){let J=Q[v];if(J[X.id]===void 0)continue;let $=J[X.id];for(let G in $)u($[G].object),delete $[G];delete J[X.id]}}}function T(X){for(let k in n){let Q=n[k],v=X.isInstancedMesh===!0?X.id:0,J=Q[v];if(J!==void 0){for(let $ in J){let G=J[$];for(let ae in G)u(G[ae].object),delete G[ae];delete J[$]}delete Q[v],Object.keys(Q).length===0&&delete n[k]}}}function W(){F(),o=!0,r!==s&&(r=s,c(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:W,resetDefaultState:F,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function sv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function rv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==mi&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let T=y===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Qn&&y!==ai&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:b,maxSamples:I,samples:C}}function ov(i){let e=this,t=null,n=0,s=!1,r=!1,o=new wi,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,A=S*4,b=g.clippingState||null;l.value=b,b=u(p,d,A,f);for(let I=0;I!==A;++I)b[I]=t[I];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,b=f;A!==x;++A,b+=4)o.copy(h[A]).applyMatrix4(S,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Ba=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qe(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:gr});r.uniforms.tEquirect.value=t;let o=new ye(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=_n),new po(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},gm=256,av=3,cv=20,Hm=256,zm=16,lv=3,uv=new w,hv=new He,Eo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new po(1,10,null),this._boxMesh=new ye(new qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=uv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(hv));let m=new po(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gm,Jh(e))}_fromTexture(e,t){e.mapping===_r||e.mapping===xo?this._setSize(e.image.length===0?gm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xm(e,!1,!1),n=Math.log2(e)-av;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_r||e.mapping===xo?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_m()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dv(),this._integrationMaterial=fv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-lv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Hm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function xm(i,e,t){return new Ba(i,{minFilter:$n,generateMipmaps:e,type:Ri,colorSpace:Xn,depthBuffer:t})}function Ha(i,e,t){return new zi({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:Mn,blending:gr,depthTest:!1,depthWrite:!1})}function dv(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hm}u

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
	`)}function fv(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zm}},`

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
	`)}function pv(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cv}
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
	`)}function _m(){return Ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ym(){return Ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ml||f===gl)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ba(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ml||f===gl,x=f===_r||f===xo;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Eo(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return p&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new Eo(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===ml?d.mapping=_r:f===gl&&(d.mapping=xo),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function gv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ir("WebGLRenderer: "+n+" extension not supported."),s}}}function xv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=x!==null?x.array.length:m.array.length/3-1,A=m.count>=65535?ua:la,b=new A(Math.ceil(S/3)*6,1),I=b.array;if(x!==null){let y=x.array;g=x.version;for(let T=0,W=0;T<S;T+=3){let F=y[T+0],X=y[T+1],k=y[T+2];I[W++]=F,I[W++]=X,I[W++]=X,I[W++]=k,I[W++]=k,I[W++]=F}}else{g=m.version;for(let y=0,T=0;y<S;y+=3){let W=y+0,F=y+1,X=y+2;I[T++]=W,I[T++]=F,I[T++]=F,I[T++]=X,I[T++]=X,I[T++]=W}}b.version=g;let C=r.get(p);C&&e.remove(C),r.set(p,b)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function _v(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vv(i,e,t){let n=new WeakMap,s=new Vt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let W=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",W)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let b=a.attributes.position.count*A,I=1;b>e.maxTextureSize&&(I=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let C=new Float32Array(b*I*4*h),y=new aa(C,b,I,h);y.type=ai,y.needsUpdate=!0;let T=A*4;for(let F=0;F<h;F++){let X=m[F],k=g[F],Q=S[F],v=b*I*4*F;for(let J=0;J<X.count;J++){let $=J*T;f===!0&&(s.fromBufferAttribute(X,J),C[v+$+0]=s.x,C[v+$+1]=s.y,C[v+$+2]=s.z,C[v+$+3]=0),p===!0&&(s.fromBufferAttribute(k,J),C[v+$+4]=s.x,C[v+$+5]=s.y,C[v+$+6]=s.z,C[v+$+7]=0),x===!0&&(s.fromBufferAttribute(Q,J),C[v+$+8]=s.x,C[v+$+9]=s.y,C[v+$+10]=s.z,C[v+$+11]=Q.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new Ye(b,I)},n.set(a,d),a.addEventListener("dispose",W)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Mv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Ev={[Ih]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function Sv(i,e,t,n,s,r){let o=new ri(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new $t;u.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let h=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ye(u,h),f=new mr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,S=null,A=[],b=!1;this.setSize=function(I,C){o.setSize(I,C),a!==null&&a.setSize(I,C),l!==null&&l.setSize(I,C);for(let y=0;y<A.length;y++){let T=A[y];T.setSize&&T.setSize(I,C)}},this.setEffects=function(I){A=I,b=A.length>0&&A[0].isRenderPass===!0;let C=o.width,y=o.height;A.length>0&&a===null&&(a=new ri(C,y,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new ri(C,y,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&A.some(W=>W.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new ds(C,y),r===!0&&(c.format=vs,c.type=vr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let W=0;W<A.length;W++){let F=A[W];F.setSize&&F.setSize(C,y),T&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(I,C){if(m||I.toneMapping===Wi&&A.length===0)return!1;if(S=C,C!==null){let y=C.width,T=C.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return b===!1&&I.setRenderTarget(o),g=I.toneMapping,I.toneMapping=Wi,!0},this.hasRenderPass=function(){return b},this.end=function(I,C){I.toneMapping=g,m=!0;let y=o,T=a;for(let W=0;W<A.length;W++){let F=A[W];F.enabled!==!1&&(F.render(I,T,y,C),F.needsSwap!==!1&&(y=T,T=T===a?l:a))}if(p!==I.outputColorSpace||x!==I.toneMapping){p=I.outputColorSpace,x=I.toneMapping,h.defines={},Et.getTransfer(p)===Ot&&(h.defines.SRGB_TRANSFER="");let W=Ev[x];W&&(h.defines[W]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,I.setRenderTarget(S),I.render(d,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Vm=new yn,km=new ds(1,1),Gm=new ma(1),Wm=new aa,Xm=new $c,qm=new pa,vm=[],Mm=[],Em=new Float32Array(16),Sm=new Float32Array(9),bm=new Float32Array(4);function So(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vm[s];if(r===void 0&&(r=new Float32Array(s),vm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function En(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function au(i,e){let t=Mm[e];t===void 0&&(t=new Int32Array(e),Mm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(En(t,n))return;bm.set(n),i.uniformMatrix2fv(this.addr,!1,bm),Sn(t,n)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(En(t,n))return;Sm.set(n),i.uniformMatrix3fv(this.addr,!1,Sm),Sn(t,n)}}function Iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(En(t,n))return;Em.set(n),i.uniformMatrix4fv(this.addr,!1,Em),Sn(t,n)}}function Pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function Uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function cu(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function Hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cu(km):r=Vm,t.setTexture2D(e||r,s)}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xm,s)}function Vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cu(Gm):r=qm,t.setTextureCube(e||r,s)}function kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wm,s)}function Gv(i){switch(i){case 5126:return bv;case 35664:return wv;case 35665:return Tv;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Nv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return kv}}function Wv(i,e){i.uniform1fv(this.addr,e)}function Xv(i,e){let t=So(e,this.size,2);i.uniform2fv(this.addr,t)}function qv(i,e){let t=So(e,this.size,3);i.uniform3fv(this.addr,t)}function Yv(i,e){let t=So(e,this.size,4);i.uniform4fv(this.addr,t)}function jv(i,e){let t=So(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zv(i,e){let t=So(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jv(i,e){let t=So(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kv(i,e){i.uniform1iv(this.addr,e)}function $v(i,e){i.uniform2iv(this.addr,e)}function Qv(i,e){i.uniform3iv(this.addr,e)}function eM(i,e){i.uniform4iv(this.addr,e)}function tM(i,e){i.uniform1uiv(this.addr,e)}function nM(i,e){i.uniform2uiv(this.addr,e)}function iM(i,e){i.uniform3uiv(this.addr,e)}function sM(i,e){i.uniform4uiv(this.addr,e)}function rM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cu(km):o=Vm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function oM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xm,r[o])}function aM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cu(Gm):o=qm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function cM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wm,r[o])}function lM(i){switch(i){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return jv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return Kv;case 35667:case 35671:return $v;case 35668:case 35672:return Qv;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return cM}}var rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gv(t.type)}},od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lM(t.type)}},ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function wm(i,e){i.seq.push(e),i.map[e.id]=e}function uM(i,e,t){let n=i.name,s=n.length;for(id.lastIndex=0;;){let r=id.exec(n),o=id.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wm(t,c===void 0?new rd(a,i,e):new od(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new ad(a),wm(t,h)),t=h}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);uM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Tm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hM=37297,dM=0;function fM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Am=new ft;function pM(i){Et._getMatrix(Am,Et.workingColorSpace,i);let e=`mat3( ${Am.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+fM(i.getShaderSource(e),a)}else return r}function mM(i,e){let t=pM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gM={[Ih]:"Linear",[Ph]:"Reinhard",[Lh]:"Cineon",[Ta]:"ACESFilmic",[Nh]:"AgX",[Uh]:"Neutral",[Dh]:"Custom"};function xM(i,e){let t=gM[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new w;function _M(){Et.getLuminanceCoefficients(ru);let i=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function vM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function MM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Oa(i){return i!==""}function Cm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Im(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var EM=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(i){return i.replace(EM,SM)}function SM(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cd(t)}var bM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(i){return i.replace(bM,wM)}function wM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var TM={[wa]:"SHADOWMAP_TYPE_PCF",[mo]:"SHADOWMAP_TYPE_VSM"};function AM(i){return TM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RM={[xo]:"ENVMAP_MODE_REFRACTION"};function CM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":RM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var IM={[pl]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[jp]:"ENVMAP_BLENDING_ADD"};function PM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":IM[i.combine]||"ENVMAP_BLENDING_NONE"}function LM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=AM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=CM(t),h=PM(t),d=yM(t),f=vM(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(x=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?_t.tonemapping_pars_fragment:"",t.toneMapping!==Wi?xM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,mM("linearToOutputTexel",t.outputColorSpace),_M(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),o=cd(o),o=Cm(o,t),o=Im(o,t),a=cd(a),a=Cm(a,t),a=Im(a,t),o=Pm(o),a=Pm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+x+o,A=g+m+a,b=Tm(s,s.VERTEX_SHADER,S),I=Tm(s,s.FRAGMENT_SHADER,A);s.attachShader(p,b),s.attachShader(p,I),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function C(F){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(b)||"",Q=s.getShaderInfoLog(I)||"",v=X.trim(),J=k.trim(),$=Q.trim(),G=!0,ae=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,I);else{let D=Rm(s,b,"vertex"),ee=Rm(s,I,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+v+`
`+D+`
`+ee)}else v!==""?Ze("WebGLProgram: Program Info Log:",v):(J===""||$==="")&&(ae=!1);ae&&(F.diagnostics={runnable:G,programLog:v,vertexShader:{log:J,prefix:x},fragmentShader:{log:$,prefix:m}})}s.deleteShader(b),s.deleteShader(I),y=new Mo(s,p),T=MM(s,p)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(p,hM)),W},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=I,this}var DM=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ud(e),t.set(e,n)),n}},ud=class{constructor(e){this.id=DM++,this.code=e,this.usedTimes=0}};function NM(i){return i===Hs||i===Pa||i===La}function UM(i,e,t,n,s,r){let o=new ao,a=new ld,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,T,W,F,X,k){let Q=F.fog,v=X.geometry,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=e.get(y.envMap||J,$),ae=d[y.type],D=n.precision;y.precision!==null&&(D=n.getMaxPrecision(y.precision),D!==y.precision&&Ze("WebGLProgram.getParameters:",y.precision,"not supported, using",D,"instead."));let ee=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,te=ee!==void 0?ee.length:0,P=0;v.morphAttributes.position!==void 0&&(P=1),v.morphAttributes.normal!==void 0&&(P=2),v.morphAttributes.color!==void 0&&(P=3);let he,K,me,ge;if(ae){let Le=Yi[ae];he=Le.vertexShader,K=Le.fragmentShader}else{he=y.vertexShader,K=y.fragmentShader;let Le=a.getVertexShaderStage(y),Tt=a.getFragmentShaderStage(y);a.update(y,Le,Tt),me=Le.id,ge=Tt.id}let ie=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),fe=X.isInstancedMesh===!0,we=X.isBatchedMesh===!0,Te=!!y.map,Ve=!!y.matcap,De=!!G,Re=De&&G.isPMREMTexture===!0,Ie=!!y.aoMap,Fe=!!y.lightMap,at=!!y.bumpMap&&y.wireframe===!1,xe=!!y.normalMap,yt=!!y.displacementMap,ht=!!y.emissiveMap,vt=!!y.metalnessMap,Dt=!!y.roughnessMap,bt=y.anisotropy>0,Y=y.clearcoat>0,mt=y.diffuseRoughness>0,Mt=y.dispersion>0,st=y.retroreflectivity>0,Ae=y.iridescence>0,en=y.sheen>0,Ke=y.transmission>0,$e=bt&&!!y.anisotropyMap,E=Y&&!!y.clearcoatMap,_=Y&&!!y.clearcoatNormalMap,N=Y&&!!y.clearcoatRoughnessMap,z=mt&&!!y.diffuseRoughnessMap,q=Ae&&!!y.iridescenceMap,H=Ae&&!!y.iridescenceThicknessMap,V=en&&!!y.sheenColorMap,U=en&&!!y.sheenRoughnessMap,B=!!y.specularMap,ce=!!y.specularColorMap,L=!!y.specularIntensityMap,se=Ke&&!!y.transmissionMap,ne=Ke&&!!y.thicknessMap,ve=!!y.gradientMap,Me=!!y.alphaMap,Se=y.alphaTest>0,pe=!!y.alphaHash,Ee=!!y.extensions,_e=Wi;y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(_e=i.toneMapping);let Oe=Re?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Qe={shaderID:ae,shaderType:y.type,shaderName:y.name,vertexShader:he,fragmentShader:K,defines:y.defines,customVertexShaderID:me,customFragmentShaderID:ge,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:D,batching:we,batchingColor:we&&X._colorsTexture!==null,instancing:fe,instancingColor:fe&&X.instanceColor!==null,instancingMorph:fe&&X.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Te,matcap:Ve,envMap:De,envMapMode:De&&G.mapping,envMapPMREM:Re,envMapMaxLod:Re?Oe.length-1:null,envMapSize:Re?Oe[0].width:null,aoMap:Ie,lightMap:Fe,bumpMap:at,normalMap:xe,displacementMap:yt,emissiveMap:ht,normalMapObjectSpace:xe&&y.normalMapType===em,normalMapTangentSpace:xe&&y.normalMapType===Na,packedNormalMap:xe&&y.normalMapType===Na&&NM(y.normalMap.format),metalnessMap:vt,roughnessMap:Dt,anisotropy:bt,anisotropyMap:$e,clearcoat:Y,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:N,diffuseRoughness:mt,diffuseRoughnessMap:z,dispersion:Mt,retroreflection:st,iridescence:Ae,iridescenceMap:q,iridescenceThicknessMap:H,sheen:en,sheenColorMap:V,sheenRoughnessMap:U,specularMap:B,specularColorMap:ce,specularIntensityMap:L,transmission:Ke,transmissionMap:se,thicknessMap:ne,gradientMap:ve,opaque:y.transparent===!1&&y.blending===go&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:Se,alphaHash:pe,combine:y.combine,mapUv:Te&&f(y.map.channel),aoMapUv:Ie&&f(y.aoMap.channel),lightMapUv:Fe&&f(y.lightMap.channel),bumpMapUv:at&&f(y.bumpMap.channel),normalMapUv:xe&&f(y.normalMap.channel),displacementMapUv:yt&&f(y.displacementMap.channel),emissiveMapUv:ht&&f(y.emissiveMap.channel),metalnessMapUv:vt&&f(y.metalnessMap.channel),roughnessMapUv:Dt&&f(y.roughnessMap.channel),anisotropyMapUv:$e&&f(y.anisotropyMap.channel),clearcoatMapUv:E&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:z&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:q&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:H&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:V&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:U&&f(y.sheenRoughnessMap.channel),specularMapUv:B&&f(y.specularMap.channel),specularColorMapUv:ce&&f(y.specularColorMap.channel),specularIntensityMapUv:L&&f(y.specularIntensityMap.channel),transmissionMapUv:se&&f(y.transmissionMap.channel),thicknessMapUv:ne&&f(y.thicknessMap.channel),alphaMapUv:Me&&f(y.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(xe||bt),vertexNormals:!!v.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!v.attributes.uv&&(Te||Me),fog:!!Q,useFog:y.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||v.attributes.normal===void 0&&xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:P,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:k.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Te&&y.map.isVideoTexture===!0&&Et.getTransfer(y.map.colorSpace)===Ot,decodeVideoTextureEmissive:ht&&y.emissiveMap.isVideoTexture===!0&&Et.getTransfer(y.emissiveMap.colorSpace)===Ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Gt,flipSided:y.side===Mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ee&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&y.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function x(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let W in y.defines)T.push(W),T.push(y.defines[W]);return y.isRawShaderMaterial===!1&&(m(T,y),g(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function m(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function g(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function S(y){let T=d[y.type],W;if(T){let F=Yi[T];W=fm.clone(F.uniforms)}else W=y.uniforms;return W}function A(y,T){let W=u.get(T);return W!==void 0?++W.usedTimes:(W=new LM(i,T,y,s),c.push(W),u.set(T,W)),W}function b(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function I(y){a.remove(y)}function C(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:A,releaseProgram:b,releaseShaderCache:I,programs:c,dispose:C}}function FM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function OM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=o(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=m,S.group=g),e++,S}function l(d,f,p,x,m,g,S){S.reversedDepth===!0&&(m=-m);let A=a(d,f,p,x,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(d,f,p,x,m,g){let S=a(d,f,p,x,m,g);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function u(d,f){t.length>1&&t.sort(d||OM),n.length>1&&n.sort(f||Dm),s.length>1&&s.sort(f||Dm)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function BM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Nm,i.set(n,[o])):s>=r.length?(o=new Nm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function HM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new He};break;case"SpotLight":t={position:new w,direction:new w,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new w,halfWidth:new w,halfHeight:new w};break}return i[e.id]=t,t}}}function zM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var VM=0;function kM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function GM(i){let e=new HM,t=zM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);let s=new w,r=new nt,o=new nt;function a(c){let u=0,h=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,S=0,A=0,b=0,I=0,C=0,y=0,T=0,W=0,F=0;c.sort(kM);for(let k=0,Q=c.length;k<Q;k++){let v=c[k],J=v.color,$=v.intensity,G=v.distance,ae=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===Hs?ae=v.shadow.map.texture:ae=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)u+=J.r*$,h+=J.g*$,d+=J.b*$;else if(v.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(v.sh.coefficients[D],$);F++}else if(v.isSunLight){let D=e.get(v);if(D.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let ee=v.shadow,te=t.get(v);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=ae;let P=ee.getViewportCount();for(let he=0;he<P;he++)n.sunShadowMatrix[x+he]=ee.getMatrix(he),n.sunShadowCascade[x+he]=ee._cascadeData[he];x+=P,p++}n.sun[f]=D,f++}else if(v.isDirectionalLight){let D=e.get(v);if(D.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let ee=v.shadow,te=t.get(v);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=ae,n.directionalShadowMatrix[m]=v.shadow.matrix,I++}n.directional[m]=D,m++}else if(v.isSpotLight){let D=e.get(v);D.position.setFromMatrixPosition(v.matrixWorld),D.color.copy(J).multiplyScalar($),D.distance=G,D.coneCos=Math.cos(v.angle),D.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),D.decay=v.decay,n.spot[S]=D;let ee=v.shadow;if(v.map&&(n.spotLightMap[T]=v.map,T++,ee.updateMatrices(v),v.castShadow&&W++),n.spotLightMatrix[S]=ee.matrix,v.castShadow){let te=t.get(v);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,n.spotShadow[S]=te,n.spotShadowMap[S]=ae,y++}S++}else if(v.isRectAreaLight){let D=e.get(v);D.color.copy(J).multiplyScalar($),D.halfWidth.set(v.width*.5,0,0),D.halfHeight.set(0,v.height*.5,0),n.rectArea[A]=D,A++}else if(v.isPointLight){let D=e.get(v);if(D.color.copy(v.color).multiplyScalar(v.intensity),D.distance=v.distance,D.decay=v.decay,v.castShadow){let ee=v.shadow,te=t.get(v);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,te.shadowCameraNear=ee.camera.near,te.shadowCameraFar=ee.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=ae,n.pointShadowMatrix[g]=v.shadow.matrix,C++}n.point[g]=D,g++}else if(v.isHemisphereLight){let D=e.get(v);D.skyColor.copy(v.color).multiplyScalar($),D.groundColor.copy(v.groundColor).multiplyScalar($),n.hemi[b]=D,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let X=n.hash;(X.sunLength!==f||X.directionalLength!==m||X.pointLength!==g||X.spotLength!==S||X.rectAreaLength!==A||X.hemiLength!==b||X.numSunShadows!==p||X.numDirectionalShadows!==I||X.numPointShadows!==C||X.numSpotShadows!==y||X.numSpotMaps!==T||X.numLightProbes!==F)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=A,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-W,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=W,n.numLightProbes=F,X.sunLength=f,X.directionalLength=m,X.pointLength=g,X.spotLength=S,X.rectAreaLength=A,X.hemiLength=b,X.numSunShadows=p,X.numDirectionalShadows=I,X.numPointShadows=C,X.numSpotShadows=y,X.numSpotMaps=T,X.numLightProbes=F,n.version=VM++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let b=c[S];if(b.isSunLight){let I=n.sun[h];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let I=n.directional[d];I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),d++}else if(b.isSpotLight){let I=n.spot[p];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let I=n.rectArea[x];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let I=n.point[f];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Um(i){let e=new GM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function WM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Um(i),e.set(s,[a])):r>=o.length?(a=new Um(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var XM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,YM=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],jM=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],Fm=new nt,Fa=new w,sd=new w;function ZM(i,e,t){let n=new Us,s=new Ye,r=new Ye,o=new Vt,a=new il,l=new sl,c={},u=t.maxTextureSize,h={[Gi]:Mn,[Mn]:Gi,[Gt]:Gt},d=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:XM,fragmentShader:qM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new $t;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let g=this.type;this.render=function(C,y,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Rp&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);let W=i.getRenderTarget(),F=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),k=i.state;k.setBlending(gr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Q=g!==this.type;Q&&y.traverse(function(v){v.material&&(Array.isArray(v.material)?v.material.forEach(J=>J.needsUpdate=!0):v.material.needsUpdate=!0)});for(let v=0,J=C.length;v<J;v++){let $=C[v],G=$.shadow;if(G===void 0){Ze("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ae=G.getFrameExtents();s.multiply(ae),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,G.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=D,G.map===null||Q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===mo){if($.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ri(s.x,s.y,{format:Hs,type:Ri,minFilter:_n,magFilter:_n,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new ds(s.x,s.y,ai),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=ls,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=dn,G.map.depthTexture.magFilter=dn}else $.isPointLight?(G.map=new Ba(s.x),G.map.depthTexture=new ma(s.x,Ai)):(G.map=new ri(s.x,s.y),G.map.depthTexture=new ds(s.x,s.y,Ai)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=ls,this.type===wa?(G.map.depthTexture.compareFunction=D?Xh:Wh,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=dn,G.map.depthTexture.magFilter=dn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let ee=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,T);let te=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let P=0;P<ee;P++){let he=G.getCamera(P);if($.isPointLight){let K=G.camera,me=G.matrix,ge=$.distance||K.far;ge!==K.far&&(K.far=ge,K.updateProjectionMatrix()),Fa.setFromMatrixPosition($.matrixWorld),K.position.copy(Fa),sd.copy(K.position),sd.add(YM[P]),K.up.copy(jM[P]),K.lookAt(sd),K.updateMatrixWorld(),me.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Fm.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Fm,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,P),i.clear();else{P===0&&(i.setRenderTarget(G.map),i.clear());let K=G.getViewport(P);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),k.viewport(o)}n=G.getFrustum(P),b(y,T,he,$,te,this.type)}G.isPointLightShadow!==!0&&this.type===mo&&S(G,T),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(W,F,X)};function S(C,y){let T=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new ri(s.x,s.y,{format:Hs,type:Ri}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(y,null,T,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(y,null,T,f,x,null)}function A(C,y,T,W){let F=null,X=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(X!==void 0)F=X;else if(F=T.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let k=F.uuid,Q=y.uuid,v=c[k];v===void 0&&(v={},c[k]=v);let J=v[Q];J===void 0&&(J=F.clone(),v[Q]=J,y.addEventListener("dispose",I)),F=J}if(F.visible=y.visible,F.wireframe=y.wireframe,W===mo?F.side=y.shadowSide!==null?y.shadowSide:y.side:F.side=y.shadowSide!==null?y.shadowSide:h[y.side],F.alphaMap=y.alphaMap,F.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,F.map=y.map,F.clipShadows=y.clipShadows,F.clippingPlanes=y.clippingPlanes,F.clipIntersection=y.clipIntersection,F.displacementMap=y.displacementMap,F.displacementScale=y.displacementScale,F.displacementBias=y.displacementBias,F.wireframeLinewidth=y.wireframeLinewidth,F.linewidth=y.linewidth,T.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let k=i.properties.get(F);k.light=T}return F}function b(C,y,T,W,F,X){if(C.visible===!1)return;if(C.layers.test(F)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&X===mo)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let v=e.update(C),J=C.material;if(Array.isArray(J)){let $=v.groups;for(let G=0,ae=$.length;G<ae;G++){let D=$[G],ee=J[D.materialIndex];if(ee&&ee.visible){let te=A(C,ee,W,X);C.onBeforeShadow(i,C,y,T,v,te,D),i.renderBufferDirect(T,null,v,te,C,D),C.onAfterShadow(i,C,y,T,v,te,D)}}}else if(J.visible){let $=A(C,J,W,X);C.onBeforeShadow(i,C,y,T,v,$,null),i.renderBufferDirect(T,null,v,$,C,null),C.onAfterShadow(i,C,y,T,v,$,null)}}let Q=C.children;for(let v=0,J=Q.length;v<J;v++)b(Q[v],y,T,W,F,X)}function I(C){C.target.removeEventListener("dispose",I);for(let T in c){let W=c[T],F=C.target.uuid;F in W&&(W[F].dispose(),delete W[F])}}}function JM(i,e){function t(){let L=!1,se=new Vt,ne=null,ve=new Vt(0,0,0,0);return{setMask:function(Me){ne!==Me&&!L&&(i.colorMask(Me,Me,Me,Me),ne=Me)},setLocked:function(Me){L=Me},setClear:function(Me,Se,pe,Ee,_e){_e===!0&&(Me*=Ee,Se*=Ee,pe*=Ee),se.set(Me,Se,pe,Ee),ve.equals(se)===!1&&(i.clearColor(Me,Se,pe,Ee),ve.copy(se))},reset:function(){L=!1,ne=null,ve.set(-1,0,0,0)}}}function n(){let L=!1,se=!1,ne=null,ve=null,Me=null;return{setReversed:function(Se){if(se!==Se){let pe=e.get("EXT_clip_control");Se?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),se=Se;let Ee=Me;Me=null,this.setClear(Ee)}},getReversed:function(){return se},setTest:function(Se){Se?ue(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Se){ne!==Se&&!L&&(i.depthMask(Se),ne=Se)},setFunc:function(Se){if(se&&(Se=um[Se]),ve!==Se){switch(Se){case Gc:i.depthFunc(i.NEVER);break;case Wc:i.depthFunc(i.ALWAYS);break;case Xc:i.depthFunc(i.LESS);break;case eo:i.depthFunc(i.LEQUAL);break;case qc:i.depthFunc(i.EQUAL);break;case Yc:i.depthFunc(i.GEQUAL);break;case jc:i.depthFunc(i.GREATER);break;case Zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=Se}},setLocked:function(Se){L=Se},setClear:function(Se){Me!==Se&&(Me=Se,se&&(Se=1-Se),i.clearDepth(Se))},reset:function(){L=!1,ne=null,ve=null,Me=null,se=!1}}}function s(){let L=!1,se=null,ne=null,ve=null,Me=null,Se=null,pe=null,Ee=null,_e=null;return{setTest:function(Oe){L||(Oe?ue(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Oe){se!==Oe&&!L&&(i.stencilMask(Oe),se=Oe)},setFunc:function(Oe,Qe,Le){(ne!==Oe||ve!==Qe||Me!==Le)&&(i.stencilFunc(Oe,Qe,Le),ne=Oe,ve=Qe,Me=Le)},setOp:function(Oe,Qe,Le){(Se!==Oe||pe!==Qe||Ee!==Le)&&(i.stencilOp(Oe,Qe,Le),Se=Oe,pe=Qe,Ee=Le)},setLocked:function(Oe){L=Oe},setClear:function(Oe){_e!==Oe&&(i.clearStencil(Oe),_e=Oe)},reset:function(){L=!1,se=null,ne=null,ve=null,Me=null,Se=null,pe=null,Ee=null,_e=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,S=null,A=null,b=null,I=null,C=null,y=null,T=new He(0,0,0),W=0,F=!1,X=null,k=null,Q=null,v=null,J=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ae=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(D)[1]),G=ae>=1):D.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),G=ae>=2);let ee=null,te={},P=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),K=new Vt().fromArray(P),me=new Vt().fromArray(he);function ge(L,se,ne,ve){let Me=new Uint8Array(4),Se=i.createTexture();i.bindTexture(L,Se),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pe=0;pe<ne;pe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(se+pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Se}let ie={};ie[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(eo),at(!1),xe(wh),ue(i.CULL_FACE),Ie(gr);function ue(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function fe(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function we(L,se){return d[L]!==se?(i.bindFramebuffer(L,se),d[L]=se,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=se),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Te(L,se){let ne=p,ve=!1;if(L){ne=f.get(se),ne===void 0&&(ne=[],f.set(se,ne));let Me=L.textures;if(ne.length!==Me.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,pe=Me.length;Se<pe;Se++)ne[Se]=i.COLOR_ATTACHMENT0+Se;ne.length=Me.length,ve=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ve=!0);ve&&i.drawBuffers(ne)}function Ve(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let De={[xr]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};De[Lp]=i.MIN,De[Dp]=i.MAX;let Re={[Np]:i.ZERO,[Up]:i.ONE,[Fp]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[zp]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[Op]:i.ONE_MINUS_SRC_COLOR,[Ch]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[Hp]:i.ONE_MINUS_DST_ALPHA,[Gp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(L,se,ne,ve,Me,Se,pe,Ee,_e,Oe){if(L===gr){m===!0&&(fe(i.BLEND),m=!1);return}if(m===!1&&(ue(i.BLEND),m=!0),L!==Cp){if(L!==g||Oe!==F){if((S!==xr||I!==xr)&&(i.blendEquation(i.FUNC_ADD),S=xr,I=xr),Oe)switch(L){case go:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",L);break}else switch(L){case go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",L);break}A=null,b=null,C=null,y=null,T.set(0,0,0),W=0,g=L,F=Oe}return}Me=Me||se,Se=Se||ne,pe=pe||ve,(se!==S||Me!==I)&&(i.blendEquationSeparate(De[se],De[Me]),S=se,I=Me),(ne!==A||ve!==b||Se!==C||pe!==y)&&(i.blendFuncSeparate(Re[ne],Re[ve],Re[Se],Re[pe]),A=ne,b=ve,C=Se,y=pe),(Ee.equals(T)===!1||_e!==W)&&(i.blendColor(Ee.r,Ee.g,Ee.b,_e),T.copy(Ee),W=_e),g=L,F=!1}function Fe(L,se){L.side===Gt?fe(i.CULL_FACE):ue(i.CULL_FACE);let ne=L.side===Mn;se&&(ne=!ne),at(ne),L.blending===go&&L.transparent===!1?Ie(gr):Ie(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ve=L.stencilWrite;a.setTest(ve),ve&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ht(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(L){X!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),X=L)}function xe(L){L!==Tp?(ue(i.CULL_FACE),L!==k&&(L===wh?i.cullFace(i.BACK):L===Ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),k=L}function yt(L){L!==Q&&(G&&i.lineWidth(L),Q=L)}function ht(L,se,ne){L?(ue(i.POLYGON_OFFSET_FILL),(v!==se||J!==ne)&&(v=se,J=ne,o.getReversed()&&(se=-se,ne=-ne),i.polygonOffset(se,ne))):fe(i.POLYGON_OFFSET_FILL)}function vt(L){L?ue(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Dt(L){L===void 0&&(L=i.TEXTURE0+$-1),ee!==L&&(i.activeTexture(L),ee=L)}function bt(L,se,ne){ne===void 0&&(ee===null?ne=i.TEXTURE0+$-1:ne=ee);let ve=te[ne];ve===void 0&&(ve={type:void 0,texture:void 0},te[ne]=ve),(ve.type!==L||ve.texture!==se)&&(ee!==ne&&(i.activeTexture(ne),ee=ne),i.bindTexture(L,se||ie[L]),ve.type=L,ve.texture=se)}function Y(){let L=te[ee];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(L){ct("WebGLState:",L)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(L){ct("WebGLState:",L)}}function st(){try{i.texSubImage2D(...arguments)}catch(L){ct("WebGLState:",L)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(L){ct("WebGLState:",L)}}function en(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ct("WebGLState:",L)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ct("WebGLState:",L)}}function $e(){try{i.texStorage2D(...arguments)}catch(L){ct("WebGLState:",L)}}function E(){try{i.texStorage3D(...arguments)}catch(L){ct("WebGLState:",L)}}function _(){try{i.texImage2D(...arguments)}catch(L){ct("WebGLState:",L)}}function N(){try{i.texImage3D(...arguments)}catch(L){ct("WebGLState:",L)}}function z(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function q(L,se){h[L]!==se&&(i.pixelStorei(L,se),h[L]=se)}function H(L){K.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function V(L){me.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),me.copy(L))}function U(L,se){let ne=c.get(se);ne===void 0&&(ne=new WeakMap,c.set(se,ne));let ve=ne.get(L);ve===void 0&&(ve=i.getUniformBlockIndex(se,L.name),i.uniformBlockBinding(se,ve,ve),ne.set(L,ve))}function B(L,se,ne){let Me=c.get(se).get(L);l[Me]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,ne),l[Me]=ne)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},ee=null,te={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,S=null,A=null,b=null,I=null,C=null,y=null,T=new He(0,0,0),W=0,F=!1,X=null,k=null,Q=null,v=null,J=null,K.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:fe,bindFramebuffer:we,drawBuffers:Te,useProgram:Ve,setBlending:Ie,setMaterial:Fe,setFlipSided:at,setCullFace:xe,setLineWidth:yt,setPolygonOffset:ht,setScissorTest:vt,activeTexture:Dt,bindTexture:bt,unbindTexture:Y,compressedTexImage2D:mt,compressedTexImage3D:Mt,texImage2D:_,texImage3D:N,pixelStorei:q,getParameter:z,updateUBOMapping:U,uniformBlockBinding:B,texStorage2D:$e,texStorage3D:E,texSubImage2D:st,texSubImage3D:Ae,compressedTexSubImage2D:en,compressedTexSubImage3D:Ke,scissor:H,viewport:V,reset:ce}}function KM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return m?new OffscreenCanvas(E,_):so("canvas")}function S(E,_,N){let z=1,q=$e(E);if((q.width>N||q.height>N)&&(z=N/Math.max(q.width,q.height)),z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let H=Math.floor(z*q.width),V=Math.floor(z*q.height);d===void 0&&(d=g(H,V));let U=_?g(H,V):d;return U.width=H,U.height=V,U.getContext("2d").drawImage(E,0,0,H,V),Ze("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+H+"x"+V+")."),U}else return"data"in E&&Ze("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),E;return E}function A(E){return E.generateMipmaps}function b(E){i.generateMipmap(E)}function I(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(E,_,N,z,q,H=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let V;z&&(V=e.get("EXT_texture_norm16"),V||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=_;if(_===i.RED&&(N===i.FLOAT&&(U=i.R32F),N===i.HALF_FLOAT&&(U=i.R16F),N===i.UNSIGNED_BYTE&&(U=i.R8),N===i.UNSIGNED_SHORT&&V&&(U=V.R16_EXT),N===i.SHORT&&V&&(U=V.R16_SNORM_EXT)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(U=i.R8UI),N===i.UNSIGNED_SHORT&&(U=i.R16UI),N===i.UNSIGNED_INT&&(U=i.R32UI),N===i.BYTE&&(U=i.R8I),N===i.SHORT&&(U=i.R16I),N===i.INT&&(U=i.R32I)),_===i.RG&&(N===i.FLOAT&&(U=i.RG32F),N===i.HALF_FLOAT&&(U=i.RG16F),N===i.UNSIGNED_BYTE&&(U=i.RG8),N===i.UNSIGNED_SHORT&&V&&(U=V.RG16_EXT),N===i.SHORT&&V&&(U=V.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(U=i.RG8UI),N===i.UNSIGNED_SHORT&&(U=i.RG16UI),N===i.UNSIGNED_INT&&(U=i.RG32UI),N===i.BYTE&&(U=i.RG8I),N===i.SHORT&&(U=i.RG16I),N===i.INT&&(U=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(U=i.RGB8UI),N===i.UNSIGNED_SHORT&&(U=i.RGB16UI),N===i.UNSIGNED_INT&&(U=i.RGB32UI),N===i.BYTE&&(U=i.RGB8I),N===i.SHORT&&(U=i.RGB16I),N===i.INT&&(U=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),N===i.UNSIGNED_INT&&(U=i.RGBA32UI),N===i.BYTE&&(U=i.RGBA8I),N===i.SHORT&&(U=i.RGBA16I),N===i.INT&&(U=i.RGBA32I)),_===i.RGB&&(N===i.UNSIGNED_SHORT&&V&&(U=V.RGB16_EXT),N===i.SHORT&&V&&(U=V.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(U=i.R11F_G11F_B10F)),_===i.RGBA){let B=H?ra:Et.getTransfer(q);N===i.FLOAT&&(U=i.RGBA32F),N===i.HALF_FLOAT&&(U=i.RGBA16F),N===i.UNSIGNED_BYTE&&(U=B===Ot?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&V&&(U=V.RGBA16_EXT),N===i.SHORT&&V&&(U=V.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function y(E,_){let N;return E?_===null||_===Ai||_===vr?N=i.DEPTH24_STENCIL8:_===ai?N=i.DEPTH32F_STENCIL8:_===yo&&(N=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ai||_===vr?N=i.DEPTH_COMPONENT24:_===ai?N=i.DEPTH_COMPONENT32F:_===yo&&(N=i.DEPTH_COMPONENT16),N}function T(E,_){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==dn&&E.minFilter!==_n?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function W(E){let _=new WeakRef(E);n.get(E).__ref=_,p.add(_),x.register(E,_,_)}function F(E){let _=n.get(E).__ref;_!==void 0&&(p.delete(_),x.unregister(_))}function X(E){Q(E.target)}function k(E){v(E.target)}function Q(E){E.removeEventListener("dispose",X),F(E),$(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function v(E){E.removeEventListener("dispose",k),F(E),ae(E)}function J(){for(let E of p){let _=E.deref();_!==void 0&&(_.isRenderTarget===!0?v(_):Q(_))}p.clear(),h.clear()}function $(E){let _=n.get(E);if(_.__webglInit===void 0)return;let N=E.source,z=f.get(N);if(z){let q=z[_.__cacheKey];q.usedTimes--,q.usedTimes===0&&G(E),Object.keys(z).length===0&&f.delete(N)}n.remove(E)}function G(E){let _=n.get(E);i.deleteTexture(_.__webglTexture);let N=E.source,z=f.get(N);delete z[_.__cacheKey],o.memory.textures--}function ae(E){let _=n.get(E);_.__depthDisposeCallback&&_.__depthDisposeCallback();let N=E.depthTexture;if(N&&N.renderTarget===E&&Q(N),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let H=0;H<_.__webglFramebuffer[q].length;H++)i.deleteFramebuffer(_.__webglFramebuffer[q][H]);else i.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)i.deleteFramebuffer(_.__webglFramebuffer[q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=E.textures;for(let q=0,H=z.length;q<H;q++){let V=n.get(z[q]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),o.memory.textures--),n.remove(z[q])}n.remove(E)}let D=0;function ee(){D=0}function te(){return D}function P(E){D=E}function he(){let E=D;return E>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,E}function K(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function me(E,_){let N=n.get(E);if(E.isVideoTexture&&en(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let z=E.image;if(z===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(N,E,_);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function ge(E,_){let N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){Fe(N,E,_);return}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function ie(E,_){let N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){Fe(N,E,_);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function ue(E,_){let N=n.get(E);if(E.version>0&&N.__version!==E.version){at(N,E,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}let fe={[Bi]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},we={[dn]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[_o]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},Te={[nm]:i.NEVER,[qh]:i.ALWAYS,[im]:i.LESS,[Wh]:i.LEQUAL,[sm]:i.EQUAL,[Xh]:i.GEQUAL,[rm]:i.GREATER,[om]:i.NOTEQUAL};function Ve(E,_){if(_.type===ai&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===_n||_.magFilter===_o||_.magFilter===yr||_.magFilter===$n||_.minFilter===_n||_.minFilter===_o||_.minFilter===yr||_.minFilter===$n)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,fe[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,fe[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,fe[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,we[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,we[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Te[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===dn||_.minFilter!==yr&&_.minFilter!==$n||_.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function De(E,_){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",X),W(_));let z=_.source,q=f.get(z);q===void 0&&(q={},f.set(z,q));let H=K(_);if(H!==E.__cacheKey){q[H]===void 0&&(q[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),q[H].usedTimes++;let V=q[E.__cacheKey];V!==void 0&&(q[E.__cacheKey].usedTimes--,V.usedTimes===0&&G(_)),E.__cacheKey=H,E.__webglTexture=q[H].texture}return N}function Re(E,_,N){return Math.floor(Math.floor(E/N)/_)}function Ie(E,_,N,z){let H=E.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,N,z,_.data);else{H.sort((L,se)=>L.start-se.start);let V=0;for(let L=1;L<H.length;L++){let se=H[V],ne=H[L],ve=se.start+se.count,Me=Re(ne.start,_.width,4),Se=Re(se.start,_.width,4);ne.start<=ve+1&&Me===Se&&Re(ne.start+ne.count-1,_.width,4)===Me?se.count=Math.max(se.count,ne.start+ne.count-se.start):(++V,H[V]=ne)}H.length=V+1;let U=t.getParameter(i.UNPACK_ROW_LENGTH),B=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let L=0,se=H.length;L<se;L++){let ne=H[L],ve=Math.floor(ne.start/4),Me=Math.ceil(ne.count/4),Se=ve%_.width,pe=Math.floor(ve/_.width),Ee=Me,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(i.TEXTURE_2D,0,Se,pe,Ee,_e,N,z,_.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,U),t.pixelStorei(i.UNPACK_SKIP_PIXELS,B),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function Fe(E,_,N){let z=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(z=i.TEXTURE_3D);let q=De(E,_),H=_.source;t.bindTexture(z,E.__webglTexture,i.TEXTURE0+N);let V=n.get(H);if(H.version!==V.__version||q===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let _e=Et.getPrimaries(Et.workingColorSpace),Oe=_.colorSpace===Ms?null:Et.getPrimaries(_.colorSpace),Qe=_.colorSpace===Ms||_e===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let B=S(_.image,!1,s.maxTextureSize);B=Ke(_,B);let ce=r.convert(_.format,_.colorSpace),L=r.convert(_.type),se=C(_.internalFormat,ce,L,_.normalized,_.colorSpace,_.isVideoTexture);Ve(z,_);let ne,ve=_.mipmaps,Me=_.isVideoTexture!==!0,Se=V.__version===void 0||q===!0,pe=H.dataReady,Ee=T(_,B);if(_.isDepthTexture)se=y(_.format===vs,_.type),Se&&(Me?t.texStorage2D(i.TEXTURE_2D,1,se,B.width,B.height):t.texImage2D(i.TEXTURE_2D,0,se,B.width,B.height,0,ce,L,null));else if(_.isDataTexture)if(ve.length>0){Me&&Se&&t.texStorage2D(i.TEXTURE_2D,Ee,se,ve[0].width,ve[0].height);for(let _e=0,Oe=ve.length;_e<Oe;_e++)ne=ve[_e],Me?pe&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ne.width,ne.height,ce,L,ne.data):t.texImage2D(i.TEXTURE_2D,_e,se,ne.width,ne.height,0,ce,L,ne.data);_.generateMipmaps=!1}else Me?(Se&&t.texStorage2D(i.TEXTURE_2D,Ee,se,B.width,B.height),pe&&Ie(_,B,ce,L)):t.texImage2D(i.TEXTURE_2D,0,se,B.width,B.height,0,ce,L,B.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Me&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,se,ve[0].width,ve[0].height,B.depth);for(let _e=0,Oe=ve.length;_e<Oe;_e++)if(ne=ve[_e],_.format!==mi)if(ce!==null)if(Me){if(pe)if(_.layerUpdates.size>0){let Qe=nd(ne.width,ne.height,_.format,_.type);for(let Le of _.layerUpdates){let Tt=ne.data.subarray(Le*Qe/ne.data.BYTES_PER_ELEMENT,(Le+1)*Qe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Le,ne.width,ne.height,1,ce,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ne.width,ne.height,B.depth,ce,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,se,ne.width,ne.height,B.depth,0,ne.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ne.width,ne.height,B.depth,ce,L,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,se,ne.width,ne.height,B.depth,0,ce,L,ne.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Me&&Se&&t.texStorage2D(i.TEXTURE_2D,Ee,se,ve[0].width,ve[0].height);for(let _e=0,Oe=ve.length;_e<Oe;_e++)ne=ve[_e],_.format!==mi?ce!==null?Me?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,ne.width,ne.height,ce,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,se,ne.width,ne.height,0,ne.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?pe&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ne.width,ne.height,ce,L,ne.data):t.texImage2D(i.TEXTURE_2D,_e,se,ne.width,ne.height,0,ce,L,ne.data)}else if(_.isDataArrayTexture)if(Me){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,se,B.width,B.height,B.depth),pe)if(_.layerUpdates.size>0){let _e=nd(B.width,B.height,_.format,_.type);for(let Oe of _.layerUpdates){let Qe=B.data.subarray(Oe*_e/B.data.BYTES_PER_ELEMENT,(Oe+1)*_e/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,B.width,B.height,1,ce,L,Qe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,ce,L,B.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,B.width,B.height,B.depth,0,ce,L,B.data);else if(_.isData3DTexture)Me?(Se&&t.texStorage3D(i.TEXTURE_3D,Ee,se,B.width,B.height,B.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,ce,L,B.data)):t.texImage3D(i.TEXTURE_3D,0,se,B.width,B.height,B.depth,0,ce,L,B.data);else if(_.isFramebufferTexture){if(Se)if(Me)t.texStorage2D(i.TEXTURE_2D,Ee,se,B.width,B.height);else{let _e=B.width,Oe=B.height;for(let Qe=0;Qe<Ee;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,se,_e,Oe,0,ce,L,null),_e>>=1,Oe>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let _e=i.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),B.parentNode!==_e){_e.appendChild(B),h.add(_),_e.onpaint=Oe=>{let Qe=Oe.changedElements;for(let Le of h)Qe.includes(Le.image)&&(Le.needsUpdate=!0)},_e.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,B);else{let Qe=i.RGBA,Le=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,Le,Tt,B)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Me&&Se){let _e=$e(ve[0]);t.texStorage2D(i.TEXTURE_2D,Ee,se,_e.width,_e.height)}for(let _e=0,Oe=ve.length;_e<Oe;_e++)ne=ve[_e],Me?pe&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ce,L,ne):t.texImage2D(i.TEXTURE_2D,_e,se,ce,L,ne);_.generateMipmaps=!1}else if(Me){if(Se){let _e=$e(B);t.texStorage2D(i.TEXTURE_2D,Ee,se,_e.width,_e.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,L,B)}else t.texImage2D(i.TEXTURE_2D,0,se,ce,L,B);A(_)&&_.mipmapsAutoUpdate===!0&&b(z),V.__version=H.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function at(E,_,N){if(_.image.length!==6)return;let z=De(E,_),q=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+N);let H=n.get(q);if(q.version!==H.__version||z===!0){t.activeTexture(i.TEXTURE0+N);let V=Et.getPrimaries(Et.workingColorSpace),U=_.colorSpace===Ms?null:Et.getPrimaries(_.colorSpace),B=_.colorSpace===Ms||V===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let ce=_.isCompressedTexture||_.image[0].isCompressedTexture,L=_.image[0]&&_.image[0].isDataTexture,se=[];for(let Le=0;Le<6;Le++)!ce&&!L?se[Le]=S(_.image[Le],!0,s.maxCubemapSize):se[Le]=L?_.image[Le].image:_.image[Le],se[Le]=Ke(_,se[Le]);let ne=se[0],ve=r.convert(_.format,_.colorSpace),Me=r.convert(_.type),Se=C(_.internalFormat,ve,Me,_.normalized,_.colorSpace),pe=_.isVideoTexture!==!0,Ee=H.__version===void 0||z===!0,_e=q.dataReady,Oe=T(_,ne);Ve(i.TEXTURE_CUBE_MAP,_);let Qe;if(_.isDepthTexture){if(Se=y(_.format===vs,_.type),Ee)if(pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,ne.width,ne.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,ne.width,ne.height,0,ve,Me,null)}else if(ce){pe&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Se,ne.width,ne.height);for(let Le=0;Le<6;Le++){Qe=se[Le].mipmaps;for(let Tt=0;Tt<Qe.length;Tt++){let Xt=Qe[Tt];_.format!==mi?ve!==null?pe?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt,0,0,Xt.width,Xt.height,ve,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt,Se,Xt.width,Xt.height,0,Xt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt,0,0,Xt.width,Xt.height,ve,Me,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt,Se,Xt.width,Xt.height,0,ve,Me,Xt.data)}}}else{if(Qe=_.mipmaps,pe&&Ee){Qe.length>0&&Oe++;let Le=$e(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Se,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(L){pe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,se[Le].width,se[Le].height,ve,Me,se[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,se[Le].width,se[Le].height,0,ve,Me,se[Le].data);for(let Tt=0;Tt<Qe.length;Tt++){let Gn=Qe[Tt].image[Le].image;pe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt+1,0,0,Gn.width,Gn.height,ve,Me,Gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt+1,Se,Gn.width,Gn.height,0,ve,Me,Gn.data)}}else{pe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ve,Me,se[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,ve,Me,se[Le]);for(let Tt=0;Tt<Qe.length;Tt++){let Xt=Qe[Tt];pe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt+1,0,0,ve,Me,Xt.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Tt+1,Se,ve,Me,Xt.image[Le])}}}A(_)&&_.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),H.__version=q.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function xe(E,_,N,z,q,H){let V=r.convert(N.format,N.colorSpace),U=r.convert(N.type),B=C(N.internalFormat,V,U,N.normalized,N.colorSpace),ce=n.get(_),L=n.get(N);if(L.__renderTarget=_,!ce.__hasExternalTextures){let se=Math.max(1,_.width>>H),ne=Math.max(1,_.height>>H);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,H,B,se,ne,_.depth,0,V,U,null):t.texImage2D(q,H,B,se,ne,0,V,U,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Ae(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,q,L.__webglTexture,0,st(_)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,q,L.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(E,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){let z=_.depthTexture,q=z&&z.isDepthTexture?z.type:null,H=y(_.stencilBuffer,q),V=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(_),H,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(_),H,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,H,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,E)}else{let z=_.textures;for(let q=0;q<z.length;q++){let H=z[q],V=r.convert(H.format,H.colorSpace),U=r.convert(H.type),B=C(H.internalFormat,V,U,H.normalized,H.colorSpace);Ae(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(_),B,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(_),B,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,B,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(E,_,N){let z=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(_.depthTexture);q.__renderTarget=_;let H=z?_.depthTexture.image[0]:_.depthTexture.image;(!q.__webglTexture||H.width!==_.width||H.height!==_.height)&&(H.width=_.width,H.height=_.height,_.depthTexture.needsUpdate=!0),z?ue(_.depthTexture,0):me(_.depthTexture,0);let V=q.__webglTexture,U=st(_),B=z?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,ce=_.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===ls)Ae(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,B,V,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,ce,B,V,0);else if(_.depthTexture.format===vs)Ae(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,B,V,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,ce,B,V,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(E){let _=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let z=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),z){let q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,z.removeEventListener("dispose",q)};z.addEventListener("dispose",q),_.__depthDisposeCallback=q}_.__boundDepthTexture=z}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(N)for(let z=0;z<6;z++)ht(_.__webglFramebuffer[z],E,z);else E.texture.mipmaps.length>0?ht(_.__webglFramebuffer[0],E,0):ht(_.__webglFramebuffer,E,0);else if(N){_.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[z]),_.__webglDepthbuffer[z]===void 0)_.__webglDepthbuffer[z]=i.createRenderbuffer(),yt(_.__webglDepthbuffer[z],E,!1);else{let q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,H)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),yt(_.__webglDepthbuffer,E,!1);else{let q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,H)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(E,_,N){let z=n.get(E);_!==void 0&&xe(z.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&vt(E)}function bt(E){let _=E.texture,N=n.get(E),z=n.get(_);E.addEventListener("dispose",k),W(E);let q=E.textures,H=E.isWebGLCubeRenderTarget===!0,V=q.length>1;if(V||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=_.version,o.memory.textures++),H){N.__webglFramebuffer=[];for(let U=0;U<6;U++)if(_.mipmaps.length>0){N.__webglFramebuffer[U]=[];for(let B=0;B<_.mipmaps.length;B++)N.__webglFramebuffer[U][B]=i.createFramebuffer()}else N.__webglFramebuffer[U]=i.createFramebuffer()}else{if(_.mipmaps.length>0){N.__webglFramebuffer=[];for(let U=0;U<_.mipmaps.length;U++)N.__webglFramebuffer[U]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(V)for(let U=0,B=q.length;U<B;U++){let ce=n.get(q[U]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Ae(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let U=0;U<q.length;U++){let B=q[U];N.__webglColorRenderbuffer[U]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[U]);let ce=r.convert(B.format,B.colorSpace),L=r.convert(B.type),se=C(B.internalFormat,ce,L,B.normalized,B.colorSpace,E.isXRRenderTarget===!0),ne=st(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,se,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,N.__webglColorRenderbuffer[U])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,_);for(let U=0;U<6;U++)if(_.mipmaps.length>0)for(let B=0;B<_.mipmaps.length;B++)xe(N.__webglFramebuffer[U][B],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,B);else xe(N.__webglFramebuffer[U],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);A(_)?b(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(V){for(let U=0,B=q.length;U<B;U++){let ce=q[U],L=n.get(ce),se=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(se=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,L.__webglTexture),Ve(se,ce),xe(N.__webglFramebuffer,E,ce,i.COLOR_ATTACHMENT0+U,se,0),A(ce)&&b(se)}t.unbindTexture()}else{let U=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(U=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,z.__webglTexture),Ve(U,_),_.mipmaps.length>0)for(let B=0;B<_.mipmaps.length;B++)xe(N.__webglFramebuffer[B],E,_,i.COLOR_ATTACHMENT0,U,B);else xe(N.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,U,0);A(_)?b(U):_.mipmaps.length>0&&i.texParameteri(U,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&vt(E)}function Y(E){let _=E.textures;for(let N=0,z=_.length;N<z;N++){let q=_[N];if(A(q)&&q.mipmapsAutoUpdate===!0){let H=I(E),V=n.get(q).__webglTexture;t.bindTexture(H,V),b(H),t.unbindTexture()}}}let mt=[];function Mt(E){if(E.samples>0){if(Ae(E)===!1){let _=E.textures,N=E.width,z=E.height,q=i.COLOR_BUFFER_BIT,H=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=n.get(E),U=_.length>1;if(U)for(let ce=0;ce<_.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let ce=0;ce<_.length;ce++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),U){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V.__webglColorRenderbuffer[ce]);let L=n.get(_[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,N,z,0,0,N,z,q,i.NEAREST),l===!0&&(mt.length=0,mt.push(i.COLOR_ATTACHMENT0+ce),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&mt.push(H),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),U)for(let ce=0;ce<_.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,V.__webglColorRenderbuffer[ce]);let L=n.get(_[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function st(E){return Math.min(s.maxSamples,E.samples)}function Ae(E){let _=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function en(E){let _=o.render.frame;u.get(E)!==_&&(u.set(E,_),E.update())}function Ke(E,_){let N=E.colorSpace,z=E.format,q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==Xn&&N!==Ms&&(Et.getTransfer(N)===Ot?(z!==mi||q!==Qn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",N)),_}function $e(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=ee,this.getTextureUnits=te,this.setTextureUnits=P,this.setTexture2D=me,this.setTexture2DArray=ge,this.setTexture3D=ie,this.setTextureCube=ue,this.rebindTextures=Dt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ae,this.dispose=J}function $M(i,e){function t(n,s=Ms){let r,o=Et.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===yo)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===kh)return i.RGB;if(n===mi)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===El)return i.RED_INTEGER;if(n===Hs)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Ia)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Tl||n===Al||n===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Pa||n===Nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Il)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===Hl||n===zl||n===Vl||n===kl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Jl||n===Kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Ql||n===La||n===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var QM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eE=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zi({vertexShader:QM,fragmentShader:eE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new hd,g={},S=t.getContextAttributes(),A=null,b=null,I=[],C=[],y=new Ye,T=null,W=null,F=new xn;F.viewport=new Vt;let X=new xn;X.viewport=new Vt;let k=[F,X],Q=new hl,v=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let me=I[K];return me===void 0&&(me=new co,I[K]=me),me.getTargetRaySpace()},this.getControllerGrip=function(K){let me=I[K];return me===void 0&&(me=new co,I[K]=me),me.getGripSpace()},this.getHand=function(K){let me=I[K];return me===void 0&&(me=new co,I[K]=me),me.getHandSpace()};function $(K){let me=C.indexOf(K.inputSource);if(me===-1)return;let ge=I[me];ge!==void 0&&(ge.update(K.inputSource,K.frame,c||o),ge.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ae);for(let K=0;K<I.length;K++){let me=C[K];me!==null&&(C[K]=null,I[K].disconnect(me))}v=null,J=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(A),f=null,d=null,h=null,s=null,b=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),W!==null){let K=W.camera;K.fov=W.fov,K.zoom=W.zoom,K.updateProjectionMatrix(),W=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ae),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,ie=null,ue=null;S.depth&&(ue=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=S.stencil?vs:ls,ie=S.stencil?vr:Ai);let fe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ri(d.textureWidth,d.textureHeight,{format:mi,type:Qn,depthTexture:new ds(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ri(f.framebufferWidth,f.framebufferHeight,{format:mi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(K){for(let me=0;me<K.removed.length;me++){let ge=K.removed[me],ie=C.indexOf(ge);ie>=0&&(C[ie]=null,I[ie].disconnect(ge))}for(let me=0;me<K.added.length;me++){let ge=K.added[me],ie=C.indexOf(ge);if(ie===-1){for(let fe=0;fe<I.length;fe++)if(fe>=C.length){C.push(ge),ie=fe;break}else if(C[fe]===null){C[fe]=ge,ie=fe;break}if(ie===-1)break}let ue=I[ie];ue&&ue.connect(ge)}}function D(K,me){me===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(me.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let me=K.near,ge=K.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),Q.near=X.near=F.near=me,Q.far=X.far=F.far=ge,(v!==Q.near||J!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),v=Q.near,J=Q.far),Q.layers.mask=K.layers.mask|6,F.layers.mask=Q.layers.mask&-5,X.layers.mask=Q.layers.mask&-3;let ie=K.parent,ue=Q.cameras;D(Q,ie);for(let fe=0;fe<ue.length;fe++)D(ue[fe],ie);Q.projectionMatrix.copy(F.projectionMatrix),Q.projectionMatrixInverse.copy(F.projectionMatrixInverse),W===null&&K.isPerspectiveCamera&&(W={camera:K,fov:K.fov,zoom:K.zoom}),ee(K,Q,ie)};function ee(K,me,ge){ge===null?K.matrix.copy(me.matrixWorld):(K.matrix.copy(ge.matrixWorld),K.matrix.invert(),K.matrix.multiply(me.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(me.projectionMatrix),K.projectionMatrixInverse.copy(me.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=or*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Q)},this.getCameraTexture=function(K){return g[K]};let te=null;function P(K,me){if(u=me.getViewerPose(c||o),p=me,u!==null){let ge=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ie=!1;ge.length!==Q.cameras.length&&(Q.cameras.length=0,ie=!0);for(let Te=0;Te<ge.length;Te++){let Ve=ge[Te],De=null;if(f!==null)De=f.getViewport(Ve);else{let Ie=h.getViewSubImage(d,Ve);De=Ie.viewport,Te===0&&(e.setRenderTargetTextures(b,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(b))}let Re=k[Te];Re===void 0&&(Re=new xn,Re.layers.enable(Te),Re.viewport=new Vt,k[Te]=Re),Re.matrix.fromArray(Ve.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ve.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(De.x,De.y,De.width,De.height),Te===0&&(Q.matrix.copy(Re.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),ie===!0&&Q.cameras.push(Re)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Te=h.getDepthInformation(ge[0]);Te&&Te.isValid&&Te.texture&&m.init(Te,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Te=0;Te<ge.length;Te++){let Ve=ge[Te].camera;if(Ve){let De=g[Ve];De||(De=new ga,g[Ve]=De);let Re=h.getCameraImage(Ve);De.sourceTexture=Re}}}}for(let ge=0;ge<I.length;ge++){let ie=C[ge],ue=I[ge];ie!==null&&ue!==void 0&&ue.update(ie,me,c||o)}te&&te(K,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),p=null}let he=new Om;he.setAnimationLoop(P),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}},tE=new nt,Ym=new ft;Ym.set(-1,0,0,0,1,0,0,0,1);function nE(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Qh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,A,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,S,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),A=S.envMap,b=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(tE.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ym),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iE(i,e,t,n){let s={},r={};function o(S,A){let b=A.program;n.uniformBlockBinding(S,b,s[S.id])}function a(S,A){let b=s[S.id];b===void 0&&(p(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",m));let I=A.program;n.updateUBOMapping(S,I);let C=e.render.frame;r[S.id]!==C&&(c(S),r[S.id]=C)}function l(S){let A=i.createBuffer(),b=S.__size,I=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,I),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],b=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let C=0,y=b.length;C<y;C++){let T=b[C];if(Array.isArray(T))for(let W=0,F=T.length;W<F;W++)u(T[W],C,W,I);else u(T,C,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,A,b,I){if(d(S,A,b,I)===!0){let C=S.__offset,y=S.value;if(Array.isArray(y)){let T=0;for(let W=0;W<y.length;W++){let F=y[W],X=x(F,!0);h(F,S.__data,T),T+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,S.__data)}}function h(S,A,b){typeof S=="number"||typeof S=="boolean"?A[b]=S:S.isMatrix3?(A[b]=S.elements[0],A[b+1]=S.elements[1],A[b+2]=S.elements[2],A[b+3]=0,A[b+4]=S.elements[3],A[b+5]=S.elements[4],A[b+6]=S.elements[5],A[b+7]=0,A[b+8]=S.elements[6],A[b+9]=S.elements[7],A[b+10]=S.elements[8],A[b+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-b),b):S.toArray(A,b)}function d(S,A,b,I){let C=S.value,y=A+"_"+b;if(Array.isArray(C)){I[y]===void 0&&(I[y]=[]);let T=I[y],W=!1;for(let F=0;F<C.length;F++)f(C[F],T,F)===!0&&(W=!0);return W}return f(C,I,y)}function f(S,A,b){if(A[b]===void 0)return typeof S=="number"||typeof S=="boolean"?A[b]=S:ArrayBuffer.isView(S)?A[b]=S.slice():A[b]=S.clone(),!0;{let I=A[b];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return A[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(I.equals(S)===!1)return I.copy(S),!0}}return!1}function p(S){let A=S.uniforms,b=0,I=16;for(let y=0,T=A.length;y<T;y++){let W=Array.isArray(A[y])?A[y]:[A[y]];for(let F=0,X=W.length;F<X;F++){let k=W[F],Q=Array.isArray(k.value)?k.value:[k.value],v=Array.isArray(A[y])||Array.isArray(k.value),J=b;for(let G=0,ae=Q.length;G<ae;G++){let D=Q[G],ee=x(D,v),te=b%I,P=te%ee.boundary,he=te+P;b+=P,he!==0&&I-he<ee.storage&&(b+=I-he),G===0&&(J=b),b+=ee.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((b-J)/Float32Array.BYTES_PER_ELEMENT),k.__offset=J}}let C=b%I;return C>0&&(b+=I-C),S.__size=b,S.__cache={},this}function x(S,A){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){let A=S.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var sE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function rE(){return qi===null&&(qi=new uo(sE,16,16,Hs,Ri),qi.name="DFG_LUT",qi.minFilter=_n,qi.magFilter=_n,qi.wrapS=di,qi.wrapT=di,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var ou=class{constructor(e={}){let{canvas:t=am(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([bl,Sl,El]),g=new Set([Qn,Ai,yo,vr,yl,vl]),S=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},I=null,C=null,y=[],T=[],W=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,X=!1,k=null,Q=null,v=null,J=null;this._outputColorSpace=Lt;let $=0,G=0,ae=null,D=-1,ee=null,te=new Vt,P=new Vt,he=null,K=new He(0),me=0,ge=t.width,ie=t.height,ue=1,fe=null,we=null,Te=new Vt(0,0,ge,ie),Ve=new Vt(0,0,ge,ie),De=!1,Re=new Us,Ie=new Qc,Fe=!1,at=!1,xe=new nt,yt=new w,ht=new Vt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function bt(){return ae===null?ue:1}let Y=n;function mt(R,Z){return t.getContext(R,Z)}let Mt,st,Ae,en,Ke,$e,E,_,N,z,q,H,V,U,B,ce,L,se,ne,ve,Me,Se,pe;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Le,!1),Y===null){let Z="webgl2";if(Y=mt(Z,R),Y===null)throw mt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(R){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ct("WebGLRenderer: "+R.message),R}function Ee(){Mt=new gv(Y),Mt.init(),Me=new $M(Y,Mt),st=new rv(Y,Mt,e,Me),Ae=new JM(Y,Mt),st.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),Q=Y.createFramebuffer(),v=Y.createFramebuffer(),J=Y.createFramebuffer(),en=new yv(Y),Ke=new FM,$e=new KM(Y,Mt,Ae,Ke,st,Me,en),E=new mv(F),_=new Mx(Y),Se=new iv(Y,_),N=new xv(Y,_,en,Se),z=new Mv(Y,N,_,Se,en),se=new vv(Y,st,$e),B=new ov(Ke),q=new UM(F,E,Mt,st,Se,B),H=new nE(F,Ke),V=new BM,U=new WM(Mt),L=new nv(F,E,Ae,z,p,l),ce=new ZM(F,z,st),pe=new iE(Y,en,st,Ae),ne=new sv(Y,Mt,en),ve=new _v(Y,Mt,en),en.programs=q.programs,F.capabilities=st,F.extensions=Mt,F.properties=Ke,F.renderLists=V,F.shadowMap=ce,F.state=Ae,F.info=en}x!==Qn&&(W=new Sv(x,t.width,t.height,a,s,r));let _e=new dd(F,Y);this.xr=_e,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=Mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(R){R!==void 0&&(ue=R,this.setSize(ge,ie,!1))},this.getSize=function(R){return R.set(ge,ie)},this.setSize=function(R,Z,le=!0){if(_e.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=R,ie=Z,t.width=Math.floor(R*ue),t.height=Math.floor(Z*ue),le===!0&&(t.style.width=R+"px",t.style.height=Z+"px"),W!==null&&W.setSize(t.width,t.height),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(ge*ue,ie*ue).floor()},this.setDrawingBufferSize=function(R,Z,le){ge=R,ie=Z,ue=le,t.width=Math.floor(R*le),t.height=Math.floor(Z*le),this.setViewport(0,0,R,Z)},this.setEffects=function(R){if(x===Qn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Z=0;Z<R.length;Z++)if(R[Z].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(te)},this.getViewport=function(R){return R.copy(Te)},this.setViewport=function(R,Z,le,re){R.isVector4?Te.set(R.x,R.y,R.z,R.w):Te.set(R,Z,le,re),Ae.viewport(te.copy(Te).multiplyScalar(bt()).round())},this.getScissor=function(R){return R.copy(Ve)},this.setScissor=function(R,Z,le,re){R.isVector4?Ve.set(R.x,R.y,R.z,R.w):Ve.set(R,Z,le,re),Ae.scissor(P.copy(Ve).multiplyScalar(bt()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(R){Ae.setScissorTest(De=R)},this.setOpaqueSort=function(R){fe=R},this.setTransparentSort=function(R){we=R},this.getClearColor=function(R){return R.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(R=!0,Z=!0,le=!0){let re=0;if(R){let oe=!1;if(ae!==null){let Pe=ae.texture.format;oe=m.has(Pe)}if(oe){let Pe=ae.texture.type,Be=g.has(Pe),Ce=L.getClearColor(),Ne=L.getClearAlpha(),Ge=Ce.r,lt=Ce.g,xt=Ce.b;Be?(S[0]=Ge,S[1]=lt,S[2]=xt,S[3]=Ne,Y.clearBufferuiv(Y.COLOR,0,S)):(A[0]=Ge,A[1]=lt,A[2]=xt,A[3]=Ne,Y.clearBufferiv(Y.COLOR,0,A))}else re|=Y.COLOR_BUFFER_BIT}Z&&(re|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(re|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&Y.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),L.dispose(),V.dispose(),U.dispose(),$e.dispose(),Ke.dispose(),E.dispose(),z.dispose(),N.dispose(),Se.dispose(),pe.dispose(),q.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Pn),_e.removeEventListener("sessionend",ac),Ni.stop()};function Oe(R){R.preventDefault(),oa("WebGLRenderer: Context Lost."),X=!0}function Qe(){oa("WebGLRenderer: Context Restored."),X=!1;let R=en.autoReset,Z=ce.enabled,le=ce.autoUpdate,re=ce.needsUpdate,oe=ce.type;Ee(),en.autoReset=R,ce.enabled=Z,ce.autoUpdate=le,ce.needsUpdate=re,ce.type=oe}function Le(R){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Tt(R){let Z=R.target;Z.removeEventListener("dispose",Tt),Xt(Z)}function Xt(R){Gn(R),Ke.remove(R)}function Gn(R){let Z=Ke.get(R).programs;Z!==void 0&&(Z.forEach(function(le){q.releaseProgram(le)}),R.isShaderMaterial&&q.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,le,re,oe,Pe){Z===null&&(Z=vt);let Be=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Ce=Df(R,Z,le,re,oe);Ae.setMaterial(re,Be);let Ne=le.index,Ge=1;if(re.wireframe===!0){if(Ne=N.getWireframeAttribute(le),Ne===void 0)return;Ge=2}let lt=le.drawRange,xt=le.attributes.position,ke=lt.start*Ge,wt=(lt.start+lt.count)*Ge;Pe!==null&&(ke=Math.max(ke,Pe.start*Ge),wt=Math.min(wt,(Pe.start+Pe.count)*Ge)),Ne!==null?(ke=Math.max(ke,0),wt=Math.min(wt,Ne.count)):xt!=null&&(ke=Math.max(ke,0),wt=Math.min(wt,xt.count));let cn=wt-ke;if(cn<0||cn===1/0)return;Se.setup(oe,re,Ce,le,Ne);let At,qt=ne;if(Ne!==null&&(At=_.get(Ne),qt=ve,qt.setIndex(At)),oe.isMesh)re.wireframe===!0?(Ae.setLineWidth(re.wireframeLinewidth*bt()),qt.setMode(Y.LINES)):qt.setMode(Y.TRIANGLES);else if(oe.isLine){let O=re.linewidth;O===void 0&&(O=1),Ae.setLineWidth(O*bt()),oe.isLineSegments?qt.setMode(Y.LINES):oe.isLineLoop?qt.setMode(Y.LINE_LOOP):qt.setMode(Y.LINE_STRIP)}else oe.isPoints?qt.setMode(Y.POINTS):oe.isSprite&&qt.setMode(Y.TRIANGLES);if(oe.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))qt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let O=oe._multiDrawStarts,j=oe._multiDrawCounts,de=oe._multiDrawCount,be=Ne?_.get(Ne).bytesPerElement:1,et=Ke.get(re).currentProgram.getUniforms();for(let je=0;je<de;je++)et.setValue(Y,"_gl_DrawID",je),qt.render(O[je]/be,j[je])}else if(oe.isInstancedMesh)qt.renderInstances(ke,cn,oe.count);else if(le.isInstancedBufferGeometry){let O=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,j=Math.min(le.instanceCount,O);qt.renderInstances(ke,cn,j)}else qt.render(ke,cn)};function Qi(R,Z,le,re){k!==null&&R.isNodeMaterial&&k.setObject(re,R),Fe===!0&&B.setState(R,le,!1),R.transparent===!0&&R.side===Gt&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,Ui(R,Z,re),R.side=Gi,R.needsUpdate=!0,Ui(R,Z,re),R.side=Gt):Ui(R,Z,re)}this.compile=function(R,Z,le=null){le===null&&(le=R),k!==null&&k.renderStart(R,Z,le),C=U.get(le),C.init(Z),T.push(C),le.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Z.layers)&&(C.pushLight(oe),oe.castShadow&&C.pushShadow(oe))}),R!==le&&R.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Z.layers)&&(C.pushLight(oe),oe.castShadow&&C.pushShadow(oe))}),C.setupLights(),k!==null&&k.updateLights(C.state.lightsArray),at=this.localClippingEnabled,Fe=B.init(this.clippingPlanes,at),Fe===!0&&B.setGlobalState(this.clippingPlanes,Z),k!==null&&ce.render(C.state.shadowsArray,le,Z);let re=new Set;return R.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Pe=oe.material;if(Pe)if(Array.isArray(Pe))for(let Be=0;Be<Pe.length;Be++){let Ce=Pe[Be];Qi(Ce,le,Z,oe),re.add(Ce)}else Qi(Pe,le,Z,oe),re.add(Pe)}),C=T.pop(),k!==null&&k.renderEnd(),re},this.compileAsync=function(R,Z,le=null){let re=this.compile(R,Z,le);return new Promise(oe=>{function Pe(){if(re.forEach(function(Be){let Ne=Ke.get(Be).currentProgram;(Ne===void 0||Ne.isReady())&&re.delete(Be)}),re.size===0){oe(R);return}setTimeout(Pe,10)}Mt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Lr=null;function oc(R){Lr&&Lr(R)}function Pn(){Ni.stop()}function ac(){Ni.start()}let Ni=new Om;Ni.setAnimationLoop(oc),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(R){Lr=R,_e.setAnimationLoop(R),R===null?Ni.stop():Ni.start()},_e.addEventListener("sessionstart",Pn),_e.addEventListener("sessionend",ac),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;k!==null&&k.renderStart(R,Z);let le=_e.enabled===!0&&_e.isPresenting===!0,re=W!==null&&(ae===null||le)&&W.begin(F,ae);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(Z),Z=_e.getCamera()),R.isScene===!0&&R.onBeforeRender(F,R,Z,ae),C=U.get(R,T.length),C.init(Z),C.state.textureUnits=$e.getTextureUnits(),T.push(C),xe.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Ie.setFromArrayCamera(Z):Re.setFromProjectionMatrix(xe,fi,Z.reversedDepth),at=this.localClippingEnabled,Fe=B.init(this.clippingPlanes,at),I=V.get(R,y.length),I.init(),y.push(I),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Be=F.xr.getDepthSensingMesh();Be!==null&&Dr(Be,Z,-1/0,F.sortObjects)}Dr(R,Z,0,F.sortObjects),I.finish(),k!==null&&k.updateLights(C.state.lightsArray),F.sortObjects===!0&&I.sort(fe,we),Dt=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Dt&&L.addToRenderList(I,R),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&B.beginShadows();let oe=C.state.shadowsArray;if(ce.render(oe,R,Z),Fe===!0&&B.endShadows(),(re&&W.hasRenderPass())===!1){let Be=I.opaque,Ce=I.transmissive;if(C.setupLights(),Z.isArrayCamera){let Ne=Z.cameras;if(Ce.length>0)for(let Ge=0,lt=Ne.length;Ge<lt;Ge++){let xt=Ne[Ge];Go(Be,Ce,R,xt)}Dt&&L.render(R);for(let Ge=0,lt=Ne.length;Ge<lt;Ge++){let xt=Ne[Ge];cc(I,R,xt,xt.viewport)}}else Ce.length>0&&Go(Be,Ce,R,Z),Dt&&L.render(R),cc(I,R,Z)}ae!==null&&G===0&&($e.updateMultisampleRenderTarget(ae),$e.updateRenderTargetMipmap(ae)),re&&W.end(F),R.isScene===!0&&R.onAfterRender(F,R,Z),Se.resetDefaultState(),D=-1,ee=null,T.pop(),T.length>0?(C=T[T.length-1],$e.setTextureUnits(C.state.textureUnits),Fe===!0&&B.setGlobalState(F.clippingPlanes,C.state.camera)):C=null,y.pop(),y.length>0?I=y[y.length-1]:I=null,k!==null&&k.renderEnd()};function Dr(R,Z,le,re){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)le=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)C.pushLight(R),R.castShadow&&C.pushShadow(R);else if(R.isSprite){let Be=Z.isArrayCamera?Ie:Re;if(!R.frustumCulled||R.intersectsFrustum(Be)){re&&ht.setFromMatrixPosition(R.matrixWorld).applyMatrix4(xe);let Ce=z.update(R),Ne=R.material;Ne.visible&&I.push(R,Ce,Ne,le,ht.z,null,Z)}}else if(R.isMesh||R.isLine||R.isPoints){let Be=Z.isArrayCamera?Ie:Re;if(!R.frustumCulled||R.intersectsFrustum(Be)){let Ce=z.update(R),Ne=R.material;if(re&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ht.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ht.copy(Ce.boundingSphere.center)),ht.applyMatrix4(R.matrixWorld).applyMatrix4(xe)),Array.isArray(Ne)){let Ge=Ce.groups;for(let lt=0,xt=Ge.length;lt<xt;lt++){let ke=Ge[lt],wt=Ne[ke.materialIndex];wt&&wt.visible&&I.push(R,Ce,wt,le,ht.z,ke,Z)}}else Ne.visible&&I.push(R,Ce,Ne,le,ht.z,null,Z)}}}let Pe=R.children;for(let Be=0,Ce=Pe.length;Be<Ce;Be++)Dr(Pe[Be],Z,le,re)}function cc(R,Z,le,re){let{opaque:oe,transmissive:Pe,transparent:Be}=R;C.setupLightsView(le),Fe===!0&&B.setGlobalState(F.clippingPlanes,le),re&&Ae.viewport(te.copy(re)),oe.length>0&&js(oe,Z,le),Pe.length>0&&js(Pe,Z,le),Be.length>0&&js(Be,Z,le),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Go(R,Z,le,re){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[re.id]===void 0){let ke=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[re.id]=new ri(1,1,{generateMipmaps:!0,type:ke?Ri:Qn,minFilter:$n,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Pe=C.state.transmissionRenderTarget[re.id],Be=re.viewport||te;Pe.setSize(Be.z*F.transmissionResolutionScale,Be.w*F.transmissionResolutionScale);let Ce=F.getRenderTarget(),Ne=F.getActiveCubeFace(),Ge=F.getActiveMipmapLevel();F.setRenderTarget(Pe),F.getClearColor(K),me=F.getClearAlpha(),me<1&&F.setClearColor(16777215,.5),F.clear(),Dt&&L.render(le);let lt=F.toneMapping;F.toneMapping=Wi;let xt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),C.setupLightsView(re),Fe===!0&&B.setGlobalState(F.clippingPlanes,re),js(R,le,re),$e.updateMultisampleRenderTarget(Pe),$e.updateRenderTargetMipmap(Pe),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let wt=0,cn=Z.length;wt<cn;wt++){let At=Z[wt],{object:qt,geometry:O,material:j,group:de}=At;if(j.side===Gt&&qt.layers.test(re.layers)){let be=j.side;j.side=Mn,j.needsUpdate=!0,lc(qt,le,re,O,j,de),j.side=be,j.needsUpdate=!0,ke=!0}}ke===!0&&($e.updateMultisampleRenderTarget(Pe),$e.updateRenderTargetMipmap(Pe))}F.setRenderTarget(Ce,Ne,Ge),F.setClearColor(K,me),xt!==void 0&&(re.viewport=xt),F.toneMapping=lt}function js(R,Z,le){let re=Z.isScene===!0?Z.overrideMaterial:null;for(let oe=0,Pe=R.length;oe<Pe;oe++){let Be=R[oe],{object:Ce,geometry:Ne,group:Ge}=Be,lt=Be.material;lt.allowOverride===!0&&re!==null&&(lt=re),Ce.layers.test(le.layers)&&lc(Ce,Z,le,Ne,lt,Ge)}}function lc(R,Z,le,re,oe,Pe){k!==null&&oe.isNodeMaterial&&k.setObject(R,oe),R.onBeforeRender(F,Z,le,re,oe,Pe),R.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),oe.onBeforeRender(F,Z,le,re,R,Pe),oe.transparent===!0&&oe.side===Gt&&oe.forceSinglePass===!1?(oe.side=Mn,oe.needsUpdate=!0,F.renderBufferDirect(le,Z,re,oe,R,Pe),oe.side=Gi,oe.needsUpdate=!0,F.renderBufferDirect(le,Z,re,oe,R,Pe),oe.side=Gt):F.renderBufferDirect(le,Z,re,oe,R,Pe),R.onAfterRender(F,Z,le,re,oe,Pe)}function uc(R){let Z=0;for(let le of R)le.texture!==null&&Z++;return Z}function Ui(R,Z,le){Z.isScene!==!0&&(Z=vt);let re=Ke.get(R),oe=C.state.lights,Pe=C.state.shadowsArray,Be=oe.state.version,Ce=q.getParameters(R,oe.state,Pe,Z,le,C.state.lightProbeGridArray),Ne=q.getProgramCacheKey(Ce),Ge=re.programs;re.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Z.environment:null,re.fog=Z.fog;let lt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;re.envMap=E.get(R.envMap||re.environment,lt),re.envMapRotation=re.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",Tt),Ge=new Map,re.programs=Ge,re.programVariants=new Map);let xt=Ge.get(Ne);if(xt!==void 0){if(re.currentProgram===xt&&re.lightsStateVersion===Be)return Js(R,Ce),xt}else Ce.uniforms=q.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,le,Ce),R.onBeforeCompile(Ce,F),xt=q.acquireProgram(Ce,Ne),Ge.set(Ne,xt),re.uniforms=Ce.uniforms;let ke=re.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ke.clippingPlanes=B.uniform),Js(R,Ce),re.needsLights=Nf(R),re.lightsStateVersion=Be,re.needsLights&&(ke.ambientLightColor.value=oe.state.ambient,ke.lightProbe.value=oe.state.probe,ke.sunLights.value=oe.state.sun,ke.sunLightShadows.value=oe.state.sunShadow,ke.directionalLights.value=oe.state.directional,ke.directionalLightShadows.value=oe.state.directionalShadow,ke.spotLights.value=oe.state.spot,ke.spotLightShadows.value=oe.state.spotShadow,ke.rectAreaLights.value=oe.state.rectArea,ke.ltc_1.value=oe.state.rectAreaLTC1,ke.ltc_2.value=oe.state.rectAreaLTC2,ke.pointLights.value=oe.state.point,ke.pointLightShadows.value=oe.state.pointShadow,ke.hemisphereLights.value=oe.state.hemi,ke.sunShadowMatrix.value=oe.state.sunShadowMatrix,ke.sunShadowCascade.value=oe.state.sunShadowCascade,ke.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,ke.spotLightMatrix.value=oe.state.spotLightMatrix,ke.spotLightMap.value=oe.state.spotLightMap,ke.pointShadowMatrix.value=oe.state.pointShadowMatrix),re.numLightProbeGrids=uc(C.state.lightProbeGridArray),re.currentProgram=xt,re.uniformsList=null,xt}function hc(R,Z,le,re,oe){let Pe=Ke.get(R),Be=Pe.currentProgram.id+","+re+","+oe,Ce=Pe.programVariants.get(Be);return Ce===void 0?(Ce=Ui(R,Z,le),Pe.programVariants.set(Be,Ce)):(Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=re,Pe.toneMapping=oe),Ce}function Zs(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=Mo.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function Js(R,Z){let le=Ke.get(R);le.outputColorSpace=Z.outputColorSpace,le.batching=Z.batching,le.batchingColor=Z.batchingColor,le.instancing=Z.instancing,le.instancingColor=Z.instancingColor,le.instancingMorph=Z.instancingMorph,le.skinning=Z.skinning,le.morphTargets=Z.morphTargets,le.morphNormals=Z.morphNormals,le.morphColors=Z.morphColors,le.morphTargetsCount=Z.morphTargetsCount,le.numClippingPlanes=Z.numClippingPlanes,le.numIntersection=Z.numClipIntersection,le.vertexAlphas=Z.vertexAlphas,le.vertexTangents=Z.vertexTangents,le.toneMapping=Z.toneMapping}function Df(R,Z,le,re,oe){Z.isScene!==!0&&(Z=vt),$e.resetTextureUnits();let Pe=Z.fog,Be=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?Z.environment:null,Ce=ae===null?F.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Et.workingColorSpace,Ne=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Ge=E.get(re.envMap||Be,Ne),lt=re.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,xt=!!le.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),ke=!!le.morphAttributes.position,wt=!!le.morphAttributes.normal,cn=!!le.morphAttributes.color,At=Wi;re.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(At=F.toneMapping);let qt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,O=qt!==void 0?qt.length:0,j=Ke.get(re),de=C.state.lights;if(Fe===!0&&(at===!0||R!==ee)){let zt=R===ee&&re.id===D;B.setState(re,R,zt)}let be=!1,et=!1;re.version===j.__version?j.needsLights&&j.lightsStateVersion!==de.state.version||oe.isBatchedMesh&&j.batching===!1||!oe.isBatchedMesh&&j.batching===!0||oe.isBatchedMesh&&j.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&j.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&j.instancing===!1||!oe.isInstancedMesh&&j.instancing===!0||oe.isSkinnedMesh&&j.skinning===!1||!oe.isSkinnedMesh&&j.skinning===!0||oe.isInstancedMesh&&j.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&j.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&j.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&j.instancingMorph===!1&&oe.morphTexture!==null||j.envMap!==Ge||re.fog===!0&&j.fog!==Pe||j.numClippingPlanes!==void 0&&(j.numClippingPlanes!==B.numPlanes||j.numIntersection!==B.numIntersection)||j.vertexAlphas!==lt||j.vertexTangents!==xt||j.morphTargets!==ke||j.morphNormals!==wt||j.morphColors!==cn||j.morphTargetsCount!==O||j.numLightProbeGrids!==uc(C.state.lightProbeGridArray)?be=!0:(j.outputColorSpace!==Ce||j.toneMapping!==At)&&(et=!0):(be=!0,j.__version=re.version);let je=j.currentProgram;(be===!0||et===!0)&&(je=et===!0?hc(re,Z,oe,Ce,At):Ui(re,Z,oe),k&&re.isNodeMaterial&&k.onUpdateProgram(re,je,j));let Rt=!1,gn=!1,Pt=!1,ot=je.getUniforms(),Ht=j.uniforms;if(Ae.useProgram(je.program)&&(Rt=!0,gn=!0,Pt=!0),re.id!==D&&(D=re.id,gn=!0),Rt||ee!==R){Ae.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ot.setValue(Y,"projectionMatrix",R.projectionMatrix),ot.setValue(Y,"viewMatrix",R.matrixWorldInverse);let An=ot.map.cameraPosition;An!==void 0&&An.setValue(Y,yt.setFromMatrixPosition(R.matrixWorld)),st.logarithmicDepthBuffer&&ot.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&ot.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),ee!==R&&(ee=R,gn=!0,Pt=!0)}if(j.needsLights&&(de.state.sunShadowMap.length>0&&ot.setValue(Y,"sunShadowMap",de.state.sunShadowMap,$e),de.state.directionalShadowMap.length>0&&ot.setValue(Y,"directionalShadowMap",de.state.directionalShadowMap,$e),de.state.spotShadowMap.length>0&&ot.setValue(Y,"spotShadowMap",de.state.spotShadowMap,$e),de.state.pointShadowMap.length>0&&ot.setValue(Y,"pointShadowMap",de.state.pointShadowMap,$e)),oe.isSkinnedMesh){ot.setOptional(Y,oe,"bindMatrix"),ot.setOptional(Y,oe,"bindMatrixInverse");let zt=oe.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),ot.setValue(Y,"boneTexture",zt.boneTexture,$e))}oe.isBatchedMesh&&(ot.setOptional(Y,oe,"batchingTexture"),ot.setValue(Y,"batchingTexture",oe._matricesTexture,$e),ot.setOptional(Y,oe,"batchingIdTexture"),ot.setValue(Y,"batchingIdTexture",oe._indirectTexture,$e),ot.setOptional(Y,oe,"batchingColorTexture"),oe._colorsTexture!==null&&ot.setValue(Y,"batchingColorTexture",oe._colorsTexture,$e));let hn=le.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&se.update(oe,le,je),(gn||j.receiveShadow!==oe.receiveShadow)&&(j.receiveShadow=oe.receiveShadow,ot.setValue(Y,"receiveShadow",oe.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&Z.environment!==null&&(Ht.envMapIntensity.value=Z.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=rE()),gn){if(ot.setValue(Y,"toneMappingExposure",F.toneMappingExposure),j.needsLights&&Nr(Ht,Pt),Pe&&re.fog===!0&&H.refreshFogUniforms(Ht,Pe),H.refreshMaterialUniforms(Ht,re,ue,ie,C.state.transmissionRenderTarget[R.id]),j.needsLights&&j.numLightProbeGrids>0){let zt=b,An=0;for(let es of C.state.lightProbeGridArray)es.texture!==null&&(zt.textures[An]=es.texture,zt.min[An]=es.boundingBox.min,zt.max[An]=es.boundingBox.max,zt.resolution[An]=es.resolution,An++);for(let es in zt)zt[es].length=An;Ht.probesSH.value=zt.textures,Ht.probesMin.value=zt.min,Ht.probesMax.value=zt.max,Ht.probesResolution.value=zt.resolution}Mo.upload(Y,Zs(j),Ht,$e)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Mo.upload(Y,Zs(j),Ht,$e),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&ot.setValue(Y,"center",oe.center),ot.setValue(Y,"modelViewMatrix",oe.modelViewMatrix),ot.setValue(Y,"normalMatrix",oe.normalMatrix),ot.setValue(Y,"modelMatrix",oe.matrixWorld),re.uniformsGroups!==void 0){let zt=re.uniformsGroups;for(let An=0,es=zt.length;An<es;An++){let Uf=zt[An];pe.update(Uf,je),pe.bind(Uf,je)}}return je}function Nr(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.sunLights.needsUpdate=Z,R.sunLightShadows.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function Nf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(R,Z,le){let re=Ke.get(R);re.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ke.get(R.texture).__webglTexture=Z,Ke.get(R.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:le,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Z){let le=Ke.get(R);le.__webglFramebuffer=Z,le.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,le=0){ae=R,$=Z,G=le;let re=null,oe=!1,Pe=!1;if(R){let Ce=Ke.get(R);if(Ce.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(Y.FRAMEBUFFER,Ce.__webglFramebuffer),te.copy(R.viewport),P.copy(R.scissor),he=R.scissorTest,Ae.viewport(te),Ae.scissor(P),Ae.setScissorTest(he),D=-1;return}else if(Ce.__webglFramebuffer===void 0)$e.setupRenderTarget(R);else if(Ce.__hasExternalTextures)$e.rebindTextures(R,Ke.get(R.texture).__webglTexture,Ke.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let lt=R.depthTexture;if(Ce.__boundDepthTexture!==lt){if(lt!==null&&Ke.has(lt)&&(R.width!==lt.image.width||R.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(R)}}let Ne=R.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Pe=!0);let Ge=Ke.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[Z])?re=Ge[Z][le]:re=Ge[Z],oe=!0):R.samples>0&&$e.useMultisampledRTT(R)===!1?re=Ke.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?re=Ge[le]:re=Ge,te.copy(R.viewport),P.copy(R.scissor),he=R.scissorTest}else te.copy(Te).multiplyScalar(ue).floor(),P.copy(Ve).multiplyScalar(ue).floor(),he=De;if(le!==0&&(re=Q),Ae.bindFramebuffer(Y.FRAMEBUFFER,re)&&Ae.drawBuffers(R,re),Ae.viewport(te),Ae.scissor(P),Ae.setScissorTest(he),oe){let Ce=Ke.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ce.__webglTexture,le)}else if(Pe){let Ce=Z;for(let Ne=0;Ne<R.textures.length;Ne++){let Ge=Ke.get(R.textures[Ne]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Ne,Ge.__webglTexture,le,Ce)}}else if(R!==null&&le!==0){let Ce=Ke.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ce.__webglTexture,le)}D=-1};function dc(R){let Z=Ke.get(R);return(Z.__readFormat!==R.format||Z.__readType!==R.type)&&(Z.__readFormat=R.format,Z.__readType=R.type,Z.__formatReadable=st.textureFormatReadable(R.format),Z.__typeReadable=st.textureTypeReadable(R.type)),Z}this.readRenderTargetPixels=function(R,Z,le,re,oe,Pe,Be,Ce=0){if(!(R&&R.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Ne=Ne[Be],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){Ae.bindFramebuffer(Y.FRAMEBUFFER,Ne);try{let Ge=R.textures[Ce],lt=Ge.format,xt=Ge.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ce);let ke=dc(Ge);if(ke.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-re&&le>=0&&le<=R.height-oe&&Y.readPixels(Z,le,re,oe,Me.convert(lt),Me.convert(xt),Pe)}finally{let Ge=ae!==null?Ke.get(ae).__webglFramebuffer:null;Ae.bindFramebuffer(Y.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,Z,le,re,oe,Pe,Be,Ce=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Ne=Ne[Be],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(Z>=0&&Z<=R.width-re&&le>=0&&le<=R.height-oe){Ae.bindFramebuffer(Y.FRAMEBUFFER,Ne);let Ge=R.textures[Ce],lt=Ge.format,xt=Ge.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ce);let ke=dc(Ge);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,wt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Pe.byteLength,Y.STREAM_READ),Y.readPixels(Z,le,re,oe,Me.convert(lt),Me.convert(xt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let cn=ae!==null?Ke.get(ae).__webglFramebuffer:null;Ae.bindFramebuffer(Y.FRAMEBUFFER,cn);let At=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await lm(Y,At,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,wt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Pe),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(wt),Y.deleteSync(At),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Z=null,le=0){let re=Math.pow(2,-le),oe=Math.floor(R.image.width*re),Pe=Math.floor(R.image.height*re),Be=Z!==null?Z.x:0,Ce=Z!==null?Z.y:0;$e.setTexture2D(R,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,le,0,0,Be,Ce,oe,Pe),Ae.unbindTexture()},this.copyTextureToTexture=function(R,Z,le=null,re=null,oe=0,Pe=0){let Be,Ce,Ne,Ge,lt,xt,ke,wt,cn,At=R.isCompressedTexture?R.mipmaps[Pe]:R.image;if(le!==null)Be=le.max.x-le.min.x,Ce=le.max.y-le.min.y,Ne=le.isBox3?le.max.z-le.min.z:1,Ge=le.min.x,lt=le.min.y,xt=le.isBox3?le.min.z:0;else{let ot=Math.pow(2,-oe);Be=Math.floor(At.width*ot),Ce=Math.floor(At.height*ot),R.isDataArrayTexture?Ne=At.depth:R.isData3DTexture?Ne=Math.floor(At.depth*ot):Ne=1,Ge=0,lt=0,xt=0}re!==null?(ke=re.x,wt=re.y,cn=re.z):(ke=0,wt=0,cn=0);let qt=Me.convert(Z.format),O=Me.convert(Z.type),j;Z.isData3DTexture?($e.setTexture3D(Z,0),j=Y.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?($e.setTexture2DArray(Z,0),j=Y.TEXTURE_2D_ARRAY):($e.setTexture2D(Z,0),j=Y.TEXTURE_2D),Ae.activeTexture(Y.TEXTURE0),Ae.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,Z.flipY),Ae.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Ae.pixelStorei(Y.UNPACK_ALIGNMENT,Z.unpackAlignment);let de=Ae.getParameter(Y.UNPACK_ROW_LENGTH),be=Ae.getParameter(Y.UNPACK_IMAGE_HEIGHT),et=Ae.getParameter(Y.UNPACK_SKIP_PIXELS),je=Ae.getParameter(Y.UNPACK_SKIP_ROWS),Rt=Ae.getParameter(Y.UNPACK_SKIP_IMAGES);Ae.pixelStorei(Y.UNPACK_ROW_LENGTH,At.width),Ae.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,At.height),Ae.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ge),Ae.pixelStorei(Y.UNPACK_SKIP_ROWS,lt),Ae.pixelStorei(Y.UNPACK_SKIP_IMAGES,xt);let gn=R.isDataArrayTexture||R.isData3DTexture,Pt=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){let ot=Ke.get(R),Ht=Ke.get(Z),hn=Ke.get(ot.__renderTarget),zt=Ke.get(Ht.__renderTarget);Ae.bindFramebuffer(Y.READ_FRAMEBUFFER,hn.__webglFramebuffer),Ae.bindFramebuffer(Y.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let An=0;An<Ne;An++)gn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.get(R).__webglTexture,oe,xt+An),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.get(Z).__webglTexture,Pe,cn+An)),Y.blitFramebuffer(Ge,lt,Ge+Be,lt+Ce,ke,wt,ke+Be,wt+Ce,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ae.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(oe!==0||R.isRenderTargetTexture||Ke.has(R)){let ot=Ke.get(R),Ht=Ke.get(Z);Ae.bindFramebuffer(Y.READ_FRAMEBUFFER,v),Ae.bindFramebuffer(Y.DRAW_FRAMEBUFFER,J);for(let hn=0;hn<Ne;hn++)gn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ot.__webglTexture,oe,xt+hn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ot.__webglTexture,oe),Pt?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ht.__webglTexture,Pe,cn+hn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ht.__webglTexture,Pe),oe!==0?Y.blitFramebuffer(Ge,lt,Ge+Be,lt+Ce,ke,wt,ke+Be,wt+Ce,Y.COLOR_BUFFER_BIT,Y.NEAREST):Pt?Y.copyTexSubImage3D(j,Pe,ke,wt,cn+hn,Ge,lt,Be,Ce):Y.copyTexSubImage2D(j,Pe,ke,wt,Ge,lt,Be,Ce);Ae.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Pt?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(j,Pe,ke,wt,cn,Be,Ce,Ne,qt,O,At.data):Z.isCompressedArrayTexture?Y.compressedTexSubImage3D(j,Pe,ke,wt,cn,Be,Ce,Ne,qt,At.data):Y.texSubImage3D(j,Pe,ke,wt,cn,Be,Ce,Ne,qt,O,At):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Pe,ke,wt,Be,Ce,qt,O,At.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Pe,ke,wt,At.width,At.height,qt,At.data):Y.texSubImage2D(Y.TEXTURE_2D,Pe,ke,wt,Be,Ce,qt,O,At);Ae.pixelStorei(Y.UNPACK_ROW_LENGTH,de),Ae.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,be),Ae.pixelStorei(Y.UNPACK_SKIP_PIXELS,et),Ae.pixelStorei(Y.UNPACK_SKIP_ROWS,je),Ae.pixelStorei(Y.UNPACK_SKIP_IMAGES,Rt),Pe===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&Y.generateMipmap(j),Ae.unbindTexture()},this.initRenderTarget=function(R){Ke.get(R).__webglFramebuffer===void 0&&$e.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$e.setTextureCube(R,0):R.isData3DTexture?$e.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$e.setTexture2DArray(R,0):$e.setTexture2D(R,0),Ae.unbindTexture()},this.resetState=function(){$=0,G=0,ae=null,Ae.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};function Sr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new $t;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=jm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let p=jm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function jm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new nn(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let x=u.getComponent(d,p);a.setComponent(d+h,p,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function fd(i,e){if(e===Gh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===vo||e===Da){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===vo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Vs(i){let e=new Map,t=new Map,n=i.clone();return Zm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Zm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Zm(i.children[n],e.children[n],t)}var Ci=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new lu(t,St.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lu(t,St.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=_s.extractUrlBase(e);o=_s.resolveURL(c,this.path)}else o=_s.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ho(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===eg){try{o[St.KHR_BINARY_GLTF]=new Ud(e)}catch(h){s&&s(h);return}r=JSON.parse(o[St.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case St.KHR_MATERIALS_UNLIT:o[h]=new _d;break;case St.KHR_DRACO_MESH_COMPRESSION:o[h]=new Fd(r,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:o[h]=new Od;break;case St.KHR_MESH_QUANTIZATION:o[h]=new Bd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function oE(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function rn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xd=class{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new He(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Xn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new xs(u),c.distance=h;break;case"spot":c=new pr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},_d=class{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return gt}extendParams(e,t,n){let s=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(r,r)}return Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Lt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(r[0],r[1],r[2],Xn),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Rd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(r[0],r[1],r[2],Xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Lt)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ld=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Dd=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},lu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Nd=class{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==gi.TRIANGLES&&c.mode!==gi.TRIANGLE_STRIP&&c.mode!==gi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let x=new nt,m=new w,g=new dt,S=new w(1,1,1),A=new Bn(p.geometry,p.material,d);for(let I=0;I<d;I++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,I),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,I),l.SCALE&&S.fromBufferAttribute(l.SCALE,I),A.setMatrixAt(I,x.compose(m,g,S));let b=null;for(let I in l)if(I==="_COLOR_0"){let C=l[I];A.instanceColor=new us(C.array,C.itemSize,C.normalized)}else if(I!=="TRANSLATION"&&I!=="ROTATION"&&I!=="SCALE"){if(b===null){let y=A.geometry;b=new $t,b.name=y.name;for(let T in y.attributes)b.setAttribute(T,y.attributes[T]);for(let T in y.morphAttributes)b.morphAttributes[T]=y.morphAttributes[T];y.index!==null&&b.setIndex(y.index),b.morphTargetsRelative=y.morphTargetsRelative;for(let T of y.groups)b.addGroup(T.start,T.count,T.materialIndex);y.boundingBox!==null&&(b.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(b.boundingSphere=y.boundingSphere.clone()),b.drawRange.start=y.drawRange.start,b.drawRange.count=y.drawRange.count,b.userData=Object.assign({},y.userData),A.geometry=b}let C=l[I];b.setAttribute(I,new us(C.array,C.itemSize,C.normalized))}kt.prototype.copy.call(A,p),this.parser.assignFinalMaterial(A),f.push(A)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},eg="glTF",za=12,Jm={JSON:1313821514,BIN:5130562},Ud=class{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==eg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-za,r=new DataView(e,za),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Jm.JSON){let c=new Uint8Array(e,za+o,a);this.content=n.decode(c)}else if(l===Jm.BIN){let c=za+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=zd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=zd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=bo[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}h(f)},a,c,Xn,d)})})}},Od=class{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Bd=class{constructor(){this.name=St.KHR_MESH_QUANTIZATION}},uu=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,S=1-m,A=g-d+h;for(let b=0;b!==a;b++){let I=o[x+b+a],C=o[x+b+l]*u,y=o[p+b+a],T=o[p+b]*u;r[b]=S*I+A*C+m*y+g*T}return r}},aE=new dt,Hd=class extends uu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return aE.fromArray(r).normalize().toArray(r),r}},gi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},bo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Km={9728:dn,9729:_n,9984:xl,9985:_o,9986:yr,9987:$n},$m={33071:di,33648:to,10497:Bi},pd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cE={CUBICSPLINE:void 0,LINEAR:rr,STEP:sr},md={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lE(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gi})),i.DefaultMaterial}function br(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function uE(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function hE(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dE(i){let e,t=i.extensions&&i.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gd(t.attributes):e=i.indices+":"+gd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gd(i.targets[n]);return e}function gd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Vd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var pE=new nt,kd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new oE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ya(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ea(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ho(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return br(r,a,s),ji(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(_s.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=pd[s.type],a=bo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new nn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=pd[s.type],c=bo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(f&&f!==h){let g=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,A=t.cache.get(S);A||(x=new c(a,g*f,s.count*f/u),A=new cr(x,f/u),t.cache.add(S,A)),m=new Ds(A,l,d%f/u,p)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),m=new nn(x,l,p);if(s.sparse!==void 0){let g=pd.SCALAR,S=bo[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,I=new S(o[1],A,s.sparse.count*g),C=new c(o[2],b,s.sparse.count*l);a!==null&&(m=new nn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,T=I.length;y<T;y++){let W=I[y];if(m.setX(W,C[y*l]),l>=2&&m.setY(W,C[y*l+1]),l>=3&&m.setZ(W,C[y*l+2]),l>=4&&m.setW(W,C[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Km[d.magFilter]||_n,u.minFilter=Km[d.minFilter]||$n,u.wrapS=$m[d.wrapS]||Bi,u.wrapT=$m[d.wrapT]||Bi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==dn&&u.minFilter!==_n,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new yn(m);g.needsUpdate=!0,f(g)}),t.load(_s.resolveURL(d,r.path),x,void 0,p)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),ji(d,o),d.userData.mimeType=o.mimeType||fE(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[St.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Hi,Fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Fs,Fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return pt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[St.KHR_MATERIALS_UNLIT]){let h=s[St.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Xn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Lt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Gt);let u=r.alphaMode||md.OPAQUE;if(u===md.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===md.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==gt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==gt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==gt){let h=r.emissiveFactor;a.emissive=new He().setRGB(h[0],h[1],h[2],Xn)}return r.emissiveTexture!==void 0&&o!==gt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ji(h,r),t.associations.set(h,{materials:e}),r.extensions&&br(s,h,r),h})}createUniqueName(e){let t=Yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Qm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=dE(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[St.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Qm(new $t,c,t),c.mode===gi.TRIANGLE_STRIP?d=d.then(f=>fd(f,Da)):c.mode===gi.TRIANGLE_FAN&&(d=d.then(f=>fd(f,vo))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?lE(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],m=o[f],g,S=c[f];if(m.mode===gi.TRIANGLES||m.mode===gi.TRIANGLE_STRIP||m.mode===gi.TRIANGLE_FAN||m.mode===void 0){let A=r.isSkinnedMesh===!0,b=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");A&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=A&&b?new ha(x,S):new ye(x,S),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===gi.LINES)g=new ur(x,S);else if(m.mode===gi.LINE_STRIP)g=new lr(x,S);else if(m.mode===gi.LINE_LOOP)g=new fa(x,S);else if(m.mode===gi.POINTS)g=new hs(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&hE(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ji(g,r),m.extensions&&br(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&br(s,h[0],r),h[0];let d=new ut;r.extensions&&br(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xn(iu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new mr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new nt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new da(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],x=f.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,S=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",S)),c.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let A=0,b=d.length;A<b;A++){let I=d[A],C=f[A],y=p[A],T=x[A],W=m[A];if(I===void 0)continue;I.updateMatrix&&I.updateMatrix();let F=n._createAnimationTracks(I,C,y,T,W);if(F)for(let X=0;X<F.length;X++)g.push(F[X])}let S=new dr(r,void 0,g);return ji(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,pE)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new w().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new lo:c.length>1?u=new ut:c.length===1?u=c[0]:u=new kt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ji(u,r),r.extensions&&br(n,u,r),r.matrix!==void 0){let h=new nt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ut;n.name&&(r.name=s.createUniqueName(n.name)),ji(r,n),n.extensions&&br(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(Vs(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Fn||d instanceof yn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ks[r.path]===ks.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(ks[r.path]){case ks.weights:u=ps;break;case ks.rotation:u=ms;break;case ks.translation:case ks.scale:u=Os;break;default:n.itemSize===1?u=ps:u=Os;break}let h=s.interpolation!==void 0?cE[s.interpolation]:rr,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new u(l[f]+"."+ks[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ms?Hd:uu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function mE(i,e,t){let n=e.attributes,s=new ln;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),a.normalized){let u=Vd(bo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new w,l=new w;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Vd(bo[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Qm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=zd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Et.workingColorSpace!==Xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),ji(i,e),mE(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?uE(i,e.targets,t):i})}function tg(i,e){let t=i.geometry,n=t.attributes.position,s=i.skeleton,r=k=>s.bones.findIndex(Q=>k.test(Q.name)),o=k=>new w().setFromMatrixPosition(s.boneInverses[k].clone().invert()),a=r(/Head$/),l=r(/Neck$/),c=r(/LeftShoulder$/),u=r(/RightShoulder$/),h=r(/LeftFoot$/),d=r(/LeftToeBase$/);if([a,l,c,u].some(k=>k<0))return null;let f=o(a),p=o(l),x=new w(0,1,0),m=o(c).sub(o(u));m.addScaledVector(x,-m.dot(x)).normalize();let g=new w().crossVectors(m,x).normalize();h>=0&&d>=0&&o(d).sub(o(h)).dot(g)<0&&g.negate();let S=r(/HeadTop_End$/),A=S>=0?o(S).distanceTo(f):1.4*f.distanceTo(p),b=new w,I=new Float32Array(n.count),C=new Float32Array(n.count),y=.2225*A,T=k=>(k=Math.max(0,Math.min(1,k)),k*k*(3-2*k));for(let k=0;k<n.count;k++){b.fromBufferAttribute(n,k).sub(f);let Q=b.dot(x)/A,v=b.dot(g)/A,J=Math.abs(b.dot(m))/A;if(v<.05||Q>.245||Q<-.3)continue;let $=T((.2224-Q)/.0018)*T((Q+.28)/.18),G=1-T((J-.12)/.25),ae=T((v-.05)/.2);I[k]=$*G*ae}t.setAttribute("jawW",new nn(I,1)),t.setAttribute("gapW",new nn(C,1));let W=f.clone().addScaledVector(x,.2*A).addScaledVector(g,-.05*A),F={uAbre:{value:0},uPivo:{value:W},uEixo:{value:m.clone()},uSinal:{value:1},uH:{value:f.clone()},uUp:{value:x.clone()},uLat:{value:m.clone()},uFr:{value:g.clone()},uA:{value:A},uYL:{value:y}},X=k=>{k.onBeforeCompile=Q=>{Object.assign(Q.uniforms,F),Q.vertexShader=`attribute float jawW;
attribute float gapW;
varying float vGap;
varying vec3 vBind;
varying float vW;
uniform float uAbre;
uniform float uSinal;
uniform vec3 uPivo;
uniform vec3 uEixo;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vGap = gapW * uAbre; vBind = position; vW = jawW;
        { float a = uAbre * jawW * uSinal; vec3 r = transformed - uPivo; float c = cos(a), s = sin(a);
          transformed = uPivo + r * c + cross(uEixo, r) * s + uEixo * dot(uEixo, r) * (1.0 - c); }`),Q.fragmentShader=`float bocaM = 0.0;
float bocaD = 0.0;
varying float vGap;
varying vec3 vBind;
varying float vW;
uniform float uAbre;
uniform vec3 uH;
uniform vec3 uUp;
uniform vec3 uLat;
uniform vec3 uFr;
uniform float uA;
uniform float uYL;
`+Q.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        { vec3 d = vBind - uH; float u = dot(d, uUp) / uA, l = dot(d, uLat) / uA, f = dot(d, uFr) / uA;
          float ab = clamp(uAbre / .03, 0.0, 1.0);
          // o que foi esticado entre o l\xE1bio de cima (peso 0) e o de baixo (peso 1) vira o "buraco" da boca
          float tt = .12 + .3 * ab; float est = smoothstep(.0, .015, vW) * (1.0 - smoothstep(tt * .6, tt, vW));
          float zona = (1.0 - smoothstep(.12, .16, abs(l))) * smoothstep(.17, .2, u) * (1.0 - smoothstep(.27, .3, u)) * smoothstep(.42, .48, f);
          float e = pow(l / .085, 2.0) + pow((u - .2225) / (.003 + .005 * ab), 2.0);
          float elip = (1.0 - smoothstep(.6, 1.0, e)) * smoothstep(.42, .48, f);
          float m = max(smoothstep(.0, .45, est * zona), elip) * smoothstep(.0, .12, ab);
          bocaM = m; bocaD = 0.0; }`).replace("#include <opaque_fragment>",`outgoingLight = mix(outgoingLight, mix(vec3(.06, .02, .015), vec3(.62, .57, .5), bocaD), bocaM * .88);
#include <opaque_fragment>`)},k.customProgramCacheKey=()=>"boca-julius",k.needsUpdate=!0};return X(i.material),{uni:F,prep:X,n:I.filter(k=>k>0).length,ng:C.filter(k=>k>0).length}}var hu=class extends ar{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new qe;e.deleteAttribute("uv");let t=new pt({side:Mn}),n=new pt,s=new xs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ye(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Bn(e,n,6),a=new kt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ye(e,wo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ye(e,wo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new ye(e,wo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new ye(e,wo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new ye(e,wo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ye(e,wo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function wo(i){return new Zn({color:0,emissive:16777215,emissiveIntensity:i})}function ng(i,e){let t=String(i||"");return/^(rose|rosa)$/i.test(t.trim())?"ajudante":/finger\s*heart|cora[çc][aã]o com os dedos/i.test(t)?"cafe":/tiny\s*din[oy]|mini\s*din[oy]/i.test(t)?"vento":/s(l|h)ow\s*-?\s*mo(tion)?|c[âa]mera\s*lenta|snail|caracol|lesma/i.test(t)?"passaros":/capybara|capivara/i.test(t)?"carrinho":/hat\s*(and|&|e)\s*mustache|chap[eé]u\s*e\s*bigode/i.test(t)?"empilhadeira":"ajudante"}function ig(i){let{scene:e,J:t,tio:n,PACOTE:s,RUA:r,PILHA:o,ENTREGA:a,BOCA:l,CAMINHAO:c}=i,u=new w,h=new w,d=new w,f=(E,_,N)=>new w(E,_,N),p=E=>Math.abs(E-r)<3.65?.02:.16,x=(E,_=.6,N=0,z={})=>new pt({color:E,roughness:_,metalness:N,...z}),m=[],g={};n.obj.traverse(E=>{if(E.isBone){let _=E.name.replace(/^mixamorig:?/,"");g[_]||(g[_]=E)}});let S=E=>(E.nome||"?").slice(0,24);t.top=t.top||{};function A(E,_,N){if(!E||!(N>0))return;let z=t.top[E]||(t.top[E]={foto:"",n:0});z.n+=N,_&&(z.foto=_)}let b=(E,_=1)=>{try{let N=new Audio(E);return N.volume=_,N.play().catch(()=>{}),N}catch{return null}},I=()=>i.ruido(.18,2600,1300,.4,.8),C=()=>{i.ruido(.4,300,60,.7,.8);let E=i.ctxSom();if(!E)return;let _=E.createOscillator(),N=E.createGain();_.frequency.setValueAtTime(110,E.currentTime),_.frequency.exponentialRampToValueAtTime(40,E.currentTime+.25),N.gain.setValueAtTime(.35,E.currentTime),N.gain.exponentialRampToValueAtTime(.001,E.currentTime+.3),_.connect(N),N.connect(i.saida()),_.start(),_.stop(E.currentTime+.32)},y=E=>{i.gritoForte?i.gritoForte(E):i.grito(E)};function T(E){n.musicaCena=E,window.__cenaJogo=!!E}let W=[],F=null;function X(E){W.push(E),F||k()}function k(){if(F=W.shift()||null,!F){T(null);return}F.t=0,F.inicio&&F.inicio()}function Q(){let E=F;if(E){try{E.fim&&E.fim()}catch(_){console.log("fim da cena:",_.message)}if(E.agradece)try{window.__sock&&window.__sock.emit("jogoAgradece",{tipo:E.tipo,nomes:[E.agradece]})}catch{}F=null,T(null),k()}}let v=()=>!!(F&&F.prendeTio);function J(E){F&&F.tio&&F.tio(E)}function $(E,_){return F&&F.cam?F.cam(E,_):!1}function G(){if(t.carregando){let E=t.carregando;return t.carregando=null,E}return null}let ae=(()=>{let E=new ut,_=new ye(new Ft(.045,.035,.09,14),x(16777215,.5));E.add(_);let N=new ye(new oi(.04,14),x(4860951,.3));N.rotation.x=-Math.PI/2,N.position.y=.04,E.add(N);let z=new ye(new pi(.03,.14,8,1,!0),new gt({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}));return z.position.y=.12,E.add(z),E.scale.setScalar(1.7),E.visible=!1,e.add(E),E})(),D=new xs(16765503,0,7,1.4);e.add(D);let ee=new ye(new Ft(.35,1.1,4.2,28,1,!0),new gt({color:16769126,transparent:!0,opacity:0,blending:Hn,depthWrite:!1,side:Gt}));ee.renderOrder=6,e.add(ee);let te=new Yn(new On({map:(()=>{let E=document.createElement("canvas");E.width=E.height=128;let _=E.getContext("2d"),N=_.createRadialGradient(64,64,0,64,64,64);return N.addColorStop(0,"rgba(255,240,150,1)"),N.addColorStop(.4,"rgba(255,214,63,.55)"),N.addColorStop(1,"rgba(255,200,0,0)"),_.fillStyle=N,_.fillRect(0,0,128,128),new vn(E)})(),transparent:!0,blending:Hn,depthWrite:!1,opacity:0}));te.scale.set(2.4,3.2,1),te.renderOrder=6,e.add(te);let P=new sn(.035,6,4),he=new gt({color:16769126,transparent:!0,blending:Hn,depthWrite:!1}),K=[],me=()=>{let E=i.ctxSom();E&&([392,523,659,784,1046].forEach((_,N)=>{let z=E.createOscillator(),q=E.createGain();z.type="triangle",z.frequency.value=_;let H=E.currentTime+N*.07;q.gain.setValueAtTime(1e-4,H),q.gain.exponentialRampToValueAtTime(.16,H+.03),q.gain.exponentialRampToValueAtTime(.001,H+.5),z.connect(q),q.connect(i.saida()),z.start(H),z.stop(H+.55)}),i.ruido(.6,300,3e3,.25,.8))},ge=()=>i.ruido(.25,400,180,.35,2.2);function ie(E,_){let N=Math.max(1,Math.min(25,_));if(A(E.nome,E.foto,N*s),t.cafe&&t.cafe.fase==="turbo"){t.cafe.falta+=N,i.pop("\u2615 +"+N+" pacotes no turbo","#fde68a");return}i.pop("\u2615 Caf\xE9 de "+(E.nome||"").slice(0,14),"#fde68a"),X({tipo:"cafe",agradece:S(E),prendeTio:!1,inicio(){t.cafe={fase:"espera",t:0,falta:N,quem:[S(E)],nome:E.nome}},update(){return!!t.cafe},cam(z,q){let H=t.cafe;if(!H||H.fase!=="bebe"||H.t<1||H.t>3.2)return!1;let V=u.set(Math.sin(n.yaw),0,Math.cos(n.yaw));return z.copy(n.pos).addScaledVector(V,1.9).add(h.set(.25,1.75,0)),q.copy(n.pos).add(h.set(0,1.5,0)),!0}})}function ue(){let E=t.cafe;!E||E.fase!=="turbo"||(E.falta--,(E.falta<=0||i.restam()<=0)&&fe())}function fe(){t.cafe&&(t.cafe=null,i.pop("\u26A1 Turbo do caf\xE9 acabou","#fde68a"))}function we(E){let _=t.cafe,N=performance.now(),z=0;if(_){if(_.fase==="espera")t.estado==="livre"&&(_.fase="bebe",_.t=0,T("cafe"));else if(_.fase==="bebe"){if(_.t+=E,ae.visible=_.t<2,g.RightArm&&g.Head){n.obj.updateMatrixWorld(!0),g.Head.getWorldPosition(u);let H=h.set(Math.sin(n.yaw),0,Math.cos(n.yaw)),V=d.set(-Math.cos(n.yaw),0,Math.sin(n.yaw)),U=u.clone().addScaledVector(H,.16).add(f(0,-.07,0)),B=u.clone().addScaledVector(H,.35).addScaledVector(V,.22).add(f(0,-.55,0)),ce=_.t<.5?_.t/.5:_.t<1.1?1:Math.max(0,1-(_.t-1.1)/.4);if(i.ikBraco([g.RightArm,g.RightForeArm,g.RightHand],B.clone().lerp(U,ce),V),g.RightHand.getWorldPosition(ae.position),ae.position.y+=.02,ae.rotation.set(ce>.9?-.9*H.z:0,0,ce>.9?.9*H.x:0),_.t>.55&&!_.gole&&(_.gole=1,ge()),_.t>1.15&&_.t<2.1){let L=Math.sin((_.t-1.15)*26)*.45*(1-(_.t-1.15)/.95);g.Head.rotation.y+=L,g.Head.updateMatrixWorld(!0)}}_.t>1.2&&!_.poder&&(_.poder=1,me(),i.aviso("\u2615\u26A1 SUPER CAF\xC9!<small>"+(_.nome||"").slice(0,18)+" deu o poder da velocidade pro Tio</small>",3200)),_.t>3.2&&(_.fase="turbo",_.t=0,ae.visible=!1)}else _.fase==="turbo"&&(_.t+=E,_.t>60&&fe());z=_.fase==="bebe"?Math.max(0,Math.min(1,(_.t-1.15)/.4)):_.fase==="turbo"?1:0}else ae.visible=!1;let q=n.obj.position;if(D.intensity+=((z?9+Math.sin(N/70)*2:0)-D.intensity)*Math.min(1,E*8),D.position.set(q.x,q.y+2.6,q.z+.3),ee.material.opacity+=(z*.22-ee.material.opacity)*Math.min(1,E*8),ee.visible=ee.material.opacity>.01,ee.position.set(q.x,q.y+2.1,q.z),te.material.opacity+=(z*.75-te.material.opacity)*Math.min(1,E*8),te.visible=te.material.opacity>.01,te.position.set(q.x,q.y+1.05,q.z),z>.5&&Math.random()<E*40){let H=new ye(P,he);H.position.set(q.x+(Math.random()-.5)*.8,q.y+Math.random()*1.8,q.z+(Math.random()-.5)*.8),e.add(H),K.push({m:H,t:0,v:.6+Math.random()})}for(let H=K.length-1;H>=0;H--){let V=K[H];V.t+=E,V.m.position.y+=V.v*E,V.m.scale.setScalar(Math.max(.01,1-V.t/.7)),V.t>.7&&(e.remove(V.m),K.splice(H,1))}}let Te=f(r+4.35,0,o.z-6.5);{let E=new ut,_=x(2046508,.5,.4),N=new ye(new Ft(.06,.09,3.8,10),_);N.position.y=1.9,E.add(N);let z=new ye(new Ft(.16,.2,.35,10),_);z.position.y=.32,E.add(z);let q=new ye(new Ft(.03,.03,.7,8),_);q.rotation.z=Math.PI/2,q.position.set(-.3,3.7,0),E.add(q);let H=new ye(new pi(.22,.3,12,1,!0),x(1118481,.5,.3,{side:Gt}));H.position.set(-.62,3.55,0),E.add(H);let V=new ye(new sn(.09,10,8),new gt({color:16773560}));V.position.set(-.62,3.45,0),E.add(V),E.position.set(Te.x,.16,Te.z),e.add(E)}let Ve=new fn(.34,.42),De=null;function Re(E,_,N=1,z=5){De||(De=new pt({map:i.texturaJornal(),roughness:.9,side:Gt}));let q=[];for(let V=0;V<_;V++){let U=new ye(Ve,De);U.position.copy(E).add(u.set((Math.random()-.5)*.5,Math.random()*.4,(Math.random()-.5)*.5)),U.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),e.add(U),q.push({m:U,v:f(-(2+Math.random()*5)*N,(1+Math.random()*3)*N,(Math.random()-.5)*4),r:f(Math.random()*8,Math.random()*8,Math.random()*8),atraso:Math.random()*z*.5})}let H=0;m.push({update(V){H+=V;for(let U of q)H<U.atraso||(U.v.x+=(-2.4+Math.sin(H*3+U.atraso*9)*2)*N*V,U.v.y+=(Math.sin(H*5+U.atraso*7)*3-1)*V,U.v.z+=Math.cos(H*4+U.atraso*5)*2*V,U.m.position.addScaledVector(U.v,V),U.m.position.y<.2&&(U.m.position.y=.2,U.v.y=Math.abs(U.v.y)*.4),U.m.rotation.x+=U.r.x*V,U.m.rotation.y+=U.r.y*V,U.m.rotation.z+=U.r.z*V);if(H>z+1.5){for(let U of q)e.remove(U.m);return!1}return!0}})}function Ie(E){i.pop("\u{1F32A}\uFE0F Vento de "+(E.nome||"").slice(0,14),"#93c5fd");let _=null,N=null,z={},q=!1;X({tipo:"vento",agradece:S(E),prendeTio:!0,inicio(){T("silencio"),_=b("sons/cena_vento.mp3",.95),N=n.pos.clone()},update(){let H=this.t;if(H>.6&&!z.a&&(z.a=1,y("ventoEstranha")),H>3&&!q){q=!0;let V=G();if(V){let U=V.position.clone();i.tiraPacote(V),Re(U,18,1.2,4)}Re(o.clone().add(u.set(-.3,1.1,0)),14,.9,5)}return H>3.4&&!z.b&&(z.b=1,y("ventoForte")),H>7&&!z.c&&(z.c=1,Re(o.clone().add(u.set(-.3,1.2,0)),30,1.6,5),i.aviso("\u{1F32A}\uFE0F VENTANIA!<small>os jornais est\xE3o voando</small>",3e3)),H>7.6&&!z.d&&(z.d=1,y("ventoPoste")),H<15.5},tio(H){let V=this.t;if(V<3)i.anim(t.carregando?"carregando_caixa":"parado",.25),n.yaw=Math.sin(V*2.2)*.9+Math.PI/2;else if(V<7){i.anim("andar",.2,1.25),n.yaw=Math.PI/2;let U=Math.min(1,(V-3)/4),B=u.set(Te.x+.55,0,Te.z+.1);n.pos.x=N.x+(B.x-N.x)*U,n.pos.z=N.z+(B.z-N.z)*U,n.pos.y=p(n.pos.x)}else V<12?i.anim("correndo",.2,.55):V<12.15?(i.anim("caindo_de_cara",.1,1.4),n.pos.set(Te.x-1.2,p(Te.x-1.2),Te.z),n.yaw=-Math.PI/2):V>13.4&&V<13.6&&i.anim("levantando_do_chao",.15,1.3)},pose(){let H=this.t;if(H<7||H>12)return;let V=Math.min(1,(H-7)/.5),U=Math.sin(H*11)*.1+Math.sin(H*17)*.05;n.obj.position.set(Te.x-2.05*V+(n.pos.x-Te.x)*(1-V),.16+1.35*V+Math.sin(H*13)*.06*V,Te.z+.08),n.obj.rotation.set(0,0,0),n.obj.rotateZ((-Math.PI/2+U)*V),n.obj.updateMatrixWorld(!0),g.RightArm&&i.ikBraco([g.RightArm,g.RightForeArm,g.RightHand],f(Te.x-.05,1.55,Te.z+.12),f(0,0,1)),g.LeftArm&&i.ikBraco([g.LeftArm,g.LeftForeArm,g.LeftHand],f(Te.x-.3,1.15+Math.sin(H*9)*.2,Te.z+.5),f(0,-1,0))},cam(H,V){let U=this.t;return U<6.8||U>12.3?!1:(H.set(Te.x-1.2,2,Te.z+5),V.set(Te.x-1.1,1.35,Te.z),!0)},fim(){if(n.obj.rotation.set(0,0,0),_)try{_.pause()}catch{}}})}function Fe(E){i.pop("\u{1F426} Passarada de "+(E.nome||"").slice(0,14),"#fca5a5");let _=[],N=0,z=!1,q=null;X({tipo:"passaros",agradece:S(E),prendeTio:!0,inicio(){T("silencio");let H=G();H&&i.tiraPacote(H);for(let V=0;V<14;V++){let U=i.criaAve();if(!U)break;U.scale.multiplyScalar(.42),e.add(U);let B=Math.random()*Math.PI*2;U.position.set(n.pos.x+Math.cos(B)*14,8+Math.random()*4,n.pos.z+Math.sin(B)*14),_.push({ave:U,fase:Math.random()*6,r:.9+Math.random()*1.1,h:2.05+Math.random()*1.1,v:1.6+Math.random()*1.4,pac:null,sai:null})}q=i.rotulos.pega(S(E),E.foto||""),e.add(q)},update(H){let V=this.t;if(N-=H,V<6.5&&N<=0&&(N=.18+Math.random()*.3,i.efeito&&i.efeito("garca",.7)),V>.8&&!this.g1&&(this.g1=1,y("passaros")),V>3.6&&!this.g2&&(this.g2=1,y("passaros2")),V>6.2&&!z){z=!0;for(let B of _)B.pac=i.novoPacote(),B.pac.scale.setScalar(.55),B.pac.position.copy(B.ave.position),B.sai=f(n.pos.x+(Math.random()-.5)*20,12+Math.random()*6,n.pos.z-60-Math.random()*20);i.pop("\u{1F426} Levaram os jornais!","#fca5a5")}V>6.8&&!this.g3&&(this.g3=1,y("passarosFoge"));let U=performance.now();for(let B of _){let ce;B.sai?ce=B.sai:(B.fase+=H*B.v,ce=u.set(n.pos.x+Math.cos(B.fase)*B.r,B.h+Math.sin(B.fase*2.3)*.25,n.pos.z+Math.sin(B.fase)*B.r));let L=h.subVectors(ce,B.ave.position),se=L.length();B.ave.position.addScaledVector(L.normalize(),Math.min(se,(B.sai?9:8)*H)),se>.05&&B.ave.lookAt(ce);let ne=Math.sin(U/45+B.fase*3)*.8;if(B.ave.userData.asas)for(let[ve,Me]of B.ave.userData.asas)ve.rotation.z=Me*ne;B.ave.userData.flap&&(B.ave.userData.flap.value=ne),B.pac&&B.pac.position.copy(B.ave.position).add(d.set(0,-.3,0))}return q&&q.position.copy(n.pos).add(u.set(0,3.3,0)),V<13},tio(H){let V=this.t;V<6.2?(i.anim("parado",.2),n.yaw+=Math.sin(V*7)*H*6):V<11.5?(i.anim("correndo",.2,1.3),n.yaw=Math.PI,n.pos.z=Math.max(i.AZ0+.5,n.pos.z-4.2*H),n.pos.y=p(n.pos.x)):i.anim("parado",.3)},pose(){let H=this.t;if(H>6.2||!g.RightArm||!g.Head)return;n.obj.updateMatrixWorld(!0),g.Head.getWorldPosition(u);let V=h.set(-Math.cos(n.yaw),0,Math.sin(n.yaw)).clone();i.ikBraco([g.RightArm,g.RightForeArm,g.RightHand],u.clone().addScaledVector(V,.35+Math.sin(H*13)*.25).add(f(0,.35+Math.cos(H*11)*.2,0)),V.clone()),i.ikBraco([g.LeftArm,g.LeftForeArm,g.LeftHand],u.clone().addScaledVector(V,-.35-Math.sin(H*12+1)*.25).add(f(0,.3+Math.cos(H*10)*.2,0)),V.clone().negate())},cam(H,V){return this.t>6.4?!1:(H.copy(n.pos).add(h.set(.7,2.7,4.6)),V.copy(n.pos).add(h.set(0,1.9,0)),!0)},fim(){for(let H of _)e.remove(H.ave),H.pac&&i.tiraPacote(H.pac);q&&i.rotulos.solta(S(E),q)}})}function at(E){let _=i.turma();if(!_||!_.length)return null;let N=i.clonaPessoa(_[Math.floor(Math.random()*_.length)]),z=new ut;z.add(N.inner),e.add(z);for(let ce in N.acts)N.acts[ce].stop();let q=null;N.inner.traverse(ce=>{!q&&/^bip[_\s]?Head\d*_\d+$/i.test(ce.name)&&(q=ce)});let H=new ut,V=new pt({color:328965,roughness:.15,metalness:.6});for(let ce of[-1,1]){let L=new ye(new qe(.075,.045,.015),V);L.position.set(ce*.045,0,0),H.add(L)}H.add(new ye(new qe(.03,.01,.01),V)),e.add(H);let U=i.rotulos.pega(S(E),E.foto||"");U.scale.multiplyScalar(1.25),e.add(U);let B={g:z,pe:N,osCab:q,oc:H,sp:U,yaw:0,atual:null,toca(ce,L=1){let se=N.acts[ce]||N.acts.andar;B.atual!==se&&(se.reset().play(),B.atual&&se.crossFadeFrom(B.atual,.25,!1),B.atual=se),se.timeScale=L},anda(ce,L,se){let ne=ce.x-z.position.x,ve=ce.z-z.position.z,Me=Math.hypot(ne,ve);if(Me<.1)return!0;let Se=Math.min(Me,L*se);return z.position.x+=ne/Me*Se,z.position.z+=ve/Me*Se,B.yaw=Math.atan2(ne,ve),B.toca("andar",Math.min(2.2,L/1.3)),!1},quadro(ce){if(z.position.y=p(z.position.x),z.rotation.y=B.yaw,N.mixer.update(ce),z.updateMatrixWorld(!0),q){q.getWorldPosition(u);let L=h.set(Math.sin(B.yaw),0,Math.cos(B.yaw));H.position.copy(u).addScaledVector(L,.1).add(d.set(0,.11,0)),H.rotation.set(0,B.yaw,0),U.position.copy(u).add(d.set(0,.45,0))}else U.position.copy(z.position).add(d.set(0,2.1,0))},tira(){e.remove(z),e.remove(H),i.rotulos.solta(S(E),U)}};return B}function xe(){let E=new ut,_=x(12653087,.25,.5),N=x(1976635,.1,.6,{transparent:!0,opacity:.75}),z=x(1118481,.7),q=x(13751771,.2,.9),H=new ye(new qe(1.75,.5,4.1),_);H.position.y=.5,E.add(H);let V=new ye(new qe(1.5,.45,1.9),N);V.position.set(0,.97,-.25),E.add(V);let U=new ye(new qe(1.52,.06,1.6),_);U.position.set(0,1.21,-.3),E.add(U);for(let[L,se]of[[-.85,1.3],[.85,1.3],[-.85,-1.35],[.85,-1.35]]){let ne=new ye(new Ft(.34,.34,.26,18),z);ne.rotation.z=Math.PI/2,ne.position.set(L,.34,se),E.add(ne);let ve=new ye(new Ft(.2,.2,.27,12),q);ve.rotation.z=Math.PI/2,ve.position.copy(ne.position),E.add(ve)}for(let L of[-.6,.6]){let se=new ye(new qe(.3,.12,.04),new gt({color:16775106}));se.position.set(L,.6,2.06),E.add(se);let ne=new ye(new qe(.3,.1,.04),new gt({color:16720418}));ne.position.set(L,.62,-2.06),E.add(ne)}let B=new ut;B.position.set(.88,.55,.45),E.add(B);let ce=new ye(new qe(.06,.7,1.2),_);return ce.position.set(0,.1,-.6),B.add(ce),E.userData={porta:B},E}function yt(E,_){let N=Math.min(Math.max(1,_)*s,i.restam());if(N<=0)return;t.voando+=N,A(E.nome,E.foto,N),i.pop("\u{1F6D2} "+(E.nome||"").slice(0,14)+" +"+N+" \u{1F4F0}","#fde68a");let z,q,H=null,V=null,U="chega",B=0,ce=[],L=0,se=0,ne=Math.min(10,Math.max(3,Math.round(N/s))),ve=r+1.75;X({tipo:"carrinho",agradece:S(E),prendeTio:!0,inicio(){T("silencio"),q=Math.max(i.AZ0+3,Math.min(i.AZ1-1,n.pos.z-1.5)),z=xe(),z.position.set(ve,0,q-34),e.add(z),se=16,V=i.montaCarrinho(0),V.position.set(o.x-1.4,p(o.x-1.4),o.z+1.4),V.rotation.y=Math.PI,e.add(V)},update(Me){B+=Me;let Se=this.t;if(U==="chega"){let pe=q-z.position.z;se=Math.max(1.5,Math.min(16,pe*1.6)),z.position.z+=Math.min(pe,se*Me),pe<7&&!this.freou&&(this.freou=1,i.efeito&&i.efeito("freio",1)),pe<.05&&(U="parou",B=0,y("freio"))}else if(U==="parou"){if(B>.7&&(z.userData.porta.rotation.y=Math.min(1.1,(B-.7)*3)),B>1&&!H){if(H=at(E),!H)return U="sai",B=0,!0;H.g.position.set(ve+1.1,0,q+.2),H.yaw=Math.PI/2}H&&B>1&&B<1.8&&H.anda(f(ve+2.3,0,q+.2),1.6,Me),H&&B>1.8&&(U="danca1",B=0,H.yaw=0,H.toca(["danca1","robo","danca2"][Math.floor(Math.random()*3)]),i.aviso("\u{1F60E} "+(E.nome||"").slice(0,18)+"<small>chegou o rei da cocada preta</small>",3e3))}else if(U==="danca1")B>3.2&&(U="vaiCarrinho",B=0);else if(U==="vaiCarrinho")H.anda(f(V.position.x,0,V.position.z+1.05),3.4,Me)&&(U="enche",B=0,H.yaw=Math.PI,H.toca("andar",0));else if(U==="enche"){for(;ce.length<ne&&B>ce.length*.2;){let pe=i.novoPacote();pe.scale.setScalar(.85);let Ee=ce.length;ce.push(pe);let _e=f((Ee%2-.5)*.26,.52+Math.floor(Ee/4)*.2,-.08+Math.floor(Ee/2)%2*.3),Oe=o.clone().add(f(-.2,1,0));m.push({t:0,update(Qe){this.t+=Qe;let Le=Math.min(1,this.t/.3);V.updateMatrixWorld(!0);let Tt=V.localToWorld(_e.clone());return pe.position.lerpVectors(Oe,Tt,Le),pe.position.y+=Math.sin(Le*Math.PI)*.5,Le>=1?(V.attach(pe),!1):!0}}),I()}B>ne*.2+.4&&(U="leva",B=0)}else if(U==="leva"){let pe=H.anda(f(a.x,0,a.z+1.6),4.4,Me);pe||H.toca(H.pe.acts.correndo?"correndo":"andar",2.2);let Ee=u.set(Math.sin(H.yaw),0,Math.cos(H.yaw));V.position.copy(H.g.position).addScaledVector(Ee,.95),V.position.y=p(V.position.x),V.rotation.y=H.yaw,pe&&(U="despeja",B=0,H.toca("andar",0))}else if(U==="despeja"){for(;L<ce.length&&B>L*.12;){let pe=ce[L++],Ee=pe.getWorldPosition(new w);e.attach(pe);let _e=L===ce.length;t.voos.push({obj:pe,de:Ee,para:i.bocaMundo(new w).add(u.set((Math.random()-.5)*.6,0,-.4)),t:0,dur:.5,h:.7,gira:!0,fim:Oe=>{i.tiraPacote(Oe),_e&&(t.voando=Math.max(0,t.voando-N),i.chegouNoCaminhao(N))}}),_e&&(this.entregou=!0),i.somJogar()}L>=ce.length&&B>ce.length*.12+.5&&(U="vaiTio",B=0,e.remove(V),V=null)}else if(U==="vaiTio")H.anda(f(n.pos.x,0,n.pos.z+1.5),3.2,Me)&&(U="danca2",B=0,H.yaw=0,H.toca(H.pe.acts.robo?"robo":"danca1"));else if(U==="danca2")B>3&&(U="volta",B=0);else if(U==="volta")H.anda(f(ve+1.1,0,q+.2),3.4,Me)&&(H.tira(),H=null,U="sai",B=0);else if(U==="sai"&&(z.userData.porta.rotation.y=Math.max(0,z.userData.porta.rotation.y-Me*4),B>.4&&(se=Math.min(18,se+Me*9),z.position.z+=se*Me),B>4))return!1;return H&&H.quadro(Me),Se<60},tio(){i.anim("parado",.25);let Me=H?H.g.position:z?z.position:null;Me&&(n.yaw=Math.atan2(Me.x-n.pos.x,Me.z-n.pos.z))},cam(Me,Se){return U==="chega"&&z?(Me.set(r-.8,1.8,Math.min(z.position.z+6,q+6)),Se.set(z.position.x,.9,z.position.z),!0):(U==="parou"||U==="danca1")&&z?(Me.set(ve+5.2,2,q+3.4),Se.set(ve+1.6,1.15,q+.1),!0):!1},fim(){H&&H.tira(),z&&e.remove(z),V&&e.remove(V);for(let Me=L;Me<ce.length;Me++)i.tiraPacote(ce[Me]);this.entregou||(t.voando=Math.max(0,t.voando-N),i.chegouNoCaminhao(N))}})}function ht(){let E=new ut,_=x(15906565,.45,.2),N=x(2042167,.7),z=x(10265519,.4,.6),q=new ye(new qe(1.15,.7,1.7),_);q.position.set(0,.65,0),E.add(q);let H=new ye(new qe(1.15,.55,.4),N);H.position.set(0,.7,-.95),E.add(H);let V=new ye(new qe(.5,.12,.45),N);V.position.set(0,1.06,-.25),E.add(V);let U=new ye(new qe(.5,.45,.1),N);U.position.set(0,1.3,-.48),E.add(U);for(let[Se,pe]of[[-.5,.55],[.5,.55],[-.5,-.55],[.5,-.55]]){let Ee=new ye(new qe(.06,1.3,.06),N);Ee.position.set(Se,1.65,pe),E.add(Ee)}let B=new ye(new qe(1.15,.06,1.25),N);B.position.set(0,2.3,0),E.add(B);let ce=[];for(let[Se,pe,Ee]of[[-.6,.55,.3],[.6,.55,.3],[-.6,-.65,.24],[.6,-.65,.24]]){let _e=new ye(new Ft(Ee,Ee,.22,16),N);_e.rotation.z=Math.PI/2,_e.position.set(Se,Ee,pe),E.add(_e),ce.push(_e)}for(let Se of[-.4,.4]){let pe=new ye(new qe(.09,2.5,.09),z);pe.position.set(Se,1.3,.95),E.add(pe)}let L=new ut;L.position.set(0,.15,1),E.add(L);let se=new ye(new qe(.95,.55,.05),z);se.position.set(0,.25,0),L.add(se);for(let Se of[-.28,.28]){let pe=new ye(new qe(.12,.05,1.05),z);pe.position.set(Se,0,.52),L.add(pe)}let ne=new ye(new qe(1,.13,1),x(10251068,.9));ne.position.set(0,.09,.55),L.add(ne);let ve=new ut;L.add(ve);for(let Se=0;Se<3;Se++)for(let pe=0;pe<2;pe++)for(let Ee=0;Ee<2;Ee++){let _e=i.novoPacote();e.remove(_e),_e.position.set(-.22+pe*.44,.3+Se*.3,.32+Ee*.45),ve.add(_e)}let Me=new ye(new sn(.07,10,8),new gt({color:16746496}));return Me.position.set(0,2.38,-.3),E.add(Me),E.userData={rodas:ce,garfo:L,carga:ve,sirene:Me},E}let vt=null;function Dt(E){let _=i.ctxSom();if(_){if(E&&!vt){let N=_.createOscillator(),z=_.createOscillator(),q=_.createGain(),H=_.createBiquadFilter();N.type="sawtooth",z.type="square",N.frequency.value=55,z.frequency.value=82,H.type="lowpass",H.frequency.value=700,q.gain.value=0,N.connect(H),z.connect(H),H.connect(q),q.connect(i.saida()),N.start(),z.start(),vt={o:N,o2:z,g:q}}if(!E&&vt){let N=vt;vt=null,N.g.gain.setTargetAtTime(0,_.currentTime,.2),setTimeout(()=>{try{N.o.stop(),N.o2.stop()}catch{}},900)}}}let bt=(E,_)=>{let N=i.ctxSom();!N||!vt||(vt.g.gain.setTargetAtTime(E,N.currentTime,.15),vt.o.frequency.setTargetAtTime(45+_*70,N.currentTime,.2),vt.o2.frequency.setTargetAtTime(70+_*100,N.currentTime,.2))},Y=()=>{let E=i.ctxSom();if(!E)return;let _=E.createOscillator(),N=E.createGain();_.type="square",_.frequency.value=1100,N.gain.setValueAtTime(.06,E.currentTime),N.gain.setValueAtTime(1e-4,E.currentTime+.18),_.connect(N),N.connect(i.saida()),_.start(),_.stop(E.currentTime+.2)};function mt(E,_){let N=Math.min(Math.max(1,_)*s,i.restam());if(N<=0)return;t.voando+=N,A(E.nome,E.foto,N),i.pop("\u{1F69C} "+(E.nome||"").slice(0,14)+" +"+N+" \u{1F4F0}","#fde68a");let z=null,q=null,H=null,V="escuta",U=0,B=[],ce=0,L,se=!1,ne=0,ve=[],Me=!1,Se=f(c.x+.3,0,l.z+2.9);X({tipo:"empilhadeira",agradece:S(E),prendeTio:!0,inicio(){T("silencio"),Dt(!0),bt(.05,.2),L=n.pos.clone()},update(pe){if(U+=pe,V==="escuta"){if(bt(.04+U*.03,.2+U*.15),U>.5&&!this.g1&&(this.g1=1,y("empilhadeira")),U>2.4){V="vem",U=0,T("tensao"),z=ht(),e.add(z),z.position.set(r-2.2,0,L.z+30),z.rotation.y=Math.PI,ce=11;let Ee=i.turma();if(Ee&&Ee.length){q=i.clonaPessoa(Ee[Math.floor(Math.random()*Ee.length)]),q.inner.position.set(0,.6,-.28),z.add(q.inner);for(let _e in q.acts)q.acts[_e].stop();(q.acts.sentar||q.acts.andar).reset().play()}H=i.rotulos.pega(S(E),E.foto||""),H.scale.multiplyScalar(1.6),e.add(H),ve=z.userData.carga.children.slice()}}else if(V==="vem"){z.position.z-=ce*pe,bt(.12,1);for(let Ee of z.userData.rodas)Ee.rotation.x+=ce*pe/.3;z.position.z<L.z+13&&(V="pausa",U=0,i.aviso("\u{1F69C} "+(E.nome||"").slice(0,18)+"<small>chegou pra ajudar</small>",2400))}else if(V==="pausa")bt(.06,.4),U>2&&(V="ataca",U=0,b("sons/sai_da_frente.mp3",1),B=[f(L.x-.85,0,L.z+2.2),f(L.x-.85,0,L.z-2.5),Se.clone()],ce=12);else if(V==="ataca"){let Ee=B[0];if(!Ee)V="sobe",U=0;else{let _e=Ee.x-z.position.x,Oe=Ee.z-z.position.z,Qe=Math.hypot(_e,Oe),Le=B.length===1?Math.max(1.5,Math.min(ce,Qe*1.5)):ce,Tt=Math.min(Qe,Le*pe);if(Qe>.01){z.position.x+=_e/Qe*Tt,z.position.z+=Oe/Qe*Tt;let Gn=Math.atan2(_e,Oe)-z.rotation.y;Gn=Math.atan2(Math.sin(Gn),Math.cos(Gn)),z.rotation.y+=Gn*Math.min(1,pe*9)}for(let Xt of z.userData.rodas)Xt.rotation.x+=Le*pe/.3;Qe<.15&&B.shift(),bt(.13,Le/12)}if(!se&&Math.hypot(z.position.x-n.pos.x,z.position.z-n.pos.z)<1.4){se=!0,this.caiuEm=this.t,C(),Re(n.pos.clone().add(u.set(0,1,0)),8,.8,2.5);let _e=G();_e&&i.tiraPacote(_e)}se&&this.t-this.caiuEm>1.2&&!this.g2&&(this.g2=1,y("derrubado"))}else if(V==="sobe"){let Ee=Math.PI-z.rotation.y;Ee=Math.atan2(Math.sin(Ee),Math.cos(Ee)),z.rotation.y+=Ee*Math.min(1,pe*6),z.userData.garfo.position.y=.15+Math.min(1,U/1.4)*1.15,bt(.08,.6),U>1.5&&(V="despeja",U=0)}else if(V==="despeja"){for(;ne<ve.length&&U>ne*.14;){let Ee=ve[ne++];Ee.updateMatrixWorld(!0);let _e=Ee.getWorldPosition(new w);e.attach(Ee);let Oe=ne===ve.length;t.voos.push({obj:Ee,de:_e,para:i.bocaMundo(new w).add(u.set((Math.random()-.5)*.7,0,-.4-Math.random()*.6)),t:0,dur:.5,h:.6,gira:!0,fim:Qe=>{i.tiraPacote(Qe),Oe&&(Me=!0,t.voando=Math.max(0,t.voando-N),i.chegouNoCaminhao(N))}}),i.somJogar()}ne>=ve.length&&U>ve.length*.14+.5&&(V="desce",U=0)}else if(V==="desce")z.userData.garfo.position.y=.15+Math.max(0,1-U/1.1)*1.15,U>1.2&&(V="vai",U=0,T("silencio"));else if(V==="vai"){let Ee=Math.min(5,.5+U*2.5);z.position.z+=Ee*pe;for(let _e of z.userData.rodas)_e.rotation.x-=Ee*pe/.3;if(this.bip=(this.bip||0)+pe,this.bip>.5&&(this.bip=0,Y()),bt(.07*Math.max(0,1-U/5),.5),U>5)return!1}return z&&(z.userData.sirene.material.color.setHex(Math.sin(performance.now()/120)>0?16746496:5579264),q&&q.mixer.update(pe),H&&H.position.copy(z.position).add(u.set(0,2.85,0))),this.t<70},tio(){let pe=this.t,Ee=this.caiuEm!=null?pe-this.caiuEm:-1;Ee<0?(i.anim("parado",.25),z?n.yaw=Math.atan2(z.position.x-n.pos.x,z.position.z-n.pos.z):n.yaw=Math.sin(pe*2)*.7):Ee<.05?(n.yaw=Math.PI/2+.4,i.anim("caindo_de_cara",.08,1.5)):Ee<.7?(n.pos.x=Math.min(i.AX1,n.pos.x+.04),n.pos.y=p(n.pos.x)):Ee>2.6&&Ee<2.7?i.anim("levantando_do_chao",.15,1.2):Ee>5.2&&i.anim("parado",.3)},cam(pe,Ee){if(V==="pausa"&&z){let _e=Math.min(1,U/.6);return pe.set(z.position.x+.9,1.9,z.position.z-3.6-3*(1-_e)),Ee.set(z.position.x,1.45,z.position.z),!0}if(V==="vem"||V==="pausa"){pe.set(L.x-1.3,1.6,L.z-3.8);let _e=z?z.position:f(r-2.2,0,L.z+14);return Ee.set(_e.x,1.4,_e.z),!0}return V==="ataca"&&!se?(pe.set(L.x+1.6,2.1,L.z-5.5),Ee.set(L.x-.5,1,L.z+2),!0):!1},fim(){Dt(!1),z&&e.remove(z),H&&i.rotulos.solta(S(E),H);for(let pe=ne;pe<ve.length;pe++)i.tiraPacote(ve[pe]);!Me&&ne<ve.length&&(t.voando=Math.max(0,t.voando-N),i.chegouNoCaminhao(N))}})}let Mt=new sn(.11,6,4);function st(E=8){let _=0,N=0,z=[];m.push({update(q){if(_+=q,_<E&&_>N){N=_+.35+Math.random()*.4;let H=new gt({color:new He().setHSL(Math.random(),1,.6),transparent:!0,blending:Hn,depthWrite:!1}),V=f(n.pos.x+(Math.random()-.5)*7,5.5+Math.random()*2.5,n.pos.z-3-Math.random()*5);for(let U=0;U<44;U++){let B=new ye(Mt,H);B.position.copy(V),e.add(B),z.push({s:B,v:new w().randomDirection().multiplyScalar(2.5+Math.random()*1.5),t:0})}i.ruido(.5,200,60,.5,.7)}for(let H=z.length-1;H>=0;H--){let V=z[H];V.t+=q,V.v.y-=2.5*q,V.v.multiplyScalar(1-q*.8),V.s.position.addScaledVector(V.v,q),V.s.scale.setScalar(Math.max(.01,1-V.t/1.4)),V.t>1.4&&(e.remove(V.s),z.splice(H,1))}return _<E+1.5||z.length>0}})}function Ae(E=8){let _=i.turma();if(!_||!_.length)return;let N=[];[[-1.6,-1.2],[1.6,-1.2],[-2.4,.4],[2.4,.4],[-1.2,1.4],[1.3,1.5]].forEach(([q,H],V)=>{let U=i.clonaPessoa(_[V%_.length]),B=new ut;B.add(U.inner),e.add(B);let ce=Math.max(r+4.2,Math.min(r+8.8,n.pos.x+q)),L=n.pos.z+H;B.position.set(ce,p(ce),L),B.rotation.y=Math.atan2(n.pos.x-ce,n.pos.z-L)+(Math.random()-.5);for(let ne in U.acts)U.acts[ne].stop();let se=U.acts[["danca1","danca2","robo"][V%3]]||U.acts.danca1||U.acts.andar;se&&(se.reset().play(),se.time=Math.random()*2),N.push({g:B,pe:U})});let z=0;m.push({update(q){z+=q;for(let H of N)H.pe.mixer.update(q);if(z>E){for(let H of N)e.remove(H.g);return!1}return!0}})}function en(){let E=document.getElementById("top3");if(!E)return;let _=Object.entries(t.top||{}).sort((q,H)=>H[1].n-q[1].n).slice(0,3),N=["\u{1F947}","\u{1F948}","\u{1F949}"],z=q=>String(q||"").replace(/[&<>"]/g,H=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[H]);E.innerHTML='<div class="tt">\u{1F3C6} TOP 3 AJUDANTES DO DIA</div>'+(_.length?_.map(([q,H],V)=>`<div class="lin"><span class="md">${N[V]}</span>${H.foto?`<img src="${/^https?:/.test(H.foto)?"foto?u="+encodeURIComponent(H.foto):z(H.foto)}" onerror="this.style.visibility='hidden'">`:'<span class="sf">\u{1F642}</span>'}<span class="nm">${z(q.slice(0,18))}</span><span class="qt">${H.n} \u{1F4F0}</span></div>`).join(""):'<div class="lin"><span class="nm">O Tio carregou tudo sozinho hoje!</span></div>'),E.classList.add("mostra"),clearTimeout(en.t),en.t=setTimeout(()=>E.classList.remove("mostra"),9e3)}function Ke(){st(8),Ae(8.5),en()}function $e(E,_){let N=Math.max(1,Number(E.qtd)||1),z=Math.max(1,Number(E.moedas)||1);return _==="cafe"?(ie(E,z*N),!0):_==="vento"?(Ie(E),!0):_==="passaros"?(Fe(E),!0):_==="carrinho"?(yt(E,z*N),!0):_==="empilhadeira"?(mt(E,z*N),!0):!1}return i.C.anima(E=>{try{we(E)}catch(_){console.log("caf\xE9:",_.message)}if(window.__cenaAtual=F?{tipo:F.tipo,t:F.t}:null,F){F.t+=E;let _=!0;try{_=F.update(E)}catch(N){console.log("cena:",N.message),_=!1}try{_!==!1&&F&&F.pose&&F.pose(E)}catch(N){console.log("pose:",N.message)}_===!1&&Q()}for(let _=m.length-1;_>=0;_--){let N=!0;try{N=m[_].update(E)}catch(z){console.log("presente:",z.message),N=!1}N===!1&&m.splice(_,1)}}),{presente:$e,pacoteEntregue:ue,festa:Ke,soma:A,fimCafe:fe,controlaTio:v,moverTio:J,camera:$,temCena:()=>!!F,limpa(){t.cafe=null,t.top={},W.length=0,F&&Q()}}}var gE=12;function sg(i){let{scene:e,J:t,RUA:n,PILHA:s,ENTREGA:r,CAMINHAO:o}=i,a=[],l=[],c=0,u=-1,h=0,d=D=>Math.abs(D-n)<3.65?.02:.16,f=new w,p=new w,x=new w,m=new w,g=new w,{pega:S,solta:A}=i.rotulos,b={fase:"jornal",chao:D=>d(D),inicio:()=>new w(n+6.3+Math.random()*2.3,0,s.z+7+Math.random()*2.5),pega:D=>new w(s.x-.35-D%3*.55,0,s.z-1.05-D%2*.45),yawPega:0,origem:()=>new w(s.x-.2,s.y+.9,s.z-.3),objeto:()=>i.novoPacote(),tira:D=>i.tiraPacote(D),joga:D=>new w(r.x+(D%5-2)*.5,0,r.z+.4+D%2*.5),yawJoga:Math.PI,alvo:()=>i.bocaMundo(new w).add(new w((Math.random()-.5)*.6,0,-.4)),chegou:D=>i.chegouNoCaminhao(D),volta:()=>new w(n+6.8+Math.random()*1.6,0,r.z+.6),sai:()=>new w(n+6.8+Math.random()*1.6,0,o.z-14),restam:()=>i.restam(),reserva:D=>{t.voando+=D},libera:D=>{t.voando=Math.max(0,t.voando-D)},por:i.PACOTE},I=D=>D==="jornal"?b:i.rotaPeixe&&i.rotaPeixe(),C=null,y=[];function T(D){let ee=new ut,te=new pt({color:1409085,roughness:.5,metalness:.3}),P=new pt({color:3621201,roughness:.5,metalness:.6}),he=new ye(new Ft(.42,.3,.3,4,1,!0),te);he.rotation.y=Math.PI/4,he.scale.set(1,1,1.4),he.position.set(0,.55,.1),he.material.side=Gt,ee.add(he);let K=new ye(new qe(.42,.03,.58),te);K.position.set(0,.41,.1),ee.add(K);let me=new ye(new Ft(.17,.17,.09,16),new pt({color:1118481,roughness:.8}));me.rotation.z=Math.PI/2,me.position.set(0,.17,.58),ee.add(me);for(let ie of[-.22,.22]){let ue=new ye(new Ft(.022,.022,1.25,8),P);ue.rotation.x=Math.PI/2-.32,ue.position.set(ie,.5,-.12),ee.add(ue);let fe=new ye(new Ft(.018,.018,.38,6),P);fe.position.set(ie*.8,.2,-.15),ee.add(fe)}let ge=new ut;ee.add(ge);for(let ie=0;ie<Math.min(10,D);ie++){let ue=i.novoPacote();e.remove(ue),ue.position.set((ie%2-.5)*.26,.52+Math.floor(ie/4)*.2,-.08+Math.floor(ie/2)%2*.3),ue.scale.setScalar(.85),ge.add(ue)}return ee.userData={roda:me,carga:ge,maos:[new w(-.24,.74,-.66),new w(.24,.74,-.66)]},ee}function W(D){let ee=i.turma();if(!ee||!ee.length)return!1;let te=I(D.fase);if(!te)return!1;let P=Math.floor(Math.random()*ee.length);P===u&&(P=(P+1)%ee.length),u=P;let he=ee[P],K=i.clonaPessoa(he),me=new ut;me.add(K.inner),e.add(me);let ge=K.acts;for(let De in ge)De!=="andar"&&ge[De].stop();let ie=null;K.inner.traverse(De=>{!ie&&/^bip[_\s]?Head\d*_\d+$/i.test(De.name)&&(ie=De)}),ie||K.inner.traverse(De=>{!ie&&De.isBone&&/head/i.test(De.name)&&!/nub|top|end/i.test(De.name)&&(ie=De)});let ue=S(D.nome,D.foto);te.escalaRotulo&&ue.scale.multiplyScalar(te.escalaRotulo),e.add(ue);let fe=c++,we=(i.passo()||1.5)*he.alt/1.78,Te=l.length>20?1.35:1,Ve={R:te,g:me,mixer:K.mixer,andar:ge.andar,ossos:i.ossosBraco(K.inner),osCab:ie,sp:ue,alt:he.alt,estado:"entra",t:0,n:D.n,nome:D.nome,pos:te.inicio(fe),pega:te.pega(fe),corta:te.corta?te.corta(fe):null,joga:te.joga(fe),volta:te.volta(fe),sai:te.sai(fe),vel:we,v:1.55*Te,obj:null,obj0:null,yaw:Math.PI,braco:0,golpes:0,faca:null};if(D.carrinho){let De=T(D.pac);De.position.set(0,0,.95),me.add(De),Ve.carrinho=De,Ve.estado="leva",Ve.v=2,te.fase==="jornal"&&Ve.pos.set(n+6.6+Math.random()*.8,0,s.z+2.5),Ve.joga=te.joga(1).add(new w(0,0,.5))}return Ve.pos.y=te.chao(Ve.pos.x),Ve.andar.play(),a.push(Ve),!0}function F(D,ee,te){let P=ee.x-D.pos.x,he=ee.z-D.pos.z,K=Math.hypot(P,he);if(K<.12)return D.andar.timeScale=0,!0;let me=Math.min(K,D.v*te);return D.pos.x+=P/K*me,D.pos.z+=he/K*me,D.andar.timeScale=Math.min(1.8,D.v/D.vel),X(D,Math.atan2(P,he),te),!1}function X(D,ee,te){let P=ee-D.yaw;P=Math.atan2(Math.sin(P),Math.cos(P)),D.yaw+=P*Math.min(1,te*8)}function k(D){D.obj&&(D.R.tira||(ee=>e.remove(ee)))(D.obj),D.faca&&D.R.tiraCutelo&&D.R.tiraCutelo(D.faca),D.carrinho&&D.carrinho.userData.carga.clear(),A(D.nome,D.sp),e.remove(D.g),D.mixer.stopAllAction(),D.g.traverse(ee=>{ee.isMesh&&ee.material.dispose?.()})}function Q(D,ee){let te=D.ossos;return te?(te.Lupperarm.getWorldPosition(f),te.Rupperarm.getWorldPosition(p),m.set(Math.sin(D.yaw),0,Math.cos(D.yaw)),ee.copy(f).add(p).multiplyScalar(.5).addScaledVector(m,.32*D.alt/1.75).setY((f.y+p.y)/2-.2*D.alt/1.75)):ee.copy(D.pos).setY(D.pos.y+D.alt*.62)}function v(D,ee,te){let P=D.ossos;if(!P)return;m.set(Math.sin(D.yaw),0,Math.cos(D.yaw)),g.set(m.z,0,-m.x);let he=.2*D.alt/1.75;i.ikBraco([P.Lupperarm,P.Lforearm,P.Lhand],ee.clone().addScaledVector(g,he),g.clone()),te||i.ikBraco([P.Rupperarm,P.Rforearm,P.Rhand],ee.clone().addScaledVector(g,-he),g.clone().negate())}function J(D){t.fase!==C&&((a.length||l.length||y.length)&&ae(),C=t.fase);let ee=performance.now();if(a.length<gE&&l.length&&ee>h&&i.turma()){let te=l[0];W(te)?(l.shift(),h=ee+(l.length>20?260:420)):I(te.fase)||l.shift()}for(let te=a.length-1;te>=0;te--){let P=a[te],he=P.R;P.t+=D;let K=!1,me=null;if(P.estado==="entra")F(P,P.pega,D)&&(P.estado="pega",P.t=0);else if(P.estado==="pega")X(P,he.yawPega,D),P.obj||(P.obj=he.objeto(),P.obj0=he.origem()),K=!0,P.t>.55&&(P.estado=P.corta?"vaiCortar":"leva",P.t=0);else if(P.estado==="vaiCortar")K=!0,F(P,P.corta.pos,D*.92)&&(P.estado="corta",P.t=0,P.golpes=0,!P.faca&&he.cutelo&&(P.faca=he.cutelo()));else if(P.estado==="corta"){X(P,P.corta.yaw,D);let ge=(P.t-.3)/.42;if(P.t>.3){let ie=ge-Math.floor(ge),ue=ie<.55?ie/.55:1-(ie-.55)/.45;me=P.corta.tabua.clone().add(x.set(0,.06+ue*.38,0)),Math.floor(ge)>P.golpes-1&&ie>.9&&P.golpes<3&&(P.golpes++,i.somTac&&i.somTac())}P.t>.3+3*.42&&(P.estado="leva",P.t=0,P.faca&&he.tiraCutelo&&(he.tiraCutelo(P.faca),P.faca=null))}else if(P.estado==="leva")K=!0,F(P,P.joga,D*.92)&&(P.estado="joga",P.t=0);else if(P.estado==="joga"&&P.carrinho){X(P,he.yawJoga,D);let ge=P.carrinho.userData.carga.children;if(P.solta=P.solta||0,P.t>.4&&ge.length&&P.t>.4+P.solta*.15){let ie=ge[ge.length-1];ie.updateMatrixWorld(!0);let ue=ie.getWorldPosition(new w);P.carrinho.userData.carga.remove(ie),ie.position.copy(ue),ie.scale.setScalar(1),e.add(ie),P.solta++;let fe=ge.length===0,we=P.n;i.somJogar&&i.somJogar(),y.push({o:ie,R:he,de:ue,para:he.alvo(),t:0,dur:.55,h:.9,n:fe?we:0,so:!fe}),fe&&(P.n=0)}!ge.length&&P.t>.4+P.solta*.15+.5&&(P.estado="volta",P.t=0)}else if(P.estado==="joga"){if(X(P,he.yawJoga,D),K=P.t<.3,P.t>.3&&P.obj){let ge=P.obj,ie=P.n;P.obj=null,i.somJogar&&i.somJogar(),y.push({o:ge,R:he,de:ge.position.clone(),para:he.alvo(),t:0,dur:.6,h:1.1,n:ie}),P.n=0}P.t>.8&&(P.estado="volta",P.t=0)}else if(P.estado==="volta")F(P,P.volta,D)&&(P.estado="sai");else if(P.estado==="sai"&&F(P,P.sai,D)){k(P),a.splice(te,1);continue}if(P.pos.y=he.chao(P.pos.x),P.g.position.copy(P.pos),P.g.rotation.y=P.yaw,P.mixer.update(D),P.g.updateMatrixWorld(!0),P.carrinho){if(P.carrinho.userData.roda.rotation.x+=(P.andar.timeScale>0?P.v:0)*D/.17,P.ossos){P.carrinho.updateMatrixWorld(!0);let[ge,ie]=P.carrinho.userData.maos;m.set(Math.sin(P.yaw),0,Math.cos(P.yaw)),g.set(m.z,0,-m.x),i.ikBraco([P.ossos.Lupperarm,P.ossos.Lforearm,P.ossos.Lhand],P.carrinho.localToWorld(ie.clone()),g.clone()),i.ikBraco([P.ossos.Rupperarm,P.ossos.Rforearm,P.ossos.Rhand],P.carrinho.localToWorld(ge.clone()),g.clone().negate())}P.osCab?P.osCab.getWorldPosition(f):f.copy(P.pos).setY(P.pos.y+P.alt),P.sp.position.set(f.x,f.y+.4*P.alt/1.75,f.z);continue}if(P.braco=Math.max(0,Math.min(1,P.braco+(K||P.estado==="corta"?D*6:-D*4))),P.estado==="corta"&&P.obj)P.obj.position.lerp(P.corta.tabua.clone().add(x.set(0,.05,0)),Math.min(1,D*10)),P.obj.rotation.set(0,P.yaw+Math.PI/2,0),me&&P.ossos&&(i.ikBraco([P.ossos.Rupperarm,P.ossos.Rforearm,P.ossos.Rhand],me,g.set(-Math.cos(P.yaw),0,Math.sin(P.yaw))),P.faca&&i.seguraCutelo&&i.seguraCutelo(P.faca,P.ossos.Rhand,P.ossos.Rforearm,g)),v(P,P.corta.tabua.clone().add(x.set(0,.08,0)),!0);else if(P.obj||P.braco>.02){let ge=Q(P,new w);if(P.obj){if(P.estado==="pega"){let ie=Math.min(1,P.t/.45);P.obj.position.lerpVectors(P.obj0,ge,ie),P.obj.position.y+=Math.sin(ie*Math.PI)*.25}else P.obj.position.copy(ge);P.obj.rotation.set(0,P.yaw+(he.fase==="jornal"?0:Math.PI/2),0)}if(P.braco>.02){let ie=P.obj?P.obj.position:ge;v(P,new w().copy(P.pos).setY(ie.y-.35).lerp(ie,P.braco))}}P.osCab?P.osCab.getWorldPosition(f):f.copy(P.pos).setY(P.pos.y+P.alt),P.sp.position.set(f.x,f.y+.4*P.alt/1.75,f.z)}for(let te=y.length-1;te>=0;te--){let P=y[te];P.t+=D/P.dur;let he=Math.min(1,P.t);P.o.position.lerpVectors(P.de,P.para,he),P.o.position.y+=Math.sin(he*Math.PI)*P.h,P.o.rotation.z+=D*8,he>=1&&(y.splice(te,1),(P.R.tira||(K=>e.remove(K)))(P.o),P.n&&(P.R.libera(P.n),P.R.chegou(P.n)))}}function $(D,ee){let te=I(t.fase);if(!te)return 0;ee=Math.max(1,Math.min(400,Math.floor(ee)||1));let P=0;for(let he=0;he<ee;he++){let K=te.restam();if(K<=0)break;let me=Math.min(te.por,K);te.reserva(me),P+=me,l.push({n:me,fase:t.fase,nome:(D.nome||"?").slice(0,24),foto:D.foto||""})}return P}function G(D,ee){let te=I(t.fase);if(!te)return 0;let P=Math.min(Math.max(1,ee)*te.por,te.restam());return P<=0?0:(te.reserva(P),l.unshift({n:P,pac:Math.max(1,ee),carrinho:!0,fase:t.fase,nome:(D.nome||"?").slice(0,24),foto:D.foto||""}),P)}function ae(){for(let D of a)k(D),D.n&&D.R.libera(D.n);for(let D of l){let ee=I(D.fase);ee&&ee.libera(D.n)}for(let D of y)(D.R.tira||(ee=>e.remove(ee)))(D.o),D.R.libera(D.n);a.length=0,l.length=0,y.length=0}return{montaCarrinho:T,update:J,chegam:$,chegaCarrinho:G,limpa:ae,quantos:()=>a.length+l.length,dbg:()=>({fila:l.length,l:a.map(D=>[D.estado,+D.pos.x.toFixed(1),+D.pos.z.toFixed(1)])})}}function rg(i){let e=new Map;function t(s,r){let o=e.get(s);if(!o){let l=document.createElement("canvas");l.width=512,l.height=600;let c=l.getContext("2d");c.scale(2,2),c.imageSmoothingQuality="high";let u=new vn(l);u.colorSpace=Lt,u.anisotropy=4,u.generateMipmaps=!0,u.minFilter=$n;let h=d=>{if(c.clearRect(0,0,256,300),c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.fillStyle="#1b1b1b",c.beginPath(),c.arc(128,104,100,0,Math.PI*2),c.fill(),c.fillStyle="#f97316",c.beginPath(),c.arc(128,104,94,0,Math.PI*2),c.fill(),c.save(),c.beginPath(),c.arc(128,104,82,0,Math.PI*2),c.clip(),d){let x=Math.min(d.width,d.height);c.drawImage(d,(d.width-x)/2,(d.height-x)/2,x,x,46,22,164,164)}else c.fillStyle="#0f5132",c.fillRect(0,0,256,300),c.fillStyle="#fff",c.font="bold 96px Arial",c.textAlign="center",c.textBaseline="middle",c.fillText((s||"?")[0].toUpperCase(),128,108);c.restore();let f=(s||"").slice(0,12);c.font="bold 46px Arial";let p=Math.min(254,c.measureText(f).width+28);c.fillStyle="rgba(17,24,39,.94)",c.beginPath(),c.roundRect(128-p/2,220,p,66,33),c.fill(),c.fillStyle="#fff",c.textAlign="center",c.textBaseline="middle",c.fillText(f,128,254,244),u.needsUpdate=!0};if(h(null),r){let d=new Image;d.crossOrigin="anonymous",d.onload=()=>h(d),d.src=/^https?:/.test(r)?"foto?u="+encodeURIComponent(r):r}o={tex:u,n:0},e.set(s,o)}o.n++;let a=new Yn(new On({map:o.tex,transparent:!0,depthWrite:!1}));return a.scale.set(.55,.55*300/256,1),a}function n(s,r){i.remove(r),r.material.dispose();let o=e.get(s);o&&--o.n<=0&&(o.tex.dispose(),e.delete(s))}return{pega:t,solta:n}}var og=["correndo","correndo_com_caixa","carregando_caixa","parado","pegando_objeto","arremessando","pulo","tropecando","comemorando","pose_sentado_homem","caindo_de_cara","levantando_do_chao","sentado_vitoria","sentado_parado","sentado_conversando","sentado_conversando_2"],xE=new Set(["pegando_objeto","arremessando","pulo","tropecando","comemorando","caindo_de_cara","levantando_do_chao","sentado_vitoria"]);function ag(i){let{scene:e,tio:t,trocar:n,nodePos:s,texturaJornal:r,criaCaminhao:o,batida:a,ctxSom:l,saida:c,relata:u,poeira:h,qs:d}=i,f=s(2),p=f-9,x=f+8.5,m=new w(f+3.6,0,s(2)-37.5),g=new w(m.x,0,m.z+3),S=new w(m.x+.3,.05,g.z+1.6),A=new w(f+9.35,.16,s(2)-21),b=new w(x-.05,.16,A.z),I=m.z-6.5,C=b.z+8,y=m.x-1.55,T=m.x+1.55,W=m.z-4.3,F=g.z+.35;function X(O){if(st&&st.visible&&Math.abs(st.position.z-m.z)<.5&&O.x>y&&O.x<T&&O.z>W&&O.z<F){let j=[O.x-y,T-O.x,O.z-W,F-O.z],de=Math.min(...j);de===j[0]?O.x=y:de===j[1]?O.x=T:de===j[2]?O.z=W:O.z=F}}let k=f+4,Q=(()=>{try{return JSON.parse(localStorage.getItem("tioTrabalho")||"{}")}catch{return{}}})(),v={nivel:Math.max(1,Q.nivel|0)||1,feitos:Math.max(0,Q.feitos|0),carregando:null,estado:"livre",t:0,chao:[],voos:[],fim:!1,piloto:0,boost:0,prontoAnim:!1},J=5,$=rg(e),G=()=>1e3,ae=()=>1e3,D=O=>O<=1?5:O<=5?10:O<=10?20:O<=30?30:Math.round(O),ee=O=>{let j=Math.max(1,Number(O.qtd)||1),de=Number(O.moedas)||Math.max(1,Math.round((Number(O.valor)||j)/j));return D(de)*j};v.meta=G(v.nivel),v.feitos>=v.meta&&(v.feitos=0),v.voando=0,v.fase="jornal";let te=()=>{try{localStorage.setItem("tioTrabalho",JSON.stringify({nivel:v.nivel,feitos:v.feitos,fase:v.fase,entregas:v.entregas}))}catch{}},P=null,he=.548/104.3,K=new dt().setFromAxisAngle(new w(1,0,0),-Math.PI/2),me=new dt;function ge(O){for(let j of O.tracks){let de=j.values;if(/Hips\.position$/.test(j.name)){for(let be=0;be<de.length;be+=3){let et=de[be],je=de[be+1],Rt=de[be+2];de[be]=he*et,de[be+1]=he*Rt,de[be+2]=-he*je}for(let be=3;be<de.length;be+=3)de[be]=de[0],de[be+1]=de[1]}else if(/Hips\.quaternion$/.test(j.name))for(let be=0;be<de.length;be+=4)me.fromArray(de,be),me.premultiply(K),me.toArray(de,be)}return O}let ie=new Ci,ue=og.length;for(let O of og)ie.load("models/jogo/"+O+".glb",j=>{let de=ge(j.animations[0]);de.name=O;let be=t.mixer.clipAction(de);t.acts[O]=be,xE.has(O)&&(be.setLoop(zs,1),be.clampWhenFinished=!0),--ue===0&&(v.prontoAnim=!0,console.log("anima\xE7\xF5es do trabalho prontas"))},void 0,j=>{u("anima\xE7\xE3o do trabalho falhou: "+O+" "+(j&&j.message)),--ue===0&&(v.prontoAnim=!0)});function fe(O){let j=document.createElement("canvas");j.width=256,j.height=128;let de=j.getContext("2d");if(O){de.fillStyle="#efe9db",de.fillRect(0,0,256,128),de.fillStyle="#1f3b73",de.fillRect(0,0,256,18),de.fillStyle="#b3242a",de.font="bold 30px Georgia, serif",de.textAlign="center",de.fillText("JORNAL",128,52),de.fillStyle="#333";for(let et=0;et<6;et++)de.fillRect(18,66+et*9,100,4),de.fillRect(138,66+et*9,100,4)}else{de.fillStyle="#e9e2d0",de.fillRect(0,0,256,128);for(let et=0;et<128;et+=3)de.fillStyle=et%6?"#d8cfb9":"#f6f1e4",de.fillRect(0,et,256,1.5)}de.fillStyle="#7a5a33",de.fillRect(120,0,16,128),O&&de.fillRect(0,56,256,14);let be=new vn(j);return be.colorSpace=Lt,be}let we=new qe(.5,.26,.38),Te=new pt({map:fe(!1),roughness:.85}),Ve=new pt({map:fe(!0),roughness:.8}),De=[Te,Te,Ve,Te,Te,Te],Re=()=>{let O=new ye(we,De);return O.castShadow=!1,e.add(O),O},Ie=O=>{O&&O.parent&&O.parent.remove(O)},Fe=new ut;Fe.position.copy(A),e.add(Fe);{let O=new pt({color:9069111,roughness:.9});for(let je of[-.42,0,.42]){let Rt=new ye(new qe(1.2,.05,.22),O);Rt.position.set(0,.13,je),Fe.add(Rt)}for(let je of[-.5,0,.5]){let Rt=new ye(new qe(.14,.11,1.06),O);Rt.position.set(je,.055,0),Fe.add(Rt)}let j=document.createElement("canvas");j.width=256,j.height=96;let de=j.getContext("2d");de.fillStyle="#1f3b73",de.fillRect(0,0,256,96),de.fillStyle="#fff",de.font="bold 34px Arial",de.textAlign="center",de.fillText("JORNAL",128,44),de.font="bold 22px Arial",de.fillText("DO BAIRRO",128,78);let be=new vn(j);be.colorSpace=Lt;let et=new ye(new fn(.9,.34),new pt({map:be,roughness:.6}));et.position.set(0,1.75,-.66),Fe.add(et);for(let je of[-1,1]){let Rt=new ye(new qe(.05,1.6,.05),O);Rt.position.set(je*.4,.9,-.66),Fe.add(Rt)}}let at=16,xe=new Bn(we,De,at);xe.position.copy(A),e.add(xe);let yt=new nt,ht=new w,vt=new w(1,1,1),Dt=new dt,bt=new qn;function Y(O){let j=Math.floor(O/4),de=O%4;return ht.set(de%2?.27:-.27,.29+j*.27,de<2?-.2:.2)}let mt=()=>Math.max(0,v.meta-v.feitos-(v.carregando?J:0)-v.chao.length*J-v.voando);function Mt(){let O=Math.min(at,Math.ceil(mt()/J));for(let j=0;j<O;j++)bt.set(0,(j*37%7-3)*.03,0),Dt.setFromEuler(bt),yt.compose(Y(j),Dt,vt),xe.setMatrixAt(j,yt);xe.count=O,xe.instanceMatrix.needsUpdate=!0}let st=null,Ae=null;function en(){let O=o(),j=O.children[0],de=j.material.slice();de[5]=new gt({visible:!1}),j.material=de;let be=new ye(new qe(2.18,2.28,4.1),new pt({color:8020552,roughness:1,side:Mn}));be.position.copy(j.position),O.add(be);let et=[];for(let je of[-1,1]){let Rt=new ut;Rt.position.set(je*1.15,1.85,-3),O.add(Rt);let gn=new ye(new qe(1.12,2.3,.05),new pt({color:15328211,roughness:.7}));gn.position.set(-je*.56,0,0),Rt.add(gn),Rt.rotation.y=je*1.95,et.push(Rt)}O.userData.portas=et,Ae=new Bn(we,De,64),Ae.count=0,O.add(Ae),O.position.copy(m),O.rotation.y=Math.PI,e.add(O),st=O,$e()}function Ke(O){let j=Math.floor(O/16),de=O%16,be=Math.floor(de/4),et=de%4;return ht.set(-.8+et*.53,.78+j*.27,.95-be*.52)}function $e(){if(!Ae)return;let O=Math.min(64,Math.round(v.feitos/v.meta*64));for(let j=0;j<O;j++)bt.set(0,(j*53%5-2)*.05,0),Dt.setFromEuler(bt),yt.compose(Ke(j),Dt,vt),Ae.setMatrixAt(j,yt);Ae.count=O,Ae.instanceMatrix.needsUpdate=!0}let E=O=>O.set(m.x,1.55,g.z-.7);function _(O,j,de,be,et=1){let je=l();if(!je)return;let Rt=Math.floor(je.sampleRate*O),gn=je.createBuffer(1,Rt,je.sampleRate),Pt=gn.getChannelData(0);for(let zt=0;zt<Rt;zt++)Pt[zt]=(Math.random()*2-1)*Math.pow(1-zt/Rt,1.4);let ot=je.createBufferSource();ot.buffer=gn;let Ht=je.createBiquadFilter();Ht.type="bandpass",Ht.Q.value=et,Ht.frequency.setValueAtTime(j,je.currentTime),Ht.frequency.exponentialRampToValueAtTime(de,je.currentTime+O);let hn=je.createGain();hn.gain.value=be,ot.connect(Ht),Ht.connect(hn),hn.connect(c()),ot.start()}let N=()=>_(.25,2400,1200,.5,.8),z=()=>_(.35,500,2e3,.35,1.2);function q(){let O=l();if(!O)return;let j=O.currentTime;[523,659,784,1047].forEach((de,be)=>{let et=O.createOscillator(),je=O.createGain();et.type="triangle",et.frequency.value=de,je.gain.setValueAtTime(0,j+be*.13),je.gain.linearRampToValueAtTime(.22,j+be*.13+.02),je.gain.exponentialRampToValueAtTime(.001,j+be*.13+(be===3?.9:.3)),et.connect(je),je.connect(c()),et.start(j+be*.13),et.stop(j+be*.13+1)})}let H=()=>{let O=l();if(!O)return;let j=O.createOscillator(),de=O.createGain();j.type="square",j.frequency.value=1150,de.gain.setValueAtTime(.06,O.currentTime),de.gain.setValueAtTime(0,O.currentTime+.22),j.connect(de),de.connect(c()),j.start(),j.stop(O.currentTime+.25)},V=()=>{let O=l();if(!O)return;let j=O.createOscillator(),de=O.createGain();j.type="sine",j.frequency.setValueAtTime(880,O.currentTime),j.frequency.exponentialRampToValueAtTime(1320,O.currentTime+.08),de.gain.setValueAtTime(.18,O.currentTime),de.gain.exponentialRampToValueAtTime(.001,O.currentTime+.35),j.connect(de),de.connect(c()),j.start(),j.stop(O.currentTime+.4)},U=document.getElementById("placa"),B=document.getElementById("jogo-banner"),ce=document.getElementById("jogo-pops");function L(){document.body.classList.toggle("fase-moto",v.fase==="moto"),U&&(U.innerHTML=v.fase==="moto"?`\u{1F41F} PEIXES <b>${v.entregas}/${v.metaE}</b>`:`\u{1F4F0} CAMINH\xC3O <b>${v.feitos}/${v.meta}</b>`)}let se=document.getElementById("jogo-fade");function ne(O){if(!se)return O();se.classList.add("mostra"),setTimeout(()=>{try{O()}finally{setTimeout(()=>se.classList.remove("mostra"),250)}},550)}function ve(O,j){if(!ce)return;let de=document.createElement("div");de.className="pop",de.textContent=O,j&&(de.style.color=j),de.style.left=30+Math.random()*40+"%",ce.appendChild(de),setTimeout(()=>de.remove(),2600)}function Me(){Se(v.fase==="moto"?"\u{1F41F} COMANDOS<small>ESPA\xC7O d\xE1 uma facada (3 facadas = peixe no balde)<br>P piloto autom\xE1tico<br>0 zera o placar</small>":"\u{1F4F0} COMANDOS<small>W A S D anda \xB7 SHIFT corre \xB7 ESPA\xC7O pega na banca / joga no caminh\xE3o / pula<br>P piloto autom\xE1tico \xB7 0 zera o placar</small>",6e3)}function Se(O,j=4500){B&&(B.innerHTML=O,B.classList.add("mostra"),clearTimeout(Se.t),Se.t=setTimeout(()=>B.classList.remove("mostra"),j))}let pe={w:0,a:0,s:0,d:0,shift:0},Ee={w:0,a:0,s:0,d:0,shift:0},_e=!1,Oe=0,Qe={w:"w",arrowup:"w",a:"a",arrowleft:"a",s:"s",arrowdown:"s",d:"d",arrowright:"d",shift:"shift"};addEventListener("keydown",O=>{let j=O.key.toLowerCase();Qe[j]?(pe[Qe[j]]=1,Oe=performance.now(),O.preventDefault()):j===" "||j==="spacebar"?(O.repeat||(_e=!0),Oe=performance.now(),O.preventDefault()):j==="p"&&!O.repeat?Xt(!v.piloto):j==="0"&&!O.repeat?Tt():j==="t"&&!O.repeat?Me():j==="1"&&!O.repeat?le("jornal"):j==="2"&&!O.repeat&&le("moto")}),addEventListener("keyup",O=>{let j=O.key.toLowerCase();Qe[j]&&(pe[Qe[j]]=0)}),addEventListener("blur",()=>{pe.w=pe.a=pe.s=pe.d=0});function Le(O){O&&(O.k&&O.k in Ee&&(Ee[O.k]=O.v?1:0,Oe=performance.now(),O.v&&(Ee.t=performance.now())),O.acao&&(_e=!0,Oe=performance.now()),"piloto"in O&&Xt(!!O.piloto),(O.fase==="moto"||O.fase==="jornal")&&le(O.fase),O.zera&&Tt())}function Tt(){try{Pe.limpa(),At.limpa()}catch{}v.nivel=1,v.feitos=0,v.meta=G(1),v.entregas=0,v.metaE=ae(1),v.voando=0,v.voandoP=0,v.fim=!1,v.carregando&&(Ie(v.carregando),v.carregando=null);for(let O of v.chao)Ie(O);v.chao=[],te(),$e(),Mt(),L(),v.fase!=="jornal"&&le("jornal"),Se("\u{1F504} PLACAR ZERADO<small>dia 1 \xB7 caminh\xE3o e balde vazios</small>",3e3)}setInterval(()=>{Ee.t&&performance.now()-Ee.t>4e3&&(Ee.w||Ee.a||Ee.s||Ee.d)&&(Ee.w=Ee.a=Ee.s=Ee.d=0)},1e3);function Xt(O){v.piloto=O?1/0:0;try{window.__sock&&window.__sock.emit("jogoPiloto",{on:!!O,ate:0})}catch{}console.log("piloto autom\xE1tico",O?"ligado":"desligado")}let Gn=new w,Qi=new w,Lr=new w,oc="";function Pn(O,j=.18,de=1){let be=t.acts[O];be&&((oc!==O||!be.isRunning())&&(n(O,j),oc=O),be.timeScale=de)}let ac=(O,j)=>Math.hypot(t.pos.x-O.x,t.pos.z-O.z)<j,Ni=()=>t.pos.x>b.x-1.6&&Math.abs(t.pos.z-b.z)<1.5,Dr=()=>ac(S,1.9);function cc(){if(!(v.estado!=="livre"||v.fim)){if(!v.carregando){let O=v.chao.find(j=>Math.hypot(j.position.x-t.pos.x,j.position.z-t.pos.z)<1.3);return O?js(O):Ni()&&mt()>0?js(null):uc()}if(Dr())return lc();Ui()}}function Go(O){t.yawAlvo=Math.atan2(O.x-t.pos.x,O.z-t.pos.z)}function js(O){v.estado="pegar",v.t=0,v.doChao=O,Go(O?O.position:A),Pn("pegando_objeto",.15,v.cafe&&v.cafe.fase==="turbo"?2.3:1.6)}function lc(){v.estado="jogar",v.t=0,Go(g),Pn("arremessando",.15,v.cafe&&v.cafe.fase==="turbo"?1.95:1.35)}function uc(){v.estado="pular",v.t=0,Pn("pulo",.1,1.05)}function Ui(){let O=v.carregando;O&&(v.carregando=null,v.voos.push({obj:O,de:O.position.clone(),para:new w(t.pos.x+Math.sin(t.yaw)*.5,.29,t.pos.z+Math.cos(t.yaw)*.5),t:0,dur:.35,h:.1,fim:j=>{j.rotation.set(0,t.yaw+.3,0),v.chao.push(j)}}))}function hc(O){if(!v.fim){if(v.estado!=="livre"||!v.prontoAnim){v.carregando&&Ui();return}if(v.estado="tropeco",v.t=0,Pn("tropecando",.12,1.15),v.carregando){let j=v.carregando;v.carregando=null;let de=Gn.set(Math.sin(t.yaw),0,Math.cos(t.yaw));v.voos.push({obj:j,de:j.position.clone(),para:new w(Zs(t.pos.x+de.x*1.6),.29,Js(t.pos.z+de.z*1.6)),t:0,dur:.6,h:.7,fim:be=>{be.rotation.set(0,Math.random()*3,0),v.chao.push(be),a()}})}O&&ve("\u{1F635} "+O,"#fca5a5")}}let Zs=O=>Math.max(p,Math.min(x,O)),Js=O=>Math.max(I,Math.min(C,O));function Df(O=0,j=J){let de=Re();de.visible=!1,v.voando+=j;let be=A.clone().add(Qi.set((Math.random()-.5)*.5,1.1,0)),et=E(new w).add(Qi.set((Math.random()-.5)*.8,0,-.5));v.voos.push({obj:de,de:be,para:et,t:-O,dur:1.4,h:4.5,gira:!0,fim:je=>{Ie(je),v.voando-=j,Nr(j)}})}function Nr(O=J){v.feitos=Math.min(v.meta,v.feitos+O),a(),$e(),L(),te(),v.feitos>=v.meta&&!v.fim&&dc()}function Nf(O){if(v.feitos<=0||v.fim)return hc(O);v.feitos--,$e(),L(),te();let j=Re(),de=E(new w),be=A.clone().add(Qi.set(0,.6,0));v.voos.push({obj:j,de,para:be,t:0,dur:1.2,h:3,gira:!0,fim:et=>{Ie(et),Mt()}}),ve("\u{1F4F0} \u22121 "+(O||""),"#fca5a5")}function dc(){v.fim=!0,te(),setTimeout(()=>{v.carregando&&Ui(),v.estado="comemora",v.t=0,Pn("comemorando",.2,1),q(),Se(`\u{1F389} CAMINH\xC3O CHEIO!<small>${v.meta} jornais carregados</small>`,6e3),v.cafe&&At.fimCafe(),At.festa()},600);let O=0,j=st.userData.portas,de=st.position.z;i.anima(be=>{O+=be;let et=Math.min(1,Math.max(0,O-8.2)/1.2);j.forEach((Rt,gn)=>{Rt.rotation.y=(gn?1:-1)*1.95*(1-et)});let je=9.5;if(O>je){let Rt=O-je;st.position.z=de-2.4*Rt*Rt;for(let gn of st.userData.rodas)gn.rotation.x+=be*Rt*6}if(O>je+5.5)return ne(()=>{t.pos.set((p+x)/2,.16,b.z-2),t.yaw=0,t.yawAlvo=0,v.estado="livre",v.top={},re()}),!1})}function R(){ne(()=>{for(let O of v.chao)Ie(O);v.chao=[],v.fase="moto",v.entregas=0,v.metaE=ae(v.nivel),v.fim=!1,v.estado="livre",st.position.copy(m),st.visible=!0,P.entra(),te(),L(),setTimeout(()=>Se(`\u{1F41F} HORA DA PEIXARIA!<small>${v.metaE} peixes pra cortar</small>`,4e3),600)})}function Z(){v.fim=!0,te(),Pn("sentado_vitoria",.2,1),q(),Se(`\u{1F389} DIA ${v.nivel} CONCLU\xCDDO!<small>${v.metaE} peixes no balde</small>`,5500),setTimeout(()=>ne(()=>{P.sai(),v.fase="jornal",t.pos.set((p+x)/2,.16,b.z-2),t.yaw=0,t.yawAlvo=0,v.estado="livre",re()}),4500)}function le(O){O===v.fase||!P||ne(()=>{if(v.fim=!1,v.estado="livre",O==="moto"){v.carregando&&(Ie(v.carregando),v.carregando=null);for(let j of v.chao)Ie(j);v.chao=[],v.fase="moto",v.metaE=ae(v.nivel),v.entregas>=v.metaE&&(v.entregas=0),P.entra()}else P.sai(),v.fase="jornal",st.position.copy(m),st.userData.portas.forEach((j,de)=>{j.rotation.y=(de?1:-1)*1.95}),t.pos.set((p+x)/2,.16,b.z-2),t.yaw=0,t.yawAlvo=0,Mt(),$e();te(),L()})}function re(){v.nivel++,v.meta=G(v.nivel),v.feitos=0,v.fim=!1;for(let be of v.chao)Ie(be);v.chao=[],te(),L(),Mt(),st.userData.portas.forEach((be,et)=>{be.rotation.y=(et?1:-1)*1.95}),$e();let O=0,j=0,de=m.z-60;st.position.set(m.x,0,de),i.anima(be=>{O+=be;let et=Math.min(1,O/6),je=1-Math.pow(1-et,3);et<.95&&(j-=be)<=0&&(j=.55,H()),st.position.z=de+(m.z-de)*je;for(let Rt of st.userData.rodas)Rt.rotation.x-=be*(1-je)*10;if(et>=1)return Se(`\u{1F4F0} DIA ${v.nivel}<small>${v.meta} jornais pra carregar</small>`,3500),!1})}function oe(O){if(!v.prontoAnim){Pn("parado");return}if(v.fase==="moto"&&P){P.M.ativo||P.entra();let Pt=performance.now();v.piloto&&Pt>v.piloto&&Xt(!1);let ot=pe.w||pe.a||pe.s||pe.d||Ee.w||Ee.a||Ee.s||Ee.d,Ht={w:pe.w||Ee.w,a:pe.a||Ee.a,s:pe.s||Ee.s,d:pe.d||Ee.d,acao:_e,piloto:!!v.piloto&&!ot&&Pt-Oe>1500};_e=!1,v.fim?(t.pos.copy(P.M.pos),P.M.v=Math.max(0,P.M.v-8*O)):P.mover(O,Ht);return}if(v.t+=O,At.controlaTio()){At.moverTio(O);return}if(v.tchauAte>performance.now()&&!v.carregando&&v.estado==="livre"){Pn("parado",.2),t.yawAlvo=0;return}if(v.cafe&&v.cafe.fase==="bebe"){Pn(v.carregando?"carregando_caixa":"parado",.2),t.yawAlvo=0;let Pt=-t.yaw;Pt=Math.atan2(Math.sin(Pt),Math.cos(Pt)),t.yaw+=Pt*Math.min(1,O*10);return}let j=!!(v.cafe&&v.cafe.fase==="turbo");j&&(v.t+=O*1.4),(t.pos.x<p-.3||t.pos.x>x+.3||t.pos.z<I-.3||t.pos.z>C+.3)&&(t.pos.x=Zs(t.pos.x),t.pos.z=Js(t.pos.z),t.pos.y=.16);let de=0,be=0,et=performance.now();v.piloto&&et>v.piloto&&Xt(!1);let je=pe.w||pe.a||pe.s||pe.d||Ee.w||Ee.a||Ee.s||Ee.d;if(j||v.piloto&&!je&&et-Oe>1500){let Pt=v.carregando?S:v.chao[0]?v.chao[0].position:b,ot=Pt.x-t.pos.x,Ht=Pt.z-t.pos.z,hn=Math.hypot(ot,Ht);v.estado==="livre"&&!v.fim&&((v.carregando?Dr():v.chao[0]?hn<1.1:Ni()&&hn<.9)&&mt()+(v.chao.length?1:0)+(v.carregando?1:0)>0?_e=!0:hn>.15&&(de=ot/hn,be=Ht/hn))}else de=(pe.d||Ee.d)-(pe.a||Ee.a),be=(pe.s||Ee.s)-(pe.w||Ee.w);_e&&(_e=!1,cc());let Rt=Math.hypot(de,be);if((v.estado==="livre"||v.estado==="pular")&&Rt>.01&&!v.fim){de/=Rt,be/=Rt;let Pt=j||pe.shift||Ee.shift||v.piloto&&!je,ot=(v.carregando?Pt?2.7:1.7:Pt?3.6:1.9)*(et<v.boost?1.3:1)*(j?3.2:1);t.pos.x=Zs(t.pos.x+de*ot*O),t.pos.z=Js(t.pos.z+be*ot*O),X(t.pos),t.pos.y=Math.abs(t.pos.x-f)<3.65?.02:.16,t.yawAlvo=Math.atan2(de,be),v.estado==="livre"&&(v.carregando?Pn("correndo_com_caixa",.2,Math.min(2.6,ot/2.7)):Pt?Pn("correndo",.2,Math.min(2.6,ot/2.9)):Pn("andar",.25,ot/(t.passo||1.5)))}else v.estado==="livre"&&Pn(v.carregando?"carregando_caixa":"parado",.25,1);if(t.yawAlvo!=null){let Pt=t.yawAlvo-t.yaw;Pt=Math.atan2(Math.sin(Pt),Math.cos(Pt)),t.yaw+=Pt*Math.min(1,O*12)}if(v.estado==="pegar"){if(v.t>.62&&!v.carregando){if(v.doChao){let Pt=v.chao.indexOf(v.doChao);Pt>=0&&v.chao.splice(Pt,1),v.carregando=v.doChao}else v.carregando=Re();N(),Mt()}v.t>1.05&&(v.estado="livre",v.doChao=null)}else if(v.estado==="jogar"){if(v.t>.62&&v.carregando){let Pt=v.carregando;v.carregando=null,z(),v.voando+=J,v.voos.push({obj:Pt,de:Pt.position.clone(),para:E(new w).add(Qi.set((Math.random()-.5)*.6,0,-.4)),t:0,dur:.6,h:1.2,gira:!0,fim:ot=>{Ie(ot),v.voando-=J,Nr(J),ve("\u{1F4F0} +"+J,"#fde68a")}}),At.pacoteEntregue()}v.t>1.15&&(v.estado="livre")}else v.estado==="pular"?v.t>.85&&(v.estado="livre"):v.estado==="tropeco"?(v.t<.9&&(t.pos.x=Zs(t.pos.x+Math.sin(t.yaw)*1.2*O),t.pos.z=Js(t.pos.z+Math.cos(t.yaw)*1.2*O)),v.t>2.3&&(v.estado="livre")):v.estado==="comemora"&&v.t>2.9&&(v.estado="livre")}let Pe=sg({rotaPeixe:()=>P&&P.rotaAjudante,seguraCutelo:(...O)=>P&&P.seguraCutelo&&P.seguraCutelo(...O),somTac:()=>P&&P.somTac&&P.somTac(),rotulos:$,scene:e,turma:()=>i.turma&&i.turma(),clonaPessoa:i.clonaPessoa,ossosBraco:i.ossosBraco,ikBraco:i.ikBraco,passo:()=>t.passo||1.5,J:v,RUA:f,PILHA:A,ENTREGA:S,CAMINHAO:m,novoPacote:Re,tiraPacote:Ie,bocaMundo:E,chegouNoCaminhao:Nr,somJogar:z,restam:mt,PACOTE:J}),Be={};t.obj.traverse(O=>{O.isBone&&/LeftHand$/.test(O.name)&&(Be.e=O),O.isBone&&/RightHand$/.test(O.name)&&(Be.d=O)});let Ce={};t.obj.traverse(O=>{if(O.isBone){let j=O.name.replace(/^mixamorig:?/,"");Ce[j]||(Ce[j]=O)}});let Ne=new w,Ge=new w,lt=new w;i.anima(O=>{try{Pe.update(O)}catch(j){u("ajudantes: "+j.message)}if(v.fase==="jornal"&&v.tchauAte>performance.now()&&!v.carregando&&Ce.RightArm&&i.ikBraco){let j=performance.now();Ce.RightArm.getWorldPosition(Ge),lt.set(-Math.cos(t.yaw),0,Math.sin(t.yaw)),Ne.copy(Ge).addScaledVector(lt,.3+Math.sin(j/110)*.13).add(Ge.set(Math.sin(t.yaw)*.12,.45,Math.cos(t.yaw)*.12)),i.ikBraco([Ce.RightArm,Ce.RightForeArm,Ce.RightHand],Ne,lt)}if(v.carregando&&t.estado!=="andar"&&Ui(),st&&(st.visible=!t.caminhao),v.carregando&&Be.e&&Be.d){Be.e.getWorldPosition(Qi),Be.d.getWorldPosition(Lr);let j=v.carregando;j.position.copy(Qi).add(Lr).multiplyScalar(.5),j.position.x+=Math.sin(t.yaw)*.06,j.position.z+=Math.cos(t.yaw)*.06,j.position.y+=.02,j.rotation.set(0,t.yaw,0)}for(let j=v.voos.length-1;j>=0;j--){let de=v.voos[j];if(de.t+=O,de.t<0)continue;de.obj.visible=!0;let be=Math.min(1,de.t/de.dur);de.obj.position.lerpVectors(de.de,de.para,be),de.obj.position.y+=Math.sin(Math.PI*be)*de.h,de.gira&&(de.obj.rotation.x+=O*7,de.obj.rotation.y+=O*3),be>=1&&(v.voos.splice(j,1),de.fim&&de.fim(de.obj))}return!0});function xt(O){!O||O.tipo!=="presente"||setTimeout(()=>{if(O.evento||v.fim)return;let j=Math.max(1,Number(O.qtd)||1),de=Math.max(1,Number(O.moedas)||1),be=O.evJogo||ng(O.gift,de);if(At.presente(O,be))return;let et=Pe.chegam(O,de*j);if(et<=0)return;At.soma(O.nome,O.foto,et);let je=Math.ceil(et/J);V(),ve("\u{1F64B} "+(O.nome||"").slice(0,16)+(je>1?" trouxe "+je+" ajudantes":" trouxe um ajudante")+" +"+et+" \u{1F4F0}","#fda4af")},250)}function ke(O){v.boost=performance.now()+4500,ve("\u{1F4AA} "+(O&&O.nome||"").slice(0,16),"#86efac")}function wt(O,j){if(v.fase==="moto"&&P&&P.M.ativo)return P.camera(O,j);if(At.camera(O,j))return[O,j];let de=k+(t.pos.x-k)*.75;return O.set(de,t.pos.y+4.1,t.pos.z+6.4),j.set(de-.3,1,t.pos.z-3),[O,j]}let cn=(O,j)=>v.fase==="jornal"&&O>f-10.5&&O<f+10.5&&j>I-8&&j<C+4;en(),Mt(),L(),P=null;let At=ig({C:i,J:v,scene:e,tio:t,anim:Pn,pop:ve,aviso:Se,ruido:_,ctxSom:l,saida:c,somJogar:z,somPlim:V,novoPacote:Re,tiraPacote:Ie,bocaMundo:E,chegouNoCaminhao:Nr,restam:mt,PACOTE:J,RUA:f,PILHA:A,PEGA:b,ENTREGA:S,BOCA:g,CAMINHAO:m,rotulos:$,criaAve:i.criaAve,texturaJornal:r,grito:O=>i.grito&&i.grito(O),gritoForte:i.gritoForte,efeito:i.efeito,AZ0:I,AZ1:C,AX1:x,montaCarrinho:O=>Pe.montaCarrinho(O),turma:()=>i.turma&&i.turma(),clonaPessoa:i.clonaPessoa,ossosBraco:i.ossosBraco,ikBraco:i.ikBraco,desenhaPilha:Mt});return t.pos.set((p+x)/2,.16,b.z-2),t.yaw=0,t.yawAlvo=0,setTimeout(()=>Se(`\u{1F4F0} DIA ${v.nivel}<small>carregar o caminh\xE3o do jornal</small>`,4e3),1500),d.get("piloto")==="1"&&setTimeout(()=>Xt(!0),2500),{depoisRender:O=>{P&&P.pip(O)},mover:oe,camera:wt,presente:xt,torcida:ke,controleRemoto:Le,piloto:Xt,naArea:cn,estado:v,RUA:f,AZ0:I,AZ1:C,AX0:p,AX1:x,irPara:le,moto:()=>P,festa:()=>At.festa(),tchau:()=>{v.tchauAte=performance.now()+3600},ajudantes:()=>Pe.quantos(),ajudDbg:()=>Pe.dbg(),tropecar:()=>hc("teste"),ajuda:O=>xt({tipo:"presente",nome:"teste",valor:O,gift:"Rose"}),atrapalha:()=>xt({tipo:"presente",nome:"teste",gift:"GG"}),zera:()=>{v.nivel=1,v.feitos=0,v.meta=G(1),te(),$e(),Mt(),L()}}}var pn=36,_i=20,It=pn+_i,un=4,wr=4,Ji=_i/2,xi=Ji-wr,jt=i=>(i-un/2)*It,Gd=1984;function We(){return Gd=Gd*16807%2147483647,(Gd-1)/2147483646}var ei=i=>i[Math.floor(We()*i.length)],Wt=(i,e)=>i+We()*(e-i);function Ki(i,e,t,n=!0){let s=i*e<=65536?2:1,r=document.createElement("canvas");r.width=i*s,r.height=e*s;let o=r.getContext("2d");o.scale(s,s),t(o,i,e);let a=new vn(r);return a.colorSpace=Lt,n&&(a.wrapS=a.wrapT=Bi),a.anisotropy=8,a}function To(i,e,t,n,s=900){for(let r=0;r<s;r++)i.fillStyle=`rgba(${We()<.5?"0,0,0":"255,255,255"},${We()*n})`,i.fillRect(We()*e,We()*t,Wt(1,3),Wt(1,3))}function ug(i,e,t,n,s){i.fillStyle=s,i.fillRect(0,0,e,t);let r=6,o=16;for(let a=0,l=0;a<t;a+=r,l++)for(let c=l%2*-o/2;c<e;c+=o){let u=Wt(-14,14);i.fillStyle=qd(n,u),i.fillRect(c+1,a+1,o-1.5,r-1.5)}}function qd(i,e){let t=new He(i);return t.offsetHSL(0,0,e/255),"#"+t.getHexString()}var Xd=["#8a3b2a","#7a4a36","#9b5a3c","#6b3a2e","#a0705a","#5e4a42","#8c6046"];function cg(i,e,t){return Ki(128,128,(n,s,r)=>{ug(n,s,r,i,"#5a5048");let o=34,a=26,l=60,c=74;n.fillStyle=e,n.fillRect(o-6,a-8,l+12,8),n.fillStyle=qd(e,-30),n.fillRect(o-5,a+c,l+10,7),n.fillStyle="#e9e2cf",n.fillRect(o,a,l,c);let u=t?"#f2c66b":ei(["#24303f","#2c3a4a","#1f2833","#34404d"]);n.fillStyle=u,n.fillRect(o+4,a+4,l-8,c/2-6),n.fillRect(o+4,a+c/2+2,l-8,c/2-6),!t&&We()<.5&&(n.fillStyle=ei(["#c9b48a","#a9c2c9","#d8a07a","#9c8f7a"]),n.fillRect(o+4,a+4,l-8,Wt(10,30))),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(o+8,a+8,8,c/2-14),To(n,s,r,.12,500)})}var _E=[["DELI","#c0392b"],["PIZZA","#1e7a3a"],["BARBER","#2054a8"],["LAUNDRY","#6a3d9a"],["RECORDS","#d35400"],["BODEGA","#b8860b"],["SHOES","#7f1d1d"],["DINER","#0f766e"],["GROCERY","#9a3412"],["ARCADE","#7c3aed"],["VIDEO","#be185d"],["DONUTS","#c2410c"]];function yE(i,e){return Ki(256,128,(t,n,s)=>{ug(t,n,s,ei(Xd),"#4e463f"),t.fillStyle="#1b1b1b",t.fillRect(10,30,236,98),t.fillStyle=e,t.fillRect(6,4,244,28),t.fillStyle="#fff6d8",t.font="bold 22px Impact, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,128,19);for(let r=0;r<16;r++)t.fillStyle=r%2?"#f5f0e6":e,t.fillRect(8+r*15,32,15,12);t.fillStyle=We()<.5?"#3a4a55":"#4b4030",t.fillRect(16,50,150,72),t.fillStyle="rgba(255,220,150,.55)",t.fillRect(16,50,150,72),t.fillStyle="#d9d0b8",t.fillRect(16,84,150,3);for(let r=0;r<6;r++)t.fillStyle=ei(["#e74c3c","#f1c40f","#2ecc71","#3498db","#ecf0f1"]),t.fillRect(Wt(22,150),Wt(92,112),10,12);t.fillStyle="#2b2018",t.fillRect(180,50,52,78),t.fillStyle="#41505c",t.fillRect(186,56,40,34),To(t,n,s,.1,600)})}function vE(){return Ki(128,128,(i,e,t)=>{i.fillStyle="#8b8f94",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=6)i.fillStyle="#6f7378",i.fillRect(0,n,e,2);To(i,e,t,.2,700)})}var ME=["FRESH","DEF","BX84","KING","BOOM","JULIUS","CREW","RAD","WILD","BEAT","DOPE","TIO","FUNK","JAM","SUPER"];function EE(){return Ki(256,128,(i,e,t)=>{i.clearRect(0,0,e,t);let n=ei(ME),s=ei(["#ff3b6b","#22d3ee","#facc15","#a3e635","#fb923c","#c084fc","#f472b6"]),r=ei(["#ffffff","#fde047","#38bdf8","#f97316"]);i.save(),i.translate(128,66),i.rotate(Wt(-.12,.12)),i.font=`bold ${n.length>5?50:64}px Impact, Arial Black, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=16,i.strokeStyle="#111",i.strokeText(n,4,5),i.lineWidth=9,i.strokeStyle=r,i.strokeText(n,0,0);let o=i.createLinearGradient(0,-30,0,30);o.addColorStop(0,s),o.addColorStop(1,qd(s,-60)),i.fillStyle=o,i.fillText(n,0,0),i.restore();for(let a=0;a<7;a++)i.fillStyle=s,i.fillRect(Wt(40,210),Wt(80,96),3,Wt(8,30));for(let a=0;a<4;a++)i.fillStyle="#fff",i.beginPath(),i.arc(Wt(30,230),Wt(20,110),3,0,7),i.fill()},!1)}function SE(){return Ki(256,256,(i,e,t)=>{i.fillStyle="#3a3a3d",i.fillRect(0,0,e,t),To(i,e,t,.18,4e3);for(let n=0;n<6;n++){i.strokeStyle="rgba(20,20,20,.5)",i.lineWidth=1,i.beginPath();let s=We()*e,r=We()*t;i.moveTo(s,r);for(let o=0;o<6;o++)s+=Wt(-20,20),r+=Wt(-20,20),i.lineTo(s,r);i.stroke()}for(let n=0;n<5;n++)i.fillStyle="rgba(25,25,28,.6)",i.beginPath(),i.ellipse(We()*e,We()*t,Wt(8,30),Wt(5,15),We(),0,7),i.fill()})}function bE(){return Ki(128,128,(i,e,t)=>{i.fillStyle="#9d9a92",i.fillRect(0,0,e,t),To(i,e,t,.12,1500),i.strokeStyle="#7b7870",i.lineWidth=2,i.strokeRect(1,1,e-2,t-2),i.fillStyle="rgba(60,55,50,.25)",i.beginPath(),i.arc(Wt(20,100),Wt(20,100),Wt(3,9),0,7),i.fill()})}function lg(){return Ki(64,64,(i,e,t)=>{i.clearRect(0,0,e,t),i.strokeStyle="#b9bec4",i.lineWidth=2,i.beginPath(),i.moveTo(0,0),i.lineTo(e,t),i.moveTo(e,0),i.lineTo(0,t),i.stroke()})}function wE(){return Ki(512,512,(i,e,t)=>{i.fillStyle="#4b5a4f",i.fillRect(0,0,e,t),To(i,e,t,.15,3e3),i.strokeStyle="#e8e2c8",i.lineWidth=5,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t/2),i.lineTo(e-30,t/2),i.stroke(),i.beginPath(),i.arc(e/2,t/2,50,0,7),i.stroke();for(let n of[30,t-30])i.strokeRect(e/2-60,n===30?30:t-170,120,140),i.beginPath(),i.arc(e/2,n===30?170:t-170,60,0,7),i.stroke()},!1)}function ci(){return Ki(64,64,(i,e,t)=>{let n=i.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function Wd(i,e,t,n,s,r,o,a,l=0){let c=new qe(i,e,t),u=c.attributes.uv,h=c.attributes.normal;for(let d=0;d<u.count;d++){let f=Math.abs(h.getX(d)),p=Math.abs(h.getY(d)),x=1,m=1;p>.5?(x=i/n,m=t/n):f>.5?(x=t/n,m=e/s):(x=i/n,m=e/s),u.setXY(d,u.getX(d)*x,u.getY(d)*m)}return l&&c.rotateY(l),c.translate(r,o,a),c}function Nt(i,e,t,n,s,r,o=0){let a=new qe(i,e,t);return o&&a.rotateY(o),a.translate(n,s,r),a}function Zi(i,e,t,n,s,r,o=8){let a=new Ft(i,e,t,o);return a.translate(n,s,r),a}function TE(i){return i.map(e=>{let t=e.index?e.toNonIndexed():e;for(let n of Object.keys(t.attributes))["position","normal","uv"].includes(n)||t.deleteAttribute(n);return t})}function Cn(i,e,t){if(!i.length)return null;let n=new ye(Sr(TE(i)),e);return n.matrixAutoUpdate=!1,n.updateMatrix(),t.add(n),n}function hg(i){let e={steam:[],lampHeads:[],semaforos:[]},t=ie=>new Zn(ie),n=Ki(4,512,(ie,ue,fe)=>{let we=ie.createLinearGradient(0,0,0,fe);we.addColorStop(0,"#3a4f9a"),we.addColorStop(.45,"#9a78b8"),we.addColorStop(.72,"#f6a473"),we.addColorStop(.86,"#ffd08f"),we.addColorStop(1,"#ffe3b5"),ie.fillStyle=we,ie.fillRect(0,0,ue,fe)},!1);i.background=n,i.fog=new ca(15776658,32,120);let s=SE();s.repeat.set(60,60);let r=new ye(new fn(500,500),t({map:s}));r.rotation.x=-Math.PI/2,i.add(r);let o=[];for(let ie=0;ie<9;ie++)o.push(t({map:cg(ei(Xd),ei(["#d8cfb8","#c9c2b0","#e6dcc6","#8d8577"]),!1)}));let a=[];for(let ie=0;ie<3;ie++)a.push(t({map:cg(ei(Xd),"#d8cfb8",!0),emissive:new He(5583633)}));let l=_E.map(([ie,ue])=>t({map:yE(ie,ue)}));l.forEach(ie=>ie.userData.geos=[]),o.concat(a).forEach(ie=>{ie.userData.geos=[]});let c=t({map:vE()});c.userData.geos=[];let u=[],h=[],d=[],f=[],p=[],x=[],m=[],g=[],S=[],A=[],b=[],I=[],C=[],y=[],T=[],W=[],F=bE();F.repeat.set(1,1);let X=[];for(let ie=0;ie<10;ie++)X.push(new Zn({map:EE(),transparent:!0,alphaTest:.05,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));let k=X.map(()=>[]),Q=[1,2],v=[];for(let ie=-2;ie<=un+1;ie++)v.push(ie);for(let ie of v)for(let ue of v){let fe=jt(ie)+_i/2,we=jt(ue)+_i/2,Te=fe+pn,Ve=we+pn,De=(fe+Te)/2,Re=(we+Ve)/2;x.push(Wd(pn+2*xi,.16,pn+2*xi,3*(pn+2*xi)/(pn+6),3*(pn+2*xi)/(pn+6),De,.08,Re)),m.push(Nt(pn+2*xi+.2,.17,.25,De,.085,we-xi-.05),Nt(pn+2*xi+.2,.17,.25,De,.085,Ve+xi+.05),Nt(.25,.17,pn+2*xi+.2,fe-xi-.05,.085,Re),Nt(.25,.17,pn+2*xi+.2,Te+xi+.05,.085,Re));let Ie=ie===Q[0]&&ue===Q[1],Fe=ie<0||ue<0||ie>=un||ue>=un,at=[{ax:"x",from:fe,to:Te,fixed:we,out:-1},{ax:"x",from:fe,to:Te,fixed:Ve,out:1},{ax:"z",from:we+12,to:Ve-12,fixed:fe,out:-1},{ax:"z",from:we+12,to:Ve-12,fixed:Te,out:1}];for(let xe of at){if(Ie&&xe.out===-1)continue;let yt=xe.from;for(;yt<xe.to-3;){let ht=Math.min(Wt(6,10),xe.to-yt);xe.to-yt-ht<4&&(ht=xe.to-yt);let vt=Math.floor(Wt(3,6)),Dt=3.2,bt=vt*Dt+(We()<.3?1.5:0),Y=12,mt=yt+ht/2,Mt=xe.ax==="x"?0:Math.PI/2,st=xe.ax==="x"?mt:xe.fixed-xe.out*Y/2,Ae=xe.ax==="x"?xe.fixed-xe.out*Y/2:mt,en=V=>xe.ax==="x"?V:xe.fixed+xe.out*0,Ke=We()<.12,$e=ei(Ke?a:o),E=We()<.42,_=E?bt-4:bt,N=E?4+_/2:bt/2,z=xe.ax==="x"?ht:Y,q=xe.ax==="x"?Y:ht;$e.userData.geos.push(Wd(z,_,q,3,Dt,st,N,Ae));let H=V=>xe.ax==="x"?[mt,xe.fixed+xe.out*V]:[xe.fixed+xe.out*V,mt];if(E){let V=We()<.18?c:ei(l),U=new qe(ht,4,Y),B=U.attributes.uv,ce=U.attributes.normal;for(let ne=0;ne<B.count;ne++)(xe.ax==="x"?Math.abs(ce.getZ(ne)):Math.abs(ce.getX(ne)))>.5?V===c&&B.setXY(ne,B.getX(ne)*ht/3,B.getY(ne)*1.3):B.setXY(ne,B.getX(ne)*.05,.5+B.getY(ne)*.05);U.rotateY(Mt),U.translate(st,2,Ae),V.userData.geos.push(U);let[L,se]=H(.6);u.push(Nt(xe.ax==="x"?ht:1.2,.15,xe.ax==="x"?1.2:ht,L,3.8,se))}else if(!Fe&&We()<.8){let U=Wt(-ht/4,ht/4);for(let L=0;L<5;L++){let se=1.15-L*.21,ne=.25*(L+1),ve=xe.ax==="x"?[mt+U,xe.fixed+xe.out*se/2]:[xe.fixed+xe.out*se/2,mt+U];f.push(Nt(xe.ax==="x"?1.8:se,ne,xe.ax==="x"?se:1.8,ve[0],ne/2,ve[1]))}let B=xe.ax==="x"?[mt+U-1.8/2,xe.fixed+xe.out*.58]:[xe.fixed+xe.out*.58,mt+U-1.8/2],ce=xe.ax==="x"?[mt+U+1.8/2,xe.fixed+xe.out*.58]:[xe.fixed+xe.out*.58,mt+U+1.8/2];for(let L of[B,ce])d.push(Nt(xe.ax==="x"?.05:1.15,.05,xe.ax==="x"?1.15:.05,L[0],1.6,L[1]),Nt(.05,1,.05,L[0],1.1,L[1]))}if(h.push(Nt(z+.5,.5,q+.5,st,bt+.25,Ae)),u.push(Nt(z-.2,.1,q-.2,st,bt+.52,Ae)),!Fe&&We()<.22){let V=st+Wt(-2,2),U=Ae+Wt(-2,2),B=bt+.5;p.push(Zi(1.3,1.3,2.4,V,B+2.6,U,10));let ce=new pi(1.45,1,10);ce.translate(V,B+4.3,U),p.push(ce);for(let[L,se]of[[-1,-1],[1,-1],[-1,1],[1,1]])p.push(Nt(.12,1.4,.12,V+L*.9,B+.7,U+se*.9))}if(!Fe&&vt>=3&&We()<.45){let V=Math.min(ht-1.5,4),U=mt+Wt(-(ht-V)/2+.3,(ht-V)/2-.3);for(let B=1;B<vt;B++){let ce=B*Dt+(E?1:0)+.1,L=xe.ax==="x"?[U,xe.fixed+xe.out*.6]:[xe.fixed+xe.out*.6,U];d.push(Nt(xe.ax==="x"?V:1.2,.07,xe.ax==="x"?1.2:V,L[0],ce,L[1]));let se=xe.ax==="x"?[U,xe.fixed+xe.out*1.18]:[xe.fixed+xe.out*1.18,U];d.push(Nt(xe.ax==="x"?V:.04,.04,xe.ax==="x"?.04:V,se[0],ce+.9,se[1]));for(let Se=-1;Se<=1;Se++){let pe=xe.ax==="x"?[U+Se*V/2,se[1]]:[se[0],U+Se*V/2];d.push(Nt(.04,.9,.04,pe[0],ce+.45,pe[1]))}new qe(.5,.06,3.6).rotateX(Math.atan2(Dt,V-.6)*0);let ve=new qe(V*.85,.06,.5);ve.rotateZ((B%2?1:-1)*Math.atan2(Dt,V*.85)),xe.ax==="z"&&ve.rotateY(Math.PI/2);let Me=xe.ax==="x"?[U,xe.fixed+xe.out*.85]:[xe.fixed+xe.out*.85,U];ve.translate(Me[0],ce-Dt/2,Me[1]),B>1&&d.push(ve)}}if(!Fe&&!E&&We()<.35){let V=Math.floor(We()*X.length),U=new fn(Math.min(ht-1,5),2.5),B=xe.ax==="x"?xe.out>0?0:Math.PI:xe.out>0?Math.PI/2:-Math.PI/2;U.rotateY(B);let ce=xe.ax==="x"?[mt+Wt(-ht/5,ht/5),xe.fixed+xe.out*.03]:[xe.fixed+xe.out*.03,mt+Wt(-ht/5,ht/5)];U.translate(ce[0],1.7,ce[1]),k[V].push(U)}yt+=ht}}if(Ie){let xe=new ye(new fn(pn-2,pn/2+6),t({map:wE()}));xe.rotation.x=-Math.PI/2,xe.position.set(De,.17,we+(pn/2+6)/2+.5),i.add(xe);let yt=lg();yt.repeat.set(30,4);let ht=new Zn({map:yt,transparent:!0,alphaTest:.3,side:Gt}),vt=pn-1,Dt=4;for(let[Y,mt,Mt,st]of[[vt,De,we+.5,0],[vt/2+6,fe+.5,we+(vt/2+6)/2,Math.PI/2],[vt/2+6,Te-.5,we+(vt/2+6)/2,Math.PI/2]]){let Ae=new fn(Y,Dt);Ae.rotateY(st),Ae.translate(mt,Dt/2+.16,Mt),T.push(Ae)}for(let Y=0;Y<=12;Y++)W.push(Zi(.05,.05,4.2,fe+.5+Y*(vt/12),2.1,we+.5));for(let Y of[we+3,we+pn/2+4]){W.push(Zi(.1,.1,3.6,De,1.8,Y+(Y===we+3?-1:1))),b.push(Nt(1.8,1.1,.08,De,3.6,Y));let mt=new hr(.25,.025,6,14);mt.rotateX(Math.PI/2),mt.translate(De,3.15,Y+(Y===we+3?.35:-.35)),A.push(mt)}let bt=Wd(pn-4,4.5,.4,3,3.2,De,2.25,we+pn/2+7);o[0].userData.geos.push(bt);for(let Y=0;Y<4;Y++){let mt=new fn(6.5,3.2);mt.rotateY(Math.PI),mt.translate(fe+5+Y*8.5,2.2,we+pn/2+6.78),k[Y*3%k.length].push(mt)}}}let J=jt(-2)-It/2,$=jt(un+2)+It/2;for(let ie=-2;ie<=un+2;ie++){let ue=jt(ie);for(let fe=J;fe<$;fe+=5)v.concat([un+2]).some(Te=>Math.abs(fe+1.5-jt(Te))<_i/2+1)||(g.push(Nt(.14,.02,3,ue-.12,.015,fe+1.5),Nt(.14,.02,3,ue+.12,.015,fe+1.5)),g.push(Nt(3,.02,.14,fe+1.5,.015,ue-.12),Nt(3,.02,.14,fe+1.5,.015,ue+.12)))}for(let ie=0;ie<=un;ie++)for(let ue=0;ue<=un;ue++){let fe=jt(ie),we=jt(ue);for(let Ie=-3;Ie<=3;Ie++){let Fe=Ji-1.8;S.push(Nt(.5,.02,2,fe+Ie*1.05,.016,we-Fe),Nt(.5,.02,2,fe+Ie*1.05,.016,we+Fe)),S.push(Nt(2,.02,.5,fe-Fe,.016,we+Ie*1.05),Nt(2,.02,.5,fe+Fe,.016,we+Ie*1.05))}for(let[Ie,Fe]of[[1,1],[-1,-1]]){let at=fe+Ie*(wr+.3),xe=we+Fe*(_i/2+1.2);C.push(Zi(.09,.12,6.5,at,3.25,xe,6),Nt(1.6,.08,.08,at-Ie*.8,6.4,xe));let yt=Nt(.6,.2,.35,at-Ie*1.5,6.3,xe);y.push(yt),e.lampHeads.push(new w(at-Ie*1.5,6.15,xe))}for(let[Ie,Fe,at]of[[-1,-1,0],[1,1,1]]){let xe=fe+Ie*(wr+.3),yt=we+Fe*(wr+.3);C.push(Zi(.07,.07,3.4,xe,1.7,yt,6)),C.push(Nt(.38,1.05,.32,xe,3.6,yt)),e.semaforos.push({x:xe,z:yt,axis:at,face:at?[0,-Fe]:[-Ie,0]})}let Te=fe+(wr+.3),Ve=we-_i/2-6;A.push(Zi(.17,.2,.7,Te,.5,Ve,8),Zi(.12,.12,.2,Te,.95,Ve,8),Nt(.5,.1,.1,Te,.65,Ve));let De=fe-(Ji-.5),Re=we+_i/2+7;b.push(Zi(.32,.28,.95,De,.64,Re,10),Zi(.35,.35,.08,De,1.14,Re,10)),(ie+ue)%2===0&&I.push(Nt(.55,1.1,.5,fe+(Ji-.45),.7,we+_i/2+4),Zi(.28,.28,.55,fe+(Ji-.45),1.25,we+_i/2+4)),e.steam.push(new w(fe+Wt(-2,2),.1,we+Wt(-2,2)))}Cn(x,t({map:F}),i),Cn(m,t({color:8815484}),i),Cn(g,t({color:14266938}),i),Cn(S,t({color:14276300}),i);for(let ie of o.concat(a,l,[c]))Cn(ie.userData.geos,ie,i);if(Cn(h,t({color:5983298}),i),Cn(u,t({color:3880757}),i),Cn(d,t({color:1907999}),i),Cn(f,t({color:7230534}),i),Cn(p,t({color:7031603}),i),Cn(A,t({color:11740702}),i),Cn(b,t({color:8159622}),i),Cn(I,t({color:2051724}),i),Cn(C,t({color:3095091}),i),Cn(y,new gt({color:16765834}),i),Cn(W,t({color:5922659}),i),T.length){let ie=lg();ie.repeat.set(24,4),Cn(T,new Zn({map:ie,transparent:!0,alphaTest:.3,side:Gt}),i)}X.forEach((ie,ue)=>Cn(k[ue],ie,i));let G=ci(),ae=new $t().setFromPoints(e.lampHeads),D=new hs(ae,new Hi({map:G,color:16760944,size:3,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:Hn,opacity:.55,fog:!0}));D.matrixAutoUpdate=!1,i.add(D);let ee=new sn(.1,8,6),te=e.semaforos.length*3,P=new Bn(ee,new gt({color:16777215}),te),he=new nt;e.semaforos.forEach((ie,ue)=>{for(let fe=0;fe<3;fe++)he.makeTranslation(ie.x+(ie.axis,0),3.95-fe*.33,ie.z),P.setMatrixAt(ue*3+fe,he.multiply(new nt().makeScale(2.1,1,2.1)))}),i.add(P);let K=[new He(3805200),new He(3813392),new He(1063448)],me=[new He(16724e3),new He(16760864),new He(3211104)],ge=-1;return e.atualizaSemaforos=ie=>{let ue=ie%20,fe=ue<8?0:ue<10?1:ue<18?2:3;fe!==ge&&(ge=fe,e.semaforos.forEach((we,Te)=>{let Ve=we.axis===0&&fe===0||we.axis===1&&fe===2,De=we.axis===0&&fe===1||we.axis===1&&fe===3,Re=Ve?2:De?1:0;for(let Ie=0;Ie<3;Ie++)P.setColorAt(Te*3+Ie,Ie===Re?me[Ie]:K[Ie])}),P.instanceColor.needsUpdate=!0)},e.atualizaSemaforos(0),e}function dg(i,e){let t=[],n=new qe(4.6,.7,1.9);n.translate(0,.65,0);let s=new qe(2.5,.6,1.75);s.translate(-.25,1.3,0);let r=new qe(2.3,.45,1.8);r.translate(-.25,1.3,0);let o=Sr([Nt(.15,.25,1.95,2.33,.45,0),Nt(.15,.25,1.95,-2.33,.45,0)]),a=new Ft(.36,.36,.28,10);a.rotateX(Math.PI/2);let l=Sr([[1.45,.9],[1.45,-.9],[-1.45,.9],[-1.45,-.9]].map(([S,A])=>a.clone().translate(S,.36,A))),c=Sr([Nt(.06,.16,.4,2.31,.75,.65),Nt(.06,.16,.4,2.31,.75,-.65)]),u=(S,A)=>{let b=new Bn(S,A,e);return b.instanceMatrix.setUsage(Ua),i.add(b),t.push(b),b},h=u(n,new Zn({color:16777215}));u(s,new Zn({color:16777215})),u(r,new Zn({color:1845043})),u(o,new Zn({color:13225168})),u(l,new Zn({color:1381653})),u(c,new gt({color:16773568}));let d=[8007199,9071931,3100495,5972787,14207909,3955322,7356948,10234410,2973246,11570519,4605514,2046559];for(let S=0;S<e;S++){let A=new He(ei(d));t[0].setColorAt(S,A),t[1].setColorAt(S,S%3===0?new He(15262416):A)}t[0].instanceColor.needsUpdate=!0,t[1].instanceColor.needsUpdate=!0;let f=new nt,p=new dt,x=new w(1,1,1),m=new w(0,1,0),g=new w;return{set(S,A,b,I){p.setFromAxisAngle(m,I),f.compose(g.set(A,0,b),p,x);for(let C of t)C.setMatrixAt(S,f)},commit(){for(let S of t)S.instanceMatrix.needsUpdate=!0}}}var Li=new URLSearchParams(location.search),ef={};try{ef=JSON.parse(localStorage.getItem("tioJulius")||"{}")}catch{}var Jt={usuario:(Li.get("user")||ef.usuario||"").replace(/^@/,""),voz:Li.get("voz")||ef.voz||"",auto:Li.get("auto")==="1",demo:Li.get("demo")==="1",jogo:Li.get("jogo")==="1"},tt=null;Jt.jogo&&document.documentElement.classList.add("modo-jogo");var Dn=new ou({antialias:!0,powerPreference:"high-performance"}),Ws=1;Dn.setPixelRatio(Ws);var _u=document.getElementById("palco"),Tn=0,kn=0;function Bg(){kn=innerHeight,Tn=Math.round(kn*9/16),Tn>innerWidth&&(Tn=innerWidth,kn=Math.round(Tn*16/9)),_u.style.width=Tn+"px",_u.style.height=kn+"px",_u.style.setProperty("--u",Tn/100+"px")}Bg();Dn.setSize(Tn,kn);Dn.outputColorSpace=Lt;Dn.toneMapping=Ta;Dn.toneMappingExposure=1.12;document.getElementById("cena").appendChild(Dn.domElement);var Je=new ar,on=new xn(58,9/16,.1,130);addEventListener("resize",()=>{Bg(),Dn.setSize(Tn,kn),wn=0});Je.add(new va(16770760,6247778,1.75));var Hg=new Bs(16761482,2.6);Hg.position.set(-60,45,-30);Je.add(Hg);var ja=new Bs(16773600,1);Je.add(ja);Je.add(ja.target);{let i=new Eo(Dn);Je.environment=i.fromScene(new hu,.04).texture,Je.environmentIntensity=.3,i.dispose()}var tf=hg(Je),zg=6.6,Va=4.9,mf=[[1,0],[-1,0],[0,1],[0,-1]];function Fu(i,e,t){return{i:e,j:t,d:[1,0],pts:[],off:i}}function Mi(i,e=!0){let t=mf.filter(([x,m])=>{let g=i.i+x,S=i.j+m;return!(g<0||S<0||g>un||S>un||e&&x===-i.d[0]&&m===-i.d[1])}),n=t.find(x=>x[0]===i.d[0]&&x[1]===i.d[1]);(!n||We()<.45)&&(n=t[Math.floor(We()*t.length)]);let s=i.d,r=i.off,o=Math.abs(r),a=new Ye(jt(i.i),jt(i.j)),l=new Ye(n[0],n[1]),c=new Ye(-l.y,l.x),u=new Ye(-s[1],s[0]),h=new Ye(s[0],s[1]),d=s[0]===-n[1]&&s[1]===n[0],f=n[0]===-s[1]&&n[1]===s[0];i.pts.length&&(r>0&&d||r<0&&f)&&i.pts.push(a.clone().addScaledVector(u,r).addScaledVector(h,o)),i.pts.push(a.clone().addScaledVector(c,r).addScaledVector(l,o)),i.i+=n[0],i.j+=n[1],i.d=n;let p=new Ye(jt(i.i),jt(i.j));i.pts.push(p.clone().addScaledVector(c,r).addScaledVector(l,-o))}var M={obj:null,mixer:null,acts:{},pos:new w,yaw:0,speed:0,walker:Fu(zg,1,1),estado:"andar",fimDanca:0,cabeca:null,falando:!1,topo:1.9},sc=!1;new Ci().load(window.MODELO||"models/tio.glb",i=>{let e=i.scene;M.malhas=[],e.traverse(h=>{h.isMesh&&(h.frustumCulled=!1,M.malhas.push(h),h.material&&(h.material.metalness=0,h.material.roughness=.72)),h.isBone&&/Head$/.test(h.name)&&(M.cabeca=h),h.isBone&&/Spine2$/.test(h.name)&&(M.peito=h),h.isBone&&/(Spine2|Spine1|Spine|Hips|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg|LeftArm|RightArm)$/.test(h.name)&&(M.ossosMancha=M.ossosMancha||[]).push(h)});try{let h=M.malhas.find(d=>d.isSkinnedMesh);M.boca=h&&tg(h)}catch(h){console.warn("boca: "+h.message)}e.updateMatrixWorld(!0);let t=new ln().setFromObject(e,!0),s=1.78/(t.max.y-t.min.y),r=new ut;e.scale.multiplyScalar(s),e.position.y=-t.min.y*s,r.add(e),Je.add(r),M.obj=r,M.mixer=new ys(e);let o=1;e.traverse(h=>{h.name==="Armature"&&(o=h.scale.x)});for(let h of i.animations){if(/^(andar|virar|cambalhota|saltando|levantando|cancan|silly|salsa|maraschino)/.test(h.name)){for(let f of h.tracks)if(/Hips\.position$/.test(f.name)){let p=f.values,x=p.length;h.name==="andar"&&(M.passo=Math.abs(p[x-2]-p[1])*o*s/h.duration);for(let m=0;m<x;m+=3)p[m]=p[0],p[m+1]=p[1]}}if(h.name==="debatendo"){let f=i.animations.find(p=>p.name==="bravo")?.tracks.find(p=>/Hips\.position$/.test(p.name));for(let p of h.tracks)if(/Hips\.position$/.test(p.name)){let x=p.values,m=f?f.values:x;for(let g=0;g<x.length;g+=3)x[g]=m[0],x[g+1]=m[1],x[g+2]=m[2]}}let d=M.mixer.clipAction(h);M.acts[h.name]=d,(Ou[h.name]?.once||/^(saltando|levantando)$/.test(h.name))&&(d.setLoop(zs,1),d.clampWhenFinished=!0)}M.clips=i.animations;let a=null;e.traverse(h=>{h.isBone&&/Hips$/.test(h.name)&&(a=h)});{let h=[[/(Left|Right)ToeBase$/,0],[/(Left|Right)Foot$/,0],[/(Left|Right)Leg$/,.06],[/(Left|Right)Hand$/,.03],[/Head$/,.13],[/Spine2$/,.11],[/Hips$/,.1]];M.ossosChao=[],e.traverse(x=>{if(!x.isBone)return;let m=h.find(([g])=>g.test(x.name));m&&M.ossosChao.push({o:x,f:m[1],pe:m[1]===0})});let d=M.acts.bravo||M.acts.andar;d&&(d.reset().play(),M.mixer.update(.1),r.updateMatrixWorld(!0));let f=new w,p=9;for(let x of M.ossosChao)x.pe&&(p=Math.min(p,r.worldToLocal(x.o.getWorldPosition(f)).y));M.peChao=p<9?p:0,d&&(d.stop(),M.mixer.update(0));for(let x of M.ossosChao)x.pe&&(x.f=M.peChao-.01)}if(M.acts.sentar&&a){M.acts.sentar.reset().play(),M.mixer.update(1.2),r.updateMatrixWorld(!0);let h=r.worldToLocal(a.getWorldPosition(new w));M.acts.sentar.stop(),M.mixer.update(0);let d=Math.max(.25,h.y-.13);bs=gf(d),bs.position.set(h.x,d/2,h.z-.06),bs.visible=!1,r.add(bs),console.log("altura do caixote",d.toFixed(2))}{r.updateMatrixWorld(!0);let h=new w,d=-9,f=9;for(let x of M.malhas){let m=x.geometry.attributes.position;for(let g=0;g<m.count;g+=3)h.fromBufferAttribute(m,g),x.boneTransform?x.boneTransform(g,h):x.applyBoneTransform&&x.applyBoneTransform(g,h),h.applyMatrix4(x.matrixWorld),r.worldToLocal(h),h.y>1.22&&h.y<1.42&&Math.abs(h.x)<.12&&(d=Math.max(d,h.z),f=Math.min(f,h.z))}M.peitoZ=d>-9?d:.18,console.log("frente do peito",d.toFixed(3),"costas",f.toFixed(3));let p=new Map;for(let x of M.malhas){let m=x.geometry.attributes.position;for(let g=0;g<m.count;g+=2){if(h.fromBufferAttribute(m,g),x.boneTransform?x.boneTransform(g,h):x.applyBoneTransform&&x.applyBoneTransform(g,h),h.applyMatrix4(x.matrixWorld),r.worldToLocal(h),h.y<.5||h.y>1.47||Math.abs(h.x)>.3)continue;let S=Math.round(h.y/.05)+":"+Math.round(h.x/.04);(!p.has(S)||p.get(S)<h.z)&&p.set(S,h.z)}}if(M.frenteCorpo=p,M.cabeca){let x=null;for(let m of M.malhas){let g=m.geometry.attributes.position;for(let S=0;S<g.count;S+=3)h.fromBufferAttribute(g,S),m.boneTransform?m.boneTransform(S,h):m.applyBoneTransform&&m.applyBoneTransform(S,h),h.applyMatrix4(m.matrixWorld),(!x||h.y>x.y)&&(x=h.clone())}x&&(M.topoCabeca=M.cabeca.worldToLocal(x.clone()))}}console.log("velocidade dos p\xE9s",M.passo),M.acts.andar.play();let l=new ye(new oi(.55,20),new gt({map:ci(),color:0,transparent:!0,opacity:.45,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.18,r.add(l),Mi(M.walker,!1),Mi(M.walker);let c=M.walker.pts.shift();M.pos.set(c.x,.16,c.y);let u=M.walker.pts[0];if(M.yaw=Math.atan2(u.x-c.x,u.y-c.y),sc=!0,Jt.jogo)try{tt=ag({efeito:(h,d)=>Qt(h,d),gritoForte:h=>Og(h,!0),criaAve:()=>Mf(),turma:()=>Ln,clonaPessoa:ku,ossosBraco:Pf,ikBraco:Bo,grito:Og,scene:Je,tio:M,trocar:Ut,nodePos:jt,texturaJornal:Qg,criaCaminhao:Sf,batida:Do,ctxSom:Af,saida:()=>ui(),relata:an,poeira:bu,qs:Li,anima:rt}),window.__jogo=tt;for(let[h,d,f]of Bu)Math.abs(d-tt.RUA)<6&&f>tt.AZ0-10&&f<tt.AZ1+14&&ws.set(h,999,999,0)}catch(h){an("modo jogo falhou: "+h.message)}{let[h,d]=qg("frente");Lo.copy(h),Eu.copy(d)}document.getElementById("carregando").style.display="none"});var Ou={danca:{dur:9},capoeira:{dur:6.9},flutuar:{dur:7.2},cambalhota:{dur:3.4,once:!0},alongar:{dur:8.6,once:!0},sentar:{dur:8.2,once:!0},bravo:{dur:7.8,once:!0}},bs=null;function gf(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#9a6b3f",t.fillRect(0,0,128,128);for(let s=0;s<4;s++)t.fillStyle=s%2?"#a87648":"#8f6038",t.fillRect(4,6+s*30,120,24);t.strokeStyle="rgba(60,35,15,.55)",t.lineWidth=3;for(let s=0;s<40;s++){t.beginPath();let r=Math.random()*128;t.moveTo(Math.random()*128,r),t.lineTo(Math.random()*128,r+Math.random()*3),t.stroke()}t.strokeStyle="#5a3a1e",t.lineWidth=8,t.strokeRect(4,4,120,120);let n=new vn(e);return n.colorSpace=Lt,new ye(new qe(.5,i,.44),new pt({map:n,roughness:.9}))}function Uo(i){let e=Ou[i];if(!sc||!e||M.estado==="evento")return;let t=i==="danca"?["danca1","danca2","robo"][Math.floor(We()*3)]:i;M.acts[t]&&(M.estado="acao",M.acaoAtual=i,M.restoAcao=e.dur,Ut(t,i==="sentar"?.6:.4),bs&&(bs.visible=i==="sentar"))}function AE(){Uo("danca")}function Ut(i,e=.4){let t=M.acts[i];if(t){for(let[n,s]of Object.entries(M.acts))n!==i&&(s.isRunning()?s.fadeOut(e):s.getEffectiveWeight()>0&&s.stop());t.reset().setEffectiveWeight(1).fadeIn(e).play()}}setInterval(()=>{if(!(!M.acts||M.estado!=="andar"||M.falando||Jt.jogo))for(let[i,e]of Object.entries(M.acts))i==="andar"||i==="andar2"||(!e.isRunning()&&e.getEffectiveWeight()>0&&e.stop(),e.isRunning()&&e.getEffectiveWeight()<.01&&e.stop())},2e3);var Qa=[],Vg=14,fg=[14039599,8362554,10251070,11053224,6988e3,11546720,14725184,3815994,4170651,15260864,11563200,14711338],pg=[[1,1,1],[1.25,1.18,1.1],[1.55,1.42,1.3],[1.8,1.62,1.45],[.85,.85,.85]];function RE(i,e,t){let n=document.createElement("canvas");n.width=i.width,n.height=i.height;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,n.width,n.height),o=r.data,a=new He(e),l=a.r*255,c=a.g*255,u=a.b*255,h=0,d=0;for(let x=0;x<o.length;x+=16){let m=o[x],g=o[x+1],S=o[x+2];S>m+12&&S>g&&(h+=(m+g+S)/3,d++)}let f=d?h/d:60;for(let x=0;x<o.length;x+=4){let m=o[x],g=o[x+1],S=o[x+2];if(S>m+12&&S>g){let A=Math.min(1.6,(m+g+S)/3/f)*1.15;o[x]=Math.min(255,l*A),o[x+1]=Math.min(255,c*A),o[x+2]=Math.min(255,u*A)}else m>S+18&&m>=g&&(o[x]=Math.min(255,m*t[0]),o[x+1]=Math.min(255,g*t[1]),o[x+2]=Math.min(255,S*t[2]))}s.putImageData(r,0,0);let p=new vn(n);return p.colorSpace=Lt,p.flipY=!1,p}function CE(i){let e=Vs(i);e.updateMatrixWorld(!0);let t=null;if(e.traverse(d=>{d.isBone&&/Head$/.test(d.name)&&(t=d)}),!t)return null;let n=t.getWorldPosition(new w),s=new w,r=-1e9,o=1e9,a=-1e9,l=[];if(e.traverse(d=>{if(!d.isSkinnedMesh)return;let f=d.geometry.attributes.position;for(let p=0;p<f.count;p+=2)s.fromBufferAttribute(f,p),d.applyBoneTransform(p,s),s.applyMatrix4(d.matrixWorld),s.y>n.y&&Math.abs(s.x-n.x)<n.y*.12&&(l.push(s.clone()),r=Math.max(r,s.y),o=Math.min(o,s.x),a=Math.max(a,s.x))}),!l.length)return null;let c=r-n.y,u=-1e9,h=1e9;for(let d of l)d.y>n.y+c*.3&&d.y<n.y+c*.75&&(u=Math.max(u,d.z),h=Math.min(h,d.z));return{head:t,neck:n.y,top:r,H:c,cx:(o+a)/2,w:a-o,front:u,back:h,cz:(u+h)/2,d:u-h,hx:n.x}}var mg=[2759184,4861466,1118481,9071162,13214298,10132122,6957588];function IE(i,e,t){let n=e.w/2,s=(C,y=.8)=>new pt({color:C,roughness:y,metalness:0}),r=new ut,o=C=>Math.floor(We()*C),a=mg[o(mg.length)],l=e.top,c=e.cx,u=e.cz,h=e.front,d=t%6,f=["cabelo","bone","chapeu","cabelo","black","careca"][d];if(f==="cabelo"||f==="black"){let C=n*(f==="black"?1.35:1.06),y=new ye(new sn(C,14,10,0,Math.PI*2,0,Math.PI*(f==="black"?.62:.5)),s(a,.95));y.position.set(c,l-C*(f==="black"?.55:.62),u-e.d*.06),y.scale.set(1,f==="black"?1:.8,e.d/e.w*1.05),r.add(y)}else if(f==="bone"){let C=[12597547,2899536,2600544,15844367,16777215][o(5)],y=new ye(new sn(n*1.08,14,8,0,Math.PI*2,0,Math.PI*.5),s(C));y.position.set(c,l-n*.7,u),y.scale.set(1,.75,e.d/e.w*1.08),r.add(y);let T=new ye(new Ft(n*.75,n*.75,n*.08,16,1,!1,-Math.PI/2,Math.PI),s(C));T.position.set(c,l-n*.68,h-n*.15),T.scale.set(1,1,1.1),r.add(T)}else if(f==="chapeu"){let C=[3877402,2236962,12098138,5921370][o(4)],y=new ye(new Ft(n*1.75,n*1.75,n*.07,20),s(C));y.position.set(c,l-n*.3,u),r.add(y);let T=new ye(new Ft(n*.9,n*1.02,n*.85,18),s(C));T.position.set(c,l+n*.08,u),r.add(T);let W=new ye(new Ft(n*1.03,n*1.03,n*.16,18),s(1118481));W.position.set(c,l-n*.2,u),r.add(W)}let p=[!0,!1,!0,!1,!1,!0][d]||We()<.25,x=["bigode","barba","","barba","bigode","cavanhaque"][d],m=e.neck+e.H*.55,g=e.neck+e.H*.36;if(p){let C=s(1118481,.4),y=n*.24;for(let W of[-1,1]){let F=new ye(new hr(y,y*.18,6,16),C);F.position.set(c+W*n*.38,m,h+n*.02),r.add(F)}let T=new ye(new qe(n*.25,y*.25,y*.25),C);T.position.set(c,m,h+n*.03),r.add(T);for(let W of[-1,1]){let F=new ye(new qe(y*.2,y*.2,e.d*.55),C);F.position.set(c+W*n*.78,m,h-e.d*.27),r.add(F)}}let S=We()<.3?10132122:a;if(x==="bigode"||x==="barba"){let C=new ye(new qe(n*.7,n*.13,n*.12),s(S,.95));C.position.set(c,g-n*.05,h-n*.04),r.add(C)}if(x==="barba"){let C=new ye(new sn(n*.74,12,8,0,Math.PI*2,Math.PI*.55,Math.PI*.45),s(S,.95));C.position.set(c,g-n*.15,u+e.d*.1),C.scale.set(1.05,1.15,e.d/e.w*1.08),r.add(C)}if(x==="cavanhaque"){let C=new ye(new qe(n*.32,n*.42,n*.16),s(S,.95));C.position.set(c,g-n*.62,h-n*.1),r.add(C)}let A=null;i.traverse(C=>{C.isBone&&/Head$/.test(C.name)&&(A=C)});let b=i.scale.clone(),I=i.position.y;i.scale.set(1,1,1),i.position.y=0,i.updateMatrixWorld(!0),i.add(r),i.updateMatrixWorld(!0);for(let C of[...r.children])A&&A.attach(C);i.remove(r),i.scale.copy(b),i.position.y=I}function kg(){let i=M.walker,e=Math.max(0,Math.min(un,i.i+Math.floor(We()*5)-2)),t=Math.max(0,Math.min(un,i.j+Math.floor(We()*5)-2));return[e,t]}function yu(i){let e=M.walker,t=We(),n,s,r,o;t<.7&&e.d?(n=e.i,s=e.j,r=[-e.d[0],-e.d[1]],o=We()<.5?-Va:Va,Kt.length>=3&&(o=Va)):([n,s]=kg(),r=mf[Math.floor(We()*4)],o=We()<.5?-Va:Va),i.walker=Fu(o,n,s),i.walker.d=r;let a=new Ye(jt(n),jt(s)),l=new Ye(r[0],r[1]),c=new Ye(-l.y,l.x),u=Math.abs(o),h=n+r[0],d=s+r[1];h<0||d<0||h>un||d>un?(Mi(i.walker,!1),Mi(i.walker)):(i.walker.pts.push(a.clone().addScaledVector(c,o).addScaledVector(l,u)),i.walker.i=h,i.walker.j=d,i.walker.pts.push(new Ye(jt(h),jt(d)).addScaledVector(c,o).addScaledVector(l,-u)),Mi(i.walker));let f=i.walker.pts.shift();i.pos.set(f.x,.16,f.y);let p=i.walker.pts[0],x=We()*.7;i.pos.x+=(p.x-f.x)*x,i.pos.z+=(p.y-f.y)*x,i.yaw=Math.atan2(p.x-f.x,p.y-f.y)}new Ci().load(window.MODELO_NPC||"models/npc.glb",i=>{let e=i.scene;e.updateMatrixWorld(!0);let t=new ln().setFromObject(e,!0),n=t.max.y-t.min.y,s=1;e.traverse(f=>{f.name==="Armature"&&(s=f.scale.x)});let r=i.animations[0],o=1.5;for(let f of r.tracks)if(/Hips\.position$/.test(f.name)){let p=f.values,x=p.length;o=Math.abs(p[x-2]-p[1])*s/n/r.duration;for(let m=0;m<x;m+=3)p[m]=p[0],p[m+1]=p[1]}let a=null;e.traverse(f=>{f.isMesh&&(a=f.material)});let l=a.map.image,c=[];for(let f=0;f<10;f++)c.push(RE(l,fg[f*5%fg.length],pg[f%pg.length]));Dg={base:e,clip:r,srcMat:a,img:l,box:t,h0:n,passo:o,texs:c};let u=new gt({map:ci(),color:0,transparent:!0,opacity:.35,depthWrite:!1}),h=new oi(.45,16),d=CE(e);Dg.cab=d;for(let f=0;f<Vg;f++){let p=Vs(e),x=1.6+We()*.3,m=x/n,g=.9+We()*.25,S=a.clone();if(S.map=c[f%c.length],S.metalness=0,S.roughness=.9,p.traverse(W=>{W.isMesh&&(W.material=S,W.frustumCulled=!1)}),p.scale.set(m*g,m,m*g),p.position.y=-t.min.y*m,d)try{IE(p,d,f)}catch(W){an("enfeite falhou: "+W.message)}let A=new ut;A.add(p);let b=new ye(h,u);b.rotation.x=-Math.PI/2,b.position.y=.18,A.add(b),Je.add(A);let I=new ys(p),C=I.clipAction(r);C.play(),C.time=We()*r.duration;let y=o*x*(.92+We()*.1),T={obj:A,mixer:I,act:C,vel:y,pos:new w,yaw:0,walker:null};yu(T),Qa.push(T)}});function PE(i){let e=Math.max(4,Vg-Kt.length);for(let t=0;t<Qa.length;t++){let n=Qa[t];if(t>=e){n.obj.visible=!1;continue}let s=n.walker;for(;s.pts.length<4;)Mi(s);let r=s.pts[0],o=r.x-n.pos.x,a=r.y-n.pos.z;Math.hypot(o,a)<.6&&s.pts.shift();let l=Math.atan2(o,a)-n.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),n.yaw+=Math.sign(l)*Math.min(Math.abs(l),2.4*i);let c=n.vel*(1-Math.min(.5,Math.abs(l)/2)),u=n.pos.x+Math.sin(n.yaw)*.9,h=n.pos.z+Math.cos(n.yaw)*.9;Math.hypot(u-M.pos.x,h-M.pos.z)<.75&&(c*=.2),n.pos.x+=Math.sin(n.yaw)*c*i,n.pos.z+=Math.cos(n.yaw)*c*i,n.act.timeScale=c/n.vel;let d=Math.hypot(n.pos.x-M.pos.x,n.pos.z-M.pos.z);d>55&&(yu(n),Math.hypot(n.pos.x-on.position.x,n.pos.z-on.position.z)<12&&yu(n));let f=d<60;(M.caminhao||M.cenaLivre)&&d<45||tt&&tt.naArea(n.pos.x,n.pos.z)?(f=!1,n.sumiu=!0):n.sumiu&&(n.sumiu=!1,yu(n)),f&&Math.hypot(n.pos.x-on.position.x,n.pos.z-on.position.z)<1.8&&(f=!1),n.obj.visible=f,f&&(n.mixer.update(i),n.obj.position.copy(n.pos),n.obj.rotation.y=n.yaw)}}var xf=9,_f=new $t;_f.setAttribute("position",new Bt([0,0,.12,-.45,.12,-.05,0,0,-.18,0,0,.12,0,0,-.18,.45,.12,-.05],3));_f.computeVertexNormals();var Za=new Bn(_f,new gt({color:2762288,side:Gt}),xf);Za.frustumCulled=!1;Je.add(Za);var bn={t:99,dur:14,o:new w,d:new w,offs:[]};for(let i=0;i<xf;i++)bn.offs.push([(We()-.5)*6,(We()-.5)*2,(We()-.5)*6,We()*6]);var gg=new nt,xg=new dt,_g=new w,ka=new w,LE=new w(0,1,0);function DE(i){if(bn.t+=i,bn.t>bn.dur+10){bn.t=0;let t=We()*Math.PI*2;bn.d.set(Math.cos(t),0,Math.sin(t)),bn.o.copy(M.pos).addScaledVector(bn.d,-60),bn.o.y=14+We()*8}let e=Math.atan2(bn.d.x,bn.d.z);for(let t=0;t<xf;t++){let n=bn.offs[t];ka.copy(bn.o).addScaledVector(bn.d,bn.t*9),ka.x+=n[0],ka.y+=n[1]+Math.sin(bn.t*1.5+n[3])*.5,ka.z+=n[2];let s=Math.sin(bn.t*14+n[3]);xg.setFromAxisAngle(LE,e),_g.set(1,s,1),gg.compose(ka,xg,_g),Za.setMatrixAt(t,gg)}Za.instanceMatrix.needsUpdate=!0,Za.visible=bn.t<bn.dur}var Ho=30,Gg=12,ws=dg(Je,Ho+Gg),Cr=0,Bu=[];for(let i=0;i<=un&&Cr<Ho;i++)for(let e=0;e<=un&&Cr<Ho;e++){if(We()<.4)continue;let t=We()<.5,n=We()<.5?1:-1,s=(We()-.5)*(It-_i-14),r=jt(i)+(t?It/2+s:n*3.15),o=jt(e)+(t?n*3.15:It/2+s);Math.abs(r)>jt(un)||Math.abs(o)>jt(un)||(Bu.push([Cr,r,o,t?0:Math.PI/2]),ws.set(Cr++,r,o,t?0:Math.PI/2))}for(;Cr<Ho;Cr++)ws.set(Cr,999,999,0);var nf=[];for(let i=0;i<Gg;i++){let e=Fu(1.25,Math.floor(We()*(un+1)),Math.floor(We()*(un+1)));Mi(e,!1),Mi(e);let t=e.pts.shift();nf.push({w:e,x:t.x,z:t.y,yaw:0,v:7+We()*3})}var Wg=3,rc=tf.steam.length*Wg,vu=new Float32Array(rc*3),Mu=new Float32Array(rc*3),sf=new Float32Array(rc);for(let i=0;i<rc;i++)sf[i]=We()*4;var ec=new $t;ec.setAttribute("position",new nn(vu,3));ec.setAttribute("color",new nn(Mu,3));var Xg=new hs(ec,new Hi({map:ci(),size:2.6,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Hn,fog:!0}));Xg.frustumCulled=!1;Je.add(Xg);var NE=0,yg=null,Lo=new w(0,5,10),Eu=new w,Ga=new w,vg=new w,kw=new w,ti=new w,Es=new w,UE={atras:[-4.2,-1.2,2.4,2,1.6],lado:[1.2,-4.8,1.7,0,1.4],frente:[3.6,-.9,1.75,0,1.5],alto:[-7,-6,11,3,0],danca:[3.2,-2.2,1.5,0,1.1]};function Ru(i){let e=((i.x-jt(0))%It+It)%It,t=((i.z-jt(0))%It+It)%It,n=Math.min(e,It-e),s=Math.min(t,It-t),r=Ji-.7;return n>r&&s>r&&(n-r<s-r?i.x+=(e<It/2?-1:1)*(n-r):i.z+=(t<It/2?-1:1)*(s-r)),i}function qg(i){if(tt&&M.estado!=="evento")return tt.camera(ti,Es);let e=M.planoEvento;if(e&&e.cam&&M.estado==="evento")return ti.copy(e.cam),Es.copy(e.olha),[ti,Es];if(e&&M.estado==="evento")return ti.copy(e.base).addScaledVector(e.f,7.2).addScaledVector(e.r,.7),ti.y+=2.3,Es.copy(e.base).addScaledVector(e.r,-1.3).addScaledVector(e.f,-.4),Es.y+=1.3,Ru(ti),[ti,Es];let t=UE[i],n=M.camYaw??M.yaw;Ga.set(Math.sin(n),0,Math.cos(n)),vg.set(-Ga.z,0,Ga.x),ti.copy(M.pos).addScaledVector(Ga,t[0]).addScaledVector(vg,t[1]),ti.y+=t[2],Es.copy(M.pos).addScaledVector(Ga,t[3]),Es.y+=t[4],Ru(ti);let s=Math.hypot(ti.x-M.pos.x,ti.z-M.pos.z);return s<3.2&&i!=="frente"&&(ti.y+=(3.2-s)*1.2),[ti,Es]}var In=document.getElementById("balao"),FE=document.getElementById("b-foto"),OE=document.getElementById("b-nome"),Tr=document.getElementById("b-perg"),Di=document.getElementById("b-resp"),Wa=new w,wn=0,Ao=0,Mg=-1,Eg=-1;function rf(){if(!M.obj||In.style.display==="none")return;Wa.copy(M.pos),Wa.y+=2,Wa.project(on);let i=(Wa.x*.5+.5)*Tn,e=(-Wa.y*.5+.5)*kn-18;wn||(wn=In.offsetWidth,Ao=In.offsetHeight),i=Math.max(wn/2+8,Math.min(Tn-wn/2-8,i)),e=Math.max(Ao+kn*.07,Math.min(kn*.6,e));let t=document.getElementById("cardapio");if(t&&t.offsetParent){let s=t.offsetTop+t.offsetHeight+8,r=t.offsetLeft-8;i+wn/2>r&&e-Ao<s&&(r-wn>=8?i=r-wn/2:e=Math.min(kn*.6,s+Ao))}let n=null;if(Jt.jogo){let s=i;i=Math.max(wn/2+8,Math.min(Tn-wn/2-6,s+wn*.34)),n=Math.round(Math.max(wn*.1,Math.min(wn*.9,s-(i-wn/2))))}(vi||M.balaoCanto)&&(i=wn/2+6,e=Ao+kn*.095),i=Math.round(i-wn/2),e=Math.round(e-Ao),(i!==Mg||e!==Eg)&&(Mg=i,Eg=e,In.style.transform=`translate(${i}px, ${e}px)`),n!==null&&n!==rf.c&&(rf.c=n,In.style.setProperty("--cauda",n+"px"))}var li=[],Ja=!1,yi=new Audio,ze=null;yi.crossOrigin="anonymous";var Yg=Math.max(.2,Math.min(5,parseFloat(Li.get("volume")||"2.8"))),du=null;function ui(){if(du&&du.context===ze)return du;let i=ze.createDynamicsCompressor();return i.threshold.value=-3,i.knee.value=2,i.ratio.value=20,i.attack.value=.001,i.release.value=.12,i.connect(ze.destination),du=i}var BE=-19;function jg(i){if(i.__g)return i.__g;let e=i.getChannelData(0),t=Math.max(1,Math.floor(i.sampleRate*.4)),n=0,s=0;for(let o=0;o+t<=e.length;o+=t){let a=0;for(let l=o;l<o+t;l+=4)a+=e[l]*e[l];a/=t/4,a>3e-5&&(n+=a,s++)}let r=s?10*Math.log10(n/s):-20;return i.__g=Math.min(4,Math.pow(10,(BE-r)/20))}var Sg=!1,Ka=null,fu=new Uint8Array(512);async function HE(){if(!Sg)try{if(ze=ze||new(window.AudioContext||window.webkitAudioContext),ze.state!=="running")try{await Promise.race([ze.resume(),new Promise(n=>setTimeout(n,300))])}catch{}if(ze.state!=="running")return;Sg=!0;let i=ze.createMediaElementSource(yi);Ka=ze.createAnalyser(),Ka.fftSize=512,i.connect(Ka);let e=ze.createGain();e.gain.value=Yg;let t=ze.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=6,t.ratio.value=5,t.attack.value=.003,t.release.value=.2,i.connect(e),e.connect(t),t.connect(ui())}catch(i){an("amplificador falhou: "+i.message)}}var of={garca:"sons/garca.mp3",peido:"sons/peido.mp3",freio:"sons/freio.mp3",patrao:"sons/patrao.mp3",passos:"sons/touro_passos.mp3",touroBravo:"sons/touro_bravo.mp3",mugido:"sons/touro_mugido.mp3",bizarro:"sons/touro_bizarro.mp3",grito:"sons/touro_grito.mp3",subindo:"sons/touro_subindo.mp3",caindo:"sons/touro_caindo.mp3",impacto:"sons/touro_impacto.mp3",survive:"sons/survive.mp3",briga:"sons/briga.mp3",surviveIntro:"sons/survive_intro.mp3"},Yd={},Zg={};for(let[i,e]of Object.entries(of))Zg[i]=fetch(e).then(t=>t.arrayBuffer()).catch(()=>null);var zo=!0,ko=!0,Cu={};function Pr(i,e=.15){let t=Cu[i];if(t){try{t.g.gain.setTargetAtTime(0,ze.currentTime,e/3),t.src.stop(ze.currentTime+e)}catch{}delete Cu[i]}}async function Qt(i,e=1){if(ko){try{if(ze=ze||new(window.AudioContext||window.webkitAudioContext),ze.state!=="running")try{await Promise.race([ze.resume(),new Promise(t=>setTimeout(t,300))])}catch{}if(ze.state==="running"){if(!Yd[i]){let o=await Zg[i];Yd[i]=ze.decodeAudioData(o?o.slice(0):await(await fetch(of[i])).arrayBuffer())}let t=ze.createBufferSource();t.buffer=await Yd[i];let n=jg(t.buffer)*e,s=ze.createGain();s.gain.value=n,t.connect(s),s.connect(ui());let r=new Promise(o=>{t.onended=o,setTimeout(o,(t.buffer.duration+.5)*1e3)});return Cu[i]={src:t,g:s,base:n},t.start(),r}}catch(t){an("efeito "+i+" falhou: "+t.message)}try{let t=new Audio(of[i]);return t.volume=Math.min(1,e),await t.play(),new Promise(n=>{t.onended=n,t.onerror=n,setTimeout(n,8e3)})}catch{}}}function Do(){if(ko)try{ze=ze||new(window.AudioContext||window.webkitAudioContext);let i=ze.currentTime,e=ze.createBuffer(1,ze.sampleRate*.35,ze.sampleRate),t=e.getChannelData(0);for(let l=0;l<t.length;l++)t[l]=(Math.random()*2-1)*Math.pow(1-l/t.length,3);let n=ze.createBufferSource();n.buffer=e;let s=ze.createBiquadFilter();s.type="lowpass",s.frequency.value=700;let r=ze.createGain();r.gain.value=1.1,n.connect(s),s.connect(r),r.connect(ui()),n.start(i);let o=ze.createOscillator();o.type="sine",o.frequency.setValueAtTime(110,i),o.frequency.exponentialRampToValueAtTime(40,i+.3);let a=ze.createGain();a.gain.setValueAtTime(1.1,i),a.gain.exponentialRampToValueAtTime(.001,i+.35),o.connect(a),a.connect(ui()),o.start(i),o.stop(i+.4)}catch{}}function Jg(i){!i||!ko||(async()=>{try{if(ze=ze||new(window.AudioContext||window.webkitAudioContext),ze.state!=="running")try{await Promise.race([ze.resume(),new Promise(e=>setTimeout(e,300))])}catch{}if(ze.state==="running"){let e=await ze.decodeAudioData(await(await fetch(i)).arrayBuffer()),t=ze.createBufferSource();t.buffer=e;let n=ze.createGain();n.gain.value=jg(e)*1.15,t.connect(n),n.connect(ui()),t.start();return}}catch{}try{let e=new Audio(i);e.volume=1,e.play().catch(()=>{})}catch{}})()}function an(i){console.warn(i);try{window.__sock&&window.__sock.emit("log",i)}catch{}}async function ni(i,e){let t=Math.max(2.5,i.length/14),n,s=new Promise(d=>n=d),r=!1,o=!ko;if(o&&(e=null),e){try{yi.src=e,yi.volume=1,await HE(),await yi.play(),r=!0,yi.onended=()=>n(),yi.onerror=()=>n(),await new Promise(d=>{isFinite(yi.duration)?d():yi.onloadedmetadata=d,setTimeout(d,800)}),isFinite(yi.duration)&&(t=yi.duration)}catch(d){an("\xE1udio 1 falhou: "+(d&&d.name+" "+d.message))}if(!r)try{if(ze=ze||new(window.AudioContext||window.webkitAudioContext),ze.state!=="running")try{await Promise.race([ze.resume(),new Promise(m=>setTimeout(m,400))])}catch{}if(ze.state!=="running")throw new Error("som bloqueado: clique na tela");let d=await(await fetch(e)).arrayBuffer(),f=await ze.decodeAudioData(d),p=ze.createBufferSource();p.buffer=f;let x=ze.createGain();x.gain.value=Yg,p.connect(x),x.connect(ui()),p.onended=()=>n(),p.start(),r=!0,t=f.duration,an("\xE1udio tocado pelo 2\xBA jeito (Web Audio), estado: "+ze.state)}catch(d){an("\xE1udio 2 falhou: "+(d&&d.name+" "+d.message))}}if(!r&&!e&&!o&&"speechSynthesis"in window){let d=new SpeechSynthesisUtterance(i);d.lang="pt-BR",d.rate=1.02,d.pitch=.8;let f=speechSynthesis.getVoices().find(p=>/pt[-_]BR/i.test(p.lang)&&/\bmale|antonio|daniel|ricardo|homem|masculin/i.test(p.name)&&!/female|feminin|maria|francisca|luciana|helo/i.test(p.name));f?(d.voice=f,d.onend=()=>n(),d.onerror=()=>n(),speechSynthesis.speak(d),r=!0):an("sem \xE1udio para esta fala (e sem voz masculina no navegador): s\xF3 o texto")}let a=performance.now(),l=-1,c=()=>{let d=Math.min(1,(performance.now()-a)/(t*1e3*.92)),f=Math.ceil(i.length*d);f!==l&&(l=f,Di.textContent=i.slice(0,f),wn=0),d<1&&M.falando&&requestAnimationFrame(c)};c();let u=new Promise(d=>setTimeout(d,(t+6)*1e3));r||setTimeout(()=>n(),t*1e3);let h=new Promise(d=>setTimeout(d,Math.max(2500,i.length/15*1e3)));await Promise.race([Promise.all([s,h]),u]),Di.textContent=i}var pu=new Set;function Hu(i){if(i.id){if(pu.has(i.id))return;pu.add(i.id),pu.size>300&&pu.clear()}if(i.urgente){let e=li.findIndex(t=>!t.urgente&&!t.evento);e>=0?li.splice(e,0,i):li.push(i),Fo();return}if(i.evento||i.prioridade){let e=li.findIndex(t=>!t.evento);if(e>=0){li.splice(e,0,i),Fo();return}}li.push(i),Fo()}function Ss(i){i.forcaSom=!0,li.unshift(i),Fo()}var Kg=0;setInterval(()=>{if(Ja&&performance.now()-Kg>15e4){if(an("fala travada por 150 s: destravando a fila"+(Xe.voo?" (estava no voo dos bal\xF5es)":"")),Xe.voo)try{Rf()}catch{}Ja=!1,M.falando=!1,Fo()}},5e3);async function Fo(){if(Ja||!li.length)return;Ja=!0,Kg=performance.now(),o0()&&!(li[0]&&li[0].evento==="voo")&&await oS();let i=li.shift();if(FE.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#f59e0b"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>"),OE.textContent=i.nome?"@"+i.nome:"",i.presenteImg){Tr.textContent="";let n=document.createElement("img");if(n.className="presente-img",n.src=i.presenteImg,n.alt="",n.onerror=()=>{n.src="img/coracao.png"},Tr.appendChild(n),(i.qtd||1)>1){let s=document.createElement("span");s.className="presente-qtd",s.textContent=i.qtd+"x",Tr.appendChild(s)}Tr.style.display="block"}else Tr.textContent=i.pergunta||(i.tipo==="chegada"?"chegou na live \u{1F44B}":""),Tr.style.display=Tr.textContent?"block":"none";Di.textContent="",Jt.jogo||(i.acao?Uo(i.acao):i.danca&&Uo("danca"));let e=i.tipo!=="monologo"&&i.tipo!=="operador";if(In.classList.toggle("vip",!!i.vip),e&&(In.style.display="block",wn=0,In.classList.remove("sai"),In.offsetWidth,In.classList.add("entra")),M.falando=!0,yg=M.estado==="acao"?null:"frente",ko=zo||!!i.forcaSom,Uu=i.tipo==="presente",tt&&i.tipo==="presente"&&!i.jornaisJa)try{tt.presente(i)}catch(n){an("presente no jogo: "+n.message)}i.turma&&Vo(i.turma);try{if(i.evento==="garca"){In.style.display="none";let n=i.garcaLugares||[],s=Math.max(1,Math.min(3,n.length||i.qtd||1));for(let r=0;r<s;r++)await lf(r,n[r]);Uo("bravo"),In.style.display="block",wn=0,await VE(.3)}else i.evento==="patrao"&&(M.musicaCena="patrao",await YE(),await Qt("patrao"))}catch(n){an("evento falhou: "+n.message)}if(i.evento==="diva")try{await gS(i)}catch(n){an("diva falhou: "+n.message),mS()}else if(i.evento==="voo")try{await hS(i)}catch(n){an("voo falhou: "+n.message),Rf()}else if(i.evento==="touro"&&tc&&Ln)try{await nS(i)}catch(n){an("touro falhou: "+n.message),i0()}else await ni(i.resposta,i.audio);if(i.evento==="patrao"&&M.caminhao){try{await JE(i),M.caminhao&&df(),i.resposta3?(Di.textContent="",await ni(i.resposta3,i.audio4)):i.resposta2&&!i.resposta3&&!M.protestou&&(Di.textContent="",await ni(i.resposta2,i.audio2))}catch(n){an("caminh\xE3o falhou: "+n.message)}bf(),zu(),M.musicaCena=null}let t=i.rapida&&li[0]&&li[0].rapida;await new Promise(n=>setTimeout(n,i.rapida?250:1400)),e&&!t&&(In.classList.remove("entra"),In.classList.add("sai"),await new Promise(n=>setTimeout(n,i.rapida?200:350)),In.style.display="none"),M.falando=!1,Uu=!1,yg=null,NE=performance.now()+4e3,i.onDone&&i.onDone(),Ja=!1,setTimeout(Fo,t?60:i.rapida?200:500)}var Su=[];function rt(i){Su.push(i)}function zE(i){for(let e=Su.length-1;e>=0;e--)Su[e](i)===!1&&Su.splice(e,1)}var VE=i=>new Promise(e=>setTimeout(e,i*1e3)),qs=(i,e,t)=>{let n=e-i;return n=Math.atan2(Math.sin(n),Math.cos(n)),i+n*t},Pi=i=>i*i*(3-2*i);function yf(){let i=u=>{let h=((u-jt(0))%It+It)%It;return h<It/2?h:h-It},e=i(M.pos.x),t=i(M.pos.z),n=wr-1.5,s=Ji+1.5,r=Math.abs(e)>n&&Math.abs(e)<s,o=Math.abs(t)>n&&Math.abs(t)<s,a;r&&!o?a=!0:o&&!r?a=!1:a=Math.abs(Math.cos(M.yaw))>=Math.abs(Math.sin(M.yaw));let l=a?new w(0,0,-Math.sign(e||1)):new w(Math.sign(t||1),0,0),c=new w(-l.z,0,l.x);return{f:l,r:c}}var af=!1;function kE(){M.estado="evento",M.camYaw=M.yaw,af=!0}function zu(){bf(),M.balaoCanto=!1,M.estado="andar",M.camYaw=null,M.planoEvento=null,M.obj.visible=!0,Ut("andar",.5)}var GE=["rig_CharRoot","rig_CharRoot003","rig_CharRoot004","rig_CharRoot001","rig_CharRoot006","rig_CharRoot002","rig_CharRoot007","rig_CharRoot005"],WE=[1.68,1.78,1.8,1.7,1.25,1.82,1.72,1.66],Ln=null,Iu=null,cf=[],Vu=null;new Ci().load("models/turma.glb",i=>{i.scene.updateMatrixWorld(!0),Ln=GE.map((e,t)=>{let n=i.scene.getObjectByName(e);if(!n)return null;let s=i.animations.filter(r=>r.name.startsWith("c"+t+"_")).map(r=>{let o=r.clone();return o.name=r.name.slice(r.name.indexOf("_")+1),o});return{rig:n,clips:s,k:t,alt:WE[t]}}).filter(e=>e&&e.alt>=1.4),console.log("turma carregada",Ln.length)},void 0,i=>an("turma.glb falhou: "+i.message));new Ci().load("models/patrao.glb",i=>{Iu=i.scene,cf=i.animations;let e=i.animations.find(n=>n.name.startsWith("bravo"))?.tracks.find(n=>/Hips\.position$/.test(n.name)),t=i.animations.find(n=>n.name.startsWith("carregando"));if(e&&t){for(let n of t.tracks)if(/Hips\.position$/.test(n.name)){let s=n.values;for(let r=0;r<s.length;r+=3)s[r]=e.values[0],s[r+1]=e.values[1],s[r+2]=e.values[2]}}},void 0,i=>an("patrao.glb falhou: "+i.message));var tc=null,No=[];new Ci().load("models/touro.glb",i=>{let e=new ln().setFromObject(i.scene),t=2.7/(e.max.z-e.min.z);i.scene.scale.setScalar(t),i.scene.position.y=-e.min.y*t,tc=i.scene,No=i.animations,console.log("touro carregado",No.map(n=>n.name+" "+n.duration.toFixed(1)).join(", "))},void 0,i=>an("touro n\xE3o carregou: "+(i.message||i)));new Ci().load("models/gaivota.glb",i=>{i.scene.updateMatrixWorld(!0);let e=new ut,t=new ln;i.scene.traverse(r=>{if(r.isMesh){let o=new ye(r.geometry.clone().applyMatrix4(r.matrixWorld),r.material.clone());o.material.metalness=0,o.material.roughness=.8,e.add(o),t.expandByObject(o)}});let n=t.getCenter(new w),s=t.max.x-t.min.x;for(let r of e.children)r.geometry.translate(-n.x,-n.y,-n.z),r.geometry.scale(1/s,1/s,1/s);Vu=e},void 0,i=>an("gaivota.glb falhou: "+i.message));function ku(i){let e=Vs(i.rig);i.rig.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.position.set(0,0,0);let t=new ut;t.add(e),e.traverse(c=>{c.isMesh&&(c.frustumCulled=!1,c.material=c.material.clone(),c.material.metalness=0,c.material.roughness=.85)});let n=new ys(e),s={};for(let c of i.clips){let u=n.clipAction(c);s[c.name]=u,Ou[c.name]?.once&&(u.setLoop(zs,1),u.clampWhenFinished=!0)}s.andar.play(),n.update(0),t.updateMatrixWorld(!0);let r=new ln().setFromObject(t,!0),o=r.max.y-r.min.y,a=i.alt/o;e.scale.multiplyScalar(a),t.updateMatrixWorld(!0);let l=new ln().setFromObject(t,!0);return e.position.set(-(l.min.x+l.max.x)/2,-l.min.y,-(l.min.z+l.max.z)/2),{inner:t,mixer:n,acts:s}}function vf(){if(!Iu)return null;let i=Vs(Iu);i.traverse(u=>{u.isMesh&&(u.frustumCulled=!1,u.material&&(u.material.metalness=0))});let e=new ut;e.add(i);let t=new ys(i),n=cf.find(u=>u.name.startsWith("bravo"));n&&(t.clipAction(n).play(),t.update(0)),e.updateMatrixWorld(!0);let s=new ln().setFromObject(i,!0),r=1.72/(s.max.y-s.min.y);i.scale.multiplyScalar(r),e.updateMatrixWorld(!0);let o=new ln().setFromObject(i,!0);i.position.set(-(o.min.x+o.max.x)/2,-o.min.y,-(o.min.z+o.max.z)/2);let a=t,l={};for(let u of cf)l[u.name.split(".")[0]]=a.clipAction(u);l.bravo&&l.bravo.play();let c=u=>{let h=null;return i.traverse(d=>{!h&&d.isBone&&d.name.replace(/[^a-z]/gi,"").toLowerCase().endsWith(u.toLowerCase())&&(h=d)}),h};return e.userData.bracos={R:[c("mixamorigRightArm"),c("mixamorigRightForeArm"),c("mixamorigRightHand")],L:[c("mixamorigLeftArm"),c("mixamorigLeftForeArm"),c("mixamorigLeftHand")]},e.userData.mixer=a,e.userData.acts=l,e.userData.ik=null,Je.add(e),rt(u=>{if(!e.parent)return!1;a.update(u),e.userData.ik&&(e.updateMatrixWorld(!0),e.userData.ik())}),e}function XE(){let i=new ut,e={value:0};for(let t of Vu.children){let n=t.material.clone();n.onBeforeCompile=s=>{s.uniforms.uFlap=e,s.vertexShader=`uniform float uFlap;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        { float sx = sign(transformed.x); float ax = abs(transformed.x);
          float w = smoothstep(.06, .5, ax); float ang = uFlap * w;
          vec2 p = vec2(ax - .06, transformed.y); float c = cos(ang), s = sin(ang);
          transformed.x = sx * (.06 + p.x * c - p.y * s); transformed.y = p.x * s + p.y * c; }`)},n.customProgramCacheKey=()=>"gaivota",i.add(new ye(t.geometry,n))}return i.userData.asas=[],i.userData.flap=e,i.scale.setScalar(1.7),i}function Mf(){if(Vu)return XE();let i=new ut,e=new pt({color:16052714,roughness:.8}),t=new pt({color:10133670,roughness:.8}),n=new pt({color:15905076,roughness:.6}),s=new gt({color:1118481}),r=new ye(new sn(.22,14,10),e);r.scale.set(1,.9,2.1),i.add(r);let o=new ye(new Ft(.045,.06,.55,8),e);o.position.set(0,.2,.45),o.rotation.x=.9,i.add(o);let a=new ye(new sn(.08,10,8),e);a.position.set(0,.38,.66),i.add(a);let l=new ye(new sn(.016,6,6),s);l.position.set(.06,.4,.7),i.add(l);let c=l.clone();c.position.x=-.06,i.add(c);let u=new ye(new pi(.03,.32,8),n);u.rotation.x=Math.PI/2,u.position.set(0,.36,.88),i.add(u);for(let d of[-1,1]){let f=new ye(new Ft(.012,.012,.6,5),s);f.rotation.x=Math.PI/2-.2,f.position.set(d*.06,-.12,-.6),i.add(f)}let h=[];for(let d of[-1,1]){let f=new ut;f.position.set(d*.12,.08,.05),i.add(f);let p=new $t;p.setAttribute("position",new Bt([0,0,.28,d*.95,.02,.05,0,0,-.32,d*.95,.02,.05,d*.8,0,-.25,0,0,-.32],3)),p.computeVertexNormals(),f.add(new ye(p,new pt({color:16052714,roughness:.8,side:Gt})));let x=new ye(new fn(.22,.3),new pt({color:2829099,side:Gt}));x.rotation.x=-Math.PI/2,x.position.set(d*.88,.025,-.08),f.add(x),h.push([f,d])}return i.userData.asas=h,i.scale.setScalar(.95),i}function Ef(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#f7f6ef";let t=(s,r,o)=>{e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()};t(64,46,30),t(44,56,18),t(86,54,16),t(62,28,14);for(let[s,r,o]of[[42,46,7],[64,70,9],[88,40,6],[76,56,5]])e.fillRect(s-o/2,50,o,r),t(s,50+r,o*.75);e.fillStyle="rgba(120,130,90,.55)",t(60,44,9),t(70,50,6),e.fillStyle="rgba(40,40,40,.5)",t(56,40,4);let n=new vn(i);return n.colorSpace=Lt,n}var Ts=null,$i=[],Gw=new Sa,Pu=null,Oo=null;function qE(){if(!M.cabeca)return null;if(M.obj.updateMatrixWorld(!0),M.topoCabeca)return M.cabeca.localToWorld(M.topoCabeca.clone());let i=M.cabeca.getWorldPosition(new w);return i.y+=.2,i}function $g(){if(Ts=Ts||Ef(),Oo=Oo||new gt({map:Ts,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),!M.cabeca||!M.topoCabeca)return Lu();let i=M.topoCabeca.clone().normalize(),e=.1,t=new ye(new sn(e,20,10,0,Math.PI*2,0,Math.PI*.3),Oo),n=1/M.cabeca.getWorldScale(new w).x;t.scale.setScalar(n),t.position.copy(M.topoCabeca).addScaledVector(i,(-e+.004)*n),t.quaternion.setFromUnitVectors(new w(0,1,0),i),t.rotateY(We()*6.28),M.cabeca.add(t),$i.push(t),clearTimeout(Pu),Pu=setTimeout(()=>{for(let s of $i)s.parent&&s.parent.remove(s),s.geometry.dispose();$i.length=0},9e4)}function Lu(){Ts=Ts||Ef(),Oo=Oo||new gt({map:Ts,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});let i=$i.length,e=Math.min(1,i/10),t=0,n=1.3,s=M.peitoZ||.18;for(let d=0;d<12;d++){let f=(We()-.5)*2*(.08+.17*e),p=1.24+We()*.14-e*We()*.7+e*We()*.06,x=M.frenteCorpo&&M.frenteCorpo.get(Math.round(p/.05)+":"+Math.round(f/.04));if(x!==void 0||!M.frenteCorpo){t=f,n=p,s=x??s;break}}let r=.26+We()*.1+e*.06,o=new ye(new fn(r*.85,r),Oo),a=M.obj.localToWorld(new w(t,n,s+.02)),l=new w(Math.sin(M.yaw),0,Math.cos(M.yaw));o.position.copy(a),o.lookAt(a.clone().add(l)),o.rotateZ((We()-.5)*1.6),Je.add(o);let c=M.peito||M.obj,u=1e9,h=new w;for(let d of M.ossosMancha||[]){d.getWorldPosition(h);let f=h.distanceToSquared(a);f<u&&(u=f,c=d)}for(c.attach(o),$i.push(o);$i.length>40;){let d=$i.shift();d.parent&&d.parent.remove(d),d.geometry.dispose()}clearTimeout(Pu),Pu=setTimeout(()=>{for(let d of $i)d.parent&&d.parent.remove(d),d.geometry.dispose();$i.length=0},9e4)}var bg=-1;function lf(i=0,e){let t=(e?e==="careca":We()<.35)&&!!M.topoCabeca;return new Promise(n=>{let s=Mf();Je.add(s),Qt("garca"),s.traverse(x=>{if(x.isMesh){for(let m of[].concat(x.material))m.transparent=!0;x.renderOrder=20,x.onBeforeRender=m=>{let g=m.info.render.frame;bg!==g&&(bg=g,m.clearDepth())}}});let r=document.getElementById("cardapio");r&&(r.style.transition="opacity .3s",r.style.opacity=".25");let o=()=>{r&&(r.style.opacity="")},{f:a}={f:new w(Math.sin(M.yaw),0,Math.cos(M.yaw))},l=new w(a.z,0,-a.x),c=i?(i%2?-1:1)*(lf.lado||1):lf.lado=We()<.5?1:-1,u=5.2,h=0,d=!1,f=null,p=0;rt(x=>{h+=x;let m=h/u,g;m<.35?g=-12+11.7*Pi(m/.35):m<.6?g=-.3+.6*((m-.35)/.25):g=.3+14*Math.pow((m-.6)/.4,2);let S=Math.sin(m*Math.PI)*.25,A=new w(Math.sin(M.camYaw??M.yaw),0,Math.cos(M.camYaw??M.yaw)),b=new w(A.z,0,-A.x);s.position.copy(M.pos).addScaledVector(A,-1.4).addScaledVector(b,g*c*.8),s.position.y=M.pos.y+2.5+S,s.lookAt(s.position.clone().addScaledVector(b,c).add(new w(0,m>.6?.15:0,0)));let I=m>.35&&m<.6?Math.sin(h*22)*.45:Math.sin(h*11)*.7;for(let[C,y]of s.userData.asas)C.rotation.z=y*I;if(s.userData.flap&&(s.userData.flap.value=I),!d&&m>.45&&(d=!0,f=new ye(new sn(.05,8,6),new gt({color:16250607,transparent:!0})),f.renderOrder=21,f.position.copy(s.position),f.position.y-=.15,Je.add(f)),f){p+=x;let C=t?qE()||M.pos.clone().setY(M.pos.y+1.75):M.pos.clone().addScaledVector(A,.18).setY(M.pos.y+1.4);f.position.lerp(C,Math.min(1,x*7+p*.12)),(f.position.distanceTo(C)<.08||p>.7)&&(Je.remove(f),f=null,t?$g():Lu(),Qt("peido"),n())}if(h>u)return Je.remove(s),o(),d||(Lu(),Qt("peido"),n()),!1})})}var jd=null;function Qg(){if(jd)return jd;let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d");e.fillStyle="#f3eee2",e.fillRect(0,0,512,256),e.fillStyle="#1f3b73",e.fillRect(0,0,512,46),e.fillRect(0,210,512,46),e.fillStyle="#c0262d",e.font="bold 64px Georgia, serif",e.textAlign="center",e.fillText("JORNAL",256,112),e.fillStyle="#1b1b1b",e.font="bold 34px Georgia, serif",e.fillText("DO BAIRRO",256,156),e.font="italic 22px Georgia, serif",e.fillText("entregas desde 1962",256,192),e.fillStyle="#ffffff",e.font="bold 22px Arial",e.fillText("DAILY NEWS \u2022 DAILY NEWS \u2022 DAILY NEWS",256,31);let t=new vn(i);return t.colorSpace=Lt,jd=t}function Sf(){let i=new ut,e=new pt({color:2046835,roughness:.5}),t=new pt({color:15986402,roughness:.7}),n=new pt({map:Qg(),roughness:.7}),s=new pt({color:2240576,roughness:.2,metalness:.3}),r=new pt({color:1381653,roughness:.9}),o=new pt({color:13620182,roughness:.3,metalness:.6}),a=new ye(new qe(2.3,2.4,4.2),[n,n,t,t,n,t]);a.position.set(0,1.85,-.9),i.add(a),a.geometry.groups.forEach((I,C)=>I.materialIndex=C);let l=new ye(new qe(2.2,1.7,1.8),e);l.position.set(0,1.4,2.15),i.add(l);let c=new ye(new qe(2.1,.8,.8),e);c.position.set(0,.95,3.35),i.add(c);let u=new ye(new qe(2.05,.7,.05),s);u.position.set(0,1.8,3.06),u.rotation.x=-.15,i.add(u);for(let I of[-1,1]){let C=new ye(new qe(.05,.6,.9),s);C.position.set(I*1.11,1.75,2.25),i.add(C)}let h=new ut;h.position.set(-1.12,1.25,2.2+.475),i.add(h);let d=new ye(new qe(.04,1.25,.95),new pt({color:2772111,roughness:.5}));d.position.set(0,0,-.475),h.add(d);let f=new ye(new qe(.05,.45,.7),s);f.position.set(-.01,.3,-.45),h.add(f),i.userData.portaGeo=d,i.userData.dobra=h;let p=new ye(new fn(.68,.68),new gt({color:328965}));p.rotation.x=-Math.PI/2,p.position.set(-.55,3.056,-.9),i.add(p);let x=new ut;x.position.set(-.55+.38,3.06,-.9),i.add(x);let m=new ye(new qe(.76,.05,.76),new pt({color:9080726,roughness:.45,metalness:.5}));m.position.set(-.38,.025,0),x.add(m);let g=new ye(new qe(.06,.04,.22),o);g.position.set(-.66,.065,0),x.add(g),i.userData.alcapao=x;let S=new ye(new qe(1.4,.5,.05),o);S.position.set(0,.95,3.76),i.add(S);for(let I of[-1,1]){let C=new ye(new oi(.15,12),new gt({color:16774084}));C.position.set(I*.78,1,3.77),i.add(C)}let A=new ye(new qe(2,.3,6.6),new pt({color:2236962}));A.position.set(0,.55,.35),i.add(A);let b=[];for(let I of[2.6,-.7,-2.1])for(let C of[-1,1]){let y=new ye(new Ft(.48,.48,.35,16),r);y.rotation.z=Math.PI/2,y.position.set(C*1.02,.48,I),i.add(y),b.push(y)}return i.userData.rodas=b,i}function e0(){let i=t=>{let n=((t-jt(0))%It+It)%It;return Math.abs(n<It/2?n:n-It)},e=Ji+1.5;return i(M.pos.x)<e&&i(M.pos.z)<e}async function YE(){if(e0()){let i=a=>{let l=((a-jt(0))%It+It)%It;return l<It/2?l:l-It},e=i(M.pos.x),t=i(M.pos.z),n=Ji+2.5,s=Math.abs(Math.sin(M.yaw))>=Math.abs(Math.cos(M.yaw)),r=s?new w(Math.sign(e)||1,0,0):new w(0,0,Math.sign(t)||1),o=n-Math.abs(s?e:t);if(o>0){let a=M.pos.clone(),l=a.clone().addScaledVector(r,o),c=o/1.5;M.estado="evento",Ut("andar",.25);let u=M.yaw,h=Math.atan2(r.x,r.z);await new Promise(d=>{let f=0;rt(p=>{f+=p;let x=Math.min(1,f/c);if(M.yaw=qs(u,h,Math.min(1,x*4)),M.pos.lerpVectors(a,l,x),x>=1)return d(),!1})})}}return new Promise(i=>{kE(),Ut("bravo",.5);let{f:e,r:t}=yf(),n=Sf();Je.add(n);let s=M.pos.clone().addScaledVector(t,-(zg-3.05)).addScaledVector(e,-1.6);s.y=0,M.planoEvento={base:M.pos.clone(),f:e,r:t};for(let[c,u,h]of Bu){let d=u-s.x,f=h-s.z,p=d*e.x+f*e.z;Math.abs(d*t.x+f*t.z)<3&&p>-40&&p<8&&ws.set(c,999,999,0)}let r=s.clone().addScaledVector(e,-34);n.position.copy(r),n.rotation.set(0,Math.atan2(e.x,e.z),0,"YXZ");let o=2.6,a=0,l=!1;rt(c=>{a+=c,!l&&a>o-1.6&&(l=!0,Qt("freio"));let u=Math.min(1,a/o),h=1-Math.pow(1-u,3),d=n.position.clone();n.position.lerpVectors(r,s,h);let f=n.position.distanceTo(d)/Math.max(c,.001);for(let p of n.userData.rodas)p.rotation.x+=f*c/.48;if(n.rotation.x=u>.92&&u<1?Math.sin(a*30)*.01:0,u>=1){let p=vf();if(p){let x=n.position.clone().addScaledVector(t,1.6).addScaledVector(e,2.2);p.position.set(x.x,M.pos.y,x.z),p.rotation.y=Math.atan2(M.pos.x-x.x,M.pos.z-x.z),M.caminhao.patrao=p}return i({cam:n,f:e,r:t}),!1}}),M.caminhao={cam:n,f:e,r:t}})}function jE(){if(bf(),!M.cabeca)return;M.obj.updateMatrixWorld(!0);let i=M.cabeca.getWorldPosition(new w),e=new w(0,0,1).transformDirection(M.obj.matrixWorld);e.y=0,e.normalize();let t=new w(-e.z,0,e.x),n=M.altCabeca||.26,s=new ye(new sn(n*.13,16,12),new pt({color:4857180,roughness:.55,emissive:2230828}));s.scale.set(1.15,.85,.3),s.position.copy(i).addScaledVector(new w(0,1,0),n*(M.olhoY??.52)).addScaledVector(e,n*(M.olhoF??.4)).addScaledVector(t,n*(M.olhoL??.24)),s.lookAt(s.position.clone().add(e)),Je.add(s),M.cabeca.attach(s),M.olhoRoxo=s}function bf(){let i=M.olhoRoxo;i&&(i.parent&&i.parent.remove(i),i.geometry.dispose(),M.olhoRoxo=null)}function ZE(i=1){if(ko)try{ze=ze||new(window.AudioContext||window.webkitAudioContext);let e=ze.currentTime,t=ze.createBuffer(1,ze.sampleRate*.12,ze.sampleRate),n=t.getChannelData(0);for(let u=0;u<n.length;u++)n[u]=(Math.random()*2-1)*Math.pow(1-u/n.length,5);let s=ze.createBufferSource();s.buffer=t;let r=ze.createBiquadFilter();r.type="bandpass",r.frequency.value=900+Math.random()*900,r.Q.value=.8;let o=ze.createGain();o.gain.value=1.6*i,s.connect(r),r.connect(o),o.connect(ui()),s.start(e);let a=ze.createOscillator();a.type="sine";let l=130+Math.random()*60;a.frequency.setValueAtTime(l,e),a.frequency.exponentialRampToValueAtTime(45,e+.18);let c=ze.createGain();c.gain.setValueAtTime(1.2*i,e),c.gain.exponentialRampToValueAtTime(.001,e+.22),a.connect(c),c.connect(ui()),a.start(e),a.stop(e+.25)}catch{}}function t0(i,e=16){let t=[];for(let s=0;s<e;s++){let r=new Yn(new On({map:ci(),color:11901558,transparent:!0,opacity:.7,depthWrite:!1}));r.position.copy(i),r.position.y+=.15+Math.random()*.4,r.position.x+=(Math.random()-.5)*1.4,r.position.z+=(Math.random()-.5)*1.4;let o=.6+Math.random()*.8;r.scale.setScalar(o),Je.add(r),t.push({m:r,s0:o,v:new w((Math.random()-.5)*1.5,.4+Math.random()*.6,(Math.random()-.5)*1.5),vida:1.6+Math.random()})}let n=0;rt(s=>{n+=s;let r=0;for(let o of t){let a=n/o.vida;if(a>=1){o.m.parent&&Je.remove(o.m);continue}r++,o.m.position.addScaledVector(o.v,s*(1-a)),o.m.scale.setScalar(o.s0*(1+a*2.2)),o.m.material.opacity=.7*(1-a)}if(!r)return!1})}async function JE(i){let e=i.audio3;M.protestou=!1;let{cam:t,f:n,r:s}=M.caminhao,r=M.caminhao.patrao,o=t.position.clone().addScaledVector(s,1.35).addScaledVector(n,2.2);o.y=M.pos.y;let a=t.userData.dobra,l=(k,Q)=>new Promise(v=>{if(!a)return v();let J=a.rotation.y,$=0;rt(G=>{$+=G;let ae=Math.min(1,$/Q);if(a.rotation.y=J+(k-J)*Pi(ae),ae>=1)return v(),!1})}),c=k=>new Promise(Q=>{let v=0;rt(J=>{if(v+=J,v>k)return Q(),!1})}),u=(k,Q)=>new Promise(v=>{let J=0;rt($=>{J+=$;let G=k*(1-J/Q);if(t.rotation.z=Math.sin(J*22)*.04*G,t.position.y=Math.abs(Math.sin(J*13))*.08*G,J>Q)return t.rotation.z=0,t.position.y=0,v(),!1})}),h=t.localToWorld(new w(0,1.3,2.15));if(r){let k=r.userData.acts,Q=(Re,Ie=.25)=>{let Fe=k[Re];if(Fe){for(let[at,xe]of Object.entries(k))if(at!==Re&&xe.isRunning()){Fe.reset().play(),Fe.crossFadeFrom(xe,Ie,!1);return}Fe.reset().play()}},v=(Re,Ie,Fe)=>new Promise(at=>{let xe=r.position.clone(),yt=r.rotation.y,ht=Math.atan2(Ie.x,Ie.z),vt=0;rt(Dt=>{vt+=Dt;let bt=Math.min(1,vt/Fe);if(r.rotation.y=qs(yt,ht,Math.min(1,bt*2.5)),r.position.lerpVectors(xe,Re,Pi(bt)),bt>=1)return at(),!1})}),J=s.clone().negate(),$=t.position.clone().addScaledVector(s,1.75).addScaledVector(n,1.55);$.y=r.position.y,Q("andar"),await v($,J,.55),k.abrir_porta&&(k.abrir_porta.timeScale=1.7,k.abrir_porta.setLoop(zs,1),k.abrir_porta.clampWhenFinished=!0,Q("abrir_porta",.2)),await c(.45),await l(1.25,.4),await c(.15),M.yaw=Math.atan2(J.x,J.z);let G=M.pos.clone().addScaledVector(s,.75);G.y=r.position.y,Q("andar"),await v(G,J,.8),Q("bravo");let ae=null,D=null,ee=[],te=new w;M.obj.traverse(Re=>{Re.isBone&&/Neck$/.test(Re.name)&&(ae=Re),Re.isBone&&/Hips$/.test(Re.name)&&(D=Re),Re.isBone&&/(Head|Neck|Spine2|Hips|Arm|ForeArm|Hand|UpLeg|Leg|Foot)$/.test(Re.name)&&ee.push(Re)});let P=0,he=()=>{let Re=new w(Math.sin(r.rotation.y),0,Math.cos(r.rotation.y)),Ie=new w(-Re.z,0,Re.x),Fe=new dt().setFromAxisAngle(new w(0,1,0),r.rotation.y),at=r.position.clone().addScaledVector(Re,.55);return at.y=.12+.25*P,M.carregado={pos:at,quat:Fe},{bF:Re,bR:Ie}};r.userData.ik=()=>{let{bF:Re,bR:Ie}=he();if(!ae||!D)return;M.obj.position.copy(M.carregado.pos),M.obj.quaternion.copy(M.carregado.quat),M.obj.updateMatrixWorld(!0);let Fe=1e9;for(let yt of ee)yt.getWorldPosition(te),Fe=Math.min(Fe,te.sub(r.position).dot(Re));Fe<.35&&(M.carregado.pos.addScaledVector(Re,.35-Fe),M.obj.position.copy(M.carregado.pos),M.obj.updateMatrixWorld(!0));let at=ae.getWorldPosition(new w).addScaledVector(Re,-.1);at.y+=.04;let xe=D.getWorldPosition(new w).addScaledVector(Re,-.14);Bo(r.userData.bracos.R,at,Ie),Bo(r.userData.bracos.L,xe,Ie.clone().negate())},Ut(M.acts.debatendo?"debatendo":"flutuar",.2);let K=Promise.resolve();i.resposta2&&i.resposta3&&(Di.textContent="",M.protestou=!0,K=ni(i.resposta2,i.audio2)),await new Promise(Re=>{let Ie=0;rt(Fe=>{if(Ie+=Fe,P=Math.min(1,Ie/.35),Ie>.7)return Re(),!1})});let me=o.clone().addScaledVector(s,1.3);me.y=r.position.y,Q("andar"),k.andar&&(k.andar.timeScale=1.6),await v(me,J,1),Q("bravo"),await Promise.race([K,c(3.5)]);let ge=M.carregado.pos.clone(),ie=M.carregado.quat.clone();r.userData.ik=null,await new Promise(Re=>{let Ie=0;rt(Fe=>{Ie+=Fe;let at=Math.min(1,Ie/.5),xe=ge.clone().lerp(h.clone().setY(.4),at);xe.y+=Math.sin(at*Math.PI)*1;let yt=ie.clone().multiply(new dt().setFromAxisAngle(new w(1,0,0),at*Math.PI*1.5));if(M.carregado={pos:xe,quat:yt},at>=1)return Re(),!1})}),M.carregado=null,M.obj.visible=!1,M.pos.copy(o),r.visible=!1,Do();let ue=u(1.4,.5);await c(.15),await l(0,.2),Do(),await ue,await c(.15);let fe=Qt("briga",1.1),we=(async()=>{await c(.3),i.briga&&(Di.textContent="",await ni(i.briga,i.audioBriga)),await c(.3)})(),Te=!1,Ve=!1,De=!0;fe.then(()=>{Te=!0}),we.then(()=>{Ve=!0,De=!1,Pr("briga",.3)}),setTimeout(()=>{De=!1,Pr("briga",.3)},6e3),await new Promise(Re=>{let Ie=0,Fe=null;rt(at=>{Ie+=at,!De&&Fe===null&&(Fe=Ie);let xe=De?1:Math.max(0,1-(Ie-Fe)*3);if(t.rotation.z=(Math.sin(Ie*19)*.05+Math.sin(Ie*31)*.025)*xe,t.position.y=Math.abs(Math.sin(Ie*11))*.1*xe,!De&&xe<=0)return t.rotation.z=0,t.position.y=0,Re(),!1})}),await c(.15)}else Ut("andar",.3),M.acts.andar.timeScale=1,await new Promise(k=>{let Q=M.pos.clone(),v=M.yaw,J=Math.atan2(o.x-Q.x,o.z-Q.z),$=0;rt(G=>{$+=G;let ae=Math.min(1,$/1.4);if(M.yaw=qs(v,J,Math.min(1,ae*3)),M.pos.lerpVectors(Q,o,Pi(ae)),ae>=1)return k(),!1})}),M.obj.visible=!1,await u(1,1.5);let d=Math.atan2(s.x,s.z),f=new dt().setFromAxisAngle(new w(0,1,0),d),p=t.localToWorld(new w(0,3.05,-.9)).addScaledVector(s,.55),x=M.pos.y;Ut("bravo",.01),M.yaw=d,M.carregado={pos:p.clone().setY(p.y-3),quat:f.clone()},M.obj.visible=!0,M.obj.position.copy(M.carregado.pos),M.obj.quaternion.copy(f),M.mixer.update(.05),M.obj.updateMatrixWorld(!0);let m=M.cabeca?M.cabeca.getWorldPosition(new w).y-M.obj.position.y:1.6,g=p.clone().setY(p.y-m+.04),S=g.clone().setY(g.y-.45);M.carregado={pos:S.clone(),quat:f.clone()};let A=M.planoEvento,b=t.userData.alcapao;b&&(Do(),await new Promise(k=>{let Q=0;rt(v=>{Q+=v;let J=Math.min(1,Q/.22);if(b.rotation.z=-1.95*(1-Math.pow(1-J,3)),J>=1)return k(),!1})})),await c(.1),jE();let I=p.clone().setY(p.y+.22);M.balaoCanto=!0,M.planoEvento={cam:I.clone().addScaledVector(s,1.05).addScaledVector(n,.15).setY(I.y+.12),olha:I.clone().setY(I.y-.03),corte:!0},await new Promise(k=>{let Q=0;rt(v=>{Q+=v;let J=Pi(Math.min(1,Q/.35));if(M.carregado={pos:S.clone().lerp(g,J),quat:f.clone()},J>=1)return k(),!1})}),await c(1.5);let C=o.clone().addScaledVector(s,2.1).addScaledVector(n,.8);C.y=x;let y=p.clone().lerp(C,.5);M.planoEvento={cam:y.clone().addScaledVector(n,9.5).addScaledVector(s,3.2).setY(x+3.1),olha:y.clone().addScaledVector(s,.3).setY(x+2.3),corte:!0};let T=p.clone();M.acts.saltando&&Ut("saltando",.15),await new Promise(k=>{let Q=0;rt(v=>{Q+=v;let J=Math.min(1,Q/.5),$=g.clone().lerp(T,Pi(J));if($.y+=Math.sin(J*Math.PI)*.35,M.carregado={pos:$,quat:f.clone()},J>=1)return k(),!1})}),Ut("bravo",.25);let W=(k,Q)=>new Promise(v=>{let J=M.yaw,$=0;rt(G=>{$+=G;let ae=Pi(Math.min(1,$/Q));if(M.yaw=qs(J,k,ae),M.carregado={pos:T.clone(),quat:new dt().setFromAxisAngle(new w(0,1,0),M.yaw)},ae>=1)return v(),!1})});await c(.1),await W(d+1,.3),await c(.25),await W(d-1,.4),await c(.25),await W(d,.2),await c(.1);let F=o,X=F.clone().addScaledVector(s,.3);X.y=x;{Ut("flutuar",.1),M.yaw=Math.atan2(s.x*1.7+n.x*.8,s.z*1.7+n.z*.8);let k=new dt().setFromAxisAngle(new w(0,1,0),M.yaw),Q=me=>k.clone().multiply(new dt().setFromAxisAngle(new w(1,0,0),me)),v=new w(0,.95,0),J=T.clone();J.y=T.y+.95;let $=F.clone().addScaledVector(s,2.1).addScaledVector(n,.8);$.y=x+.2;let G=.8;await new Promise(me=>{let ge=0;rt(ie=>{ge+=ie;let ue=Math.min(1,ge/G),fe=J.clone().lerp($,ue);fe.y=J.y+($.y-J.y)*ue*ue+Math.sin(ue*Math.PI)*.7;let we=Q(Math.min(Math.PI/2,.3+ue*1.6));if(M.carregado={pos:fe.clone().sub(v.clone().applyQuaternion(we)),quat:we},ue>=1)return me(),!1})}),t0($.clone().setY(x),18),ZE(1.4),M.balaoCanto=!1,Do();let ae=$.clone(),D=$.clone().addScaledVector(s,.45).addScaledVector(n,.2);await new Promise(me=>{let ge=0;rt(ie=>{ge+=ie;let ue=Math.min(1,ge/.3),fe=ae.clone().lerp(D,1-Math.pow(1-ue,2)),we=Q(Math.PI/2);if(M.carregado={pos:fe.clone().sub(v.clone().applyQuaternion(we)),quat:we},ue>=1)return me(),!1})}),M.pos.copy(D).setY(X.y);let ee=M.acts.levantando,te=Q(Math.PI/2),P=D.clone().sub(v.clone().applyQuaternion(te)),he=new dt().setFromAxisAngle(new w(0,1,0),M.yaw),K=M.pos.clone();ee&&(ee.timeScale=0,ee.time=0,Ut("levantando",.3)),await new Promise(me=>{let ge=0;rt(ie=>{ge+=ie;let ue=Pi(Math.min(1,ge/.3));if(M.carregado={pos:P.clone().lerp(K,ue),quat:te.clone().slerp(he,ue)},ue>=1)return me(),!1})}),M.carregado=null}if(l(0,.3),M.acts.levantando){M.acts.levantando.timeScale=2.3,M.mixer&&M.acts.levantando.getEffectiveWeight()<.9&&Ut("levantando",.25);let k=M.acts.levantando.getClip().duration/2.3;setTimeout(()=>{M.caminhao&&df()},900);let Q=M.acts.levantando,v=Q.getClip().duration;await new Promise(J=>{let $=0;rt(G=>{if($+=G,Q.time>=v-.3||$>k*3)return J(),!1})})}else df();Je.remove(r||new kt),M.caminhao&&(M.caminhao.patrao=null),M.yaw=Math.atan2(n.x,n.z),Ut("bravo",.4)}var KE=new w;function $E(){if(!M.ossosChao||!M.obj.visible)return;let i=M.chaoY!=null?M.chaoY:M.pos.y;if(M.obj.position.y>i+3)return;M.obj.updateMatrixWorld(!0);let e=0;for(let t of M.ossosChao){let n=t.o.getWorldPosition(KE).y;e=Math.max(e,i+t.f-n)}e>.002&&(M.obj.position.y+=e,M.obj.updateMatrixWorld(!0))}var vi=null;function n0(){let i=new ut,e=Vs(tc);i.add(e),e.traverse(o=>{o.isMesh&&(o.frustumCulled=!1,o.castShadow=!1)});let t=new ys(e),n=t.clipAction(No[2]||No[0]);n.timeScale=2.1,n.play();let s=No[0]?t.clipAction(No[0]):null,r={};return e.traverse(o=>{o.isBone&&(r[o.name.replace(/_\d+$/,"").replace("Quadruped_Skeleton_","")]=o)}),i.userData={mixer:t,corre:n,parado:s,pescoco:[r.Spine5,r.Spine6,r.Chest1].filter(Boolean),lombo:r.Spine2||r.Spine1,chifrada:0},Je.add(i),i}function QE(i){let e=Ln[(eS(i.nome||"")>>>0)%Ln.length],t=ku(e),n=new ut;n.add(t.inner),Je.add(n);let s=t.acts.sentar,r=0;if(s){s.play();let f=1e9,p=null;t.inner.traverse(x=>{!p&&x.isBone&&/Pelvis|Hips|bip[_\s]?\d*_?\d*$/i.test(x.name)&&(p=x)});for(let x=0;x<s.getClip().duration;x+=.2){s.time=x,t.mixer.update(0),t.inner.updateMatrixWorld(!0);let m=p?p.getWorldPosition(new w).y:0;m<f&&(f=m,r=x)}s.time=r,s.paused=!0,t.acts.andar.stop()}t.mixer.update(0),t.inner.updateMatrixWorld(!0);let o={};t.inner.traverse(f=>{let p=f.isBone&&/bip[_\s]?([LR])[_\s]?(Thigh|Calf)/i.exec(f.name);p&&!o[p[1]+p[2]]&&(o[p[1]+p[2]]=f)});let a=null;t.inner.traverse(f=>{!a&&f.isBone&&/Pelvis/i.test(f.name)&&(a=f)});let l=o.LThigh?o.LThigh.getWorldPosition(new w).y:e.alt*.45,c=null;t.inner.traverse(f=>{!c&&/^bip[_\s]?Head\d*_\d+$/i.test(f.name)&&(c=f)}),c||t.inner.traverse(f=>{!c&&f.isBone&&/head/i.test(f.name)&&!/nub|top|end/i.test(f.name)&&(c=f)}),c&&c.scale.setScalar(.001);let u=d0(i.foto,i.nome);Je.add(u);let h=document.createElement("div");h.className="morador";let d=document.createElement("span");return d.textContent="@"+String(i.nome||i.arroba||"").slice(0,18),h.append(d),{holder:n,pe:t,ossos:Pf(t.inner),pernas:o,osCab:c,cab:u,rot:h,yQ:l,alt:e.alt,tchau:0}}function eS(i){let e=0;for(let t of String(i))e=e*31+t.charCodeAt(0)|0;return e}function bu(i,e,t=1){let n=new Yn(new On({map:ci(),color:11901558,transparent:!0,opacity:.6*t,depthWrite:!1}));n.position.copy(e),n.position.y+=.3+Math.random()*.5,n.position.x+=(Math.random()-.5)*1.2,n.position.z+=(Math.random()-.5)*1.2;let s=1+Math.random();n.scale.setScalar(s),Je.add(n),i.poeiras.push({m:n,t:0,s0:s,vida:2+Math.random()*1.2})}function tS(i){let e=new ut;e.position.copy(i);let t=new ye(new pi(1.9,9,32,1,!0),new gt({color:16773572,transparent:!0,opacity:0,blending:Hn,depthWrite:!1,side:Gt}));t.position.y=4.5,e.add(t);let n=new ye(new oi(2,32),new gt({color:16773572,transparent:!0,opacity:0,blending:Hn,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.2,e.add(n),Je.add(e);let s=1,r=0;return rt(o=>{if(r+=(s-r)*Math.min(1,o*6),t.material.opacity=.22*r,n.material.opacity=.35*r,s===0&&r<.02)return Je.remove(e),!1}),{some:()=>{s=0}}}function i0(){let i=vi;if(i){vi=null,M.musicaCena=null;for(let e of i.poeiras)Je.remove(e.m);for(let e of i.nuvens||[])Je.remove(e);i.touro&&Je.remove(i.touro),i.mont&&(Je.remove(i.mont.holder),Je.remove(i.mont.cab),i.mont.rot.remove()),M.carregado=null,M.cenaLivre=!1,M.obj.visible=!0}}async function nS(i){let e=he=>new Promise(K=>{let me=0;rt(ge=>{if(me+=ge,me>he)return K(),!1})}),{r:t}=yf(),n=new w(Math.sin(M.yaw),0,Math.cos(M.yaw)),s=new w(-t.z,0,t.x);n.dot(s)<0&&s.negate();let r=s;M.estado="evento",M.cenaLivre=!0,Ut("bravo",.4);let o=M.pos.clone(),a=vi={poeiras:[],nuvens:[],lento:1};M.planoEvento={cam:o.clone().addScaledVector(r,5.2).addScaledVector(t,.9).setY(o.y+1.9),olha:o.clone().addScaledVector(r,-6).setY(o.y+1.1),corte:!0};let l=a.touro=n0(),c=l.userData,u=o.clone().addScaledVector(r,-34);u.y=o.y-.16,l.position.copy(u),l.rotation.y=Math.atan2(r.x,r.z),l.visible=!1;let h=a.mont=QE(i);rt(he=>{if(vi!==a)return!1;if(c.pescocoBase&&c.pescoco.forEach((fe,we)=>fe.quaternion.copy(c.pescocoBase[we])),c.mixer.update(he*a.lento),h.pe.mixer.timeScale=a.lento,c.pescoco.length){c.pescocoBase=c.pescoco.map(we=>we.quaternion.clone());let fe=c.chifrada;for(let we of c.pescoco)we.rotateX(fe*.5)}l.updateMatrixWorld(!0);let K=c.lombo?c.lombo.getWorldPosition(new w):l.position.clone().setY(1.3);h.holder.position.set(K.x,K.y+.32-h.yQ,K.z),h.holder.rotation.y=l.rotation.y,h.holder.visible=l.visible,h.cab.visible=l.visible,h.pe.mixer.update(he),h.holder.updateMatrixWorld(!0);let me=new w(Math.sin(l.rotation.y),0,Math.cos(l.rotation.y)),ge=new w(-me.z,0,me.x);for(let[fe,we]of[["L",-1],["R",1]]){let Te=h.pernas[fe+"Thigh"],Ve=h.pernas[fe+"Calf"];if(!Te||!Ve)continue;let De=Te.getWorldPosition(new w),Re=Ve.getWorldPosition(new w),Ie=Re.clone().sub(De),Fe=ge.clone().multiplyScalar(we*Math.sign(ge.dot(De.clone().sub(h.holder.position))||we));ic(Te,Ie,Ie.clone().normalize().addScaledVector(Fe,.8).normalize())}if(h.ossos){let fe=performance.now()/1e3,we=Math.abs(Math.sin(fe*7))*.05,Te=h.ossos.Lupperarm.getWorldPosition(new w),Ve=h.ossos.Rupperarm.getWorldPosition(new w),De=Te.clone().add(Ve).multiplyScalar(.5),Re=Te.clone().sub(De).setY(0).normalize(),Ie=Ve.clone().sub(De).setY(0).normalize(),Fe=De.clone().addScaledVector(me,.32);if(Fe.y-=.28-we,Bo([h.ossos.Lupperarm,h.ossos.Lforearm,h.ossos.Lhand],Fe.clone().addScaledVector(Re,.1),Re),h.tchau>0){let at=Ve.clone().addScaledVector(Ie,.3+Math.sin(fe*9)*.12);at.y+=.42,Bo([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],at,Ie)}else Bo([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],Fe.clone().addScaledVector(Ie,.1),Ie)}h.osCab&&(h.osCab.getWorldPosition(h.cab.position),h.cab.position.y+=.1*h.alt/1.75);let ie=h.cab.position.clone();ie.y+=.3,ie.project(on);let ue=l.visible&&ie.z<1&&Math.abs(ie.x)<1.1&&Math.abs(ie.y)<1.1;h.rot.style.display=ue?"flex":"none",ue&&(h.rot.style.transform=`translate(${Math.round((ie.x*.5+.5)*Tn)}px, ${Math.round((-ie.y*.5+.5)*kn)}px) translate(-50%, -100%)`);for(let fe=a.poeiras.length-1;fe>=0;fe--){let we=a.poeiras[fe];we.t+=he*a.lento;let Te=we.t/we.vida;we.m.scale.setScalar(we.s0*(1+Te*3)),we.m.material.opacity=.6*(1-Te),we.m.position.y+=he*.4,Te>=1&&(Je.remove(we.m),a.poeiras.splice(fe,1))}});let d=(he,K,me,ge)=>new Promise(ie=>{let ue=he.distanceTo(K),fe=K.clone().sub(he).normalize();l.rotation.y=Math.atan2(fe.x,fe.z);let we=0,Te=0;rt(Ve=>{if(vi!==a||(we=Math.min(ue,we+me*Ve*a.lento),l.position.copy(he).addScaledVector(fe,we),Te+=Ve,Te>.06&&(Te=0,bu(a,l.position,1)),ge&&ge(we/ue),we>=ue))return ie(),!1})});M.musicaCena="tensao",Qt("passos",.5),Qt("passos",.5);let f=M.yaw,p=Math.atan2(-r.x+t.x*.6,-r.z+t.z*.6);rt(he=>{if(vi!==a||(M.yaw=qs(M.yaw,p,Math.min(1,he*4)),Math.abs(M.yaw-p)<.02))return!1});let x=!0;(async()=>{for(;x&&vi===a;){for(let he=0;he<3;he++)bu(a,u,1.3);await e(.12)}})(),await e(2.6),Qt("passos",.7),await ni(i.resposta,i.audio),l.visible=!0,M.musicaCena="acao",Qt("touroBravo",1),Qt("passos",1);let m=o.clone().addScaledVector(r,-1.9);m.y=u.y;let g=u.clone().addScaledVector(r,5.5);setTimeout(()=>{x=!1},900);let S=M.planoEvento,A={cam:new w,olha:new w,corte:!0},b=!0;rt(()=>{if(!b||vi!==a)return!1;A.cam.copy(l.position).addScaledVector(r,4.2).addScaledVector(t,1.6),A.cam.y=l.position.y+1.9,A.olha.copy(h.cab.position),A.olha.y-=.35,A.corte=!0,M.planoEvento=A}),await d(u,g,7),c.parado&&(c.parado.reset().play(),c.parado.crossFadeFrom(c.corre,.3,!1));let I=tS(l.position);Qt("mugido",.9),await e(3),I.some(),b=!1,S.corte=!0,M.planoEvento=S;{let he=Math.atan2(r.x,r.z);rt(K=>{if(vi!==a||(M.yaw=qs(M.yaw,he,Math.min(1,K*6)),Math.abs(M.yaw-he)<.02))return!1})}c.parado&&(c.corre.reset().play(),c.corre.crossFadeFrom(c.parado,.2,!1)),Qt("touroBravo",1),Qt("passos",1),setTimeout(()=>Qt("passos",1),1400),await d(g,m,11,he=>{c.chifrada=he>.9?-(he-.9)*10:0}),Qt("mugido",.8),Do();let C=performance.now(),y=Qt("grito",1.1);Qt("subindo",.9);let T=0;rt(he=>{if(T+=he,c.chifrada=T<.18?-1+T/.18*2.2:Math.max(0,1.2-(T-.18)*3),T>.8)return c.chifrada=0,!1}),Ut(M.acts.debatendo?"debatendo":"flutuar",.1);let W=new w(0,.95,0),F=o.clone();F.y=o.y+.95,await new Promise(he=>{let K=0;rt(me=>{K+=me;let ge=F.clone().addScaledVector(r,K*2.2);ge.y+=K*13-K*K*1.5;let ie=new dt().setFromAxisAngle(new w(0,1,0),M.yaw).multiply(new dt().setFromAxisAngle(new w(1,0,0),-K*5));if(M.carregado={pos:ge.sub(W.clone().applyQuaternion(ie)),quat:ie},K>1.3)return he(),!1})}),c.corre.timeScale=.9;let X=o.clone();X.y=380;let k=X.clone().addScaledVector(r,4.6).addScaledVector(t,.6);k.y-=.4,M.planoEvento={cam:k,olha:X.clone().setY(X.y+1.7),corte:!0};let Q=new On({map:ci(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1});for(let he=0;he<14;he++){let K=new Yn(Q);K.position.copy(X).addScaledVector(r,-18-Math.random()*14).addScaledVector(t,(Math.random()-.5)*40),K.position.y+=(Math.random()-.3)*30,K.scale.set(9+Math.random()*8,4+Math.random()*3,1),Je.add(K),a.nuvens.push(K)}let v=!0,J=0;rt(he=>{if(!v||vi!==a)return!1;J+=he;for(let ge of a.nuvens)ge.position.y-=he*7,ge.position.y<X.y-20&&(ge.position.y+=45);let K=new dt().setFromAxisAngle(new w(0,1,0),Math.atan2(-r.x,-r.z)+Math.sin(J*1.3)*.5).multiply(new dt().setFromAxisAngle(new w(0,0,1),Math.sin(J*2.1)*.35)),me=X.clone();me.y+=1+Math.sin(J*2.5)*.15,M.carregado={pos:me.sub(W.clone().applyQuaternion(K)),quat:K}}),await Promise.race([y,e(3.2)]),await e(.15),await ni(i.resposta2||"Pra que fazer isso?! Eu n\xE3o posso pegar atestado, sou pai de fam\xEDlia!",i.audio2),v=!1,Qt("caindo",1),await new Promise(he=>{let K=0;rt(me=>{K+=me;for(let ue of a.nuvens)ue.position.y+=me*(8+K*14);let ge=new dt().setFromAxisAngle(new w(0,1,0),Math.atan2(-r.x,-r.z)).multiply(new dt().setFromAxisAngle(new w(1,0,0),Math.PI/2*Math.min(1,K))),ie=X.clone();if(ie.y+=1-K*K*3,M.carregado={pos:ie.sub(W.clone().applyQuaternion(ge)),quat:ge},K>1.3)return he(),!1})});for(let he of a.nuvens)Je.remove(he);a.nuvens=[],M.planoEvento={cam:o.clone().addScaledVector(r,5.6).addScaledVector(t,.9).setY(o.y+2.1),olha:o.clone().addScaledVector(r,-2).setY(o.y+.7),corte:!0};let $=o.clone().addScaledVector(r,-7).addScaledVector(t,-2.6);$.y=u.y;let G=o.clone().addScaledVector(r,30).addScaledVector(t,-2.6);G.y=u.y,c.corre.timeScale=2.1,l.position.copy($),h.tchau=1,Qt("bizarro",.8),d($,G,6.5).then(()=>{vi===a&&(l.visible=!1)});let ae=o.clone().addScaledVector(r,.6);ae.y=o.y+.2;let D=Math.atan2(r.x,r.z),ee=new dt().setFromAxisAngle(new w(0,1,0),D).multiply(new dt().setFromAxisAngle(new w(1,0,0),Math.PI/2));Ut("flutuar",.1),await new Promise(he=>{let K=0;rt(me=>{K+=me;let ge=Math.min(1,K/.9),ie=ae.clone();if(ie.y+=(1-ge*ge)*14,M.carregado={pos:ie.sub(W.clone().applyQuaternion(ee)),quat:ee},ge>=1)return he(),!1})}),Pr("caindo",.1),Qt("impacto",1.2);for(let he=0;he<14;he++)bu(a,ae,.9);M.yaw=D,M.pos.copy(ae).setY(o.y);let te={pos:ae.clone().sub(W.clone().applyQuaternion(ee)),quat:ee.clone()};M.carregado=te;let P=M.acts.flutuar;P&&(P.time=.35,P.timeScale=0),await e(.8),i.audio3&&(Jg(i.audio3),await e(2.2)),await e(.4);{let he=M.acts.levantando,K=new dt().setFromAxisAngle(new w(0,1,0),D),me=M.pos.clone();he&&(he.timeScale=0,he.time=0,Ut("levantando",.5)),await new Promise(ge=>{let ie=0;rt(ue=>{ie+=ue;let fe=Pi(Math.min(1,ie/.5));if(M.carregado={pos:te.pos.clone().lerp(me,fe),quat:te.quat.clone().slerp(K,fe)},fe>=1)return ge(),!1})}),M.carregado=null,P&&(P.timeScale=1)}if(M.acts.levantando){M.acts.levantando.timeScale=.75;let he=M.acts.levantando,K=he.getClip().duration;await new Promise(me=>{let ge=0;rt(ie=>{if(ge+=ie,he.time>=K-.3||ge>16)return me(),!1})})}else await e(2);Ut("bravo",.3),await e(.4),i.resposta3&&(Di.textContent="",await ni(i.resposta3,i.audio4)),await e(.8),i0(),M.planoEvento=null,zu()}var Ys=50,wg=[16726876,16760878,3654655,8118346,11824127,16742959,16740039,3073732,16773194,4881407],s0=new sn(1,20,14),iS=(()=>{let i=new pi(.16,.22,8);return i.rotateX(Math.PI),i.translate(0,-1.06,0),Sr([s0.toNonIndexed(),i.toNonIndexed()])})(),Xe={lista:[],malha:null,linhas:null,voo:!1,alvoN:0,nuvens:[]};Xe.malha=new Bn(iS||s0,new pt({roughness:.22,metalness:.05,transparent:!0,opacity:.9,emissive:16777215,emissiveIntensity:.06}),Ys);Xe.malha.instanceMatrix.setUsage(Ua);Xe.malha.count=0;Xe.malha.frustumCulled=!1;Xe.malha.renderOrder=2;for(let i=0;i<Ys;i++)Xe.malha.setColorAt(i,new He(16777215));Je.add(Xe.malha);{let i=new $t;i.setAttribute("position",new nn(new Float32Array(Ys*2*3+6),3)),Xe.linhas=new ur(i,new Fs({color:16052714,transparent:!0,opacity:.75})),Xe.linhas.frustumCulled=!1,Je.add(Xe.linhas)}var wf=()=>zo||Jt.modoTeste,r0=i=>Math.max(.062,Math.min(.15,.15*Math.pow(8/(8+i),.35))),Zd=new Map;function sS(i){if(Zd.has(i))return Zd.get(i);let e=Math.PI*(3-Math.sqrt(5)),t=[];for(let n=0;n<i;n++){let s=(n+.5)/i,r=1-2*s,o=Math.sqrt(Math.max(0,1-r*r)),a=n*e,l=Math.cbrt(n*.618034%1*.85+.15);t.push(new w(Math.cos(a)*o*l,r*l*1.05,Math.sin(a)*o*l))}return Zd.set(i,t),t}function uf(i=!0){let e=new He(wg[(Xe.lista.length*7+Math.floor(Math.random()*3))%wg.length]),t={cor:e,s:i?0:1,fase:Math.random()*6.28,rel:null,vel:new w,pos:new w};return Xe.malha.setColorAt(Xe.lista.length,e),Xe.malha.instanceColor.needsUpdate=!0,Xe.lista.push(t),i&&wf()&&lS(),t}function nc(i=!1){let e=Xe.lista.pop();e&&(i&&(cS(e.pos,e.cor,r0(Xe.lista.length+1)),wf()&&uS()),Xe.malha.count=Xe.lista.length)}var wu=null;function Tf(i,e){i=Math.max(0,Math.min(Ys,i|0)),Xe.alvoN=i;try{Jt.modoTeste||(localStorage.setItem("tioBaloes",String(i)),localStorage.setItem("tioBaloesT",String(Date.now())))}catch{}if(Xe.voo){qa(i);return}if(clearTimeout(wu),!e){for(;Xe.lista.length>i;)nc();for(;Xe.lista.length<i;)uf(!1);qa(i);return}for(;Xe.lista.length>i;)nc();qa(Xe.lista.length);let t=()=>{if(!(Xe.voo||Xe.lista.length>=Xe.alvoN)){if(!rS()){wu=setTimeout(t,200);return}uf(!0),qa(Xe.lista.length),wu=setTimeout(t,Xe.alvoN-Xe.lista.length>20?90:180)}};t()}var rS=()=>!Xe.voo&&M.estado!=="evento"&&In.style.display!=="block",o0=()=>!Xe.voo&&Xe.lista.length<Xe.alvoN;async function oS(){let i=performance.now();for(;o0()&&performance.now()-i<6e3;)await new Promise(e=>setTimeout(e,100))}function qa(i){let e=document.getElementById("cont-baloes");e&&(e.textContent=`\u{1F388} ${i}/${Ys}`);let t=document.getElementById("barra-baloes");t&&(t.style.width=100*i/Ys+"%")}var Gs=new w,Tg=new w,Ro=new w,Ar=new w,mu=new w,Co=new w,Ag=new w,Rg=new nt,Cg=new dt,Ig=new w,Pg=new qn,Jd=!1;function aS(i){if(Jt.jogo){Xe.malha&&(Xe.malha.visible=!1),Xe.linhas&&(Xe.linhas.visible=!1);return}let e=Xe.lista.length,t=e>0&&M.obj&&M.obj.visible&&(Xe.voo||M.estado!=="evento");if(Xe.malha.visible=t,Xe.linhas.visible=t,!t){for(let l of Xe.lista)l.rel=null;Jd=!1;return}Ar.set(0,0,1).applyQuaternion(M.obj.quaternion),Ar.y=0,Ar.lengthSq()<1e-4&&Ar.set(0,0,1),Ar.normalize(),(M.peito||M.obj).getWorldPosition(Gs),Gs.addScaledVector(Ar,-.17),Jd&&i>0?(Ro.subVectors(Gs,Tg).divideScalar(i),Ro.y=0,Ro.length()>6&&Ro.setLength(6)):Ro.set(0,0,0),Tg.copy(Gs),Jd=!0,mu.set(-1,0,0).applyQuaternion(on.quaternion),mu.y=0,mu.normalize();let n=r0(e),s=n*1.2*Math.cbrt(e)+n,r=Xe.voo?0:.15+s*.2,o=performance.now()/1e3,a=Xe.linhas.geometry.attributes.position.array;for(let l=0;l<e;l++){let c=Xe.lista[l],u=sS(e)[l];c.s<1&&(c.s=Math.min(1,c.s+i*3.2));let h=c.s<1?1-Math.pow(1-c.s,3)*(1-.25*Math.sin(c.s*9)):1;Co.set(u.x*s,.75+s*1.05+u.y*s,u.z*s).addScaledVector(Ar,-.18).addScaledVector(mu,r).addScaledVector(Ro,-.06),Co.x+=Math.sin(o*.9+c.fase)*n*.25,Co.y+=Math.sin(o*1.3+c.fase*1.7)*n*.2,Co.z+=Math.cos(o*.8+c.fase)*n*.25,c.rel||(c.rel=c.s<1?new w(0,0,0):Co.clone()),Ag.copy(Co).sub(c.rel).multiplyScalar(18*i),c.vel.add(Ag),c.vel.multiplyScalar(Math.exp(-i*5)),c.rel.addScaledVector(c.vel,i*3),c.pos.copy(Gs).add(c.rel),Pg.set(0,0,Math.sin(o+c.fase)*.1),Cg.setFromEuler(Pg),Ig.set(n*h,n*1.18*h,n*h),Rg.compose(c.pos,Cg,Ig),Xe.malha.setMatrixAt(l,Rg);let d=l*6;a[d]=Gs.x,a[d+1]=Gs.y,a[d+2]=Gs.z,a[d+3]=c.pos.x,a[d+4]=c.pos.y-n*1.25*h,a[d+5]=c.pos.z}Xe.malha.count=e,Xe.malha.instanceMatrix.needsUpdate=!0,Xe.linhas.geometry.setDrawRange(0,e*2),Xe.linhas.geometry.attributes.position.needsUpdate=!0}function cS(i,e,t){let n=new gt({color:e,transparent:!0,opacity:1,side:Gt}),s=[],r=new fn(t*.35,t*.22);for(let a=0;a<7;a++){let l=new ye(r,n);l.position.copy(i),Je.add(l),s.push({m:l,v:new w((Math.random()-.5)*5,Math.random()*3,(Math.random()-.5)*5),w:Math.random()*12})}let o=0;rt(a=>{o+=a;for(let l of s)l.v.y-=9*a,l.m.position.addScaledVector(l.v,a),l.m.rotation.x+=l.w*a,l.m.rotation.y+=l.w*.7*a;if(n.opacity=Math.max(0,1-o/.6),o>.6){for(let l of s)Je.remove(l.m);return r.dispose(),n.dispose(),!1}})}function Af(){if(ze=ze||new(window.AudioContext||window.webkitAudioContext),ze.state!=="running")try{ze.resume()}catch{}return ze.state==="running"?ze:null}var Lg=0;function lS(){let i=Af();if(!i)return;let e=Math.max(i.currentTime,Lg);Lg=e+.05;try{let n=i.createBuffer(1,i.sampleRate*.42,i.sampleRate),s=n.getChannelData(0),r=0;for(let m=0;m<s.length;m++)r=r*.6+(Math.random()*2-1)*.4,s[m]=r;let o=i.createBufferSource();o.buffer=n;let a=i.createBiquadFilter();a.type="bandpass",a.Q.value=2.2;let l=380+Math.random()*120;a.frequency.setValueAtTime(l,e),a.frequency.exponentialRampToValueAtTime(l*3.6,e+.42);let c=i.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(.55,e+.08),c.gain.setValueAtTime(.55,e+.42*.7),c.gain.exponentialRampToValueAtTime(1e-4,e+.42),o.connect(a),a.connect(c),c.connect(ui()),o.start(e);let u=i.createOscillator();u.type="triangle";let h=e+.42*.78,d=700+Math.random()*300;u.frequency.setValueAtTime(d,h),u.frequency.linearRampToValueAtTime(d*1.5,h+.09);let f=i.createOscillator();f.frequency.value=38;let p=i.createGain();p.gain.value=60,f.connect(p),p.connect(u.frequency);let x=i.createGain();x.gain.setValueAtTime(1e-4,h),x.gain.exponentialRampToValueAtTime(.16,h+.02),x.gain.exponentialRampToValueAtTime(1e-4,h+.11),u.connect(x),x.connect(ui()),u.start(h),f.start(h),u.stop(h+.13),f.stop(h+.13)}catch{}}function uS(i=1){let e=Af();if(!e)return;let t=e.currentTime;try{let s=e.createBuffer(1,e.sampleRate*.09,e.sampleRate),r=s.getChannelData(0);for(let h=0;h<r.length;h++)r[h]=(Math.random()*2-1)*Math.pow(1-h/r.length,6);let o=e.createBufferSource();o.buffer=s,o.playbackRate.value=.85+Math.random()*.4;let a=e.createBiquadFilter();a.type="highpass",a.frequency.value=700;let l=e.createGain();l.gain.value=1.3*i,o.connect(a),a.connect(l),l.connect(ui()),o.start(t);let c=e.createOscillator();c.type="sine",c.frequency.setValueAtTime(260+Math.random()*80,t),c.frequency.exponentialRampToValueAtTime(70,t+.07);let u=e.createGain();u.gain.setValueAtTime(.9*i,t),u.gain.exponentialRampToValueAtTime(.001,t+.09),c.connect(u),u.connect(ui()),c.start(t),c.stop(t+.1)}catch{}}var tn={el:null,v:0,alvo:0,vel:1};function Ya(i,e=.8){tn.el||(tn.el=new Audio("sons/vento.mp3"),tn.el.loop=!0,tn.el.volume=0),tn.alvo=wf()?i:0,tn.vel=1/Math.max(.1,e),tn.alvo>0&&tn.el.paused&&tn.el.play().catch(()=>{})}setInterval(()=>{if(!tn.el)return;let i=tn.alvo-tn.v,e=.05*tn.vel;tn.v+=Math.abs(i)<e?i:Math.sign(i)*e,tn.el.volume=Math.max(0,Math.min(1,tn.v)),tn.v<=.001&&tn.alvo===0&&!tn.el.paused&&tn.el.pause()},50);async function hS(i){let e=$=>new Promise(G=>{let ae=0;rt(D=>{if(ae+=D,ae>$)return G(),!1})});for(Xe.voo=!0,clearTimeout(wu);Xe.lista.length<Ys;)uf(!1);M.estado="evento",M.cenaLivre=!0,M.balaoCanto=!0,Ut("bravo",.3);let t=M.pos.clone(),n=new w(Math.sin(M.yaw),0,Math.cos(M.yaw)),s=new w(-n.z,0,n.x),r=new w(0,.95,0),o=($,G=0,ae=0)=>new dt().setFromAxisAngle(new w(0,1,0),$).multiply(new dt().setFromEuler(new qn(G,0,ae))),a=M.yaw;M.planoEvento={cam:t.clone().addScaledVector(n,6).addScaledVector(s,1.2).setY(t.y+1.4),olha:t.clone().setY(t.y+2.4),corte:!0,ceu:!0},M.musicaCena="voo",Ya(.7,1),await new Promise($=>{let G=0;rt(ae=>{G+=ae;let D=G>1.6?Math.max(0,Math.sin((G-1.6)*5))*Math.min(.18,(G-1.6)*.08):0,ee=o(a,0,Math.sin(G*6)*.04*Math.min(1,G));if(M.carregado={pos:t.clone().add(r).setY(t.y+r.y+D).sub(r.clone().applyQuaternion(ee)),quat:ee},G>4)return $(),!1})}),Ut(M.acts.debatendo?"debatendo":"flutuar",.25),Qt("subindo",.9),Ya(.35,2);let l=t.clone().add(r),c=yf(),u=t.clone().addScaledVector(n.dot(c.f)>=0?c.f:c.f.clone().negate(),7.5).addScaledVector(c.r,-1.8);Ru(u);let h=new On({map:ci(),color:16777215,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}),d=Xe.nuvens=[],f=l.clone().addScaledVector(n,2).setY(l.y+25);for(let $=0;$<16;$++){let G=new Yn(h);G.position.copy(f).addScaledVector(n,(Math.random()-.3)*60).addScaledVector(s,(Math.random()-.5)*60),G.position.y+=6+Math.random()*14,G.scale.set(9+Math.random()*8,4+Math.random()*3,1),Je.add(G),d.push(G)}let p=l.clone(),x=a;await new Promise($=>{let G=0;rt(ae=>{G+=ae;let D=Math.min(1,G/3.8);p=l.clone(),p.y+=D*D*25,p.addScaledVector(n,D*D*2);let ee=o(x,0,Math.sin(G*4)*.12);if(M.carregado={pos:p.clone().sub(r.clone().applyQuaternion(ee)),quat:ee},M.planoEvento={cam:u.clone().setY(t.y+1.4+D*D*21),olha:p.clone().setY(p.y+1.2),corte:!0},D>=1)return $(),!1})});let m=p.clone(),g=!0,S=0,A=p.clone(),b=null,I=$=>{let G=m.clone().addScaledVector(n,$*2.4).addScaledVector(s,Math.sin($*.45)*7);return G.y+=Math.min(1,$/4)*4+Math.sin($*.9)*.8,G};rt($=>{if(!g)return!1;S+=$;let G=I(S),ae=I(S+.2),D=ae.clone().sub(G);D.y=0,D.normalize(),A.copy(G);let ee=s.clone().multiplyScalar(Math.cos(S*.45)>=0?-1:1),te=G.clone().addScaledVector(D,4.8).addScaledVector(ee,1.4);te.y+=.55,b=b?b.lerp(te,Math.min(1,$*3)):te.clone();let P=b.clone().sub(G);x=qs(x,Math.atan2(P.x,P.z),Math.min(1,$*4));let he=o(x,Math.sin(S*2.2)*.1,Math.sin(S*3.1)*.18);M.carregado={pos:G.clone().sub(r.clone().applyQuaternion(he)),quat:he},M.planoEvento={cam:b.clone(),olha:G.clone().setY(G.y+.75),corte:!0,ceu:!0}}),await e(.6),await ni(i.resposta||"Me desce daqui, pessoal! Pra que tanto bal\xE3o?!",i.audio),await e(.4);let C=.2;for(;Xe.lista.length>1;)nc(!0),await e(C),C=Math.max(.035,C*.93);await e(.35),g=!1;let y=A.clone(),T=o(x);M.carregado={pos:y.clone().sub(r.clone().applyQuaternion(T)),quat:T};let W=new w(Math.sin(x),0,Math.cos(x));M.planoEvento={cam:y.clone().addScaledVector(W,2.4).setY(y.y+.75),olha:y.clone().setY(y.y+.65),corte:!0,ceu:!0},await e(.5),nc(!0),M.musicaCena="silencio",Ya(.08,.3),Ut(M.acts.flutuar?"flutuar":"bravo",.25);let F=!0;rt($=>{if(!F)return!1;let G=performance.now()/1e3,ae=y.clone();ae.y+=Math.sin(G*2.2)*.06;let D=o(x,0,Math.sin(G*1.7)*.05);M.carregado={pos:ae.sub(r.clone().applyQuaternion(D)),quat:D}}),await e(1),await ni(i.ultimas||"Ferrou.",i.audioUltimas),await e(.35),F=!1,Ya(0,.2),Qt("grito",1.1),Qt("caindo",1),Ut(M.acts.debatendo?"debatendo":"flutuar",.1),await new Promise($=>{let G=0;rt(ae=>{G+=ae;for(let te of d)te.position.y+=ae*(8+G*16);let D=o(x,Math.PI/2*Math.min(1,G*1.2)),ee=y.clone();if(ee.y-=G*G*7,M.carregado={pos:ee.sub(r.clone().applyQuaternion(D)),quat:D},M.planoEvento={cam:y.clone().addScaledVector(W,2.6).setY(y.y+1.2),olha:y.clone().setY(y.y-G*G*6),corte:!0,ceu:!0},G>1.1)return $(),!1})});for(let $ of d)Je.remove($);h.dispose();let X=t.clone().addScaledVector(n,.6);X.y=t.y+.2;let k=Math.atan2(n.x,n.z),Q=o(k,Math.PI/2);M.planoEvento={cam:t.clone().addScaledVector(n,5.6).addScaledVector(s,.9).setY(t.y+2.1),olha:t.clone().addScaledVector(n,-2).setY(t.y+.7),corte:!0,ceu:!0},Ut("flutuar",.1),await new Promise($=>{let G=0;rt(ae=>{G+=ae;let D=Math.min(1,G/.8),ee=X.clone();if(ee.y+=(1-D*D)*14,M.carregado={pos:ee.sub(r.clone().applyQuaternion(Q)),quat:Q},D>=1)return $(),!1})}),Pr("caindo",.1),Qt("impacto",1.2),t0(X.clone().setY(t.y),22),M.yaw=k,M.pos.copy(X).setY(t.y);let v={pos:X.clone().sub(r.clone().applyQuaternion(Q)),quat:Q.clone()};M.carregado=v;let J=M.acts.flutuar;J&&(J.time=.35,J.timeScale=0),await e(.9),i.audio3&&(Jg(i.audio3),await e(2.2)),await e(.3);{let $=M.acts.levantando,G=o(k),ae=M.pos.clone();$&&($.timeScale=0,$.time=0,Ut("levantando",.5)),await new Promise(D=>{let ee=0;rt(te=>{ee+=te;let P=Pi(Math.min(1,ee/.5));if(M.carregado={pos:v.pos.clone().lerp(ae,P),quat:v.quat.clone().slerp(G,P)},P>=1)return D(),!1})}),M.carregado=null,J&&(J.timeScale=1)}if(M.acts.levantando){M.acts.levantando.timeScale=.8;let $=M.acts.levantando,G=$.getClip().duration;await new Promise(ae=>{let D=0;rt(ee=>{if(D+=ee,$.time>=G-.3||D>14)return ae(),!1})})}else await e(2);Ut("bravo",.3),M.balaoCanto=!1,await e(.4),i.resposta2&&(Di.textContent="",await ni(i.resposta2,i.audio2)),await e(.6),Rf()}function Rf(){for(Ya(0,.3),(M.musicaCena==="voo"||M.musicaCena==="silencio")&&(M.musicaCena=null);Xe.lista.length;)nc();for(let e of Xe.nuvens||[])Je.remove(e);Xe.nuvens=[],Xe.voo=!1,Xe.alvoN=0,qa(0);try{Jt.modoTeste||localStorage.setItem("tioBaloes","0")}catch{}M.carregado=null,M.cenaLivre=!1,M.balaoCanto=!1,M.obj.visible=!0;let i=M.acts.flutuar;i&&(i.timeScale=1),window.__sock&&window.__sock.connected&&window.__sock.emit("vooFim"),zu()}var Vn=null,$a=!1;function a0(i,e){M.obj.updateMatrixWorld(!0);let t=new w(0,0,1).transformDirection(M.obj.matrixWorld);t.y=0,t.normalize();let n=new w(-t.z,0,t.x),s=e-i.y,r=Math.max(.1,s*.5),o=new pt({color:16110187,roughness:.65}),a=[],l=(c,u,h)=>{let d=new ye(new sn(c,18,14),o);return d.position.copy(u),h&&d.scale.copy(h),d.lookAt(u.clone().add(t)),Je.add(d),a.push(d),d};l(r*1.02,new w(i.x,e-r*.45,i.z).addScaledVector(t,-r*.8),new w(1.2,.9,1)),l(r*1,new w(i.x,i.y-r*.3,i.z).addScaledVector(t,-r*1.25),new w(1.25,1.8,.6));for(let c of[-1,1])l(r*.42,new w(i.x,i.y-r*.05,i.z).addScaledVector(n,c*r*1.2).addScaledVector(t,-r*.6),new w(1,2,1));l(r*.42,new w(i.x,e+r*.02,i.z).addScaledVector(t,r*.1),new w(1.7,.45,.6));for(let c of a)M.cabeca.attach(c);return a}function dS(){if(!Vn)return;let i=Vn.pecas.filter(n=>n.userData.peruca);for(let n of i)n.parent&&n.parent.remove(n),n.geometry.dispose();M.obj.updateMatrixWorld(!0);let e=M.cabeca.getWorldPosition(new w),t=a0(e,e.y+Vn.alturaCabeca);for(let n of t)n.userData.peruca=!0,n.visible=!1;Vn.pecas=Vn.pecas.filter(n=>!n.userData.peruca).concat(t)}function Cf(){if(Vn)return Vn;let i=M.malhas[0];if(!i||!i.material.map)return null;let e=i.material.map.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let g=0;g<r.length;g+=4){let S=r[g],A=r[g+1],b=r[g+2];if(b>S+18&&b>=A+6){let I=Math.min(1.25,Math.max(.35,(S+A+b)/3/70));r[g]=Math.min(255,245*I),r[g+1]=Math.min(255,75*I),r[g+2]=Math.min(255,165*I)}}n.putImageData(s,0,0);let o=new vn(t);o.colorSpace=i.material.map.colorSpace,o.flipY=i.material.map.flipY,o.needsUpdate=!0,M.obj.updateMatrixWorld(!0);let a=null;M.obj.traverse(g=>{!a&&g.isBone&&/Hips$/.test(g.name)&&(a=g)});let l=M.cabeca.getWorldPosition(new w),c=a.getWorldPosition(new w),u=new w,h=l.y+.2,d=.2;for(let g of M.malhas){let S=g.geometry.attributes.position;for(let A=0;A<S.count;A+=3){u.fromBufferAttribute(S,A),g.applyBoneTransform(A,u),u.applyMatrix4(g.matrixWorld),Math.hypot(u.x-l.x,u.z-l.z)<.13&&u.y>l.y&&(h=Math.max(h,u.y));let I=Math.hypot(u.x-c.x,u.z-c.z);Math.abs(u.y-(c.y+.02))<.05&&I<.3&&(d=Math.max(d,I))}}let f=a0(l,h),p={rt:d*1.08,rb:d*1.9,h:.58,rad:28,seg:6},x=new ye(new Ft(p.rt,p.rb,p.h,p.rad,p.seg,!0),new pt({color:16732067,roughness:.45,metalness:.15,side:Gt}));x.position.copy(c),x.position.y-=.22,Je.add(x),a.attach(x),x.userData.sr=p;let m=g=>{let S=null;return M.obj.traverse(A=>{!S&&A.isBone&&g.test(A.name)&&(S=A)}),S};x.userData.pernas=[m(/LeftLeg$/),m(/LeftFoot$/),m(/RightLeg$/),m(/RightFoot$/)].filter(Boolean),rt(()=>{x.visible&&pS(x)});for(let g of f)g.userData.peruca=!0;Vn={rosa:o,azul:i.material.map,pecas:[...f,x],alturaCabeca:h-l.y};for(let g of Vn.pecas)g.visible=!1;return Vn}var fS=new w;function pS(i){let{rt:e,rb:t,h:n,rad:s,seg:r}=i.userData.sr,o=i.geometry.attributes.position;i.updateMatrixWorld(!0);let a=i.userData.pernas.map(u=>i.worldToLocal(u.getWorldPosition(fS.clone()))),l=Math.hypot(n,t-e),c=Math.atan2(t-e,n);for(let u=0;u<=s;u++){let h=u/s*Math.PI*2,d=Math.sin(h),f=Math.cos(h),p=c;for(let x of a){let m=Math.hypot(x.x,x.z);if(m<1e-4)continue;let g=(x.x*d+x.z*f)/m,S=Math.min(1,Math.max(0,(g-.55)/.35));if(S<=0)continue;let A=m-e,b=n/2-x.y;if(b<-.05||Math.hypot(A,b)>l*1.35)continue;let I=Math.atan2(A,Math.max(b,.01))+.22;I>c&&(p=Math.max(p,c+(Math.min(I,2.2)-c)*S))}for(let x=0;x<=r;x++){let m=x/r,g=x*(s+1)+u,S=e+Math.sin(p)*l*m;o.setXYZ(g,S*d,n/2-Math.cos(p)*l*m,S*f)}}o.needsUpdate=!0,i.geometry.computeVertexNormals()}var gu=null;function Du(i,e){if(!gu){let t=new ut,n=new ye(new Ft(.18,1.25,7,32,1,!0),new gt({color:16774084,transparent:!0,opacity:0,blending:Hn,depthWrite:!1,side:Gt,fog:!1}));n.position.y=3.5,t.add(n);let s=new ye(new oi(1.25,32),new gt({color:16774084,transparent:!0,opacity:0,blending:Hn,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.03,t.add(s);let r=new pr(16773580,0,12,.32,.45,1);r.position.set(0,7,0),t.add(r),t.add(r.target),Je.add(t),gu={g:t,cone:n,chao:s,luz:r,k:0,alvo:0},rt(o=>{let a=gu;a.k+=(a.alvo-a.k)*Math.min(1,o*6),a.cone.material.opacity=.28*a.k,a.chao.material.opacity=.35*a.k,a.luz.intensity=60*a.k,a.g.visible=a.k>.01,Dn.toneMappingExposure=1.12-.5*a.k,M.obj&&a.g.position.set(M.pos.x,M.pos.y-.16,M.pos.z)})}gu.alvo=i?1:0}function hf(i){let e=Cf();if(e){for(let t of M.malhas)t.material.map=i?e.rosa:e.azul,t.material.needsUpdate=!0;for(let t of e.pecas)t.visible=i}}function mS(){$a=!1;try{hf(!1),Du(!1)}catch{}Pr("survive",.3),Pr("surviveIntro",.3)}async function gS(i){let e=m=>new Promise(g=>{let S=0;rt(A=>{if(S+=A,S>m)return g(),!1})}),t=(m,g,S)=>new Promise(A=>{let b=0;rt(I=>{b+=I;let C=Math.min(1,b/S);if(M.yaw=m+(g-m)*Pi(C),C>=1)return A(),!1})});M.estado="evento",M.cenaLivre=!0,Ut("bravo",.3);let n=M.yaw,s=new w(Math.sin(n),0,Math.cos(n)),r=M.pos.clone();M.planoEvento={cam:r.clone().addScaledVector(s,4.3).setY(r.y+1.6),olha:r.clone().setY(r.y+1.15),corte:!0},Cf(),Ut("bravo",.01),M.mixer.update(.5),dS(),$a=!0;let o=performance.now(),a=Qt("survive",1.1);for(await t(n,n+Math.PI,.6),hf(!0);performance.now()-o<5100;)await e(.05);Du(!0,r),await t(n+Math.PI,n+Math.PI*2,.6),M.yaw=n;let l=["cancan","silly","salsa","maraschino","salsa2"].filter(m=>M.acts[m]);for(let m=l.length-1;m>0;m--){let g=Math.floor(Math.random()*(m+1));[l[m],l[g]]=[l[g],l[m]]}l.length||l.push("danca1","danca2");let c=m=>{let g=Cu.survive;g&&g.g.gain.setTargetAtTime(g.base/1.1*m,ze.currentTime,.15)};c(.85);let u=o+24e3,h=0,d=()=>{Ut(l[h++%l.length],.35)};d();let f=performance.now()+4200,p=!0;rt(()=>{if(!$a||!p)return!1;performance.now()>f&&(d(),f=performance.now()+4200)}),await e(.5),c(.45),await ni(i.resposta,i.audio),c(.85),await e(1.2),i.resposta2&&(Di.textContent="",c(.45),await ni(i.resposta2,i.audio2),c(.85)),c(1.1);let x=Math.max(u+4e3,performance.now()+6e3);for(;performance.now()<x;)await e(.1);p=!1,await e(.3),Ut("bravo",.3),await t(n,n+Math.PI,.5),hf(!1),Du(!1),await t(n+Math.PI,n+Math.PI*2,.5),M.yaw=n,Pr("survive",1),$a=!1,Ut("bravo",.3),i.resposta3&&(Di.textContent="",await e(.6),await ni(i.resposta3,i.audio4)),M.cenaLivre=!1,M.planoEvento=null,zu()}var Kd=["sons/trilha2.mp3","sons/trilha1.mp3"],$d=Math.max(0,Math.min(1,parseFloat(Li.get("musica")??"0.35"))),Zt={el:null,i:Math.random()<.5?0:1,vol:0,tocando:!1};function c0(){Zt.el||(Zt.el=new Audio,Zt.el.preload="auto",Zt.el.onended=()=>{Zt.i=(Zt.i+1)%Kd.length,Zt.el.src=Kd[Zt.i],Zt.el.play().catch(()=>{Zt.tocando=!1})},Zt.el.src=Kd[Zt.i],Zt.el.volume=0),Zt.el.play().then(()=>{Zt.tocando=!0}).catch(()=>{Zt.tocando=!1})}setInterval(()=>{if($d<=0)return;let i=sc&&zo;if(i&&!Zt.tocando&&c0(),!Zt.el)return;let e=!i||$a||M.musicaCena?0:M.falando||window.__gritando>performance.now()?$d*(Jt.jogo?.2:.4):$d;Zt.vol+=(e-Zt.vol)*.25,Zt.el.volume=Math.max(0,Math.min(1,Zt.vol)),M.musicaCena&&M.estado!=="evento"&&!window.__cenaJogo?(Zt.foraCena=(Zt.foraCena||0)+1)>30&&(M.musicaCena=null,Zt.foraCena=0):Zt.foraCena=0;for(let t of l0){let n=i&&M.musicaCena===t.nome;if(n&&!t.ligada&&(t.ligada=!0,t.el||(t.el=new Audio(t.url),t.el.loop=!0,t.el.volume=0),t.doComeco&&(t.el.currentTime=0),t.el.play().catch(()=>{})),!n&&t.ligada&&(t.ligada=!1),!t.el)continue;let s=n?M.falando?t.vol*t.naFala:t.vol:0;t.v+=(s-t.v)*.2,t.el.volume=Math.max(0,Math.min(1,t.v)),!n&&t.v<.01&&!t.el.paused&&t.el.pause()}},100);var l0=[{nome:"patrao",url:"sons/patrao_musica.mp3",vol:.85,naFala:.65,doComeco:!1,v:0},{nome:"tensao",url:"sons/tensao.mp3",vol:.55,naFala:.7,doComeco:!0,v:0},{nome:"cafe",url:"sons/cafe.mp3",vol:.9,naFala:.55,doComeco:!0,v:0},{nome:"acao",url:"sons/acao_touro.mp3",vol:.3,naFala:.6,doComeco:!0,v:0},{nome:"voo",url:"sons/balao_magico.mp3",vol:.55,naFala:.5,doComeco:!0,v:0}];setTimeout(()=>{let i=l0.find(e=>e.nome==="voo");i.el||(i.el=new Audio(i.url),i.el.preload="auto",i.el.loop=!0,i.el.volume=0,i.el.load()),tn.el||(tn.el=new Audio("sons/vento.mp3"),tn.el.loop=!0,tn.el.volume=0,tn.el.preload="auto",tn.el.load())},8e3);document.addEventListener("pointerdown",()=>{!Zt.tocando&&Zt.el&&c0()});function df(){let i=M.caminhao;if(!i)return;M.caminhao=null;let{cam:e,f:t}=i,n=0,s=0;rt(r=>{n+=r,s=Math.min(12,s+r*4.5),e.position.addScaledVector(t,s*r);for(let o of e.userData.rodas)o.rotation.x+=s*r/.48;if(n>7){Je.remove(e);for(let[o,a,l,c]of Bu)ws.set(o,a,l,c);return ws.commit(),!1}})}var Dg=null,Kt=[],Ir=[],Xa=null;function xS(){(!Xa||Math.hypot(M.pos.x-Xa.x,M.pos.z-Xa.z)>.25)&&(Xa={x:M.pos.x,z:M.pos.z},Ir.unshift(Xa),Ir.length>160&&Ir.pop())}function u0(i){let e=Math.hypot(M.pos.x-(Ir[0]?.x??M.pos.x),M.pos.z-(Ir[0]?.z??M.pos.z)),t={x:M.pos.x,z:M.pos.z};for(let s=0;s<Ir.length;s++){let r=Ir[s],o=Math.hypot(r.x-t.x,r.z-t.z);if(e+o>=i&&o>0){let a=(i-e)/o;return{x:t.x+(r.x-t.x)*a,z:t.z+(r.z-t.z)*a,dx:(t.x-r.x)/o,dz:(t.z-r.z)/o}}e+=o,t=r}let n=M.yaw;return{x:M.pos.x-Math.sin(n)*i,z:M.pos.z-Math.cos(n)*i,dx:Math.sin(n),dz:Math.cos(n)}}function _S(i){let e=0;for(let t of i)e=e*31+t.charCodeAt(0)>>>0;return e}function h0(i){if(!Ln||!Ln.length)return null;let e=_S(i.nome),t=new Set(Kt.map(m=>m.k)),n=(e+(i.troca||0))%Ln.length;for(let m=0;m<Ln.length&&t.has(n);m++)n=(n+1)%Ln.length;let s=Ln[n],r=ku(s),o=new ut;o.add(r.inner);let a=new ye(new oi(.42,16),new gt({map:ci(),color:0,transparent:!0,opacity:.35,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.18,o.add(a);let l=gf(.44*s.alt/1.75);l.position.set(0,.22*s.alt/1.75,-.12),l.visible=!1,o.add(l),Je.add(o);let c=document.createElement("div");c.className="morador";let u=document.createElement("img");u.alt="",u.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>");let h=document.createElement("span");h.textContent="@"+(i.arroba||i.nome).slice(0,18),u.onerror=()=>{u.onerror=null,u.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>")},c.append(h),document.getElementById("palco").appendChild(c);let d=d0(i.foto,i.nome);Je.add(d);let f=null;r.inner.traverse(m=>{!f&&/^bip[_\s]?Head\d*_\d+$/i.test(m.name)&&(f=m)}),f||r.inner.traverse(m=>{!f&&m.isBone&&/head/i.test(m.name)&&!/nub|top|end/i.test(m.name)&&(f=m)}),f&&f.scale.setScalar(.001);let p=document.createElement("div");p.className="fala-morador",document.getElementById("palco").appendChild(p);let x=u0(8+Kt.length*1.2);return{nome:i.nome,foto:i.foto||"",arroba:i.arroba||"",troca:i.troca||0,ossos:Pf(r.inner),palma:0,k:n,obj:o,mixer:r.mixer,acts:r.acts,act:r.acts.andar,vel:(M.passo||1.5)*s.alt/1.78,pos:new w(x.x,.16,x.z),yaw:Math.atan2(x.dx,x.dz),rotulo:c,cab:d,osCab:f,fala:p,caixote:l,alt:s.alt,estado:"andar",resto:0}}function If(i,e){let t=Kt.find(o=>o.nome===i);if(!t||t.estado==="acao")return;let n=e==="danca"?"danca1":e,s=t.acts[n],r=Ou[e];if(!(!s||!r)){t.estado="acao",t.resto=r.dur,t.acaoAtual=e;for(let[o,a]of Object.entries(t.acts))o!==n&&a.isRunning()&&a.fadeOut(.35);s.reset().setEffectiveWeight(1).fadeIn(.35).play(),s.timeScale=1,t.caixote.visible=e==="sentar"}}function Nu(i,e){let t=Kt.find(n=>n.nome===i);!t||!e||(t.fala.textContent=e.length>70?e.slice(0,68)+"\u2026":e,t.fala.classList.add("mostra"),t.falaAte=performance.now()+Math.max(5e3,e.length*90))}function Gu(i,e){let t=Kt.findIndex(r=>r.nome===i);if(t<0||!Ln)return;let n=Kt[t],s=h0({nome:i,foto:n.foto,arroba:n.arroba,troca:e??n.troca+1});s&&(s.pos.copy(n.pos),s.yaw=n.yaw,n.falaAte&&(s.fala.textContent=n.fala.textContent,s.falaAte=n.falaAte),Kt[t]=s,f0(n))}function d0(i,e){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=new vn(t);s.colorSpace=Lt;let r=a=>{if(n.clearRect(0,0,256,256),n.fillStyle="#1b1b1b",n.beginPath(),n.arc(128,128,127,0,Math.PI*2),n.fill(),n.fillStyle="#f97316",n.beginPath(),n.arc(128,128,120,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(128,128,106,0,Math.PI*2),n.clip(),a){let l=Math.min(a.width,a.height);n.drawImage(a,(a.width-l)/2,(a.height-l)/2,l,l,22,22,212,212)}else n.fillStyle="#0f5132",n.fillRect(0,0,256,256),n.fillStyle="#fff",n.font="bold 120px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((e||"?")[0].toUpperCase(),128,136);n.restore(),s.needsUpdate=!0};if(r(null),i){let a=new Image;a.crossOrigin="anonymous",a.onload=()=>r(a),a.src=/^https?:/.test(i)?"foto?u="+encodeURIComponent(i):i}let o=new Yn(new On({map:s,alphaTest:.5,depthTest:!0,depthWrite:!0}));return o.scale.set(.44,.44,1),o.renderOrder=1,o}function f0(i){Je.remove(i.obj),i.rotulo.classList.add("sai"),setTimeout(()=>i.rotulo.remove(),600),i.fala.remove(),Je.remove(i.cab),i.cab.material.map.dispose(),i.cab.material.dispose(),i.obj.traverse(e=>{e.isMesh&&(e.material.map?.dispose(),e.material.dispose())})}var Tu=null;function Vo(i){if(!Ln){Tu=i;return}let e=new Set(i.map(t=>t.nome));for(let t=Kt.length-1;t>=0;t--)e.has(Kt[t].nome)||(f0(Kt[t]),Kt.splice(t,1));for(let t of i){let n=Kt.find(s=>s.nome===t.nome);n&&(t.troca||0)!==n.troca&&Gu(t.nome,t.troca||0)}for(let t of i)if(!Kt.some(n=>n.nome===t.nome)){let n=h0(t);n&&Kt.push(n)}Kt.sort((t,n)=>i.findIndex(s=>s.nome===t.nome)-i.findIndex(s=>s.nome===n.nome))}var Ii=new w,Uu=!1;function yS(i,e){let t=[-.85,.85,-1.7,1.7,0],n=[-.425,.425,-1.275,1.275];return i<5?[2.1,t[i]]:i<9?[3.15,n[i-5]]:[4.2,0]}function Pf(i){let e={};return i.traverse(t=>{let n=t.isBone&&/bip_?([LR])_?(UpperArm|Forearm|Hand)/i.exec(t.name);n&&!e[n[1].toUpperCase()+n[2].toLowerCase()]&&(e[n[1].toUpperCase()+n[2].toLowerCase()]=t)}),e.Lupperarm&&e.Lforearm&&e.Lhand&&e.Rupperarm&&e.Rforearm&&e.Rhand?e:null}var it={S:new w,E:new w,H:new w,T:new w,E2:new w,C:new w,q:new dt,qw:new dt,qp:new dt,a:new w,b:new w,d:new w,p:new w};function ic(i,e,t){it.a.copy(e).normalize(),it.b.copy(t).normalize(),it.q.setFromUnitVectors(it.a,it.b),i.getWorldQuaternion(it.qw),it.qw.premultiply(it.q),i.parent.getWorldQuaternion(it.qp),i.quaternion.copy(it.qp.invert().multiply(it.qw)),i.updateMatrixWorld(!0)}function Bo([i,e,t],n,s){if(!i||!e||!t)return;let r=i.getWorldPosition(new w),o=e.getWorldPosition(new w),a=t.getWorldPosition(new w),l=r.distanceTo(o),c=o.distanceTo(a),u=n.clone().sub(r),h=Math.min(u.length(),(l+c)*.995);u.normalize();let d=(l*l-c*c+h*h)/(2*h),f=Math.sqrt(Math.max(0,l*l-d*d)),p=new w(0,-1,0).addScaledVector(s,.7);p.addScaledVector(u,-p.dot(u)).normalize();let x=r.clone().addScaledVector(u,d).addScaledVector(p,f);ic(i,o.clone().sub(r),x.clone().sub(r)),e.getWorldPosition(o),t.getWorldPosition(a),ic(e,a.clone().sub(o),r.clone().addScaledVector(u,h).sub(o))}function vS(i,e,t){let n=i.ossos,s=i.alt/1.75,r=new w(Math.sin(i.yaw),0,Math.cos(i.yaw)),o=n.Lupperarm.getWorldPosition(new w),a=n.Rupperarm.getWorldPosition(new w);it.C.copy(o).add(a).multiplyScalar(.5);let l=.5+.5*Math.sin(t*Math.PI*2*2.3);for(let c of["L","R"]){let u=n[c+"upperarm"],h=n[c+"forearm"],d=n[c+"hand"];u.getWorldPosition(it.S),h.getWorldPosition(it.E),d.getWorldPosition(it.H);let f=it.S.distanceTo(it.E),p=it.E.distanceTo(it.H),x=it.d.copy(it.S).sub(it.C);x.y=0,x.normalize(),it.T.copy(it.C).addScaledVector(r,.3*s).addScaledVector(x,(.035+.13*l)*s),it.T.y-=.1*s,it.T.lerpVectors(it.H,it.T,e);let m=it.a.copy(it.T).sub(it.S),g=Math.min(m.length(),(f+p)*.995);m.normalize();let S=(f*f-p*p+g*g)/(2*g),A=Math.sqrt(Math.max(0,f*f-S*S));it.p.set(0,-1,0).addScaledVector(x,.6),it.p.addScaledVector(m,-it.p.dot(m)).normalize(),it.E2.copy(it.S).addScaledVector(m,S).addScaledVector(it.p,A),it.E2.lerpVectors(it.E,it.E2,e),ic(u,it.b.copy(it.E).sub(it.S),it.d.copy(it.E2).sub(it.S)),h.getWorldPosition(it.E),d.getWorldPosition(it.H),ic(h,it.b.copy(it.H).sub(it.E),it.d.copy(it.T).sub(it.E))}}var Io=null;function MS(i){if(M.obj){let l=M.pos.clone();l.y+=.1,l.project(on);let c=M.pos.clone();c.y+=1.95,c.project(on);let u=M.pos.distanceTo(on.position),h=.42/Math.max(.5,u)/Math.tan(on.fov*Math.PI/360)*kn/2,d=(l.x*.5+.5)*Tn;Io={x0:d-h,x1:d+h,y0:(-c.y*.5+.5)*kn,y1:(-l.y*.5+.5)*kn}}if(Tu&&Ln){let l=Tu;Tu=null,Vo(l)}let e=Kt.length;if(!e)return;let t=M.estado!=="andar";for(let l=0;l<e;l++){let c=Kt[e-1-l],[u,h]=yS(l,e),d=u0(u),f=d.dz,p=-d.dx,x=d.x+f*h,m=d.z+p*h,g=x-c.pos.x,S=m-c.pos.z,A=Math.hypot(g,S),b=t&&A<.6||tt&&tt.estado.fase==="moto"?0:Math.min(c.vel*(A>2?1.6:1),A/Math.max(i,.001)*.9);if(c.estado==="acao"&&(b=0,(c.resto-=i)<=0)){c.estado="andar";let W=c.acts[c.acaoAtual==="danca"?"danca1":c.acaoAtual];W&&W.fadeOut(.45),c.act.reset().setEffectiveWeight(1).fadeIn(.45).play(),setTimeout(()=>{c.caixote.visible=!1},450)}A>.02&&(c.pos.x+=g/A*b*i,c.pos.z+=S/A*b*i);let I=c.estado==="acao"?c.yaw:b>.15?Math.atan2(g,S):Math.atan2(M.pos.x-c.pos.x,M.pos.z-c.pos.z);c.yaw=qs(c.yaw,I,Math.min(1,i*5)),c.estado==="andar"&&(c.act.timeScale=Math.min(1.6,b/c.vel)),c.mixer.update(i),c.obj.position.copy(c.pos),c.obj.rotation.y=c.yaw;let C=(Uu||M.estado==="acao")&&c.estado!=="acao"&&b<.2;c.palma=Math.max(0,Math.min(1,c.palma+(C?i*3:-i*4))),c.palma>0&&c.ossos&&(c.obj.updateMatrixWorld(!0),vS(c,c.palma,performance.now()/1e3+c.k*.37));let y=Math.hypot(c.pos.x-on.position.x,c.pos.z-on.position.z)<1.6;c.obj.visible=!y,c.osCab?(c.obj.updateMatrixWorld(!0),c.osCab.getWorldPosition(Ii),Ii.y+=.1*c.alt/1.75):(Ii.copy(c.pos),Ii.y+=c.alt-.1);let T=Ii.distanceTo(on.position);if(Ii.project(on),c._vis=!y&&Ii.z<1&&Math.abs(Ii.x)<1.15&&Math.abs(Ii.y)<1.15,c._vis){c._dc=T,c._esc=Math.max(.55,Math.min(1,6/T)),c._hx=(Ii.x*.5+.5)*Tn,c._hy=(-Ii.y*.5+.5)*kn;let W=Tn*.105*c._esc;c._x=c._hx,c._y=c._hy-W/2-3;let F=M.pos.distanceTo(on.position);c._atras=Io&&T>F&&c._hx>Io.x0&&c._hx<Io.x1&&c._hy>Io.y0&&c._hy<Io.y1}}for(let l of Kt)l.osCab?(l.osCab.getWorldPosition(l.cab.position),l.cab.position.y+=.1*l.alt/1.75):(l.cab.position.copy(l.pos),l.cab.position.y+=l.alt-.1),l.cab.visible=l.obj.visible!==!1;let n=Kt.filter(l=>l._vis).sort((l,c)=>l._dc-c._dc),s=[],r=null;if(n.length&&In.style.display==="block"){let l=_u.getBoundingClientRect(),c=In.getBoundingClientRect();r={x0:c.left-l.left-4,x1:c.right-l.left+4,y0:c.top-l.top-4,y1:c.bottom-l.top+4}}let o=(l,c,u,h)=>r&&l+u/2>r.x0&&l-u/2<r.x1&&c>r.y0&&c-h<r.y1,a=(l,c,u,h)=>{if(!o(l,c,u,h))return[l,c];let d=r.x0-u/2,f=r.x1+u/2,p=d>=u/2+2,x=f<=Tn-u/2-2;return p&&(!x||l-d<f-l)?[d,c]:x?[f,c]:[l,r.y1+h+2]};for(let l of Kt)l._vis||(l.rotulo.style.display="none",l.fala.style.display="none");for(let l of n){l.rotulo.style.display!=="flex"&&(l.rotulo.style.display="flex",l.rotW=l.rotulo.offsetWidth,l.rotH=l.rotulo.offsetHeight);let c=Math.max(.75,l._esc),u=l.rotW*c,h=l.rotH*c,d=Math.max(u/2+2,Math.min(Tn-u/2-2,l._x)),f=l._y;for(let p=0;p<12;p++){[d,f]=a(d,f,u,h);let x=s.find(m=>Math.abs(m.x-d)<(m.w+u)/2+3&&Math.abs(m.y-m.h/2-(f-h/2))<(m.h+h)/2+2);if(!x)break;f=x.y-x.h-3}if(s.push({x:d,y:f,w:u,h}),l.rotulo.style.zIndex=String(100-Math.round(l._dc)),l.rotulo.style.transform=`translate(${Math.round(d)}px, ${Math.round(f)}px) translate(-50%, -100%) scale(${c.toFixed(2)})`,l.falaAte&&performance.now()<l.falaAte){l.fala.style.display!=="block"&&(l.fala.style.display="block",l.falaW=l.fala.offsetWidth,l.falaH=l.fala.offsetHeight);let p=f-h-6,x=Math.max(l.falaW/2+4,Math.min(Tn-l.falaW/2-4,d)),m=Math.max(l.falaH+4,p);[x,m]=a(x,m,l.falaW,l.falaH),x=Math.max(l.falaW/2+4,Math.min(Tn-l.falaW/2-4,x)),l.fala.style.zIndex=String(200-Math.round(l._dc)),l.fala.style.transform=`translate(${Math.round(x-l.falaW/2)}px, ${Math.round(m-l.falaH)}px)`}else l.fala.style.display!=="none"&&(l.fala.style.display="none",l.falaAte=0)}}var ff=!1;function ES(){if(!(ff||!sc||!Ln||!Iu||!Vu||!tc)){ff=!0;try{let i=performance.now();Du(!1);try{Cf()}catch(n){an("roupa diva: "+n.message)}let e=new ut;if(Vn)for(let n of Vn.pecas)n.visible=!0;let t=n=>{n&&(n.parent&&n.parent.remove(n),e.add(n))};if(t(Mf()),t(Sf()),t(vf()),tc){let n=n0();t(n)}for(let n of Ln)t(ku(n).inner);if(Ts=Ts||Ef(),t(new ye(new fn(.3,.36),new gt({map:Ts,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}))),t(new ye(new sn(.05,8,6),new gt({color:16250607}))),t(new ye(new oi(.42,16),new gt({map:ci(),color:0,transparent:!0,opacity:.35,depthWrite:!1}))),t(gf(.44)),t(new Yn(new On({map:ci(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}))),t(new Yn(new On({map:ci(),color:11901558,transparent:!0,opacity:.6,depthWrite:!1}))),e.position.copy(on.position),Je.add(e),e.updateMatrixWorld(!0),Dn.compile(e,on,Je),e.traverse(n=>{let s=n.material?Array.isArray(n.material)?n.material:[n.material]:[];for(let r of s)r.map&&Dn.initTexture(r.map)}),Je.remove(e),Vn){Dn.compile(Je,on);for(let n of Vn.pecas)n.visible=!1;Vn.rosa&&Dn.initTexture(Vn.rosa)}console.log("eventos pr\xE9-carregados em",Math.round(performance.now()-i),"ms")}catch(i){an("pr\xE9-carga falhou: "+i.message)}}}var SS=setInterval(()=>{ES(),ff&&clearInterval(SS)},1500);window.__criaPatrao=()=>vf();window.__turma=Vo;window.__mAcao=If;window.__mFala=Nu;window.__mTroca=Gu;window.__touro=()=>Ss({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"});window.__diva=()=>Ss({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",resposta3:"Joao, nunca mais me faz passar uma humilha\xE7\xE3o dessas, viu?",tipo:"presente",evento:"diva"});window.__palmas=i=>{Uu=i};window.__suja=i=>{for(let e=0;e<i;e++)Lu()};window.__manchas=$i;window.__cabOk=()=>Kt.map(i=>[i.k,i.osCab?i.osCab.name:null]);window.__naEsquina=()=>e0();window.__offs=()=>{let i=t=>{let n=((t-jt(0))%It+It)%It;return Math.abs(n<It/2?n:n-It)},e=t=>{let n=i(t.x),s=i(t.z);return+(n<9&&(s>=9||n<s)?n:s).toFixed(2)};return{tio:e(M.pos),turma:Kt.map(t=>e(t.pos))}};window.__evento=(i,e=1)=>Hu({qtd:e,nome:"teste",foto:"",pergunta:"",presenteImg:{garca:"img/coracao.png",patrao:"img/dino.png",touro:"img/capivara.png",diva:"img/caracol.png"}[i]||"img/coracao.png",resposta:i==="patrao"?"N\xE3o acredito que voc\xEA chamou meu patr\xE3o!":"Ah, como voc\xEA faz uma coisa dessas?",resposta2:i==="patrao"?"Me solta! Me solta! Eu n\xE3o quero trabalhar!":null,resposta3:i==="patrao"?"Olha meu olho roxo! Hoje \xE9 minha folga!":null,briga:i==="patrao"?"Toma essa pra aprender que hoje \xE9 meu dia de folga!":null,tipo:"presente",evento:i});var bS=new ba,Rr={n:0,t:0},Ww=performance.now()+9e4;function p0(){requestAnimationFrame(p0);let i=Math.min(bS.getDelta(),.05),e=performance.now();if(sc){if(M.estado==="andar"&&tt)tt.mover(i);else if(M.estado==="andar"){let o=M.walker;for(;o.pts.length<4;)Mi(o);let a=o.pts[0],l=a.x-M.pos.x,c=a.y-M.pos.z;Math.hypot(l,c)<.7&&o.pts.shift();let d=Math.atan2(l,c)-M.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),M.yaw+=Math.sign(d)*Math.min(Math.abs(d),2.2*i);let f=M.passo||1.5,p=f*(1-Math.min(.5,Math.abs(d)/2));M.pos.x+=Math.sin(M.yaw)*p*i,M.pos.z+=Math.cos(M.yaw)*p*i,M.acts.andar.timeScale=p/f}else M.estado==="acao"&&(M.restoAcao-=i)<=0&&(M.estado="andar",Ut("andar",M.acaoAtual==="sentar"?.7:.5),bs&&bs.visible&&setTimeout(()=>{(M.estado!=="acao"||M.acaoAtual!=="sentar")&&(bs.visible=!1)},650));M.carregado?(M.obj.position.copy(M.carregado.pos),M.obj.quaternion.copy(M.carregado.quat)):(M.obj.position.copy(M.pos),M.obj.rotation.set(0,M.yaw,0)),M.cabeca&&M.cabBase&&M.cabeca.quaternion.copy(M.cabBase),M.mixer.update(i),$E(),M.cabeca&&((M.cabBase=M.cabBase||new dt).copy(M.cabeca.quaternion),M.falando&&(M.cabeca.rotateX(Math.sin(e/160)*.05),M.cabeca.rotateY(Math.sin(e/410)*.06))),M.estado==="andar"&&xS(),zE(i),M.carregado&&(M.obj.position.copy(M.carregado.pos),M.obj.quaternion.copy(M.carregado.quat)),MS(i),aS(i),PE(i),DE(i),tf.atualizaSemaforos(e/1e3);for(let o=0;o<nf.length;o++){let a=nf[o],l=a.w;for(;l.pts.length<4;)Mi(l);let c=l.pts[0],u=c.x-a.x,h=c.y-a.z;Math.hypot(u,h)<1.2&&l.pts.shift();let p=Math.atan2(u,h)-a.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),a.yaw+=Math.sign(p)*Math.min(Math.abs(p),1.6*i);let m=Math.hypot(M.pos.x-(a.x+Math.sin(a.yaw)*4),M.pos.z-(a.z+Math.cos(a.yaw)*4))<4.5;if(!m){let S=a.x+Math.sin(a.yaw)*4,A=a.z+Math.cos(a.yaw)*4;for(let b of Qa)if(Math.abs(b.pos.x-S)<2.5&&Math.abs(b.pos.z-A)<2.5){m=!0;break}}let g=m?0:a.v*(1-Math.min(.6,Math.abs(p)));if(a.x+=Math.sin(a.yaw)*g*i,a.z+=Math.cos(a.yaw)*g*i,Math.hypot(a.x-M.pos.x,a.z-M.pos.z)>90){let[S,A]=kg();a.w=Fu(1.25,S,A),a.w.d=mf[Math.floor(We()*4)],Mi(a.w,!1),Mi(a.w);let b=a.w.pts.shift();a.x=b.x,a.z=b.y}if((M.caminhao||M.cenaLivre)&&Math.hypot(a.x-M.pos.x,a.z-M.pos.z)<50){ws.set(Ho+o,999,999,0);continue}ws.set(Ho+o,a.x,a.z,a.yaw-Math.PI/2)}ws.commit();for(let o=0;o<rc;o++){let a=tf.steam[o/Wg|0],l=sf[o]+=i;l>4&&(l=sf[o]-=4);let c=l/4,u=.22*Math.sin(Math.PI*c);vu[o*3]=a.x+Math.sin(l*1.3)*.4*c,vu[o*3+1]=.3+c*3.2,vu[o*3+2]=a.z+Math.cos(l)*.3*c,Mu[o*3]=u,Mu[o*3+1]=u*.97,Mu[o*3+2]=u*.94}ec.attributes.position.needsUpdate=!0,ec.attributes.color.needsUpdate=!0;let t="frente",[n,s]=qg(t),r=1-Math.exp(-i*(tt&&M.estado!=="evento"?5:1.8));(af||M.planoEvento&&M.planoEvento.corte)&&M.planoEvento&&(M.planoEvento.corte&&(M.planoEvento.corte=!1),af=!1,Lo.copy(n),Eu.copy(s)),Lo.lerp(n,r),M.planoEvento&&M.planoEvento.ceu||Ru(Lo),Eu.lerp(s,1-Math.exp(-i*4)),on.position.copy(Lo),on.lookAt(Eu),ja.position.copy(Lo),ja.position.y+=2.5,ja.target.position.copy(M.pos)}if(M.boca){let t=0;if(M.falando)if(Ka&&!yi.paused){Ka.getByteTimeDomainData(fu);let n=0;for(let s=0;s<fu.length;s++){let r=(fu[s]-128)/128;n+=r*r}t=Math.min(1,Math.sqrt(n/fu.length)*5.5)}else t=Math.max(0,Math.sin(e/95)*.5+Math.sin(e/57)*.35+.25);M.bocaK=(M.bocaK||0)+(t-(M.bocaK||0))*Math.min(1,i*(t>(M.bocaK||0)?28:16)),M.boca.uni.uAbre.value=M.bocaK*.033}if(Dn.render(Je,on),tt&&tt.depoisRender(Dn),rf(),Rr.n++,Rr.t+=i,Rr.t>2){let t=Rr.n/Rr.t;Rr.n=0,Rr.t=0;let n=t<48?Math.max(.55,Ws-.1):t>58&&Ws<1?Math.min(1,Ws+.05):Ws;n!==Ws&&(Ws=n,Dn.setPixelRatio(Ws))}}p0();window.__info=()=>Dn.info.render;window.__dancar=AE;window.__acao=Uo;window.__tio=M;window.__cam=on;window.__npcs=Qa;var Po=document.getElementById("seguiu"),Au=[],pf=!1;function m0(i){Au.length>=6&&Au.pop(),Au.push(i),pf||g0()}function g0(){let i=Au.shift();if(!i){pf=!1;return}pf=!0;let e=(i.nome||"?")[0].toUpperCase();Po.querySelector("img").src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#c2410c"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+e+"</text></svg>"),Po.querySelector("span").textContent="@"+(i.nome||"").slice(0,22)+" seguiu o criador",Po.classList.remove("mostra"),Po.offsetWidth,Po.classList.add("mostra");let t=document.getElementById("palco"),n=["#f43f5e","#22c55e","#3b82f6","#fbbf24","#a855f7","#fff"];for(let s=0;s<26;s++){let r=document.createElement("div");r.className="confete",r.style.left=30+Math.random()*40+"%",r.style.top="calc(var(--u) * "+(14+Math.random()*5).toFixed(1)+")",r.style.background=n[s%n.length],r.style.setProperty("--dx","calc(var(--u) * "+((Math.random()-.5)*30).toFixed(1)+")"),r.style.setProperty("--r",((Math.random()-.5)*900).toFixed(0)+"deg"),r.style.animationDelay=(Math.random()*.25).toFixed(2)+"s",t.appendChild(r),setTimeout(()=>r.remove(),2300)}setTimeout(()=>{Po.classList.remove("mostra"),setTimeout(g0,300)},3800)}window.__seguiu=m0;var xu=document.getElementById("status");function Xs(i,e){xu.textContent=i,xu.className=e?"ok":"",xu.style.opacity=1,clearTimeout(Xs.t),e&&(Xs.t=setTimeout(()=>xu.style.opacity=0,6e3))}var Ng=[["maria_lu","Oi tio Julius! De onde o senhor \xE9?","Oi Maria! Sou daqui do bairro mesmo, nascido e criado. Conhe\xE7o cada esquina dessas!"],["joaozinho77","Tio, o senhor t\xE1 indo pra onde?","T\xF4 indo pro trabalho, Jo\xE3o. Homem que \xE9 homem acorda cedo e n\xE3o reclama!"],["bia_santos","Que macac\xE3o bonito","Obrigado, Bia! Macac\xE3o de trabalhador, aguenta tudo e ainda fica elegante."],["carlos.ff","Dan\xE7a a\xED tio!","Dan\xE7ar? Carlos, aqui no bairro todo mundo sabe que eu sou o rei da pista!"],["ana_paula","Boa noite tio, tudo bem?","Boa noite, Ana Paula! Tudo \xF3timo, gra\xE7as a Deus. E por a\xED, tudo em paz?"]],wS=0;function Ug(){let[i,e,t]=Ng[wS++%Ng.length];Hu({nome:i,pergunta:e,resposta:t,tipo:"comentario"})}var Qd=0;function TS(){if(document.getElementById("testes"))return;let i=document.createElement("div");i.id="testes";let e=(n,s)=>{let r=document.createElement("button");r.textContent=n,r.onclick=s,i.appendChild(r)},t=(n,s)=>()=>{if(!(window.__sock&&window.__sock.connected))return s();Xs("Gerando a fala do teste\u2026",!0);let r=!1,o=setTimeout(()=>{r||(r=!0,s())},25e3);window.__sock.emit("testeEvento",n,a=>{if(!r){if(r=!0,clearTimeout(o),!a||a.erro){Xs(a&&a.erro?"Teste: "+a.erro:"Teste falhou, usando vers\xE3o simples",!1),(!a||a.erro!=="espere uns segundos")&&s();return}if(n==="bairro"){let l=Kt.map(c=>({nome:c.nome,foto:c.foto,arroba:c.arroba,troca:c.troca}));for(l.push({nome:a.nome,foto:"",arroba:a.nome});l.length>10;)l.shift();a.turma=l}Ss(a)}})};if(!Jt.jogo){e("\u{1F9A2} Gar\xE7a",t("garca",()=>Ss({nome:"teste_garca",foto:"",pergunta:"",presenteImg:"img/coracao.png",resposta:"Ah, como voc\xEA faz uma coisa dessas? Agora vou gastar sab\xE3o pra limpar essa farda!",tipo:"presente",evento:"garca"}))),e("\u{1F69A} Patr\xE3o",t("patrao",()=>Ss({nome:"teste_patrao",foto:"",pergunta:"",presenteImg:"img/dino.png",resposta:"N\xE3o acredito que voc\xEA chamou meu patr\xE3o! Eu n\xE3o tenho paz!",resposta2:"Hoje \xE9 minha folga! N\xE3o inventem de me colocar pra trabalhar!",tipo:"presente",evento:"patrao"}))),e("\u{1F40C} Peruca e vestido",t("diva",()=>Ss({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",tipo:"presente",evento:"diva"}))),e("\u{1F402} Touro",t("touro",()=>Ss({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"}))),e("\u{1F388} +10 bal\xF5es",()=>{let r=Math.min(Ys-1,Xe.lista.length+10);window.__sock&&window.__sock.connected?window.__sock.emit("testeBaloes",r):Tf(r,!0)}),e("\u{1F388} Voo (50)",t("voo",()=>Ss({nome:"Pedro",foto:"",qtd:50,pergunta:"",presenteImg:"img/rosa.png",resposta:"Me desce daqui, pessoal! Pra que tanto bal\xE3o?! Eu tenho medo de altura!",resposta2:"Ai... chega de bal\xE3o, pessoal. Quem vai pagar meu t\xE1xi?",tipo:"presente",evento:"voo"}))),e("\u{1F439} Entrar no bairro",t("bairro",()=>{Qd++;let r=Kt.map(o=>({nome:o.nome,foto:o.foto,arroba:o.arroba,troca:o.troca}));for(r.push({nome:"morador_"+Qd,foto:"",arroba:"morador_"+Qd});r.length>10;)r.shift();Vo(r)}));let n=()=>Kt[Kt.length-1]?.nome,s=(r,o)=>()=>{let a=n();a&&(Nu(a,r),o&&If(a,o))};e("\u{1F4AC} Morador fala",s("Oi tio, t\xF4 aqui andando com voc\xEA!")),e("\u{1F483} Morador dan\xE7a",s("dan\xE7a a\xED, eu tamb\xE9m vou dan\xE7ar!","danca")),e("\u{1F504} Morador @trocar",()=>{let r=n();r&&(Gu(r),Nu(r,"trocou de personagem \u{1F504}"))}),e("\u{1F44F} Tio agradece",()=>Ss({nome:"teste_rosa",foto:"",qtd:3,pergunta:"",presenteImg:"img/coracao.png",resposta:"Muito obrigado pela rosa! Vou at\xE9 tomar um banho pra comemorar, reaproveitando a toalha!",tipo:"presente",acao:"danca"})),e("\u{1F9F9} Limpar turma",()=>Vo([]))}Jt.jogo&&(e("\u{1F916} Piloto",()=>tt&&tt.piloto(!tt.estado.piloto)),e("\u{1F504} Zerar placar",()=>tt&&tt.controleRemoto({zera:1})),e("\u{1F44B} Tchau",()=>tt&&tt.tchau()),e("\u{1F339} 1 ajudante",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Rose",qtd:1,moedas:1})),e("\u{1F339} x10 ajudantes",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Rose",qtd:10,moedas:1})),e("\u2615 Caf\xE9 (Finger Heart)",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Finger Heart",qtd:1,moedas:5})),e("\u{1F426} Passarada (Slow Motion)",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Slow Motion",qtd:1,moedas:1})),e("\u{1F32A}\uFE0F Ventania (Tiny Dino)",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Tiny Dino",qtd:1,moedas:10})),e("\u{1F6D2} Carrinho (Capivara)",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Capybara",qtd:1,moedas:30})),e("\u{1F69C} Empilhadeira (Chap\xE9u)",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Hat and Mustache",qtd:1,moedas:99})),e("\u{1F389} Festa",()=>tt&&tt.festa&&tt.festa())),document.getElementById("palco").appendChild(i)}function Lf(i){Object.assign(Jt,i);try{localStorage.setItem("tioJulius",JSON.stringify({usuario:Jt.usuario,voz:Jt.voz}))}catch{}if(document.getElementById("inicio").style.display="none",(Jt.modoTeste||!Jt.usuario)&&TS(),Jt.demo||typeof io>"u"){Xs("Modo teste (sem servidor): coment\xE1rios de exemplo",!0),setTimeout(Ug,3e3),setInterval(Ug,16e3);return}let e=io();e.on("connect",()=>{e.emit("iniciar",{usuario:Jt.usuario,voz:Jt.voz,teste:Jt.modoTeste,testeAuto:Li.get("testeauto")==="1",jogo:Jt.jogo})}),e.on("jogoCtrl",n=>{tt&&tt.controleRemoto(n)}),e.on("torcida",n=>{tt&&tt.torcida(n)}),e.on("jogoPresente",n=>{if(tt)try{tt.presente(n)}catch(s){an("presente no jogo: "+s.message)}}),Jt.jogo&&setInterval(()=>{if(tt&&e.connected){let n=tt.estado;e.emit("jogoEstado",{fase:n.fase,nivel:n.nivel,feitos:n.feitos,meta:n.meta,entregas:n.entregas,metaE:n.metaE,carregando:!!n.carregando,piloto:!!n.piloto,ajudantes:tt.ajudantes?tt.ajudantes():0,caes:0})}},5e3),e.on("status",n=>Xs(n.texto,n.ok)),e.on("fala",n=>{n.onDone=()=>e.emit("tocou",n.id),Hu(n)}),e.on("seguiu",m0),e.on("papel",n=>{zo=!!n.voz,zo||Xs("Esta tela est\xE1 sem voz (a voz sai s\xF3 na tela do OBS)",!0)}),e.on("turma",Vo);let t=null;e.on("recado",n=>{let s=document.getElementById("recado"),r=document.getElementById("recado-txt");!s||!r||!n||!n.texto||(r.textContent=n.texto,s.classList.add("mostra"),clearTimeout(t),t=setTimeout(()=>s.classList.remove("mostra"),Math.min(2e4,6e3+n.texto.length*90)))}),e.on("movimentoJa",n=>{if(n==="tchau"){tt&&tt.tchau&&tt.tchau();return}M.estado!=="evento"&&Uo(n)}),e.on("baloes",n=>{if(n.teste&&!Jt.modoTeste)return;let s=0;try{s=parseInt(localStorage.getItem("tioBaloes")||"0",10)||0}catch{}let r=0;try{r=parseInt(localStorage.getItem("tioBaloesT")||"0",10)||0}catch{}if(n.inicio&&!n.n&&s>0&&!Jt.modoTeste&&Date.now()-r<30*6e4){e.emit("baloesTela",{n:s,t:r});return}Tf(n.n,!0)}),e.on("moradorAcao",n=>If(n.nome,n.acao)),e.on("moradorFala",n=>Nu(n.nome,n.texto)),e.on("moradorTroca",n=>Gu(n.nome,n.troca)),e.on("disconnect",()=>Xs("Servidor desconectado, tentando de novo\u2026")),window.__sock=e}document.getElementById("in-user").value=Jt.usuario;document.getElementById("in-voz").value=Jt.voz;document.getElementById("btn-live").onclick=()=>Lf({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!1});document.getElementById("btn-teste").onclick=()=>Lf({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!0});if(Jt.auto){let i=(Li.get("user")||"").replace(/^@/,""),e=Li.get("teste")==="1"||!i;Lf({usuario:i,modoTeste:e})}window.__careca=()=>$g();window.__baloes=i=>Tf(i,!0);window.__tempoJogo=()=>{let i=0;rt(e=>{i+=e,window.__tj=i})};window.__receberFala=i=>Hu(i);var Fg=0;function Og(i,e){!zo||!window.__sock||!e&&(M.falando||performance.now()<Fg)||(Fg=performance.now()+4e3,window.__sock.emit("jogoGrito",i,t=>{if(t&&t.url&&(e||!M.falando)){let n=new Audio(t.url);n.volume=1,window.__gritando=performance.now()+2500,n.onplaying=()=>{window.__gritando=performance.now()+Math.max(1500,(n.duration||2)*1e3+300)},n.play().catch(()=>{})}}))}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
