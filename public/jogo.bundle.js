(()=>{var Tp=0,wh=1,Ap=2;var wa=1,Rp=2,mo=3,Gi=0,vn=1,Wt=2,gr=0,go=1,Hn=2,Th=3,Ah=4,Cp=5;var xr=100,Ip=101,Pp=102,Lp=103,Dp=104,Np=200,Up=201,Fp=202,Op=203,Rh=204,Ch=205,Bp=206,Hp=207,zp=208,Vp=209,kp=210,Gp=211,Wp=212,Xp=213,qp=214,Gc=0,Wc=1,Xc=2,eo=3,qc=4,Yc=5,jc=6,Zc=7,pl=0,Yp=1,jp=2,Wi=0,Ih=1,Ph=2,Lh=3,Ta=4,Dh=5,Nh=6,Uh=7,mh="attached",Zp="detached",Fh=300,_r=301,xo=302,ml=303,gl=304,Bi=1e3,hi=1001,to=1002,dn=1003,xl=1004;var yr=1005;var xn=1006,_o=1007;var Jn=1008;var $n=1009,Oh=1010,Bh=1011,yo=1012,_l=1013,Ti=1014,oi=1015,Ai=1016,yl=1017,vl=1018,vr=1020,Hh=35902,zh=35899,Vh=1021,kh=1022,fi=1023,ls=1026,vs=1027,Ml=1028,Sl=1029,Hs=1030,El=1031;var bl=1033,Aa=33776,Ra=33777,Ca=33778,Ia=33779,wl=35840,Tl=35841,Al=35842,Rl=35843,Cl=36196,Il=37492,Pl=37496,Ll=37488,Dl=37489,Pa=37490,Nl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,Hl=37812,zl=37813,Vl=37814,kl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,jl=37821,Zl=36492,Kl=36494,Jl=36495,$l=36283,Ql=36284,La=36285,eu=36286,zs=2200,Kp=2201,Jp=2202,sr=2300,rr=2301,Vc=2302,gh=2303,tr=2400,nr=2401,sa=2402,tu=2500,$p=2501,Gh=0,Da=1,vo=2,Qp=3200;var Na=0,em=1,Ms="",Dt="srgb",Wn="srgb-linear",ra="linear",Ot="srgb";var kc=7680;var tm=519,nm=512,im=513,sm=514,Wh=515,rm=516,om=517,Xh=518,qh=519,Yh=35044,Ua=35048;var jh="300 es",di=2e3,no=2001;function g0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function x0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function am(){let i=so("canvas");return i.style.display="block",i}var Ff={},ro=null;function oa(...i){let e="THREE."+i.shift();ro?ro("log",e,...i):console.log(e,...i)}function cm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=cm(i);let e="THREE."+i.shift();if(ro)ro("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=cm(i);let e="THREE."+i.shift();if(ro)ro("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ir(...i){let e=i.join(" ");e in Ff||(Ff[e]=!0,et(...i))}function lm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var um={[Gc]:Gc,[Xc]:jc,[qc]:qc,[eo]:Yc,[Wc]:Wc,[jc]:Xc,[Zc]:Zc,[Yc]:eo},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Of=1234567,na=Math.PI/180,or=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function Zh(i,e){return(i%e+e)%e}function _0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function y0(i,e,t){return i!==e?(t-i)/(e-i):0}function ia(i,e,t){return(1-t)*i+t*e}function v0(i,e,t,n){return ia(i,e,1-Math.exp(-t*n))}function M0(i,e=1){return e-Math.abs(Zh(i,e*2)-e)}function S0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function E0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function b0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function w0(i,e){return i+Math.random()*(e-i)}function T0(i){return i*(.5-Math.random())}function A0(i){i!==void 0&&(Of=i);let e=Of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R0(i){return i*na}function C0(i){return i*or}function I0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function P0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function L0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jh(i,e){if(e.constructor===Float32Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $h(i,e){if(e.constructor===Float32Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var iu={DEG2RAD:na,RAD2DEG:or,generateUUID:Xi,clamp:Rt,euclideanModulo:Zh,mapLinear:_0,inverseLerp:y0,lerp:ia,damp:v0,pingpong:M0,smoothstep:S0,smootherstep:E0,randInt:b0,randFloat:w0,randFloatSpread:T0,seededRandom:A0,degToRad:R0,radToDeg:C0,isPowerOfTwo:I0,ceilPowerOfTwo:P0,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:L0,normalize:$h,denormalize:Jh},Qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);g=Math.sin(g*M)/T,a=Math.sin(a*M)/T,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a;let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wu=new b,Bf=new mt,xt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],M=s[1],T=s[4],S=s[7],C=s[2],R=s[5],_=s[8];return r[0]=o*x+a*M+l*C,r[3]=o*m+a*T+l*R,r[6]=o*g+a*S+l*_,r[1]=c*x+u*M+h*C,r[4]=c*m+u*T+h*R,r[7]=c*g+u*S+h*_,r[2]=d*x+f*M+p*C,r[5]=d*m+f*T+p*R,r[8]=d*g+f*S+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xu.makeScale(e,t)),this}rotate(e){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xu.makeRotation(-e)),this}translate(e,t){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xu=new xt,Hf=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){let i={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wn]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:Hf,fromXYZ:zf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Hf,fromXYZ:zf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var bt=D0();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,Kc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ur===void 0&&(Ur=so("canvas")),Ur.width=e.width,Ur.height=e.height;let s=Ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=so("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},N0=0,oo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qu(s[o].image)):r.push(qu(s[o]))}else r=qu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var U0=0,Yu=new b,_n=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,r=xn,o=Jn,a=fi,l=$n,c=i.DEFAULT_ANISOTROPY,u=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Xi(),this.name="",this.source=new oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bi:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bi:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Fh;_n.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(f+1)/2,C=(g+1)/2,R=(u+d)/4,_=(h+x)/4,w=(p+m)/4;return T>S&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=R/n,r=_/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=_/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new oo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Jc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F0,e,O0)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),As.crossVectors(n,ni),As.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),As.crossVectors(n,ni)),As.normalize(),fc.crossVectors(ni,As),s[0]=As.x,s[4]=fc.x,s[8]=ni.x,s[1]=As.y,s[5]=fc.y,s[9]=ni.y,s[2]=As.z,s[6]=fc.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],T=n[7],S=n[11],C=n[15],R=s[0],_=s[4],w=s[8],V=s[12],O=s[1],k=s[5],B=s[9],q=s[13],y=s[2],W=s[6],X=s[10],z=s[14],ce=s[3],L=s[7],j=s[11],K=s[15];return r[0]=o*R+a*O+l*y+c*ce,r[4]=o*_+a*k+l*W+c*L,r[8]=o*w+a*B+l*X+c*j,r[12]=o*V+a*q+l*z+c*K,r[1]=u*R+h*O+d*y+f*ce,r[5]=u*_+h*k+d*W+f*L,r[9]=u*w+h*B+d*X+f*j,r[13]=u*V+h*q+d*z+f*K,r[2]=p*R+x*O+m*y+g*ce,r[6]=p*_+x*k+m*W+g*L,r[10]=p*w+x*B+m*X+g*j,r[14]=p*V+x*q+m*z+g*K,r[3]=M*R+T*O+S*y+C*ce,r[7]=M*_+T*k+S*W+C*L,r[11]=M*w+T*B+S*X+C*j,r[15]=M*V+T*q+S*z+C*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],M=l*f-c*d,T=a*f-c*h,S=a*d-l*h,C=o*f-c*u,R=o*d-l*u,_=o*h-a*u;return t*(x*M-m*T+g*S)-n*(p*M-m*C+g*R)+s*(p*T-x*C+g*_)-r*(p*S-x*R+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],M=t*a-n*o,T=t*l-s*o,S=t*c-r*o,C=n*l-s*a,R=n*c-r*a,_=s*c-r*l,w=u*x-h*p,V=u*m-d*p,O=u*g-f*p,k=h*m-d*x,B=h*g-f*x,q=d*g-f*m,y=M*q-T*B+S*k+C*O-R*V+_*w;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/y;return e[0]=(a*q-l*B+c*k)*W,e[1]=(s*B-n*q-r*k)*W,e[2]=(x*_-m*R+g*C)*W,e[3]=(d*R-h*_-f*C)*W,e[4]=(l*O-o*q-c*V)*W,e[5]=(t*q-s*O+r*V)*W,e[6]=(m*S-p*_-g*T)*W,e[7]=(u*_-d*S+f*T)*W,e[8]=(o*B-a*O+c*w)*W,e[9]=(n*O-t*B-r*w)*W,e[10]=(p*R-x*S+g*M)*W,e[11]=(h*S-u*R-f*M)*W,e[12]=(a*V-o*k-l*w)*W,e[13]=(t*k-n*V+s*w)*W,e[14]=(x*T-p*C-m*M)*W,e[15]=(u*C-h*T+d*M)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,m=o*h,g=a*h,M=l*c,T=l*u,S=l*h,C=n.x,R=n.y,_=n.z;return s[0]=(1-(x+g))*C,s[1]=(f+S)*C,s[2]=(p-T)*C,s[3]=0,s[4]=(f-S)*R,s[5]=(1-(d+g))*R,s[6]=(m+M)*R,s[7]=0,s[8]=(p+T)*_,s[9]=(m-M)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Fr.set(s[0],s[1],s[2]).length(),a=Fr.set(s[4],s[5],s[6]).length(),l=Fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vi.copy(this);let c=1/o,u=1/a,h=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===di)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===no)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===di)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===no)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fr=new b,vi=new ot,F0=new b(0,0,0),O0=new b(1,1,1),As=new b,fc=new b,ni=new b,Vf=new ot,kf=new mt,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},B0=0,Gf=new b,Or=new mt,ts=new ot,pc=new b,Wo=new b,H0=new b,z0=new mt,Wf=new b(1,0,0),Xf=new b(0,1,0),qf=new b(0,0,1),Yf={type:"added"},V0={type:"removed"},Br={type:"childadded",child:null},ju={type:"childremoved",child:null},zt=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new b,t=new Xn,n=new mt,s=new b(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new xt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(Xf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(Xf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pc.copy(e):pc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Wo,pc,this.up):ts.lookAt(pc,Wo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(ts),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yf),Br.child=e,this.dispatchEvent(Br),Br.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V0),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yf),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,H0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zt.DEFAULT_UP=new b(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},k0={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},mc={h:0,s:0,l:0};function Zu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Zh(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zu(o,r,e+1/3),this.g=Zu(o,r,e),this.b=Zu(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=hm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return bt.workingToColorSpace(Un.copy(this),e),Math.round(Rt(Un.r*255,0,255))*65536+Math.round(Rt(Un.g*255,0,255))*256+Math.round(Rt(Un.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Dt){bt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+t,Rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rs),e.getHSL(mc);let n=ia(Rs.h,mc.h,t),s=ia(Rs.s,mc.s,t),r=ia(Rs.l,mc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new ze;ze.NAMES=hm;var ca=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new b,ns=new b,Ku=new b,is=new b,Hr=new b,zr=new b,jf=new b,Ju=new b,$u=new b,Qu=new b,eh=new Ht,th=new Ht,nh=new Ht,as=class i{constructor(e=new b,t=new b,n=new b){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),ns.subVectors(n,t),Ku.subVectors(e,t);let o=Mi.dot(Mi),a=Mi.dot(ns),l=Mi.dot(Ku),c=ns.dot(ns),u=ns.dot(Ku),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(o,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,n),nh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(eh,r.x),o.addScaledVector(th,r.y),o.addScaledVector(nh,r.z),o}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),ns.subVectors(e,t),Mi.cross(ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Mi.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Hr.subVectors(s,n),zr.subVectors(r,n),Ju.subVectors(e,n);let l=Hr.dot(Ju),c=zr.dot(Ju);if(l<=0&&c<=0)return t.copy(n);$u.subVectors(e,s);let u=Hr.dot($u),h=zr.dot($u);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Hr,o);Qu.subVectors(e,r);let f=Hr.dot(Qu),p=zr.dot(Qu);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(zr,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return jf.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(jf,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Hr,o).addScaledVector(zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ln=class{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gc.copy(n.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),xc.subVectors(this.max,Xo),Vr.subVectors(e.a,Xo),kr.subVectors(e.b,Xo),Gr.subVectors(e.c,Xo),Cs.subVectors(kr,Vr),Is.subVectors(Gr,kr),Js.subVectors(Vr,Gr);let t=[0,-Cs.z,Cs.y,0,-Is.z,Is.y,0,-Js.z,Js.y,Cs.z,0,-Cs.x,Is.z,0,-Is.x,Js.z,0,-Js.x,-Cs.y,Cs.x,0,-Is.y,Is.x,0,-Js.y,Js.x,0];return!ih(t,Vr,kr,Gr,xc)||(t=[1,0,0,0,1,0,0,0,1],!ih(t,Vr,kr,Gr,xc))?!1:(_c.crossVectors(Cs,Is),t=[_c.x,_c.y,_c.z],ih(t,Vr,kr,Gr,xc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new b,new b,new b,new b,new b,new b,new b,new b],Si=new b,gc=new ln,Vr=new b,kr=new b,Gr=new b,Cs=new b,Is=new b,Js=new b,Xo=new b,xc=new b,_c=new b,$s=new b;function ih(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),u=n.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var mn=new b,yc=new Qe,G0=0,en=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yc.fromBufferAttribute(this,t),yc.applyMatrix3(e),this.setXY(t,yc.x,yc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.array)}};var la=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},W0=new ln,qo=new b,sh=new b,Zn=class{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):W0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);let t=qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(sh)),this.expandByPoint(qo.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},X0=0,ui=new ot,rh=new zt,Wr=new b,ii=new ln,Yo=new ln,An=new b,jt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g0(e)?ua:la)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(ii.min,Yo.min),ii.expandByPoint(An),An.addVectors(ii.max,Yo.max),ii.expandByPoint(An)):(ii.expandByPoint(Yo.min),ii.expandByPoint(Yo.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)An.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(An));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)An.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(e,c),An.add(Wr)),s=Math.max(s,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let V=0;V<n.count;V++)a[V]=new b,l[V]=new b;let u=new b,h=new b,d=new b,f=new Qe,p=new Qe,x=new Qe,m=new b,g=new b;function M(V,O,k){c[V]=c[O]=c[k]=1,u.fromBufferAttribute(n,V),h.fromBufferAttribute(n,O),d.fromBufferAttribute(n,k),f.fromBufferAttribute(r,V),p.fromBufferAttribute(r,O),x.fromBufferAttribute(r,k),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(B),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(B),a[V].add(m),a[O].add(m),a[k].add(m),l[V].add(g),l[O].add(g),l[k].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let V=0,O=T.length;V<O;++V){let k=T[V],B=k.start,q=k.count;for(let y=B,W=B+q;y<W;y+=3)M(e.getX(y+0),e.getX(y+1),e.getX(y+2))}let S=new b,C=new b,R=new b,_=new b;function w(V){R.fromBufferAttribute(s,V),_.copy(R);let O=a[V];S.copy(O),S.sub(R.multiplyScalar(R.dot(O))).normalize(),C.crossVectors(_,O);let B=C.dot(l[V])<0?-1:1;o.setXYZW(V,S.x,S.y,S.z,B)}for(let V=0,O=n.count;V<O;++V)c[V]&&w(V);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new b,r=new b,o=new b,a=new b,l=new b,c=new b,u=new b,h=new b;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new en(d,u,h)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yh,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new b,Ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?nu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.data.array)}},oh=new b,q0=new b,Y0=new xt,Ei=class{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=oh.subVectors(n,t).cross(q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Y0.getNormalMatrix(e),s=this.coplanarPoint(oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},j0=0,Fn=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=go,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ch,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kc,this.stencilZFail=kc,this.stencilZPass=kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},On=class extends Fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xr,jo=new b,qr=new b,Yr=new b,jr=new Qe,Zo=new Qe,dm=new ot,vc=new b,Ko=new b,Mc=new b,Kf=new Qe,ah=new Qe,Jf=new Qe,qn=class extends zt{constructor(e=new On){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cr(t,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new Ds(n,3,0,!1)),Xr.setAttribute("uv",new Ds(n,2,3,!1))}this.geometry=Xr,this.material=e,this.center=new Qe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),dm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Sc(vc.set(-.5,-.5,0),Yr,o,qr,s,r),Sc(Ko.set(.5,-.5,0),Yr,o,qr,s,r),Sc(Mc.set(.5,.5,0),Yr,o,qr,s,r),Kf.set(0,0),ah.set(1,0),Jf.set(1,1);let a=e.ray.intersectTriangle(vc,Ko,Mc,!1,jo);if(a===null&&(Sc(Ko.set(-.5,.5,0),Yr,o,qr,s,r),ah.set(0,1),a=e.ray.intersectTriangle(vc,Mc,Ko,!1,jo),a===null))return;let l=e.ray.origin.distanceTo(jo);l<e.near||l>e.far||t.push({distance:l,point:jo.clone(),uv:as.getInterpolation(jo,vc,Ko,Mc,Kf,ah,Jf,new Qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Sc(i,e,t,n,s,r){jr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Zo.x=r*jr.x-s*jr.y,Zo.y=s*jr.x+r*jr.y):Zo.copy(jr),i.copy(e),i.x+=Zo.x,i.y+=Zo.y,i.applyMatrix4(dm)}var rs=new b,ch=new b,Ec=new b,bc=new b,Ns=class{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ch.copy(e).add(t).multiplyScalar(.5),Ec.copy(t).sub(e).normalize(),bc.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ec),a=bc.dot(this.direction),l=-bc.dot(Ec),c=bc.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ch).addScaledVector(Ec,d),f}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,M=n.y-o.y,T=n.z-o.z,S=Math.abs(l),C=Math.abs(c),R=Math.abs(u),_,w,V,O,k,B,q,y,W,X,z,ce;if(S>=C&&S>=R?(V=l,B=h,W=p,ce=g,l>=0?(_=c,w=u,O=d,k=f,q=x,y=m,X=M,z=T):(_=u,w=c,O=f,k=d,q=m,y=x,X=T,z=M)):C>=R?(V=c,B=d,W=x,ce=M,c>=0?(_=u,w=l,O=f,k=h,q=m,y=p,X=T,z=g):(_=l,w=u,O=h,k=f,q=p,y=m,X=g,z=T)):(V=u,B=f,W=m,ce=T,u>=0?(_=l,w=c,O=h,k=d,q=p,y=x,X=g,z=M):(_=c,w=l,O=d,k=h,q=x,y=p,X=M,z=g)),V===0)return null;let L=_/V,j=w/V,K=1/V,I=O-L*B,he=k-j*B,Y=q-L*W,fe=y-j*W,pe=X-L*ce,J=z-j*ce,N=pe*fe-J*Y,F=I*J-he*pe,Z=Y*he-fe*I;if(s){if(N<0||F<0||Z<0)return null}else if((N<0||F<0||Z<0)&&(N>0||F>0||Z>0))return null;let oe=N+F+Z;if(oe===0)return null;let xe=K*(N*B+F*W+Z*ce);return(oe>0?xe<0:xe>0)?null:this.at(xe/oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$f=new ot,Qs=new Ns,wc=new Zn,Qf=new b,Tc=new b,Ac=new b,Rc=new b,lh=new b,Cc=new b,ep=new b,Ic=new b,ye=class extends zt{constructor(e=new jt,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Cc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(lh.fromBufferAttribute(h,e),o?Cc.addScaledVector(lh,u):Cc.addScaledVector(lh.sub(t),u))}t.add(Cc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(wc.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(wc,Qf)===null||Qs.origin.distanceToSquared(Qf)>(e.far-e.near)**2))&&($f.copy(r).invert(),Qs.copy(e.ray).applyMatrix4($f),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,C=T;S<C;S+=3){let R=a.getX(S),_=a.getX(S+1),w=a.getX(S+2);s=Pc(this,g,e,n,c,u,h,R,_,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);s=Pc(this,o,e,n,c,u,h,M,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,C=T;S<C;S+=3){let R=S,_=S+1,w=S+2;s=Pc(this,g,e,n,c,u,h,R,_,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=m,T=m+1,S=m+2;s=Pc(this,o,e,n,c,u,h,M,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Z0(i,e,t,n,s,r,o,a){let l;if(e.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Gi,a),l===null)return null;Ic.copy(a),Ic.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ic);return c<t.near||c>t.far?null:{distance:c,point:Ic.clone(),object:i}}function Pc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Tc),i.getVertexPosition(l,Ac),i.getVertexPosition(c,Rc);let u=Z0(i,e,t,n,Tc,Ac,Rc,ep);if(u){let h=new b;as.getBarycoord(ep,Tc,Ac,Rc,h),s&&(u.uv=as.getInterpolatedAttribute(s,a,l,c,h,new Qe)),r&&(u.uv1=as.getInterpolatedAttribute(r,a,l,c,h,new Qe)),o&&(u.normal=as.getInterpolatedAttribute(o,a,l,c,h,new b),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new b,materialIndex:0};as.getNormal(Tc,Ac,Rc,d.normal),u.face=d,u.barycoord=h}return u}var Jo=new Ht,tp=new Ht,np=new Ht,K0=new Ht,ip=new ot,Lc=new b,uh=new Zn,sp=new ot,hh=new Ns,ha=class extends ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mh,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lc),this.boundingBox.expandByPoint(Lc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lc),this.boundingSphere.expandByPoint(Lc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uh.copy(this.boundingSphere),uh.applyMatrix4(s),e.ray.intersectsSphere(uh)!==!1&&(sp.copy(s).invert(),hh.copy(e.ray).applyMatrix4(sp),!(this.boundingBox!==null&&hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;tp.fromBufferAttribute(s.attributes.skinIndex,e),np.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Jo.copy(t),t.set(0,0,0,0)):(Jo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Jo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=np.getComponent(r);if(o!==0){let a=tp.getComponent(r);ip.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(K0.copy(Jo).applyMatrix4(ip),o)}}return t.isVector4&&(t.w=Jo.w),t.applyMatrix4(this.bindMatrixInverse)}},lo=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},uo=class extends _n{constructor(e=null,t=1,n=1,s,r,o,a,l,c=dn,u=dn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rp=new ot,J0=new ot,da=class i{constructor(e=[],t=[]){this.uuid=Xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:J0;rp.multiplyMatrices(a,t[r]),rp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new uo(t,e,e,fi,oi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(et("Skeleton: No bone found with UUID:",r),o=new lo),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},us=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zr=new ot,op=new ot,Dc=[],ap=new ln,$0=new ot,$o=new ye,Qo=new Zn,Bn=class extends ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),ap.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),Qo.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(Qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(n),e.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),op.multiplyMatrices(n,Zr),$o.matrixWorld=op,$o.raycast(e,Dc);for(let o=0,a=Dc.length;o<a;o++){let l=Dc[o];l.instanceId=r,l.object=this,t.push(l)}Dc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,Ml,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},er=new Zn,Q0=new Qe(.5,.5),Nc=new b,Us=class{constructor(e=new Ei,t=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],T=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-o,f-u,g-p,C-M).normalize(),s[1].setComponents(c+o,f+u,g+p,C+M).normalize(),s[2].setComponents(c+a,f+h,g+x,C+T).normalize(),s[3].setComponents(c-a,f-h,g-x,C-T).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,f-d,g-m,C-S).normalize();else if(s[4].setComponents(c-l,f-d,g-m,C-S).normalize(),t===di)s[5].setComponents(c+l,f+d,g+m,C+S).normalize();else if(t===no)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=Q0.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Nc.x=s.normal.x>0?e.max.x:e.min.x,Nc.y=s.normal.y>0?e.max.y:e.min.y,Nc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new ot,Qc=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fs=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},el=new b,tl=new b,lp=new ot,ea=new Ns,Uc=new Zn,dh=new b,up=new b,lr=class extends zt{constructor(e=new jt,t=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)el.fromBufferAttribute(t,s-1),tl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=el.distanceTo(tl);e.setAttribute("lineDistance",new Bt(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(s),Uc.radius+=r,e.ray.intersectsSphere(Uc)===!1)return;lp.copy(s).invert(),ea.copy(e.ray).applyMatrix4(lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),M=u.getX(x+1),T=Fc(this,e,ea,l,g,M,x);T&&t.push(T)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=Fc(this,e,ea,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=Fc(this,e,ea,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Fc(this,e,ea,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(el.fromBufferAttribute(a,s),tl.fromBufferAttribute(a,r),t.distanceSqToSegment(el,tl,dh,up)>n)return;dh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(dh);if(!(c<e.near||c>e.far))return{distance:c,point:up.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var hp=new b,dp=new b,ur=class extends lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hp.fromBufferAttribute(t,s),dp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hp.distanceTo(dp);e.setAttribute("lineDistance",new Bt(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fa=class extends lr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Hi=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fp=new ot,xh=new Ns,Oc=new Zn,Bc=new b,hs=class extends zt{constructor(e=new jt,t=new Hi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(s),Oc.radius+=r,e.ray.intersectsSphere(Oc)===!1)return;fp.copy(s).invert(),xh.copy(e.ray).applyMatrix4(fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Bc.fromBufferAttribute(h,m),pp(Bc,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Bc.fromBufferAttribute(h,p),pp(Bc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pp(i,e,t,n,s,r,o){let a=xh.distanceSqToPoint(i);if(a<t){let l=new b;xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pa=class extends _n{constructor(e=[],t=_r,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yn=class extends _n{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends _n{constructor(e,t,n=Ti,s,r,o,a=dn,l=dn,c,u=ls,h=1){if(u!==ls&&u!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ma=class extends ds{constructor(e,t=Ti,n=_r,s,r,o=dn,a=dn,l,c=ls){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ga=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},at=class i extends jt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2));function p(x,m,g,M,T,S,C,R,_,w,V){let O=S/_,k=C/w,B=S/2,q=C/2,y=R/2,W=_+1,X=w+1,z=0,ce=0,L=new b;for(let j=0;j<X;j++){let K=j*k-q;for(let I=0;I<W;I++){let he=I*O-B;L[x]=he*M,L[m]=K*T,L[g]=y,c.push(L.x,L.y,L.z),L[x]=0,L[m]=0,L[g]=R>0?1:-1,u.push(L.x,L.y,L.z),h.push(I/_),h.push(1-j/w),z+=1}}for(let j=0;j<w;j++)for(let K=0;K<_;K++){let I=d+K+W*j,he=d+K+W*(j+1),Y=d+(K+1)+W*(j+1),fe=d+(K+1)+W*j;l.push(I,he,fe),l.push(he,Y,fe),ce+=6}a.addGroup(f,ce,V),f+=ce,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ri=class i extends jt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new b,u=new Qe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kt=class i extends jt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],m=n/2,g=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function M(){let S=new b,C=new b,R=0,_=(t-e)/n;for(let w=0;w<=r;w++){let V=[],O=w/r,k=O*(t-e)+e;for(let B=0;B<=s;B++){let q=B/s,y=q*l+a,W=Math.sin(y),X=Math.cos(y);C.x=k*W,C.y=-O*n+m,C.z=k*X,h.push(C.x,C.y,C.z),S.set(W,_,X).normalize(),d.push(S.x,S.y,S.z),f.push(q,1-O),V.push(p++)}x.push(V)}for(let w=0;w<s;w++)for(let V=0;V<r;V++){let O=x[V][w],k=x[V+1][w],B=x[V+1][w+1],q=x[V][w+1];(e>0||V!==0)&&(u.push(O,k,q),R+=3),(t>0||V!==r-1)&&(u.push(k,B,q),R+=3)}c.addGroup(g,R,0),g+=R}function T(S){let C=p,R=new Qe,_=new b,w=0,V=S===!0?e:t,O=S===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,m*O,0),d.push(0,O,0),f.push(.5,.5),p++;let k=p;for(let B=0;B<=s;B++){let y=B/s*l+a,W=Math.cos(y),X=Math.sin(y);_.x=V*X,_.y=m*O,_.z=V*W,h.push(_.x,_.y,_.z),d.push(0,O,0),R.x=W*.5+.5,R.y=X*.5*O+.5,f.push(R.x,R.y),p++}for(let B=0;B<s;B++){let q=C+B,y=k+B;S===!0?u.push(y,y+1,q):u.push(y+1,y,q),w+=3}c.addGroup(g,w,S===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wi=class i extends Kt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fn=class i extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let M=g*d-o;for(let T=0;T<c;T++){let S=T*h-r;p.push(S,-M,0),x.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let T=M+c*g,S=M+c*(g+1),C=M+1+c*(g+1),R=M+1+c*g;f.push(T,S,R),f.push(S,C,R)}this.setIndex(f),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var un=class i extends jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new b,d=new b,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],T=g/n,S=o+T*a,C=e*Math.cos(S),R=Math.sqrt(e*e-C*C),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let V=w/t,O=s+V*r;h.x=-R*Math.cos(O),h.y=C,h.z=R*Math.sin(O),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(V+_,1-T),M.push(c++)}u.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let T=u[g][M+1],S=u[g][M],C=u[g+1][M],R=u[g+1][M+1];(g!==0||o>0)&&f.push(T,S,R),(g!==n-1||l<Math.PI)&&f.push(S,C,R)}this.setIndex(f),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hr=class i extends jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new b,f=new b,p=new b;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let M=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,M=(s+1)*(x-1)+m-1,T=(s+1)*(x-1)+m,S=(s+1)*x+m;l.push(g,M,S),l.push(M,T,S)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(mp(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(mp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zn(i){let e={};for(let t=0;t<i.length;t++){let n=Mr(i[t]);for(let s in n)e[s]=n[s]}return e}function mp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ex(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var fm={clone:Mr,merge:zn},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new b().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nl=class extends zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yt=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yn=class extends yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var jn=class extends Fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},il=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ix(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function gp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function sx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends Vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tr,endingEnd:tr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nr:r=e,a=2*t-n;break;case sa:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nr:o=e,l=2*n-t;break;case sa:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,T=(-1-f)*m+(1.5+f)*x+.5*p,S=f*m-f*x;for(let C=0;C!==a;++C)r[C]=g*o[u+C]+M*o[c+C]+T*o[l+C]+S*o[h+C];return r}},xa=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},ol=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends Vi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,M=h[g],T=h[g+1],S=e*d+p*2,C=u[S],R=u[S+1],_=ox(n,t,M,C,s);r[p]=pm(_,x,T,R,m)}return r}};function pm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function rx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ox(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=pm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=rx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ta(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case rr:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break;case gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return Vc;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ta(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ta(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){dt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&x0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _p(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=rr;var fs=class extends Kn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=sr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="color";var ps=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};ps.prototype.ValueTypeName="number";var cl=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)mt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ms=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};ms.prototype.ValueTypeName="quaternion";ms.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Kn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=sr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Os.prototype.ValueTypeName="vector";var dr=class{constructor(e="",t=-1,n=[],s=tu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(cx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=ix(l);l=gp(l,1,u),c=gp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ps(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ax(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ps;case"vector":case"vector2":case"vector3":case"vector4":return Os;case"color":return _a;case"quaternion":return ms;case"bool":case"boolean":return fs;case"string":return gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function cx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ax(i.type);if(i.times===void 0){let n=[],s=[];sx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ta(i.settings)&&(t.settings={inTangents:Ls(i.settings.inTangents,Float32Array),outTangents:Ls(i.settings.outTangents,Float32Array)}),t}var Oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(yp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!yp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function yp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ll=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new ll,ki=class{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var os={},_h=class extends Error{constructor(e,t){super(e),this.response=t}},ho=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Oi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(os[e]!==void 0){os[e].push({onLoad:t,onProgress:n,onError:s});return}os[e]=[],os[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&et("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=os[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){M();function M(){h.read().then(({done:T,value:S})=>{if(T)g.close();else{x+=S.byteLength;let C=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let R=0,_=u.length;R<_;R++){let w=u[R];w.onProgress&&w.onProgress(C)}g.enqueue(S),M()}},T=>{g.error(T)})}}});return new Response(m)}else throw new _h(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Oi.add(`file:${e}`,c);let u=os[e];delete os[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=os[e];if(u===void 0)throw this.manager.itemError(e),c;delete os[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Kr=new WeakMap,ul=class extends ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Kr.get(o);h===void 0&&(h=[],Kr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=so("img");function l(){u(),t&&t(this);let h=Kr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Kr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Oi.remove(`image:${e}`);let d=Kr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Kr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ya=class extends ki{constructor(e){super(e)}load(e,t,n,s){let r=new _n,o=new ul(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},fr=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},va=class extends fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fh=new ot,vp=new b,Mp=new b,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(vp),Mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===no||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hc=new b,zc=new mt,Fi=new b,Ma=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hc,zc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,zc,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Hc,zc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,zc,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new b,Sp=new Qe,Ep=new Qe,gn=class extends Ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,Sp,Ep),t.subVectors(Ep,Sp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yh=class extends fo{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=or*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},pr=class extends fr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vh=class extends fo{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},xs=class extends fr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},mr=class extends Ma{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mh=class extends fo{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ph=new WeakMap,Sa=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&et("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&et("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{ph.has(o)===!0?(s&&s(ph.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Oi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ph.set(l,c),Oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Jr=-90,$r=1,po=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Jr,$r,e,t);s.layers=this.layers,this.add(s);let r=new gn(Jr,$r,e,t);r.layers=this.layers,this.add(r);let o=new gn(Jr,$r,e,t);o.layers=this.layers,this.add(o);let a=new gn(Jr,$r,e,t);a.layers=this.layers,this.add(a);let l=new gn(Jr,$r,e,t);l.layers=this.layers,this.add(l);let c=new gn(Jr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hl=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){mt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;mt.multiplyQuaternionsFlat(e,o,e,t,e,n),mt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},ed="\\[\\]\\.:\\/",lx=new RegExp("["+ed+"]","g"),td="[^"+ed+"]",ux="[^"+ed.replace("\\.","")+"]",hx=/((?:WC+[\/:])*)/.source.replace("WC",td),dx=/(WCOD+)?/.source.replace("WCOD",ux),fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),mx=new RegExp("^"+hx+dx+fx+px+"$"),gx=["material","materials","bones","map"],Sh=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lx,"")}static parseTrackName(e){let t=mx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Sh;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:tr,endingEnd:tr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Kp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case $p:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case tu:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Jp;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===zs){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=nr,s.endingEnd=nr):(e?s.endingStart=this.zeroSlopeAtStart?nr:tr:s.endingStart=sa,t?s.endingEnd=this.zeroSlopeAtEnd?nr:tr:s.endingEnd=sa)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},xx=new Float32Array(1),ys=class extends bi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,p=u[f];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;p=new dl(Gt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new xa(new Float32Array(2),new Float32Array(2),1,xx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?dr.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=tu),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new fl(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?dr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var bp=new ot,Ea=class{constructor(e,t,n=0,s=1/0){this.ray=new Ns(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(e,t=!0,n=[]){return Eh(e,this,n,t),n.sort(wp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Eh(e[s],this,n,t);return n.sort(wp),n}};function wp(i,e){return i.distance-e.distance}function Eh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Eh(r[o],e,t,!0)}}var ba=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,et("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var bh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function nd(i,e,t,n){let s=_x(n);switch(t){case Vh:return i*e;case Ml:return i*e/s.components*s.byteLength;case Sl:return i*e/s.components*s.byteLength;case Hs:return i*e*2/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case kh:return i*e*3/s.components*s.byteLength;case fi:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Rl:return Math.max(i,16)*Math.max(e,8)/4;case wl:case Al:return Math.max(i,8)*Math.max(e,8)/2;case Cl:case Il:case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Pa:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Kl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case La:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _x(i){switch(i){case $n:case Oh:return{byteLength:1,components:1};case yo:case Bh:case Ai:return{byteLength:2,components:1};case yl:case vl:return{byteLength:2,components:4};case Ti:case _l:case oi:return{byteLength:4,components:1};case Hh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Om(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Mx=`#ifdef USE_ALPHAHASH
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
#endif`,Ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ax=`#ifdef USE_AOMAP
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
#endif`,Rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cx=`#ifdef USE_BATCHING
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
#endif`,Ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ux=`#ifdef USE_BUMPMAP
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wx=`#define PI 3.141592653589793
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
} // validated`,Xx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a_=`#ifdef USE_GRADIENTMAP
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
}`,c_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d_=`#ifdef USE_ENVMAP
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
#endif`,f_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x_=`PhysicalMaterial material;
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
#endif`,__=`uniform sampler2D dfgLUT;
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
}`,y_=`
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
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
#endif`,M_=`#if defined( RE_IndirectDiffuse )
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
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I_=`#if defined( USE_POINTS_UV )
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
#endif`,P_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N_=`#if defined( USE_MORPHCOLORS )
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
#endif`,U_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`#ifdef USE_MORPHTARGETS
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
#endif`,O_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G_=`#ifdef USE_NORMALMAP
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
#endif`,W_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,J_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ry=`float getShadowMask() {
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
}`,oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,cy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,My=`uniform sampler2D t2D;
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
}`,Ey=`uniform float backgroundBlurriness;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`#include <common>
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
}`,Ay=`#if DEPTH_PACKING == 3200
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
}`,Ry=`#define DISTANCE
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
}`,Cy=`#define DISTANCE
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`uniform float scale;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Fy=`#define LAMBERT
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
}`,Oy=`#define LAMBERT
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
}`,By=`#define MATCAP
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
}`,Hy=`#define MATCAP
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
}`,zy=`#define NORMAL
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
}`,Vy=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,Gy=`#define PHONG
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define STANDARD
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
}`,qy=`#define TOON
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
}`,Yy=`#define TOON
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
}`,jy=`uniform float size;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Jy=`uniform vec3 color;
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
}`,$y=`uniform float rotation;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Mx,alphahash_pars_fragment:Sx,alphamap_fragment:Ex,alphamap_pars_fragment:bx,alphatest_fragment:wx,alphatest_pars_fragment:Tx,aomap_fragment:Ax,aomap_pars_fragment:Rx,batching_pars_vertex:Cx,batching_vertex:Ix,begin_vertex:Px,beginnormal_vertex:Lx,bsdfs:Dx,iridescence_fragment:Nx,bumpmap_pars_fragment:Ux,clipping_planes_fragment:Fx,clipping_planes_pars_fragment:Ox,clipping_planes_pars_vertex:Bx,clipping_planes_vertex:Hx,color_fragment:zx,color_pars_fragment:Vx,color_pars_vertex:kx,color_vertex:Gx,common:Wx,defaultnormal_vertex:Xx,displacementmap_pars_vertex:qx,displacementmap_vertex:Yx,emissivemap_fragment:jx,emissivemap_pars_fragment:Zx,colorspace_fragment:Kx,colorspace_pars_fragment:Jx,envmap_fragment:$x,envmap_common_pars_fragment:Qx,envmap_pars_fragment:e_,envmap_pars_vertex:t_,envmap_physical_pars_fragment:d_,envmap_vertex:n_,fog_vertex:i_,fog_pars_vertex:s_,fog_fragment:r_,fog_pars_fragment:o_,gradientmap_pars_fragment:a_,lightmap_pars_fragment:c_,lights_lambert_fragment:l_,lights_lambert_pars_fragment:u_,lights_pars_begin:h_,lights_toon_fragment:f_,lights_toon_pars_fragment:p_,lights_phong_fragment:m_,lights_phong_pars_fragment:g_,lights_physical_fragment:x_,lights_physical_pars_fragment:__,lights_fragment_begin:y_,lights_fragment_maps:v_,lights_fragment_end:M_,lightprobes_pars_fragment:S_,logdepthbuf_fragment:E_,logdepthbuf_pars_fragment:b_,logdepthbuf_pars_vertex:w_,logdepthbuf_vertex:T_,map_fragment:A_,map_pars_fragment:R_,map_particle_fragment:C_,map_particle_pars_fragment:I_,metalnessmap_fragment:P_,metalnessmap_pars_fragment:L_,morphinstance_vertex:D_,morphcolor_vertex:N_,morphnormal_vertex:U_,morphtarget_pars_vertex:F_,morphtarget_vertex:O_,normal_fragment_begin:B_,normal_fragment_maps:H_,normal_pars_fragment:z_,normal_pars_vertex:V_,normal_vertex:k_,normalmap_pars_fragment:G_,clearcoat_normal_fragment_begin:W_,clearcoat_normal_fragment_maps:X_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:Y_,opaque_fragment:j_,packing:Z_,premultiplied_alpha_fragment:K_,project_vertex:J_,dithering_fragment:$_,dithering_pars_fragment:Q_,roughnessmap_fragment:ey,roughnessmap_pars_fragment:ty,shadowmap_pars_fragment:ny,shadowmap_pars_vertex:iy,shadowmap_vertex:sy,shadowmask_pars_fragment:ry,skinbase_vertex:oy,skinning_pars_vertex:ay,skinning_vertex:cy,skinnormal_vertex:ly,specularmap_fragment:uy,specularmap_pars_fragment:hy,tonemapping_fragment:dy,tonemapping_pars_fragment:fy,transmission_fragment:py,transmission_pars_fragment:my,uv_pars_fragment:gy,uv_pars_vertex:xy,uv_vertex:_y,worldpos_vertex:yy,background_vert:vy,background_frag:My,backgroundCube_vert:Sy,backgroundCube_frag:Ey,cube_vert:by,cube_frag:wy,depth_vert:Ty,depth_frag:Ay,distance_vert:Ry,distance_frag:Cy,equirect_vert:Iy,equirect_frag:Py,linedashed_vert:Ly,linedashed_frag:Dy,meshbasic_vert:Ny,meshbasic_frag:Uy,meshlambert_vert:Fy,meshlambert_frag:Oy,meshmatcap_vert:By,meshmatcap_frag:Hy,meshnormal_vert:zy,meshnormal_frag:Vy,meshphong_vert:ky,meshphong_frag:Gy,meshphysical_vert:Wy,meshphysical_frag:Xy,meshtoon_vert:qy,meshtoon_frag:Yy,points_vert:jy,points_frag:Zy,shadow_vert:Ky,shadow_frag:Jy,sprite_vert:$y,sprite_frag:Qy},Fe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Yi={basic:{uniforms:zn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:zn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:zn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:zn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:zn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:zn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:zn([Fe.points,Fe.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:zn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:zn([Fe.common,Fe.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:zn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:zn([Fe.sprite,Fe.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:zn([Fe.common,Fe.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:zn([Fe.lights,Fe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Yi.physical={uniforms:zn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var su={r:0,b:0,g:0},ev=new ot,Bm=new xt;Bm.set(-1,0,0,0,1,0,0,0,1);function tv(i,e,t,n,s,r){let o=new ze(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let S=M.backgroundBlurriness>0;T=e.get(T,S)}return T}function p(M){let T=!1,S=f(M);S===null?m(o,a):S&&S.isColor&&(m(S,1),T=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,T){let S=f(T);S&&S.isCubeTexture?(c===void 0&&(c=new ye(new at(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:Mr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,R,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ev.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bm),c.material.toneMapped=bt.getTransfer(S.colorSpace)!==Ot,(u!==S||h!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ye(new fn(2,2),new zi({name:"BackgroundMaterial",uniforms:Mr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=bt.getTransfer(S.colorSpace)!==Ot,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,T){M.getRGB(su,Qh(i)),t.buffers.color.setClear(su.r,su.g,su.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:p,addToRenderList:x,dispose:g}}function nv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(k,B,q,y,W){let X=!1,z=h(k,y,q,B);r!==z&&(r=z,c(r.object)),X=f(k,y,q,W),X&&p(k,y,q,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,S(k,B,q,y),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function u(k){return i.deleteVertexArray(k)}function h(k,B,q,y){let W=y.wireframe===!0,X=n[B.id];X===void 0&&(X={},n[B.id]=X);let z=k.isInstancedMesh===!0?k.id:0,ce=X[z];ce===void 0&&(ce={},X[z]=ce);let L=ce[q.id];L===void 0&&(L={},ce[q.id]=L);let j=L[W];return j===void 0&&(j=d(l()),L[W]=j),j}function d(k){let B=[],q=[],y=[];for(let W=0;W<t;W++)B[W]=0,q[W]=0,y[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:q,attributeDivisors:y,object:k,attributes:{},index:null}}function f(k,B,q,y){let W=r.attributes,X=B.attributes,z=0,ce=q.getAttributes();for(let L in ce)if(ce[L].location>=0){let K=W[L],I=X[L];if(I===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&(I=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&(I=k.instanceColor)),K===void 0||K.attribute!==I||I&&K.data!==I.data)return!0;z++}return r.attributesNum!==z||r.index!==y}function p(k,B,q,y){let W={},X=B.attributes,z=0,ce=q.getAttributes();for(let L in ce)if(ce[L].location>=0){let K=X[L];K===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&(K=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&(K=k.instanceColor));let I={};I.attribute=K,K&&K.data&&(I.data=K.data),W[L]=I,z++}r.attributes=W,r.attributesNum=z,r.index=y}function x(){let k=r.newAttributes;for(let B=0,q=k.length;B<q;B++)k[B]=0}function m(k){g(k,0)}function g(k,B){let q=r.newAttributes,y=r.enabledAttributes,W=r.attributeDivisors;q[k]=1,y[k]===0&&(i.enableVertexAttribArray(k),y[k]=1),W[k]!==B&&(i.vertexAttribDivisor(k,B),W[k]=B)}function M(){let k=r.newAttributes,B=r.enabledAttributes;for(let q=0,y=B.length;q<y;q++)B[q]!==k[q]&&(i.disableVertexAttribArray(q),B[q]=0)}function T(k,B,q,y,W,X,z){z===!0?i.vertexAttribIPointer(k,B,q,W,X):i.vertexAttribPointer(k,B,q,y,W,X)}function S(k,B,q,y){x();let W=y.attributes,X=q.getAttributes(),z=B.defaultAttributeValues;for(let ce in X){let L=X[ce];if(L.location>=0){let j=W[ce];if(j===void 0&&(ce==="instanceMatrix"&&k.instanceMatrix&&(j=k.instanceMatrix),ce==="instanceColor"&&k.instanceColor&&(j=k.instanceColor)),j!==void 0){let K=j.normalized,I=j.itemSize,he=e.get(j);if(he===void 0)continue;let Y=he.buffer,fe=he.type,pe=he.bytesPerElement,J=fe===i.INT||fe===i.UNSIGNED_INT||j.gpuType===_l;if(j.isInterleavedBufferAttribute){let N=j.data,F=N.isInterleavedBuffer===!0?N.stride:N.itemSize,Z=j.offset;if(N.isInstancedInterleavedBuffer||N.isInstancedBufferAttribute){for(let oe=0;oe<L.locationSize;oe++)g(L.location+oe,N.meshPerAttribute);k.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let oe=0;oe<L.locationSize;oe++)m(L.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let oe=0;oe<L.locationSize;oe++)T(L.location+oe,I/L.locationSize,fe,K,F*pe,(Z+I/L.locationSize*oe)*pe,J)}else{if(j.isInstancedBufferAttribute){for(let N=0;N<L.locationSize;N++)g(L.location+N,j.meshPerAttribute);k.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let N=0;N<L.locationSize;N++)m(L.location+N);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let N=0;N<L.locationSize;N++)T(L.location+N,I/L.locationSize,fe,K,I*pe,I/L.locationSize*N*pe,J)}}else if(z!==void 0){let K=z[ce];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(L.location,K);break;case 3:i.vertexAttrib3fv(L.location,K);break;case 4:i.vertexAttrib4fv(L.location,K);break;default:i.vertexAttrib1fv(L.location,K)}}}}M()}function C(){V();for(let k in n){let B=n[k];for(let q in B){let y=B[q];for(let W in y){let X=y[W];for(let z in X)u(X[z].object),delete X[z];delete y[W]}}delete n[k]}}function R(k){if(n[k.id]===void 0)return;let B=n[k.id];for(let q in B){let y=B[q];for(let W in y){let X=y[W];for(let z in X)u(X[z].object),delete X[z];delete y[W]}}delete n[k.id]}function _(k){for(let B in n){let q=n[B];for(let y in q){let W=q[y];if(W[k.id]===void 0)continue;let X=W[k.id];for(let z in X)u(X[z].object),delete X[z];delete W[k.id]}}}function w(k){for(let B in n){let q=n[B],y=k.isInstancedMesh===!0?k.id:0,W=q[y];if(W!==void 0){for(let X in W){let z=W[X];for(let ce in z)u(z[ce].object),delete z[ce];delete W[X]}delete q[y],Object.keys(q).length===0&&delete n[B]}}}function V(){O(),o=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:V,resetDefaultState:O,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function iv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==fi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==$n&&_!==oi&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:C,samples:R}}function rv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ei,a=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,T=M*4,S=g.clippingState||null;l.value=S,S=u(p,d,T,f);for(let C=0;C!==T;++C)S[C]=t[C];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=f;T!==x;++T,S+=4)o.copy(h[T]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Ba=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new at(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:gr});r.uniforms.tEquirect.value=t;let o=new ye(s,r),a=t.minFilter;return t.minFilter===Jn&&(t.minFilter=xn),new po(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},gm=256,ov=3,av=20,Hm=256,zm=16,cv=3,lv=new b,uv=new ze,So=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new po(1,10,null),this._boxMesh=new ye(new at(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=lv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(uv));let m=new po(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gm,Kh(e))}_fromTexture(e,t){e.mapping===_r||e.mapping===xo?this._setSize(e.image.length===0?gm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xm(e,!1,!1),n=Math.log2(e)-ov;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_r||e.mapping===xo?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_m()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hv(),this._integrationMaterial=dv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-cv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Hm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function xm(i,e,t){return new Ba(i,{minFilter:Jn,generateMipmaps:e,type:Ai,colorSpace:Wn,depthBuffer:t})}function Ha(i,e,t){return new zi({name:i,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:vn,blending:gr,depthTest:!1,depthWrite:!1})}function hv(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function dv(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zm}},`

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
	`)}function fv(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${av}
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
	`)}function pv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ml||f===gl)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ba(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ml||f===gl,x=f===_r||f===xo;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new So(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new So(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===ml?d.mapping=_r:f===gl&&(d.mapping=xo),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ir("WebGLRenderer: "+n+" extension not supported."),s}}}function gv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.array.length:m.array.length/3-1,T=m.count>=65535?ua:la,S=new T(Math.ceil(M/3)*6,1),C=S.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,V=0;w<M;w+=3){let O=_[w+0],k=_[w+1],B=_[w+2];C[V++]=O,C[V++]=k,C[V++]=k,C[V++]=B,C[V++]=B,C[V++]=O}}else{g=m.version;for(let _=0,w=0;_<M;_+=3){let V=_+0,O=_+1,k=_+2;C[w++]=V,C[w++]=O,C[w++]=O,C[w++]=k,C[w++]=k,C[w++]=V}}S.version=g;let R=r.get(p);R&&e.remove(R),r.set(p,S)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function xv(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function _v(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yv(i,e,t){let n=new WeakMap,s=new Ht;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let V=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",V)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let S=a.attributes.position.count*T,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let R=new Float32Array(S*C*4*h),_=new aa(R,S,C,h);_.type=oi,_.needsUpdate=!0;let w=T*4;for(let O=0;O<h;O++){let k=m[O],B=g[O],q=M[O],y=S*C*4*O;for(let W=0;W<k.count;W++){let X=W*w;f===!0&&(s.fromBufferAttribute(k,W),R[y+X+0]=s.x,R[y+X+1]=s.y,R[y+X+2]=s.z,R[y+X+3]=0),p===!0&&(s.fromBufferAttribute(B,W),R[y+X+4]=s.x,R[y+X+5]=s.y,R[y+X+6]=s.z,R[y+X+7]=0),x===!0&&(s.fromBufferAttribute(q,W),R[y+X+8]=s.x,R[y+X+9]=s.y,R[y+X+10]=s.z,R[y+X+11]=q.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new Qe(S,C)},n.set(a,d),a.addEventListener("dispose",V)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function vv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Mv={[Ih]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function Sv(i,e,t,n,s,r){let o=new si(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new jt;u.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let h=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ye(u,h),f=new mr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,T=[],S=!1;this.setSize=function(C,R){o.setSize(C,R),a!==null&&a.setSize(C,R),l!==null&&l.setSize(C,R);for(let _=0;_<T.length;_++){let w=T[_];w.setSize&&w.setSize(C,R)}},this.setEffects=function(C){T=C,S=T.length>0&&T[0].isRenderPass===!0;let R=o.width,_=o.height;T.length>0&&a===null&&(a=new si(R,_,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new si(R,_,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&T.some(V=>V.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new ds(R,_),r===!0&&(c.format=vs,c.type=vr)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let V=0;V<T.length;V++){let O=T[V];O.setSize&&O.setSize(R,_),w&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(C,R){if(m||C.toneMapping===Wi&&T.length===0)return!1;if(M=R,R!==null){let _=R.width,w=R.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return S===!1&&C.setRenderTarget(o),g=C.toneMapping,C.toneMapping=Wi,!0},this.hasRenderPass=function(){return S},this.end=function(C,R){C.toneMapping=g,m=!0;let _=o,w=a;for(let V=0;V<T.length;V++){let O=T[V];O.enabled!==!1&&(O.render(C,w,_,R),O.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(p!==C.outputColorSpace||x!==C.toneMapping){p=C.outputColorSpace,x=C.toneMapping,h.defines={},bt.getTransfer(p)===Ot&&(h.defines.SRGB_TRANSFER="");let V=Mv[x];V&&(h.defines[V]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,C.setRenderTarget(M),C.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Vm=new _n,km=new ds(1,1),Gm=new ma(1),Wm=new aa,Xm=new $c,qm=new pa,vm=[],Mm=[],Sm=new Float32Array(16),Em=new Float32Array(9),bm=new Float32Array(4);function Eo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vm[s];if(r===void 0&&(r=new Float32Array(s),vm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function au(i,e){let t=Mm[e];t===void 0&&(t=new Int32Array(e),Mm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;bm.set(n),i.uniformMatrix2fv(this.addr,!1,bm),Sn(t,n)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Em.set(n),i.uniformMatrix3fv(this.addr,!1,Em),Sn(t,n)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Sm.set(n),i.uniformMatrix4fv(this.addr,!1,Sm),Sn(t,n)}}function Iv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function Nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function cu(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cu(km):r=Vm,t.setTexture2D(e||r,s)}function Hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xm,s)}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cu(Gm):r=qm,t.setTextureCube(e||r,s)}function Vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wm,s)}function kv(i){switch(i){case 5126:return Ev;case 35664:return bv;case 35665:return wv;case 35666:return Tv;case 35674:return Av;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Iv;case 35667:case 35671:return Pv;case 35668:case 35672:return Lv;case 35669:case 35673:return Dv;case 5125:return Nv;case 36294:return Uv;case 36295:return Fv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Vv}}function Gv(i,e){i.uniform1fv(this.addr,e)}function Wv(i,e){let t=Eo(e,this.size,2);i.uniform2fv(this.addr,t)}function Xv(i,e){let t=Eo(e,this.size,3);i.uniform3fv(this.addr,t)}function qv(i,e){let t=Eo(e,this.size,4);i.uniform4fv(this.addr,t)}function Yv(i,e){let t=Eo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jv(i,e){let t=Eo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zv(i,e){let t=Eo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kv(i,e){i.uniform1iv(this.addr,e)}function Jv(i,e){i.uniform2iv(this.addr,e)}function $v(i,e){i.uniform3iv(this.addr,e)}function Qv(i,e){i.uniform4iv(this.addr,e)}function eM(i,e){i.uniform1uiv(this.addr,e)}function tM(i,e){i.uniform2uiv(this.addr,e)}function nM(i,e){i.uniform3uiv(this.addr,e)}function iM(i,e){i.uniform4uiv(this.addr,e)}function sM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cu(km):o=Vm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function rM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xm,r[o])}function oM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cu(Gm):o=qm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function aM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wm,r[o])}function cM(i){switch(i){case 5126:return Gv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return jv;case 35676:return Zv;case 5124:case 35670:return Kv;case 35667:case 35671:return Jv;case 35668:case 35672:return $v;case 35669:case 35673:return Qv;case 5125:return eM;case 36294:return tM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return aM}}var rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kv(t.type)}},od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cM(t.type)}},ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function wm(i,e){i.seq.push(e),i.map[e.id]=e}function lM(i,e,t){let n=i.name,s=n.length;for(id.lastIndex=0;;){let r=id.exec(n),o=id.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wm(t,c===void 0?new rd(a,i,e):new od(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new ad(a),wm(t,h)),t=h}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);lM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Tm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var uM=37297,hM=0;function dM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Am=new xt;function fM(i){bt._getMatrix(Am,bt.workingColorSpace,i);let e=`mat3( ${Am.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+dM(i.getShaderSource(e),a)}else return r}function pM(i,e){let t=fM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mM={[Ih]:"Linear",[Ph]:"Reinhard",[Lh]:"Cineon",[Ta]:"ACESFilmic",[Nh]:"AgX",[Uh]:"Neutral",[Dh]:"Custom"};function gM(i,e){let t=mM[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new b;function xM(){bt.getLuminanceCoefficients(ru);let i=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _M(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function yM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Oa(i){return i!==""}function Cm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Im(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var MM=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(i){return i.replace(MM,SM)}function SM(i,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cd(t)}var EM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(i){return i.replace(EM,bM)}function bM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var wM={[wa]:"SHADOWMAP_TYPE_PCF",[mo]:"SHADOWMAP_TYPE_VSM"};function TM(i){return wM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var AM={[xo]:"ENVMAP_MODE_REFRACTION"};function RM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":AM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var CM={[pl]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[jp]:"ENVMAP_BLENDING_ADD"};function IM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":CM[i.combine]||"ENVMAP_BLENDING_NONE"}function PM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=TM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=RM(t),h=IM(t),d=_M(t),f=yM(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(x=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?Et.tonemapping_pars_fragment:"",t.toneMapping!==Wi?gM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,pM("linearToOutputTexel",t.outputColorSpace),xM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),o=cd(o),o=Cm(o,t),o=Im(o,t),a=cd(a),a=Cm(a,t),a=Im(a,t),o=Pm(o),a=Pm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+o,T=g+m+a,S=Tm(s,s.VERTEX_SHADER,M),C=Tm(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function R(O){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(S)||"",q=s.getShaderInfoLog(C)||"",y=k.trim(),W=B.trim(),X=q.trim(),z=!0,ce=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,C);else{let L=Rm(s,S,"vertex"),j=Rm(s,C,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+y+`
`+L+`
`+j)}else y!==""?et("WebGLProgram: Program Info Log:",y):(W===""||X==="")&&(ce=!1);ce&&(O.diagnostics={runnable:z,programLog:y,vertexShader:{log:W,prefix:x},fragmentShader:{log:X,prefix:m}})}s.deleteShader(S),s.deleteShader(C),_=new Mo(s,p),w=vM(s,p)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(p,uM)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=C,this}var LM=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ud(e),t.set(e,n)),n}},ud=class{constructor(e){this.id=LM++,this.code=e,this.usedTimes=0}};function DM(i){return i===Hs||i===Pa||i===La}function NM(i,e,t,n,s,r){let o=new ao,a=new ld,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,V,O,k,B){let q=O.fog,y=k.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?O.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||W,X),ce=d[_.type],L=n.precision;_.precision!==null&&(L=n.getMaxPrecision(_.precision),L!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",L,"instead."));let j=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,K=j!==void 0?j.length:0,I=0;y.morphAttributes.position!==void 0&&(I=1),y.morphAttributes.normal!==void 0&&(I=2),y.morphAttributes.color!==void 0&&(I=3);let he,Y,fe,pe;if(ce){let Ne=Yi[ce];he=Ne.vertexShader,Y=Ne.fragmentShader}else{he=_.vertexShader,Y=_.fragmentShader;let Ne=a.getVertexShaderStage(_),Nt=a.getFragmentShaderStage(_);a.update(_,Ne,Nt),fe=Ne.id,pe=Nt.id}let J=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),F=k.isInstancedMesh===!0,Z=k.isBatchedMesh===!0,oe=!!_.map,xe=!!_.matcap,se=!!z,me=se&&z.isPMREMTexture===!0,_e=!!_.aoMap,Re=!!_.lightMap,Ge=!!_.bumpMap&&_.wireframe===!1,re=!!_.normalMap,ut=!!_.displacementMap,Oe=!!_.emissiveMap,ft=!!_.metalnessMap,_t=!!_.roughnessMap,tt=_.anisotropy>0,H=_.clearcoat>0,Ve=_.diffuseRoughness>0,Ze=_.dispersion>0,nt=_.retroreflectivity>0,Te=_.iridescence>0,tn=_.sheen>0,st=_.transmission>0,rt=tt&&!!_.anisotropyMap,D=H&&!!_.clearcoatMap,E=H&&!!_.clearcoatNormalMap,Q=H&&!!_.clearcoatRoughnessMap,Me=Ve&&!!_.diffuseRoughnessMap,ge=Te&&!!_.iridescenceMap,Pe=Te&&!!_.iridescenceThicknessMap,ve=tn&&!!_.sheenColorMap,ie=tn&&!!_.sheenRoughnessMap,le=!!_.specularMap,Se=!!_.specularColorMap,U=!!_.specularIntensityMap,de=st&&!!_.transmissionMap,ae=st&&!!_.thicknessMap,Ee=!!_.gradientMap,Ae=!!_.alphaMap,be=_.alphaTest>0,De=!!_.alphaHash,Be=!!_.extensions,we=Wi;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(we=i.toneMapping);let Ke=me?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,gt={shaderID:ce,shaderType:_.type,shaderName:_.name,vertexShader:he,fragmentShader:Y,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:L,batching:Z,batchingColor:Z&&k._colorsTexture!==null,instancing:F,instancingColor:F&&k.instanceColor!==null,instancingMorph:F&&k.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:oe,matcap:xe,envMap:se,envMapMode:se&&z.mapping,envMapPMREM:me,envMapMaxLod:me?Ke.length-1:null,envMapSize:me?Ke[0].width:null,aoMap:_e,lightMap:Re,bumpMap:Ge,normalMap:re,displacementMap:ut,emissiveMap:Oe,normalMapObjectSpace:re&&_.normalMapType===em,normalMapTangentSpace:re&&_.normalMapType===Na,packedNormalMap:re&&_.normalMapType===Na&&DM(_.normalMap.format),metalnessMap:ft,roughnessMap:_t,anisotropy:tt,anisotropyMap:rt,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:Q,diffuseRoughness:Ve,diffuseRoughnessMap:Me,dispersion:Ze,retroreflection:nt,iridescence:Te,iridescenceMap:ge,iridescenceThicknessMap:Pe,sheen:tn,sheenColorMap:ve,sheenRoughnessMap:ie,specularMap:le,specularColorMap:Se,specularIntensityMap:U,transmission:st,transmissionMap:de,thicknessMap:ae,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===go&&_.alphaToCoverage===!1,alphaMap:Ae,alphaTest:be,alphaHash:De,combine:_.combine,mapUv:oe&&f(_.map.channel),aoMapUv:_e&&f(_.aoMap.channel),lightMapUv:Re&&f(_.lightMap.channel),bumpMapUv:Ge&&f(_.bumpMap.channel),normalMapUv:re&&f(_.normalMap.channel),displacementMapUv:ut&&f(_.displacementMap.channel),emissiveMapUv:Oe&&f(_.emissiveMap.channel),metalnessMapUv:ft&&f(_.metalnessMap.channel),roughnessMapUv:_t&&f(_.roughnessMap.channel),anisotropyMapUv:rt&&f(_.anisotropyMap.channel),clearcoatMapUv:D&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(_.sheenRoughnessMap.channel),specularMapUv:le&&f(_.specularMap.channel),specularColorMapUv:Se&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:de&&f(_.transmissionMap.channel),thicknessMapUv:ae&&f(_.thicknessMap.channel),alphaMapUv:Ae&&f(_.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(re||tt),vertexNormals:!!y.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!y.attributes.uv&&(oe||Ae),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||y.attributes.normal===void 0&&re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:N,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:I,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:oe&&_.map.isVideoTexture===!0&&bt.getTransfer(_.map.colorSpace)===Ot,decodeVideoTextureEmissive:Oe&&_.emissiveMap.isVideoTexture===!0&&bt.getTransfer(_.emissiveMap.colorSpace)===Ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Wt,flipSided:_.side===vn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Be&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&_.extensions.multiDraw===!0||Z)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let V in _.defines)w.push(V),w.push(_.defines[V]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let w=d[_.type],V;if(w){let O=Yi[w];V=fm.clone(O.uniforms)}else V=_.uniforms;return V}function T(_,w){let V=u.get(w);return V!==void 0?++V.usedTimes:(V=new PM(i,w,_,s),c.push(V),u.set(w,V)),V}function S(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function C(_){a.remove(_)}function R(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:R}}function UM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function FM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=o(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=m,M.group=g),e++,M}function l(d,f,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let T=a(d,f,p,x,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(d,f,p,x,m,g){let M=a(d,f,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(d,f){t.length>1&&t.sort(d||FM),n.length>1&&n.sort(f||Dm),s.length>1&&s.sort(f||Dm)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function OM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Nm,i.set(n,[o])):s>=r.length?(o=new Nm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function BM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new b,color:new ze};break;case"SpotLight":t={position:new b,direction:new b,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new b,halfWidth:new b,halfHeight:new b};break}return i[e.id]=t,t}}}function HM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zM=0;function VM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kM(i){let e=new BM,t=HM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new b);let s=new b,r=new ot,o=new ot;function a(c){let u=0,h=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,M=0,T=0,S=0,C=0,R=0,_=0,w=0,V=0,O=0;c.sort(VM);for(let B=0,q=c.length;B<q;B++){let y=c[B],W=y.color,X=y.intensity,z=y.distance,ce=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Hs?ce=y.shadow.map.texture:ce=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)u+=W.r*X,h+=W.g*X,d+=W.b*X;else if(y.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(y.sh.coefficients[L],X);O++}else if(y.isSunLight){let L=e.get(y);if(L.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let j=y.shadow,K=t.get(y);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=ce;let I=j.getViewportCount();for(let he=0;he<I;he++)n.sunShadowMatrix[x+he]=j.getMatrix(he),n.sunShadowCascade[x+he]=j._cascadeData[he];x+=I,p++}n.sun[f]=L,f++}else if(y.isDirectionalLight){let L=e.get(y);if(L.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let j=y.shadow,K=t.get(y);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=ce,n.directionalShadowMatrix[m]=y.shadow.matrix,C++}n.directional[m]=L,m++}else if(y.isSpotLight){let L=e.get(y);L.position.setFromMatrixPosition(y.matrixWorld),L.color.copy(W).multiplyScalar(X),L.distance=z,L.coneCos=Math.cos(y.angle),L.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),L.decay=y.decay,n.spot[M]=L;let j=y.shadow;if(y.map&&(n.spotLightMap[w]=y.map,w++,j.updateMatrices(y),y.castShadow&&V++),n.spotLightMatrix[M]=j.matrix,y.castShadow){let K=t.get(y);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=ce,_++}M++}else if(y.isRectAreaLight){let L=e.get(y);L.color.copy(W).multiplyScalar(X),L.halfWidth.set(y.width*.5,0,0),L.halfHeight.set(0,y.height*.5,0),n.rectArea[T]=L,T++}else if(y.isPointLight){let L=e.get(y);if(L.color.copy(y.color).multiplyScalar(y.intensity),L.distance=y.distance,L.decay=y.decay,y.castShadow){let j=y.shadow,K=t.get(y);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,K.shadowCameraNear=j.camera.near,K.shadowCameraFar=j.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=ce,n.pointShadowMatrix[g]=y.shadow.matrix,R++}n.point[g]=L,g++}else if(y.isHemisphereLight){let L=e.get(y);L.skyColor.copy(y.color).multiplyScalar(X),L.groundColor.copy(y.groundColor).multiplyScalar(X),n.hemi[S]=L,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let k=n.hash;(k.sunLength!==f||k.directionalLength!==m||k.pointLength!==g||k.spotLength!==M||k.rectAreaLength!==T||k.hemiLength!==S||k.numSunShadows!==p||k.numDirectionalShadows!==C||k.numPointShadows!==R||k.numSpotShadows!==_||k.numSpotMaps!==w||k.numLightProbes!==O)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-V,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=V,n.numLightProbes=O,k.sunLength=f,k.directionalLength=m,k.pointLength=g,k.spotLength=M,k.rectAreaLength=T,k.hemiLength=S,k.numSunShadows=p,k.numDirectionalShadows=C,k.numPointShadows=R,k.numSpotShadows=_,k.numSpotMaps=w,k.numLightProbes=O,n.version=zM++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let S=c[M];if(S.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),h++}else if(S.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(S.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let C=n.rectArea[x];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Um(i){let e=new kM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function GM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Um(i),e.set(s,[a])):r>=o.length?(a=new Um(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var WM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XM=`uniform sampler2D shadow_pass;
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
}`,qM=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],YM=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],Fm=new ot,Fa=new b,sd=new b;function jM(i,e,t){let n=new Us,s=new Qe,r=new Qe,o=new Ht,a=new il,l=new sl,c={},u=t.maxTextureSize,h={[Gi]:vn,[vn]:Gi,[Wt]:Wt},d=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:WM,fragmentShader:XM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new jt;p.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let g=this.type;this.render=function(R,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===Rp&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);let V=i.getRenderTarget(),O=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),B=i.state;B.setBlending(gr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let q=g!==this.type;q&&_.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(W=>W.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,W=R.length;y<W;y++){let X=R[y],z=X.shadow;if(z===void 0){et("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ce=z.getFrameExtents();s.multiply(ce),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,z.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=L,z.map===null||q===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===mo){if(X.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new si(s.x,s.y,{format:Hs,type:Ai,minFilter:xn,magFilter:xn,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new ds(s.x,s.y,oi),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=ls,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=dn,z.map.depthTexture.magFilter=dn}else X.isPointLight?(z.map=new Ba(s.x),z.map.depthTexture=new ma(s.x,Ti)):(z.map=new si(s.x,s.y),z.map.depthTexture=new ds(s.x,s.y,Ti)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=ls,this.type===wa?(z.map.depthTexture.compareFunction=L?Xh:Wh,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=dn,z.map.depthTexture.magFilter=dn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,w);let K=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let I=0;I<j;I++){let he=z.getCamera(I);if(X.isPointLight){let Y=z.camera,fe=z.matrix,pe=X.distance||Y.far;pe!==Y.far&&(Y.far=pe,Y.updateProjectionMatrix()),Fa.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Fa),sd.copy(Y.position),sd.add(qM[I]),Y.up.copy(YM[I]),Y.lookAt(sd),Y.updateMatrixWorld(),fe.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Fm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Fm,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,I),i.clear();else{I===0&&(i.setRenderTarget(z.map),i.clear());let Y=z.getViewport(I);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),B.viewport(o)}n=z.getFrustum(I),S(_,w,he,X,K,this.type)}z.isPointLightShadow!==!0&&this.type===mo&&M(z,w),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(V,O,k)};function M(R,_){let w=e.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new si(s.x,s.y,{format:Hs,type:Ai}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(_,null,w,d,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(_,null,w,f,x,null)}function T(R,_,w,V){let O=null,k=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(k!==void 0)O=k;else if(O=w.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=O.uuid,q=_.uuid,y=c[B];y===void 0&&(y={},c[B]=y);let W=y[q];W===void 0&&(W=O.clone(),y[q]=W,_.addEventListener("dispose",C)),O=W}if(O.visible=_.visible,O.wireframe=_.wireframe,V===mo?O.side=_.shadowSide!==null?_.shadowSide:_.side:O.side=_.shadowSide!==null?_.shadowSide:h[_.side],O.alphaMap=_.alphaMap,O.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,O.map=_.map,O.clipShadows=_.clipShadows,O.clippingPlanes=_.clippingPlanes,O.clipIntersection=_.clipIntersection,O.displacementMap=_.displacementMap,O.displacementScale=_.displacementScale,O.displacementBias=_.displacementBias,O.wireframeLinewidth=_.wireframeLinewidth,O.linewidth=_.linewidth,w.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let B=i.properties.get(O);B.light=w}return O}function S(R,_,w,V,O,k){if(R.visible===!1)return;if(R.layers.test(O)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&k===mo)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let y=e.update(R),W=R.material;if(Array.isArray(W)){let X=y.groups;for(let z=0,ce=X.length;z<ce;z++){let L=X[z],j=W[L.materialIndex];if(j&&j.visible){let K=T(R,j,V,k);R.onBeforeShadow(i,R,_,w,y,K,L),i.renderBufferDirect(w,null,y,K,R,L),R.onAfterShadow(i,R,_,w,y,K,L)}}}else if(W.visible){let X=T(R,W,V,k);R.onBeforeShadow(i,R,_,w,y,X,null),i.renderBufferDirect(w,null,y,X,R,null),R.onAfterShadow(i,R,_,w,y,X,null)}}let q=R.children;for(let y=0,W=q.length;y<W;y++)S(q[y],_,w,V,O,k)}function C(R){R.target.removeEventListener("dispose",C);for(let w in c){let V=c[w],O=R.target.uuid;O in V&&(V[O].dispose(),delete V[O])}}}function ZM(i,e){function t(){let U=!1,de=new Ht,ae=null,Ee=new Ht(0,0,0,0);return{setMask:function(Ae){ae!==Ae&&!U&&(i.colorMask(Ae,Ae,Ae,Ae),ae=Ae)},setLocked:function(Ae){U=Ae},setClear:function(Ae,be,De,Be,we){we===!0&&(Ae*=Be,be*=Be,De*=Be),de.set(Ae,be,De,Be),Ee.equals(de)===!1&&(i.clearColor(Ae,be,De,Be),Ee.copy(de))},reset:function(){U=!1,ae=null,Ee.set(-1,0,0,0)}}}function n(){let U=!1,de=!1,ae=null,Ee=null,Ae=null;return{setReversed:function(be){if(de!==be){let De=e.get("EXT_clip_control");be?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),de=be;let Be=Ae;Ae=null,this.setClear(Be)}},getReversed:function(){return de},setTest:function(be){be?N(i.DEPTH_TEST):F(i.DEPTH_TEST)},setMask:function(be){ae!==be&&!U&&(i.depthMask(be),ae=be)},setFunc:function(be){if(de&&(be=um[be]),Ee!==be){switch(be){case Gc:i.depthFunc(i.NEVER);break;case Wc:i.depthFunc(i.ALWAYS);break;case Xc:i.depthFunc(i.LESS);break;case eo:i.depthFunc(i.LEQUAL);break;case qc:i.depthFunc(i.EQUAL);break;case Yc:i.depthFunc(i.GEQUAL);break;case jc:i.depthFunc(i.GREATER);break;case Zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=be}},setLocked:function(be){U=be},setClear:function(be){Ae!==be&&(Ae=be,de&&(be=1-be),i.clearDepth(be))},reset:function(){U=!1,ae=null,Ee=null,Ae=null,de=!1}}}function s(){let U=!1,de=null,ae=null,Ee=null,Ae=null,be=null,De=null,Be=null,we=null;return{setTest:function(Ke){U||(Ke?N(i.STENCIL_TEST):F(i.STENCIL_TEST))},setMask:function(Ke){de!==Ke&&!U&&(i.stencilMask(Ke),de=Ke)},setFunc:function(Ke,gt,Ne){(ae!==Ke||Ee!==gt||Ae!==Ne)&&(i.stencilFunc(Ke,gt,Ne),ae=Ke,Ee=gt,Ae=Ne)},setOp:function(Ke,gt,Ne){(be!==Ke||De!==gt||Be!==Ne)&&(i.stencilOp(Ke,gt,Ne),be=Ke,De=gt,Be=Ne)},setLocked:function(Ke){U=Ke},setClear:function(Ke){we!==Ke&&(i.clearStencil(Ke),we=Ke)},reset:function(){U=!1,de=null,ae=null,Ee=null,Ae=null,be=null,De=null,Be=null,we=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,T=null,S=null,C=null,R=null,_=null,w=new ze(0,0,0),V=0,O=!1,k=null,B=null,q=null,y=null,W=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ce=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(L)[1]),z=ce>=1):L.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),z=ce>=2);let j=null,K={},I=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),Y=new Ht().fromArray(I),fe=new Ht().fromArray(he);function pe(U,de,ae,Ee){let Ae=new Uint8Array(4),be=i.createTexture();i.bindTexture(U,be),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<ae;De++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(de+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return be}let J={};J[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(i.DEPTH_TEST),o.setFunc(eo),Ge(!1),re(wh),N(i.CULL_FACE),_e(gr);function N(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function F(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Z(U,de){return d[U]!==de?(i.bindFramebuffer(U,de),d[U]=de,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=de),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=de),!0):!1}function oe(U,de){let ae=p,Ee=!1;if(U){ae=f.get(de),ae===void 0&&(ae=[],f.set(de,ae));let Ae=U.textures;if(ae.length!==Ae.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let be=0,De=Ae.length;be<De;be++)ae[be]=i.COLOR_ATTACHMENT0+be;ae.length=Ae.length,Ee=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(ae)}function xe(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let se={[xr]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};se[Lp]=i.MIN,se[Dp]=i.MAX;let me={[Np]:i.ZERO,[Up]:i.ONE,[Fp]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[zp]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[Op]:i.ONE_MINUS_SRC_COLOR,[Ch]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[Hp]:i.ONE_MINUS_DST_ALPHA,[Gp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(U,de,ae,Ee,Ae,be,De,Be,we,Ke){if(U===gr){m===!0&&(F(i.BLEND),m=!1);return}if(m===!1&&(N(i.BLEND),m=!0),U!==Cp){if(U!==g||Ke!==O){if((M!==xr||C!==xr)&&(i.blendEquation(i.FUNC_ADD),M=xr,C=xr),Ke)switch(U){case go:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",U);break}else switch(U){case go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",U);break}T=null,S=null,R=null,_=null,w.set(0,0,0),V=0,g=U,O=Ke}return}Ae=Ae||de,be=be||ae,De=De||Ee,(de!==M||Ae!==C)&&(i.blendEquationSeparate(se[de],se[Ae]),M=de,C=Ae),(ae!==T||Ee!==S||be!==R||De!==_)&&(i.blendFuncSeparate(me[ae],me[Ee],me[be],me[De]),T=ae,S=Ee,R=be,_=De),(Be.equals(w)===!1||we!==V)&&(i.blendColor(Be.r,Be.g,Be.b,we),w.copy(Be),V=we),g=U,O=!1}function Re(U,de){U.side===Wt?F(i.CULL_FACE):N(i.CULL_FACE);let ae=U.side===vn;de&&(ae=!ae),Ge(ae),U.blending===go&&U.transparent===!1?_e(gr):_e(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ee=U.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):F(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(U){k!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),k=U)}function re(U){U!==Tp?(N(i.CULL_FACE),U!==B&&(U===wh?i.cullFace(i.BACK):U===Ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):F(i.CULL_FACE),B=U}function ut(U){U!==q&&(z&&i.lineWidth(U),q=U)}function Oe(U,de,ae){U?(N(i.POLYGON_OFFSET_FILL),(y!==de||W!==ae)&&(y=de,W=ae,o.getReversed()&&(de=-de,ae=-ae),i.polygonOffset(de,ae))):F(i.POLYGON_OFFSET_FILL)}function ft(U){U?N(i.SCISSOR_TEST):F(i.SCISSOR_TEST)}function _t(U){U===void 0&&(U=i.TEXTURE0+X-1),j!==U&&(i.activeTexture(U),j=U)}function tt(U,de,ae){ae===void 0&&(j===null?ae=i.TEXTURE0+X-1:ae=j);let Ee=K[ae];Ee===void 0&&(Ee={type:void 0,texture:void 0},K[ae]=Ee),(Ee.type!==U||Ee.texture!==de)&&(j!==ae&&(i.activeTexture(ae),j=ae),i.bindTexture(U,de||J[U]),Ee.type=U,Ee.texture=de)}function H(){let U=K[j];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function Ze(){try{i.compressedTexImage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function nt(){try{i.texSubImage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function Te(){try{i.texSubImage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function tn(){try{i.compressedTexSubImage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function rt(){try{i.texStorage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function D(){try{i.texStorage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function E(){try{i.texImage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function Q(){try{i.texImage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function Me(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function ge(U,de){h[U]!==de&&(i.pixelStorei(U,de),h[U]=de)}function Pe(U){Y.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Y.copy(U))}function ve(U){fe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),fe.copy(U))}function ie(U,de){let ae=c.get(de);ae===void 0&&(ae=new WeakMap,c.set(de,ae));let Ee=ae.get(U);Ee===void 0&&(Ee=i.getUniformBlockIndex(de,U.name),i.uniformBlockBinding(de,Ee,Ee),ae.set(U,Ee))}function le(U,de,ae){let Ae=c.get(de).get(U);l[Ae]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,ae),l[Ae]=ae)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},j=null,K={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,T=null,S=null,C=null,R=null,_=null,w=new ze(0,0,0),V=0,O=!1,k=null,B=null,q=null,y=null,W=null,Y.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:F,bindFramebuffer:Z,drawBuffers:oe,useProgram:xe,setBlending:_e,setMaterial:Re,setFlipSided:Ge,setCullFace:re,setLineWidth:ut,setPolygonOffset:Oe,setScissorTest:ft,activeTexture:_t,bindTexture:tt,unbindTexture:H,compressedTexImage2D:Ve,compressedTexImage3D:Ze,texImage2D:E,texImage3D:Q,pixelStorei:ge,getParameter:Me,updateUBOMapping:ie,uniformBlockBinding:le,texStorage2D:rt,texStorage3D:D,texSubImage2D:nt,texSubImage3D:Te,compressedTexSubImage2D:tn,compressedTexSubImage3D:st,scissor:Pe,viewport:ve,reset:Se}}function KM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return m?new OffscreenCanvas(D,E):so("canvas")}function M(D,E,Q){let Me=1,ge=rt(D);if((ge.width>Q||ge.height>Q)&&(Me=Q/Math.max(ge.width,ge.height)),Me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Pe=Math.floor(Me*ge.width),ve=Math.floor(Me*ge.height);d===void 0&&(d=g(Pe,ve));let ie=E?g(Pe,ve):d;return ie.width=Pe,ie.height=ve,ie.getContext("2d").drawImage(D,0,0,Pe,ve),et("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Pe+"x"+ve+")."),ie}else return"data"in D&&et("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),D;return D}function T(D){return D.generateMipmaps}function S(D){i.generateMipmap(D)}function C(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(D,E,Q,Me,ge,Pe=!1){if(D!==null){if(i[D]!==void 0)return i[D];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ve;Me&&(ve=e.get("EXT_texture_norm16"),ve||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=E;if(E===i.RED&&(Q===i.FLOAT&&(ie=i.R32F),Q===i.HALF_FLOAT&&(ie=i.R16F),Q===i.UNSIGNED_BYTE&&(ie=i.R8),Q===i.UNSIGNED_SHORT&&ve&&(ie=ve.R16_EXT),Q===i.SHORT&&ve&&(ie=ve.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ie=i.R8UI),Q===i.UNSIGNED_SHORT&&(ie=i.R16UI),Q===i.UNSIGNED_INT&&(ie=i.R32UI),Q===i.BYTE&&(ie=i.R8I),Q===i.SHORT&&(ie=i.R16I),Q===i.INT&&(ie=i.R32I)),E===i.RG&&(Q===i.FLOAT&&(ie=i.RG32F),Q===i.HALF_FLOAT&&(ie=i.RG16F),Q===i.UNSIGNED_BYTE&&(ie=i.RG8),Q===i.UNSIGNED_SHORT&&ve&&(ie=ve.RG16_EXT),Q===i.SHORT&&ve&&(ie=ve.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ie=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ie=i.RG16UI),Q===i.UNSIGNED_INT&&(ie=i.RG32UI),Q===i.BYTE&&(ie=i.RG8I),Q===i.SHORT&&(ie=i.RG16I),Q===i.INT&&(ie=i.RG32I)),E===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),Q===i.UNSIGNED_INT&&(ie=i.RGB32UI),Q===i.BYTE&&(ie=i.RGB8I),Q===i.SHORT&&(ie=i.RGB16I),Q===i.INT&&(ie=i.RGB32I)),E===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ie=i.RGBA32UI),Q===i.BYTE&&(ie=i.RGBA8I),Q===i.SHORT&&(ie=i.RGBA16I),Q===i.INT&&(ie=i.RGBA32I)),E===i.RGB&&(Q===i.UNSIGNED_SHORT&&ve&&(ie=ve.RGB16_EXT),Q===i.SHORT&&ve&&(ie=ve.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),E===i.RGBA){let le=Pe?ra:bt.getTransfer(ge);Q===i.FLOAT&&(ie=i.RGBA32F),Q===i.HALF_FLOAT&&(ie=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ie=le===Ot?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&ve&&(ie=ve.RGBA16_EXT),Q===i.SHORT&&ve&&(ie=ve.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(D,E){let Q;return D?E===null||E===Ti||E===vr?Q=i.DEPTH24_STENCIL8:E===oi?Q=i.DEPTH32F_STENCIL8:E===yo&&(Q=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ti||E===vr?Q=i.DEPTH_COMPONENT24:E===oi?Q=i.DEPTH_COMPONENT32F:E===yo&&(Q=i.DEPTH_COMPONENT16),Q}function w(D,E){return T(D)===!0||D.isFramebufferTexture&&D.minFilter!==dn&&D.minFilter!==xn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function V(D){let E=new WeakRef(D);n.get(D).__ref=E,p.add(E),x.register(D,E,E)}function O(D){let E=n.get(D).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function k(D){q(D.target)}function B(D){y(D.target)}function q(D){D.removeEventListener("dispose",k),O(D),X(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function y(D){D.removeEventListener("dispose",B),O(D),ce(D)}function W(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?y(E):q(E))}p.clear(),h.clear()}function X(D){let E=n.get(D);if(E.__webglInit===void 0)return;let Q=D.source,Me=f.get(Q);if(Me){let ge=Me[E.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&z(D),Object.keys(Me).length===0&&f.delete(Q)}n.remove(D)}function z(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let Q=D.source,Me=f.get(Q);delete Me[E.__cacheKey],o.memory.textures--}function ce(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Q=D.depthTexture;if(Q&&Q.renderTarget===D&&q(Q),D.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(E.__webglFramebuffer[ge]))for(let Pe=0;Pe<E.__webglFramebuffer[ge].length;Pe++)i.deleteFramebuffer(E.__webglFramebuffer[ge][Pe]);else i.deleteFramebuffer(E.__webglFramebuffer[ge]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ge])}else{if(Array.isArray(E.__webglFramebuffer))for(let ge=0;ge<E.__webglFramebuffer.length;ge++)i.deleteFramebuffer(E.__webglFramebuffer[ge]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ge=0;ge<E.__webglColorRenderbuffer.length;ge++)E.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ge]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Me=D.textures;for(let ge=0,Pe=Me.length;ge<Pe;ge++){let ve=n.get(Me[ge]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(Me[ge])}n.remove(D)}let L=0;function j(){L=0}function K(){return L}function I(D){L=D}function he(){let D=L;return D>=s.maxTextures&&et("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function Y(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function fe(D,E){let Q=n.get(D);if(D.isVideoTexture&&tn(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Q.__version!==D.version){let Me=D.image;if(Me===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(Q,D,E);return}}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+E)}function pe(D,E){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){Re(Q,D,E);return}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+E)}function J(D,E){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){Re(Q,D,E);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+E)}function N(D,E){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){Ge(Q,D,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+E)}let F={[Bi]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},Z={[dn]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[_o]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},oe={[nm]:i.NEVER,[qh]:i.ALWAYS,[im]:i.LESS,[Wh]:i.LEQUAL,[sm]:i.EQUAL,[Xh]:i.GEQUAL,[rm]:i.GREATER,[om]:i.NOTEQUAL};function xe(D,E){if(E.type===oi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===xn||E.magFilter===_o||E.magFilter===yr||E.magFilter===Jn||E.minFilter===xn||E.minFilter===_o||E.minFilter===yr||E.minFilter===Jn)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,F[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,F[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,F[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Z[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Z[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,oe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===dn||E.minFilter!==yr&&E.minFilter!==Jn||E.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function se(D,E){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",k),V(E));let Me=E.source,ge=f.get(Me);ge===void 0&&(ge={},f.set(Me,ge));let Pe=Y(E);if(Pe!==D.__cacheKey){ge[Pe]===void 0&&(ge[Pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ge[Pe].usedTimes++;let ve=ge[D.__cacheKey];ve!==void 0&&(ge[D.__cacheKey].usedTimes--,ve.usedTimes===0&&z(E)),D.__cacheKey=Pe,D.__webglTexture=ge[Pe].texture}return Q}function me(D,E,Q){return Math.floor(Math.floor(D/Q)/E)}function _e(D,E,Q,Me){let Pe=D.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Q,Me,E.data);else{Pe.sort((U,de)=>U.start-de.start);let ve=0;for(let U=1;U<Pe.length;U++){let de=Pe[ve],ae=Pe[U],Ee=de.start+de.count,Ae=me(ae.start,E.width,4),be=me(de.start,E.width,4);ae.start<=Ee+1&&Ae===be&&me(ae.start+ae.count-1,E.width,4)===Ae?de.count=Math.max(de.count,ae.start+ae.count-de.start):(++ve,Pe[ve]=ae)}Pe.length=ve+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let U=0,de=Pe.length;U<de;U++){let ae=Pe[U],Ee=Math.floor(ae.start/4),Ae=Math.ceil(ae.count/4),be=Ee%E.width,De=Math.floor(Ee/E.width),Be=Ae,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,be,De,Be,we,Q,Me,E.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Re(D,E,Q){let Me=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Me=i.TEXTURE_3D);let ge=se(D,E),Pe=E.source;t.bindTexture(Me,D.__webglTexture,i.TEXTURE0+Q);let ve=n.get(Pe);if(Pe.version!==ve.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let we=bt.getPrimaries(bt.workingColorSpace),Ke=E.colorSpace===Ms?null:bt.getPrimaries(E.colorSpace),gt=E.colorSpace===Ms||we===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let le=M(E.image,!1,s.maxTextureSize);le=st(E,le);let Se=r.convert(E.format,E.colorSpace),U=r.convert(E.type),de=R(E.internalFormat,Se,U,E.normalized,E.colorSpace,E.isVideoTexture);xe(Me,E);let ae,Ee=E.mipmaps,Ae=E.isVideoTexture!==!0,be=ve.__version===void 0||ge===!0,De=Pe.dataReady,Be=w(E,le);if(E.isDepthTexture)de=_(E.format===vs,E.type),be&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,de,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,de,le.width,le.height,0,Se,U,null));else if(E.isDataTexture)if(Ee.length>0){Ae&&be&&t.texStorage2D(i.TEXTURE_2D,Be,de,Ee[0].width,Ee[0].height);for(let we=0,Ke=Ee.length;we<Ke;we++)ae=Ee[we],Ae?De&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,ae.width,ae.height,Se,U,ae.data):t.texImage2D(i.TEXTURE_2D,we,de,ae.width,ae.height,0,Se,U,ae.data);E.generateMipmaps=!1}else Ae?(be&&t.texStorage2D(i.TEXTURE_2D,Be,de,le.width,le.height),De&&_e(E,le,Se,U)):t.texImage2D(i.TEXTURE_2D,0,de,le.width,le.height,0,Se,U,le.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ae&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,de,Ee[0].width,Ee[0].height,le.depth);for(let we=0,Ke=Ee.length;we<Ke;we++)if(ae=Ee[we],E.format!==fi)if(Se!==null)if(Ae){if(De)if(E.layerUpdates.size>0){let gt=nd(ae.width,ae.height,E.format,E.type);for(let Ne of E.layerUpdates){let Nt=ae.data.subarray(Ne*gt/ae.data.BYTES_PER_ELEMENT,(Ne+1)*gt/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,Ne,ae.width,ae.height,1,Se,Nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,ae.width,ae.height,le.depth,Se,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,de,ae.width,ae.height,le.depth,0,ae.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,ae.width,ae.height,le.depth,Se,U,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,de,ae.width,ae.height,le.depth,0,Se,U,ae.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ae&&be&&t.texStorage2D(i.TEXTURE_2D,Be,de,Ee[0].width,Ee[0].height);for(let we=0,Ke=Ee.length;we<Ke;we++)ae=Ee[we],E.format!==fi?Se!==null?Ae?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,ae.width,ae.height,Se,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,we,de,ae.width,ae.height,0,ae.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?De&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,ae.width,ae.height,Se,U,ae.data):t.texImage2D(i.TEXTURE_2D,we,de,ae.width,ae.height,0,Se,U,ae.data)}else if(E.isDataArrayTexture)if(Ae){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,de,le.width,le.height,le.depth),De)if(E.layerUpdates.size>0){let we=nd(le.width,le.height,E.format,E.type);for(let Ke of E.layerUpdates){let gt=le.data.subarray(Ke*we/le.data.BYTES_PER_ELEMENT,(Ke+1)*we/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,le.width,le.height,1,Se,U,gt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Se,U,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,le.width,le.height,le.depth,0,Se,U,le.data);else if(E.isData3DTexture)Ae?(be&&t.texStorage3D(i.TEXTURE_3D,Be,de,le.width,le.height,le.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Se,U,le.data)):t.texImage3D(i.TEXTURE_3D,0,de,le.width,le.height,le.depth,0,Se,U,le.data);else if(E.isFramebufferTexture){if(be)if(Ae)t.texStorage2D(i.TEXTURE_2D,Be,de,le.width,le.height);else{let we=le.width,Ke=le.height;for(let gt=0;gt<Be;gt++)t.texImage2D(i.TEXTURE_2D,gt,de,we,Ke,0,Se,U,null),we>>=1,Ke>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let we=i.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),le.parentNode!==we){we.appendChild(le),h.add(E),we.onpaint=Ke=>{let gt=Ke.changedElements;for(let Ne of h)gt.includes(Ne.image)&&(Ne.needsUpdate=!0)},we.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,le);else{let gt=i.RGBA,Ne=i.RGBA,Nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,gt,Ne,Nt,le)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Ae&&be){let we=rt(Ee[0]);t.texStorage2D(i.TEXTURE_2D,Be,de,we.width,we.height)}for(let we=0,Ke=Ee.length;we<Ke;we++)ae=Ee[we],Ae?De&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Se,U,ae):t.texImage2D(i.TEXTURE_2D,we,de,Se,U,ae);E.generateMipmaps=!1}else if(Ae){if(be){let we=rt(le);t.texStorage2D(i.TEXTURE_2D,Be,de,we.width,we.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,U,le)}else t.texImage2D(i.TEXTURE_2D,0,de,Se,U,le);T(E)&&E.mipmapsAutoUpdate===!0&&S(Me),ve.__version=Pe.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Ge(D,E,Q){if(E.image.length!==6)return;let Me=se(D,E),ge=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Q);let Pe=n.get(ge);if(ge.version!==Pe.__version||Me===!0){t.activeTexture(i.TEXTURE0+Q);let ve=bt.getPrimaries(bt.workingColorSpace),ie=E.colorSpace===Ms?null:bt.getPrimaries(E.colorSpace),le=E.colorSpace===Ms||ve===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Se=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,de=[];for(let Ne=0;Ne<6;Ne++)!Se&&!U?de[Ne]=M(E.image[Ne],!0,s.maxCubemapSize):de[Ne]=U?E.image[Ne].image:E.image[Ne],de[Ne]=st(E,de[Ne]);let ae=de[0],Ee=r.convert(E.format,E.colorSpace),Ae=r.convert(E.type),be=R(E.internalFormat,Ee,Ae,E.normalized,E.colorSpace),De=E.isVideoTexture!==!0,Be=Pe.__version===void 0||Me===!0,we=ge.dataReady,Ke=w(E,ae);xe(i.TEXTURE_CUBE_MAP,E);let gt;if(E.isDepthTexture){if(be=_(E.format===vs,E.type),Be)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,ae.width,ae.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,be,ae.width,ae.height,0,Ee,Ae,null)}else if(Se){De&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,be,ae.width,ae.height);for(let Ne=0;Ne<6;Ne++){gt=de[Ne].mipmaps;for(let Nt=0;Nt<gt.length;Nt++){let Qt=gt[Nt];E.format!==fi?Ee!==null?De?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Nt,0,0,Qt.width,Qt.height,Ee,Qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Nt,be,Qt.width,Qt.height,0,Qt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Nt,0,0,Qt.width,Qt.height,Ee,Ae,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Nt,be,Qt.width,Qt.height,0,Ee,Ae,Qt.data)}}}else{if(gt=E.mipmaps,De&&Be){gt.length>0&&Ke++;let Ne=rt(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,be,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(U){De?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,de[Ne].width,de[Ne].height,Ee,Ae,de[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,be,de[Ne].width,de[Ne].height,0,Ee,Ae,de[Ne].data);for(let Nt=0;Nt<gt.length;Nt++){let Di=gt[Nt].image[Ne].image;De?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Nt+1,0,0,Di.width,Di.height,Ee,Ae,Di.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Nt+1,be,Di.width,Di.height,0,Ee,Ae,Di.data)}}else{De?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Ee,Ae,de[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,be,Ee,Ae,de[Ne]);for(let Nt=0;Nt<gt.length;Nt++){let Qt=gt[Nt];De?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Nt+1,0,0,Ee,Ae,Qt.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Nt+1,be,Ee,Ae,Qt.image[Ne])}}}T(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Pe.__version=ge.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function re(D,E,Q,Me,ge,Pe){let ve=r.convert(Q.format,Q.colorSpace),ie=r.convert(Q.type),le=R(Q.internalFormat,ve,ie,Q.normalized,Q.colorSpace),Se=n.get(E),U=n.get(Q);if(U.__renderTarget=E,!Se.__hasExternalTextures){let de=Math.max(1,E.width>>Pe),ae=Math.max(1,E.height>>Pe);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,Pe,le,de,ae,E.depth,0,ve,ie,null):t.texImage2D(ge,Pe,le,de,ae,0,ve,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Te(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ge,U.__webglTexture,0,nt(E)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,ge,U.__webglTexture,Pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(D,E,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let Me=E.depthTexture,ge=Me&&Me.isDepthTexture?Me.type:null,Pe=_(E.stencilBuffer,ge),ve=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(E),Pe,E.width,E.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(E),Pe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,D)}else{let Me=E.textures;for(let ge=0;ge<Me.length;ge++){let Pe=Me[ge],ve=r.convert(Pe.format,Pe.colorSpace),ie=r.convert(Pe.type),le=R(Pe.internalFormat,ve,ie,Pe.normalized,Pe.colorSpace);Te(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(E),le,E.width,E.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(E),le,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,le,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(D,E,Q){let Me=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(E.depthTexture);ge.__renderTarget=E;let Pe=Me?E.depthTexture.image[0]:E.depthTexture.image;(!ge.__webglTexture||Pe.width!==E.width||Pe.height!==E.height)&&(Pe.width=E.width,Pe.height=E.height,E.depthTexture.needsUpdate=!0),Me?N(E.depthTexture,0):fe(E.depthTexture,0);let ve=ge.__webglTexture,ie=nt(E),le=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Se=E.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ls)Te(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,le,ve,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Se,le,ve,0);else if(E.depthTexture.format===vs)Te(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,le,ve,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Se,le,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(D){let E=n.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let Me=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Me){let ge=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Me.removeEventListener("dispose",ge)};Me.addEventListener("dispose",ge),E.__depthDisposeCallback=ge}E.__boundDepthTexture=Me}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(Q)for(let Me=0;Me<6;Me++)Oe(E.__webglFramebuffer[Me],D,Me);else D.texture.mipmaps.length>0?Oe(E.__webglFramebuffer[0],D,0):Oe(E.__webglFramebuffer,D,0);else if(Q){E.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Me]),E.__webglDepthbuffer[Me]===void 0)E.__webglDepthbuffer[Me]=i.createRenderbuffer(),ut(E.__webglDepthbuffer[Me],D,!1);else{let ge=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=E.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Pe)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ut(E.__webglDepthbuffer,D,!1);else{let ge=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(D,E,Q){let Me=n.get(D);E!==void 0&&re(Me.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&ft(D)}function tt(D){let E=D.texture,Q=n.get(D),Me=n.get(E);D.addEventListener("dispose",B),V(D);let ge=D.textures,Pe=D.isWebGLCubeRenderTarget===!0,ve=ge.length>1;if(ve||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=E.version,o.memory.textures++),Pe){Q.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0){Q.__webglFramebuffer[ie]=[];for(let le=0;le<E.mipmaps.length;le++)Q.__webglFramebuffer[ie][le]=i.createFramebuffer()}else Q.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ie=0;ie<E.mipmaps.length;ie++)Q.__webglFramebuffer[ie]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ie=0,le=ge.length;ie<le;ie++){let Se=n.get(ge[ie]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Te(D)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ie=0;ie<ge.length;ie++){let le=ge[ie];Q.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ie]);let Se=r.convert(le.format,le.colorSpace),U=r.convert(le.type),de=R(le.internalFormat,Se,U,le.normalized,le.colorSpace,D.isXRRenderTarget===!0),ae=nt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,de,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(Q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),xe(i.TEXTURE_CUBE_MAP,E);for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)re(Q.__webglFramebuffer[ie][le],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,le);else re(Q.__webglFramebuffer[ie],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);T(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ie=0,le=ge.length;ie<le;ie++){let Se=ge[ie],U=n.get(Se),de=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(de=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,U.__webglTexture),xe(de,Se),re(Q.__webglFramebuffer,D,Se,i.COLOR_ATTACHMENT0+ie,de,0),T(Se)&&S(de)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,Me.__webglTexture),xe(ie,E),E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)re(Q.__webglFramebuffer[le],D,E,i.COLOR_ATTACHMENT0,ie,le);else re(Q.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,ie,0);T(E)?S(ie):E.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&ft(D)}function H(D){let E=D.textures;for(let Q=0,Me=E.length;Q<Me;Q++){let ge=E[Q];if(T(ge)&&ge.mipmapsAutoUpdate===!0){let Pe=C(D),ve=n.get(ge).__webglTexture;t.bindTexture(Pe,ve),S(Pe),t.unbindTexture()}}}let Ve=[];function Ze(D){if(D.samples>0){if(Te(D)===!1){let E=D.textures,Q=D.width,Me=D.height,ge=i.COLOR_BUFFER_BIT,Pe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(D),ie=E.length>1;if(ie)for(let Se=0;Se<E.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Se=0;Se<E.length;Se++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Se]);let U=n.get(E[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,Q,Me,0,0,Q,Me,ge,i.NEAREST),l===!0&&(Ve.length=0,Ve.push(i.COLOR_ATTACHMENT0+Se),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ve.push(Pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Se=0;Se<E.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Se]);let U=n.get(E[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function nt(D){return Math.min(s.maxSamples,D.samples)}function Te(D){let E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function tn(D){let E=o.render.frame;u.get(D)!==E&&(u.set(D,E),D.update())}function st(D,E){let Q=D.colorSpace,Me=D.format,ge=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==Wn&&Q!==Ms&&(bt.getTransfer(Q)===Ot?(Me!==fi||ge!==$n)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",Q)),E}function rt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=j,this.getTextureUnits=K,this.setTextureUnits=I,this.setTexture2D=fe,this.setTexture2DArray=pe,this.setTexture3D=J,this.setTextureCube=N,this.rebindTextures=_t,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Te,this.dispose=W}function JM(i,e){function t(n,s=Ms){let r,o=bt.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===yo)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===kh)return i.RGB;if(n===fi)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===Hs)return i.RG;if(n===El)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Ia)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Tl||n===Al||n===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Pa||n===Nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Il)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===Hl||n===zl||n===Vl||n===kl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Kl||n===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Ql||n===La||n===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $M=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QM=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zi({vertexShader:$M,fragmentShader:QM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new hd,g={},M=t.getContextAttributes(),T=null,S=null,C=[],R=[],_=new Qe,w=null,V=null,O=new gn;O.viewport=new Ht;let k=new gn;k.viewport=new Ht;let B=[O,k],q=new hl,y=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let fe=C[Y];return fe===void 0&&(fe=new co,C[Y]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Y){let fe=C[Y];return fe===void 0&&(fe=new co,C[Y]=fe),fe.getGripSpace()},this.getHand=function(Y){let fe=C[Y];return fe===void 0&&(fe=new co,C[Y]=fe),fe.getHandSpace()};function X(Y){let fe=R.indexOf(Y.inputSource);if(fe===-1)return;let pe=C[fe];pe!==void 0&&(pe.update(Y.inputSource,Y.frame,c||o),pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ce);for(let Y=0;Y<C.length;Y++){let fe=R[Y];fe!==null&&(R[Y]=null,C[Y].disconnect(fe))}y=null,W=null,m.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(T),f=null,d=null,h=null,s=null,S=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),V!==null){let Y=V.camera;Y.fov=V.fov,Y.zoom=V.zoom,Y.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ce),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,J=null,N=null;M.depth&&(N=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=M.stencil?vs:ls,J=M.stencil?vr:Ti);let F={colorFormat:t.RGBA8,depthFormat:N,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(F),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new si(d.textureWidth,d.textureHeight,{format:fi,type:$n,depthTexture:new ds(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new si(f.framebufferWidth,f.framebufferHeight,{format:fi,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ce(Y){for(let fe=0;fe<Y.removed.length;fe++){let pe=Y.removed[fe],J=R.indexOf(pe);J>=0&&(R[J]=null,C[J].disconnect(pe))}for(let fe=0;fe<Y.added.length;fe++){let pe=Y.added[fe],J=R.indexOf(pe);if(J===-1){for(let F=0;F<C.length;F++)if(F>=R.length){R.push(pe),J=F;break}else if(R[F]===null){R[F]=pe,J=F;break}if(J===-1)break}let N=C[J];N&&N.connect(pe)}}function L(Y,fe){fe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(fe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let fe=Y.near,pe=Y.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),q.near=k.near=O.near=fe,q.far=k.far=O.far=pe,(y!==q.near||W!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),y=q.near,W=q.far),q.layers.mask=Y.layers.mask|6,O.layers.mask=q.layers.mask&-5,k.layers.mask=q.layers.mask&-3;let J=Y.parent,N=q.cameras;L(q,J);for(let F=0;F<N.length;F++)L(N[F],J);q.projectionMatrix.copy(O.projectionMatrix),q.projectionMatrixInverse.copy(O.projectionMatrixInverse),V===null&&Y.isPerspectiveCamera&&(V={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,q,J)};function j(Y,fe,pe){pe===null?Y.matrix.copy(fe.matrixWorld):(Y.matrix.copy(pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(fe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(fe.projectionMatrix),Y.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=or*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(Y){return g[Y]};let K=null;function I(Y,fe){if(u=fe.getViewerPose(c||o),p=fe,u!==null){let pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let J=!1;pe.length!==q.cameras.length&&(q.cameras.length=0,J=!0);for(let oe=0;oe<pe.length;oe++){let xe=pe[oe],se=null;if(f!==null)se=f.getViewport(xe);else{let _e=h.getViewSubImage(d,xe);se=_e.viewport,oe===0&&(e.setRenderTargetTextures(S,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(S))}let me=B[oe];me===void 0&&(me=new gn,me.layers.enable(oe),me.viewport=new Ht,B[oe]=me),me.matrix.fromArray(xe.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(xe.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(se.x,se.y,se.width,se.height),oe===0&&(q.matrix.copy(me.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),J===!0&&q.cameras.push(me)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let oe=h.getDepthInformation(pe[0]);oe&&oe.isValid&&oe.texture&&m.init(oe,s.renderState)}if(N&&N.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let oe=0;oe<pe.length;oe++){let xe=pe[oe].camera;if(xe){let se=g[xe];se||(se=new ga,g[xe]=se);let me=h.getCameraImage(xe);se.sourceTexture=me}}}}for(let pe=0;pe<C.length;pe++){let J=R[pe],N=C[pe];J!==null&&N!==void 0&&N.update(J,fe,c||o)}K&&K(Y,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let he=new Om;he.setAnimationLoop(I),this.setAnimationLoop=function(Y){K=Y},this.dispose=function(){}}},eS=new ot,Ym=new xt;Ym.set(-1,0,0,0,1,0,0,0,1);function tS(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Qh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),T=M.envMap,S=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(eS.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ym),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nS(i,e,t,n){let s={},r={};function o(M,T){let S=T.program;n.uniformBlockBinding(M,S,s[M.id])}function a(M,T){let S=s[M.id];S===void 0&&(p(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",m));let C=T.program;n.updateUBOMapping(M,C);let R=e.render.frame;r[M.id]!==R&&(c(M),r[M.id]=R)}function l(M){let T=i.createBuffer(),S=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],S=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let R=0,_=S.length;R<_;R++){let w=S[R];if(Array.isArray(w))for(let V=0,O=w.length;V<O;V++)u(w[V],R,V,C);else u(w,R,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,T,S,C){if(d(M,T,S,C)===!0){let R=M.__offset,_=M.value;if(Array.isArray(_)){let w=0;for(let V=0;V<_.length;V++){let O=_[V],k=x(O,!0);h(O,M.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,M.__data)}}function h(M,T,S){typeof M=="number"||typeof M=="boolean"?T[S]=M:M.isMatrix3?(T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-S),S):M.toArray(T,S)}function d(M,T,S,C){let R=M.value,_=T+"_"+S;if(Array.isArray(R)){C[_]===void 0&&(C[_]=[]);let w=C[_],V=!1;for(let O=0;O<R.length;O++)f(R[O],w,O)===!0&&(V=!0);return V}return f(R,C,_)}function f(M,T,S){if(T[S]===void 0)return typeof M=="number"||typeof M=="boolean"?T[S]=M:ArrayBuffer.isView(M)?T[S]=M.slice():T[S]=M.clone(),!0;{let C=T[S];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return T[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function p(M){let T=M.uniforms,S=0,C=16;for(let _=0,w=T.length;_<w;_++){let V=Array.isArray(T[_])?T[_]:[T[_]];for(let O=0,k=V.length;O<k;O++){let B=V[O],q=Array.isArray(B.value)?B.value:[B.value],y=Array.isArray(T[_])||Array.isArray(B.value),W=S;for(let z=0,ce=q.length;z<ce;z++){let L=q[z],j=x(L,y),K=S%C,I=K%j.boundary,he=K+I;S+=I,he!==0&&C-he<j.storage&&(S+=C-he),z===0&&(W=S),S+=j.storage}let X=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new X((S-W)/Float32Array.BYTES_PER_ELEMENT),B.__offset=W}}let R=S%C;return R>0&&(S+=C-R),M.__size=S,M.__cache={},this}function x(M,T){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):et("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var iS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function sS(){return qi===null&&(qi=new uo(iS,16,16,Hs,Ai),qi.name="DFG_LUT",qi.minFilter=xn,qi.magFilter=xn,qi.wrapS=hi,qi.wrapT=hi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var ou=class{constructor(e={}){let{canvas:t=am(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=$n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([bl,El,Sl]),g=new Set([$n,Ti,yo,vr,yl,vl]),M=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,R=null,_=[],w=[],V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,B=null,q=null,y=null,W=null;this._outputColorSpace=Dt;let X=0,z=0,ce=null,L=-1,j=null,K=new Ht,I=new Ht,he=null,Y=new ze(0),fe=0,pe=t.width,J=t.height,N=1,F=null,Z=null,oe=new Ht(0,0,pe,J),xe=new Ht(0,0,pe,J),se=!1,me=new Us,_e=new Qc,Re=!1,Ge=!1,re=new ot,ut=new b,Oe=new Ht,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function tt(){return ce===null?N:1}let H=n;function Ve(A,G){return t.getContext(A,G)}let Ze,nt,Te,tn,st,rt,D,E,Q,Me,ge,Pe,ve,ie,le,Se,U,de,ae,Ee,Ae,be,De;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),H===null){let G="webgl2";if(H=Ve(G,A),H===null)throw Ve(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(A){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),dt("WebGLRenderer: "+A.message),A}function Be(){Ze=new mv(H),Ze.init(),Ae=new JM(H,Ze),nt=new sv(H,Ze,e,Ae),Te=new ZM(H,Ze),nt.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),q=H.createFramebuffer(),y=H.createFramebuffer(),W=H.createFramebuffer(),tn=new _v(H),st=new UM,rt=new KM(H,Ze,Te,st,nt,Ae,tn),D=new pv(O),E=new vx(H),be=new nv(H,E),Q=new gv(H,E,tn,be),Me=new vv(H,Q,E,be,tn),de=new yv(H,nt,rt),le=new rv(st),ge=new NM(O,D,Ze,nt,be,le),Pe=new tS(O,st),ve=new OM,ie=new GM(Ze),U=new tv(O,D,Te,Me,p,l),Se=new jM(O,Me,nt),De=new nS(H,tn,nt,Te),ae=new iv(H,Ze,tn),Ee=new xv(H,Ze,tn),tn.programs=ge.programs,O.capabilities=nt,O.extensions=Ze,O.properties=st,O.renderLists=ve,O.shadowMap=Se,O.state=Te,O.info=tn}x!==$n&&(V=new Sv(x,t.width,t.height,a,s,r));let we=new dd(O,H);this.xr=we,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=Ze.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ze.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(pe,J,!1))},this.getSize=function(A){return A.set(pe,J)},this.setSize=function(A,G,ue=!0){if(we.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=A,J=G,t.width=Math.floor(A*N),t.height=Math.floor(G*N),ue===!0&&(t.style.width=A+"px",t.style.height=G+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(pe*N,J*N).floor()},this.setDrawingBufferSize=function(A,G,ue){pe=A,J=G,N=ue,t.width=Math.floor(A*ue),t.height=Math.floor(G*ue),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(x===$n){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(K)},this.getViewport=function(A){return A.copy(oe)},this.setViewport=function(A,G,ue,$){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,G,ue,$),Te.viewport(K.copy(oe).multiplyScalar(tt()).round())},this.getScissor=function(A){return A.copy(xe)},this.setScissor=function(A,G,ue,$){A.isVector4?xe.set(A.x,A.y,A.z,A.w):xe.set(A,G,ue,$),Te.scissor(I.copy(xe).multiplyScalar(tt()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(A){Te.setScissorTest(se=A)},this.setOpaqueSort=function(A){F=A},this.setTransparentSort=function(A){Z=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ue=!0){let $=0;if(A){let ne=!1;if(ce!==null){let Le=ce.texture.format;ne=m.has(Le)}if(ne){let Le=ce.texture.type,He=g.has(Le),Ce=U.getClearColor(),Ue=U.getClearAlpha(),qe=Ce.r,pt=Ce.g,Tt=Ce.b;He?(M[0]=qe,M[1]=pt,M[2]=Tt,M[3]=Ue,H.clearBufferuiv(H.COLOR,0,M)):(T[0]=qe,T[1]=pt,T[2]=Tt,T[3]=Ue,H.clearBufferiv(H.COLOR,0,T))}else $|=H.COLOR_BUFFER_BIT}G&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),U.dispose(),ve.dispose(),ie.dispose(),rt.dispose(),st.dispose(),D.dispose(),Me.dispose(),Q.dispose(),be.dispose(),De.dispose(),ge.dispose(),we.dispose(),we.removeEventListener("sessionstart",In),we.removeEventListener("sessionend",ac),Ni.stop()};function Ke(A){A.preventDefault(),oa("WebGLRenderer: Context Lost."),k=!0}function gt(){oa("WebGLRenderer: Context Restored."),k=!1;let A=tn.autoReset,G=Se.enabled,ue=Se.autoUpdate,$=Se.needsUpdate,ne=Se.type;Be(),tn.autoReset=A,Se.enabled=G,Se.autoUpdate=ue,Se.needsUpdate=$,Se.type=ne}function Ne(A){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Nt(A){let G=A.target;G.removeEventListener("dispose",Nt),Qt(G)}function Qt(A){Di(A),st.remove(A)}function Di(A){let G=st.get(A).programs;G!==void 0&&(G.forEach(function(ue){ge.releaseProgram(ue)}),A.isShaderMaterial&&ge.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ue,$,ne,Le){G===null&&(G=ft);let He=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ce=Df(A,G,ue,$,ne);Te.setMaterial($,He);let Ue=ue.index,qe=1;if($.wireframe===!0){if(Ue=Q.getWireframeAttribute(ue),Ue===void 0)return;qe=2}let pt=ue.drawRange,Tt=ue.attributes.position,Xe=pt.start*qe,At=(pt.start+pt.count)*qe;Le!==null&&(Xe=Math.max(Xe,Le.start*qe),At=Math.min(At,(Le.start+Le.count)*qe)),Ue!==null?(Xe=Math.max(Xe,0),At=Math.min(At,Ue.count)):Tt!=null&&(Xe=Math.max(Xe,0),At=Math.min(At,Tt.count));let cn=At-Xe;if(cn<0||cn===1/0)return;be.setup(ne,$,Ce,ue,Ue);let kt,It=ae;if(Ue!==null&&(kt=E.get(Ue),It=Ee,It.setIndex(kt)),ne.isMesh)$.wireframe===!0?(Te.setLineWidth($.wireframeLinewidth*tt()),It.setMode(H.LINES)):It.setMode(H.TRIANGLES);else if(ne.isLine){let Pn=$.linewidth;Pn===void 0&&(Pn=1),Te.setLineWidth(Pn*tt()),ne.isLineSegments?It.setMode(H.LINES):ne.isLineLoop?It.setMode(H.LINE_LOOP):It.setMode(H.LINE_STRIP)}else ne.isPoints?It.setMode(H.POINTS):ne.isSprite&&It.setMode(H.TRIANGLES);if(ne.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))It.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Pn=ne._multiDrawStarts,P=ne._multiDrawCounts,ee=ne._multiDrawCount,te=Ue?E.get(Ue).bytesPerElement:1,Ie=st.get($).currentProgram.getUniforms();for(let ke=0;ke<ee;ke++)Ie.setValue(H,"_gl_DrawID",ke),It.render(Pn[ke]/te,P[ke])}else if(ne.isInstancedMesh)It.renderInstances(Xe,cn,ne.count);else if(ue.isInstancedBufferGeometry){let Pn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,P=Math.min(ue.instanceCount,Pn);It.renderInstances(Xe,cn,P)}else It.render(Xe,cn)};function Qi(A,G,ue,$){B!==null&&A.isNodeMaterial&&B.setObject($,A),Re===!0&&le.setState(A,ue,!1),A.transparent===!0&&A.side===Wt&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,Ui(A,G,$),A.side=Gi,A.needsUpdate=!0,Ui(A,G,$),A.side=Wt):Ui(A,G,$)}this.compile=function(A,G,ue=null){ue===null&&(ue=A),B!==null&&B.renderStart(A,G,ue),R=ie.get(ue),R.init(G),w.push(R),ue.traverseVisible(function(ne){ne.isLight&&ne.layers.test(G.layers)&&(R.pushLight(ne),ne.castShadow&&R.pushShadow(ne))}),A!==ue&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(G.layers)&&(R.pushLight(ne),ne.castShadow&&R.pushShadow(ne))}),R.setupLights(),B!==null&&B.updateLights(R.state.lightsArray),Ge=this.localClippingEnabled,Re=le.init(this.clippingPlanes,Ge),Re===!0&&le.setGlobalState(this.clippingPlanes,G),B!==null&&Se.render(R.state.shadowsArray,ue,G);let $=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Le=ne.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){let Ce=Le[He];Qi(Ce,ue,G,ne),$.add(Ce)}else Qi(Le,ue,G,ne),$.add(Le)}),R=w.pop(),B!==null&&B.renderEnd(),$},this.compileAsync=function(A,G,ue=null){let $=this.compile(A,G,ue);return new Promise(ne=>{function Le(){if($.forEach(function(He){let Ue=st.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&$.delete(He)}),$.size===0){ne(A);return}setTimeout(Le,10)}Ze.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Lr=null;function oc(A){Lr&&Lr(A)}function In(){Ni.stop()}function ac(){Ni.start()}let Ni=new Om;Ni.setAnimationLoop(oc),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(A){Lr=A,we.setAnimationLoop(A),A===null?Ni.stop():Ni.start()},we.addEventListener("sessionstart",In),we.addEventListener("sessionend",ac),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;B!==null&&B.renderStart(A,G);let ue=we.enabled===!0&&we.isPresenting===!0,$=V!==null&&(ce===null||ue)&&V.begin(O,ce);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(G),G=we.getCamera()),A.isScene===!0&&A.onBeforeRender(O,A,G,ce),R=ie.get(A,w.length),R.init(G),R.state.textureUnits=rt.getTextureUnits(),w.push(R),re.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?_e.setFromArrayCamera(G):me.setFromProjectionMatrix(re,di,G.reversedDepth),Ge=this.localClippingEnabled,Re=le.init(this.clippingPlanes,Ge),C=ve.get(A,_.length),C.init(),_.push(C),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let He=O.xr.getDepthSensingMesh();He!==null&&Dr(He,G,-1/0,O.sortObjects)}Dr(A,G,0,O.sortObjects),C.finish(),B!==null&&B.updateLights(R.state.lightsArray),O.sortObjects===!0&&C.sort(F,Z),_t=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,_t&&U.addToRenderList(C,A),this.info.autoReset===!0&&this.info.reset(),Re===!0&&le.beginShadows();let ne=R.state.shadowsArray;if(Se.render(ne,A,G),Re===!0&&le.endShadows(),($&&V.hasRenderPass())===!1){let He=C.opaque,Ce=C.transmissive;if(R.setupLights(),G.isArrayCamera){let Ue=G.cameras;if(Ce.length>0)for(let qe=0,pt=Ue.length;qe<pt;qe++){let Tt=Ue[qe];Go(He,Ce,A,Tt)}_t&&U.render(A);for(let qe=0,pt=Ue.length;qe<pt;qe++){let Tt=Ue[qe];cc(C,A,Tt,Tt.viewport)}}else Ce.length>0&&Go(He,Ce,A,G),_t&&U.render(A),cc(C,A,G)}ce!==null&&z===0&&(rt.updateMultisampleRenderTarget(ce),rt.updateRenderTargetMipmap(ce)),$&&V.end(O),A.isScene===!0&&A.onAfterRender(O,A,G),be.resetDefaultState(),L=-1,j=null,w.pop(),w.length>0?(R=w[w.length-1],rt.setTextureUnits(R.state.textureUnits),Re===!0&&le.setGlobalState(O.clippingPlanes,R.state.camera)):R=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,B!==null&&B.renderEnd()};function Dr(A,G,ue,$){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ue=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){let He=G.isArrayCamera?_e:me;if(!A.frustumCulled||A.intersectsFrustum(He)){$&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(re);let Ce=Me.update(A),Ue=A.material;Ue.visible&&C.push(A,Ce,Ue,ue,Oe.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let He=G.isArrayCamera?_e:me;if(!A.frustumCulled||A.intersectsFrustum(He)){let Ce=Me.update(A),Ue=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Oe.copy(Ce.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(re)),Array.isArray(Ue)){let qe=Ce.groups;for(let pt=0,Tt=qe.length;pt<Tt;pt++){let Xe=qe[pt],At=Ue[Xe.materialIndex];At&&At.visible&&C.push(A,Ce,At,ue,Oe.z,Xe,G)}}else Ue.visible&&C.push(A,Ce,Ue,ue,Oe.z,null,G)}}}let Le=A.children;for(let He=0,Ce=Le.length;He<Ce;He++)Dr(Le[He],G,ue,$)}function cc(A,G,ue,$){let{opaque:ne,transmissive:Le,transparent:He}=A;R.setupLightsView(ue),Re===!0&&le.setGlobalState(O.clippingPlanes,ue),$&&Te.viewport(K.copy($)),ne.length>0&&js(ne,G,ue),Le.length>0&&js(Le,G,ue),He.length>0&&js(He,G,ue),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Go(A,G,ue,$){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[$.id]===void 0){let Xe=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[$.id]=new si(1,1,{generateMipmaps:!0,type:Xe?Ai:$n,minFilter:Jn,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Le=R.state.transmissionRenderTarget[$.id],He=$.viewport||K;Le.setSize(He.z*O.transmissionResolutionScale,He.w*O.transmissionResolutionScale);let Ce=O.getRenderTarget(),Ue=O.getActiveCubeFace(),qe=O.getActiveMipmapLevel();O.setRenderTarget(Le),O.getClearColor(Y),fe=O.getClearAlpha(),fe<1&&O.setClearColor(16777215,.5),O.clear(),_t&&U.render(ue);let pt=O.toneMapping;O.toneMapping=Wi;let Tt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),R.setupLightsView($),Re===!0&&le.setGlobalState(O.clippingPlanes,$),js(A,ue,$),rt.updateMultisampleRenderTarget(Le),rt.updateRenderTargetMipmap(Le),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let At=0,cn=G.length;At<cn;At++){let kt=G[At],{object:It,geometry:Pn,material:P,group:ee}=kt;if(P.side===Wt&&It.layers.test($.layers)){let te=P.side;P.side=vn,P.needsUpdate=!0,lc(It,ue,$,Pn,P,ee),P.side=te,P.needsUpdate=!0,Xe=!0}}Xe===!0&&(rt.updateMultisampleRenderTarget(Le),rt.updateRenderTargetMipmap(Le))}O.setRenderTarget(Ce,Ue,qe),O.setClearColor(Y,fe),Tt!==void 0&&($.viewport=Tt),O.toneMapping=pt}function js(A,G,ue){let $=G.isScene===!0?G.overrideMaterial:null;for(let ne=0,Le=A.length;ne<Le;ne++){let He=A[ne],{object:Ce,geometry:Ue,group:qe}=He,pt=He.material;pt.allowOverride===!0&&$!==null&&(pt=$),Ce.layers.test(ue.layers)&&lc(Ce,G,ue,Ue,pt,qe)}}function lc(A,G,ue,$,ne,Le){B!==null&&ne.isNodeMaterial&&B.setObject(A,ne),A.onBeforeRender(O,G,ue,$,ne,Le),A.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(O,G,ue,$,A,Le),ne.transparent===!0&&ne.side===Wt&&ne.forceSinglePass===!1?(ne.side=vn,ne.needsUpdate=!0,O.renderBufferDirect(ue,G,$,ne,A,Le),ne.side=Gi,ne.needsUpdate=!0,O.renderBufferDirect(ue,G,$,ne,A,Le),ne.side=Wt):O.renderBufferDirect(ue,G,$,ne,A,Le),A.onAfterRender(O,G,ue,$,ne,Le)}function uc(A){let G=0;for(let ue of A)ue.texture!==null&&G++;return G}function Ui(A,G,ue){G.isScene!==!0&&(G=ft);let $=st.get(A),ne=R.state.lights,Le=R.state.shadowsArray,He=ne.state.version,Ce=ge.getParameters(A,ne.state,Le,G,ue,R.state.lightProbeGridArray),Ue=ge.getProgramCacheKey(Ce),qe=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let pt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=D.get(A.envMap||$.environment,pt),$.envMapRotation=$.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",Nt),qe=new Map,$.programs=qe,$.programVariants=new Map);let Tt=qe.get(Ue);if(Tt!==void 0){if($.currentProgram===Tt&&$.lightsStateVersion===He)return Ks(A,Ce),Tt}else Ce.uniforms=ge.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,ue,Ce),A.onBeforeCompile(Ce,O),Tt=ge.acquireProgram(Ce,Ue),qe.set(Ue,Tt),$.uniforms=Ce.uniforms;let Xe=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=le.uniform),Ks(A,Ce),$.needsLights=Nf(A),$.lightsStateVersion=He,$.needsLights&&(Xe.ambientLightColor.value=ne.state.ambient,Xe.lightProbe.value=ne.state.probe,Xe.sunLights.value=ne.state.sun,Xe.sunLightShadows.value=ne.state.sunShadow,Xe.directionalLights.value=ne.state.directional,Xe.directionalLightShadows.value=ne.state.directionalShadow,Xe.spotLights.value=ne.state.spot,Xe.spotLightShadows.value=ne.state.spotShadow,Xe.rectAreaLights.value=ne.state.rectArea,Xe.ltc_1.value=ne.state.rectAreaLTC1,Xe.ltc_2.value=ne.state.rectAreaLTC2,Xe.pointLights.value=ne.state.point,Xe.pointLightShadows.value=ne.state.pointShadow,Xe.hemisphereLights.value=ne.state.hemi,Xe.sunShadowMatrix.value=ne.state.sunShadowMatrix,Xe.sunShadowCascade.value=ne.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ne.state.spotLightMatrix,Xe.spotLightMap.value=ne.state.spotLightMap,Xe.pointShadowMatrix.value=ne.state.pointShadowMatrix),$.numLightProbeGrids=uc(R.state.lightProbeGridArray),$.currentProgram=Tt,$.uniformsList=null,Tt}function hc(A,G,ue,$,ne){let Le=st.get(A),He=Le.currentProgram.id+","+$+","+ne,Ce=Le.programVariants.get(He);return Ce===void 0?(Ce=Ui(A,G,ue),Le.programVariants.set(He,Ce)):(Le.currentProgram=Ce,Le.uniformsList=null,Le.outputColorSpace=$,Le.toneMapping=ne),Ce}function Zs(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Mo.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Ks(A,G){let ue=st.get(A);ue.outputColorSpace=G.outputColorSpace,ue.batching=G.batching,ue.batchingColor=G.batchingColor,ue.instancing=G.instancing,ue.instancingColor=G.instancingColor,ue.instancingMorph=G.instancingMorph,ue.skinning=G.skinning,ue.morphTargets=G.morphTargets,ue.morphNormals=G.morphNormals,ue.morphColors=G.morphColors,ue.morphTargetsCount=G.morphTargetsCount,ue.numClippingPlanes=G.numClippingPlanes,ue.numIntersection=G.numClipIntersection,ue.vertexAlphas=G.vertexAlphas,ue.vertexTangents=G.vertexTangents,ue.toneMapping=G.toneMapping}function Df(A,G,ue,$,ne){G.isScene!==!0&&(G=ft),rt.resetTextureUnits();let Le=G.fog,He=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Ce=ce===null?O.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:bt.workingColorSpace,Ue=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,qe=D.get($.envMap||He,Ue),pt=$.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Tt=!!ue.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xe=!!ue.morphAttributes.position,At=!!ue.morphAttributes.normal,cn=!!ue.morphAttributes.color,kt=Wi;$.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(kt=O.toneMapping);let It=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Pn=It!==void 0?It.length:0,P=st.get($),ee=R.state.lights;if(Re===!0&&(Ge===!0||A!==j)){let Lt=A===j&&$.id===L;le.setState($,A,Lt)}let te=!1,Ie=!1;$.version===P.__version?P.needsLights&&P.lightsStateVersion!==ee.state.version||ne.isBatchedMesh&&P.batching===!1||!ne.isBatchedMesh&&P.batching===!0||ne.isBatchedMesh&&P.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&P.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&P.instancing===!1||!ne.isInstancedMesh&&P.instancing===!0||ne.isSkinnedMesh&&P.skinning===!1||!ne.isSkinnedMesh&&P.skinning===!0||ne.isInstancedMesh&&P.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&P.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&P.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&P.instancingMorph===!1&&ne.morphTexture!==null||P.envMap!==qe||$.fog===!0&&P.fog!==Le||P.numClippingPlanes!==void 0&&(P.numClippingPlanes!==le.numPlanes||P.numIntersection!==le.numIntersection)||P.vertexAlphas!==pt||P.vertexTangents!==Tt||P.morphTargets!==Xe||P.morphNormals!==At||P.morphColors!==cn||P.morphTargetsCount!==Pn||P.numLightProbeGrids!==uc(R.state.lightProbeGridArray)?te=!0:(P.outputColorSpace!==Ce||P.toneMapping!==kt)&&(Ie=!0):(te=!0,P.__version=$.version);let ke=P.currentProgram;(te===!0||Ie===!0)&&(ke=Ie===!0?hc($,G,ne,Ce,kt):Ui($,G,ne),B&&$.isNodeMaterial&&B.onUpdateProgram($,ke,P));let ht=!1,Mt=!1,Tn=!1,Je=ke.getUniforms(),Pt=P.uniforms;if(Te.useProgram(ke.program)&&(ht=!0,Mt=!0,Tn=!0),$.id!==L&&(L=$.id,Mt=!0),ht||j!==A){Te.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Je.setValue(H,"projectionMatrix",A.projectionMatrix),Je.setValue(H,"viewMatrix",A.matrixWorldInverse);let nn=Je.map.cameraPosition;nn!==void 0&&nn.setValue(H,ut.setFromMatrixPosition(A.matrixWorld)),nt.logarithmicDepthBuffer&&Je.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Je.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,Mt=!0,Tn=!0)}if(P.needsLights&&(ee.state.sunShadowMap.length>0&&Je.setValue(H,"sunShadowMap",ee.state.sunShadowMap,rt),ee.state.directionalShadowMap.length>0&&Je.setValue(H,"directionalShadowMap",ee.state.directionalShadowMap,rt),ee.state.spotShadowMap.length>0&&Je.setValue(H,"spotShadowMap",ee.state.spotShadowMap,rt),ee.state.pointShadowMap.length>0&&Je.setValue(H,"pointShadowMap",ee.state.pointShadowMap,rt)),ne.isSkinnedMesh){Je.setOptional(H,ne,"bindMatrix"),Je.setOptional(H,ne,"bindMatrixInverse");let Lt=ne.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Je.setValue(H,"boneTexture",Lt.boneTexture,rt))}ne.isBatchedMesh&&(Je.setOptional(H,ne,"batchingTexture"),Je.setValue(H,"batchingTexture",ne._matricesTexture,rt),Je.setOptional(H,ne,"batchingIdTexture"),Je.setValue(H,"batchingIdTexture",ne._indirectTexture,rt),Je.setOptional(H,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Je.setValue(H,"batchingColorTexture",ne._colorsTexture,rt));let sn=ue.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&de.update(ne,ue,ke),(Mt||P.receiveShadow!==ne.receiveShadow)&&(P.receiveShadow=ne.receiveShadow,Je.setValue(H,"receiveShadow",ne.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(Pt.envMapIntensity.value=G.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=sS()),Mt){if(Je.setValue(H,"toneMappingExposure",O.toneMappingExposure),P.needsLights&&Nr(Pt,Tn),Le&&$.fog===!0&&Pe.refreshFogUniforms(Pt,Le),Pe.refreshMaterialUniforms(Pt,$,N,J,R.state.transmissionRenderTarget[A.id]),P.needsLights&&P.numLightProbeGrids>0){let Lt=S,nn=0;for(let es of R.state.lightProbeGridArray)es.texture!==null&&(Lt.textures[nn]=es.texture,Lt.min[nn]=es.boundingBox.min,Lt.max[nn]=es.boundingBox.max,Lt.resolution[nn]=es.resolution,nn++);for(let es in Lt)Lt[es].length=nn;Pt.probesSH.value=Lt.textures,Pt.probesMin.value=Lt.min,Pt.probesMax.value=Lt.max,Pt.probesResolution.value=Lt.resolution}Mo.upload(H,Zs(P),Pt,rt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Mo.upload(H,Zs(P),Pt,rt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Je.setValue(H,"center",ne.center),Je.setValue(H,"modelViewMatrix",ne.modelViewMatrix),Je.setValue(H,"normalMatrix",ne.normalMatrix),Je.setValue(H,"modelMatrix",ne.matrixWorld),$.uniformsGroups!==void 0){let Lt=$.uniformsGroups;for(let nn=0,es=Lt.length;nn<es;nn++){let Uf=Lt[nn];De.update(Uf,ke),De.bind(Uf,ke)}}return ke}function Nr(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Nf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(A,G,ue){let $=st.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),st.get(A.texture).__webglTexture=G,st.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ue,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let ue=st.get(A);ue.__webglFramebuffer=G,ue.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ue=0){ce=A,X=G,z=ue;let $=null,ne=!1,Le=!1;if(A){let Ce=st.get(A);if(Ce.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(H.FRAMEBUFFER,Ce.__webglFramebuffer),K.copy(A.viewport),I.copy(A.scissor),he=A.scissorTest,Te.viewport(K),Te.scissor(I),Te.setScissorTest(he),L=-1;return}else if(Ce.__webglFramebuffer===void 0)rt.setupRenderTarget(A);else if(Ce.__hasExternalTextures)rt.rebindTextures(A,st.get(A.texture).__webglTexture,st.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let pt=A.depthTexture;if(Ce.__boundDepthTexture!==pt){if(pt!==null&&st.has(pt)&&(A.width!==pt.image.width||A.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Le=!0);let qe=st.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?$=qe[G][ue]:$=qe[G],ne=!0):A.samples>0&&rt.useMultisampledRTT(A)===!1?$=st.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?$=qe[ue]:$=qe,K.copy(A.viewport),I.copy(A.scissor),he=A.scissorTest}else K.copy(oe).multiplyScalar(N).floor(),I.copy(xe).multiplyScalar(N).floor(),he=se;if(ue!==0&&($=q),Te.bindFramebuffer(H.FRAMEBUFFER,$)&&Te.drawBuffers(A,$),Te.viewport(K),Te.scissor(I),Te.setScissorTest(he),ne){let Ce=st.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ce.__webglTexture,ue)}else if(Le){let Ce=G;for(let Ue=0;Ue<A.textures.length;Ue++){let qe=st.get(A.textures[Ue]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ue,qe.__webglTexture,ue,Ce)}}else if(A!==null&&ue!==0){let Ce=st.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,ue)}L=-1};function dc(A){let G=st.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=nt.textureFormatReadable(A.format),G.__typeReadable=nt.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ue,$,ne,Le,He,Ce=0){if(!(A&&A.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=st.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Te.bindFramebuffer(H.FRAMEBUFFER,Ue);try{let qe=A.textures[Ce],pt=qe.format,Tt=qe.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let Xe=dc(qe);if(Xe.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-$&&ue>=0&&ue<=A.height-ne&&H.readPixels(G,ue,$,ne,Ae.convert(pt),Ae.convert(Tt),Le)}finally{let qe=ce!==null?st.get(ce).__webglFramebuffer:null;Te.bindFramebuffer(H.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,G,ue,$,ne,Le,He,Ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=st.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(G>=0&&G<=A.width-$&&ue>=0&&ue<=A.height-ne){Te.bindFramebuffer(H.FRAMEBUFFER,Ue);let qe=A.textures[Ce],pt=qe.format,Tt=qe.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let Xe=dc(qe);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,At),H.bufferData(H.PIXEL_PACK_BUFFER,Le.byteLength,H.STREAM_READ),H.readPixels(G,ue,$,ne,Ae.convert(pt),Ae.convert(Tt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let cn=ce!==null?st.get(ce).__webglFramebuffer:null;Te.bindFramebuffer(H.FRAMEBUFFER,cn);let kt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await lm(H,kt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,At),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Le),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(At),H.deleteSync(kt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ue=0){let $=Math.pow(2,-ue),ne=Math.floor(A.image.width*$),Le=Math.floor(A.image.height*$),He=G!==null?G.x:0,Ce=G!==null?G.y:0;rt.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,ue,0,0,He,Ce,ne,Le),Te.unbindTexture()},this.copyTextureToTexture=function(A,G,ue=null,$=null,ne=0,Le=0){let He,Ce,Ue,qe,pt,Tt,Xe,At,cn,kt=A.isCompressedTexture?A.mipmaps[Le]:A.image;if(ue!==null)He=ue.max.x-ue.min.x,Ce=ue.max.y-ue.min.y,Ue=ue.isBox3?ue.max.z-ue.min.z:1,qe=ue.min.x,pt=ue.min.y,Tt=ue.isBox3?ue.min.z:0;else{let Je=Math.pow(2,-ne);He=Math.floor(kt.width*Je),Ce=Math.floor(kt.height*Je),A.isDataArrayTexture?Ue=kt.depth:A.isData3DTexture?Ue=Math.floor(kt.depth*Je):Ue=1,qe=0,pt=0,Tt=0}$!==null?(Xe=$.x,At=$.y,cn=$.z):(Xe=0,At=0,cn=0);let It=Ae.convert(G.format),Pn=Ae.convert(G.type),P;G.isData3DTexture?(rt.setTexture3D(G,0),P=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(rt.setTexture2DArray(G,0),P=H.TEXTURE_2D_ARRAY):(rt.setTexture2D(G,0),P=H.TEXTURE_2D),Te.activeTexture(H.TEXTURE0),Te.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),Te.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Te.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let ee=Te.getParameter(H.UNPACK_ROW_LENGTH),te=Te.getParameter(H.UNPACK_IMAGE_HEIGHT),Ie=Te.getParameter(H.UNPACK_SKIP_PIXELS),ke=Te.getParameter(H.UNPACK_SKIP_ROWS),ht=Te.getParameter(H.UNPACK_SKIP_IMAGES);Te.pixelStorei(H.UNPACK_ROW_LENGTH,kt.width),Te.pixelStorei(H.UNPACK_IMAGE_HEIGHT,kt.height),Te.pixelStorei(H.UNPACK_SKIP_PIXELS,qe),Te.pixelStorei(H.UNPACK_SKIP_ROWS,pt),Te.pixelStorei(H.UNPACK_SKIP_IMAGES,Tt);let Mt=A.isDataArrayTexture||A.isData3DTexture,Tn=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let Je=st.get(A),Pt=st.get(G),sn=st.get(Je.__renderTarget),Lt=st.get(Pt.__renderTarget);Te.bindFramebuffer(H.READ_FRAMEBUFFER,sn.__webglFramebuffer),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let nn=0;nn<Ue;nn++)Mt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,st.get(A).__webglTexture,ne,Tt+nn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,st.get(G).__webglTexture,Le,cn+nn)),H.blitFramebuffer(qe,pt,qe+He,pt+Ce,Xe,At,Xe+He,At+Ce,H.DEPTH_BUFFER_BIT,H.NEAREST);Te.bindFramebuffer(H.READ_FRAMEBUFFER,null),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||st.has(A)){let Je=st.get(A),Pt=st.get(G);Te.bindFramebuffer(H.READ_FRAMEBUFFER,y),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,W);for(let sn=0;sn<Ue;sn++)Mt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Je.__webglTexture,ne,Tt+sn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Je.__webglTexture,ne),Tn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pt.__webglTexture,Le,cn+sn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pt.__webglTexture,Le),ne!==0?H.blitFramebuffer(qe,pt,qe+He,pt+Ce,Xe,At,Xe+He,At+Ce,H.COLOR_BUFFER_BIT,H.NEAREST):Tn?H.copyTexSubImage3D(P,Le,Xe,At,cn+sn,qe,pt,He,Ce):H.copyTexSubImage2D(P,Le,Xe,At,qe,pt,He,Ce);Te.bindFramebuffer(H.READ_FRAMEBUFFER,null),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Tn?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(P,Le,Xe,At,cn,He,Ce,Ue,It,Pn,kt.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(P,Le,Xe,At,cn,He,Ce,Ue,It,kt.data):H.texSubImage3D(P,Le,Xe,At,cn,He,Ce,Ue,It,Pn,kt):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Le,Xe,At,He,Ce,It,Pn,kt.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Le,Xe,At,kt.width,kt.height,It,kt.data):H.texSubImage2D(H.TEXTURE_2D,Le,Xe,At,He,Ce,It,Pn,kt);Te.pixelStorei(H.UNPACK_ROW_LENGTH,ee),Te.pixelStorei(H.UNPACK_IMAGE_HEIGHT,te),Te.pixelStorei(H.UNPACK_SKIP_PIXELS,Ie),Te.pixelStorei(H.UNPACK_SKIP_ROWS,ke),Te.pixelStorei(H.UNPACK_SKIP_IMAGES,ht),Le===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(P),Te.unbindTexture()},this.initRenderTarget=function(A){st.get(A).__webglFramebuffer===void 0&&rt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?rt.setTextureCube(A,0):A.isData3DTexture?rt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?rt.setTexture2DArray(A,0):rt.setTexture2D(A,0),Te.unbindTexture()},this.resetState=function(){X=0,z=0,ce=null,Te.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};function Er(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new jt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=jm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let p=jm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function jm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new en(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let x=u.getComponent(d,p);a.setComponent(d+h,p,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function fd(i,e){if(e===Gh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===vo||e===Da){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===vo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Vs(i){let e=new Map,t=new Map,n=i.clone();return Zm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Zm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Zm(i.children[n],e.children[n],t)}var Ri=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new lu(t,wt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lu(t,wt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=_s.extractUrlBase(e);o=_s.resolveURL(c,this.path)}else o=_s.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ho(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===eg){try{o[wt.KHR_BINARY_GLTF]=new Ud(e)}catch(h){s&&s(h);return}r=JSON.parse(o[wt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case wt.KHR_MATERIALS_UNLIT:o[h]=new _d;break;case wt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Fd(r,this.dracoLoader);break;case wt.KHR_TEXTURE_TRANSFORM:o[h]=new Od;break;case wt.KHR_MESH_QUANTIZATION:o[h]=new Bd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function rS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function rn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xd=class{constructor(e){this.parser=e,this.name=wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ze(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Wn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new xs(u),c.distance=h;break;case"spot":c=new pr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},_d=class{constructor(){this.name=wt.KHR_MATERIALS_UNLIT}getMaterialType(){return St}extendParams(e,t,n){let s=[];e.color=new ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(r,r)}return Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ed=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Wn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Dt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(r[0],r[1],r[2],Wn),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Rd=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(r[0],r[1],r[2],Wn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Dt)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=wt.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=wt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ld=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Dd=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},lu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Nd=class{constructor(e){this.name=wt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==pi.TRIANGLES&&c.mode!==pi.TRIANGLE_STRIP&&c.mode!==pi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let x=new ot,m=new b,g=new mt,M=new b(1,1,1),T=new Bn(p.geometry,p.material,d);for(let C=0;C<d;C++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,C),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,C),l.SCALE&&M.fromBufferAttribute(l.SCALE,C),T.setMatrixAt(C,x.compose(m,g,M));let S=null;for(let C in l)if(C==="_COLOR_0"){let R=l[C];T.instanceColor=new us(R.array,R.itemSize,R.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(S===null){let _=T.geometry;S=new jt,S.name=_.name;for(let w in _.attributes)S.setAttribute(w,_.attributes[w]);for(let w in _.morphAttributes)S.morphAttributes[w]=_.morphAttributes[w];_.index!==null&&S.setIndex(_.index),S.morphTargetsRelative=_.morphTargetsRelative;for(let w of _.groups)S.addGroup(w.start,w.count,w.materialIndex);_.boundingBox!==null&&(S.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(S.boundingSphere=_.boundingSphere.clone()),S.drawRange.start=_.drawRange.start,S.drawRange.count=_.drawRange.count,S.userData=Object.assign({},_.userData),T.geometry=S}let R=l[C];S.setAttribute(C,new us(R.array,R.itemSize,R.normalized))}zt.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},eg="glTF",za=12,Km={JSON:1313821514,BIN:5130562},Ud=class{constructor(e){this.name=wt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==eg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-za,r=new DataView(e,za),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Km.JSON){let c=new Uint8Array(e,za+o,a);this.content=n.decode(c)}else if(l===Km.BIN){let c=za+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=wt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=zd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=zd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=bo[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}h(f)},a,c,Wn,d)})})}},Od=class{constructor(){this.name=wt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Bd=class{constructor(){this.name=wt.KHR_MESH_QUANTIZATION}},uu=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,M=1-m,T=g-d+h;for(let S=0;S!==a;S++){let C=o[x+S+a],R=o[x+S+l]*u,_=o[p+S+a],w=o[p+S]*u;r[S]=M*C+T*R+m*_+g*w}return r}},oS=new mt,Hd=class extends uu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return oS.fromArray(r).normalize().toArray(r),r}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},bo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jm={9728:dn,9729:xn,9984:xl,9985:_o,9986:yr,9987:Jn},$m={33071:hi,33648:to,10497:Bi},pd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},aS={CUBICSPLINE:void 0,LINEAR:rr,STEP:sr},md={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new yt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gi})),i.DefaultMaterial}function br(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function lS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function uS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hS(i){let e,t=i.extensions&&i.extensions[wt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gd(t.attributes):e=i.indices+":"+gd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gd(i.targets[n]);return e}function gd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Vd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var fS=new ot,kd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ya(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ho(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return br(r,a,s),ji(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[wt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(_s.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=pd[s.type],a=bo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new en(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=pd[s.type],c=bo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(f&&f!==h){let g=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,T=t.cache.get(M);T||(x=new c(a,g*f,s.count*f/u),T=new cr(x,f/u),t.cache.add(M,T)),m=new Ds(T,l,d%f/u,p)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),m=new en(x,l,p);if(s.sparse!==void 0){let g=pd.SCALAR,M=bo[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,C=new M(o[1],T,s.sparse.count*g),R=new c(o[2],S,s.sparse.count*l);a!==null&&(m=new en(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,w=C.length;_<w;_++){let V=C[_];if(m.setX(V,R[_*l]),l>=2&&m.setY(V,R[_*l+1]),l>=3&&m.setZ(V,R[_*l+2]),l>=4&&m.setW(V,R[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Jm[d.magFilter]||xn,u.minFilter=Jm[d.minFilter]||Jn,u.wrapS=$m[d.wrapS]||Bi,u.wrapT=$m[d.wrapT]||Bi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==dn&&u.minFilter!==xn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new _n(m);g.needsUpdate=!0,f(g)}),t.load(_s.resolveURL(d,r.path),x,void 0,p)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),ji(d,o),d.userData.mimeType=o.mimeType||dS(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[wt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[wt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[wt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Hi,Fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Fs,Fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return yt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[wt.KHR_MATERIALS_UNLIT]){let h=s[wt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ze(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Wn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Dt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Wt);let u=r.alphaMode||md.OPAQUE;if(u===md.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===md.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==St&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Qe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==St&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==St){let h=r.emissiveFactor;a.emissive=new ze().setRGB(h[0],h[1],h[2],Wn)}return r.emissiveTexture!==void 0&&o!==St&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ji(h,r),t.associations.set(h,{materials:e}),r.extensions&&br(s,h,r),h})}createUniqueName(e){let t=Gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Qm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=hS(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[wt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Qm(new jt,c,t),c.mode===pi.TRIANGLE_STRIP?d=d.then(f=>fd(f,Da)):c.mode===pi.TRIANGLE_FAN&&(d=d.then(f=>fd(f,vo))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?cS(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],m=o[f],g,M=c[f];if(m.mode===pi.TRIANGLES||m.mode===pi.TRIANGLE_STRIP||m.mode===pi.TRIANGLE_FAN||m.mode===void 0){let T=r.isSkinnedMesh===!0,S=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");T&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&S?new ha(x,M):new ye(x,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===pi.LINES)g=new ur(x,M);else if(m.mode===pi.LINE_STRIP)g=new lr(x,M);else if(m.mode===pi.LINE_LOOP)g=new fa(x,M);else if(m.mode===pi.POINTS)g=new hs(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&uS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ji(g,r),m.extensions&&br(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&br(s,h[0],r),h[0];let d=new vt;r.extensions&&br(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new gn(iu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new mr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new ot;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new da(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],x=f.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let T=0,S=d.length;T<S;T++){let C=d[T],R=f[T],_=p[T],w=x[T],V=m[T];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let O=n._createAnimationTracks(C,R,_,w,V);if(O)for(let k=0;k<O.length;k++)g.push(O[k])}let M=new dr(r,void 0,g);return ji(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,fS)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new b().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new lo:c.length>1?u=new vt:c.length===1?u=c[0]:u=new zt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ji(u,r),r.extensions&&br(n,u,r),r.matrix!==void 0){let h=new ot;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new vt;n.name&&(r.name=s.createUniqueName(n.name)),ji(r,n),n.extensions&&br(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(Vs(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Fn||d instanceof _n)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ks[r.path]===ks.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(ks[r.path]){case ks.weights:u=ps;break;case ks.rotation:u=ms;break;case ks.translation:case ks.scale:u=Os;break;default:n.itemSize===1?u=ps:u=Os;break}let h=s.interpolation!==void 0?aS[s.interpolation]:rr,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new u(l[f]+"."+ks[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ms?Hd:uu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pS(i,e,t){let n=e.attributes,s=new ln;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new b(l[0],l[1],l[2]),new b(c[0],c[1],c[2])),a.normalized){let u=Vd(bo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new b,l=new b;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Vd(bo[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Zn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Qm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=zd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return bt.workingColorSpace!==Wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),ji(i,e),pS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?lS(i,e.targets,t):i})}function tg(i,e){let t=i.geometry,n=t.attributes.position,s=i.skeleton,r=B=>s.bones.findIndex(q=>B.test(q.name)),o=B=>new b().setFromMatrixPosition(s.boneInverses[B].clone().invert()),a=r(/Head$/),l=r(/Neck$/),c=r(/LeftShoulder$/),u=r(/RightShoulder$/),h=r(/LeftFoot$/),d=r(/LeftToeBase$/);if([a,l,c,u].some(B=>B<0))return null;let f=o(a),p=o(l),x=new b(0,1,0),m=o(c).sub(o(u));m.addScaledVector(x,-m.dot(x)).normalize();let g=new b().crossVectors(m,x).normalize();h>=0&&d>=0&&o(d).sub(o(h)).dot(g)<0&&g.negate();let M=r(/HeadTop_End$/),T=M>=0?o(M).distanceTo(f):1.4*f.distanceTo(p),S=new b,C=new Float32Array(n.count),R=new Float32Array(n.count),_=.2225*T,w=B=>(B=Math.max(0,Math.min(1,B)),B*B*(3-2*B));for(let B=0;B<n.count;B++){S.fromBufferAttribute(n,B).sub(f);let q=S.dot(x)/T,y=S.dot(g)/T,W=Math.abs(S.dot(m))/T;if(y<.05||q>.245||q<-.3)continue;let X=w((.2224-q)/.0018)*w((q+.28)/.18),z=1-w((W-.12)/.25),ce=w((y-.05)/.2);C[B]=X*z*ce}t.setAttribute("jawW",new en(C,1)),t.setAttribute("gapW",new en(R,1));let V=f.clone().addScaledVector(x,.2*T).addScaledVector(g,-.05*T),O={uAbre:{value:0},uPivo:{value:V},uEixo:{value:m.clone()},uSinal:{value:1},uH:{value:f.clone()},uUp:{value:x.clone()},uLat:{value:m.clone()},uFr:{value:g.clone()},uA:{value:T},uYL:{value:_}},k=B=>{B.onBeforeCompile=q=>{Object.assign(q.uniforms,O),q.vertexShader=`attribute float jawW;
attribute float gapW;
varying float vGap;
varying vec3 vBind;
varying float vW;
uniform float uAbre;
uniform float uSinal;
uniform vec3 uPivo;
uniform vec3 uEixo;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vGap = gapW * uAbre; vBind = position; vW = jawW;
        { float a = uAbre * jawW * uSinal; vec3 r = transformed - uPivo; float c = cos(a), s = sin(a);
          transformed = uPivo + r * c + cross(uEixo, r) * s + uEixo * dot(uEixo, r) * (1.0 - c); }`),q.fragmentShader=`float bocaM = 0.0;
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
`+q.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        { vec3 d = vBind - uH; float u = dot(d, uUp) / uA, l = dot(d, uLat) / uA, f = dot(d, uFr) / uA;
          float ab = clamp(uAbre / .03, 0.0, 1.0);
          // o que foi esticado entre o l\xE1bio de cima (peso 0) e o de baixo (peso 1) vira o "buraco" da boca
          float tt = .12 + .3 * ab; float est = smoothstep(.0, .015, vW) * (1.0 - smoothstep(tt * .6, tt, vW));
          float zona = (1.0 - smoothstep(.12, .16, abs(l))) * smoothstep(.17, .2, u) * (1.0 - smoothstep(.27, .3, u)) * smoothstep(.42, .48, f);
          float e = pow(l / .085, 2.0) + pow((u - .2225) / (.003 + .005 * ab), 2.0);
          float elip = (1.0 - smoothstep(.6, 1.0, e)) * smoothstep(.42, .48, f);
          float m = max(smoothstep(.0, .45, est * zona), elip) * smoothstep(.0, .12, ab);
          bocaM = m; bocaD = 0.0; }`).replace("#include <opaque_fragment>",`outgoingLight = mix(outgoingLight, mix(vec3(.06, .02, .015), vec3(.62, .57, .5), bocaD), bocaM * .88);
#include <opaque_fragment>`)},B.customProgramCacheKey=()=>"boca-julius",B.needsUpdate=!0};return k(i.material),{uni:O,prep:k,n:C.filter(B=>B>0).length,ng:R.filter(B=>B>0).length}}var hu=class extends ar{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new at;e.deleteAttribute("uv");let t=new yt({side:vn}),n=new yt,s=new xs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ye(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Bn(e,n,6),a=new zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ye(e,wo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ye(e,wo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new ye(e,wo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new ye(e,wo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new ye(e,wo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ye(e,wo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function wo(i){return new jn({color:0,emissive:16777215,emissiveIntensity:i})}function ng(i){let e=Math.max(1,Number(i)||1);return e<=1?"ajudante":e<10?"cafe":e<30?"bagunca":e<100?"carrinho":"empilhadeira"}function ig(i){let{scene:e,J:t,tio:n,PACOTE:s}=i,r=new b,o=new b,a=new b,l=N=>Math.abs(N-i.RUA)<3.65?.02:.16,c=(N,F=.6,Z=0,oe={})=>new yt({color:N,roughness:F,metalness:Z,...oe}),u=[],h={};n.obj.traverse(N=>{if(N.isBone){let F=N.name.replace(/^mixamorig:?/,"");h[F]||(h[F]=N)}}),t.top=t.top||{};function d(N,F,Z){if(!N||!(Z>0))return;let oe=t.top[N]||(t.top[N]={foto:"",n:0});oe.n+=Z,F&&(oe.foto=F)}let f=(()=>{let N=new vt,F=new ye(new Kt(.045,.035,.09,14),c(16777215,.5));N.add(F);let Z=new ye(new ri(.04,14),c(4860951,.3));Z.rotation.x=-Math.PI/2,Z.position.y=.04,N.add(Z);let oe=new ye(new wi(.03,.14,8,1,!0),new St({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}));return oe.position.y=.12,N.add(oe),N.userData.vap=oe,N.scale.setScalar(1.7),N.visible=!1,e.add(N),N})(),p=new xs(16765503,0,7,1.4);e.add(p);let x=new ye(new Kt(.35,1.1,4.2,28,1,!0),new St({color:16769126,transparent:!0,opacity:0,blending:Hn,depthWrite:!1,side:Wt}));x.renderOrder=6,e.add(x);let m=new qn(new On({map:(()=>{let N=document.createElement("canvas");N.width=N.height=128;let F=N.getContext("2d"),Z=F.createRadialGradient(64,64,0,64,64,64);return Z.addColorStop(0,"rgba(255,240,150,1)"),Z.addColorStop(.4,"rgba(255,214,63,.55)"),Z.addColorStop(1,"rgba(255,200,0,0)"),F.fillStyle=Z,F.fillRect(0,0,128,128),new yn(N)})(),transparent:!0,blending:Hn,depthWrite:!1,opacity:0}));m.scale.set(2.4,3.2,1),m.renderOrder=6,e.add(m);let g=new un(.035,6,4),M=new St({color:16769126,transparent:!0,blending:Hn,depthWrite:!1}),T=[],S=()=>{let N=i.ctxSom();N&&([392,523,659,784,1046].forEach((F,Z)=>{let oe=N.createOscillator(),xe=N.createGain();oe.type="triangle",oe.frequency.value=F;let se=N.currentTime+Z*.07;xe.gain.setValueAtTime(1e-4,se),xe.gain.exponentialRampToValueAtTime(.16,se+.03),xe.gain.exponentialRampToValueAtTime(.001,se+.5),oe.connect(xe),xe.connect(i.saida()),oe.start(se),oe.stop(se+.55)}),i.ruido(.6,300,3e3,.25,.8))},C=()=>i.ruido(.25,400,180,.35,2.2);function R(N,F){let Z=Math.max(1,Math.min(25,F));if(t.cafe){t.cafe.falta+=Z,t.cafe.quem.push(N.nome),i.pop("\u2615 "+(N.nome||"").slice(0,16)+" +"+Z+" pacotes no turbo","#fde68a"),d(N.nome,N.foto,Z*s);return}t.cafe={fase:"espera",t:0,falta:Z,quem:[N.nome],nome:N.nome},d(N.nome,N.foto,Z*s),i.pop("\u2615 Caf\xE9 de "+(N.nome||"").slice(0,14),"#fde68a")}function _(){let N=t.cafe;!N||N.fase!=="turbo"||(N.falta--,(N.falta<=0||i.restam()<=0)&&w())}function w(){let N=t.cafe;if(N){t.cafe=null,i.pop("\u26A1 TURBO DO CAF\xC9 ACABOU","#fde68a");try{window.__sock&&window.__sock.emit("jogoAgradece",{tipo:"cafe",nomes:N.quem.slice(0,3)})}catch{}}}function V(N){let F=t.cafe,Z=performance.now(),oe=0;if(F){if(F.fase==="espera")t.estado==="livre"&&(F.fase="bebe",F.t=0);else if(F.fase==="bebe"){if(F.t+=N,f.visible=F.t<2,h.RightArm&&h.Head){n.obj.updateMatrixWorld(!0),h.Head.getWorldPosition(r);let se=o.set(Math.sin(n.yaw),0,Math.cos(n.yaw)),me=a.set(-Math.cos(n.yaw),0,Math.sin(n.yaw)),_e=r.clone().addScaledVector(se,.16).add(new b(0,-.07,0)),Re=r.clone().addScaledVector(se,.35).addScaledVector(me,.22).add(new b(0,-.55,0)),Ge=F.t<.5?F.t/.5:F.t<1.1?1:Math.max(0,1-(F.t-1.1)/.4),re=Re.clone().lerp(_e,Ge);if(i.ikBraco([h.RightArm,h.RightForeArm,h.RightHand],re,me),h.RightHand.getWorldPosition(f.position),f.position.y+=.02,f.rotation.set(Ge>.9?-.9*se.z:0,0,Ge>.9?.9*se.x:0),F.t>.55&&!F.gole&&(F.gole=1,C()),F.t>1.15&&F.t<2.1){let ut=Math.sin((F.t-1.15)*26)*.45*(1-(F.t-1.15)/.95);h.Head.rotation.y+=ut,h.Head.updateMatrixWorld(!0)}}F.t>1.2&&!F.poder&&(F.poder=1,S(),i.aviso("\u2615\u26A1 SUPER CAF\xC9!<small>"+(F.nome||"").slice(0,18)+" deu o poder da velocidade pro Tio</small>",3200)),F.t>2.4&&(F.fase="turbo",F.t=0,f.visible=!1)}else F.fase==="turbo"&&(F.t+=N,F.t>60&&w());oe=F.fase==="bebe"?Math.max(0,Math.min(1,(F.t-1.15)/.4)):F.fase==="turbo"?1:0}else f.visible=!1;let xe=n.obj.position;if(p.intensity+=((oe?9+Math.sin(Z/70)*2:0)-p.intensity)*Math.min(1,N*8),p.position.set(xe.x,xe.y+2.6,xe.z+.3),x.material.opacity+=(oe*.22-x.material.opacity)*Math.min(1,N*8),x.visible=x.material.opacity>.01,x.position.set(xe.x,xe.y+2.1,xe.z),m.material.opacity+=(oe*.75-m.material.opacity)*Math.min(1,N*8),m.visible=m.material.opacity>.01,m.position.set(xe.x,xe.y+1.05,xe.z),oe>.5&&Math.random()<N*40){let se=new ye(g,M);se.position.set(xe.x+(Math.random()-.5)*.8,xe.y+Math.random()*1.8,xe.z+(Math.random()-.5)*.8),e.add(se),T.push({m:se,t:0,v:.6+Math.random()})}for(let se=T.length-1;se>=0;se--){let me=T[se];me.t+=N,me.m.position.y+=me.v*N,me.m.scale.setScalar(Math.max(.01,1-me.t/.7)),me.t>.7&&(e.remove(me.m),T.splice(se,1))}}function O(N,F=1){F=Math.max(1,Math.min(3,F)),i.pop("\u{1F426} P\xE1ssaro de "+(N.nome||"").slice(0,14)+"!","#fca5a5");for(let Z=0;Z<F;Z++)setTimeout(()=>k(N,Z),Z*1400)}function k(N,F){let Z=i.criaAve();if(!Z)return;e.add(Z);let oe=i.rotulos.pega((N.nome||"?").slice(0,24),N.foto||"");oe.scale.multiplyScalar(.9),e.add(oe);let xe=F%2?-1:1,se=new b(n.pos.x+xe*9,7,n.pos.z-6),me=null,_e=null,Re=0,Ge="vem",re=!1,ut=new b(n.pos.x-xe*10,9,n.pos.z-14);Z.position.copy(se),u.push({update(Oe){if(Re+=Oe,Ge==="vem"){me=t.carregando?t.carregando.position.clone().add(r.set(0,.25,0)):i.PILHA.clone().add(r.set(-.2,1.25,0));let _t=o.subVectors(me,Z.position),tt=_t.length();tt>3,tt<3.5&&!re&&(re=!0,i.grito("passaro")),tt<.25?(Ge="leva",Re=0,t.carregando?(_e=t.carregando,t.carregando=null):(_e=i.novoPacote(),_e.position.copy(me)),i.ruido(.3,2500,900,.35,1.2),i.pop("\u{1F426} Levou um pacote!","#fca5a5")):Z.position.addScaledVector(_t.normalize(),Math.min(tt,9*Oe)),Z.lookAt(me)}else{let _t=o.subVectors(ut,Z.position),tt=_t.length();if(Z.position.addScaledVector(_t.normalize(),Math.min(tt,7*Oe)),Z.lookAt(ut),_e&&(_e.position.copy(Z.position).add(r.set(0,-.35,0)),_e.rotation.y+=Oe*2),tt<.3||Re>6)return e.remove(Z),_e&&i.tiraPacote(_e),i.rotulos.solta((N.nome||"?").slice(0,24),oe),!1}let ft=Math.sin(performance.now()/55)*.7;if(Z.userData.asas)for(let[_t,tt]of Z.userData.asas)_t.rotation.z=tt*ft;return Z.userData.flap&&(Z.userData.flap.value=ft),oe.position.copy(Z.position).add(r.set(0,.7,0)),!0}})}let B=new fn(.34,.42),q=null,y=()=>{let N=i.ctxSom();if(!N)return;let F=3.5,Z=N.createBuffer(1,N.sampleRate*F,N.sampleRate),oe=Z.getChannelData(0);for(let _e=0;_e<oe.length;_e++)oe[_e]=Math.random()*2-1;let xe=N.createBufferSource();xe.buffer=Z;let se=N.createBiquadFilter();se.type="bandpass",se.Q.value=.8,se.frequency.setValueAtTime(300,N.currentTime),se.frequency.linearRampToValueAtTime(900,N.currentTime+1.2),se.frequency.linearRampToValueAtTime(250,N.currentTime+F);let me=N.createGain();me.gain.setValueAtTime(1e-4,N.currentTime),me.gain.exponentialRampToValueAtTime(.35,N.currentTime+.6),me.gain.exponentialRampToValueAtTime(1e-4,N.currentTime+F),xe.connect(se),se.connect(me),me.connect(i.saida()),xe.start()};function W(N){q||(q=new yt({map:i.texturaJornal(),roughness:.9,side:Wt})),i.pop("\u{1F32A}\uFE0F Vento de "+(N.nome||"").slice(0,14),"#93c5fd"),i.aviso("\u{1F32A}\uFE0F VENTANIA!<small>os jornais sa\xEDram voando</small>",2800),y(),setTimeout(()=>i.grito("vento"),500);let F;t.carregando?(F=t.carregando.position.clone(),i.tiraPacote(t.carregando),t.carregando=null):F=i.PILHA.clone().add(r.set(-.3,1.1,0));let Z=[];for(let xe=0;xe<34;xe++){let se=new ye(B,q);se.position.copy(F).add(r.set((Math.random()-.5)*.4,Math.random()*.3,(Math.random()-.5)*.4)),se.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),e.add(se),Z.push({m:se,v:new b(-3-Math.random()*5,1.5+Math.random()*3,(Math.random()-.5)*4),r:new b(Math.random()*8,Math.random()*8,Math.random()*8),atraso:Math.random()*.8})}let oe=0;u.push({update(xe){oe+=xe;for(let se of Z)oe<se.atraso||(se.v.x+=(-2.2+Math.sin(oe*3+se.atraso*9)*2)*xe,se.v.y+=(Math.sin(oe*5+se.atraso*7)*3-1.2)*xe,se.v.z+=Math.cos(oe*4+se.atraso*5)*2*xe,se.m.position.addScaledVector(se.v,xe),se.m.position.y<.2&&(se.m.position.y=.2,se.v.y=Math.abs(se.v.y)*.4),se.m.rotation.x+=se.r.x*xe,se.m.rotation.y+=se.r.y*xe,se.m.rotation.z+=se.r.z*xe);if(oe>5.5){for(let se of Z)e.remove(se.m);return!1}return!0}})}let X=[],z=!1;function ce(){let N=new vt,F=c(15906565,.45,.2),Z=c(2042167,.7),oe=c(10265519,.4,.6),xe=new ye(new at(1.15,.7,1.7),F);xe.position.set(0,.65,0),N.add(xe);let se=new ye(new at(1.15,.55,.4),Z);se.position.set(0,.7,-.95),N.add(se);let me=new ye(new at(.5,.12,.45),Z);me.position.set(0,1.06,-.25),N.add(me);let _e=new ye(new at(.5,.45,.1),Z);_e.position.set(0,1.3,-.48),N.add(_e);for(let[tt,H]of[[-.5,.55],[.5,.55],[-.5,-.55],[.5,-.55]]){let Ve=new ye(new at(.06,1.3,.06),Z);Ve.position.set(tt,1.65,H),N.add(Ve)}let Re=new ye(new at(1.15,.06,1.25),Z);Re.position.set(0,2.3,0),N.add(Re);let Ge=[];for(let[tt,H,Ve]of[[-.6,.55,.3],[.6,.55,.3],[-.6,-.65,.24],[.6,-.65,.24]]){let Ze=new ye(new Kt(Ve,Ve,.22,16),Z);Ze.rotation.z=Math.PI/2,Ze.position.set(tt,Ve,H),N.add(Ze),Ge.push(Ze)}for(let tt of[-.4,.4]){let H=new ye(new at(.09,2.5,.09),oe);H.position.set(tt,1.3,.95),N.add(H)}let re=new vt;re.position.set(0,.15,1),N.add(re);let ut=new ye(new at(.95,.55,.05),oe);ut.position.set(0,.25,0),re.add(ut);for(let tt of[-.28,.28]){let H=new ye(new at(.12,.05,1.05),oe);H.position.set(tt,0,.52),re.add(H)}let Oe=new ye(new at(1,.13,1),c(10251068,.9));Oe.position.set(0,.09,.55),re.add(Oe);let ft=new vt;re.add(ft);for(let tt=0;tt<3;tt++)for(let H=0;H<2;H++)for(let Ve=0;Ve<2;Ve++){let Ze=i.novoPacote();e.remove(Ze),Ze.position.set(-.22+H*.44,.3+tt*.3,.32+Ve*.45),ft.add(Ze)}let _t=new ye(new un(.07,10,8),new St({color:16746496}));return _t.position.set(0,2.38,-.3),N.add(_t),N.userData={rodas:Ge,garfo:re,carga:ft,sirene:_t},N}let L=()=>{let N=i.ctxSom();if(!N)return;let F=N.createOscillator(),Z=N.createGain();F.type="square",F.frequency.value=1100,Z.gain.setValueAtTime(.06,N.currentTime),Z.gain.setValueAtTime(1e-4,N.currentTime+.18),F.connect(Z),Z.connect(i.saida()),F.start(),F.stop(N.currentTime+.2)};function j(N,F){let Z=Math.max(1,F)*s,oe=Math.min(Z,i.restam());return oe<=0?0:(t.voando+=oe,d(N.nome,N.foto,oe),X.push({f:N,n:oe}),i.pop("\u{1F69C} "+(N.nome||"").slice(0,14)+" +"+oe+" \u{1F4F0}","#fde68a"),z||K(),oe)}function K(){let N=X.shift();if(!N){z=!1;return}z=!0;let F=ce();e.add(F),F.rotation.y=Math.PI;let Z=i.CAMINHAO.x+.3,oe=i.BOCA.z+22,xe=i.BOCA.z+2.9;F.position.set(Z,0,oe);let se=null,me=i.turma();if(me&&me.length){let Ve=i.clonaPessoa(me[Math.floor(Math.random()*me.length)]);se=Ve,Ve.inner.position.set(0,.6,-.28),Ve.inner.rotation.y=0,F.add(Ve.inner);for(let Ze in Ve.acts)Ve.acts[Ze].stop();(Ve.acts.sentar||Ve.acts.andar).reset().play()}let _e=i.rotulos.pega((N.f.nome||"?").slice(0,24),N.f.foto||"");e.add(_e);let{rodas:Re,garfo:Ge,carga:re,sirene:ut}=F.userData,Oe=0,ft="vem",_t=0,tt=0,H=re.children.slice();u.push({update(Ve){if(Oe+=Ve,se&&se.mixer.update(Ve),ut.material.color.setHex(Math.sin(performance.now()/120)>0?16746496:5579264),ft==="vem"){let Ze=Math.min(4.5,1+Oe*2.2);F.position.z=Math.max(xe,F.position.z-Ze*Ve);for(let nt of Re)nt.rotation.x-=Ze*Ve/.3;F.position.z<=xe+.01&&(ft="sobe",Oe=0)}else if(ft==="sobe")Ge.position.y=.15+Math.min(1,Oe/1.6)*1.15,Oe>1.8&&(ft="despeja",Oe=0);else if(ft==="despeja"){for(;tt<H.length&&Oe>tt*.16;){let Ze=H[tt++];Ze.updateMatrixWorld(!0);let nt=Ze.getWorldPosition(new b);re.remove(Ze),Ze.position.copy(nt),e.add(Ze);let Te=tt===H.length;t.voos.push({obj:Ze,de:nt,para:i.bocaMundo(new b).add(r.set((Math.random()-.5)*.7,0,-.4-Math.random()*.6)),t:0,dur:.5,h:.6,gira:!0,fim:tn=>{i.tiraPacote(tn),Te&&(t.voando=Math.max(0,t.voando-N.n),i.chegouNoCaminhao(N.n))}}),i.somJogar()}tt>=H.length&&Oe>H.length*.16+.6&&(ft="desce",Oe=0)}else if(ft==="desce")Ge.position.y=.15+Math.max(0,1-Oe/1.2)*1.15,Oe>1.3&&(ft="vai",Oe=0);else if(ft==="vai"){let Ze=Math.min(4,.5+Oe*2);F.position.z+=Ze*Ve;for(let nt of Re)nt.rotation.x+=Ze*Ve/.3;if(_t+=Ve,_t>.5&&(_t=0,L()),F.position.z>oe)return e.remove(F),i.rotulos.solta((N.f.nome||"?").slice(0,24),_e),K(),!1}return _e.position.copy(F.position).add(r.set(0,2.85,-.1)),!0}})}let I=new un(.11,6,4);function he(N=8){let F=0,Z=0,oe=[],xe=()=>i.ruido(.5,200,60,.5,.7);u.push({update(se){if(F+=se,F<N&&F>Z){Z=F+.35+Math.random()*.4;let me=new ze().setHSL(Math.random(),1,.6),_e=new St({color:me,transparent:!0,blending:Hn,depthWrite:!1}),Re=new b(n.pos.x+(Math.random()-.5)*7,5.5+Math.random()*2.5,n.pos.z-3-Math.random()*5);for(let Ge=0;Ge<44;Ge++){let re=new ye(I,_e);re.position.copy(Re),e.add(re);let ut=new b().randomDirection().multiplyScalar(2.5+Math.random()*1.5);oe.push({s:re,v:ut,t:0})}xe()}for(let me=oe.length-1;me>=0;me--){let _e=oe[me];_e.t+=se,_e.v.y-=2.5*se,_e.v.multiplyScalar(1-se*.8),_e.s.position.addScaledVector(_e.v,se),_e.s.scale.setScalar(Math.max(.01,1-_e.t/1.4)),_e.t>1.4&&(e.remove(_e.s),oe.splice(me,1))}return F<N+1.5||oe.length>0}})}function Y(N=8){let F=i.turma();if(!F||!F.length)return;let Z=[];[[-1.6,-1.2],[1.6,-1.2],[-2.4,.4],[2.4,.4],[-1.2,1.4],[1.3,1.5]].forEach(([se,me],_e)=>{let Re=i.clonaPessoa(F[_e%F.length]),Ge=new vt;Ge.add(Re.inner),e.add(Ge);let re=Math.max(i.RUA+4.2,Math.min(i.RUA+8.8,n.pos.x+se)),ut=n.pos.z+me;Ge.position.set(re,l(re),ut),Ge.rotation.y=Math.atan2(n.pos.x-re,n.pos.z-ut)+(Math.random()-.5);for(let ft in Re.acts)Re.acts[ft].stop();let Oe=Re.acts[["danca1","danca2","robo"][_e%3]]||Re.acts.danca1||Re.acts.andar;Oe&&(Oe.reset().play(),Oe.time=Math.random()*2),Z.push({g:Ge,pe:Re})});let xe=0;u.push({update(se){xe+=se;for(let me of Z)me.pe.mixer.update(se);if(xe>N){for(let me of Z)e.remove(me.g);return!1}return!0}})}function fe(){let N=document.getElementById("top3");if(!N)return;let F=Object.entries(t.top||{}).sort((xe,se)=>se[1].n-xe[1].n).slice(0,3),Z=["\u{1F947}","\u{1F948}","\u{1F949}"],oe=xe=>String(xe||"").replace(/[&<>"]/g,se=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[se]);N.innerHTML='<div class="tt">\u{1F3C6} TOP 3 AJUDANTES DO DIA</div>'+(F.length?F.map(([xe,se],me)=>`<div class="lin"><span class="md">${Z[me]}</span>${se.foto?`<img src="${/^https?:/.test(se.foto)?"foto?u="+encodeURIComponent(se.foto):oe(se.foto)}" onerror="this.style.visibility='hidden'">`:'<span class="sf">\u{1F642}</span>'}<span class="nm">${oe(xe.slice(0,18))}</span><span class="qt">${se.n} \u{1F4F0}</span></div>`).join(""):'<div class="lin"><span class="nm">O Tio carregou tudo sozinho hoje!</span></div>'),N.classList.add("mostra"),clearTimeout(fe.t),fe.t=setTimeout(()=>N.classList.remove("mostra"),9e3)}function pe(){he(8),Y(8.5),fe()}function J(N,F){let Z=Math.max(1,Number(N.qtd)||1),oe=Math.max(1,Number(N.moedas)||1);if(F==="cafe")return R(N,oe*Z),!0;if(F==="passaro")return O(N,Z),!0;if(F==="vento")return W(N),!0;if(F==="empilhadeira"){for(let xe=0;xe<Math.min(Z,5);xe++)j(N,oe);return!0}return!1}return i.C.anima(N=>{try{V(N)}catch(F){console.log("caf\xE9:",F.message)}for(let F=u.length-1;F>=0;F--){let Z=!0;try{Z=u[F].update(N)}catch(oe){console.log("presente:",oe.message),Z=!1}Z===!1&&u.splice(F,1)}}),{presente:J,pacoteEntregue:_,festa:pe,soma:d,fimCafe:w,limpa(){t.cafe=null,X.length=0,t.top={}}}}var mS=12;function sg(i){let{scene:e,J:t,RUA:n,PILHA:s,ENTREGA:r,CAMINHAO:o}=i,a=[],l=[],c=0,u=-1,h=0,d=L=>Math.abs(L-n)<3.65?.02:.16,f=new b,p=new b,x=new b,m=new b,g=new b,{pega:M,solta:T}=i.rotulos,S={fase:"jornal",chao:L=>d(L),inicio:()=>new b(n+6.3+Math.random()*2.3,0,s.z+7+Math.random()*2.5),pega:L=>new b(s.x-.35-L%3*.55,0,s.z-1.05-L%2*.45),yawPega:0,origem:()=>new b(s.x-.2,s.y+.9,s.z-.3),objeto:()=>i.novoPacote(),tira:L=>i.tiraPacote(L),joga:L=>new b(r.x+(L%5-2)*.5,0,r.z+.4+L%2*.5),yawJoga:Math.PI,alvo:()=>i.bocaMundo(new b).add(new b((Math.random()-.5)*.6,0,-.4)),chegou:L=>i.chegouNoCaminhao(L),volta:()=>new b(n+6.8+Math.random()*1.6,0,r.z+.6),sai:()=>new b(n+6.8+Math.random()*1.6,0,o.z-14),restam:()=>i.restam(),reserva:L=>{t.voando+=L},libera:L=>{t.voando=Math.max(0,t.voando-L)},por:i.PACOTE},C=L=>L==="jornal"?S:i.rotaPeixe&&i.rotaPeixe(),R=null,_=[];function w(L){let j=new vt,K=new yt({color:1409085,roughness:.5,metalness:.3}),I=new yt({color:3621201,roughness:.5,metalness:.6}),he=new ye(new Kt(.42,.3,.3,4,1,!0),K);he.rotation.y=Math.PI/4,he.scale.set(1,1,1.4),he.position.set(0,.55,.1),he.material.side=Wt,j.add(he);let Y=new ye(new at(.42,.03,.58),K);Y.position.set(0,.41,.1),j.add(Y);let fe=new ye(new Kt(.17,.17,.09,16),new yt({color:1118481,roughness:.8}));fe.rotation.z=Math.PI/2,fe.position.set(0,.17,.58),j.add(fe);for(let J of[-.22,.22]){let N=new ye(new Kt(.022,.022,1.25,8),I);N.rotation.x=Math.PI/2-.32,N.position.set(J,.5,-.12),j.add(N);let F=new ye(new Kt(.018,.018,.38,6),I);F.position.set(J*.8,.2,-.15),j.add(F)}let pe=new vt;j.add(pe);for(let J=0;J<Math.min(10,L);J++){let N=i.novoPacote();e.remove(N),N.position.set((J%2-.5)*.26,.52+Math.floor(J/4)*.2,-.08+Math.floor(J/2)%2*.3),N.scale.setScalar(.85),pe.add(N)}return j.userData={roda:fe,carga:pe,maos:[new b(-.24,.74,-.66),new b(.24,.74,-.66)]},j}function V(L){let j=i.turma();if(!j||!j.length)return!1;let K=C(L.fase);if(!K)return!1;let I=Math.floor(Math.random()*j.length);I===u&&(I=(I+1)%j.length),u=I;let he=j[I],Y=i.clonaPessoa(he),fe=new vt;fe.add(Y.inner),e.add(fe);let pe=Y.acts;for(let se in pe)se!=="andar"&&pe[se].stop();let J=null;Y.inner.traverse(se=>{!J&&/^bip[_\s]?Head\d*_\d+$/i.test(se.name)&&(J=se)}),J||Y.inner.traverse(se=>{!J&&se.isBone&&/head/i.test(se.name)&&!/nub|top|end/i.test(se.name)&&(J=se)});let N=M(L.nome,L.foto);K.escalaRotulo&&N.scale.multiplyScalar(K.escalaRotulo),e.add(N);let F=c++,Z=(i.passo()||1.5)*he.alt/1.78,oe=l.length>20?1.35:1,xe={R:K,g:fe,mixer:Y.mixer,andar:pe.andar,ossos:i.ossosBraco(Y.inner),osCab:J,sp:N,alt:he.alt,estado:"entra",t:0,n:L.n,nome:L.nome,pos:K.inicio(F),pega:K.pega(F),corta:K.corta?K.corta(F):null,joga:K.joga(F),volta:K.volta(F),sai:K.sai(F),vel:Z,v:1.55*oe,obj:null,obj0:null,yaw:Math.PI,braco:0,golpes:0,faca:null};if(L.carrinho){let se=w(L.pac);se.position.set(0,0,.95),fe.add(se),xe.carrinho=se,xe.estado="leva",xe.v=2,K.fase==="jornal"&&xe.pos.set(n+6.6+Math.random()*.8,0,s.z+2.5),xe.joga=K.joga(1).add(new b(0,0,.5))}return xe.pos.y=K.chao(xe.pos.x),xe.andar.play(),a.push(xe),!0}function O(L,j,K){let I=j.x-L.pos.x,he=j.z-L.pos.z,Y=Math.hypot(I,he);if(Y<.12)return L.andar.timeScale=0,!0;let fe=Math.min(Y,L.v*K);return L.pos.x+=I/Y*fe,L.pos.z+=he/Y*fe,L.andar.timeScale=Math.min(1.8,L.v/L.vel),k(L,Math.atan2(I,he),K),!1}function k(L,j,K){let I=j-L.yaw;I=Math.atan2(Math.sin(I),Math.cos(I)),L.yaw+=I*Math.min(1,K*8)}function B(L){L.obj&&(L.R.tira||(j=>e.remove(j)))(L.obj),L.faca&&L.R.tiraCutelo&&L.R.tiraCutelo(L.faca),L.carrinho&&L.carrinho.userData.carga.clear(),T(L.nome,L.sp),e.remove(L.g),L.mixer.stopAllAction(),L.g.traverse(j=>{j.isMesh&&j.material.dispose?.()})}function q(L,j){let K=L.ossos;return K?(K.Lupperarm.getWorldPosition(f),K.Rupperarm.getWorldPosition(p),m.set(Math.sin(L.yaw),0,Math.cos(L.yaw)),j.copy(f).add(p).multiplyScalar(.5).addScaledVector(m,.32*L.alt/1.75).setY((f.y+p.y)/2-.2*L.alt/1.75)):j.copy(L.pos).setY(L.pos.y+L.alt*.62)}function y(L,j,K){let I=L.ossos;if(!I)return;m.set(Math.sin(L.yaw),0,Math.cos(L.yaw)),g.set(m.z,0,-m.x);let he=.2*L.alt/1.75;i.ikBraco([I.Lupperarm,I.Lforearm,I.Lhand],j.clone().addScaledVector(g,he),g.clone()),K||i.ikBraco([I.Rupperarm,I.Rforearm,I.Rhand],j.clone().addScaledVector(g,-he),g.clone().negate())}function W(L){t.fase!==R&&((a.length||l.length||_.length)&&ce(),R=t.fase);let j=performance.now();if(a.length<mS&&l.length&&j>h&&i.turma()){let K=l[0];V(K)?(l.shift(),h=j+(l.length>20?260:420)):C(K.fase)||l.shift()}for(let K=a.length-1;K>=0;K--){let I=a[K],he=I.R;I.t+=L;let Y=!1,fe=null;if(I.estado==="entra")O(I,I.pega,L)&&(I.estado="pega",I.t=0);else if(I.estado==="pega")k(I,he.yawPega,L),I.obj||(I.obj=he.objeto(),I.obj0=he.origem()),Y=!0,I.t>.55&&(I.estado=I.corta?"vaiCortar":"leva",I.t=0);else if(I.estado==="vaiCortar")Y=!0,O(I,I.corta.pos,L*.92)&&(I.estado="corta",I.t=0,I.golpes=0,!I.faca&&he.cutelo&&(I.faca=he.cutelo()));else if(I.estado==="corta"){k(I,I.corta.yaw,L);let pe=(I.t-.3)/.42;if(I.t>.3){let J=pe-Math.floor(pe),N=J<.55?J/.55:1-(J-.55)/.45;fe=I.corta.tabua.clone().add(x.set(0,.06+N*.38,0)),Math.floor(pe)>I.golpes-1&&J>.9&&I.golpes<3&&(I.golpes++,i.somTac&&i.somTac())}I.t>.3+3*.42&&(I.estado="leva",I.t=0,I.faca&&he.tiraCutelo&&(he.tiraCutelo(I.faca),I.faca=null))}else if(I.estado==="leva")Y=!0,O(I,I.joga,L*.92)&&(I.estado="joga",I.t=0);else if(I.estado==="joga"&&I.carrinho){k(I,he.yawJoga,L);let pe=I.carrinho.userData.carga.children;if(I.solta=I.solta||0,I.t>.4&&pe.length&&I.t>.4+I.solta*.15){let J=pe[pe.length-1];J.updateMatrixWorld(!0);let N=J.getWorldPosition(new b);I.carrinho.userData.carga.remove(J),J.position.copy(N),J.scale.setScalar(1),e.add(J),I.solta++;let F=pe.length===0,Z=I.n;i.somJogar&&i.somJogar(),_.push({o:J,R:he,de:N,para:he.alvo(),t:0,dur:.55,h:.9,n:F?Z:0,so:!F}),F&&(I.n=0)}!pe.length&&I.t>.4+I.solta*.15+.5&&(I.estado="volta",I.t=0)}else if(I.estado==="joga"){if(k(I,he.yawJoga,L),Y=I.t<.3,I.t>.3&&I.obj){let pe=I.obj,J=I.n;I.obj=null,i.somJogar&&i.somJogar(),_.push({o:pe,R:he,de:pe.position.clone(),para:he.alvo(),t:0,dur:.6,h:1.1,n:J}),I.n=0}I.t>.8&&(I.estado="volta",I.t=0)}else if(I.estado==="volta")O(I,I.volta,L)&&(I.estado="sai");else if(I.estado==="sai"&&O(I,I.sai,L)){B(I),a.splice(K,1);continue}if(I.pos.y=he.chao(I.pos.x),I.g.position.copy(I.pos),I.g.rotation.y=I.yaw,I.mixer.update(L),I.g.updateMatrixWorld(!0),I.carrinho){if(I.carrinho.userData.roda.rotation.x+=(I.andar.timeScale>0?I.v:0)*L/.17,I.ossos){I.carrinho.updateMatrixWorld(!0);let[pe,J]=I.carrinho.userData.maos;m.set(Math.sin(I.yaw),0,Math.cos(I.yaw)),g.set(m.z,0,-m.x),i.ikBraco([I.ossos.Lupperarm,I.ossos.Lforearm,I.ossos.Lhand],I.carrinho.localToWorld(J.clone()),g.clone()),i.ikBraco([I.ossos.Rupperarm,I.ossos.Rforearm,I.ossos.Rhand],I.carrinho.localToWorld(pe.clone()),g.clone().negate())}I.osCab?I.osCab.getWorldPosition(f):f.copy(I.pos).setY(I.pos.y+I.alt),I.sp.position.set(f.x,f.y+.4*I.alt/1.75,f.z);continue}if(I.braco=Math.max(0,Math.min(1,I.braco+(Y||I.estado==="corta"?L*6:-L*4))),I.estado==="corta"&&I.obj)I.obj.position.lerp(I.corta.tabua.clone().add(x.set(0,.05,0)),Math.min(1,L*10)),I.obj.rotation.set(0,I.yaw+Math.PI/2,0),fe&&I.ossos&&(i.ikBraco([I.ossos.Rupperarm,I.ossos.Rforearm,I.ossos.Rhand],fe,g.set(-Math.cos(I.yaw),0,Math.sin(I.yaw))),I.faca&&i.seguraCutelo&&i.seguraCutelo(I.faca,I.ossos.Rhand,I.ossos.Rforearm,g)),y(I,I.corta.tabua.clone().add(x.set(0,.08,0)),!0);else if(I.obj||I.braco>.02){let pe=q(I,new b);if(I.obj){if(I.estado==="pega"){let J=Math.min(1,I.t/.45);I.obj.position.lerpVectors(I.obj0,pe,J),I.obj.position.y+=Math.sin(J*Math.PI)*.25}else I.obj.position.copy(pe);I.obj.rotation.set(0,I.yaw+(he.fase==="jornal"?0:Math.PI/2),0)}if(I.braco>.02){let J=I.obj?I.obj.position:pe;y(I,new b().copy(I.pos).setY(J.y-.35).lerp(J,I.braco))}}I.osCab?I.osCab.getWorldPosition(f):f.copy(I.pos).setY(I.pos.y+I.alt),I.sp.position.set(f.x,f.y+.4*I.alt/1.75,f.z)}for(let K=_.length-1;K>=0;K--){let I=_[K];I.t+=L/I.dur;let he=Math.min(1,I.t);I.o.position.lerpVectors(I.de,I.para,he),I.o.position.y+=Math.sin(he*Math.PI)*I.h,I.o.rotation.z+=L*8,he>=1&&(_.splice(K,1),(I.R.tira||(Y=>e.remove(Y)))(I.o),I.n&&(I.R.libera(I.n),I.R.chegou(I.n)))}}function X(L,j){let K=C(t.fase);if(!K)return 0;j=Math.max(1,Math.min(400,Math.floor(j)||1));let I=0;for(let he=0;he<j;he++){let Y=K.restam();if(Y<=0)break;let fe=Math.min(K.por,Y);K.reserva(fe),I+=fe,l.push({n:fe,fase:t.fase,nome:(L.nome||"?").slice(0,24),foto:L.foto||""})}return I}function z(L,j){let K=C(t.fase);if(!K)return 0;let I=Math.min(Math.max(1,j)*K.por,K.restam());return I<=0?0:(K.reserva(I),l.unshift({n:I,pac:Math.max(1,j),carrinho:!0,fase:t.fase,nome:(L.nome||"?").slice(0,24),foto:L.foto||""}),I)}function ce(){for(let L of a)B(L),L.n&&L.R.libera(L.n);for(let L of l){let j=C(L.fase);j&&j.libera(L.n)}for(let L of _)(L.R.tira||(j=>e.remove(j)))(L.o),L.R.libera(L.n);a.length=0,l.length=0,_.length=0}return{update:W,chegam:X,chegaCarrinho:z,limpa:ce,quantos:()=>a.length+l.length,dbg:()=>({fila:l.length,l:a.map(L=>[L.estado,+L.pos.x.toFixed(1),+L.pos.z.toFixed(1)])})}}function rg(i){let e=new Map;function t(s,r){let o=e.get(s);if(!o){let l=document.createElement("canvas");l.width=512,l.height=600;let c=l.getContext("2d");c.scale(2,2),c.imageSmoothingQuality="high";let u=new yn(l);u.colorSpace=Dt,u.anisotropy=4,u.generateMipmaps=!0,u.minFilter=Jn;let h=d=>{if(c.clearRect(0,0,256,300),c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.fillStyle="#1b1b1b",c.beginPath(),c.arc(128,104,100,0,Math.PI*2),c.fill(),c.fillStyle="#f97316",c.beginPath(),c.arc(128,104,94,0,Math.PI*2),c.fill(),c.save(),c.beginPath(),c.arc(128,104,82,0,Math.PI*2),c.clip(),d){let x=Math.min(d.width,d.height);c.drawImage(d,(d.width-x)/2,(d.height-x)/2,x,x,46,22,164,164)}else c.fillStyle="#0f5132",c.fillRect(0,0,256,300),c.fillStyle="#fff",c.font="bold 96px Arial",c.textAlign="center",c.textBaseline="middle",c.fillText((s||"?")[0].toUpperCase(),128,108);c.restore();let f=(s||"").slice(0,12);c.font="bold 46px Arial";let p=Math.min(254,c.measureText(f).width+28);c.fillStyle="rgba(17,24,39,.94)",c.beginPath(),c.roundRect(128-p/2,220,p,66,33),c.fill(),c.fillStyle="#fff",c.textAlign="center",c.textBaseline="middle",c.fillText(f,128,254,244),u.needsUpdate=!0};if(h(null),r){let d=new Image;d.crossOrigin="anonymous",d.onload=()=>h(d),d.src=/^https?:/.test(r)?"foto?u="+encodeURIComponent(r):r}o={tex:u,n:0},e.set(s,o)}o.n++;let a=new qn(new On({map:o.tex,transparent:!0,depthWrite:!1}));return a.scale.set(.55,.55*300/256,1),a}function n(s,r){i.remove(r),r.material.dispose();let o=e.get(s);o&&--o.n<=0&&(o.tex.dispose(),e.delete(s))}return{pega:t,solta:n}}var og=["correndo","correndo_com_caixa","carregando_caixa","parado","pegando_objeto","arremessando","pulo","tropecando","comemorando","pose_sentado_homem","caindo_de_cara","levantando_do_chao","sentado_vitoria","sentado_parado","sentado_conversando","sentado_conversando_2"],gS=new Set(["pegando_objeto","arremessando","pulo","tropecando","comemorando","caindo_de_cara","levantando_do_chao","sentado_vitoria"]);function ag(i){let{scene:e,tio:t,trocar:n,nodePos:s,texturaJornal:r,criaCaminhao:o,batida:a,ctxSom:l,saida:c,relata:u,poeira:h,qs:d}=i,f=s(2),p=f-9,x=f+8.5,m=new b(f+3.6,0,s(2)-37.5),g=new b(m.x,0,m.z+3),M=new b(m.x+.3,.05,g.z+1.6),T=new b(f+9.35,.16,s(2)-21),S=new b(x-.05,.16,T.z),C=m.z-6.5,R=S.z+8,_=m.x-1.55,w=m.x+1.55,V=m.z-4.3,O=g.z+.35;function k(P){if(nt&&nt.visible&&Math.abs(nt.position.z-m.z)<.5&&P.x>_&&P.x<w&&P.z>V&&P.z<O){let ee=[P.x-_,w-P.x,P.z-V,O-P.z],te=Math.min(...ee);te===ee[0]?P.x=_:te===ee[1]?P.x=w:te===ee[2]?P.z=V:P.z=O}}let B=f+4,q=(()=>{try{return JSON.parse(localStorage.getItem("tioTrabalho")||"{}")}catch{return{}}})(),y={nivel:Math.max(1,q.nivel|0)||1,feitos:Math.max(0,q.feitos|0),carregando:null,estado:"livre",t:0,chao:[],voos:[],fim:!1,piloto:0,boost:0,prontoAnim:!1},W=5,X=rg(e),z=()=>1e3,ce=()=>1e3,L=P=>P<=1?5:P<=5?10:P<=10?20:P<=30?30:Math.round(P),j=P=>{let ee=Math.max(1,Number(P.qtd)||1),te=Number(P.moedas)||Math.max(1,Math.round((Number(P.valor)||ee)/ee));return L(te)*ee};y.meta=z(y.nivel),y.feitos>=y.meta&&(y.feitos=0),y.voando=0,y.fase="jornal";let K=()=>{try{localStorage.setItem("tioTrabalho",JSON.stringify({nivel:y.nivel,feitos:y.feitos,fase:y.fase,entregas:y.entregas}))}catch{}},I=null,he=.548/104.3,Y=new mt().setFromAxisAngle(new b(1,0,0),-Math.PI/2),fe=new mt;function pe(P){for(let ee of P.tracks){let te=ee.values;if(/Hips\.position$/.test(ee.name)){for(let Ie=0;Ie<te.length;Ie+=3){let ke=te[Ie],ht=te[Ie+1],Mt=te[Ie+2];te[Ie]=he*ke,te[Ie+1]=he*Mt,te[Ie+2]=-he*ht}for(let Ie=3;Ie<te.length;Ie+=3)te[Ie]=te[0],te[Ie+1]=te[1]}else if(/Hips\.quaternion$/.test(ee.name))for(let Ie=0;Ie<te.length;Ie+=4)fe.fromArray(te,Ie),fe.premultiply(Y),fe.toArray(te,Ie)}return P}let J=new Ri,N=og.length;for(let P of og)J.load("models/jogo/"+P+".glb",ee=>{let te=pe(ee.animations[0]);te.name=P;let Ie=t.mixer.clipAction(te);t.acts[P]=Ie,gS.has(P)&&(Ie.setLoop(zs,1),Ie.clampWhenFinished=!0),--N===0&&(y.prontoAnim=!0,console.log("anima\xE7\xF5es do trabalho prontas"))},void 0,ee=>{u("anima\xE7\xE3o do trabalho falhou: "+P+" "+(ee&&ee.message)),--N===0&&(y.prontoAnim=!0)});function F(P){let ee=document.createElement("canvas");ee.width=256,ee.height=128;let te=ee.getContext("2d");if(P){te.fillStyle="#efe9db",te.fillRect(0,0,256,128),te.fillStyle="#1f3b73",te.fillRect(0,0,256,18),te.fillStyle="#b3242a",te.font="bold 30px Georgia, serif",te.textAlign="center",te.fillText("JORNAL",128,52),te.fillStyle="#333";for(let ke=0;ke<6;ke++)te.fillRect(18,66+ke*9,100,4),te.fillRect(138,66+ke*9,100,4)}else{te.fillStyle="#e9e2d0",te.fillRect(0,0,256,128);for(let ke=0;ke<128;ke+=3)te.fillStyle=ke%6?"#d8cfb9":"#f6f1e4",te.fillRect(0,ke,256,1.5)}te.fillStyle="#7a5a33",te.fillRect(120,0,16,128),P&&te.fillRect(0,56,256,14);let Ie=new yn(ee);return Ie.colorSpace=Dt,Ie}let Z=new at(.5,.26,.38),oe=new yt({map:F(!1),roughness:.85}),xe=new yt({map:F(!0),roughness:.8}),se=[oe,oe,xe,oe,oe,oe],me=()=>{let P=new ye(Z,se);return P.castShadow=!1,e.add(P),P},_e=P=>{P&&P.parent&&P.parent.remove(P)},Re=new vt;Re.position.copy(T),e.add(Re);{let P=new yt({color:9069111,roughness:.9});for(let ht of[-.42,0,.42]){let Mt=new ye(new at(1.2,.05,.22),P);Mt.position.set(0,.13,ht),Re.add(Mt)}for(let ht of[-.5,0,.5]){let Mt=new ye(new at(.14,.11,1.06),P);Mt.position.set(ht,.055,0),Re.add(Mt)}let ee=document.createElement("canvas");ee.width=256,ee.height=96;let te=ee.getContext("2d");te.fillStyle="#1f3b73",te.fillRect(0,0,256,96),te.fillStyle="#fff",te.font="bold 34px Arial",te.textAlign="center",te.fillText("JORNAL",128,44),te.font="bold 22px Arial",te.fillText("DO BAIRRO",128,78);let Ie=new yn(ee);Ie.colorSpace=Dt;let ke=new ye(new fn(.9,.34),new yt({map:Ie,roughness:.6}));ke.position.set(0,1.75,-.66),Re.add(ke);for(let ht of[-1,1]){let Mt=new ye(new at(.05,1.6,.05),P);Mt.position.set(ht*.4,.9,-.66),Re.add(Mt)}}let Ge=16,re=new Bn(Z,se,Ge);re.position.copy(T),e.add(re);let ut=new ot,Oe=new b,ft=new b(1,1,1),_t=new mt,tt=new Xn;function H(P){let ee=Math.floor(P/4),te=P%4;return Oe.set(te%2?.27:-.27,.29+ee*.27,te<2?-.2:.2)}let Ve=()=>Math.max(0,y.meta-y.feitos-(y.carregando?W:0)-y.chao.length*W-y.voando);function Ze(){let P=Math.min(Ge,Math.ceil(Ve()/W));for(let ee=0;ee<P;ee++)tt.set(0,(ee*37%7-3)*.03,0),_t.setFromEuler(tt),ut.compose(H(ee),_t,ft),re.setMatrixAt(ee,ut);re.count=P,re.instanceMatrix.needsUpdate=!0}let nt=null,Te=null;function tn(){let P=o(),ee=P.children[0],te=ee.material.slice();te[5]=new St({visible:!1}),ee.material=te;let Ie=new ye(new at(2.18,2.28,4.1),new yt({color:8020552,roughness:1,side:vn}));Ie.position.copy(ee.position),P.add(Ie);let ke=[];for(let ht of[-1,1]){let Mt=new vt;Mt.position.set(ht*1.15,1.85,-3),P.add(Mt);let Tn=new ye(new at(1.12,2.3,.05),new yt({color:15328211,roughness:.7}));Tn.position.set(-ht*.56,0,0),Mt.add(Tn),Mt.rotation.y=ht*1.95,ke.push(Mt)}P.userData.portas=ke,Te=new Bn(Z,se,64),Te.count=0,P.add(Te),P.position.copy(m),P.rotation.y=Math.PI,e.add(P),nt=P,rt()}function st(P){let ee=Math.floor(P/16),te=P%16,Ie=Math.floor(te/4),ke=te%4;return Oe.set(-.8+ke*.53,.78+ee*.27,.95-Ie*.52)}function rt(){if(!Te)return;let P=Math.min(64,Math.round(y.feitos/y.meta*64));for(let ee=0;ee<P;ee++)tt.set(0,(ee*53%5-2)*.05,0),_t.setFromEuler(tt),ut.compose(st(ee),_t,ft),Te.setMatrixAt(ee,ut);Te.count=P,Te.instanceMatrix.needsUpdate=!0}let D=P=>P.set(m.x,1.55,g.z-.7);function E(P,ee,te,Ie,ke=1){let ht=l();if(!ht)return;let Mt=Math.floor(ht.sampleRate*P),Tn=ht.createBuffer(1,Mt,ht.sampleRate),Je=Tn.getChannelData(0);for(let nn=0;nn<Mt;nn++)Je[nn]=(Math.random()*2-1)*Math.pow(1-nn/Mt,1.4);let Pt=ht.createBufferSource();Pt.buffer=Tn;let sn=ht.createBiquadFilter();sn.type="bandpass",sn.Q.value=ke,sn.frequency.setValueAtTime(ee,ht.currentTime),sn.frequency.exponentialRampToValueAtTime(te,ht.currentTime+P);let Lt=ht.createGain();Lt.gain.value=Ie,Pt.connect(sn),sn.connect(Lt),Lt.connect(c()),Pt.start()}let Q=()=>E(.25,2400,1200,.5,.8),Me=()=>E(.35,500,2e3,.35,1.2);function ge(){let P=l();if(!P)return;let ee=P.currentTime;[523,659,784,1047].forEach((te,Ie)=>{let ke=P.createOscillator(),ht=P.createGain();ke.type="triangle",ke.frequency.value=te,ht.gain.setValueAtTime(0,ee+Ie*.13),ht.gain.linearRampToValueAtTime(.22,ee+Ie*.13+.02),ht.gain.exponentialRampToValueAtTime(.001,ee+Ie*.13+(Ie===3?.9:.3)),ke.connect(ht),ht.connect(c()),ke.start(ee+Ie*.13),ke.stop(ee+Ie*.13+1)})}let Pe=()=>{let P=l();if(!P)return;let ee=P.createOscillator(),te=P.createGain();ee.type="square",ee.frequency.value=1150,te.gain.setValueAtTime(.06,P.currentTime),te.gain.setValueAtTime(0,P.currentTime+.22),ee.connect(te),te.connect(c()),ee.start(),ee.stop(P.currentTime+.25)},ve=()=>{let P=l();if(!P)return;let ee=P.createOscillator(),te=P.createGain();ee.type="sine",ee.frequency.setValueAtTime(880,P.currentTime),ee.frequency.exponentialRampToValueAtTime(1320,P.currentTime+.08),te.gain.setValueAtTime(.18,P.currentTime),te.gain.exponentialRampToValueAtTime(.001,P.currentTime+.35),ee.connect(te),te.connect(c()),ee.start(),ee.stop(P.currentTime+.4)},ie=document.getElementById("placa"),le=document.getElementById("jogo-banner"),Se=document.getElementById("jogo-pops");function U(){document.body.classList.toggle("fase-moto",y.fase==="moto"),ie&&(ie.innerHTML=y.fase==="moto"?`\u{1F41F} PEIXES <b>${y.entregas}/${y.metaE}</b>`:`\u{1F4F0} CAMINH\xC3O <b>${y.feitos}/${y.meta}</b>`)}let de=document.getElementById("jogo-fade");function ae(P){if(!de)return P();de.classList.add("mostra"),setTimeout(()=>{try{P()}finally{setTimeout(()=>de.classList.remove("mostra"),250)}},550)}function Ee(P,ee){if(!Se)return;let te=document.createElement("div");te.className="pop",te.textContent=P,ee&&(te.style.color=ee),te.style.left=30+Math.random()*40+"%",Se.appendChild(te),setTimeout(()=>te.remove(),2600)}function Ae(){be(y.fase==="moto"?"\u{1F41F} COMANDOS<small>ESPA\xC7O d\xE1 uma facada (3 facadas = peixe no balde)<br>P piloto autom\xE1tico<br>0 zera o placar</small>":"\u{1F4F0} COMANDOS<small>W A S D anda \xB7 SHIFT corre \xB7 ESPA\xC7O pega na banca / joga no caminh\xE3o / pula<br>P piloto autom\xE1tico \xB7 0 zera o placar</small>",6e3)}function be(P,ee=4500){le&&(le.innerHTML=P,le.classList.add("mostra"),clearTimeout(be.t),be.t=setTimeout(()=>le.classList.remove("mostra"),ee))}let De={w:0,a:0,s:0,d:0,shift:0},Be={w:0,a:0,s:0,d:0,shift:0},we=!1,Ke=0,gt={w:"w",arrowup:"w",a:"a",arrowleft:"a",s:"s",arrowdown:"s",d:"d",arrowright:"d",shift:"shift"};addEventListener("keydown",P=>{let ee=P.key.toLowerCase();gt[ee]?(De[gt[ee]]=1,Ke=performance.now(),P.preventDefault()):ee===" "||ee==="spacebar"?(P.repeat||(we=!0),Ke=performance.now(),P.preventDefault()):ee==="p"&&!P.repeat?Qt(!y.piloto):ee==="0"&&!P.repeat?Nt():ee==="t"&&!P.repeat?Ae():ee==="1"&&!P.repeat?ue("jornal"):ee==="2"&&!P.repeat&&ue("moto")}),addEventListener("keyup",P=>{let ee=P.key.toLowerCase();gt[ee]&&(De[gt[ee]]=0)}),addEventListener("blur",()=>{De.w=De.a=De.s=De.d=0});function Ne(P){P&&(P.k&&P.k in Be&&(Be[P.k]=P.v?1:0,Ke=performance.now(),P.v&&(Be.t=performance.now())),P.acao&&(we=!0,Ke=performance.now()),"piloto"in P&&Qt(!!P.piloto),(P.fase==="moto"||P.fase==="jornal")&&ue(P.fase),P.zera&&Nt())}function Nt(){try{Le.limpa(),It.limpa()}catch{}y.nivel=1,y.feitos=0,y.meta=z(1),y.entregas=0,y.metaE=ce(1),y.voando=0,y.voandoP=0,y.fim=!1,y.carregando&&(_e(y.carregando),y.carregando=null);for(let P of y.chao)_e(P);y.chao=[],K(),rt(),Ze(),U(),y.fase!=="jornal"&&ue("jornal"),be("\u{1F504} PLACAR ZERADO<small>dia 1 \xB7 caminh\xE3o e balde vazios</small>",3e3)}setInterval(()=>{Be.t&&performance.now()-Be.t>4e3&&(Be.w||Be.a||Be.s||Be.d)&&(Be.w=Be.a=Be.s=Be.d=0)},1e3);function Qt(P){y.piloto=P?1/0:0;try{window.__sock&&window.__sock.emit("jogoPiloto",{on:!!P,ate:0})}catch{}console.log("piloto autom\xE1tico",P?"ligado":"desligado")}let Di=new b,Qi=new b,Lr=new b,oc="";function In(P,ee=.18,te=1){let Ie=t.acts[P];Ie&&((oc!==P||!Ie.isRunning())&&(n(P,ee),oc=P),Ie.timeScale=te)}let ac=(P,ee)=>Math.hypot(t.pos.x-P.x,t.pos.z-P.z)<ee,Ni=()=>t.pos.x>S.x-1.6&&Math.abs(t.pos.z-S.z)<1.5,Dr=()=>ac(M,1.9);function cc(){if(!(y.estado!=="livre"||y.fim)){if(!y.carregando){let P=y.chao.find(ee=>Math.hypot(ee.position.x-t.pos.x,ee.position.z-t.pos.z)<1.3);return P?js(P):Ni()&&Ve()>0?js(null):uc()}if(Dr())return lc();Ui()}}function Go(P){t.yawAlvo=Math.atan2(P.x-t.pos.x,P.z-t.pos.z)}function js(P){y.estado="pegar",y.t=0,y.doChao=P,Go(P?P.position:T),In("pegando_objeto",.15,y.cafe&&y.cafe.fase==="turbo"?2.3:1.6)}function lc(){y.estado="jogar",y.t=0,Go(g),In("arremessando",.15,y.cafe&&y.cafe.fase==="turbo"?1.95:1.35)}function uc(){y.estado="pular",y.t=0,In("pulo",.1,1.05)}function Ui(){let P=y.carregando;P&&(y.carregando=null,y.voos.push({obj:P,de:P.position.clone(),para:new b(t.pos.x+Math.sin(t.yaw)*.5,.29,t.pos.z+Math.cos(t.yaw)*.5),t:0,dur:.35,h:.1,fim:ee=>{ee.rotation.set(0,t.yaw+.3,0),y.chao.push(ee)}}))}function hc(P){if(!y.fim){if(y.estado!=="livre"||!y.prontoAnim){y.carregando&&Ui();return}if(y.estado="tropeco",y.t=0,In("tropecando",.12,1.15),y.carregando){let ee=y.carregando;y.carregando=null;let te=Di.set(Math.sin(t.yaw),0,Math.cos(t.yaw));y.voos.push({obj:ee,de:ee.position.clone(),para:new b(Zs(t.pos.x+te.x*1.6),.29,Ks(t.pos.z+te.z*1.6)),t:0,dur:.6,h:.7,fim:Ie=>{Ie.rotation.set(0,Math.random()*3,0),y.chao.push(Ie),a()}})}P&&Ee("\u{1F635} "+P,"#fca5a5")}}let Zs=P=>Math.max(p,Math.min(x,P)),Ks=P=>Math.max(C,Math.min(R,P));function Df(P=0,ee=W){let te=me();te.visible=!1,y.voando+=ee;let Ie=T.clone().add(Qi.set((Math.random()-.5)*.5,1.1,0)),ke=D(new b).add(Qi.set((Math.random()-.5)*.8,0,-.5));y.voos.push({obj:te,de:Ie,para:ke,t:-P,dur:1.4,h:4.5,gira:!0,fim:ht=>{_e(ht),y.voando-=ee,Nr(ee)}})}function Nr(P=W){y.feitos=Math.min(y.meta,y.feitos+P),a(),rt(),U(),K(),y.feitos>=y.meta&&!y.fim&&dc()}function Nf(P){if(y.feitos<=0||y.fim)return hc(P);y.feitos--,rt(),U(),K();let ee=me(),te=D(new b),Ie=T.clone().add(Qi.set(0,.6,0));y.voos.push({obj:ee,de:te,para:Ie,t:0,dur:1.2,h:3,gira:!0,fim:ke=>{_e(ke),Ze()}}),Ee("\u{1F4F0} \u22121 "+(P||""),"#fca5a5")}function dc(){y.fim=!0,K(),setTimeout(()=>{y.carregando&&Ui(),y.estado="comemora",y.t=0,In("comemorando",.2,1),ge(),be(`\u{1F389} CAMINH\xC3O CHEIO!<small>${y.meta} jornais carregados</small>`,6e3),y.cafe&&It.fimCafe(),It.festa()},600);let P=0,ee=nt.userData.portas,te=nt.position.z;i.anima(Ie=>{P+=Ie;let ke=Math.min(1,Math.max(0,P-8.2)/1.2);ee.forEach((Mt,Tn)=>{Mt.rotation.y=(Tn?1:-1)*1.95*(1-ke)});let ht=9.5;if(P>ht){let Mt=P-ht;nt.position.z=te-2.4*Mt*Mt;for(let Tn of nt.userData.rodas)Tn.rotation.x+=Ie*Mt*6}if(P>ht+5.5)return ae(()=>{t.pos.set((p+x)/2,.16,S.z-2),t.yaw=0,t.yawAlvo=0,y.estado="livre",y.top={},$()}),!1})}function A(){ae(()=>{for(let P of y.chao)_e(P);y.chao=[],y.fase="moto",y.entregas=0,y.metaE=ce(y.nivel),y.fim=!1,y.estado="livre",nt.position.copy(m),nt.visible=!0,I.entra(),K(),U(),setTimeout(()=>be(`\u{1F41F} HORA DA PEIXARIA!<small>${y.metaE} peixes pra cortar</small>`,4e3),600)})}function G(){y.fim=!0,K(),In("sentado_vitoria",.2,1),ge(),be(`\u{1F389} DIA ${y.nivel} CONCLU\xCDDO!<small>${y.metaE} peixes no balde</small>`,5500),setTimeout(()=>ae(()=>{I.sai(),y.fase="jornal",t.pos.set((p+x)/2,.16,S.z-2),t.yaw=0,t.yawAlvo=0,y.estado="livre",$()}),4500)}function ue(P){P===y.fase||!I||ae(()=>{if(y.fim=!1,y.estado="livre",P==="moto"){y.carregando&&(_e(y.carregando),y.carregando=null);for(let ee of y.chao)_e(ee);y.chao=[],y.fase="moto",y.metaE=ce(y.nivel),y.entregas>=y.metaE&&(y.entregas=0),I.entra()}else I.sai(),y.fase="jornal",nt.position.copy(m),nt.userData.portas.forEach((ee,te)=>{ee.rotation.y=(te?1:-1)*1.95}),t.pos.set((p+x)/2,.16,S.z-2),t.yaw=0,t.yawAlvo=0,Ze(),rt();K(),U()})}function $(){y.nivel++,y.meta=z(y.nivel),y.feitos=0,y.fim=!1;for(let Ie of y.chao)_e(Ie);y.chao=[],K(),U(),Ze(),nt.userData.portas.forEach((Ie,ke)=>{Ie.rotation.y=(ke?1:-1)*1.95}),rt();let P=0,ee=0,te=m.z-60;nt.position.set(m.x,0,te),i.anima(Ie=>{P+=Ie;let ke=Math.min(1,P/6),ht=1-Math.pow(1-ke,3);ke<.95&&(ee-=Ie)<=0&&(ee=.55,Pe()),nt.position.z=te+(m.z-te)*ht;for(let Mt of nt.userData.rodas)Mt.rotation.x-=Ie*(1-ht)*10;if(ke>=1)return be(`\u{1F4F0} DIA ${y.nivel}<small>${y.meta} jornais pra carregar</small>`,3500),!1})}function ne(P){if(!y.prontoAnim){In("parado");return}if(y.fase==="moto"&&I){I.M.ativo||I.entra();let Je=performance.now();y.piloto&&Je>y.piloto&&Qt(!1);let Pt=De.w||De.a||De.s||De.d||Be.w||Be.a||Be.s||Be.d,sn={w:De.w||Be.w,a:De.a||Be.a,s:De.s||Be.s,d:De.d||Be.d,acao:we,piloto:!!y.piloto&&!Pt&&Je-Ke>1500};we=!1,y.fim?(t.pos.copy(I.M.pos),I.M.v=Math.max(0,I.M.v-8*P)):I.mover(P,sn);return}if(y.t+=P,y.tchauAte>performance.now()&&!y.carregando&&y.estado==="livre"){In("parado",.2),t.yawAlvo=0;return}if(y.cafe&&y.cafe.fase==="bebe"){In(y.carregando?"carregando_caixa":"parado",.2),t.yawAlvo=0;let Je=-t.yaw;Je=Math.atan2(Math.sin(Je),Math.cos(Je)),t.yaw+=Je*Math.min(1,P*10);return}let ee=!!(y.cafe&&y.cafe.fase==="turbo");ee&&(y.t+=P*1.4),(t.pos.x<p-.3||t.pos.x>x+.3||t.pos.z<C-.3||t.pos.z>R+.3)&&(t.pos.x=Zs(t.pos.x),t.pos.z=Ks(t.pos.z),t.pos.y=.16);let te=0,Ie=0,ke=performance.now();y.piloto&&ke>y.piloto&&Qt(!1);let ht=De.w||De.a||De.s||De.d||Be.w||Be.a||Be.s||Be.d;if(ee||y.piloto&&!ht&&ke-Ke>1500){let Je=y.carregando?M:y.chao[0]?y.chao[0].position:S,Pt=Je.x-t.pos.x,sn=Je.z-t.pos.z,Lt=Math.hypot(Pt,sn);y.estado==="livre"&&!y.fim&&((y.carregando?Dr():y.chao[0]?Lt<1.1:Ni()&&Lt<.9)&&Ve()+(y.chao.length?1:0)+(y.carregando?1:0)>0?we=!0:Lt>.15&&(te=Pt/Lt,Ie=sn/Lt))}else te=(De.d||Be.d)-(De.a||Be.a),Ie=(De.s||Be.s)-(De.w||Be.w);we&&(we=!1,cc());let Mt=Math.hypot(te,Ie);if((y.estado==="livre"||y.estado==="pular")&&Mt>.01&&!y.fim){te/=Mt,Ie/=Mt;let Je=ee||De.shift||Be.shift||y.piloto&&!ht,Pt=(y.carregando?Je?2.7:1.7:Je?3.6:1.9)*(ke<y.boost?1.3:1)*(ee?3.2:1);t.pos.x=Zs(t.pos.x+te*Pt*P),t.pos.z=Ks(t.pos.z+Ie*Pt*P),k(t.pos),t.pos.y=Math.abs(t.pos.x-f)<3.65?.02:.16,t.yawAlvo=Math.atan2(te,Ie),y.estado==="livre"&&(y.carregando?In("correndo_com_caixa",.2,Math.min(2.6,Pt/2.7)):Je?In("correndo",.2,Math.min(2.6,Pt/2.9)):In("andar",.25,Pt/(t.passo||1.5)))}else y.estado==="livre"&&In(y.carregando?"carregando_caixa":"parado",.25,1);if(t.yawAlvo!=null){let Je=t.yawAlvo-t.yaw;Je=Math.atan2(Math.sin(Je),Math.cos(Je)),t.yaw+=Je*Math.min(1,P*12)}if(y.estado==="pegar"){if(y.t>.62&&!y.carregando){if(y.doChao){let Je=y.chao.indexOf(y.doChao);Je>=0&&y.chao.splice(Je,1),y.carregando=y.doChao}else y.carregando=me();Q(),Ze()}y.t>1.05&&(y.estado="livre",y.doChao=null)}else if(y.estado==="jogar"){if(y.t>.62&&y.carregando){let Je=y.carregando;y.carregando=null,Me(),y.voando+=W,y.voos.push({obj:Je,de:Je.position.clone(),para:D(new b).add(Qi.set((Math.random()-.5)*.6,0,-.4)),t:0,dur:.6,h:1.2,gira:!0,fim:Pt=>{_e(Pt),y.voando-=W,Nr(W),Ee("\u{1F4F0} +"+W,"#fde68a")}}),It.pacoteEntregue()}y.t>1.15&&(y.estado="livre")}else y.estado==="pular"?y.t>.85&&(y.estado="livre"):y.estado==="tropeco"?(y.t<.9&&(t.pos.x=Zs(t.pos.x+Math.sin(t.yaw)*1.2*P),t.pos.z=Ks(t.pos.z+Math.cos(t.yaw)*1.2*P)),y.t>2.3&&(y.estado="livre")):y.estado==="comemora"&&y.t>2.9&&(y.estado="livre")}let Le=sg({rotaPeixe:()=>I&&I.rotaAjudante,seguraCutelo:(...P)=>I&&I.seguraCutelo&&I.seguraCutelo(...P),somTac:()=>I&&I.somTac&&I.somTac(),rotulos:X,scene:e,turma:()=>i.turma&&i.turma(),clonaPessoa:i.clonaPessoa,ossosBraco:i.ossosBraco,ikBraco:i.ikBraco,passo:()=>t.passo||1.5,J:y,RUA:f,PILHA:T,ENTREGA:M,CAMINHAO:m,novoPacote:me,tiraPacote:_e,bocaMundo:D,chegouNoCaminhao:Nr,somJogar:Me,restam:Ve,PACOTE:W}),He={};t.obj.traverse(P=>{P.isBone&&/LeftHand$/.test(P.name)&&(He.e=P),P.isBone&&/RightHand$/.test(P.name)&&(He.d=P)});let Ce={};t.obj.traverse(P=>{if(P.isBone){let ee=P.name.replace(/^mixamorig:?/,"");Ce[ee]||(Ce[ee]=P)}});let Ue=new b,qe=new b,pt=new b;i.anima(P=>{try{Le.update(P)}catch(ee){u("ajudantes: "+ee.message)}if(y.fase==="jornal"&&y.tchauAte>performance.now()&&!y.carregando&&Ce.RightArm&&i.ikBraco){let ee=performance.now();Ce.RightArm.getWorldPosition(qe),pt.set(-Math.cos(t.yaw),0,Math.sin(t.yaw)),Ue.copy(qe).addScaledVector(pt,.3+Math.sin(ee/110)*.13).add(qe.set(Math.sin(t.yaw)*.12,.45,Math.cos(t.yaw)*.12)),i.ikBraco([Ce.RightArm,Ce.RightForeArm,Ce.RightHand],Ue,pt)}if(y.carregando&&t.estado!=="andar"&&Ui(),nt&&(nt.visible=!t.caminhao),y.carregando&&He.e&&He.d){He.e.getWorldPosition(Qi),He.d.getWorldPosition(Lr);let ee=y.carregando;ee.position.copy(Qi).add(Lr).multiplyScalar(.5),ee.position.x+=Math.sin(t.yaw)*.06,ee.position.z+=Math.cos(t.yaw)*.06,ee.position.y+=.02,ee.rotation.set(0,t.yaw,0)}for(let ee=y.voos.length-1;ee>=0;ee--){let te=y.voos[ee];if(te.t+=P,te.t<0)continue;te.obj.visible=!0;let Ie=Math.min(1,te.t/te.dur);te.obj.position.lerpVectors(te.de,te.para,Ie),te.obj.position.y+=Math.sin(Math.PI*Ie)*te.h,te.gira&&(te.obj.rotation.x+=P*7,te.obj.rotation.y+=P*3),Ie>=1&&(y.voos.splice(ee,1),te.fim&&te.fim(te.obj))}return!0});let Tt=0;function Xe(P){!P||P.tipo!=="presente"||setTimeout(()=>{if(P.evento||y.fim)return;let ee=Math.max(1,Number(P.qtd)||1),te=Math.max(1,Number(P.moedas)||1),Ie=P.evJogo||ng(te);if(Ie==="bagunca"&&(Ie=Tt++%2?"vento":"passaro"),Ie==="ajudante"){let ke=Le.chegam(P,te*ee);if(ke<=0)return;It.soma(P.nome,P.foto,ke);let ht=Math.ceil(ke/W);ve(),Ee("\u{1F64B} "+(P.nome||"").slice(0,16)+(ht>1?" trouxe "+ht+" ajudantes":" trouxe um ajudante")+" +"+ke+" \u{1F4F0}","#fda4af");return}if(Ie==="carrinho"){let ke=0;for(let ht=0;ht<Math.min(ee,5);ht++)ke+=Le.chegaCarrinho(P,te);if(ke<=0)return;It.soma(P.nome,P.foto,ke),ve(),Ee("\u{1F6D2} "+(P.nome||"").slice(0,14)+" +"+ke+" \u{1F4F0}","#fde68a");return}It.presente(P,Ie)},250)}function At(P){y.boost=performance.now()+4500,Ee("\u{1F4AA} "+(P&&P.nome||"").slice(0,16),"#86efac")}function cn(P,ee){if(y.fase==="moto"&&I&&I.M.ativo)return I.camera(P,ee);let te=B+(t.pos.x-B)*.75;return P.set(te,t.pos.y+4.1,t.pos.z+6.4),ee.set(te-.3,1,t.pos.z-3),[P,ee]}let kt=(P,ee)=>y.fase==="jornal"&&P>f-10.5&&P<f+10.5&&ee>C-8&&ee<R+4;tn(),Ze(),U(),I=null;let It=ig({C:i,J:y,scene:e,tio:t,anim:In,pop:Ee,aviso:be,ruido:E,ctxSom:l,saida:c,somJogar:Me,somPlim:ve,novoPacote:me,tiraPacote:_e,bocaMundo:D,chegouNoCaminhao:Nr,restam:Ve,PACOTE:W,RUA:f,PILHA:T,PEGA:S,ENTREGA:M,BOCA:g,CAMINHAO:m,rotulos:X,criaAve:i.criaAve,texturaJornal:r,grito:P=>i.grito&&i.grito(P),turma:()=>i.turma&&i.turma(),clonaPessoa:i.clonaPessoa,ossosBraco:i.ossosBraco,ikBraco:i.ikBraco,desenhaPilha:Ze});return t.pos.set((p+x)/2,.16,S.z-2),t.yaw=0,t.yawAlvo=0,setTimeout(()=>be(`\u{1F4F0} DIA ${y.nivel}<small>carregar o caminh\xE3o do jornal</small>`,4e3),1500),d.get("piloto")==="1"&&setTimeout(()=>Qt(!0),2500),{depoisRender:P=>{I&&I.pip(P)},mover:ne,camera:cn,presente:Xe,torcida:At,controleRemoto:Ne,piloto:Qt,naArea:kt,estado:y,RUA:f,AZ0:C,AZ1:R,AX0:p,AX1:x,irPara:ue,moto:()=>I,festa:()=>It.festa(),tchau:()=>{y.tchauAte=performance.now()+3600},ajudantes:()=>Le.quantos(),ajudDbg:()=>Le.dbg(),tropecar:()=>hc("teste"),ajuda:P=>Xe({tipo:"presente",nome:"teste",valor:P,gift:"Rose"}),atrapalha:()=>Xe({tipo:"presente",nome:"teste",gift:"GG"}),zera:()=>{y.nivel=1,y.feitos=0,y.meta=z(1),K(),rt(),Ze(),U()}}}var pn=36,gi=20,Ct=pn+gi,hn=4,wr=4,Ki=gi/2,mi=Ki-wr,Xt=i=>(i-hn/2)*Ct,Gd=1984;function Ye(){return Gd=Gd*16807%2147483647,(Gd-1)/2147483646}var Qn=i=>i[Math.floor(Ye()*i.length)],Vt=(i,e)=>i+Ye()*(e-i);function Ji(i,e,t,n=!0){let s=i*e<=65536?2:1,r=document.createElement("canvas");r.width=i*s,r.height=e*s;let o=r.getContext("2d");o.scale(s,s),t(o,i,e);let a=new yn(r);return a.colorSpace=Dt,n&&(a.wrapS=a.wrapT=Bi),a.anisotropy=8,a}function To(i,e,t,n,s=900){for(let r=0;r<s;r++)i.fillStyle=`rgba(${Ye()<.5?"0,0,0":"255,255,255"},${Ye()*n})`,i.fillRect(Ye()*e,Ye()*t,Vt(1,3),Vt(1,3))}function ug(i,e,t,n,s){i.fillStyle=s,i.fillRect(0,0,e,t);let r=6,o=16;for(let a=0,l=0;a<t;a+=r,l++)for(let c=l%2*-o/2;c<e;c+=o){let u=Vt(-14,14);i.fillStyle=qd(n,u),i.fillRect(c+1,a+1,o-1.5,r-1.5)}}function qd(i,e){let t=new ze(i);return t.offsetHSL(0,0,e/255),"#"+t.getHexString()}var Xd=["#8a3b2a","#7a4a36","#9b5a3c","#6b3a2e","#a0705a","#5e4a42","#8c6046"];function cg(i,e,t){return Ji(128,128,(n,s,r)=>{ug(n,s,r,i,"#5a5048");let o=34,a=26,l=60,c=74;n.fillStyle=e,n.fillRect(o-6,a-8,l+12,8),n.fillStyle=qd(e,-30),n.fillRect(o-5,a+c,l+10,7),n.fillStyle="#e9e2cf",n.fillRect(o,a,l,c);let u=t?"#f2c66b":Qn(["#24303f","#2c3a4a","#1f2833","#34404d"]);n.fillStyle=u,n.fillRect(o+4,a+4,l-8,c/2-6),n.fillRect(o+4,a+c/2+2,l-8,c/2-6),!t&&Ye()<.5&&(n.fillStyle=Qn(["#c9b48a","#a9c2c9","#d8a07a","#9c8f7a"]),n.fillRect(o+4,a+4,l-8,Vt(10,30))),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(o+8,a+8,8,c/2-14),To(n,s,r,.12,500)})}var xS=[["DELI","#c0392b"],["PIZZA","#1e7a3a"],["BARBER","#2054a8"],["LAUNDRY","#6a3d9a"],["RECORDS","#d35400"],["BODEGA","#b8860b"],["SHOES","#7f1d1d"],["DINER","#0f766e"],["GROCERY","#9a3412"],["ARCADE","#7c3aed"],["VIDEO","#be185d"],["DONUTS","#c2410c"]];function _S(i,e){return Ji(256,128,(t,n,s)=>{ug(t,n,s,Qn(Xd),"#4e463f"),t.fillStyle="#1b1b1b",t.fillRect(10,30,236,98),t.fillStyle=e,t.fillRect(6,4,244,28),t.fillStyle="#fff6d8",t.font="bold 22px Impact, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,128,19);for(let r=0;r<16;r++)t.fillStyle=r%2?"#f5f0e6":e,t.fillRect(8+r*15,32,15,12);t.fillStyle=Ye()<.5?"#3a4a55":"#4b4030",t.fillRect(16,50,150,72),t.fillStyle="rgba(255,220,150,.55)",t.fillRect(16,50,150,72),t.fillStyle="#d9d0b8",t.fillRect(16,84,150,3);for(let r=0;r<6;r++)t.fillStyle=Qn(["#e74c3c","#f1c40f","#2ecc71","#3498db","#ecf0f1"]),t.fillRect(Vt(22,150),Vt(92,112),10,12);t.fillStyle="#2b2018",t.fillRect(180,50,52,78),t.fillStyle="#41505c",t.fillRect(186,56,40,34),To(t,n,s,.1,600)})}function yS(){return Ji(128,128,(i,e,t)=>{i.fillStyle="#8b8f94",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=6)i.fillStyle="#6f7378",i.fillRect(0,n,e,2);To(i,e,t,.2,700)})}var vS=["FRESH","DEF","BX84","KING","BOOM","JULIUS","CREW","RAD","WILD","BEAT","DOPE","TIO","FUNK","JAM","SUPER"];function MS(){return Ji(256,128,(i,e,t)=>{i.clearRect(0,0,e,t);let n=Qn(vS),s=Qn(["#ff3b6b","#22d3ee","#facc15","#a3e635","#fb923c","#c084fc","#f472b6"]),r=Qn(["#ffffff","#fde047","#38bdf8","#f97316"]);i.save(),i.translate(128,66),i.rotate(Vt(-.12,.12)),i.font=`bold ${n.length>5?50:64}px Impact, Arial Black, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=16,i.strokeStyle="#111",i.strokeText(n,4,5),i.lineWidth=9,i.strokeStyle=r,i.strokeText(n,0,0);let o=i.createLinearGradient(0,-30,0,30);o.addColorStop(0,s),o.addColorStop(1,qd(s,-60)),i.fillStyle=o,i.fillText(n,0,0),i.restore();for(let a=0;a<7;a++)i.fillStyle=s,i.fillRect(Vt(40,210),Vt(80,96),3,Vt(8,30));for(let a=0;a<4;a++)i.fillStyle="#fff",i.beginPath(),i.arc(Vt(30,230),Vt(20,110),3,0,7),i.fill()},!1)}function SS(){return Ji(256,256,(i,e,t)=>{i.fillStyle="#3a3a3d",i.fillRect(0,0,e,t),To(i,e,t,.18,4e3);for(let n=0;n<6;n++){i.strokeStyle="rgba(20,20,20,.5)",i.lineWidth=1,i.beginPath();let s=Ye()*e,r=Ye()*t;i.moveTo(s,r);for(let o=0;o<6;o++)s+=Vt(-20,20),r+=Vt(-20,20),i.lineTo(s,r);i.stroke()}for(let n=0;n<5;n++)i.fillStyle="rgba(25,25,28,.6)",i.beginPath(),i.ellipse(Ye()*e,Ye()*t,Vt(8,30),Vt(5,15),Ye(),0,7),i.fill()})}function ES(){return Ji(128,128,(i,e,t)=>{i.fillStyle="#9d9a92",i.fillRect(0,0,e,t),To(i,e,t,.12,1500),i.strokeStyle="#7b7870",i.lineWidth=2,i.strokeRect(1,1,e-2,t-2),i.fillStyle="rgba(60,55,50,.25)",i.beginPath(),i.arc(Vt(20,100),Vt(20,100),Vt(3,9),0,7),i.fill()})}function lg(){return Ji(64,64,(i,e,t)=>{i.clearRect(0,0,e,t),i.strokeStyle="#b9bec4",i.lineWidth=2,i.beginPath(),i.moveTo(0,0),i.lineTo(e,t),i.moveTo(e,0),i.lineTo(0,t),i.stroke()})}function bS(){return Ji(512,512,(i,e,t)=>{i.fillStyle="#4b5a4f",i.fillRect(0,0,e,t),To(i,e,t,.15,3e3),i.strokeStyle="#e8e2c8",i.lineWidth=5,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t/2),i.lineTo(e-30,t/2),i.stroke(),i.beginPath(),i.arc(e/2,t/2,50,0,7),i.stroke();for(let n of[30,t-30])i.strokeRect(e/2-60,n===30?30:t-170,120,140),i.beginPath(),i.arc(e/2,n===30?170:t-170,60,0,7),i.stroke()},!1)}function ai(){return Ji(64,64,(i,e,t)=>{let n=i.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function Wd(i,e,t,n,s,r,o,a,l=0){let c=new at(i,e,t),u=c.attributes.uv,h=c.attributes.normal;for(let d=0;d<u.count;d++){let f=Math.abs(h.getX(d)),p=Math.abs(h.getY(d)),x=1,m=1;p>.5?(x=i/n,m=t/n):f>.5?(x=t/n,m=e/s):(x=i/n,m=e/s),u.setXY(d,u.getX(d)*x,u.getY(d)*m)}return l&&c.rotateY(l),c.translate(r,o,a),c}function Ut(i,e,t,n,s,r,o=0){let a=new at(i,e,t);return o&&a.rotateY(o),a.translate(n,s,r),a}function Zi(i,e,t,n,s,r,o=8){let a=new Kt(i,e,t,o);return a.translate(n,s,r),a}function wS(i){return i.map(e=>{let t=e.index?e.toNonIndexed():e;for(let n of Object.keys(t.attributes))["position","normal","uv"].includes(n)||t.deleteAttribute(n);return t})}function Rn(i,e,t){if(!i.length)return null;let n=new ye(Er(wS(i)),e);return n.matrixAutoUpdate=!1,n.updateMatrix(),t.add(n),n}function hg(i){let e={steam:[],lampHeads:[],semaforos:[]},t=J=>new jn(J),n=Ji(4,512,(J,N,F)=>{let Z=J.createLinearGradient(0,0,0,F);Z.addColorStop(0,"#3a4f9a"),Z.addColorStop(.45,"#9a78b8"),Z.addColorStop(.72,"#f6a473"),Z.addColorStop(.86,"#ffd08f"),Z.addColorStop(1,"#ffe3b5"),J.fillStyle=Z,J.fillRect(0,0,N,F)},!1);i.background=n,i.fog=new ca(15776658,32,120);let s=SS();s.repeat.set(60,60);let r=new ye(new fn(500,500),t({map:s}));r.rotation.x=-Math.PI/2,i.add(r);let o=[];for(let J=0;J<9;J++)o.push(t({map:cg(Qn(Xd),Qn(["#d8cfb8","#c9c2b0","#e6dcc6","#8d8577"]),!1)}));let a=[];for(let J=0;J<3;J++)a.push(t({map:cg(Qn(Xd),"#d8cfb8",!0),emissive:new ze(5583633)}));let l=xS.map(([J,N])=>t({map:_S(J,N)}));l.forEach(J=>J.userData.geos=[]),o.concat(a).forEach(J=>{J.userData.geos=[]});let c=t({map:yS()});c.userData.geos=[];let u=[],h=[],d=[],f=[],p=[],x=[],m=[],g=[],M=[],T=[],S=[],C=[],R=[],_=[],w=[],V=[],O=ES();O.repeat.set(1,1);let k=[];for(let J=0;J<10;J++)k.push(new jn({map:MS(),transparent:!0,alphaTest:.05,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));let B=k.map(()=>[]),q=[1,2],y=[];for(let J=-2;J<=hn+1;J++)y.push(J);for(let J of y)for(let N of y){let F=Xt(J)+gi/2,Z=Xt(N)+gi/2,oe=F+pn,xe=Z+pn,se=(F+oe)/2,me=(Z+xe)/2;x.push(Wd(pn+2*mi,.16,pn+2*mi,3*(pn+2*mi)/(pn+6),3*(pn+2*mi)/(pn+6),se,.08,me)),m.push(Ut(pn+2*mi+.2,.17,.25,se,.085,Z-mi-.05),Ut(pn+2*mi+.2,.17,.25,se,.085,xe+mi+.05),Ut(.25,.17,pn+2*mi+.2,F-mi-.05,.085,me),Ut(.25,.17,pn+2*mi+.2,oe+mi+.05,.085,me));let _e=J===q[0]&&N===q[1],Re=J<0||N<0||J>=hn||N>=hn,Ge=[{ax:"x",from:F,to:oe,fixed:Z,out:-1},{ax:"x",from:F,to:oe,fixed:xe,out:1},{ax:"z",from:Z+12,to:xe-12,fixed:F,out:-1},{ax:"z",from:Z+12,to:xe-12,fixed:oe,out:1}];for(let re of Ge){if(_e&&re.out===-1)continue;let ut=re.from;for(;ut<re.to-3;){let Oe=Math.min(Vt(6,10),re.to-ut);re.to-ut-Oe<4&&(Oe=re.to-ut);let ft=Math.floor(Vt(3,6)),_t=3.2,tt=ft*_t+(Ye()<.3?1.5:0),H=12,Ve=ut+Oe/2,Ze=re.ax==="x"?0:Math.PI/2,nt=re.ax==="x"?Ve:re.fixed-re.out*H/2,Te=re.ax==="x"?re.fixed-re.out*H/2:Ve,tn=ve=>re.ax==="x"?ve:re.fixed+re.out*0,st=Ye()<.12,rt=Qn(st?a:o),D=Ye()<.42,E=D?tt-4:tt,Q=D?4+E/2:tt/2,Me=re.ax==="x"?Oe:H,ge=re.ax==="x"?H:Oe;rt.userData.geos.push(Wd(Me,E,ge,3,_t,nt,Q,Te));let Pe=ve=>re.ax==="x"?[Ve,re.fixed+re.out*ve]:[re.fixed+re.out*ve,Ve];if(D){let ve=Ye()<.18?c:Qn(l),ie=new at(Oe,4,H),le=ie.attributes.uv,Se=ie.attributes.normal;for(let ae=0;ae<le.count;ae++)(re.ax==="x"?Math.abs(Se.getZ(ae)):Math.abs(Se.getX(ae)))>.5?ve===c&&le.setXY(ae,le.getX(ae)*Oe/3,le.getY(ae)*1.3):le.setXY(ae,le.getX(ae)*.05,.5+le.getY(ae)*.05);ie.rotateY(Ze),ie.translate(nt,2,Te),ve.userData.geos.push(ie);let[U,de]=Pe(.6);u.push(Ut(re.ax==="x"?Oe:1.2,.15,re.ax==="x"?1.2:Oe,U,3.8,de))}else if(!Re&&Ye()<.8){let ie=Vt(-Oe/4,Oe/4);for(let U=0;U<5;U++){let de=1.15-U*.21,ae=.25*(U+1),Ee=re.ax==="x"?[Ve+ie,re.fixed+re.out*de/2]:[re.fixed+re.out*de/2,Ve+ie];f.push(Ut(re.ax==="x"?1.8:de,ae,re.ax==="x"?de:1.8,Ee[0],ae/2,Ee[1]))}let le=re.ax==="x"?[Ve+ie-1.8/2,re.fixed+re.out*.58]:[re.fixed+re.out*.58,Ve+ie-1.8/2],Se=re.ax==="x"?[Ve+ie+1.8/2,re.fixed+re.out*.58]:[re.fixed+re.out*.58,Ve+ie+1.8/2];for(let U of[le,Se])d.push(Ut(re.ax==="x"?.05:1.15,.05,re.ax==="x"?1.15:.05,U[0],1.6,U[1]),Ut(.05,1,.05,U[0],1.1,U[1]))}if(h.push(Ut(Me+.5,.5,ge+.5,nt,tt+.25,Te)),u.push(Ut(Me-.2,.1,ge-.2,nt,tt+.52,Te)),!Re&&Ye()<.22){let ve=nt+Vt(-2,2),ie=Te+Vt(-2,2),le=tt+.5;p.push(Zi(1.3,1.3,2.4,ve,le+2.6,ie,10));let Se=new wi(1.45,1,10);Se.translate(ve,le+4.3,ie),p.push(Se);for(let[U,de]of[[-1,-1],[1,-1],[-1,1],[1,1]])p.push(Ut(.12,1.4,.12,ve+U*.9,le+.7,ie+de*.9))}if(!Re&&ft>=3&&Ye()<.45){let ve=Math.min(Oe-1.5,4),ie=Ve+Vt(-(Oe-ve)/2+.3,(Oe-ve)/2-.3);for(let le=1;le<ft;le++){let Se=le*_t+(D?1:0)+.1,U=re.ax==="x"?[ie,re.fixed+re.out*.6]:[re.fixed+re.out*.6,ie];d.push(Ut(re.ax==="x"?ve:1.2,.07,re.ax==="x"?1.2:ve,U[0],Se,U[1]));let de=re.ax==="x"?[ie,re.fixed+re.out*1.18]:[re.fixed+re.out*1.18,ie];d.push(Ut(re.ax==="x"?ve:.04,.04,re.ax==="x"?.04:ve,de[0],Se+.9,de[1]));for(let be=-1;be<=1;be++){let De=re.ax==="x"?[ie+be*ve/2,de[1]]:[de[0],ie+be*ve/2];d.push(Ut(.04,.9,.04,De[0],Se+.45,De[1]))}new at(.5,.06,3.6).rotateX(Math.atan2(_t,ve-.6)*0);let Ee=new at(ve*.85,.06,.5);Ee.rotateZ((le%2?1:-1)*Math.atan2(_t,ve*.85)),re.ax==="z"&&Ee.rotateY(Math.PI/2);let Ae=re.ax==="x"?[ie,re.fixed+re.out*.85]:[re.fixed+re.out*.85,ie];Ee.translate(Ae[0],Se-_t/2,Ae[1]),le>1&&d.push(Ee)}}if(!Re&&!D&&Ye()<.35){let ve=Math.floor(Ye()*k.length),ie=new fn(Math.min(Oe-1,5),2.5),le=re.ax==="x"?re.out>0?0:Math.PI:re.out>0?Math.PI/2:-Math.PI/2;ie.rotateY(le);let Se=re.ax==="x"?[Ve+Vt(-Oe/5,Oe/5),re.fixed+re.out*.03]:[re.fixed+re.out*.03,Ve+Vt(-Oe/5,Oe/5)];ie.translate(Se[0],1.7,Se[1]),B[ve].push(ie)}ut+=Oe}}if(_e){let re=new ye(new fn(pn-2,pn/2+6),t({map:bS()}));re.rotation.x=-Math.PI/2,re.position.set(se,.17,Z+(pn/2+6)/2+.5),i.add(re);let ut=lg();ut.repeat.set(30,4);let Oe=new jn({map:ut,transparent:!0,alphaTest:.3,side:Wt}),ft=pn-1,_t=4;for(let[H,Ve,Ze,nt]of[[ft,se,Z+.5,0],[ft/2+6,F+.5,Z+(ft/2+6)/2,Math.PI/2],[ft/2+6,oe-.5,Z+(ft/2+6)/2,Math.PI/2]]){let Te=new fn(H,_t);Te.rotateY(nt),Te.translate(Ve,_t/2+.16,Ze),w.push(Te)}for(let H=0;H<=12;H++)V.push(Zi(.05,.05,4.2,F+.5+H*(ft/12),2.1,Z+.5));for(let H of[Z+3,Z+pn/2+4]){V.push(Zi(.1,.1,3.6,se,1.8,H+(H===Z+3?-1:1))),S.push(Ut(1.8,1.1,.08,se,3.6,H));let Ve=new hr(.25,.025,6,14);Ve.rotateX(Math.PI/2),Ve.translate(se,3.15,H+(H===Z+3?.35:-.35)),T.push(Ve)}let tt=Wd(pn-4,4.5,.4,3,3.2,se,2.25,Z+pn/2+7);o[0].userData.geos.push(tt);for(let H=0;H<4;H++){let Ve=new fn(6.5,3.2);Ve.rotateY(Math.PI),Ve.translate(F+5+H*8.5,2.2,Z+pn/2+6.78),B[H*3%B.length].push(Ve)}}}let W=Xt(-2)-Ct/2,X=Xt(hn+2)+Ct/2;for(let J=-2;J<=hn+2;J++){let N=Xt(J);for(let F=W;F<X;F+=5)y.concat([hn+2]).some(oe=>Math.abs(F+1.5-Xt(oe))<gi/2+1)||(g.push(Ut(.14,.02,3,N-.12,.015,F+1.5),Ut(.14,.02,3,N+.12,.015,F+1.5)),g.push(Ut(3,.02,.14,F+1.5,.015,N-.12),Ut(3,.02,.14,F+1.5,.015,N+.12)))}for(let J=0;J<=hn;J++)for(let N=0;N<=hn;N++){let F=Xt(J),Z=Xt(N);for(let _e=-3;_e<=3;_e++){let Re=Ki-1.8;M.push(Ut(.5,.02,2,F+_e*1.05,.016,Z-Re),Ut(.5,.02,2,F+_e*1.05,.016,Z+Re)),M.push(Ut(2,.02,.5,F-Re,.016,Z+_e*1.05),Ut(2,.02,.5,F+Re,.016,Z+_e*1.05))}for(let[_e,Re]of[[1,1],[-1,-1]]){let Ge=F+_e*(wr+.3),re=Z+Re*(gi/2+1.2);R.push(Zi(.09,.12,6.5,Ge,3.25,re,6),Ut(1.6,.08,.08,Ge-_e*.8,6.4,re));let ut=Ut(.6,.2,.35,Ge-_e*1.5,6.3,re);_.push(ut),e.lampHeads.push(new b(Ge-_e*1.5,6.15,re))}for(let[_e,Re,Ge]of[[-1,-1,0],[1,1,1]]){let re=F+_e*(wr+.3),ut=Z+Re*(wr+.3);R.push(Zi(.07,.07,3.4,re,1.7,ut,6)),R.push(Ut(.38,1.05,.32,re,3.6,ut)),e.semaforos.push({x:re,z:ut,axis:Ge,face:Ge?[0,-Re]:[-_e,0]})}let oe=F+(wr+.3),xe=Z-gi/2-6;T.push(Zi(.17,.2,.7,oe,.5,xe,8),Zi(.12,.12,.2,oe,.95,xe,8),Ut(.5,.1,.1,oe,.65,xe));let se=F-(Ki-.5),me=Z+gi/2+7;S.push(Zi(.32,.28,.95,se,.64,me,10),Zi(.35,.35,.08,se,1.14,me,10)),(J+N)%2===0&&C.push(Ut(.55,1.1,.5,F+(Ki-.45),.7,Z+gi/2+4),Zi(.28,.28,.55,F+(Ki-.45),1.25,Z+gi/2+4)),e.steam.push(new b(F+Vt(-2,2),.1,Z+Vt(-2,2)))}Rn(x,t({map:O}),i),Rn(m,t({color:8815484}),i),Rn(g,t({color:14266938}),i),Rn(M,t({color:14276300}),i);for(let J of o.concat(a,l,[c]))Rn(J.userData.geos,J,i);if(Rn(h,t({color:5983298}),i),Rn(u,t({color:3880757}),i),Rn(d,t({color:1907999}),i),Rn(f,t({color:7230534}),i),Rn(p,t({color:7031603}),i),Rn(T,t({color:11740702}),i),Rn(S,t({color:8159622}),i),Rn(C,t({color:2051724}),i),Rn(R,t({color:3095091}),i),Rn(_,new St({color:16765834}),i),Rn(V,t({color:5922659}),i),w.length){let J=lg();J.repeat.set(24,4),Rn(w,new jn({map:J,transparent:!0,alphaTest:.3,side:Wt}),i)}k.forEach((J,N)=>Rn(B[N],J,i));let z=ai(),ce=new jt().setFromPoints(e.lampHeads),L=new hs(ce,new Hi({map:z,color:16760944,size:3,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:Hn,opacity:.55,fog:!0}));L.matrixAutoUpdate=!1,i.add(L);let j=new un(.1,8,6),K=e.semaforos.length*3,I=new Bn(j,new St({color:16777215}),K),he=new ot;e.semaforos.forEach((J,N)=>{for(let F=0;F<3;F++)he.makeTranslation(J.x+(J.axis,0),3.95-F*.33,J.z),I.setMatrixAt(N*3+F,he.multiply(new ot().makeScale(2.1,1,2.1)))}),i.add(I);let Y=[new ze(3805200),new ze(3813392),new ze(1063448)],fe=[new ze(16724e3),new ze(16760864),new ze(3211104)],pe=-1;return e.atualizaSemaforos=J=>{let N=J%20,F=N<8?0:N<10?1:N<18?2:3;F!==pe&&(pe=F,e.semaforos.forEach((Z,oe)=>{let xe=Z.axis===0&&F===0||Z.axis===1&&F===2,se=Z.axis===0&&F===1||Z.axis===1&&F===3,me=xe?2:se?1:0;for(let _e=0;_e<3;_e++)I.setColorAt(oe*3+_e,_e===me?fe[_e]:Y[_e])}),I.instanceColor.needsUpdate=!0)},e.atualizaSemaforos(0),e}function dg(i,e){let t=[],n=new at(4.6,.7,1.9);n.translate(0,.65,0);let s=new at(2.5,.6,1.75);s.translate(-.25,1.3,0);let r=new at(2.3,.45,1.8);r.translate(-.25,1.3,0);let o=Er([Ut(.15,.25,1.95,2.33,.45,0),Ut(.15,.25,1.95,-2.33,.45,0)]),a=new Kt(.36,.36,.28,10);a.rotateX(Math.PI/2);let l=Er([[1.45,.9],[1.45,-.9],[-1.45,.9],[-1.45,-.9]].map(([M,T])=>a.clone().translate(M,.36,T))),c=Er([Ut(.06,.16,.4,2.31,.75,.65),Ut(.06,.16,.4,2.31,.75,-.65)]),u=(M,T)=>{let S=new Bn(M,T,e);return S.instanceMatrix.setUsage(Ua),i.add(S),t.push(S),S},h=u(n,new jn({color:16777215}));u(s,new jn({color:16777215})),u(r,new jn({color:1845043})),u(o,new jn({color:13225168})),u(l,new jn({color:1381653})),u(c,new St({color:16773568}));let d=[8007199,9071931,3100495,5972787,14207909,3955322,7356948,10234410,2973246,11570519,4605514,2046559];for(let M=0;M<e;M++){let T=new ze(Qn(d));t[0].setColorAt(M,T),t[1].setColorAt(M,M%3===0?new ze(15262416):T)}t[0].instanceColor.needsUpdate=!0,t[1].instanceColor.needsUpdate=!0;let f=new ot,p=new mt,x=new b(1,1,1),m=new b(0,1,0),g=new b;return{set(M,T,S,C){p.setFromAxisAngle(m,C),f.compose(g.set(T,0,S),p,x);for(let R of t)R.setMatrixAt(M,f)},commit(){for(let M of t)M.instanceMatrix.needsUpdate=!0}}}var Pi=new URLSearchParams(location.search),ef={};try{ef=JSON.parse(localStorage.getItem("tioJulius")||"{}")}catch{}var Zt={usuario:(Pi.get("user")||ef.usuario||"").replace(/^@/,""),voz:Pi.get("voz")||ef.voz||"",auto:Pi.get("auto")==="1",demo:Pi.get("demo")==="1",jogo:Pi.get("jogo")==="1"},$e=null;Zt.jogo&&document.documentElement.classList.add("modo-jogo");var Dn=new ou({antialias:!0,powerPreference:"high-performance"}),Ws=1;Dn.setPixelRatio(Ws);var _u=document.getElementById("palco"),wn=0,kn=0;function Og(){kn=innerHeight,wn=Math.round(kn*9/16),wn>innerWidth&&(wn=innerWidth,kn=Math.round(wn*16/9)),_u.style.width=wn+"px",_u.style.height=kn+"px",_u.style.setProperty("--u",wn/100+"px")}Og();Dn.setSize(wn,kn);Dn.outputColorSpace=Dt;Dn.toneMapping=Ta;Dn.toneMappingExposure=1.12;document.getElementById("cena").appendChild(Dn.domElement);var it=new ar,on=new gn(58,9/16,.1,130);addEventListener("resize",()=>{Og(),Dn.setSize(wn,kn),bn=0});it.add(new va(16770760,6247778,1.75));var Bg=new Bs(16761482,2.6);Bg.position.set(-60,45,-30);it.add(Bg);var ja=new Bs(16773600,1);it.add(ja);it.add(ja.target);{let i=new So(Dn);it.environment=i.fromScene(new hu,.04).texture,it.environmentIntensity=.3,i.dispose()}var tf=hg(it),Hg=6.6,Va=4.9,mf=[[1,0],[-1,0],[0,1],[0,-1]];function Fu(i,e,t){return{i:e,j:t,d:[1,0],pts:[],off:i}}function yi(i,e=!0){let t=mf.filter(([x,m])=>{let g=i.i+x,M=i.j+m;return!(g<0||M<0||g>hn||M>hn||e&&x===-i.d[0]&&m===-i.d[1])}),n=t.find(x=>x[0]===i.d[0]&&x[1]===i.d[1]);(!n||Ye()<.45)&&(n=t[Math.floor(Ye()*t.length)]);let s=i.d,r=i.off,o=Math.abs(r),a=new Qe(Xt(i.i),Xt(i.j)),l=new Qe(n[0],n[1]),c=new Qe(-l.y,l.x),u=new Qe(-s[1],s[0]),h=new Qe(s[0],s[1]),d=s[0]===-n[1]&&s[1]===n[0],f=n[0]===-s[1]&&n[1]===s[0];i.pts.length&&(r>0&&d||r<0&&f)&&i.pts.push(a.clone().addScaledVector(u,r).addScaledVector(h,o)),i.pts.push(a.clone().addScaledVector(c,r).addScaledVector(l,o)),i.i+=n[0],i.j+=n[1],i.d=n;let p=new Qe(Xt(i.i),Xt(i.j));i.pts.push(p.clone().addScaledVector(c,r).addScaledVector(l,-o))}var v={obj:null,mixer:null,acts:{},pos:new b,yaw:0,speed:0,walker:Fu(Hg,1,1),estado:"andar",fimDanca:0,cabeca:null,falando:!1,topo:1.9},sc=!1;new Ri().load(window.MODELO||"models/tio.glb",i=>{let e=i.scene;v.malhas=[],e.traverse(h=>{h.isMesh&&(h.frustumCulled=!1,v.malhas.push(h),h.material&&(h.material.metalness=0,h.material.roughness=.72)),h.isBone&&/Head$/.test(h.name)&&(v.cabeca=h),h.isBone&&/Spine2$/.test(h.name)&&(v.peito=h),h.isBone&&/(Spine2|Spine1|Spine|Hips|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg|LeftArm|RightArm)$/.test(h.name)&&(v.ossosMancha=v.ossosMancha||[]).push(h)});try{let h=v.malhas.find(d=>d.isSkinnedMesh);v.boca=h&&tg(h)}catch(h){console.warn("boca: "+h.message)}e.updateMatrixWorld(!0);let t=new ln().setFromObject(e,!0),s=1.78/(t.max.y-t.min.y),r=new vt;e.scale.multiplyScalar(s),e.position.y=-t.min.y*s,r.add(e),it.add(r),v.obj=r,v.mixer=new ys(e);let o=1;e.traverse(h=>{h.name==="Armature"&&(o=h.scale.x)});for(let h of i.animations){if(/^(andar|virar|cambalhota|saltando|levantando|cancan|silly|salsa|maraschino)/.test(h.name)){for(let f of h.tracks)if(/Hips\.position$/.test(f.name)){let p=f.values,x=p.length;h.name==="andar"&&(v.passo=Math.abs(p[x-2]-p[1])*o*s/h.duration);for(let m=0;m<x;m+=3)p[m]=p[0],p[m+1]=p[1]}}if(h.name==="debatendo"){let f=i.animations.find(p=>p.name==="bravo")?.tracks.find(p=>/Hips\.position$/.test(p.name));for(let p of h.tracks)if(/Hips\.position$/.test(p.name)){let x=p.values,m=f?f.values:x;for(let g=0;g<x.length;g+=3)x[g]=m[0],x[g+1]=m[1],x[g+2]=m[2]}}let d=v.mixer.clipAction(h);v.acts[h.name]=d,(Ou[h.name]?.once||/^(saltando|levantando)$/.test(h.name))&&(d.setLoop(zs,1),d.clampWhenFinished=!0)}v.clips=i.animations;let a=null;e.traverse(h=>{h.isBone&&/Hips$/.test(h.name)&&(a=h)});{let h=[[/(Left|Right)ToeBase$/,0],[/(Left|Right)Foot$/,0],[/(Left|Right)Leg$/,.06],[/(Left|Right)Hand$/,.03],[/Head$/,.13],[/Spine2$/,.11],[/Hips$/,.1]];v.ossosChao=[],e.traverse(x=>{if(!x.isBone)return;let m=h.find(([g])=>g.test(x.name));m&&v.ossosChao.push({o:x,f:m[1],pe:m[1]===0})});let d=v.acts.bravo||v.acts.andar;d&&(d.reset().play(),v.mixer.update(.1),r.updateMatrixWorld(!0));let f=new b,p=9;for(let x of v.ossosChao)x.pe&&(p=Math.min(p,r.worldToLocal(x.o.getWorldPosition(f)).y));v.peChao=p<9?p:0,d&&(d.stop(),v.mixer.update(0));for(let x of v.ossosChao)x.pe&&(x.f=v.peChao-.01)}if(v.acts.sentar&&a){v.acts.sentar.reset().play(),v.mixer.update(1.2),r.updateMatrixWorld(!0);let h=r.worldToLocal(a.getWorldPosition(new b));v.acts.sentar.stop(),v.mixer.update(0);let d=Math.max(.25,h.y-.13);bs=gf(d),bs.position.set(h.x,d/2,h.z-.06),bs.visible=!1,r.add(bs),console.log("altura do caixote",d.toFixed(2))}{r.updateMatrixWorld(!0);let h=new b,d=-9,f=9;for(let x of v.malhas){let m=x.geometry.attributes.position;for(let g=0;g<m.count;g+=3)h.fromBufferAttribute(m,g),x.boneTransform?x.boneTransform(g,h):x.applyBoneTransform&&x.applyBoneTransform(g,h),h.applyMatrix4(x.matrixWorld),r.worldToLocal(h),h.y>1.22&&h.y<1.42&&Math.abs(h.x)<.12&&(d=Math.max(d,h.z),f=Math.min(f,h.z))}v.peitoZ=d>-9?d:.18,console.log("frente do peito",d.toFixed(3),"costas",f.toFixed(3));let p=new Map;for(let x of v.malhas){let m=x.geometry.attributes.position;for(let g=0;g<m.count;g+=2){if(h.fromBufferAttribute(m,g),x.boneTransform?x.boneTransform(g,h):x.applyBoneTransform&&x.applyBoneTransform(g,h),h.applyMatrix4(x.matrixWorld),r.worldToLocal(h),h.y<.5||h.y>1.47||Math.abs(h.x)>.3)continue;let M=Math.round(h.y/.05)+":"+Math.round(h.x/.04);(!p.has(M)||p.get(M)<h.z)&&p.set(M,h.z)}}if(v.frenteCorpo=p,v.cabeca){let x=null;for(let m of v.malhas){let g=m.geometry.attributes.position;for(let M=0;M<g.count;M+=3)h.fromBufferAttribute(g,M),m.boneTransform?m.boneTransform(M,h):m.applyBoneTransform&&m.applyBoneTransform(M,h),h.applyMatrix4(m.matrixWorld),(!x||h.y>x.y)&&(x=h.clone())}x&&(v.topoCabeca=v.cabeca.worldToLocal(x.clone()))}}console.log("velocidade dos p\xE9s",v.passo),v.acts.andar.play();let l=new ye(new ri(.55,20),new St({map:ai(),color:0,transparent:!0,opacity:.45,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.18,r.add(l),yi(v.walker,!1),yi(v.walker);let c=v.walker.pts.shift();v.pos.set(c.x,.16,c.y);let u=v.walker.pts[0];if(v.yaw=Math.atan2(u.x-c.x,u.y-c.y),sc=!0,Zt.jogo)try{$e=ag({criaAve:()=>Mf(),turma:()=>Ln,clonaPessoa:ku,ossosBraco:Pf,ikBraco:Bo,grito:TE,scene:it,tio:v,trocar:Ft,nodePos:Xt,texturaJornal:$g,criaCaminhao:Ef,batida:Do,ctxSom:Af,saida:()=>li(),relata:an,poeira:bu,qs:Pi,anima:lt}),window.__jogo=$e;for(let[h,d,f]of Bu)Math.abs(d-$e.RUA)<6&&f>$e.AZ0-10&&f<$e.AZ1+14&&ws.set(h,999,999,0)}catch(h){an("modo jogo falhou: "+h.message)}{let[h,d]=Xg("frente");Lo.copy(h),Su.copy(d)}document.getElementById("carregando").style.display="none"});var Ou={danca:{dur:9},capoeira:{dur:6.9},flutuar:{dur:7.2},cambalhota:{dur:3.4,once:!0},alongar:{dur:8.6,once:!0},sentar:{dur:8.2,once:!0},bravo:{dur:7.8,once:!0}},bs=null;function gf(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#9a6b3f",t.fillRect(0,0,128,128);for(let s=0;s<4;s++)t.fillStyle=s%2?"#a87648":"#8f6038",t.fillRect(4,6+s*30,120,24);t.strokeStyle="rgba(60,35,15,.55)",t.lineWidth=3;for(let s=0;s<40;s++){t.beginPath();let r=Math.random()*128;t.moveTo(Math.random()*128,r),t.lineTo(Math.random()*128,r+Math.random()*3),t.stroke()}t.strokeStyle="#5a3a1e",t.lineWidth=8,t.strokeRect(4,4,120,120);let n=new yn(e);return n.colorSpace=Dt,new ye(new at(.5,i,.44),new yt({map:n,roughness:.9}))}function Uo(i){let e=Ou[i];if(!sc||!e||v.estado==="evento")return;let t=i==="danca"?["danca1","danca2","robo"][Math.floor(Ye()*3)]:i;v.acts[t]&&(v.estado="acao",v.acaoAtual=i,v.restoAcao=e.dur,Ft(t,i==="sentar"?.6:.4),bs&&(bs.visible=i==="sentar"))}function TS(){Uo("danca")}function Ft(i,e=.4){let t=v.acts[i];if(t){for(let[n,s]of Object.entries(v.acts))n!==i&&(s.isRunning()?s.fadeOut(e):s.getEffectiveWeight()>0&&s.stop());t.reset().setEffectiveWeight(1).fadeIn(e).play()}}setInterval(()=>{if(!(!v.acts||v.estado!=="andar"||v.falando||Zt.jogo))for(let[i,e]of Object.entries(v.acts))i==="andar"||i==="andar2"||(!e.isRunning()&&e.getEffectiveWeight()>0&&e.stop(),e.isRunning()&&e.getEffectiveWeight()<.01&&e.stop())},2e3);var Qa=[],zg=14,fg=[14039599,8362554,10251070,11053224,6988e3,11546720,14725184,3815994,4170651,15260864,11563200,14711338],pg=[[1,1,1],[1.25,1.18,1.1],[1.55,1.42,1.3],[1.8,1.62,1.45],[.85,.85,.85]];function AS(i,e,t){let n=document.createElement("canvas");n.width=i.width,n.height=i.height;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,n.width,n.height),o=r.data,a=new ze(e),l=a.r*255,c=a.g*255,u=a.b*255,h=0,d=0;for(let x=0;x<o.length;x+=16){let m=o[x],g=o[x+1],M=o[x+2];M>m+12&&M>g&&(h+=(m+g+M)/3,d++)}let f=d?h/d:60;for(let x=0;x<o.length;x+=4){let m=o[x],g=o[x+1],M=o[x+2];if(M>m+12&&M>g){let T=Math.min(1.6,(m+g+M)/3/f)*1.15;o[x]=Math.min(255,l*T),o[x+1]=Math.min(255,c*T),o[x+2]=Math.min(255,u*T)}else m>M+18&&m>=g&&(o[x]=Math.min(255,m*t[0]),o[x+1]=Math.min(255,g*t[1]),o[x+2]=Math.min(255,M*t[2]))}s.putImageData(r,0,0);let p=new yn(n);return p.colorSpace=Dt,p.flipY=!1,p}function RS(i){let e=Vs(i);e.updateMatrixWorld(!0);let t=null;if(e.traverse(d=>{d.isBone&&/Head$/.test(d.name)&&(t=d)}),!t)return null;let n=t.getWorldPosition(new b),s=new b,r=-1e9,o=1e9,a=-1e9,l=[];if(e.traverse(d=>{if(!d.isSkinnedMesh)return;let f=d.geometry.attributes.position;for(let p=0;p<f.count;p+=2)s.fromBufferAttribute(f,p),d.applyBoneTransform(p,s),s.applyMatrix4(d.matrixWorld),s.y>n.y&&Math.abs(s.x-n.x)<n.y*.12&&(l.push(s.clone()),r=Math.max(r,s.y),o=Math.min(o,s.x),a=Math.max(a,s.x))}),!l.length)return null;let c=r-n.y,u=-1e9,h=1e9;for(let d of l)d.y>n.y+c*.3&&d.y<n.y+c*.75&&(u=Math.max(u,d.z),h=Math.min(h,d.z));return{head:t,neck:n.y,top:r,H:c,cx:(o+a)/2,w:a-o,front:u,back:h,cz:(u+h)/2,d:u-h,hx:n.x}}var mg=[2759184,4861466,1118481,9071162,13214298,10132122,6957588];function CS(i,e,t){let n=e.w/2,s=(R,_=.8)=>new yt({color:R,roughness:_,metalness:0}),r=new vt,o=R=>Math.floor(Ye()*R),a=mg[o(mg.length)],l=e.top,c=e.cx,u=e.cz,h=e.front,d=t%6,f=["cabelo","bone","chapeu","cabelo","black","careca"][d];if(f==="cabelo"||f==="black"){let R=n*(f==="black"?1.35:1.06),_=new ye(new un(R,14,10,0,Math.PI*2,0,Math.PI*(f==="black"?.62:.5)),s(a,.95));_.position.set(c,l-R*(f==="black"?.55:.62),u-e.d*.06),_.scale.set(1,f==="black"?1:.8,e.d/e.w*1.05),r.add(_)}else if(f==="bone"){let R=[12597547,2899536,2600544,15844367,16777215][o(5)],_=new ye(new un(n*1.08,14,8,0,Math.PI*2,0,Math.PI*.5),s(R));_.position.set(c,l-n*.7,u),_.scale.set(1,.75,e.d/e.w*1.08),r.add(_);let w=new ye(new Kt(n*.75,n*.75,n*.08,16,1,!1,-Math.PI/2,Math.PI),s(R));w.position.set(c,l-n*.68,h-n*.15),w.scale.set(1,1,1.1),r.add(w)}else if(f==="chapeu"){let R=[3877402,2236962,12098138,5921370][o(4)],_=new ye(new Kt(n*1.75,n*1.75,n*.07,20),s(R));_.position.set(c,l-n*.3,u),r.add(_);let w=new ye(new Kt(n*.9,n*1.02,n*.85,18),s(R));w.position.set(c,l+n*.08,u),r.add(w);let V=new ye(new Kt(n*1.03,n*1.03,n*.16,18),s(1118481));V.position.set(c,l-n*.2,u),r.add(V)}let p=[!0,!1,!0,!1,!1,!0][d]||Ye()<.25,x=["bigode","barba","","barba","bigode","cavanhaque"][d],m=e.neck+e.H*.55,g=e.neck+e.H*.36;if(p){let R=s(1118481,.4),_=n*.24;for(let V of[-1,1]){let O=new ye(new hr(_,_*.18,6,16),R);O.position.set(c+V*n*.38,m,h+n*.02),r.add(O)}let w=new ye(new at(n*.25,_*.25,_*.25),R);w.position.set(c,m,h+n*.03),r.add(w);for(let V of[-1,1]){let O=new ye(new at(_*.2,_*.2,e.d*.55),R);O.position.set(c+V*n*.78,m,h-e.d*.27),r.add(O)}}let M=Ye()<.3?10132122:a;if(x==="bigode"||x==="barba"){let R=new ye(new at(n*.7,n*.13,n*.12),s(M,.95));R.position.set(c,g-n*.05,h-n*.04),r.add(R)}if(x==="barba"){let R=new ye(new un(n*.74,12,8,0,Math.PI*2,Math.PI*.55,Math.PI*.45),s(M,.95));R.position.set(c,g-n*.15,u+e.d*.1),R.scale.set(1.05,1.15,e.d/e.w*1.08),r.add(R)}if(x==="cavanhaque"){let R=new ye(new at(n*.32,n*.42,n*.16),s(M,.95));R.position.set(c,g-n*.62,h-n*.1),r.add(R)}let T=null;i.traverse(R=>{R.isBone&&/Head$/.test(R.name)&&(T=R)});let S=i.scale.clone(),C=i.position.y;i.scale.set(1,1,1),i.position.y=0,i.updateMatrixWorld(!0),i.add(r),i.updateMatrixWorld(!0);for(let R of[...r.children])T&&T.attach(R);i.remove(r),i.scale.copy(S),i.position.y=C}function Vg(){let i=v.walker,e=Math.max(0,Math.min(hn,i.i+Math.floor(Ye()*5)-2)),t=Math.max(0,Math.min(hn,i.j+Math.floor(Ye()*5)-2));return[e,t]}function yu(i){let e=v.walker,t=Ye(),n,s,r,o;t<.7&&e.d?(n=e.i,s=e.j,r=[-e.d[0],-e.d[1]],o=Ye()<.5?-Va:Va,Yt.length>=3&&(o=Va)):([n,s]=Vg(),r=mf[Math.floor(Ye()*4)],o=Ye()<.5?-Va:Va),i.walker=Fu(o,n,s),i.walker.d=r;let a=new Qe(Xt(n),Xt(s)),l=new Qe(r[0],r[1]),c=new Qe(-l.y,l.x),u=Math.abs(o),h=n+r[0],d=s+r[1];h<0||d<0||h>hn||d>hn?(yi(i.walker,!1),yi(i.walker)):(i.walker.pts.push(a.clone().addScaledVector(c,o).addScaledVector(l,u)),i.walker.i=h,i.walker.j=d,i.walker.pts.push(new Qe(Xt(h),Xt(d)).addScaledVector(c,o).addScaledVector(l,-u)),yi(i.walker));let f=i.walker.pts.shift();i.pos.set(f.x,.16,f.y);let p=i.walker.pts[0],x=Ye()*.7;i.pos.x+=(p.x-f.x)*x,i.pos.z+=(p.y-f.y)*x,i.yaw=Math.atan2(p.x-f.x,p.y-f.y)}new Ri().load(window.MODELO_NPC||"models/npc.glb",i=>{let e=i.scene;e.updateMatrixWorld(!0);let t=new ln().setFromObject(e,!0),n=t.max.y-t.min.y,s=1;e.traverse(f=>{f.name==="Armature"&&(s=f.scale.x)});let r=i.animations[0],o=1.5;for(let f of r.tracks)if(/Hips\.position$/.test(f.name)){let p=f.values,x=p.length;o=Math.abs(p[x-2]-p[1])*s/n/r.duration;for(let m=0;m<x;m+=3)p[m]=p[0],p[m+1]=p[1]}let a=null;e.traverse(f=>{f.isMesh&&(a=f.material)});let l=a.map.image,c=[];for(let f=0;f<10;f++)c.push(AS(l,fg[f*5%fg.length],pg[f%pg.length]));Dg={base:e,clip:r,srcMat:a,img:l,box:t,h0:n,passo:o,texs:c};let u=new St({map:ai(),color:0,transparent:!0,opacity:.35,depthWrite:!1}),h=new ri(.45,16),d=RS(e);Dg.cab=d;for(let f=0;f<zg;f++){let p=Vs(e),x=1.6+Ye()*.3,m=x/n,g=.9+Ye()*.25,M=a.clone();if(M.map=c[f%c.length],M.metalness=0,M.roughness=.9,p.traverse(V=>{V.isMesh&&(V.material=M,V.frustumCulled=!1)}),p.scale.set(m*g,m,m*g),p.position.y=-t.min.y*m,d)try{CS(p,d,f)}catch(V){an("enfeite falhou: "+V.message)}let T=new vt;T.add(p);let S=new ye(h,u);S.rotation.x=-Math.PI/2,S.position.y=.18,T.add(S),it.add(T);let C=new ys(p),R=C.clipAction(r);R.play(),R.time=Ye()*r.duration;let _=o*x*(.92+Ye()*.1),w={obj:T,mixer:C,act:R,vel:_,pos:new b,yaw:0,walker:null};yu(w),Qa.push(w)}});function IS(i){let e=Math.max(4,zg-Yt.length);for(let t=0;t<Qa.length;t++){let n=Qa[t];if(t>=e){n.obj.visible=!1;continue}let s=n.walker;for(;s.pts.length<4;)yi(s);let r=s.pts[0],o=r.x-n.pos.x,a=r.y-n.pos.z;Math.hypot(o,a)<.6&&s.pts.shift();let l=Math.atan2(o,a)-n.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),n.yaw+=Math.sign(l)*Math.min(Math.abs(l),2.4*i);let c=n.vel*(1-Math.min(.5,Math.abs(l)/2)),u=n.pos.x+Math.sin(n.yaw)*.9,h=n.pos.z+Math.cos(n.yaw)*.9;Math.hypot(u-v.pos.x,h-v.pos.z)<.75&&(c*=.2),n.pos.x+=Math.sin(n.yaw)*c*i,n.pos.z+=Math.cos(n.yaw)*c*i,n.act.timeScale=c/n.vel;let d=Math.hypot(n.pos.x-v.pos.x,n.pos.z-v.pos.z);d>55&&(yu(n),Math.hypot(n.pos.x-on.position.x,n.pos.z-on.position.z)<12&&yu(n));let f=d<60;(v.caminhao||v.cenaLivre)&&d<45||$e&&$e.naArea(n.pos.x,n.pos.z)?(f=!1,n.sumiu=!0):n.sumiu&&(n.sumiu=!1,yu(n)),f&&Math.hypot(n.pos.x-on.position.x,n.pos.z-on.position.z)<1.8&&(f=!1),n.obj.visible=f,f&&(n.mixer.update(i),n.obj.position.copy(n.pos),n.obj.rotation.y=n.yaw)}}var xf=9,_f=new jt;_f.setAttribute("position",new Bt([0,0,.12,-.45,.12,-.05,0,0,-.18,0,0,.12,0,0,-.18,.45,.12,-.05],3));_f.computeVertexNormals();var Za=new Bn(_f,new St({color:2762288,side:Wt}),xf);Za.frustumCulled=!1;it.add(Za);var En={t:99,dur:14,o:new b,d:new b,offs:[]};for(let i=0;i<xf;i++)En.offs.push([(Ye()-.5)*6,(Ye()-.5)*2,(Ye()-.5)*6,Ye()*6]);var gg=new ot,xg=new mt,_g=new b,ka=new b,PS=new b(0,1,0);function LS(i){if(En.t+=i,En.t>En.dur+10){En.t=0;let t=Ye()*Math.PI*2;En.d.set(Math.cos(t),0,Math.sin(t)),En.o.copy(v.pos).addScaledVector(En.d,-60),En.o.y=14+Ye()*8}let e=Math.atan2(En.d.x,En.d.z);for(let t=0;t<xf;t++){let n=En.offs[t];ka.copy(En.o).addScaledVector(En.d,En.t*9),ka.x+=n[0],ka.y+=n[1]+Math.sin(En.t*1.5+n[3])*.5,ka.z+=n[2];let s=Math.sin(En.t*14+n[3]);xg.setFromAxisAngle(PS,e),_g.set(1,s,1),gg.compose(ka,xg,_g),Za.setMatrixAt(t,gg)}Za.instanceMatrix.needsUpdate=!0,Za.visible=En.t<En.dur}var Ho=30,kg=12,ws=dg(it,Ho+kg),Cr=0,Bu=[];for(let i=0;i<=hn&&Cr<Ho;i++)for(let e=0;e<=hn&&Cr<Ho;e++){if(Ye()<.4)continue;let t=Ye()<.5,n=Ye()<.5?1:-1,s=(Ye()-.5)*(Ct-gi-14),r=Xt(i)+(t?Ct/2+s:n*3.15),o=Xt(e)+(t?n*3.15:Ct/2+s);Math.abs(r)>Xt(hn)||Math.abs(o)>Xt(hn)||(Bu.push([Cr,r,o,t?0:Math.PI/2]),ws.set(Cr++,r,o,t?0:Math.PI/2))}for(;Cr<Ho;Cr++)ws.set(Cr,999,999,0);var nf=[];for(let i=0;i<kg;i++){let e=Fu(1.25,Math.floor(Ye()*(hn+1)),Math.floor(Ye()*(hn+1)));yi(e,!1),yi(e);let t=e.pts.shift();nf.push({w:e,x:t.x,z:t.y,yaw:0,v:7+Ye()*3})}var Gg=3,rc=tf.steam.length*Gg,vu=new Float32Array(rc*3),Mu=new Float32Array(rc*3),sf=new Float32Array(rc);for(let i=0;i<rc;i++)sf[i]=Ye()*4;var ec=new jt;ec.setAttribute("position",new en(vu,3));ec.setAttribute("color",new en(Mu,3));var Wg=new hs(ec,new Hi({map:ai(),size:2.6,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Hn,fog:!0}));Wg.frustumCulled=!1;it.add(Wg);var DS=0,yg=null,Lo=new b(0,5,10),Su=new b,Ga=new b,vg=new b,kw=new b,ei=new b,Ss=new b,NS={atras:[-4.2,-1.2,2.4,2,1.6],lado:[1.2,-4.8,1.7,0,1.4],frente:[3.6,-.9,1.75,0,1.5],alto:[-7,-6,11,3,0],danca:[3.2,-2.2,1.5,0,1.1]};function Ru(i){let e=((i.x-Xt(0))%Ct+Ct)%Ct,t=((i.z-Xt(0))%Ct+Ct)%Ct,n=Math.min(e,Ct-e),s=Math.min(t,Ct-t),r=Ki-.7;return n>r&&s>r&&(n-r<s-r?i.x+=(e<Ct/2?-1:1)*(n-r):i.z+=(t<Ct/2?-1:1)*(s-r)),i}function Xg(i){if($e&&v.estado!=="evento")return $e.camera(ei,Ss);let e=v.planoEvento;if(e&&e.cam&&v.estado==="evento")return ei.copy(e.cam),Ss.copy(e.olha),[ei,Ss];if(e&&v.estado==="evento")return ei.copy(e.base).addScaledVector(e.f,7.2).addScaledVector(e.r,.7),ei.y+=2.3,Ss.copy(e.base).addScaledVector(e.r,-1.3).addScaledVector(e.f,-.4),Ss.y+=1.3,Ru(ei),[ei,Ss];let t=NS[i],n=v.camYaw??v.yaw;Ga.set(Math.sin(n),0,Math.cos(n)),vg.set(-Ga.z,0,Ga.x),ei.copy(v.pos).addScaledVector(Ga,t[0]).addScaledVector(vg,t[1]),ei.y+=t[2],Ss.copy(v.pos).addScaledVector(Ga,t[3]),Ss.y+=t[4],Ru(ei);let s=Math.hypot(ei.x-v.pos.x,ei.z-v.pos.z);return s<3.2&&i!=="frente"&&(ei.y+=(3.2-s)*1.2),[ei,Ss]}var Cn=document.getElementById("balao"),US=document.getElementById("b-foto"),FS=document.getElementById("b-nome"),Tr=document.getElementById("b-perg"),Li=document.getElementById("b-resp"),Wa=new b,bn=0,Ao=0,Mg=-1,Sg=-1;function rf(){if(!v.obj||Cn.style.display==="none")return;Wa.copy(v.pos),Wa.y+=2,Wa.project(on);let i=(Wa.x*.5+.5)*wn,e=(-Wa.y*.5+.5)*kn-18;bn||(bn=Cn.offsetWidth,Ao=Cn.offsetHeight),i=Math.max(bn/2+8,Math.min(wn-bn/2-8,i)),e=Math.max(Ao+kn*.07,Math.min(kn*.6,e));let t=document.getElementById("cardapio");if(t&&t.offsetParent){let s=t.offsetTop+t.offsetHeight+8,r=t.offsetLeft-8;i+bn/2>r&&e-Ao<s&&(r-bn>=8?i=r-bn/2:e=Math.min(kn*.6,s+Ao))}let n=null;if(Zt.jogo){let s=i;i=Math.max(bn/2+8,Math.min(wn-bn/2-6,s+bn*.34)),n=Math.round(Math.max(bn*.1,Math.min(bn*.9,s-(i-bn/2))))}(_i||v.balaoCanto)&&(i=bn/2+6,e=Ao+kn*.095),i=Math.round(i-bn/2),e=Math.round(e-Ao),(i!==Mg||e!==Sg)&&(Mg=i,Sg=e,Cn.style.transform=`translate(${i}px, ${e}px)`),n!==null&&n!==rf.c&&(rf.c=n,Cn.style.setProperty("--cauda",n+"px"))}var ci=[],Ka=!1,xi=new Audio,We=null;xi.crossOrigin="anonymous";var qg=Math.max(.2,Math.min(5,parseFloat(Pi.get("volume")||"2.8"))),du=null;function li(){if(du&&du.context===We)return du;let i=We.createDynamicsCompressor();return i.threshold.value=-3,i.knee.value=2,i.ratio.value=20,i.attack.value=.001,i.release.value=.12,i.connect(We.destination),du=i}var OS=-19;function Yg(i){if(i.__g)return i.__g;let e=i.getChannelData(0),t=Math.max(1,Math.floor(i.sampleRate*.4)),n=0,s=0;for(let o=0;o+t<=e.length;o+=t){let a=0;for(let l=o;l<o+t;l+=4)a+=e[l]*e[l];a/=t/4,a>3e-5&&(n+=a,s++)}let r=s?10*Math.log10(n/s):-20;return i.__g=Math.min(4,Math.pow(10,(OS-r)/20))}var Eg=!1,Ja=null,fu=new Uint8Array(512);async function BS(){if(!Eg)try{if(We=We||new(window.AudioContext||window.webkitAudioContext),We.state!=="running")try{await Promise.race([We.resume(),new Promise(n=>setTimeout(n,300))])}catch{}if(We.state!=="running")return;Eg=!0;let i=We.createMediaElementSource(xi);Ja=We.createAnalyser(),Ja.fftSize=512,i.connect(Ja);let e=We.createGain();e.gain.value=qg;let t=We.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=6,t.ratio.value=5,t.attack.value=.003,t.release.value=.2,i.connect(e),e.connect(t),t.connect(li())}catch(i){an("amplificador falhou: "+i.message)}}var of={garca:"sons/garca.mp3",peido:"sons/peido.mp3",freio:"sons/freio.mp3",patrao:"sons/patrao.mp3",passos:"sons/touro_passos.mp3",touroBravo:"sons/touro_bravo.mp3",mugido:"sons/touro_mugido.mp3",bizarro:"sons/touro_bizarro.mp3",grito:"sons/touro_grito.mp3",subindo:"sons/touro_subindo.mp3",caindo:"sons/touro_caindo.mp3",impacto:"sons/touro_impacto.mp3",survive:"sons/survive.mp3",briga:"sons/briga.mp3",surviveIntro:"sons/survive_intro.mp3"},Yd={},jg={};for(let[i,e]of Object.entries(of))jg[i]=fetch(e).then(t=>t.arrayBuffer()).catch(()=>null);var zo=!0,ko=!0,Cu={};function Pr(i,e=.15){let t=Cu[i];if(t){try{t.g.gain.setTargetAtTime(0,We.currentTime,e/3),t.src.stop(We.currentTime+e)}catch{}delete Cu[i]}}async function Jt(i,e=1){if(ko){try{if(We=We||new(window.AudioContext||window.webkitAudioContext),We.state!=="running")try{await Promise.race([We.resume(),new Promise(t=>setTimeout(t,300))])}catch{}if(We.state==="running"){if(!Yd[i]){let o=await jg[i];Yd[i]=We.decodeAudioData(o?o.slice(0):await(await fetch(of[i])).arrayBuffer())}let t=We.createBufferSource();t.buffer=await Yd[i];let n=Yg(t.buffer)*e,s=We.createGain();s.gain.value=n,t.connect(s),s.connect(li());let r=new Promise(o=>{t.onended=o,setTimeout(o,(t.buffer.duration+.5)*1e3)});return Cu[i]={src:t,g:s,base:n},t.start(),r}}catch(t){an("efeito "+i+" falhou: "+t.message)}try{let t=new Audio(of[i]);return t.volume=Math.min(1,e),await t.play(),new Promise(n=>{t.onended=n,t.onerror=n,setTimeout(n,8e3)})}catch{}}}function Do(){if(ko)try{We=We||new(window.AudioContext||window.webkitAudioContext);let i=We.currentTime,e=We.createBuffer(1,We.sampleRate*.35,We.sampleRate),t=e.getChannelData(0);for(let l=0;l<t.length;l++)t[l]=(Math.random()*2-1)*Math.pow(1-l/t.length,3);let n=We.createBufferSource();n.buffer=e;let s=We.createBiquadFilter();s.type="lowpass",s.frequency.value=700;let r=We.createGain();r.gain.value=1.1,n.connect(s),s.connect(r),r.connect(li()),n.start(i);let o=We.createOscillator();o.type="sine",o.frequency.setValueAtTime(110,i),o.frequency.exponentialRampToValueAtTime(40,i+.3);let a=We.createGain();a.gain.setValueAtTime(1.1,i),a.gain.exponentialRampToValueAtTime(.001,i+.35),o.connect(a),a.connect(li()),o.start(i),o.stop(i+.4)}catch{}}function Zg(i){!i||!ko||(async()=>{try{if(We=We||new(window.AudioContext||window.webkitAudioContext),We.state!=="running")try{await Promise.race([We.resume(),new Promise(e=>setTimeout(e,300))])}catch{}if(We.state==="running"){let e=await We.decodeAudioData(await(await fetch(i)).arrayBuffer()),t=We.createBufferSource();t.buffer=e;let n=We.createGain();n.gain.value=Yg(e)*1.15,t.connect(n),n.connect(li()),t.start();return}}catch{}try{let e=new Audio(i);e.volume=1,e.play().catch(()=>{})}catch{}})()}function an(i){console.warn(i);try{window.__sock&&window.__sock.emit("log",i)}catch{}}async function ti(i,e){let t=Math.max(2.5,i.length/14),n,s=new Promise(d=>n=d),r=!1,o=!ko;if(o&&(e=null),e){try{xi.src=e,xi.volume=1,await BS(),await xi.play(),r=!0,xi.onended=()=>n(),xi.onerror=()=>n(),await new Promise(d=>{isFinite(xi.duration)?d():xi.onloadedmetadata=d,setTimeout(d,800)}),isFinite(xi.duration)&&(t=xi.duration)}catch(d){an("\xE1udio 1 falhou: "+(d&&d.name+" "+d.message))}if(!r)try{if(We=We||new(window.AudioContext||window.webkitAudioContext),We.state!=="running")try{await Promise.race([We.resume(),new Promise(m=>setTimeout(m,400))])}catch{}if(We.state!=="running")throw new Error("som bloqueado: clique na tela");let d=await(await fetch(e)).arrayBuffer(),f=await We.decodeAudioData(d),p=We.createBufferSource();p.buffer=f;let x=We.createGain();x.gain.value=qg,p.connect(x),x.connect(li()),p.onended=()=>n(),p.start(),r=!0,t=f.duration,an("\xE1udio tocado pelo 2\xBA jeito (Web Audio), estado: "+We.state)}catch(d){an("\xE1udio 2 falhou: "+(d&&d.name+" "+d.message))}}if(!r&&!e&&!o&&"speechSynthesis"in window){let d=new SpeechSynthesisUtterance(i);d.lang="pt-BR",d.rate=1.02,d.pitch=.8;let f=speechSynthesis.getVoices().find(p=>/pt[-_]BR/i.test(p.lang)&&/\bmale|antonio|daniel|ricardo|homem|masculin/i.test(p.name)&&!/female|feminin|maria|francisca|luciana|helo/i.test(p.name));f?(d.voice=f,d.onend=()=>n(),d.onerror=()=>n(),speechSynthesis.speak(d),r=!0):an("sem \xE1udio para esta fala (e sem voz masculina no navegador): s\xF3 o texto")}let a=performance.now(),l=-1,c=()=>{let d=Math.min(1,(performance.now()-a)/(t*1e3*.92)),f=Math.ceil(i.length*d);f!==l&&(l=f,Li.textContent=i.slice(0,f),bn=0),d<1&&v.falando&&requestAnimationFrame(c)};c();let u=new Promise(d=>setTimeout(d,(t+6)*1e3));r||setTimeout(()=>n(),t*1e3);let h=new Promise(d=>setTimeout(d,Math.max(2500,i.length/15*1e3)));await Promise.race([Promise.all([s,h]),u]),Li.textContent=i}var pu=new Set;function Hu(i){if(i.id){if(pu.has(i.id))return;pu.add(i.id),pu.size>300&&pu.clear()}if(i.urgente){let e=ci.findIndex(t=>!t.urgente&&!t.evento);e>=0?ci.splice(e,0,i):ci.push(i),Fo();return}if(i.evento||i.prioridade){let e=ci.findIndex(t=>!t.evento);if(e>=0){ci.splice(e,0,i),Fo();return}}ci.push(i),Fo()}function Es(i){i.forcaSom=!0,ci.unshift(i),Fo()}var Kg=0;setInterval(()=>{if(Ka&&performance.now()-Kg>15e4){if(an("fala travada por 150 s: destravando a fila"+(je.voo?" (estava no voo dos bal\xF5es)":"")),je.voo)try{Rf()}catch{}Ka=!1,v.falando=!1,Fo()}},5e3);async function Fo(){if(Ka||!ci.length)return;Ka=!0,Kg=performance.now(),r0()&&!(ci[0]&&ci[0].evento==="voo")&&await rE();let i=ci.shift();if(US.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#f59e0b"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>"),FS.textContent=i.nome?"@"+i.nome:"",i.presenteImg){Tr.textContent="";let n=document.createElement("img");if(n.className="presente-img",n.src=i.presenteImg,n.alt="",n.onerror=()=>{n.src="img/coracao.png"},Tr.appendChild(n),(i.qtd||1)>1){let s=document.createElement("span");s.className="presente-qtd",s.textContent=i.qtd+"x",Tr.appendChild(s)}Tr.style.display="block"}else Tr.textContent=i.pergunta||(i.tipo==="chegada"?"chegou na live \u{1F44B}":""),Tr.style.display=Tr.textContent?"block":"none";Li.textContent="",Zt.jogo||(i.acao?Uo(i.acao):i.danca&&Uo("danca"));let e=i.tipo!=="monologo"&&i.tipo!=="operador";if(Cn.classList.toggle("vip",!!i.vip),e&&(Cn.style.display="block",bn=0,Cn.classList.remove("sai"),Cn.offsetWidth,Cn.classList.add("entra")),v.falando=!0,yg=v.estado==="acao"?null:"frente",ko=zo||!!i.forcaSom,Uu=i.tipo==="presente",$e&&i.tipo==="presente"&&!i.jornaisJa)try{$e.presente(i)}catch(n){an("presente no jogo: "+n.message)}i.turma&&Vo(i.turma);try{if(i.evento==="garca"){Cn.style.display="none";let n=i.garcaLugares||[],s=Math.max(1,Math.min(3,n.length||i.qtd||1));for(let r=0;r<s;r++)await lf(r,n[r]);Uo("bravo"),Cn.style.display="block",bn=0,await zS(.3)}else i.evento==="patrao"&&(v.musicaCena="patrao",await qS(),await Jt("patrao"))}catch(n){an("evento falhou: "+n.message)}if(i.evento==="diva")try{await mE(i)}catch(n){an("diva falhou: "+n.message),pE()}else if(i.evento==="voo")try{await uE(i)}catch(n){an("voo falhou: "+n.message),Rf()}else if(i.evento==="touro"&&tc&&Ln)try{await tE(i)}catch(n){an("touro falhou: "+n.message),n0()}else await ti(i.resposta,i.audio);if(i.evento==="patrao"&&v.caminhao){try{await ZS(i),v.caminhao&&df(),i.resposta3?(Li.textContent="",await ti(i.resposta3,i.audio4)):i.resposta2&&!i.resposta3&&!v.protestou&&(Li.textContent="",await ti(i.resposta2,i.audio2))}catch(n){an("caminh\xE3o falhou: "+n.message)}bf(),zu(),v.musicaCena=null}let t=i.rapida&&ci[0]&&ci[0].rapida;await new Promise(n=>setTimeout(n,i.rapida?250:1400)),e&&!t&&(Cn.classList.remove("entra"),Cn.classList.add("sai"),await new Promise(n=>setTimeout(n,i.rapida?200:350)),Cn.style.display="none"),v.falando=!1,Uu=!1,yg=null,DS=performance.now()+4e3,i.onDone&&i.onDone(),Ka=!1,setTimeout(Fo,t?60:i.rapida?200:500)}var Eu=[];function lt(i){Eu.push(i)}function HS(i){for(let e=Eu.length-1;e>=0;e--)Eu[e](i)===!1&&Eu.splice(e,1)}var zS=i=>new Promise(e=>setTimeout(e,i*1e3)),qs=(i,e,t)=>{let n=e-i;return n=Math.atan2(Math.sin(n),Math.cos(n)),i+n*t},Ii=i=>i*i*(3-2*i);function yf(){let i=u=>{let h=((u-Xt(0))%Ct+Ct)%Ct;return h<Ct/2?h:h-Ct},e=i(v.pos.x),t=i(v.pos.z),n=wr-1.5,s=Ki+1.5,r=Math.abs(e)>n&&Math.abs(e)<s,o=Math.abs(t)>n&&Math.abs(t)<s,a;r&&!o?a=!0:o&&!r?a=!1:a=Math.abs(Math.cos(v.yaw))>=Math.abs(Math.sin(v.yaw));let l=a?new b(0,0,-Math.sign(e||1)):new b(Math.sign(t||1),0,0),c=new b(-l.z,0,l.x);return{f:l,r:c}}var af=!1;function VS(){v.estado="evento",v.camYaw=v.yaw,af=!0}function zu(){bf(),v.balaoCanto=!1,v.estado="andar",v.camYaw=null,v.planoEvento=null,v.obj.visible=!0,Ft("andar",.5)}var kS=["rig_CharRoot","rig_CharRoot003","rig_CharRoot004","rig_CharRoot001","rig_CharRoot006","rig_CharRoot002","rig_CharRoot007","rig_CharRoot005"],GS=[1.68,1.78,1.8,1.7,1.25,1.82,1.72,1.66],Ln=null,Iu=null,cf=[],Vu=null;new Ri().load("models/turma.glb",i=>{i.scene.updateMatrixWorld(!0),Ln=kS.map((e,t)=>{let n=i.scene.getObjectByName(e);if(!n)return null;let s=i.animations.filter(r=>r.name.startsWith("c"+t+"_")).map(r=>{let o=r.clone();return o.name=r.name.slice(r.name.indexOf("_")+1),o});return{rig:n,clips:s,k:t,alt:GS[t]}}).filter(e=>e&&e.alt>=1.4),console.log("turma carregada",Ln.length)},void 0,i=>an("turma.glb falhou: "+i.message));new Ri().load("models/patrao.glb",i=>{Iu=i.scene,cf=i.animations;let e=i.animations.find(n=>n.name.startsWith("bravo"))?.tracks.find(n=>/Hips\.position$/.test(n.name)),t=i.animations.find(n=>n.name.startsWith("carregando"));if(e&&t){for(let n of t.tracks)if(/Hips\.position$/.test(n.name)){let s=n.values;for(let r=0;r<s.length;r+=3)s[r]=e.values[0],s[r+1]=e.values[1],s[r+2]=e.values[2]}}},void 0,i=>an("patrao.glb falhou: "+i.message));var tc=null,No=[];new Ri().load("models/touro.glb",i=>{let e=new ln().setFromObject(i.scene),t=2.7/(e.max.z-e.min.z);i.scene.scale.setScalar(t),i.scene.position.y=-e.min.y*t,tc=i.scene,No=i.animations,console.log("touro carregado",No.map(n=>n.name+" "+n.duration.toFixed(1)).join(", "))},void 0,i=>an("touro n\xE3o carregou: "+(i.message||i)));new Ri().load("models/gaivota.glb",i=>{i.scene.updateMatrixWorld(!0);let e=new vt,t=new ln;i.scene.traverse(r=>{if(r.isMesh){let o=new ye(r.geometry.clone().applyMatrix4(r.matrixWorld),r.material.clone());o.material.metalness=0,o.material.roughness=.8,e.add(o),t.expandByObject(o)}});let n=t.getCenter(new b),s=t.max.x-t.min.x;for(let r of e.children)r.geometry.translate(-n.x,-n.y,-n.z),r.geometry.scale(1/s,1/s,1/s);Vu=e},void 0,i=>an("gaivota.glb falhou: "+i.message));function ku(i){let e=Vs(i.rig);i.rig.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.position.set(0,0,0);let t=new vt;t.add(e),e.traverse(c=>{c.isMesh&&(c.frustumCulled=!1,c.material=c.material.clone(),c.material.metalness=0,c.material.roughness=.85)});let n=new ys(e),s={};for(let c of i.clips){let u=n.clipAction(c);s[c.name]=u,Ou[c.name]?.once&&(u.setLoop(zs,1),u.clampWhenFinished=!0)}s.andar.play(),n.update(0),t.updateMatrixWorld(!0);let r=new ln().setFromObject(t,!0),o=r.max.y-r.min.y,a=i.alt/o;e.scale.multiplyScalar(a),t.updateMatrixWorld(!0);let l=new ln().setFromObject(t,!0);return e.position.set(-(l.min.x+l.max.x)/2,-l.min.y,-(l.min.z+l.max.z)/2),{inner:t,mixer:n,acts:s}}function vf(){if(!Iu)return null;let i=Vs(Iu);i.traverse(u=>{u.isMesh&&(u.frustumCulled=!1,u.material&&(u.material.metalness=0))});let e=new vt;e.add(i);let t=new ys(i),n=cf.find(u=>u.name.startsWith("bravo"));n&&(t.clipAction(n).play(),t.update(0)),e.updateMatrixWorld(!0);let s=new ln().setFromObject(i,!0),r=1.72/(s.max.y-s.min.y);i.scale.multiplyScalar(r),e.updateMatrixWorld(!0);let o=new ln().setFromObject(i,!0);i.position.set(-(o.min.x+o.max.x)/2,-o.min.y,-(o.min.z+o.max.z)/2);let a=t,l={};for(let u of cf)l[u.name.split(".")[0]]=a.clipAction(u);l.bravo&&l.bravo.play();let c=u=>{let h=null;return i.traverse(d=>{!h&&d.isBone&&d.name.replace(/[^a-z]/gi,"").toLowerCase().endsWith(u.toLowerCase())&&(h=d)}),h};return e.userData.bracos={R:[c("mixamorigRightArm"),c("mixamorigRightForeArm"),c("mixamorigRightHand")],L:[c("mixamorigLeftArm"),c("mixamorigLeftForeArm"),c("mixamorigLeftHand")]},e.userData.mixer=a,e.userData.acts=l,e.userData.ik=null,it.add(e),lt(u=>{if(!e.parent)return!1;a.update(u),e.userData.ik&&(e.updateMatrixWorld(!0),e.userData.ik())}),e}function WS(){let i=new vt,e={value:0};for(let t of Vu.children){let n=t.material.clone();n.onBeforeCompile=s=>{s.uniforms.uFlap=e,s.vertexShader=`uniform float uFlap;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        { float sx = sign(transformed.x); float ax = abs(transformed.x);
          float w = smoothstep(.06, .5, ax); float ang = uFlap * w;
          vec2 p = vec2(ax - .06, transformed.y); float c = cos(ang), s = sin(ang);
          transformed.x = sx * (.06 + p.x * c - p.y * s); transformed.y = p.x * s + p.y * c; }`)},n.customProgramCacheKey=()=>"gaivota",i.add(new ye(t.geometry,n))}return i.userData.asas=[],i.userData.flap=e,i.scale.setScalar(1.7),i}function Mf(){if(Vu)return WS();let i=new vt,e=new yt({color:16052714,roughness:.8}),t=new yt({color:10133670,roughness:.8}),n=new yt({color:15905076,roughness:.6}),s=new St({color:1118481}),r=new ye(new un(.22,14,10),e);r.scale.set(1,.9,2.1),i.add(r);let o=new ye(new Kt(.045,.06,.55,8),e);o.position.set(0,.2,.45),o.rotation.x=.9,i.add(o);let a=new ye(new un(.08,10,8),e);a.position.set(0,.38,.66),i.add(a);let l=new ye(new un(.016,6,6),s);l.position.set(.06,.4,.7),i.add(l);let c=l.clone();c.position.x=-.06,i.add(c);let u=new ye(new wi(.03,.32,8),n);u.rotation.x=Math.PI/2,u.position.set(0,.36,.88),i.add(u);for(let d of[-1,1]){let f=new ye(new Kt(.012,.012,.6,5),s);f.rotation.x=Math.PI/2-.2,f.position.set(d*.06,-.12,-.6),i.add(f)}let h=[];for(let d of[-1,1]){let f=new vt;f.position.set(d*.12,.08,.05),i.add(f);let p=new jt;p.setAttribute("position",new Bt([0,0,.28,d*.95,.02,.05,0,0,-.32,d*.95,.02,.05,d*.8,0,-.25,0,0,-.32],3)),p.computeVertexNormals(),f.add(new ye(p,new yt({color:16052714,roughness:.8,side:Wt})));let x=new ye(new fn(.22,.3),new yt({color:2829099,side:Wt}));x.rotation.x=-Math.PI/2,x.position.set(d*.88,.025,-.08),f.add(x),h.push([f,d])}return i.userData.asas=h,i.scale.setScalar(.95),i}function Sf(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#f7f6ef";let t=(s,r,o)=>{e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()};t(64,46,30),t(44,56,18),t(86,54,16),t(62,28,14);for(let[s,r,o]of[[42,46,7],[64,70,9],[88,40,6],[76,56,5]])e.fillRect(s-o/2,50,o,r),t(s,50+r,o*.75);e.fillStyle="rgba(120,130,90,.55)",t(60,44,9),t(70,50,6),e.fillStyle="rgba(40,40,40,.5)",t(56,40,4);let n=new yn(i);return n.colorSpace=Dt,n}var Ts=null,$i=[],Gw=new Ea,Pu=null,Oo=null;function XS(){if(!v.cabeca)return null;if(v.obj.updateMatrixWorld(!0),v.topoCabeca)return v.cabeca.localToWorld(v.topoCabeca.clone());let i=v.cabeca.getWorldPosition(new b);return i.y+=.2,i}function Jg(){if(Ts=Ts||Sf(),Oo=Oo||new St({map:Ts,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),!v.cabeca||!v.topoCabeca)return Lu();let i=v.topoCabeca.clone().normalize(),e=.1,t=new ye(new un(e,20,10,0,Math.PI*2,0,Math.PI*.3),Oo),n=1/v.cabeca.getWorldScale(new b).x;t.scale.setScalar(n),t.position.copy(v.topoCabeca).addScaledVector(i,(-e+.004)*n),t.quaternion.setFromUnitVectors(new b(0,1,0),i),t.rotateY(Ye()*6.28),v.cabeca.add(t),$i.push(t),clearTimeout(Pu),Pu=setTimeout(()=>{for(let s of $i)s.parent&&s.parent.remove(s),s.geometry.dispose();$i.length=0},9e4)}function Lu(){Ts=Ts||Sf(),Oo=Oo||new St({map:Ts,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});let i=$i.length,e=Math.min(1,i/10),t=0,n=1.3,s=v.peitoZ||.18;for(let d=0;d<12;d++){let f=(Ye()-.5)*2*(.08+.17*e),p=1.24+Ye()*.14-e*Ye()*.7+e*Ye()*.06,x=v.frenteCorpo&&v.frenteCorpo.get(Math.round(p/.05)+":"+Math.round(f/.04));if(x!==void 0||!v.frenteCorpo){t=f,n=p,s=x??s;break}}let r=.26+Ye()*.1+e*.06,o=new ye(new fn(r*.85,r),Oo),a=v.obj.localToWorld(new b(t,n,s+.02)),l=new b(Math.sin(v.yaw),0,Math.cos(v.yaw));o.position.copy(a),o.lookAt(a.clone().add(l)),o.rotateZ((Ye()-.5)*1.6),it.add(o);let c=v.peito||v.obj,u=1e9,h=new b;for(let d of v.ossosMancha||[]){d.getWorldPosition(h);let f=h.distanceToSquared(a);f<u&&(u=f,c=d)}for(c.attach(o),$i.push(o);$i.length>40;){let d=$i.shift();d.parent&&d.parent.remove(d),d.geometry.dispose()}clearTimeout(Pu),Pu=setTimeout(()=>{for(let d of $i)d.parent&&d.parent.remove(d),d.geometry.dispose();$i.length=0},9e4)}var bg=-1;function lf(i=0,e){let t=(e?e==="careca":Ye()<.35)&&!!v.topoCabeca;return new Promise(n=>{let s=Mf();it.add(s),Jt("garca"),s.traverse(x=>{if(x.isMesh){for(let m of[].concat(x.material))m.transparent=!0;x.renderOrder=20,x.onBeforeRender=m=>{let g=m.info.render.frame;bg!==g&&(bg=g,m.clearDepth())}}});let r=document.getElementById("cardapio");r&&(r.style.transition="opacity .3s",r.style.opacity=".25");let o=()=>{r&&(r.style.opacity="")},{f:a}={f:new b(Math.sin(v.yaw),0,Math.cos(v.yaw))},l=new b(a.z,0,-a.x),c=i?(i%2?-1:1)*(lf.lado||1):lf.lado=Ye()<.5?1:-1,u=5.2,h=0,d=!1,f=null,p=0;lt(x=>{h+=x;let m=h/u,g;m<.35?g=-12+11.7*Ii(m/.35):m<.6?g=-.3+.6*((m-.35)/.25):g=.3+14*Math.pow((m-.6)/.4,2);let M=Math.sin(m*Math.PI)*.25,T=new b(Math.sin(v.camYaw??v.yaw),0,Math.cos(v.camYaw??v.yaw)),S=new b(T.z,0,-T.x);s.position.copy(v.pos).addScaledVector(T,-1.4).addScaledVector(S,g*c*.8),s.position.y=v.pos.y+2.5+M,s.lookAt(s.position.clone().addScaledVector(S,c).add(new b(0,m>.6?.15:0,0)));let C=m>.35&&m<.6?Math.sin(h*22)*.45:Math.sin(h*11)*.7;for(let[R,_]of s.userData.asas)R.rotation.z=_*C;if(s.userData.flap&&(s.userData.flap.value=C),!d&&m>.45&&(d=!0,f=new ye(new un(.05,8,6),new St({color:16250607,transparent:!0})),f.renderOrder=21,f.position.copy(s.position),f.position.y-=.15,it.add(f)),f){p+=x;let R=t?XS()||v.pos.clone().setY(v.pos.y+1.75):v.pos.clone().addScaledVector(T,.18).setY(v.pos.y+1.4);f.position.lerp(R,Math.min(1,x*7+p*.12)),(f.position.distanceTo(R)<.08||p>.7)&&(it.remove(f),f=null,t?Jg():Lu(),Jt("peido"),n())}if(h>u)return it.remove(s),o(),d||(Lu(),Jt("peido"),n()),!1})})}var jd=null;function $g(){if(jd)return jd;let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d");e.fillStyle="#f3eee2",e.fillRect(0,0,512,256),e.fillStyle="#1f3b73",e.fillRect(0,0,512,46),e.fillRect(0,210,512,46),e.fillStyle="#c0262d",e.font="bold 64px Georgia, serif",e.textAlign="center",e.fillText("JORNAL",256,112),e.fillStyle="#1b1b1b",e.font="bold 34px Georgia, serif",e.fillText("DO BAIRRO",256,156),e.font="italic 22px Georgia, serif",e.fillText("entregas desde 1962",256,192),e.fillStyle="#ffffff",e.font="bold 22px Arial",e.fillText("DAILY NEWS \u2022 DAILY NEWS \u2022 DAILY NEWS",256,31);let t=new yn(i);return t.colorSpace=Dt,jd=t}function Ef(){let i=new vt,e=new yt({color:2046835,roughness:.5}),t=new yt({color:15986402,roughness:.7}),n=new yt({map:$g(),roughness:.7}),s=new yt({color:2240576,roughness:.2,metalness:.3}),r=new yt({color:1381653,roughness:.9}),o=new yt({color:13620182,roughness:.3,metalness:.6}),a=new ye(new at(2.3,2.4,4.2),[n,n,t,t,n,t]);a.position.set(0,1.85,-.9),i.add(a),a.geometry.groups.forEach((C,R)=>C.materialIndex=R);let l=new ye(new at(2.2,1.7,1.8),e);l.position.set(0,1.4,2.15),i.add(l);let c=new ye(new at(2.1,.8,.8),e);c.position.set(0,.95,3.35),i.add(c);let u=new ye(new at(2.05,.7,.05),s);u.position.set(0,1.8,3.06),u.rotation.x=-.15,i.add(u);for(let C of[-1,1]){let R=new ye(new at(.05,.6,.9),s);R.position.set(C*1.11,1.75,2.25),i.add(R)}let h=new vt;h.position.set(-1.12,1.25,2.2+.475),i.add(h);let d=new ye(new at(.04,1.25,.95),new yt({color:2772111,roughness:.5}));d.position.set(0,0,-.475),h.add(d);let f=new ye(new at(.05,.45,.7),s);f.position.set(-.01,.3,-.45),h.add(f),i.userData.portaGeo=d,i.userData.dobra=h;let p=new ye(new fn(.68,.68),new St({color:328965}));p.rotation.x=-Math.PI/2,p.position.set(-.55,3.056,-.9),i.add(p);let x=new vt;x.position.set(-.55+.38,3.06,-.9),i.add(x);let m=new ye(new at(.76,.05,.76),new yt({color:9080726,roughness:.45,metalness:.5}));m.position.set(-.38,.025,0),x.add(m);let g=new ye(new at(.06,.04,.22),o);g.position.set(-.66,.065,0),x.add(g),i.userData.alcapao=x;let M=new ye(new at(1.4,.5,.05),o);M.position.set(0,.95,3.76),i.add(M);for(let C of[-1,1]){let R=new ye(new ri(.15,12),new St({color:16774084}));R.position.set(C*.78,1,3.77),i.add(R)}let T=new ye(new at(2,.3,6.6),new yt({color:2236962}));T.position.set(0,.55,.35),i.add(T);let S=[];for(let C of[2.6,-.7,-2.1])for(let R of[-1,1]){let _=new ye(new Kt(.48,.48,.35,16),r);_.rotation.z=Math.PI/2,_.position.set(R*1.02,.48,C),i.add(_),S.push(_)}return i.userData.rodas=S,i}function Qg(){let i=t=>{let n=((t-Xt(0))%Ct+Ct)%Ct;return Math.abs(n<Ct/2?n:n-Ct)},e=Ki+1.5;return i(v.pos.x)<e&&i(v.pos.z)<e}async function qS(){if(Qg()){let i=a=>{let l=((a-Xt(0))%Ct+Ct)%Ct;return l<Ct/2?l:l-Ct},e=i(v.pos.x),t=i(v.pos.z),n=Ki+2.5,s=Math.abs(Math.sin(v.yaw))>=Math.abs(Math.cos(v.yaw)),r=s?new b(Math.sign(e)||1,0,0):new b(0,0,Math.sign(t)||1),o=n-Math.abs(s?e:t);if(o>0){let a=v.pos.clone(),l=a.clone().addScaledVector(r,o),c=o/1.5;v.estado="evento",Ft("andar",.25);let u=v.yaw,h=Math.atan2(r.x,r.z);await new Promise(d=>{let f=0;lt(p=>{f+=p;let x=Math.min(1,f/c);if(v.yaw=qs(u,h,Math.min(1,x*4)),v.pos.lerpVectors(a,l,x),x>=1)return d(),!1})})}}return new Promise(i=>{VS(),Ft("bravo",.5);let{f:e,r:t}=yf(),n=Ef();it.add(n);let s=v.pos.clone().addScaledVector(t,-(Hg-3.05)).addScaledVector(e,-1.6);s.y=0,v.planoEvento={base:v.pos.clone(),f:e,r:t};for(let[c,u,h]of Bu){let d=u-s.x,f=h-s.z,p=d*e.x+f*e.z;Math.abs(d*t.x+f*t.z)<3&&p>-40&&p<8&&ws.set(c,999,999,0)}let r=s.clone().addScaledVector(e,-34);n.position.copy(r),n.rotation.set(0,Math.atan2(e.x,e.z),0,"YXZ");let o=2.6,a=0,l=!1;lt(c=>{a+=c,!l&&a>o-1.6&&(l=!0,Jt("freio"));let u=Math.min(1,a/o),h=1-Math.pow(1-u,3),d=n.position.clone();n.position.lerpVectors(r,s,h);let f=n.position.distanceTo(d)/Math.max(c,.001);for(let p of n.userData.rodas)p.rotation.x+=f*c/.48;if(n.rotation.x=u>.92&&u<1?Math.sin(a*30)*.01:0,u>=1){let p=vf();if(p){let x=n.position.clone().addScaledVector(t,1.6).addScaledVector(e,2.2);p.position.set(x.x,v.pos.y,x.z),p.rotation.y=Math.atan2(v.pos.x-x.x,v.pos.z-x.z),v.caminhao.patrao=p}return i({cam:n,f:e,r:t}),!1}}),v.caminhao={cam:n,f:e,r:t}})}function YS(){if(bf(),!v.cabeca)return;v.obj.updateMatrixWorld(!0);let i=v.cabeca.getWorldPosition(new b),e=new b(0,0,1).transformDirection(v.obj.matrixWorld);e.y=0,e.normalize();let t=new b(-e.z,0,e.x),n=v.altCabeca||.26,s=new ye(new un(n*.13,16,12),new yt({color:4857180,roughness:.55,emissive:2230828}));s.scale.set(1.15,.85,.3),s.position.copy(i).addScaledVector(new b(0,1,0),n*(v.olhoY??.52)).addScaledVector(e,n*(v.olhoF??.4)).addScaledVector(t,n*(v.olhoL??.24)),s.lookAt(s.position.clone().add(e)),it.add(s),v.cabeca.attach(s),v.olhoRoxo=s}function bf(){let i=v.olhoRoxo;i&&(i.parent&&i.parent.remove(i),i.geometry.dispose(),v.olhoRoxo=null)}function jS(i=1){if(ko)try{We=We||new(window.AudioContext||window.webkitAudioContext);let e=We.currentTime,t=We.createBuffer(1,We.sampleRate*.12,We.sampleRate),n=t.getChannelData(0);for(let u=0;u<n.length;u++)n[u]=(Math.random()*2-1)*Math.pow(1-u/n.length,5);let s=We.createBufferSource();s.buffer=t;let r=We.createBiquadFilter();r.type="bandpass",r.frequency.value=900+Math.random()*900,r.Q.value=.8;let o=We.createGain();o.gain.value=1.6*i,s.connect(r),r.connect(o),o.connect(li()),s.start(e);let a=We.createOscillator();a.type="sine";let l=130+Math.random()*60;a.frequency.setValueAtTime(l,e),a.frequency.exponentialRampToValueAtTime(45,e+.18);let c=We.createGain();c.gain.setValueAtTime(1.2*i,e),c.gain.exponentialRampToValueAtTime(.001,e+.22),a.connect(c),c.connect(li()),a.start(e),a.stop(e+.25)}catch{}}function e0(i,e=16){let t=[];for(let s=0;s<e;s++){let r=new qn(new On({map:ai(),color:11901558,transparent:!0,opacity:.7,depthWrite:!1}));r.position.copy(i),r.position.y+=.15+Math.random()*.4,r.position.x+=(Math.random()-.5)*1.4,r.position.z+=(Math.random()-.5)*1.4;let o=.6+Math.random()*.8;r.scale.setScalar(o),it.add(r),t.push({m:r,s0:o,v:new b((Math.random()-.5)*1.5,.4+Math.random()*.6,(Math.random()-.5)*1.5),vida:1.6+Math.random()})}let n=0;lt(s=>{n+=s;let r=0;for(let o of t){let a=n/o.vida;if(a>=1){o.m.parent&&it.remove(o.m);continue}r++,o.m.position.addScaledVector(o.v,s*(1-a)),o.m.scale.setScalar(o.s0*(1+a*2.2)),o.m.material.opacity=.7*(1-a)}if(!r)return!1})}async function ZS(i){let e=i.audio3;v.protestou=!1;let{cam:t,f:n,r:s}=v.caminhao,r=v.caminhao.patrao,o=t.position.clone().addScaledVector(s,1.35).addScaledVector(n,2.2);o.y=v.pos.y;let a=t.userData.dobra,l=(B,q)=>new Promise(y=>{if(!a)return y();let W=a.rotation.y,X=0;lt(z=>{X+=z;let ce=Math.min(1,X/q);if(a.rotation.y=W+(B-W)*Ii(ce),ce>=1)return y(),!1})}),c=B=>new Promise(q=>{let y=0;lt(W=>{if(y+=W,y>B)return q(),!1})}),u=(B,q)=>new Promise(y=>{let W=0;lt(X=>{W+=X;let z=B*(1-W/q);if(t.rotation.z=Math.sin(W*22)*.04*z,t.position.y=Math.abs(Math.sin(W*13))*.08*z,W>q)return t.rotation.z=0,t.position.y=0,y(),!1})}),h=t.localToWorld(new b(0,1.3,2.15));if(r){let B=r.userData.acts,q=(me,_e=.25)=>{let Re=B[me];if(Re){for(let[Ge,re]of Object.entries(B))if(Ge!==me&&re.isRunning()){Re.reset().play(),Re.crossFadeFrom(re,_e,!1);return}Re.reset().play()}},y=(me,_e,Re)=>new Promise(Ge=>{let re=r.position.clone(),ut=r.rotation.y,Oe=Math.atan2(_e.x,_e.z),ft=0;lt(_t=>{ft+=_t;let tt=Math.min(1,ft/Re);if(r.rotation.y=qs(ut,Oe,Math.min(1,tt*2.5)),r.position.lerpVectors(re,me,Ii(tt)),tt>=1)return Ge(),!1})}),W=s.clone().negate(),X=t.position.clone().addScaledVector(s,1.75).addScaledVector(n,1.55);X.y=r.position.y,q("andar"),await y(X,W,.55),B.abrir_porta&&(B.abrir_porta.timeScale=1.7,B.abrir_porta.setLoop(zs,1),B.abrir_porta.clampWhenFinished=!0,q("abrir_porta",.2)),await c(.45),await l(1.25,.4),await c(.15),v.yaw=Math.atan2(W.x,W.z);let z=v.pos.clone().addScaledVector(s,.75);z.y=r.position.y,q("andar"),await y(z,W,.8),q("bravo");let ce=null,L=null,j=[],K=new b;v.obj.traverse(me=>{me.isBone&&/Neck$/.test(me.name)&&(ce=me),me.isBone&&/Hips$/.test(me.name)&&(L=me),me.isBone&&/(Head|Neck|Spine2|Hips|Arm|ForeArm|Hand|UpLeg|Leg|Foot)$/.test(me.name)&&j.push(me)});let I=0,he=()=>{let me=new b(Math.sin(r.rotation.y),0,Math.cos(r.rotation.y)),_e=new b(-me.z,0,me.x),Re=new mt().setFromAxisAngle(new b(0,1,0),r.rotation.y),Ge=r.position.clone().addScaledVector(me,.55);return Ge.y=.12+.25*I,v.carregado={pos:Ge,quat:Re},{bF:me,bR:_e}};r.userData.ik=()=>{let{bF:me,bR:_e}=he();if(!ce||!L)return;v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(v.carregado.quat),v.obj.updateMatrixWorld(!0);let Re=1e9;for(let ut of j)ut.getWorldPosition(K),Re=Math.min(Re,K.sub(r.position).dot(me));Re<.35&&(v.carregado.pos.addScaledVector(me,.35-Re),v.obj.position.copy(v.carregado.pos),v.obj.updateMatrixWorld(!0));let Ge=ce.getWorldPosition(new b).addScaledVector(me,-.1);Ge.y+=.04;let re=L.getWorldPosition(new b).addScaledVector(me,-.14);Bo(r.userData.bracos.R,Ge,_e),Bo(r.userData.bracos.L,re,_e.clone().negate())},Ft(v.acts.debatendo?"debatendo":"flutuar",.2);let Y=Promise.resolve();i.resposta2&&i.resposta3&&(Li.textContent="",v.protestou=!0,Y=ti(i.resposta2,i.audio2)),await new Promise(me=>{let _e=0;lt(Re=>{if(_e+=Re,I=Math.min(1,_e/.35),_e>.7)return me(),!1})});let fe=o.clone().addScaledVector(s,1.3);fe.y=r.position.y,q("andar"),B.andar&&(B.andar.timeScale=1.6),await y(fe,W,1),q("bravo"),await Promise.race([Y,c(3.5)]);let pe=v.carregado.pos.clone(),J=v.carregado.quat.clone();r.userData.ik=null,await new Promise(me=>{let _e=0;lt(Re=>{_e+=Re;let Ge=Math.min(1,_e/.5),re=pe.clone().lerp(h.clone().setY(.4),Ge);re.y+=Math.sin(Ge*Math.PI)*1;let ut=J.clone().multiply(new mt().setFromAxisAngle(new b(1,0,0),Ge*Math.PI*1.5));if(v.carregado={pos:re,quat:ut},Ge>=1)return me(),!1})}),v.carregado=null,v.obj.visible=!1,v.pos.copy(o),r.visible=!1,Do();let N=u(1.4,.5);await c(.15),await l(0,.2),Do(),await N,await c(.15);let F=Jt("briga",1.1),Z=(async()=>{await c(.3),i.briga&&(Li.textContent="",await ti(i.briga,i.audioBriga)),await c(.3)})(),oe=!1,xe=!1,se=!0;F.then(()=>{oe=!0}),Z.then(()=>{xe=!0,se=!1,Pr("briga",.3)}),setTimeout(()=>{se=!1,Pr("briga",.3)},6e3),await new Promise(me=>{let _e=0,Re=null;lt(Ge=>{_e+=Ge,!se&&Re===null&&(Re=_e);let re=se?1:Math.max(0,1-(_e-Re)*3);if(t.rotation.z=(Math.sin(_e*19)*.05+Math.sin(_e*31)*.025)*re,t.position.y=Math.abs(Math.sin(_e*11))*.1*re,!se&&re<=0)return t.rotation.z=0,t.position.y=0,me(),!1})}),await c(.15)}else Ft("andar",.3),v.acts.andar.timeScale=1,await new Promise(B=>{let q=v.pos.clone(),y=v.yaw,W=Math.atan2(o.x-q.x,o.z-q.z),X=0;lt(z=>{X+=z;let ce=Math.min(1,X/1.4);if(v.yaw=qs(y,W,Math.min(1,ce*3)),v.pos.lerpVectors(q,o,Ii(ce)),ce>=1)return B(),!1})}),v.obj.visible=!1,await u(1,1.5);let d=Math.atan2(s.x,s.z),f=new mt().setFromAxisAngle(new b(0,1,0),d),p=t.localToWorld(new b(0,3.05,-.9)).addScaledVector(s,.55),x=v.pos.y;Ft("bravo",.01),v.yaw=d,v.carregado={pos:p.clone().setY(p.y-3),quat:f.clone()},v.obj.visible=!0,v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(f),v.mixer.update(.05),v.obj.updateMatrixWorld(!0);let m=v.cabeca?v.cabeca.getWorldPosition(new b).y-v.obj.position.y:1.6,g=p.clone().setY(p.y-m+.04),M=g.clone().setY(g.y-.45);v.carregado={pos:M.clone(),quat:f.clone()};let T=v.planoEvento,S=t.userData.alcapao;S&&(Do(),await new Promise(B=>{let q=0;lt(y=>{q+=y;let W=Math.min(1,q/.22);if(S.rotation.z=-1.95*(1-Math.pow(1-W,3)),W>=1)return B(),!1})})),await c(.1),YS();let C=p.clone().setY(p.y+.22);v.balaoCanto=!0,v.planoEvento={cam:C.clone().addScaledVector(s,1.05).addScaledVector(n,.15).setY(C.y+.12),olha:C.clone().setY(C.y-.03),corte:!0},await new Promise(B=>{let q=0;lt(y=>{q+=y;let W=Ii(Math.min(1,q/.35));if(v.carregado={pos:M.clone().lerp(g,W),quat:f.clone()},W>=1)return B(),!1})}),await c(1.5);let R=o.clone().addScaledVector(s,2.1).addScaledVector(n,.8);R.y=x;let _=p.clone().lerp(R,.5);v.planoEvento={cam:_.clone().addScaledVector(n,9.5).addScaledVector(s,3.2).setY(x+3.1),olha:_.clone().addScaledVector(s,.3).setY(x+2.3),corte:!0};let w=p.clone();v.acts.saltando&&Ft("saltando",.15),await new Promise(B=>{let q=0;lt(y=>{q+=y;let W=Math.min(1,q/.5),X=g.clone().lerp(w,Ii(W));if(X.y+=Math.sin(W*Math.PI)*.35,v.carregado={pos:X,quat:f.clone()},W>=1)return B(),!1})}),Ft("bravo",.25);let V=(B,q)=>new Promise(y=>{let W=v.yaw,X=0;lt(z=>{X+=z;let ce=Ii(Math.min(1,X/q));if(v.yaw=qs(W,B,ce),v.carregado={pos:w.clone(),quat:new mt().setFromAxisAngle(new b(0,1,0),v.yaw)},ce>=1)return y(),!1})});await c(.1),await V(d+1,.3),await c(.25),await V(d-1,.4),await c(.25),await V(d,.2),await c(.1);let O=o,k=O.clone().addScaledVector(s,.3);k.y=x;{Ft("flutuar",.1),v.yaw=Math.atan2(s.x*1.7+n.x*.8,s.z*1.7+n.z*.8);let B=new mt().setFromAxisAngle(new b(0,1,0),v.yaw),q=fe=>B.clone().multiply(new mt().setFromAxisAngle(new b(1,0,0),fe)),y=new b(0,.95,0),W=w.clone();W.y=w.y+.95;let X=O.clone().addScaledVector(s,2.1).addScaledVector(n,.8);X.y=x+.2;let z=.8;await new Promise(fe=>{let pe=0;lt(J=>{pe+=J;let N=Math.min(1,pe/z),F=W.clone().lerp(X,N);F.y=W.y+(X.y-W.y)*N*N+Math.sin(N*Math.PI)*.7;let Z=q(Math.min(Math.PI/2,.3+N*1.6));if(v.carregado={pos:F.clone().sub(y.clone().applyQuaternion(Z)),quat:Z},N>=1)return fe(),!1})}),e0(X.clone().setY(x),18),jS(1.4),v.balaoCanto=!1,Do();let ce=X.clone(),L=X.clone().addScaledVector(s,.45).addScaledVector(n,.2);await new Promise(fe=>{let pe=0;lt(J=>{pe+=J;let N=Math.min(1,pe/.3),F=ce.clone().lerp(L,1-Math.pow(1-N,2)),Z=q(Math.PI/2);if(v.carregado={pos:F.clone().sub(y.clone().applyQuaternion(Z)),quat:Z},N>=1)return fe(),!1})}),v.pos.copy(L).setY(k.y);let j=v.acts.levantando,K=q(Math.PI/2),I=L.clone().sub(y.clone().applyQuaternion(K)),he=new mt().setFromAxisAngle(new b(0,1,0),v.yaw),Y=v.pos.clone();j&&(j.timeScale=0,j.time=0,Ft("levantando",.3)),await new Promise(fe=>{let pe=0;lt(J=>{pe+=J;let N=Ii(Math.min(1,pe/.3));if(v.carregado={pos:I.clone().lerp(Y,N),quat:K.clone().slerp(he,N)},N>=1)return fe(),!1})}),v.carregado=null}if(l(0,.3),v.acts.levantando){v.acts.levantando.timeScale=2.3,v.mixer&&v.acts.levantando.getEffectiveWeight()<.9&&Ft("levantando",.25);let B=v.acts.levantando.getClip().duration/2.3;setTimeout(()=>{v.caminhao&&df()},900);let q=v.acts.levantando,y=q.getClip().duration;await new Promise(W=>{let X=0;lt(z=>{if(X+=z,q.time>=y-.3||X>B*3)return W(),!1})})}else df();it.remove(r||new zt),v.caminhao&&(v.caminhao.patrao=null),v.yaw=Math.atan2(n.x,n.z),Ft("bravo",.4)}var KS=new b;function JS(){if(!v.ossosChao||!v.obj.visible)return;let i=v.chaoY!=null?v.chaoY:v.pos.y;if(v.obj.position.y>i+3)return;v.obj.updateMatrixWorld(!0);let e=0;for(let t of v.ossosChao){let n=t.o.getWorldPosition(KS).y;e=Math.max(e,i+t.f-n)}e>.002&&(v.obj.position.y+=e,v.obj.updateMatrixWorld(!0))}var _i=null;function t0(){let i=new vt,e=Vs(tc);i.add(e),e.traverse(o=>{o.isMesh&&(o.frustumCulled=!1,o.castShadow=!1)});let t=new ys(e),n=t.clipAction(No[2]||No[0]);n.timeScale=2.1,n.play();let s=No[0]?t.clipAction(No[0]):null,r={};return e.traverse(o=>{o.isBone&&(r[o.name.replace(/_\d+$/,"").replace("Quadruped_Skeleton_","")]=o)}),i.userData={mixer:t,corre:n,parado:s,pescoco:[r.Spine5,r.Spine6,r.Chest1].filter(Boolean),lombo:r.Spine2||r.Spine1,chifrada:0},it.add(i),i}function $S(i){let e=Ln[(QS(i.nome||"")>>>0)%Ln.length],t=ku(e),n=new vt;n.add(t.inner),it.add(n);let s=t.acts.sentar,r=0;if(s){s.play();let f=1e9,p=null;t.inner.traverse(x=>{!p&&x.isBone&&/Pelvis|Hips|bip[_\s]?\d*_?\d*$/i.test(x.name)&&(p=x)});for(let x=0;x<s.getClip().duration;x+=.2){s.time=x,t.mixer.update(0),t.inner.updateMatrixWorld(!0);let m=p?p.getWorldPosition(new b).y:0;m<f&&(f=m,r=x)}s.time=r,s.paused=!0,t.acts.andar.stop()}t.mixer.update(0),t.inner.updateMatrixWorld(!0);let o={};t.inner.traverse(f=>{let p=f.isBone&&/bip[_\s]?([LR])[_\s]?(Thigh|Calf)/i.exec(f.name);p&&!o[p[1]+p[2]]&&(o[p[1]+p[2]]=f)});let a=null;t.inner.traverse(f=>{!a&&f.isBone&&/Pelvis/i.test(f.name)&&(a=f)});let l=o.LThigh?o.LThigh.getWorldPosition(new b).y:e.alt*.45,c=null;t.inner.traverse(f=>{!c&&/^bip[_\s]?Head\d*_\d+$/i.test(f.name)&&(c=f)}),c||t.inner.traverse(f=>{!c&&f.isBone&&/head/i.test(f.name)&&!/nub|top|end/i.test(f.name)&&(c=f)}),c&&c.scale.setScalar(.001);let u=h0(i.foto,i.nome);it.add(u);let h=document.createElement("div");h.className="morador";let d=document.createElement("span");return d.textContent="@"+String(i.nome||i.arroba||"").slice(0,18),h.append(d),{holder:n,pe:t,ossos:Pf(t.inner),pernas:o,osCab:c,cab:u,rot:h,yQ:l,alt:e.alt,tchau:0}}function QS(i){let e=0;for(let t of String(i))e=e*31+t.charCodeAt(0)|0;return e}function bu(i,e,t=1){let n=new qn(new On({map:ai(),color:11901558,transparent:!0,opacity:.6*t,depthWrite:!1}));n.position.copy(e),n.position.y+=.3+Math.random()*.5,n.position.x+=(Math.random()-.5)*1.2,n.position.z+=(Math.random()-.5)*1.2;let s=1+Math.random();n.scale.setScalar(s),it.add(n),i.poeiras.push({m:n,t:0,s0:s,vida:2+Math.random()*1.2})}function eE(i){let e=new vt;e.position.copy(i);let t=new ye(new wi(1.9,9,32,1,!0),new St({color:16773572,transparent:!0,opacity:0,blending:Hn,depthWrite:!1,side:Wt}));t.position.y=4.5,e.add(t);let n=new ye(new ri(2,32),new St({color:16773572,transparent:!0,opacity:0,blending:Hn,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.2,e.add(n),it.add(e);let s=1,r=0;return lt(o=>{if(r+=(s-r)*Math.min(1,o*6),t.material.opacity=.22*r,n.material.opacity=.35*r,s===0&&r<.02)return it.remove(e),!1}),{some:()=>{s=0}}}function n0(){let i=_i;if(i){_i=null,v.musicaCena=null;for(let e of i.poeiras)it.remove(e.m);for(let e of i.nuvens||[])it.remove(e);i.touro&&it.remove(i.touro),i.mont&&(it.remove(i.mont.holder),it.remove(i.mont.cab),i.mont.rot.remove()),v.carregado=null,v.cenaLivre=!1,v.obj.visible=!0}}async function tE(i){let e=he=>new Promise(Y=>{let fe=0;lt(pe=>{if(fe+=pe,fe>he)return Y(),!1})}),{r:t}=yf(),n=new b(Math.sin(v.yaw),0,Math.cos(v.yaw)),s=new b(-t.z,0,t.x);n.dot(s)<0&&s.negate();let r=s;v.estado="evento",v.cenaLivre=!0,Ft("bravo",.4);let o=v.pos.clone(),a=_i={poeiras:[],nuvens:[],lento:1};v.planoEvento={cam:o.clone().addScaledVector(r,5.2).addScaledVector(t,.9).setY(o.y+1.9),olha:o.clone().addScaledVector(r,-6).setY(o.y+1.1),corte:!0};let l=a.touro=t0(),c=l.userData,u=o.clone().addScaledVector(r,-34);u.y=o.y-.16,l.position.copy(u),l.rotation.y=Math.atan2(r.x,r.z),l.visible=!1;let h=a.mont=$S(i);lt(he=>{if(_i!==a)return!1;if(c.pescocoBase&&c.pescoco.forEach((F,Z)=>F.quaternion.copy(c.pescocoBase[Z])),c.mixer.update(he*a.lento),h.pe.mixer.timeScale=a.lento,c.pescoco.length){c.pescocoBase=c.pescoco.map(Z=>Z.quaternion.clone());let F=c.chifrada;for(let Z of c.pescoco)Z.rotateX(F*.5)}l.updateMatrixWorld(!0);let Y=c.lombo?c.lombo.getWorldPosition(new b):l.position.clone().setY(1.3);h.holder.position.set(Y.x,Y.y+.32-h.yQ,Y.z),h.holder.rotation.y=l.rotation.y,h.holder.visible=l.visible,h.cab.visible=l.visible,h.pe.mixer.update(he),h.holder.updateMatrixWorld(!0);let fe=new b(Math.sin(l.rotation.y),0,Math.cos(l.rotation.y)),pe=new b(-fe.z,0,fe.x);for(let[F,Z]of[["L",-1],["R",1]]){let oe=h.pernas[F+"Thigh"],xe=h.pernas[F+"Calf"];if(!oe||!xe)continue;let se=oe.getWorldPosition(new b),me=xe.getWorldPosition(new b),_e=me.clone().sub(se),Re=pe.clone().multiplyScalar(Z*Math.sign(pe.dot(se.clone().sub(h.holder.position))||Z));ic(oe,_e,_e.clone().normalize().addScaledVector(Re,.8).normalize())}if(h.ossos){let F=performance.now()/1e3,Z=Math.abs(Math.sin(F*7))*.05,oe=h.ossos.Lupperarm.getWorldPosition(new b),xe=h.ossos.Rupperarm.getWorldPosition(new b),se=oe.clone().add(xe).multiplyScalar(.5),me=oe.clone().sub(se).setY(0).normalize(),_e=xe.clone().sub(se).setY(0).normalize(),Re=se.clone().addScaledVector(fe,.32);if(Re.y-=.28-Z,Bo([h.ossos.Lupperarm,h.ossos.Lforearm,h.ossos.Lhand],Re.clone().addScaledVector(me,.1),me),h.tchau>0){let Ge=xe.clone().addScaledVector(_e,.3+Math.sin(F*9)*.12);Ge.y+=.42,Bo([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],Ge,_e)}else Bo([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],Re.clone().addScaledVector(_e,.1),_e)}h.osCab&&(h.osCab.getWorldPosition(h.cab.position),h.cab.position.y+=.1*h.alt/1.75);let J=h.cab.position.clone();J.y+=.3,J.project(on);let N=l.visible&&J.z<1&&Math.abs(J.x)<1.1&&Math.abs(J.y)<1.1;h.rot.style.display=N?"flex":"none",N&&(h.rot.style.transform=`translate(${Math.round((J.x*.5+.5)*wn)}px, ${Math.round((-J.y*.5+.5)*kn)}px) translate(-50%, -100%)`);for(let F=a.poeiras.length-1;F>=0;F--){let Z=a.poeiras[F];Z.t+=he*a.lento;let oe=Z.t/Z.vida;Z.m.scale.setScalar(Z.s0*(1+oe*3)),Z.m.material.opacity=.6*(1-oe),Z.m.position.y+=he*.4,oe>=1&&(it.remove(Z.m),a.poeiras.splice(F,1))}});let d=(he,Y,fe,pe)=>new Promise(J=>{let N=he.distanceTo(Y),F=Y.clone().sub(he).normalize();l.rotation.y=Math.atan2(F.x,F.z);let Z=0,oe=0;lt(xe=>{if(_i!==a||(Z=Math.min(N,Z+fe*xe*a.lento),l.position.copy(he).addScaledVector(F,Z),oe+=xe,oe>.06&&(oe=0,bu(a,l.position,1)),pe&&pe(Z/N),Z>=N))return J(),!1})});v.musicaCena="tensao",Jt("passos",.5),Jt("passos",.5);let f=v.yaw,p=Math.atan2(-r.x+t.x*.6,-r.z+t.z*.6);lt(he=>{if(_i!==a||(v.yaw=qs(v.yaw,p,Math.min(1,he*4)),Math.abs(v.yaw-p)<.02))return!1});let x=!0;(async()=>{for(;x&&_i===a;){for(let he=0;he<3;he++)bu(a,u,1.3);await e(.12)}})(),await e(2.6),Jt("passos",.7),await ti(i.resposta,i.audio),l.visible=!0,v.musicaCena="acao",Jt("touroBravo",1),Jt("passos",1);let m=o.clone().addScaledVector(r,-1.9);m.y=u.y;let g=u.clone().addScaledVector(r,5.5);setTimeout(()=>{x=!1},900);let M=v.planoEvento,T={cam:new b,olha:new b,corte:!0},S=!0;lt(()=>{if(!S||_i!==a)return!1;T.cam.copy(l.position).addScaledVector(r,4.2).addScaledVector(t,1.6),T.cam.y=l.position.y+1.9,T.olha.copy(h.cab.position),T.olha.y-=.35,T.corte=!0,v.planoEvento=T}),await d(u,g,7),c.parado&&(c.parado.reset().play(),c.parado.crossFadeFrom(c.corre,.3,!1));let C=eE(l.position);Jt("mugido",.9),await e(3),C.some(),S=!1,M.corte=!0,v.planoEvento=M;{let he=Math.atan2(r.x,r.z);lt(Y=>{if(_i!==a||(v.yaw=qs(v.yaw,he,Math.min(1,Y*6)),Math.abs(v.yaw-he)<.02))return!1})}c.parado&&(c.corre.reset().play(),c.corre.crossFadeFrom(c.parado,.2,!1)),Jt("touroBravo",1),Jt("passos",1),setTimeout(()=>Jt("passos",1),1400),await d(g,m,11,he=>{c.chifrada=he>.9?-(he-.9)*10:0}),Jt("mugido",.8),Do();let R=performance.now(),_=Jt("grito",1.1);Jt("subindo",.9);let w=0;lt(he=>{if(w+=he,c.chifrada=w<.18?-1+w/.18*2.2:Math.max(0,1.2-(w-.18)*3),w>.8)return c.chifrada=0,!1}),Ft(v.acts.debatendo?"debatendo":"flutuar",.1);let V=new b(0,.95,0),O=o.clone();O.y=o.y+.95,await new Promise(he=>{let Y=0;lt(fe=>{Y+=fe;let pe=O.clone().addScaledVector(r,Y*2.2);pe.y+=Y*13-Y*Y*1.5;let J=new mt().setFromAxisAngle(new b(0,1,0),v.yaw).multiply(new mt().setFromAxisAngle(new b(1,0,0),-Y*5));if(v.carregado={pos:pe.sub(V.clone().applyQuaternion(J)),quat:J},Y>1.3)return he(),!1})}),c.corre.timeScale=.9;let k=o.clone();k.y=380;let B=k.clone().addScaledVector(r,4.6).addScaledVector(t,.6);B.y-=.4,v.planoEvento={cam:B,olha:k.clone().setY(k.y+1.7),corte:!0};let q=new On({map:ai(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1});for(let he=0;he<14;he++){let Y=new qn(q);Y.position.copy(k).addScaledVector(r,-18-Math.random()*14).addScaledVector(t,(Math.random()-.5)*40),Y.position.y+=(Math.random()-.3)*30,Y.scale.set(9+Math.random()*8,4+Math.random()*3,1),it.add(Y),a.nuvens.push(Y)}let y=!0,W=0;lt(he=>{if(!y||_i!==a)return!1;W+=he;for(let pe of a.nuvens)pe.position.y-=he*7,pe.position.y<k.y-20&&(pe.position.y+=45);let Y=new mt().setFromAxisAngle(new b(0,1,0),Math.atan2(-r.x,-r.z)+Math.sin(W*1.3)*.5).multiply(new mt().setFromAxisAngle(new b(0,0,1),Math.sin(W*2.1)*.35)),fe=k.clone();fe.y+=1+Math.sin(W*2.5)*.15,v.carregado={pos:fe.sub(V.clone().applyQuaternion(Y)),quat:Y}}),await Promise.race([_,e(3.2)]),await e(.15),await ti(i.resposta2||"Pra que fazer isso?! Eu n\xE3o posso pegar atestado, sou pai de fam\xEDlia!",i.audio2),y=!1,Jt("caindo",1),await new Promise(he=>{let Y=0;lt(fe=>{Y+=fe;for(let N of a.nuvens)N.position.y+=fe*(8+Y*14);let pe=new mt().setFromAxisAngle(new b(0,1,0),Math.atan2(-r.x,-r.z)).multiply(new mt().setFromAxisAngle(new b(1,0,0),Math.PI/2*Math.min(1,Y))),J=k.clone();if(J.y+=1-Y*Y*3,v.carregado={pos:J.sub(V.clone().applyQuaternion(pe)),quat:pe},Y>1.3)return he(),!1})});for(let he of a.nuvens)it.remove(he);a.nuvens=[],v.planoEvento={cam:o.clone().addScaledVector(r,5.6).addScaledVector(t,.9).setY(o.y+2.1),olha:o.clone().addScaledVector(r,-2).setY(o.y+.7),corte:!0};let X=o.clone().addScaledVector(r,-7).addScaledVector(t,-2.6);X.y=u.y;let z=o.clone().addScaledVector(r,30).addScaledVector(t,-2.6);z.y=u.y,c.corre.timeScale=2.1,l.position.copy(X),h.tchau=1,Jt("bizarro",.8),d(X,z,6.5).then(()=>{_i===a&&(l.visible=!1)});let ce=o.clone().addScaledVector(r,.6);ce.y=o.y+.2;let L=Math.atan2(r.x,r.z),j=new mt().setFromAxisAngle(new b(0,1,0),L).multiply(new mt().setFromAxisAngle(new b(1,0,0),Math.PI/2));Ft("flutuar",.1),await new Promise(he=>{let Y=0;lt(fe=>{Y+=fe;let pe=Math.min(1,Y/.9),J=ce.clone();if(J.y+=(1-pe*pe)*14,v.carregado={pos:J.sub(V.clone().applyQuaternion(j)),quat:j},pe>=1)return he(),!1})}),Pr("caindo",.1),Jt("impacto",1.2);for(let he=0;he<14;he++)bu(a,ce,.9);v.yaw=L,v.pos.copy(ce).setY(o.y);let K={pos:ce.clone().sub(V.clone().applyQuaternion(j)),quat:j.clone()};v.carregado=K;let I=v.acts.flutuar;I&&(I.time=.35,I.timeScale=0),await e(.8),i.audio3&&(Zg(i.audio3),await e(2.2)),await e(.4);{let he=v.acts.levantando,Y=new mt().setFromAxisAngle(new b(0,1,0),L),fe=v.pos.clone();he&&(he.timeScale=0,he.time=0,Ft("levantando",.5)),await new Promise(pe=>{let J=0;lt(N=>{J+=N;let F=Ii(Math.min(1,J/.5));if(v.carregado={pos:K.pos.clone().lerp(fe,F),quat:K.quat.clone().slerp(Y,F)},F>=1)return pe(),!1})}),v.carregado=null,I&&(I.timeScale=1)}if(v.acts.levantando){v.acts.levantando.timeScale=.75;let he=v.acts.levantando,Y=he.getClip().duration;await new Promise(fe=>{let pe=0;lt(J=>{if(pe+=J,he.time>=Y-.3||pe>16)return fe(),!1})})}else await e(2);Ft("bravo",.3),await e(.4),i.resposta3&&(Li.textContent="",await ti(i.resposta3,i.audio4)),await e(.8),n0(),v.planoEvento=null,zu()}var Ys=50,wg=[16726876,16760878,3654655,8118346,11824127,16742959,16740039,3073732,16773194,4881407],i0=new un(1,20,14),nE=(()=>{let i=new wi(.16,.22,8);return i.rotateX(Math.PI),i.translate(0,-1.06,0),Er([i0.toNonIndexed(),i.toNonIndexed()])})(),je={lista:[],malha:null,linhas:null,voo:!1,alvoN:0,nuvens:[]};je.malha=new Bn(nE||i0,new yt({roughness:.22,metalness:.05,transparent:!0,opacity:.9,emissive:16777215,emissiveIntensity:.06}),Ys);je.malha.instanceMatrix.setUsage(Ua);je.malha.count=0;je.malha.frustumCulled=!1;je.malha.renderOrder=2;for(let i=0;i<Ys;i++)je.malha.setColorAt(i,new ze(16777215));it.add(je.malha);{let i=new jt;i.setAttribute("position",new en(new Float32Array(Ys*2*3+6),3)),je.linhas=new ur(i,new Fs({color:16052714,transparent:!0,opacity:.75})),je.linhas.frustumCulled=!1,it.add(je.linhas)}var wf=()=>zo||Zt.modoTeste,s0=i=>Math.max(.062,Math.min(.15,.15*Math.pow(8/(8+i),.35))),Zd=new Map;function iE(i){if(Zd.has(i))return Zd.get(i);let e=Math.PI*(3-Math.sqrt(5)),t=[];for(let n=0;n<i;n++){let s=(n+.5)/i,r=1-2*s,o=Math.sqrt(Math.max(0,1-r*r)),a=n*e,l=Math.cbrt(n*.618034%1*.85+.15);t.push(new b(Math.cos(a)*o*l,r*l*1.05,Math.sin(a)*o*l))}return Zd.set(i,t),t}function uf(i=!0){let e=new ze(wg[(je.lista.length*7+Math.floor(Math.random()*3))%wg.length]),t={cor:e,s:i?0:1,fase:Math.random()*6.28,rel:null,vel:new b,pos:new b};return je.malha.setColorAt(je.lista.length,e),je.malha.instanceColor.needsUpdate=!0,je.lista.push(t),i&&wf()&&cE(),t}function nc(i=!1){let e=je.lista.pop();e&&(i&&(aE(e.pos,e.cor,s0(je.lista.length+1)),wf()&&lE()),je.malha.count=je.lista.length)}var wu=null;function Tf(i,e){i=Math.max(0,Math.min(Ys,i|0)),je.alvoN=i;try{Zt.modoTeste||(localStorage.setItem("tioBaloes",String(i)),localStorage.setItem("tioBaloesT",String(Date.now())))}catch{}if(je.voo){qa(i);return}if(clearTimeout(wu),!e){for(;je.lista.length>i;)nc();for(;je.lista.length<i;)uf(!1);qa(i);return}for(;je.lista.length>i;)nc();qa(je.lista.length);let t=()=>{if(!(je.voo||je.lista.length>=je.alvoN)){if(!sE()){wu=setTimeout(t,200);return}uf(!0),qa(je.lista.length),wu=setTimeout(t,je.alvoN-je.lista.length>20?90:180)}};t()}var sE=()=>!je.voo&&v.estado!=="evento"&&Cn.style.display!=="block",r0=()=>!je.voo&&je.lista.length<je.alvoN;async function rE(){let i=performance.now();for(;r0()&&performance.now()-i<6e3;)await new Promise(e=>setTimeout(e,100))}function qa(i){let e=document.getElementById("cont-baloes");e&&(e.textContent=`\u{1F388} ${i}/${Ys}`);let t=document.getElementById("barra-baloes");t&&(t.style.width=100*i/Ys+"%")}var Gs=new b,Tg=new b,Ro=new b,Ar=new b,mu=new b,Co=new b,Ag=new b,Rg=new ot,Cg=new mt,Ig=new b,Pg=new Xn,Kd=!1;function oE(i){if(Zt.jogo){je.malha&&(je.malha.visible=!1),je.linhas&&(je.linhas.visible=!1);return}let e=je.lista.length,t=e>0&&v.obj&&v.obj.visible&&(je.voo||v.estado!=="evento");if(je.malha.visible=t,je.linhas.visible=t,!t){for(let l of je.lista)l.rel=null;Kd=!1;return}Ar.set(0,0,1).applyQuaternion(v.obj.quaternion),Ar.y=0,Ar.lengthSq()<1e-4&&Ar.set(0,0,1),Ar.normalize(),(v.peito||v.obj).getWorldPosition(Gs),Gs.addScaledVector(Ar,-.17),Kd&&i>0?(Ro.subVectors(Gs,Tg).divideScalar(i),Ro.y=0,Ro.length()>6&&Ro.setLength(6)):Ro.set(0,0,0),Tg.copy(Gs),Kd=!0,mu.set(-1,0,0).applyQuaternion(on.quaternion),mu.y=0,mu.normalize();let n=s0(e),s=n*1.2*Math.cbrt(e)+n,r=je.voo?0:.15+s*.2,o=performance.now()/1e3,a=je.linhas.geometry.attributes.position.array;for(let l=0;l<e;l++){let c=je.lista[l],u=iE(e)[l];c.s<1&&(c.s=Math.min(1,c.s+i*3.2));let h=c.s<1?1-Math.pow(1-c.s,3)*(1-.25*Math.sin(c.s*9)):1;Co.set(u.x*s,.75+s*1.05+u.y*s,u.z*s).addScaledVector(Ar,-.18).addScaledVector(mu,r).addScaledVector(Ro,-.06),Co.x+=Math.sin(o*.9+c.fase)*n*.25,Co.y+=Math.sin(o*1.3+c.fase*1.7)*n*.2,Co.z+=Math.cos(o*.8+c.fase)*n*.25,c.rel||(c.rel=c.s<1?new b(0,0,0):Co.clone()),Ag.copy(Co).sub(c.rel).multiplyScalar(18*i),c.vel.add(Ag),c.vel.multiplyScalar(Math.exp(-i*5)),c.rel.addScaledVector(c.vel,i*3),c.pos.copy(Gs).add(c.rel),Pg.set(0,0,Math.sin(o+c.fase)*.1),Cg.setFromEuler(Pg),Ig.set(n*h,n*1.18*h,n*h),Rg.compose(c.pos,Cg,Ig),je.malha.setMatrixAt(l,Rg);let d=l*6;a[d]=Gs.x,a[d+1]=Gs.y,a[d+2]=Gs.z,a[d+3]=c.pos.x,a[d+4]=c.pos.y-n*1.25*h,a[d+5]=c.pos.z}je.malha.count=e,je.malha.instanceMatrix.needsUpdate=!0,je.linhas.geometry.setDrawRange(0,e*2),je.linhas.geometry.attributes.position.needsUpdate=!0}function aE(i,e,t){let n=new St({color:e,transparent:!0,opacity:1,side:Wt}),s=[],r=new fn(t*.35,t*.22);for(let a=0;a<7;a++){let l=new ye(r,n);l.position.copy(i),it.add(l),s.push({m:l,v:new b((Math.random()-.5)*5,Math.random()*3,(Math.random()-.5)*5),w:Math.random()*12})}let o=0;lt(a=>{o+=a;for(let l of s)l.v.y-=9*a,l.m.position.addScaledVector(l.v,a),l.m.rotation.x+=l.w*a,l.m.rotation.y+=l.w*.7*a;if(n.opacity=Math.max(0,1-o/.6),o>.6){for(let l of s)it.remove(l.m);return r.dispose(),n.dispose(),!1}})}function Af(){if(We=We||new(window.AudioContext||window.webkitAudioContext),We.state!=="running")try{We.resume()}catch{}return We.state==="running"?We:null}var Lg=0;function cE(){let i=Af();if(!i)return;let e=Math.max(i.currentTime,Lg);Lg=e+.05;try{let n=i.createBuffer(1,i.sampleRate*.42,i.sampleRate),s=n.getChannelData(0),r=0;for(let m=0;m<s.length;m++)r=r*.6+(Math.random()*2-1)*.4,s[m]=r;let o=i.createBufferSource();o.buffer=n;let a=i.createBiquadFilter();a.type="bandpass",a.Q.value=2.2;let l=380+Math.random()*120;a.frequency.setValueAtTime(l,e),a.frequency.exponentialRampToValueAtTime(l*3.6,e+.42);let c=i.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(.55,e+.08),c.gain.setValueAtTime(.55,e+.42*.7),c.gain.exponentialRampToValueAtTime(1e-4,e+.42),o.connect(a),a.connect(c),c.connect(li()),o.start(e);let u=i.createOscillator();u.type="triangle";let h=e+.42*.78,d=700+Math.random()*300;u.frequency.setValueAtTime(d,h),u.frequency.linearRampToValueAtTime(d*1.5,h+.09);let f=i.createOscillator();f.frequency.value=38;let p=i.createGain();p.gain.value=60,f.connect(p),p.connect(u.frequency);let x=i.createGain();x.gain.setValueAtTime(1e-4,h),x.gain.exponentialRampToValueAtTime(.16,h+.02),x.gain.exponentialRampToValueAtTime(1e-4,h+.11),u.connect(x),x.connect(li()),u.start(h),f.start(h),u.stop(h+.13),f.stop(h+.13)}catch{}}function lE(i=1){let e=Af();if(!e)return;let t=e.currentTime;try{let s=e.createBuffer(1,e.sampleRate*.09,e.sampleRate),r=s.getChannelData(0);for(let h=0;h<r.length;h++)r[h]=(Math.random()*2-1)*Math.pow(1-h/r.length,6);let o=e.createBufferSource();o.buffer=s,o.playbackRate.value=.85+Math.random()*.4;let a=e.createBiquadFilter();a.type="highpass",a.frequency.value=700;let l=e.createGain();l.gain.value=1.3*i,o.connect(a),a.connect(l),l.connect(li()),o.start(t);let c=e.createOscillator();c.type="sine",c.frequency.setValueAtTime(260+Math.random()*80,t),c.frequency.exponentialRampToValueAtTime(70,t+.07);let u=e.createGain();u.gain.setValueAtTime(.9*i,t),u.gain.exponentialRampToValueAtTime(.001,t+.09),c.connect(u),u.connect(li()),c.start(t),c.stop(t+.1)}catch{}}var $t={el:null,v:0,alvo:0,vel:1};function Ya(i,e=.8){$t.el||($t.el=new Audio("sons/vento.mp3"),$t.el.loop=!0,$t.el.volume=0),$t.alvo=wf()?i:0,$t.vel=1/Math.max(.1,e),$t.alvo>0&&$t.el.paused&&$t.el.play().catch(()=>{})}setInterval(()=>{if(!$t.el)return;let i=$t.alvo-$t.v,e=.05*$t.vel;$t.v+=Math.abs(i)<e?i:Math.sign(i)*e,$t.el.volume=Math.max(0,Math.min(1,$t.v)),$t.v<=.001&&$t.alvo===0&&!$t.el.paused&&$t.el.pause()},50);async function uE(i){let e=X=>new Promise(z=>{let ce=0;lt(L=>{if(ce+=L,ce>X)return z(),!1})});for(je.voo=!0,clearTimeout(wu);je.lista.length<Ys;)uf(!1);v.estado="evento",v.cenaLivre=!0,v.balaoCanto=!0,Ft("bravo",.3);let t=v.pos.clone(),n=new b(Math.sin(v.yaw),0,Math.cos(v.yaw)),s=new b(-n.z,0,n.x),r=new b(0,.95,0),o=(X,z=0,ce=0)=>new mt().setFromAxisAngle(new b(0,1,0),X).multiply(new mt().setFromEuler(new Xn(z,0,ce))),a=v.yaw;v.planoEvento={cam:t.clone().addScaledVector(n,6).addScaledVector(s,1.2).setY(t.y+1.4),olha:t.clone().setY(t.y+2.4),corte:!0,ceu:!0},v.musicaCena="voo",Ya(.7,1),await new Promise(X=>{let z=0;lt(ce=>{z+=ce;let L=z>1.6?Math.max(0,Math.sin((z-1.6)*5))*Math.min(.18,(z-1.6)*.08):0,j=o(a,0,Math.sin(z*6)*.04*Math.min(1,z));if(v.carregado={pos:t.clone().add(r).setY(t.y+r.y+L).sub(r.clone().applyQuaternion(j)),quat:j},z>4)return X(),!1})}),Ft(v.acts.debatendo?"debatendo":"flutuar",.25),Jt("subindo",.9),Ya(.35,2);let l=t.clone().add(r),c=yf(),u=t.clone().addScaledVector(n.dot(c.f)>=0?c.f:c.f.clone().negate(),7.5).addScaledVector(c.r,-1.8);Ru(u);let h=new On({map:ai(),color:16777215,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}),d=je.nuvens=[],f=l.clone().addScaledVector(n,2).setY(l.y+25);for(let X=0;X<16;X++){let z=new qn(h);z.position.copy(f).addScaledVector(n,(Math.random()-.3)*60).addScaledVector(s,(Math.random()-.5)*60),z.position.y+=6+Math.random()*14,z.scale.set(9+Math.random()*8,4+Math.random()*3,1),it.add(z),d.push(z)}let p=l.clone(),x=a;await new Promise(X=>{let z=0;lt(ce=>{z+=ce;let L=Math.min(1,z/3.8);p=l.clone(),p.y+=L*L*25,p.addScaledVector(n,L*L*2);let j=o(x,0,Math.sin(z*4)*.12);if(v.carregado={pos:p.clone().sub(r.clone().applyQuaternion(j)),quat:j},v.planoEvento={cam:u.clone().setY(t.y+1.4+L*L*21),olha:p.clone().setY(p.y+1.2),corte:!0},L>=1)return X(),!1})});let m=p.clone(),g=!0,M=0,T=p.clone(),S=null,C=X=>{let z=m.clone().addScaledVector(n,X*2.4).addScaledVector(s,Math.sin(X*.45)*7);return z.y+=Math.min(1,X/4)*4+Math.sin(X*.9)*.8,z};lt(X=>{if(!g)return!1;M+=X;let z=C(M),ce=C(M+.2),L=ce.clone().sub(z);L.y=0,L.normalize(),T.copy(z);let j=s.clone().multiplyScalar(Math.cos(M*.45)>=0?-1:1),K=z.clone().addScaledVector(L,4.8).addScaledVector(j,1.4);K.y+=.55,S=S?S.lerp(K,Math.min(1,X*3)):K.clone();let I=S.clone().sub(z);x=qs(x,Math.atan2(I.x,I.z),Math.min(1,X*4));let he=o(x,Math.sin(M*2.2)*.1,Math.sin(M*3.1)*.18);v.carregado={pos:z.clone().sub(r.clone().applyQuaternion(he)),quat:he},v.planoEvento={cam:S.clone(),olha:z.clone().setY(z.y+.75),corte:!0,ceu:!0}}),await e(.6),await ti(i.resposta||"Me desce daqui, pessoal! Pra que tanto bal\xE3o?!",i.audio),await e(.4);let R=.2;for(;je.lista.length>1;)nc(!0),await e(R),R=Math.max(.035,R*.93);await e(.35),g=!1;let _=T.clone(),w=o(x);v.carregado={pos:_.clone().sub(r.clone().applyQuaternion(w)),quat:w};let V=new b(Math.sin(x),0,Math.cos(x));v.planoEvento={cam:_.clone().addScaledVector(V,2.4).setY(_.y+.75),olha:_.clone().setY(_.y+.65),corte:!0,ceu:!0},await e(.5),nc(!0),v.musicaCena="silencio",Ya(.08,.3),Ft(v.acts.flutuar?"flutuar":"bravo",.25);let O=!0;lt(X=>{if(!O)return!1;let z=performance.now()/1e3,ce=_.clone();ce.y+=Math.sin(z*2.2)*.06;let L=o(x,0,Math.sin(z*1.7)*.05);v.carregado={pos:ce.sub(r.clone().applyQuaternion(L)),quat:L}}),await e(1),await ti(i.ultimas||"Ferrou.",i.audioUltimas),await e(.35),O=!1,Ya(0,.2),Jt("grito",1.1),Jt("caindo",1),Ft(v.acts.debatendo?"debatendo":"flutuar",.1),await new Promise(X=>{let z=0;lt(ce=>{z+=ce;for(let K of d)K.position.y+=ce*(8+z*16);let L=o(x,Math.PI/2*Math.min(1,z*1.2)),j=_.clone();if(j.y-=z*z*7,v.carregado={pos:j.sub(r.clone().applyQuaternion(L)),quat:L},v.planoEvento={cam:_.clone().addScaledVector(V,2.6).setY(_.y+1.2),olha:_.clone().setY(_.y-z*z*6),corte:!0,ceu:!0},z>1.1)return X(),!1})});for(let X of d)it.remove(X);h.dispose();let k=t.clone().addScaledVector(n,.6);k.y=t.y+.2;let B=Math.atan2(n.x,n.z),q=o(B,Math.PI/2);v.planoEvento={cam:t.clone().addScaledVector(n,5.6).addScaledVector(s,.9).setY(t.y+2.1),olha:t.clone().addScaledVector(n,-2).setY(t.y+.7),corte:!0,ceu:!0},Ft("flutuar",.1),await new Promise(X=>{let z=0;lt(ce=>{z+=ce;let L=Math.min(1,z/.8),j=k.clone();if(j.y+=(1-L*L)*14,v.carregado={pos:j.sub(r.clone().applyQuaternion(q)),quat:q},L>=1)return X(),!1})}),Pr("caindo",.1),Jt("impacto",1.2),e0(k.clone().setY(t.y),22),v.yaw=B,v.pos.copy(k).setY(t.y);let y={pos:k.clone().sub(r.clone().applyQuaternion(q)),quat:q.clone()};v.carregado=y;let W=v.acts.flutuar;W&&(W.time=.35,W.timeScale=0),await e(.9),i.audio3&&(Zg(i.audio3),await e(2.2)),await e(.3);{let X=v.acts.levantando,z=o(B),ce=v.pos.clone();X&&(X.timeScale=0,X.time=0,Ft("levantando",.5)),await new Promise(L=>{let j=0;lt(K=>{j+=K;let I=Ii(Math.min(1,j/.5));if(v.carregado={pos:y.pos.clone().lerp(ce,I),quat:y.quat.clone().slerp(z,I)},I>=1)return L(),!1})}),v.carregado=null,W&&(W.timeScale=1)}if(v.acts.levantando){v.acts.levantando.timeScale=.8;let X=v.acts.levantando,z=X.getClip().duration;await new Promise(ce=>{let L=0;lt(j=>{if(L+=j,X.time>=z-.3||L>14)return ce(),!1})})}else await e(2);Ft("bravo",.3),v.balaoCanto=!1,await e(.4),i.resposta2&&(Li.textContent="",await ti(i.resposta2,i.audio2)),await e(.6),Rf()}function Rf(){for(Ya(0,.3),(v.musicaCena==="voo"||v.musicaCena==="silencio")&&(v.musicaCena=null);je.lista.length;)nc();for(let e of je.nuvens||[])it.remove(e);je.nuvens=[],je.voo=!1,je.alvoN=0,qa(0);try{Zt.modoTeste||localStorage.setItem("tioBaloes","0")}catch{}v.carregado=null,v.cenaLivre=!1,v.balaoCanto=!1,v.obj.visible=!0;let i=v.acts.flutuar;i&&(i.timeScale=1),window.__sock&&window.__sock.connected&&window.__sock.emit("vooFim"),zu()}var Vn=null,$a=!1;function o0(i,e){v.obj.updateMatrixWorld(!0);let t=new b(0,0,1).transformDirection(v.obj.matrixWorld);t.y=0,t.normalize();let n=new b(-t.z,0,t.x),s=e-i.y,r=Math.max(.1,s*.5),o=new yt({color:16110187,roughness:.65}),a=[],l=(c,u,h)=>{let d=new ye(new un(c,18,14),o);return d.position.copy(u),h&&d.scale.copy(h),d.lookAt(u.clone().add(t)),it.add(d),a.push(d),d};l(r*1.02,new b(i.x,e-r*.45,i.z).addScaledVector(t,-r*.8),new b(1.2,.9,1)),l(r*1,new b(i.x,i.y-r*.3,i.z).addScaledVector(t,-r*1.25),new b(1.25,1.8,.6));for(let c of[-1,1])l(r*.42,new b(i.x,i.y-r*.05,i.z).addScaledVector(n,c*r*1.2).addScaledVector(t,-r*.6),new b(1,2,1));l(r*.42,new b(i.x,e+r*.02,i.z).addScaledVector(t,r*.1),new b(1.7,.45,.6));for(let c of a)v.cabeca.attach(c);return a}function hE(){if(!Vn)return;let i=Vn.pecas.filter(n=>n.userData.peruca);for(let n of i)n.parent&&n.parent.remove(n),n.geometry.dispose();v.obj.updateMatrixWorld(!0);let e=v.cabeca.getWorldPosition(new b),t=o0(e,e.y+Vn.alturaCabeca);for(let n of t)n.userData.peruca=!0,n.visible=!1;Vn.pecas=Vn.pecas.filter(n=>!n.userData.peruca).concat(t)}function Cf(){if(Vn)return Vn;let i=v.malhas[0];if(!i||!i.material.map)return null;let e=i.material.map.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let g=0;g<r.length;g+=4){let M=r[g],T=r[g+1],S=r[g+2];if(S>M+18&&S>=T+6){let C=Math.min(1.25,Math.max(.35,(M+T+S)/3/70));r[g]=Math.min(255,245*C),r[g+1]=Math.min(255,75*C),r[g+2]=Math.min(255,165*C)}}n.putImageData(s,0,0);let o=new yn(t);o.colorSpace=i.material.map.colorSpace,o.flipY=i.material.map.flipY,o.needsUpdate=!0,v.obj.updateMatrixWorld(!0);let a=null;v.obj.traverse(g=>{!a&&g.isBone&&/Hips$/.test(g.name)&&(a=g)});let l=v.cabeca.getWorldPosition(new b),c=a.getWorldPosition(new b),u=new b,h=l.y+.2,d=.2;for(let g of v.malhas){let M=g.geometry.attributes.position;for(let T=0;T<M.count;T+=3){u.fromBufferAttribute(M,T),g.applyBoneTransform(T,u),u.applyMatrix4(g.matrixWorld),Math.hypot(u.x-l.x,u.z-l.z)<.13&&u.y>l.y&&(h=Math.max(h,u.y));let C=Math.hypot(u.x-c.x,u.z-c.z);Math.abs(u.y-(c.y+.02))<.05&&C<.3&&(d=Math.max(d,C))}}let f=o0(l,h),p={rt:d*1.08,rb:d*1.9,h:.58,rad:28,seg:6},x=new ye(new Kt(p.rt,p.rb,p.h,p.rad,p.seg,!0),new yt({color:16732067,roughness:.45,metalness:.15,side:Wt}));x.position.copy(c),x.position.y-=.22,it.add(x),a.attach(x),x.userData.sr=p;let m=g=>{let M=null;return v.obj.traverse(T=>{!M&&T.isBone&&g.test(T.name)&&(M=T)}),M};x.userData.pernas=[m(/LeftLeg$/),m(/LeftFoot$/),m(/RightLeg$/),m(/RightFoot$/)].filter(Boolean),lt(()=>{x.visible&&fE(x)});for(let g of f)g.userData.peruca=!0;Vn={rosa:o,azul:i.material.map,pecas:[...f,x],alturaCabeca:h-l.y};for(let g of Vn.pecas)g.visible=!1;return Vn}var dE=new b;function fE(i){let{rt:e,rb:t,h:n,rad:s,seg:r}=i.userData.sr,o=i.geometry.attributes.position;i.updateMatrixWorld(!0);let a=i.userData.pernas.map(u=>i.worldToLocal(u.getWorldPosition(dE.clone()))),l=Math.hypot(n,t-e),c=Math.atan2(t-e,n);for(let u=0;u<=s;u++){let h=u/s*Math.PI*2,d=Math.sin(h),f=Math.cos(h),p=c;for(let x of a){let m=Math.hypot(x.x,x.z);if(m<1e-4)continue;let g=(x.x*d+x.z*f)/m,M=Math.min(1,Math.max(0,(g-.55)/.35));if(M<=0)continue;let T=m-e,S=n/2-x.y;if(S<-.05||Math.hypot(T,S)>l*1.35)continue;let C=Math.atan2(T,Math.max(S,.01))+.22;C>c&&(p=Math.max(p,c+(Math.min(C,2.2)-c)*M))}for(let x=0;x<=r;x++){let m=x/r,g=x*(s+1)+u,M=e+Math.sin(p)*l*m;o.setXYZ(g,M*d,n/2-Math.cos(p)*l*m,M*f)}}o.needsUpdate=!0,i.geometry.computeVertexNormals()}var gu=null;function Du(i,e){if(!gu){let t=new vt,n=new ye(new Kt(.18,1.25,7,32,1,!0),new St({color:16774084,transparent:!0,opacity:0,blending:Hn,depthWrite:!1,side:Wt,fog:!1}));n.position.y=3.5,t.add(n);let s=new ye(new ri(1.25,32),new St({color:16774084,transparent:!0,opacity:0,blending:Hn,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.03,t.add(s);let r=new pr(16773580,0,12,.32,.45,1);r.position.set(0,7,0),t.add(r),t.add(r.target),it.add(t),gu={g:t,cone:n,chao:s,luz:r,k:0,alvo:0},lt(o=>{let a=gu;a.k+=(a.alvo-a.k)*Math.min(1,o*6),a.cone.material.opacity=.28*a.k,a.chao.material.opacity=.35*a.k,a.luz.intensity=60*a.k,a.g.visible=a.k>.01,Dn.toneMappingExposure=1.12-.5*a.k,v.obj&&a.g.position.set(v.pos.x,v.pos.y-.16,v.pos.z)})}gu.alvo=i?1:0}function hf(i){let e=Cf();if(e){for(let t of v.malhas)t.material.map=i?e.rosa:e.azul,t.material.needsUpdate=!0;for(let t of e.pecas)t.visible=i}}function pE(){$a=!1;try{hf(!1),Du(!1)}catch{}Pr("survive",.3),Pr("surviveIntro",.3)}async function mE(i){let e=m=>new Promise(g=>{let M=0;lt(T=>{if(M+=T,M>m)return g(),!1})}),t=(m,g,M)=>new Promise(T=>{let S=0;lt(C=>{S+=C;let R=Math.min(1,S/M);if(v.yaw=m+(g-m)*Ii(R),R>=1)return T(),!1})});v.estado="evento",v.cenaLivre=!0,Ft("bravo",.3);let n=v.yaw,s=new b(Math.sin(n),0,Math.cos(n)),r=v.pos.clone();v.planoEvento={cam:r.clone().addScaledVector(s,4.3).setY(r.y+1.6),olha:r.clone().setY(r.y+1.15),corte:!0},Cf(),Ft("bravo",.01),v.mixer.update(.5),hE(),$a=!0;let o=performance.now(),a=Jt("survive",1.1);for(await t(n,n+Math.PI,.6),hf(!0);performance.now()-o<5100;)await e(.05);Du(!0,r),await t(n+Math.PI,n+Math.PI*2,.6),v.yaw=n;let l=["cancan","silly","salsa","maraschino","salsa2"].filter(m=>v.acts[m]);for(let m=l.length-1;m>0;m--){let g=Math.floor(Math.random()*(m+1));[l[m],l[g]]=[l[g],l[m]]}l.length||l.push("danca1","danca2");let c=m=>{let g=Cu.survive;g&&g.g.gain.setTargetAtTime(g.base/1.1*m,We.currentTime,.15)};c(.85);let u=o+24e3,h=0,d=()=>{Ft(l[h++%l.length],.35)};d();let f=performance.now()+4200,p=!0;lt(()=>{if(!$a||!p)return!1;performance.now()>f&&(d(),f=performance.now()+4200)}),await e(.5),c(.45),await ti(i.resposta,i.audio),c(.85),await e(1.2),i.resposta2&&(Li.textContent="",c(.45),await ti(i.resposta2,i.audio2),c(.85)),c(1.1);let x=Math.max(u+4e3,performance.now()+6e3);for(;performance.now()<x;)await e(.1);p=!1,await e(.3),Ft("bravo",.3),await t(n,n+Math.PI,.5),hf(!1),Du(!1),await t(n+Math.PI,n+Math.PI*2,.5),v.yaw=n,Pr("survive",1),$a=!1,Ft("bravo",.3),i.resposta3&&(Li.textContent="",await e(.6),await ti(i.resposta3,i.audio4)),v.cenaLivre=!1,v.planoEvento=null,zu()}var Jd=["sons/trilha2.mp3","sons/trilha1.mp3"],$d=Math.max(0,Math.min(1,parseFloat(Pi.get("musica")??"0.35"))),qt={el:null,i:Math.random()<.5?0:1,vol:0,tocando:!1};function a0(){qt.el||(qt.el=new Audio,qt.el.preload="auto",qt.el.onended=()=>{qt.i=(qt.i+1)%Jd.length,qt.el.src=Jd[qt.i],qt.el.play().catch(()=>{qt.tocando=!1})},qt.el.src=Jd[qt.i],qt.el.volume=0),qt.el.play().then(()=>{qt.tocando=!0}).catch(()=>{qt.tocando=!1})}setInterval(()=>{if($d<=0)return;let i=sc&&zo;if(i&&!qt.tocando&&a0(),!qt.el)return;let e=!i||$a||v.musicaCena?0:v.falando||window.__gritando>performance.now()?$d*(Zt.jogo?.2:.4):$d;qt.vol+=(e-qt.vol)*.25,qt.el.volume=Math.max(0,Math.min(1,qt.vol)),v.musicaCena&&v.estado!=="evento"?(qt.foraCena=(qt.foraCena||0)+1)>30&&(v.musicaCena=null,qt.foraCena=0):qt.foraCena=0;for(let t of c0){let n=i&&v.musicaCena===t.nome;if(n&&!t.ligada&&(t.ligada=!0,t.el||(t.el=new Audio(t.url),t.el.loop=!0,t.el.volume=0),t.doComeco&&(t.el.currentTime=0),t.el.play().catch(()=>{})),!n&&t.ligada&&(t.ligada=!1),!t.el)continue;let s=n?v.falando?t.vol*t.naFala:t.vol:0;t.v+=(s-t.v)*.2,t.el.volume=Math.max(0,Math.min(1,t.v)),!n&&t.v<.01&&!t.el.paused&&t.el.pause()}},100);var c0=[{nome:"patrao",url:"sons/patrao_musica.mp3",vol:.85,naFala:.65,doComeco:!1,v:0},{nome:"tensao",url:"sons/tensao.mp3",vol:.55,naFala:.7,doComeco:!0,v:0},{nome:"acao",url:"sons/acao_touro.mp3",vol:.3,naFala:.6,doComeco:!0,v:0},{nome:"voo",url:"sons/balao_magico.mp3",vol:.55,naFala:.5,doComeco:!0,v:0}];setTimeout(()=>{let i=c0.find(e=>e.nome==="voo");i.el||(i.el=new Audio(i.url),i.el.preload="auto",i.el.loop=!0,i.el.volume=0,i.el.load()),$t.el||($t.el=new Audio("sons/vento.mp3"),$t.el.loop=!0,$t.el.volume=0,$t.el.preload="auto",$t.el.load())},8e3);document.addEventListener("pointerdown",()=>{!qt.tocando&&qt.el&&a0()});function df(){let i=v.caminhao;if(!i)return;v.caminhao=null;let{cam:e,f:t}=i,n=0,s=0;lt(r=>{n+=r,s=Math.min(12,s+r*4.5),e.position.addScaledVector(t,s*r);for(let o of e.userData.rodas)o.rotation.x+=s*r/.48;if(n>7){it.remove(e);for(let[o,a,l,c]of Bu)ws.set(o,a,l,c);return ws.commit(),!1}})}var Dg=null,Yt=[],Ir=[],Xa=null;function gE(){(!Xa||Math.hypot(v.pos.x-Xa.x,v.pos.z-Xa.z)>.25)&&(Xa={x:v.pos.x,z:v.pos.z},Ir.unshift(Xa),Ir.length>160&&Ir.pop())}function l0(i){let e=Math.hypot(v.pos.x-(Ir[0]?.x??v.pos.x),v.pos.z-(Ir[0]?.z??v.pos.z)),t={x:v.pos.x,z:v.pos.z};for(let s=0;s<Ir.length;s++){let r=Ir[s],o=Math.hypot(r.x-t.x,r.z-t.z);if(e+o>=i&&o>0){let a=(i-e)/o;return{x:t.x+(r.x-t.x)*a,z:t.z+(r.z-t.z)*a,dx:(t.x-r.x)/o,dz:(t.z-r.z)/o}}e+=o,t=r}let n=v.yaw;return{x:v.pos.x-Math.sin(n)*i,z:v.pos.z-Math.cos(n)*i,dx:Math.sin(n),dz:Math.cos(n)}}function xE(i){let e=0;for(let t of i)e=e*31+t.charCodeAt(0)>>>0;return e}function u0(i){if(!Ln||!Ln.length)return null;let e=xE(i.nome),t=new Set(Yt.map(m=>m.k)),n=(e+(i.troca||0))%Ln.length;for(let m=0;m<Ln.length&&t.has(n);m++)n=(n+1)%Ln.length;let s=Ln[n],r=ku(s),o=new vt;o.add(r.inner);let a=new ye(new ri(.42,16),new St({map:ai(),color:0,transparent:!0,opacity:.35,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.18,o.add(a);let l=gf(.44*s.alt/1.75);l.position.set(0,.22*s.alt/1.75,-.12),l.visible=!1,o.add(l),it.add(o);let c=document.createElement("div");c.className="morador";let u=document.createElement("img");u.alt="",u.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>");let h=document.createElement("span");h.textContent="@"+(i.arroba||i.nome).slice(0,18),u.onerror=()=>{u.onerror=null,u.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>")},c.append(h),document.getElementById("palco").appendChild(c);let d=h0(i.foto,i.nome);it.add(d);let f=null;r.inner.traverse(m=>{!f&&/^bip[_\s]?Head\d*_\d+$/i.test(m.name)&&(f=m)}),f||r.inner.traverse(m=>{!f&&m.isBone&&/head/i.test(m.name)&&!/nub|top|end/i.test(m.name)&&(f=m)}),f&&f.scale.setScalar(.001);let p=document.createElement("div");p.className="fala-morador",document.getElementById("palco").appendChild(p);let x=l0(8+Yt.length*1.2);return{nome:i.nome,foto:i.foto||"",arroba:i.arroba||"",troca:i.troca||0,ossos:Pf(r.inner),palma:0,k:n,obj:o,mixer:r.mixer,acts:r.acts,act:r.acts.andar,vel:(v.passo||1.5)*s.alt/1.78,pos:new b(x.x,.16,x.z),yaw:Math.atan2(x.dx,x.dz),rotulo:c,cab:d,osCab:f,fala:p,caixote:l,alt:s.alt,estado:"andar",resto:0}}function If(i,e){let t=Yt.find(o=>o.nome===i);if(!t||t.estado==="acao")return;let n=e==="danca"?"danca1":e,s=t.acts[n],r=Ou[e];if(!(!s||!r)){t.estado="acao",t.resto=r.dur,t.acaoAtual=e;for(let[o,a]of Object.entries(t.acts))o!==n&&a.isRunning()&&a.fadeOut(.35);s.reset().setEffectiveWeight(1).fadeIn(.35).play(),s.timeScale=1,t.caixote.visible=e==="sentar"}}function Nu(i,e){let t=Yt.find(n=>n.nome===i);!t||!e||(t.fala.textContent=e.length>70?e.slice(0,68)+"\u2026":e,t.fala.classList.add("mostra"),t.falaAte=performance.now()+Math.max(5e3,e.length*90))}function Gu(i,e){let t=Yt.findIndex(r=>r.nome===i);if(t<0||!Ln)return;let n=Yt[t],s=u0({nome:i,foto:n.foto,arroba:n.arroba,troca:e??n.troca+1});s&&(s.pos.copy(n.pos),s.yaw=n.yaw,n.falaAte&&(s.fala.textContent=n.fala.textContent,s.falaAte=n.falaAte),Yt[t]=s,d0(n))}function h0(i,e){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=new yn(t);s.colorSpace=Dt;let r=a=>{if(n.clearRect(0,0,256,256),n.fillStyle="#1b1b1b",n.beginPath(),n.arc(128,128,127,0,Math.PI*2),n.fill(),n.fillStyle="#f97316",n.beginPath(),n.arc(128,128,120,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(128,128,106,0,Math.PI*2),n.clip(),a){let l=Math.min(a.width,a.height);n.drawImage(a,(a.width-l)/2,(a.height-l)/2,l,l,22,22,212,212)}else n.fillStyle="#0f5132",n.fillRect(0,0,256,256),n.fillStyle="#fff",n.font="bold 120px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((e||"?")[0].toUpperCase(),128,136);n.restore(),s.needsUpdate=!0};if(r(null),i){let a=new Image;a.crossOrigin="anonymous",a.onload=()=>r(a),a.src=/^https?:/.test(i)?"foto?u="+encodeURIComponent(i):i}let o=new qn(new On({map:s,alphaTest:.5,depthTest:!0,depthWrite:!0}));return o.scale.set(.44,.44,1),o.renderOrder=1,o}function d0(i){it.remove(i.obj),i.rotulo.classList.add("sai"),setTimeout(()=>i.rotulo.remove(),600),i.fala.remove(),it.remove(i.cab),i.cab.material.map.dispose(),i.cab.material.dispose(),i.obj.traverse(e=>{e.isMesh&&(e.material.map?.dispose(),e.material.dispose())})}var Tu=null;function Vo(i){if(!Ln){Tu=i;return}let e=new Set(i.map(t=>t.nome));for(let t=Yt.length-1;t>=0;t--)e.has(Yt[t].nome)||(d0(Yt[t]),Yt.splice(t,1));for(let t of i){let n=Yt.find(s=>s.nome===t.nome);n&&(t.troca||0)!==n.troca&&Gu(t.nome,t.troca||0)}for(let t of i)if(!Yt.some(n=>n.nome===t.nome)){let n=u0(t);n&&Yt.push(n)}Yt.sort((t,n)=>i.findIndex(s=>s.nome===t.nome)-i.findIndex(s=>s.nome===n.nome))}var Ci=new b,Uu=!1;function _E(i,e){let t=[-.85,.85,-1.7,1.7,0],n=[-.425,.425,-1.275,1.275];return i<5?[2.1,t[i]]:i<9?[3.15,n[i-5]]:[4.2,0]}function Pf(i){let e={};return i.traverse(t=>{let n=t.isBone&&/bip_?([LR])_?(UpperArm|Forearm|Hand)/i.exec(t.name);n&&!e[n[1].toUpperCase()+n[2].toLowerCase()]&&(e[n[1].toUpperCase()+n[2].toLowerCase()]=t)}),e.Lupperarm&&e.Lforearm&&e.Lhand&&e.Rupperarm&&e.Rforearm&&e.Rhand?e:null}var ct={S:new b,E:new b,H:new b,T:new b,E2:new b,C:new b,q:new mt,qw:new mt,qp:new mt,a:new b,b:new b,d:new b,p:new b};function ic(i,e,t){ct.a.copy(e).normalize(),ct.b.copy(t).normalize(),ct.q.setFromUnitVectors(ct.a,ct.b),i.getWorldQuaternion(ct.qw),ct.qw.premultiply(ct.q),i.parent.getWorldQuaternion(ct.qp),i.quaternion.copy(ct.qp.invert().multiply(ct.qw)),i.updateMatrixWorld(!0)}function Bo([i,e,t],n,s){if(!i||!e||!t)return;let r=i.getWorldPosition(new b),o=e.getWorldPosition(new b),a=t.getWorldPosition(new b),l=r.distanceTo(o),c=o.distanceTo(a),u=n.clone().sub(r),h=Math.min(u.length(),(l+c)*.995);u.normalize();let d=(l*l-c*c+h*h)/(2*h),f=Math.sqrt(Math.max(0,l*l-d*d)),p=new b(0,-1,0).addScaledVector(s,.7);p.addScaledVector(u,-p.dot(u)).normalize();let x=r.clone().addScaledVector(u,d).addScaledVector(p,f);ic(i,o.clone().sub(r),x.clone().sub(r)),e.getWorldPosition(o),t.getWorldPosition(a),ic(e,a.clone().sub(o),r.clone().addScaledVector(u,h).sub(o))}function yE(i,e,t){let n=i.ossos,s=i.alt/1.75,r=new b(Math.sin(i.yaw),0,Math.cos(i.yaw)),o=n.Lupperarm.getWorldPosition(new b),a=n.Rupperarm.getWorldPosition(new b);ct.C.copy(o).add(a).multiplyScalar(.5);let l=.5+.5*Math.sin(t*Math.PI*2*2.3);for(let c of["L","R"]){let u=n[c+"upperarm"],h=n[c+"forearm"],d=n[c+"hand"];u.getWorldPosition(ct.S),h.getWorldPosition(ct.E),d.getWorldPosition(ct.H);let f=ct.S.distanceTo(ct.E),p=ct.E.distanceTo(ct.H),x=ct.d.copy(ct.S).sub(ct.C);x.y=0,x.normalize(),ct.T.copy(ct.C).addScaledVector(r,.3*s).addScaledVector(x,(.035+.13*l)*s),ct.T.y-=.1*s,ct.T.lerpVectors(ct.H,ct.T,e);let m=ct.a.copy(ct.T).sub(ct.S),g=Math.min(m.length(),(f+p)*.995);m.normalize();let M=(f*f-p*p+g*g)/(2*g),T=Math.sqrt(Math.max(0,f*f-M*M));ct.p.set(0,-1,0).addScaledVector(x,.6),ct.p.addScaledVector(m,-ct.p.dot(m)).normalize(),ct.E2.copy(ct.S).addScaledVector(m,M).addScaledVector(ct.p,T),ct.E2.lerpVectors(ct.E,ct.E2,e),ic(u,ct.b.copy(ct.E).sub(ct.S),ct.d.copy(ct.E2).sub(ct.S)),h.getWorldPosition(ct.E),d.getWorldPosition(ct.H),ic(h,ct.b.copy(ct.H).sub(ct.E),ct.d.copy(ct.T).sub(ct.E))}}var Io=null;function vE(i){if(v.obj){let l=v.pos.clone();l.y+=.1,l.project(on);let c=v.pos.clone();c.y+=1.95,c.project(on);let u=v.pos.distanceTo(on.position),h=.42/Math.max(.5,u)/Math.tan(on.fov*Math.PI/360)*kn/2,d=(l.x*.5+.5)*wn;Io={x0:d-h,x1:d+h,y0:(-c.y*.5+.5)*kn,y1:(-l.y*.5+.5)*kn}}if(Tu&&Ln){let l=Tu;Tu=null,Vo(l)}let e=Yt.length;if(!e)return;let t=v.estado!=="andar";for(let l=0;l<e;l++){let c=Yt[e-1-l],[u,h]=_E(l,e),d=l0(u),f=d.dz,p=-d.dx,x=d.x+f*h,m=d.z+p*h,g=x-c.pos.x,M=m-c.pos.z,T=Math.hypot(g,M),S=t&&T<.6||$e&&$e.estado.fase==="moto"?0:Math.min(c.vel*(T>2?1.6:1),T/Math.max(i,.001)*.9);if(c.estado==="acao"&&(S=0,(c.resto-=i)<=0)){c.estado="andar";let V=c.acts[c.acaoAtual==="danca"?"danca1":c.acaoAtual];V&&V.fadeOut(.45),c.act.reset().setEffectiveWeight(1).fadeIn(.45).play(),setTimeout(()=>{c.caixote.visible=!1},450)}T>.02&&(c.pos.x+=g/T*S*i,c.pos.z+=M/T*S*i);let C=c.estado==="acao"?c.yaw:S>.15?Math.atan2(g,M):Math.atan2(v.pos.x-c.pos.x,v.pos.z-c.pos.z);c.yaw=qs(c.yaw,C,Math.min(1,i*5)),c.estado==="andar"&&(c.act.timeScale=Math.min(1.6,S/c.vel)),c.mixer.update(i),c.obj.position.copy(c.pos),c.obj.rotation.y=c.yaw;let R=(Uu||v.estado==="acao")&&c.estado!=="acao"&&S<.2;c.palma=Math.max(0,Math.min(1,c.palma+(R?i*3:-i*4))),c.palma>0&&c.ossos&&(c.obj.updateMatrixWorld(!0),yE(c,c.palma,performance.now()/1e3+c.k*.37));let _=Math.hypot(c.pos.x-on.position.x,c.pos.z-on.position.z)<1.6;c.obj.visible=!_,c.osCab?(c.obj.updateMatrixWorld(!0),c.osCab.getWorldPosition(Ci),Ci.y+=.1*c.alt/1.75):(Ci.copy(c.pos),Ci.y+=c.alt-.1);let w=Ci.distanceTo(on.position);if(Ci.project(on),c._vis=!_&&Ci.z<1&&Math.abs(Ci.x)<1.15&&Math.abs(Ci.y)<1.15,c._vis){c._dc=w,c._esc=Math.max(.55,Math.min(1,6/w)),c._hx=(Ci.x*.5+.5)*wn,c._hy=(-Ci.y*.5+.5)*kn;let V=wn*.105*c._esc;c._x=c._hx,c._y=c._hy-V/2-3;let O=v.pos.distanceTo(on.position);c._atras=Io&&w>O&&c._hx>Io.x0&&c._hx<Io.x1&&c._hy>Io.y0&&c._hy<Io.y1}}for(let l of Yt)l.osCab?(l.osCab.getWorldPosition(l.cab.position),l.cab.position.y+=.1*l.alt/1.75):(l.cab.position.copy(l.pos),l.cab.position.y+=l.alt-.1),l.cab.visible=l.obj.visible!==!1;let n=Yt.filter(l=>l._vis).sort((l,c)=>l._dc-c._dc),s=[],r=null;if(n.length&&Cn.style.display==="block"){let l=_u.getBoundingClientRect(),c=Cn.getBoundingClientRect();r={x0:c.left-l.left-4,x1:c.right-l.left+4,y0:c.top-l.top-4,y1:c.bottom-l.top+4}}let o=(l,c,u,h)=>r&&l+u/2>r.x0&&l-u/2<r.x1&&c>r.y0&&c-h<r.y1,a=(l,c,u,h)=>{if(!o(l,c,u,h))return[l,c];let d=r.x0-u/2,f=r.x1+u/2,p=d>=u/2+2,x=f<=wn-u/2-2;return p&&(!x||l-d<f-l)?[d,c]:x?[f,c]:[l,r.y1+h+2]};for(let l of Yt)l._vis||(l.rotulo.style.display="none",l.fala.style.display="none");for(let l of n){l.rotulo.style.display!=="flex"&&(l.rotulo.style.display="flex",l.rotW=l.rotulo.offsetWidth,l.rotH=l.rotulo.offsetHeight);let c=Math.max(.75,l._esc),u=l.rotW*c,h=l.rotH*c,d=Math.max(u/2+2,Math.min(wn-u/2-2,l._x)),f=l._y;for(let p=0;p<12;p++){[d,f]=a(d,f,u,h);let x=s.find(m=>Math.abs(m.x-d)<(m.w+u)/2+3&&Math.abs(m.y-m.h/2-(f-h/2))<(m.h+h)/2+2);if(!x)break;f=x.y-x.h-3}if(s.push({x:d,y:f,w:u,h}),l.rotulo.style.zIndex=String(100-Math.round(l._dc)),l.rotulo.style.transform=`translate(${Math.round(d)}px, ${Math.round(f)}px) translate(-50%, -100%) scale(${c.toFixed(2)})`,l.falaAte&&performance.now()<l.falaAte){l.fala.style.display!=="block"&&(l.fala.style.display="block",l.falaW=l.fala.offsetWidth,l.falaH=l.fala.offsetHeight);let p=f-h-6,x=Math.max(l.falaW/2+4,Math.min(wn-l.falaW/2-4,d)),m=Math.max(l.falaH+4,p);[x,m]=a(x,m,l.falaW,l.falaH),x=Math.max(l.falaW/2+4,Math.min(wn-l.falaW/2-4,x)),l.fala.style.zIndex=String(200-Math.round(l._dc)),l.fala.style.transform=`translate(${Math.round(x-l.falaW/2)}px, ${Math.round(m-l.falaH)}px)`}else l.fala.style.display!=="none"&&(l.fala.style.display="none",l.falaAte=0)}}var ff=!1;function ME(){if(!(ff||!sc||!Ln||!Iu||!Vu||!tc)){ff=!0;try{let i=performance.now();Du(!1);try{Cf()}catch(n){an("roupa diva: "+n.message)}let e=new vt;if(Vn)for(let n of Vn.pecas)n.visible=!0;let t=n=>{n&&(n.parent&&n.parent.remove(n),e.add(n))};if(t(Mf()),t(Ef()),t(vf()),tc){let n=t0();t(n)}for(let n of Ln)t(ku(n).inner);if(Ts=Ts||Sf(),t(new ye(new fn(.3,.36),new St({map:Ts,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}))),t(new ye(new un(.05,8,6),new St({color:16250607}))),t(new ye(new ri(.42,16),new St({map:ai(),color:0,transparent:!0,opacity:.35,depthWrite:!1}))),t(gf(.44)),t(new qn(new On({map:ai(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}))),t(new qn(new On({map:ai(),color:11901558,transparent:!0,opacity:.6,depthWrite:!1}))),e.position.copy(on.position),it.add(e),e.updateMatrixWorld(!0),Dn.compile(e,on,it),e.traverse(n=>{let s=n.material?Array.isArray(n.material)?n.material:[n.material]:[];for(let r of s)r.map&&Dn.initTexture(r.map)}),it.remove(e),Vn){Dn.compile(it,on);for(let n of Vn.pecas)n.visible=!1;Vn.rosa&&Dn.initTexture(Vn.rosa)}console.log("eventos pr\xE9-carregados em",Math.round(performance.now()-i),"ms")}catch(i){an("pr\xE9-carga falhou: "+i.message)}}}var SE=setInterval(()=>{ME(),ff&&clearInterval(SE)},1500);window.__criaPatrao=()=>vf();window.__turma=Vo;window.__mAcao=If;window.__mFala=Nu;window.__mTroca=Gu;window.__touro=()=>Es({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"});window.__diva=()=>Es({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",resposta3:"Joao, nunca mais me faz passar uma humilha\xE7\xE3o dessas, viu?",tipo:"presente",evento:"diva"});window.__palmas=i=>{Uu=i};window.__suja=i=>{for(let e=0;e<i;e++)Lu()};window.__manchas=$i;window.__cabOk=()=>Yt.map(i=>[i.k,i.osCab?i.osCab.name:null]);window.__naEsquina=()=>Qg();window.__offs=()=>{let i=t=>{let n=((t-Xt(0))%Ct+Ct)%Ct;return Math.abs(n<Ct/2?n:n-Ct)},e=t=>{let n=i(t.x),s=i(t.z);return+(n<9&&(s>=9||n<s)?n:s).toFixed(2)};return{tio:e(v.pos),turma:Yt.map(t=>e(t.pos))}};window.__evento=(i,e=1)=>Hu({qtd:e,nome:"teste",foto:"",pergunta:"",presenteImg:{garca:"img/coracao.png",patrao:"img/dino.png",touro:"img/capivara.png",diva:"img/caracol.png"}[i]||"img/coracao.png",resposta:i==="patrao"?"N\xE3o acredito que voc\xEA chamou meu patr\xE3o!":"Ah, como voc\xEA faz uma coisa dessas?",resposta2:i==="patrao"?"Me solta! Me solta! Eu n\xE3o quero trabalhar!":null,resposta3:i==="patrao"?"Olha meu olho roxo! Hoje \xE9 minha folga!":null,briga:i==="patrao"?"Toma essa pra aprender que hoje \xE9 meu dia de folga!":null,tipo:"presente",evento:i});var EE=new ba,Rr={n:0,t:0},Ww=performance.now()+9e4;function f0(){requestAnimationFrame(f0);let i=Math.min(EE.getDelta(),.05),e=performance.now();if(sc){if(v.estado==="andar"&&$e)$e.mover(i);else if(v.estado==="andar"){let o=v.walker;for(;o.pts.length<4;)yi(o);let a=o.pts[0],l=a.x-v.pos.x,c=a.y-v.pos.z;Math.hypot(l,c)<.7&&o.pts.shift();let d=Math.atan2(l,c)-v.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),v.yaw+=Math.sign(d)*Math.min(Math.abs(d),2.2*i);let f=v.passo||1.5,p=f*(1-Math.min(.5,Math.abs(d)/2));v.pos.x+=Math.sin(v.yaw)*p*i,v.pos.z+=Math.cos(v.yaw)*p*i,v.acts.andar.timeScale=p/f}else v.estado==="acao"&&(v.restoAcao-=i)<=0&&(v.estado="andar",Ft("andar",v.acaoAtual==="sentar"?.7:.5),bs&&bs.visible&&setTimeout(()=>{(v.estado!=="acao"||v.acaoAtual!=="sentar")&&(bs.visible=!1)},650));v.carregado?(v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(v.carregado.quat)):(v.obj.position.copy(v.pos),v.obj.rotation.set(0,v.yaw,0)),v.cabeca&&v.cabBase&&v.cabeca.quaternion.copy(v.cabBase),v.mixer.update(i),JS(),v.cabeca&&((v.cabBase=v.cabBase||new mt).copy(v.cabeca.quaternion),v.falando&&(v.cabeca.rotateX(Math.sin(e/160)*.05),v.cabeca.rotateY(Math.sin(e/410)*.06))),v.estado==="andar"&&gE(),HS(i),v.carregado&&(v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(v.carregado.quat)),vE(i),oE(i),IS(i),LS(i),tf.atualizaSemaforos(e/1e3);for(let o=0;o<nf.length;o++){let a=nf[o],l=a.w;for(;l.pts.length<4;)yi(l);let c=l.pts[0],u=c.x-a.x,h=c.y-a.z;Math.hypot(u,h)<1.2&&l.pts.shift();let p=Math.atan2(u,h)-a.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),a.yaw+=Math.sign(p)*Math.min(Math.abs(p),1.6*i);let m=Math.hypot(v.pos.x-(a.x+Math.sin(a.yaw)*4),v.pos.z-(a.z+Math.cos(a.yaw)*4))<4.5;if(!m){let M=a.x+Math.sin(a.yaw)*4,T=a.z+Math.cos(a.yaw)*4;for(let S of Qa)if(Math.abs(S.pos.x-M)<2.5&&Math.abs(S.pos.z-T)<2.5){m=!0;break}}let g=m?0:a.v*(1-Math.min(.6,Math.abs(p)));if(a.x+=Math.sin(a.yaw)*g*i,a.z+=Math.cos(a.yaw)*g*i,Math.hypot(a.x-v.pos.x,a.z-v.pos.z)>90){let[M,T]=Vg();a.w=Fu(1.25,M,T),a.w.d=mf[Math.floor(Ye()*4)],yi(a.w,!1),yi(a.w);let S=a.w.pts.shift();a.x=S.x,a.z=S.y}if((v.caminhao||v.cenaLivre)&&Math.hypot(a.x-v.pos.x,a.z-v.pos.z)<50){ws.set(Ho+o,999,999,0);continue}ws.set(Ho+o,a.x,a.z,a.yaw-Math.PI/2)}ws.commit();for(let o=0;o<rc;o++){let a=tf.steam[o/Gg|0],l=sf[o]+=i;l>4&&(l=sf[o]-=4);let c=l/4,u=.22*Math.sin(Math.PI*c);vu[o*3]=a.x+Math.sin(l*1.3)*.4*c,vu[o*3+1]=.3+c*3.2,vu[o*3+2]=a.z+Math.cos(l)*.3*c,Mu[o*3]=u,Mu[o*3+1]=u*.97,Mu[o*3+2]=u*.94}ec.attributes.position.needsUpdate=!0,ec.attributes.color.needsUpdate=!0;let t="frente",[n,s]=Xg(t),r=1-Math.exp(-i*($e&&v.estado!=="evento"?5:1.8));(af||v.planoEvento&&v.planoEvento.corte)&&v.planoEvento&&(v.planoEvento.corte&&(v.planoEvento.corte=!1),af=!1,Lo.copy(n),Su.copy(s)),Lo.lerp(n,r),v.planoEvento&&v.planoEvento.ceu||Ru(Lo),Su.lerp(s,1-Math.exp(-i*4)),on.position.copy(Lo),on.lookAt(Su),ja.position.copy(Lo),ja.position.y+=2.5,ja.target.position.copy(v.pos)}if(v.boca){let t=0;if(v.falando)if(Ja&&!xi.paused){Ja.getByteTimeDomainData(fu);let n=0;for(let s=0;s<fu.length;s++){let r=(fu[s]-128)/128;n+=r*r}t=Math.min(1,Math.sqrt(n/fu.length)*5.5)}else t=Math.max(0,Math.sin(e/95)*.5+Math.sin(e/57)*.35+.25);v.bocaK=(v.bocaK||0)+(t-(v.bocaK||0))*Math.min(1,i*(t>(v.bocaK||0)?28:16)),v.boca.uni.uAbre.value=v.bocaK*.033}if(Dn.render(it,on),$e&&$e.depoisRender(Dn),rf(),Rr.n++,Rr.t+=i,Rr.t>2){let t=Rr.n/Rr.t;Rr.n=0,Rr.t=0;let n=t<48?Math.max(.55,Ws-.1):t>58&&Ws<1?Math.min(1,Ws+.05):Ws;n!==Ws&&(Ws=n,Dn.setPixelRatio(Ws))}}f0();window.__info=()=>Dn.info.render;window.__dancar=TS;window.__acao=Uo;window.__tio=v;window.__cam=on;window.__npcs=Qa;var Po=document.getElementById("seguiu"),Au=[],pf=!1;function p0(i){Au.length>=6&&Au.pop(),Au.push(i),pf||m0()}function m0(){let i=Au.shift();if(!i){pf=!1;return}pf=!0;let e=(i.nome||"?")[0].toUpperCase();Po.querySelector("img").src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#c2410c"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+e+"</text></svg>"),Po.querySelector("span").textContent="@"+(i.nome||"").slice(0,22)+" seguiu o criador",Po.classList.remove("mostra"),Po.offsetWidth,Po.classList.add("mostra");let t=document.getElementById("palco"),n=["#f43f5e","#22c55e","#3b82f6","#fbbf24","#a855f7","#fff"];for(let s=0;s<26;s++){let r=document.createElement("div");r.className="confete",r.style.left=30+Math.random()*40+"%",r.style.top="calc(var(--u) * "+(14+Math.random()*5).toFixed(1)+")",r.style.background=n[s%n.length],r.style.setProperty("--dx","calc(var(--u) * "+((Math.random()-.5)*30).toFixed(1)+")"),r.style.setProperty("--r",((Math.random()-.5)*900).toFixed(0)+"deg"),r.style.animationDelay=(Math.random()*.25).toFixed(2)+"s",t.appendChild(r),setTimeout(()=>r.remove(),2300)}setTimeout(()=>{Po.classList.remove("mostra"),setTimeout(m0,300)},3800)}window.__seguiu=p0;var xu=document.getElementById("status");function Xs(i,e){xu.textContent=i,xu.className=e?"ok":"",xu.style.opacity=1,clearTimeout(Xs.t),e&&(Xs.t=setTimeout(()=>xu.style.opacity=0,6e3))}var Ng=[["maria_lu","Oi tio Julius! De onde o senhor \xE9?","Oi Maria! Sou daqui do bairro mesmo, nascido e criado. Conhe\xE7o cada esquina dessas!"],["joaozinho77","Tio, o senhor t\xE1 indo pra onde?","T\xF4 indo pro trabalho, Jo\xE3o. Homem que \xE9 homem acorda cedo e n\xE3o reclama!"],["bia_santos","Que macac\xE3o bonito","Obrigado, Bia! Macac\xE3o de trabalhador, aguenta tudo e ainda fica elegante."],["carlos.ff","Dan\xE7a a\xED tio!","Dan\xE7ar? Carlos, aqui no bairro todo mundo sabe que eu sou o rei da pista!"],["ana_paula","Boa noite tio, tudo bem?","Boa noite, Ana Paula! Tudo \xF3timo, gra\xE7as a Deus. E por a\xED, tudo em paz?"]],bE=0;function Ug(){let[i,e,t]=Ng[bE++%Ng.length];Hu({nome:i,pergunta:e,resposta:t,tipo:"comentario"})}var Qd=0;function wE(){if(document.getElementById("testes"))return;let i=document.createElement("div");i.id="testes";let e=(r,o)=>{let a=document.createElement("button");a.textContent=r,a.onclick=o,i.appendChild(a)},t=(r,o)=>()=>{if(!(window.__sock&&window.__sock.connected))return o();Xs("Gerando a fala do teste\u2026",!0);let a=!1,l=setTimeout(()=>{a||(a=!0,o())},25e3);window.__sock.emit("testeEvento",r,c=>{if(!a){if(a=!0,clearTimeout(l),!c||c.erro){Xs(c&&c.erro?"Teste: "+c.erro:"Teste falhou, usando vers\xE3o simples",!1),(!c||c.erro!=="espere uns segundos")&&o();return}if(r==="bairro"){let u=Yt.map(h=>({nome:h.nome,foto:h.foto,arroba:h.arroba,troca:h.troca}));for(u.push({nome:c.nome,foto:"",arroba:c.nome});u.length>10;)u.shift();c.turma=u}Es(c)}})};e("\u{1F9A2} Gar\xE7a",t("garca",()=>Es({nome:"teste_garca",foto:"",pergunta:"",presenteImg:"img/coracao.png",resposta:"Ah, como voc\xEA faz uma coisa dessas? Agora vou gastar sab\xE3o pra limpar essa farda!",tipo:"presente",evento:"garca"}))),e("\u{1F69A} Patr\xE3o",t("patrao",()=>Es({nome:"teste_patrao",foto:"",pergunta:"",presenteImg:"img/dino.png",resposta:"N\xE3o acredito que voc\xEA chamou meu patr\xE3o! Eu n\xE3o tenho paz!",resposta2:"Hoje \xE9 minha folga! N\xE3o inventem de me colocar pra trabalhar!",tipo:"presente",evento:"patrao"}))),e("\u{1F40C} Peruca e vestido",t("diva",()=>Es({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",tipo:"presente",evento:"diva"}))),e("\u{1F402} Touro",t("touro",()=>Es({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"}))),e("\u{1F388} +10 bal\xF5es",()=>{let r=Math.min(Ys-1,je.lista.length+10);window.__sock&&window.__sock.connected?window.__sock.emit("testeBaloes",r):Tf(r,!0)}),e("\u{1F388} Voo (50)",t("voo",()=>Es({nome:"Pedro",foto:"",qtd:50,pergunta:"",presenteImg:"img/rosa.png",resposta:"Me desce daqui, pessoal! Pra que tanto bal\xE3o?! Eu tenho medo de altura!",resposta2:"Ai... chega de bal\xE3o, pessoal. Quem vai pagar meu t\xE1xi?",tipo:"presente",evento:"voo"}))),e("\u{1F439} Entrar no bairro",t("bairro",()=>{Qd++;let r=Yt.map(o=>({nome:o.nome,foto:o.foto,arroba:o.arroba,troca:o.troca}));for(r.push({nome:"morador_"+Qd,foto:"",arroba:"morador_"+Qd});r.length>10;)r.shift();Vo(r)}));let n=()=>Yt[Yt.length-1]?.nome,s=(r,o)=>()=>{let a=n();a&&(Nu(a,r),o&&If(a,o))};e("\u{1F4AC} Morador fala",s("Oi tio, t\xF4 aqui andando com voc\xEA!")),e("\u{1F483} Morador dan\xE7a",s("dan\xE7a a\xED, eu tamb\xE9m vou dan\xE7ar!","danca")),e("\u{1F504} Morador @trocar",()=>{let r=n();r&&(Gu(r),Nu(r,"trocou de personagem \u{1F504}"))}),e("\u{1F44F} Tio agradece",()=>Es({nome:"teste_rosa",foto:"",qtd:3,pergunta:"",presenteImg:"img/coracao.png",resposta:"Muito obrigado pela rosa! Vou at\xE9 tomar um banho pra comemorar, reaproveitando a toalha!",tipo:"presente",acao:"danca"})),e("\u{1F9F9} Limpar turma",()=>Vo([])),Zt.jogo&&(e("\u{1F4F0} Ajuda +1",()=>$e&&$e.ajuda(1)),e("\u{1F4F0} Ajuda +10",()=>$e&&$e.ajuda(10)),e("\u{1F635} Atrapalha",()=>$e&&$e.atrapalha()),e("\u{1F4AA} Torcida",()=>$e&&$e.torcida({nome:"teste"})),e("\u{1F916} Piloto",()=>$e&&$e.piloto(!$e.estado.piloto)),e("\u{1F501} Zerar dias",()=>$e&&$e.zera()),e("\u{1F44B} Tchau",()=>$e&&$e.tchau()),e("\u{1F339} x10 ajudantes",()=>$e&&$e.presente({tipo:"presente",nome:"teste",gift:"Rose",qtd:10,moedas:1})),e("\u2615 Caf\xE9 turbo (5)",()=>$e&&$e.presente({tipo:"presente",nome:"teste",gift:"Finger Heart",qtd:1,moedas:5})),e("\u{1F426} P\xE1ssaro ladr\xE3o",()=>$e&&$e.presente({tipo:"presente",nome:"teste",gift:"X",qtd:1,moedas:10,evJogo:"passaro"})),e("\u{1F32A}\uFE0F Ventania",()=>$e&&$e.presente({tipo:"presente",nome:"teste",gift:"X",qtd:1,moedas:10,evJogo:"vento"})),e("\u{1F6D2} Carrinho (30)",()=>$e&&$e.presente({tipo:"presente",nome:"teste",gift:"Capybara",qtd:1,moedas:30})),e("\u{1F69C} Empilhadeira (100)",()=>$e&&$e.presente({tipo:"presente",nome:"teste",gift:"X",qtd:1,moedas:100})),e("\u{1F389} Festa",()=>$e&&$e.festa&&$e.festa())),document.getElementById("palco").appendChild(i)}function Lf(i){Object.assign(Zt,i);try{localStorage.setItem("tioJulius",JSON.stringify({usuario:Zt.usuario,voz:Zt.voz}))}catch{}if(document.getElementById("inicio").style.display="none",(Zt.modoTeste||!Zt.usuario)&&wE(),Zt.demo||typeof io>"u"){Xs("Modo teste (sem servidor): coment\xE1rios de exemplo",!0),setTimeout(Ug,3e3),setInterval(Ug,16e3);return}let e=io();e.on("connect",()=>{e.emit("iniciar",{usuario:Zt.usuario,voz:Zt.voz,teste:Zt.modoTeste,testeAuto:Pi.get("testeauto")==="1",jogo:Zt.jogo})}),e.on("jogoCtrl",n=>{$e&&$e.controleRemoto(n)}),e.on("torcida",n=>{$e&&$e.torcida(n)}),e.on("jogoPresente",n=>{if($e)try{$e.presente(n)}catch(s){an("presente no jogo: "+s.message)}}),Zt.jogo&&setInterval(()=>{if($e&&e.connected){let n=$e.estado;e.emit("jogoEstado",{fase:n.fase,nivel:n.nivel,feitos:n.feitos,meta:n.meta,entregas:n.entregas,metaE:n.metaE,carregando:!!n.carregando,piloto:!!n.piloto,ajudantes:$e.ajudantes?$e.ajudantes():0,caes:0})}},5e3),e.on("status",n=>Xs(n.texto,n.ok)),e.on("fala",n=>{n.onDone=()=>e.emit("tocou",n.id),Hu(n)}),e.on("seguiu",p0),e.on("papel",n=>{zo=!!n.voz,zo||Xs("Esta tela est\xE1 sem voz (a voz sai s\xF3 na tela do OBS)",!0)}),e.on("turma",Vo);let t=null;e.on("recado",n=>{let s=document.getElementById("recado"),r=document.getElementById("recado-txt");!s||!r||!n||!n.texto||(r.textContent=n.texto,s.classList.add("mostra"),clearTimeout(t),t=setTimeout(()=>s.classList.remove("mostra"),Math.min(2e4,6e3+n.texto.length*90)))}),e.on("movimentoJa",n=>{if(n==="tchau"){$e&&$e.tchau&&$e.tchau();return}v.estado!=="evento"&&Uo(n)}),e.on("baloes",n=>{if(n.teste&&!Zt.modoTeste)return;let s=0;try{s=parseInt(localStorage.getItem("tioBaloes")||"0",10)||0}catch{}let r=0;try{r=parseInt(localStorage.getItem("tioBaloesT")||"0",10)||0}catch{}if(n.inicio&&!n.n&&s>0&&!Zt.modoTeste&&Date.now()-r<30*6e4){e.emit("baloesTela",{n:s,t:r});return}Tf(n.n,!0)}),e.on("moradorAcao",n=>If(n.nome,n.acao)),e.on("moradorFala",n=>Nu(n.nome,n.texto)),e.on("moradorTroca",n=>Gu(n.nome,n.troca)),e.on("disconnect",()=>Xs("Servidor desconectado, tentando de novo\u2026")),window.__sock=e}document.getElementById("in-user").value=Zt.usuario;document.getElementById("in-voz").value=Zt.voz;document.getElementById("btn-live").onclick=()=>Lf({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!1});document.getElementById("btn-teste").onclick=()=>Lf({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!0});if(Zt.auto){let i=(Pi.get("user")||"").replace(/^@/,""),e=Pi.get("teste")==="1"||!i;Lf({usuario:i,modoTeste:e})}window.__careca=()=>Jg();window.__baloes=i=>Tf(i,!0);window.__tempoJogo=()=>{let i=0;lt(e=>{i+=e,window.__tj=i})};window.__receberFala=i=>Hu(i);var Fg=0;function TE(i){!zo||v.falando||performance.now()<Fg||!window.__sock||(Fg=performance.now()+4e3,window.__sock.emit("jogoGrito",i,e=>{if(e&&e.url&&!v.falando){let t=new Audio(e.url);t.volume=1,window.__gritando=performance.now()+2500,t.onplaying=()=>{window.__gritando=performance.now()+Math.max(1500,(t.duration||2)*1e3+300)},t.play().catch(()=>{})}}))}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
