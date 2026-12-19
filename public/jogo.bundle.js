(()=>{var Tp=0,wh=1,Ap=2;var Ta=1,Rp=2,go=3,Wi=0,Mn=1,Wt=2,_r=0,xo=1,zn=2,Th=3,Ah=4,Cp=5;var yr=100,Ip=101,Pp=102,Lp=103,Dp=104,Np=200,Up=201,Fp=202,Op=203,Rh=204,Ch=205,Bp=206,Hp=207,zp=208,Vp=209,kp=210,Gp=211,Wp=212,Xp=213,qp=214,Gc=0,Wc=1,Xc=2,to=3,qc=4,Yc=5,jc=6,Zc=7,pl=0,Yp=1,jp=2,Xi=0,Ih=1,Ph=2,Lh=3,Aa=4,Dh=5,Nh=6,Uh=7,mh="attached",Zp="detached",Fh=300,vr=301,_o=302,ml=303,gl=304,Hi=1e3,di=1001,no=1002,dn=1003,xl=1004;var Mr=1005;var _n=1006,yo=1007;var Qn=1008;var ei=1009,Oh=1010,Bh=1011,vo=1012,_l=1013,Ri=1014,ai=1015,Ci=1016,yl=1017,vl=1018,Er=1020,Hh=35902,zh=35899,Vh=1021,kh=1022,pi=1023,hs=1026,Es=1027,Ml=1028,El=1029,Vs=1030,Sl=1031;var bl=1033,Ra=33776,Ca=33777,Ia=33778,Pa=33779,wl=35840,Tl=35841,Al=35842,Rl=35843,Cl=36196,Il=37492,Pl=37496,Ll=37488,Dl=37489,La=37490,Nl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,Hl=37812,zl=37813,Vl=37814,kl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,jl=37821,Zl=36492,Jl=36494,Kl=36495,$l=36283,Ql=36284,Da=36285,eu=36286,ks=2200,Jp=2201,Kp=2202,or=2300,ar=2301,Vc=2302,gh=2303,ir=2400,sr=2401,ra=2402,tu=2500,$p=2501,Gh=0,Na=1,Mo=2,Qp=3200;var Ua=0,em=1,Ss="",Pt="srgb",Xn="srgb-linear",oa="linear",Bt="srgb";var kc=7680;var tm=519,nm=512,im=513,sm=514,Wh=515,rm=516,om=517,Xh=518,qh=519,Yh=35044,Fa=35048;var jh="300 es",fi=2e3,so=2001;function x0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function am(){let i=ro("canvas");return i.style.display="block",i}var Ff={},oo=null;function aa(...i){let e="THREE."+i.shift();oo?oo("log",e,...i):console.log(e,...i)}function cm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=cm(i);let e="THREE."+i.shift();if(oo)oo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=cm(i);let e="THREE."+i.shift();if(oo)oo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function rr(...i){let e=i.join(" ");e in Ff||(Ff[e]=!0,Je(...i))}function lm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var um={[Gc]:Gc,[Xc]:jc,[qc]:qc,[to]:Yc,[Wc]:Wc,[jc]:Xc,[Zc]:Zc,[Yc]:to},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Of=1234567,ia=Math.PI/180,cr=180/Math.PI;function qi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function Zh(i,e){return(i%e+e)%e}function y0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function v0(i,e,t){return i!==e?(t-i)/(e-i):0}function sa(i,e,t){return(1-t)*i+t*e}function M0(i,e,t,n){return sa(i,e,1-Math.exp(-t*n))}function E0(i,e=1){return e-Math.abs(Zh(i,e*2)-e)}function S0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function b0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function w0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function T0(i,e){return i+Math.random()*(e-i)}function A0(i){return i*(.5-Math.random())}function R0(i){i!==void 0&&(Of=i);let e=Of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function C0(i){return i*ia}function I0(i){return i*cr}function P0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function L0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function D0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kh(i,e){if(e.constructor===Float32Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $h(i,e){if(e.constructor===Float32Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var iu={DEG2RAD:ia,RAD2DEG:cr,generateUUID:qi,clamp:At,euclideanModulo:Zh,mapLinear:y0,inverseLerp:v0,lerp:sa,damp:M0,pingpong:E0,smoothstep:S0,smootherstep:b0,randInt:w0,randFloat:T0,randFloatSpread:A0,seededRandom:R0,degToRad:C0,radToDeg:I0,isPowerOfTwo:P0,ceilPowerOfTwo:L0,floorPowerOfTwo:Jh,setQuaternionFromProperEuler:D0,normalize:$h,denormalize:Kh},je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);g=Math.sin(g*M)/A,a=Math.sin(a*M)/A,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a;let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wu=new w,Bf=new dt,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],M=s[1],A=s[4],E=s[7],P=s[2],C=s[5],_=s[8];return r[0]=o*x+a*M+l*P,r[3]=o*m+a*A+l*C,r[6]=o*g+a*E+l*_,r[1]=c*x+u*M+h*P,r[4]=c*m+u*A+h*C,r[7]=c*g+u*E+h*_,r[2]=d*x+f*M+p*P,r[5]=d*m+f*A+p*C,r[8]=d*g+f*E+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xu.makeScale(e,t)),this}rotate(e){return rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xu.makeRotation(-e)),this}translate(e,t){return rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xu=new pt,Hf=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N0(){let i={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Bt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Bt&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xn]:{primaries:e,whitePoint:n,transfer:oa,toXYZ:Hf,fromXYZ:zf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Hf,fromXYZ:zf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var Et=N0();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,Jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fr===void 0&&(Fr=ro("canvas")),Fr.width=e.width,Fr.height=e.height;let s=Fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(us(t[n]/255)*255):t[n]=us(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U0=0,ao=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qu(s[o].image)):r.push(qu(s[o]))}else r=qu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var F0=0,Yu=new w,yn=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,s=di,r=_n,o=Qn,a=pi,l=ei,c=i.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=qi(),this.name="",this.source=new ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Fh;yn.DEFAULT_ANISOTROPY=1;var kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,E=(f+1)/2,P=(g+1)/2,C=(u+d)/4,_=(h+x)/4,T=(p+m)/4;return A>E&&A>P?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=C/n,r=_/n):E>P?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=C/s,r=T/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=_/r,s=T/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ao(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Kc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ca=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Or.setFromMatrixColumn(e,0).length(),r=1/Or.setFromMatrixColumn(e,1).length(),o=1/Or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O0,e,B0)}lookAt(e,t,n){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Cs.crossVectors(n,si),Cs.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Cs.crossVectors(n,si)),Cs.normalize(),fc.crossVectors(si,Cs),s[0]=Cs.x,s[4]=fc.x,s[8]=si.x,s[1]=Cs.y,s[5]=fc.y,s[9]=si.y,s[2]=Cs.z,s[6]=fc.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],A=n[7],E=n[11],P=n[15],C=s[0],_=s[4],T=s[8],X=s[12],O=s[1],q=s[5],G=s[9],ee=s[13],y=s[2],$=s[6],Q=s[10],W=s[14],le=s[3],D=s[7],ne=s[11],ie=s[15];return r[0]=o*C+a*O+l*y+c*le,r[4]=o*_+a*q+l*$+c*D,r[8]=o*T+a*G+l*Q+c*ne,r[12]=o*X+a*ee+l*W+c*ie,r[1]=u*C+h*O+d*y+f*le,r[5]=u*_+h*q+d*$+f*D,r[9]=u*T+h*G+d*Q+f*ne,r[13]=u*X+h*ee+d*W+f*ie,r[2]=p*C+x*O+m*y+g*le,r[6]=p*_+x*q+m*$+g*D,r[10]=p*T+x*G+m*Q+g*ne,r[14]=p*X+x*ee+m*W+g*ie,r[3]=M*C+A*O+E*y+P*le,r[7]=M*_+A*q+E*$+P*D,r[11]=M*T+A*G+E*Q+P*ne,r[15]=M*X+A*ee+E*W+P*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],M=l*f-c*d,A=a*f-c*h,E=a*d-l*h,P=o*f-c*u,C=o*d-l*u,_=o*h-a*u;return t*(x*M-m*A+g*E)-n*(p*M-m*P+g*C)+s*(p*A-x*P+g*_)-r*(p*E-x*C+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],M=t*a-n*o,A=t*l-s*o,E=t*c-r*o,P=n*l-s*a,C=n*c-r*a,_=s*c-r*l,T=u*x-h*p,X=u*m-d*p,O=u*g-f*p,q=h*m-d*x,G=h*g-f*x,ee=d*g-f*m,y=M*ee-A*G+E*q+P*O-C*X+_*T;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/y;return e[0]=(a*ee-l*G+c*q)*$,e[1]=(s*G-n*ee-r*q)*$,e[2]=(x*_-m*C+g*P)*$,e[3]=(d*C-h*_-f*P)*$,e[4]=(l*O-o*ee-c*X)*$,e[5]=(t*ee-s*O+r*X)*$,e[6]=(m*E-p*_-g*A)*$,e[7]=(u*_-d*E+f*A)*$,e[8]=(o*G-a*O+c*T)*$,e[9]=(n*O-t*G-r*T)*$,e[10]=(p*C-x*E+g*M)*$,e[11]=(h*E-u*C-f*M)*$,e[12]=(a*X-o*q-l*T)*$,e[13]=(t*q-n*X+s*T)*$,e[14]=(x*A-p*P-m*M)*$,e[15]=(u*P-h*A+d*M)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,m=o*h,g=a*h,M=l*c,A=l*u,E=l*h,P=n.x,C=n.y,_=n.z;return s[0]=(1-(x+g))*P,s[1]=(f+E)*P,s[2]=(p-A)*P,s[3]=0,s[4]=(f-E)*C,s[5]=(1-(d+g))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(p+A)*_,s[9]=(m-M)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Or.set(s[0],s[1],s[2]).length(),a=Or.set(s[4],s[5],s[6]).length(),l=Or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,u=1/a,h=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,t.setFromRotationMatrix(Mi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=fi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===fi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===so)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===fi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===so)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Or=new w,Mi=new nt,O0=new w(0,0,0),B0=new w(1,1,1),Cs=new w,fc=new w,si=new w,Vf=new nt,kf=new dt,qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H0=0,Gf=new w,Br=new dt,is=new nt,pc=new w,Xo=new w,z0=new w,V0=new dt,Wf=new w(1,0,0),Xf=new w(0,1,0),qf=new w(0,0,1),Yf={type:"added"},k0={type:"removed"},Hr={type:"childadded",child:null},ju={type:"childremoved",child:null},Gt=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new qn,n=new dt,s=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new pt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.multiply(Br),this}rotateOnWorldAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.premultiply(Br),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(Xf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(Xf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pc.copy(e):pc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Xo,pc,this.up):is.lookAt(pc,Xo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(is),this.quaternion.premultiply(Br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yf),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(k0),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yf),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,V0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new w(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ht=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},mc={h:0,s:0,l:0};function Zu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=Zh(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zu(o,r,e+1/3),this.g=Zu(o,r,e),this.b=Zu(o,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=hm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Et.workingToColorSpace(Fn.copy(this),e),Math.round(At(Fn.r*255,0,255))*65536+Math.round(At(Fn.g*255,0,255))*256+Math.round(At(Fn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Pt){Et.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(mc);let n=sa(Is.h,mc.h,t),s=sa(Is.s,mc.s,t),r=sa(Is.l,mc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ve;Ve.NAMES=hm;var la=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lr=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new w,ss=new w,Ju=new w,rs=new w,zr=new w,Vr=new w,jf=new w,Ku=new w,$u=new w,Qu=new w,eh=new kt,th=new kt,nh=new kt,ls=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ei.subVectors(s,t),ss.subVectors(n,t),Ju.subVectors(e,t);let o=Ei.dot(Ei),a=Ei.dot(ss),l=Ei.dot(Ju),c=ss.dot(ss),u=ss.dot(Ju),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,n),nh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(eh,r.x),o.addScaledVector(th,r.y),o.addScaledVector(nh,r.z),o}static isFrontFacing(e,t,n,s){return Ei.subVectors(n,t),ss.subVectors(e,t),Ei.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Ei.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;zr.subVectors(s,n),Vr.subVectors(r,n),Ku.subVectors(e,n);let l=zr.dot(Ku),c=Vr.dot(Ku);if(l<=0&&c<=0)return t.copy(n);$u.subVectors(e,s);let u=zr.dot($u),h=Vr.dot($u);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(zr,o);Qu.subVectors(e,r);let f=zr.dot(Qu),p=Vr.dot(Qu);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Vr,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return jf.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(jf,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(zr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ln=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gc.copy(n.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),xc.subVectors(this.max,qo),kr.subVectors(e.a,qo),Gr.subVectors(e.b,qo),Wr.subVectors(e.c,qo),Ps.subVectors(Gr,kr),Ls.subVectors(Wr,Gr),Qs.subVectors(kr,Wr);let t=[0,-Ps.z,Ps.y,0,-Ls.z,Ls.y,0,-Qs.z,Qs.y,Ps.z,0,-Ps.x,Ls.z,0,-Ls.x,Qs.z,0,-Qs.x,-Ps.y,Ps.x,0,-Ls.y,Ls.x,0,-Qs.y,Qs.x,0];return!ih(t,kr,Gr,Wr,xc)||(t=[1,0,0,0,1,0,0,0,1],!ih(t,kr,Gr,Wr,xc))?!1:(_c.crossVectors(Ps,Ls),t=[_c.x,_c.y,_c.z],ih(t,kr,Gr,Wr,xc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new w,new w,new w,new w,new w,new w,new w,new w],Si=new w,gc=new ln,kr=new w,Gr=new w,Wr=new w,Ps=new w,Ls=new w,Qs=new w,qo=new w,xc=new w,_c=new w,er=new w;function ih(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){er.fromArray(i,r);let a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=e.dot(er),c=t.dot(er),u=n.dot(er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var mn=new w,yc=new je,W0=0,tn=class extends wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yc.fromBufferAttribute(this,t),yc.applyMatrix3(e),this.setXY(t,yc.x,yc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.array)}};var ua=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ha=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ht=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},X0=new ln,Yo=new w,sh=new w,Kn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):X0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(sh)),this.expandByPoint(Yo.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},q0=0,hi=new nt,rh=new Gt,Xr=new w,ri=new ln,jo=new ln,Cn=new w,$t=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(x0(e)?ha:ua)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jo.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(ri.min,jo.min),ri.expandByPoint(Cn),Cn.addVectors(ri.max,jo.max),ri.expandByPoint(Cn)):(ri.expandByPoint(jo.min),ri.expandByPoint(jo.max))}ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Cn.fromBufferAttribute(a,c),l&&(Xr.fromBufferAttribute(e,c),Cn.add(Xr)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let X=0;X<n.count;X++)a[X]=new w,l[X]=new w;let u=new w,h=new w,d=new w,f=new je,p=new je,x=new je,m=new w,g=new w;function M(X,O,q){c[X]=c[O]=c[q]=1,u.fromBufferAttribute(n,X),h.fromBufferAttribute(n,O),d.fromBufferAttribute(n,q),f.fromBufferAttribute(r,X),p.fromBufferAttribute(r,O),x.fromBufferAttribute(r,q),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let G=1/(p.x*x.y-x.x*p.y);isFinite(G)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(G),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(G),a[X].add(m),a[O].add(m),a[q].add(m),l[X].add(g),l[O].add(g),l[q].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let X=0,O=A.length;X<O;++X){let q=A[X],G=q.start,ee=q.count;for(let y=G,$=G+ee;y<$;y+=3)M(e.getX(y+0),e.getX(y+1),e.getX(y+2))}let E=new w,P=new w,C=new w,_=new w;function T(X){C.fromBufferAttribute(s,X),_.copy(C);let O=a[X];E.copy(O),E.sub(C.multiplyScalar(C.dot(O))).normalize(),P.crossVectors(_,O);let G=P.dot(l[X])<0?-1:1;o.setXYZW(X,E.x,E.y,E.z,G)}for(let X=0,O=n.count;X<O;++X)c[X]&&T(X);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new w,r=new w,o=new w,a=new w,l=new w,c=new w,u=new w,h=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new tn(d,u,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yh,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=qi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new w,Us=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?nu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.data.array)}},oh=new w,Y0=new w,j0=new pt,bi=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=oh.subVectors(n,t).cross(Y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||j0.getNormalMatrix(e),s=this.coplanarPoint(oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Z0=0,On=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=xo,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ch,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kc,this.stencilZFail=kc,this.stencilZPass=kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bn=class extends On{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qr,Zo=new w,Yr=new w,jr=new w,Zr=new je,Jo=new je,dm=new nt,vc=new w,Ko=new w,Mc=new w,Jf=new je,ah=new je,Kf=new je,Yn=class extends Gt{constructor(e=new Bn){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new $t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ur(t,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Us(n,3,0,!1)),qr.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=qr,this.material=e,this.center=new je(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),dm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-jr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ec(vc.set(-.5,-.5,0),jr,o,Yr,s,r),Ec(Ko.set(.5,-.5,0),jr,o,Yr,s,r),Ec(Mc.set(.5,.5,0),jr,o,Yr,s,r),Jf.set(0,0),ah.set(1,0),Kf.set(1,1);let a=e.ray.intersectTriangle(vc,Ko,Mc,!1,Zo);if(a===null&&(Ec(Ko.set(-.5,.5,0),jr,o,Yr,s,r),ah.set(0,1),a=e.ray.intersectTriangle(vc,Mc,Ko,!1,Zo),a===null))return;let l=e.ray.origin.distanceTo(Zo);l<e.near||l>e.far||t.push({distance:l,point:Zo.clone(),uv:ls.getInterpolation(Zo,vc,Ko,Mc,Jf,ah,Kf,new je),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ec(i,e,t,n,s,r){Zr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Jo.x=r*Zr.x-s*Zr.y,Jo.y=s*Zr.x+r*Zr.y):Jo.copy(Zr),i.copy(e),i.x+=Jo.x,i.y+=Jo.y,i.applyMatrix4(dm)}var as=new w,ch=new w,Sc=new w,bc=new w,Fs=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ch.copy(e).add(t).multiplyScalar(.5),Sc.copy(t).sub(e).normalize(),bc.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sc),a=bc.dot(this.direction),l=-bc.dot(Sc),c=bc.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ch).addScaledVector(Sc,d),f}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,M=n.y-o.y,A=n.z-o.z,E=Math.abs(l),P=Math.abs(c),C=Math.abs(u),_,T,X,O,q,G,ee,y,$,Q,W,le;if(E>=P&&E>=C?(X=l,G=h,$=p,le=g,l>=0?(_=c,T=u,O=d,q=f,ee=x,y=m,Q=M,W=A):(_=u,T=c,O=f,q=d,ee=m,y=x,Q=A,W=M)):P>=C?(X=c,G=d,$=x,le=M,c>=0?(_=u,T=l,O=f,q=h,ee=m,y=p,Q=A,W=g):(_=l,T=u,O=h,q=f,ee=p,y=m,Q=g,W=A)):(X=u,G=f,$=m,le=A,u>=0?(_=l,T=c,O=h,q=d,ee=p,y=x,Q=g,W=M):(_=c,T=l,O=d,q=h,ee=x,y=p,Q=M,W=g)),X===0)return null;let D=_/X,ne=T/X,ie=1/X,I=O-D*G,de=q-ne*G,te=ee-D*$,pe=y-ne*$,ge=Q-D*le,se=W-ne*le,he=ge*pe-se*te,me=I*se-de*ge,we=te*de-pe*I;if(s){if(he<0||me<0||we<0)return null}else if((he<0||me<0||we<0)&&(he>0||me>0||we>0))return null;let Ie=he+me+we;if(Ie===0)return null;let Ue=ie*(he*G+me*$+we*le);return(Ie>0?Ue<0:Ue>0)?null:this.at(Ue/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$f=new nt,tr=new Fs,wc=new Kn,Qf=new w,Tc=new w,Ac=new w,Rc=new w,lh=new w,Cc=new w,ep=new w,Ic=new w,_e=class extends Gt{constructor(e=new $t,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Cc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(lh.fromBufferAttribute(h,e),o?Cc.addScaledVector(lh,u):Cc.addScaledVector(lh.sub(t),u))}t.add(Cc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(r),tr.copy(e.ray).recast(e.near),!(wc.containsPoint(tr.origin)===!1&&(tr.intersectSphere(wc,Qf)===null||tr.origin.distanceToSquared(Qf)>(e.far-e.near)**2))&&($f.copy(r).invert(),tr.copy(e.ray).applyMatrix4($f),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=M,P=A;E<P;E+=3){let C=a.getX(E),_=a.getX(E+1),T=a.getX(E+2);s=Pc(this,g,e,n,c,u,h,C,_,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=a.getX(m),A=a.getX(m+1),E=a.getX(m+2);s=Pc(this,o,e,n,c,u,h,M,A,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=M,P=A;E<P;E+=3){let C=E,_=E+1,T=E+2;s=Pc(this,g,e,n,c,u,h,C,_,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=m,A=m+1,E=m+2;s=Pc(this,o,e,n,c,u,h,M,A,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function J0(i,e,t,n,s,r,o,a){let l;if(e.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Wi,a),l===null)return null;Ic.copy(a),Ic.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ic);return c<t.near||c>t.far?null:{distance:c,point:Ic.clone(),object:i}}function Pc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Tc),i.getVertexPosition(l,Ac),i.getVertexPosition(c,Rc);let u=J0(i,e,t,n,Tc,Ac,Rc,ep);if(u){let h=new w;ls.getBarycoord(ep,Tc,Ac,Rc,h),s&&(u.uv=ls.getInterpolatedAttribute(s,a,l,c,h,new je)),r&&(u.uv1=ls.getInterpolatedAttribute(r,a,l,c,h,new je)),o&&(u.normal=ls.getInterpolatedAttribute(o,a,l,c,h,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new w,materialIndex:0};ls.getNormal(Tc,Ac,Rc,d.normal),u.face=d,u.barycoord=h}return u}var $o=new kt,tp=new kt,np=new kt,K0=new kt,ip=new nt,Lc=new w,uh=new Kn,sp=new nt,hh=new Fs,da=class extends _e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mh,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lc),this.boundingBox.expandByPoint(Lc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lc),this.boundingSphere.expandByPoint(Lc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uh.copy(this.boundingSphere),uh.applyMatrix4(s),e.ray.intersectsSphere(uh)!==!1&&(sp.copy(s).invert(),hh.copy(e.ray).applyMatrix4(sp),!(this.boundingBox!==null&&hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new kt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;tp.fromBufferAttribute(s.attributes.skinIndex,e),np.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($o.copy(t),t.set(0,0,0,0)):($o.set(t.x,t.y,t.z,1),t.set(0,0,0)),$o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=np.getComponent(r);if(o!==0){let a=tp.getComponent(r);ip.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(K0.copy($o).applyMatrix4(ip),o)}}return t.isVector4&&(t.w=$o.w),t.applyMatrix4(this.bindMatrixInverse)}},uo=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ho=class extends yn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=dn,u=dn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rp=new nt,$0=new nt,fa=class i{constructor(e=[],t=[]){this.uuid=qi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:$0;rp.multiplyMatrices(a,t[r]),rp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ho(t,e,e,pi,ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Je("Skeleton: No bone found with UUID:",r),o=new uo),this.bones.push(o),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ds=class extends tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new nt,op=new nt,Dc=[],ap=new ln,Q0=new nt,Qo=new _e,ea=new Kn,Hn=class extends _e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),ap.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),ea.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),op.multiplyMatrices(n,Jr),Qo.matrixWorld=op,Qo.raycast(e,Dc);for(let o=0,a=Dc.length;o<a;o++){let l=Dc[o];l.instanceId=r,l.object=this,t.push(l)}Dc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ho(new Float32Array(s*this.count),s,this.count,Ml,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nr=new Kn,ex=new je(.5,.5),Nc=new w,Os=class{constructor(e=new bi,t=new bi,n=new bi,s=new bi,r=new bi,o=new bi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],A=r[13],E=r[14],P=r[15];if(s[0].setComponents(c-o,f-u,g-p,P-M).normalize(),s[1].setComponents(c+o,f+u,g+p,P+M).normalize(),s[2].setComponents(c+a,f+h,g+x,P+A).normalize(),s[3].setComponents(c-a,f-h,g-x,P-A).normalize(),n)s[4].setComponents(l,d,m,E).normalize(),s[5].setComponents(c-l,f-d,g-m,P-E).normalize();else if(s[4].setComponents(c-l,f-d,g-m,P-E).normalize(),t===fi)s[5].setComponents(c+l,f+d,g+m,P+E).normalize();else if(t===so)s[5].setComponents(l,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);let t=ex.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Nc.x=s.normal.x>0?e.max.x:e.min.x,Nc.y=s.normal.y>0?e.max.y:e.min.y,Nc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new nt,Qc=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Os),n[s].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Os),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Bs=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},el=new w,tl=new w,lp=new nt,ta=new Fs,Uc=new Kn,dh=new w,up=new w,hr=class extends Gt{constructor(e=new $t,t=new Bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)el.fromBufferAttribute(t,s-1),tl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=el.distanceTo(tl);e.setAttribute("lineDistance",new Ht(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(s),Uc.radius+=r,e.ray.intersectsSphere(Uc)===!1)return;lp.copy(s).invert(),ta.copy(e.ray).applyMatrix4(lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),M=u.getX(x+1),A=Fc(this,e,ta,l,g,M,x);A&&t.push(A)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=Fc(this,e,ta,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=Fc(this,e,ta,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Fc(this,e,ta,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(el.fromBufferAttribute(a,s),tl.fromBufferAttribute(a,r),t.distanceSqToSegment(el,tl,dh,up)>n)return;dh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(dh);if(!(c<e.near||c>e.far))return{distance:c,point:up.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var hp=new w,dp=new w,dr=class extends hr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hp.fromBufferAttribute(t,s),dp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hp.distanceTo(dp);e.setAttribute("lineDistance",new Ht(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pa=class extends hr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},zi=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fp=new nt,xh=new Fs,Oc=new Kn,Bc=new w,fs=class extends Gt{constructor(e=new $t,t=new zi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(s),Oc.radius+=r,e.ray.intersectsSphere(Oc)===!1)return;fp.copy(s).invert(),xh.copy(e.ray).applyMatrix4(fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Bc.fromBufferAttribute(h,m),pp(Bc,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Bc.fromBufferAttribute(h,p),pp(Bc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pp(i,e,t,n,s,r,o){let a=xh.distanceSqToPoint(i);if(a<t){let l=new w;xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ma=class extends yn{constructor(e=[],t=vr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vn=class extends yn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends yn{constructor(e,t,n=Ri,s,r,o,a=dn,l=dn,c,u=hs,h=1){if(u!==hs&&u!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends ps{constructor(e,t=Ri,n=vr,s,r,o=dn,a=dn,l,c=hs){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ye=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(h,2));function p(x,m,g,M,A,E,P,C,_,T,X){let O=E/_,q=P/T,G=E/2,ee=P/2,y=C/2,$=_+1,Q=T+1,W=0,le=0,D=new w;for(let ne=0;ne<Q;ne++){let ie=ne*q-ee;for(let I=0;I<$;I++){let de=I*O-G;D[x]=de*M,D[m]=ie*A,D[g]=y,c.push(D.x,D.y,D.z),D[x]=0,D[m]=0,D[g]=C>0?1:-1,u.push(D.x,D.y,D.z),h.push(I/_),h.push(1-ne/T),W+=1}}for(let ne=0;ne<T;ne++)for(let ie=0;ie<_;ie++){let I=d+ie+$*ne,de=d+ie+$*(ne+1),te=d+(ie+1)+$*(ne+1),pe=d+(ie+1)+$*ne;l.push(I,de,pe),l.push(de,te,pe),le+=6}a.addGroup(f,le,X),f+=le,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ti=class i extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new w,u=new je;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class i extends $t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],m=n/2,g=0;M(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function M(){let E=new w,P=new w,C=0,_=(t-e)/n;for(let T=0;T<=r;T++){let X=[],O=T/r,q=O*(t-e)+e;for(let G=0;G<=s;G++){let ee=G/s,y=ee*l+a,$=Math.sin(y),Q=Math.cos(y);P.x=q*$,P.y=-O*n+m,P.z=q*Q,h.push(P.x,P.y,P.z),E.set($,_,Q).normalize(),d.push(E.x,E.y,E.z),f.push(ee,1-O),X.push(p++)}x.push(X)}for(let T=0;T<s;T++)for(let X=0;X<r;X++){let O=x[X][T],q=x[X+1][T],G=x[X+1][T+1],ee=x[X][T+1];(e>0||X!==0)&&(u.push(O,q,ee),C+=3),(t>0||X!==r-1)&&(u.push(q,G,ee),C+=3)}c.addGroup(g,C,0),g+=C}function A(E){let P=p,C=new je,_=new w,T=0,X=E===!0?e:t,O=E===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,m*O,0),d.push(0,O,0),f.push(.5,.5),p++;let q=p;for(let G=0;G<=s;G++){let y=G/s*l+a,$=Math.cos(y),Q=Math.sin(y);_.x=X*Q,_.y=m*O,_.z=X*$,h.push(_.x,_.y,_.z),d.push(0,O,0),C.x=$*.5+.5,C.y=Q*.5*O+.5,f.push(C.x,C.y),p++}for(let G=0;G<s;G++){let ee=P+G,y=q+G;E===!0?u.push(y,y+1,ee):u.push(y+1,y,ee),T+=3}c.addGroup(g,T,E===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ai=class i extends Ot{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fn=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let M=g*d-o;for(let A=0;A<c;A++){let E=A*h-r;p.push(E,-M,0),x.push(0,0,1),m.push(A/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let A=M+c*g,E=M+c*(g+1),P=M+1+c*(g+1),C=M+1+c*g;f.push(A,E,C),f.push(E,P,C)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var sn=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new w,d=new w,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],A=g/n,E=o+A*a,P=e*Math.cos(E),C=Math.sqrt(e*e-P*P),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let X=T/t,O=s+X*r;h.x=-C*Math.cos(O),h.y=P,h.z=C*Math.sin(O),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(X+_,1-A),M.push(c++)}u.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let A=u[g][M+1],E=u[g][M],P=u[g+1][M],C=u[g+1][M+1];(g!==0||o>0)&&f.push(A,E,C),(g!==n-1||l<Math.PI)&&f.push(E,P,C)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fr=class i extends $t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new w,f=new w,p=new w;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let M=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,M=(s+1)*(x-1)+m-1,A=(s+1)*(x-1)+m,E=(s+1)*x+m;l.push(g,M,E),l.push(M,A,E)}this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(mp(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(mp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let s in n)e[s]=n[s]}return e}function mp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var fm={clone:Sr,merge:Vn},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=tx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new w().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nl=class extends Vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ft=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jn=class extends ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return rr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){rr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zn=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},il=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function sx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function gp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function rx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ir,endingEnd:ir}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sr:r=e,a=2*t-n;break;case ra:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sr:o=e,l=2*n-t;break;case ra:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,A=(-1-f)*m+(1.5+f)*x+.5*p,E=f*m-f*x;for(let P=0;P!==a;++P)r[P]=g*o[u+P]+M*o[c+P]+A*o[l+P]+E*o[h+P];return r}},_a=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},ol=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends ki{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,M=h[g],A=h[g+1],E=e*d+p*2,P=u[E],C=u[E+1],_=ax(n,t,M,P,s);r[p]=pm(_,x,A,C,m)}return r}};function pm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ox(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ax(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=pm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ox(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var $n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),na(e.settings)&&(n.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case ar:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break;case gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return ar;case this.InterpolantFactoryMethodSmooth:return Vc;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;na(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;na(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ct("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _p(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=ar;var ms=class extends $n{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=or;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="color";var gs=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="number";var cl=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)dt.slerpFlat(r,0,o,c-a,o,c,l);return r}},xs=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends $n{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=or;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Hs.prototype.ValueTypeName="vector";var pr=class{constructor(e="",t=-1,n=[],s=tu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=qi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(lx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push($n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=sx(l);l=gp(l,1,u),c=gp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new gs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function cx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gs;case"vector":case"vector2":case"vector3":case"vector4":return Hs;case"color":return ya;case"quaternion":return xs;case"bool":case"boolean":return ms;case"string":return _s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function lx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=cx(i.type);if(i.times===void 0){let n=[],s=[];rx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),na(i.settings)&&(t.settings={inTangents:Ns(i.settings.inTangents,Float32Array),outTangents:Ns(i.settings.outTangents,Float32Array)}),t}var Bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(yp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!yp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function yp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ll=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new ll,Gi=class{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs={},_h=class extends Error{constructor(e,t){super(e),this.response=t}},fo=class extends Gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Bi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(cs[e]!==void 0){cs[e].push({onLoad:t,onProgress:n,onError:s});return}cs[e]=[],cs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=cs[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){M();function M(){h.read().then(({done:A,value:E})=>{if(A)g.close();else{x+=E.byteLength;let P=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let C=0,_=u.length;C<_;C++){let T=u[C];T.onProgress&&T.onProgress(P)}g.enqueue(E),M()}},A=>{g.error(A)})}}});return new Response(m)}else throw new _h(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Bi.add(`file:${e}`,c);let u=cs[e];delete cs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=cs[e];if(u===void 0)throw this.manager.itemError(e),c;delete cs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Kr=new WeakMap,ul=class extends Gi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Bi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Kr.get(o);h===void 0&&(h=[],Kr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=ro("img");function l(){u(),t&&t(this);let h=Kr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Kr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Bi.remove(`image:${e}`);let d=Kr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Kr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var va=class extends Gi{constructor(e){super(e)}load(e,t,n,s){let r=new yn,o=new ul(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},mr=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ma=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fh=new nt,vp=new w,Mp=new w,po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(vp),Mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===so||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hc=new w,zc=new dt,Oi=new w,Ea=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hc,zc,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,zc,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Hc,zc,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,zc,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ds=new w,Ep=new je,Sp=new je,xn=class extends Ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,Ep,Sp),t.subVectors(Sp,Ep)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yh=class extends po{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=cr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},gr=class extends mr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vh=class extends po{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},ys=class extends mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xr=class extends Ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mh=class extends po{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ph=new WeakMap,Sa=class extends Gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Bi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{ph.has(o)===!0?(s&&s(ph.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Bi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ph.set(l,c),Bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Bi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $r=-90,Qr=1,mo=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn($r,Qr,e,t);s.layers=this.layers,this.add(s);let r=new xn($r,Qr,e,t);r.layers=this.layers,this.add(r);let o=new xn($r,Qr,e,t);o.layers=this.layers,this.add(o);let a=new xn($r,Qr,e,t);a.layers=this.layers,this.add(a);let l=new xn($r,Qr,e,t);l.layers=this.layers,this.add(l);let c=new xn($r,Qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hl=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){dt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;dt.multiplyQuaternionsFlat(e,o,e,t,e,n),dt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},ed="\\[\\]\\.:\\/",ux=new RegExp("["+ed+"]","g"),td="[^"+ed+"]",hx="[^"+ed.replace("\\.","")+"]",dx=/((?:WC+[\/:])*)/.source.replace("WC",td),fx=/(WCOD+)?/.source.replace("WCOD",hx),px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),gx=new RegExp("^"+dx+fx+px+mx+"$"),xx=["material","materials","bones","map"],Eh=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ux,"")}static parseTrackName(e){let t=gx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Eh;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:ir,endingEnd:ir};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Jp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case $p:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case tu:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Kp;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===ks){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=sr,s.endingEnd=sr):(e?s.endingStart=this.zeroSlopeAtStart?sr:ir:s.endingStart=ra,t?s.endingEnd=this.zeroSlopeAtEnd?sr:ir:s.endingEnd=ra)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},_x=new Float32Array(1),Ms=class extends wi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,p=u[f];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;p=new dl(Yt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new _a(new Float32Array(2),new Float32Array(2),1,_x),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?pr.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=tu),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new fl(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?pr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var bp=new nt,ba=class{constructor(e,t,n=0,s=1/0){this.ray=new Fs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(e,t=!0,n=[]){return Sh(e,this,n,t),n.sort(wp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Sh(e[s],this,n,t);return n.sort(wp),n}};function wp(i,e){return i.distance-e.distance}function Sh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Sh(r[o],e,t,!0)}}var wa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Je("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var bh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function nd(i,e,t,n){let s=yx(n);switch(t){case Vh:return i*e;case Ml:return i*e/s.components*s.byteLength;case El:return i*e/s.components*s.byteLength;case Vs:return i*e*2/s.components*s.byteLength;case Sl:return i*e*2/s.components*s.byteLength;case kh:return i*e*3/s.components*s.byteLength;case pi:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Rl:return Math.max(i,16)*Math.max(e,8)/4;case wl:case Al:return Math.max(i,8)*Math.max(e,8)/2;case Cl:case Il:case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:case La:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Da:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yx(i){switch(i){case ei:case Oh:return{byteLength:1,components:1};case vo:case Bh:case Ci:return{byteLength:2,components:1};case yl:case vl:return{byteLength:2,components:4};case Ri:case _l:case ai:return{byteLength:4,components:1};case Hh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Om(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ex=`#ifdef USE_ALPHAHASH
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
}`,vt={alphahash_fragment:Ex,alphahash_pars_fragment:Sx,alphamap_fragment:bx,alphamap_pars_fragment:wx,alphatest_fragment:Tx,alphatest_pars_fragment:Ax,aomap_fragment:Rx,aomap_pars_fragment:Cx,batching_pars_vertex:Ix,batching_vertex:Px,begin_vertex:Lx,beginnormal_vertex:Dx,bsdfs:Nx,iridescence_fragment:Ux,bumpmap_pars_fragment:Fx,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:Bx,clipping_planes_pars_vertex:Hx,clipping_planes_vertex:zx,color_fragment:Vx,color_pars_fragment:kx,color_pars_vertex:Gx,color_vertex:Wx,common:Xx,defaultnormal_vertex:qx,displacementmap_pars_vertex:Yx,displacementmap_vertex:jx,emissivemap_fragment:Zx,emissivemap_pars_fragment:Jx,colorspace_fragment:Kx,colorspace_pars_fragment:$x,envmap_fragment:Qx,envmap_common_pars_fragment:e_,envmap_pars_fragment:t_,envmap_pars_vertex:n_,envmap_physical_pars_fragment:f_,envmap_vertex:i_,fog_vertex:s_,fog_pars_vertex:r_,fog_fragment:o_,fog_pars_fragment:a_,gradientmap_pars_fragment:c_,lightmap_pars_fragment:l_,lights_lambert_fragment:u_,lights_lambert_pars_fragment:h_,lights_pars_begin:d_,lights_toon_fragment:p_,lights_toon_pars_fragment:m_,lights_phong_fragment:g_,lights_phong_pars_fragment:x_,lights_physical_fragment:__,lights_physical_pars_fragment:y_,lights_fragment_begin:v_,lights_fragment_maps:M_,lights_fragment_end:E_,lightprobes_pars_fragment:S_,logdepthbuf_fragment:b_,logdepthbuf_pars_fragment:w_,logdepthbuf_pars_vertex:T_,logdepthbuf_vertex:A_,map_fragment:R_,map_pars_fragment:C_,map_particle_fragment:I_,map_particle_pars_fragment:P_,metalnessmap_fragment:L_,metalnessmap_pars_fragment:D_,morphinstance_vertex:N_,morphcolor_vertex:U_,morphnormal_vertex:F_,morphtarget_pars_vertex:O_,morphtarget_vertex:B_,normal_fragment_begin:H_,normal_fragment_maps:z_,normal_pars_fragment:V_,normal_pars_vertex:k_,normal_vertex:G_,normalmap_pars_fragment:W_,clearcoat_normal_fragment_begin:X_,clearcoat_normal_fragment_maps:q_,clearcoat_pars_fragment:Y_,iridescence_pars_fragment:j_,opaque_fragment:Z_,packing:J_,premultiplied_alpha_fragment:K_,project_vertex:$_,dithering_fragment:Q_,dithering_pars_fragment:ey,roughnessmap_fragment:ty,roughnessmap_pars_fragment:ny,shadowmap_pars_fragment:iy,shadowmap_pars_vertex:sy,shadowmap_vertex:ry,shadowmask_pars_fragment:oy,skinbase_vertex:ay,skinning_pars_vertex:cy,skinning_vertex:ly,skinnormal_vertex:uy,specularmap_fragment:hy,specularmap_pars_fragment:dy,tonemapping_fragment:fy,tonemapping_pars_fragment:py,transmission_fragment:my,transmission_pars_fragment:gy,uv_pars_fragment:xy,uv_pars_vertex:_y,uv_vertex:yy,worldpos_vertex:vy,background_vert:My,background_frag:Ey,backgroundCube_vert:Sy,backgroundCube_frag:by,cube_vert:wy,cube_frag:Ty,depth_vert:Ay,depth_frag:Ry,distance_vert:Cy,distance_frag:Iy,equirect_vert:Py,equirect_frag:Ly,linedashed_vert:Dy,linedashed_frag:Ny,meshbasic_vert:Uy,meshbasic_frag:Fy,meshlambert_vert:Oy,meshlambert_frag:By,meshmatcap_vert:Hy,meshmatcap_frag:zy,meshnormal_vert:Vy,meshnormal_frag:ky,meshphong_vert:Gy,meshphong_frag:Wy,meshphysical_vert:Xy,meshphysical_frag:qy,meshtoon_vert:Yy,meshtoon_frag:jy,points_vert:Zy,points_frag:Jy,shadow_vert:Ky,shadow_frag:$y,sprite_vert:Qy,sprite_frag:ev},Be={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},ji={basic:{uniforms:Vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Vn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Vn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Vn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Vn([Be.points,Be.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Vn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Vn([Be.common,Be.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Vn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Vn([Be.sprite,Be.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Vn([Be.common,Be.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Vn([Be.lights,Be.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};ji.physical={uniforms:Vn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var su={r:0,b:0,g:0},tv=new nt,Bm=new pt;Bm.set(-1,0,0,0,1,0,0,0,1);function nv(i,e,t,n,s,r){let o=new Ve(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let E=M.backgroundBlurriness>0;A=e.get(A,E)}return A}function p(M){let A=!1,E=f(M);E===null?m(o,a):E&&E.isColor&&(m(E,1),A=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,A){let E=f(A);E&&E.isCubeTexture?(c===void 0&&(c=new _e(new Ye(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:Sr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,C,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(A.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bm),c.material.toneMapped=Et.getTransfer(E.colorSpace)!==Bt,(u!==E||h!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new _e(new fn(2,2),new Vi({name:"BackgroundMaterial",uniforms:Sr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Et.getTransfer(E.colorSpace)!==Bt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,A){M.getRGB(su,Qh(i)),t.buffers.color.setClear(su.r,su.g,su.b,A,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,A=1){o.set(M),a=A,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:p,addToRenderList:x,dispose:g}}function iv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(q,G,ee,y,$){let Q=!1,W=h(q,y,ee,G);r!==W&&(r=W,c(r.object)),Q=f(q,y,ee,$),Q&&p(q,y,ee,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,E(q,G,ee,y),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(q){return i.bindVertexArray(q)}function u(q){return i.deleteVertexArray(q)}function h(q,G,ee,y){let $=y.wireframe===!0,Q=n[G.id];Q===void 0&&(Q={},n[G.id]=Q);let W=q.isInstancedMesh===!0?q.id:0,le=Q[W];le===void 0&&(le={},Q[W]=le);let D=le[ee.id];D===void 0&&(D={},le[ee.id]=D);let ne=D[$];return ne===void 0&&(ne=d(l()),D[$]=ne),ne}function d(q){let G=[],ee=[],y=[];for(let $=0;$<t;$++)G[$]=0,ee[$]=0,y[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:ee,attributeDivisors:y,object:q,attributes:{},index:null}}function f(q,G,ee,y){let $=r.attributes,Q=G.attributes,W=0,le=ee.getAttributes();for(let D in le)if(le[D].location>=0){let ie=$[D],I=Q[D];if(I===void 0&&(D==="instanceMatrix"&&q.instanceMatrix&&(I=q.instanceMatrix),D==="instanceColor"&&q.instanceColor&&(I=q.instanceColor)),ie===void 0||ie.attribute!==I||I&&ie.data!==I.data)return!0;W++}return r.attributesNum!==W||r.index!==y}function p(q,G,ee,y){let $={},Q=G.attributes,W=0,le=ee.getAttributes();for(let D in le)if(le[D].location>=0){let ie=Q[D];ie===void 0&&(D==="instanceMatrix"&&q.instanceMatrix&&(ie=q.instanceMatrix),D==="instanceColor"&&q.instanceColor&&(ie=q.instanceColor));let I={};I.attribute=ie,ie&&ie.data&&(I.data=ie.data),$[D]=I,W++}r.attributes=$,r.attributesNum=W,r.index=y}function x(){let q=r.newAttributes;for(let G=0,ee=q.length;G<ee;G++)q[G]=0}function m(q){g(q,0)}function g(q,G){let ee=r.newAttributes,y=r.enabledAttributes,$=r.attributeDivisors;ee[q]=1,y[q]===0&&(i.enableVertexAttribArray(q),y[q]=1),$[q]!==G&&(i.vertexAttribDivisor(q,G),$[q]=G)}function M(){let q=r.newAttributes,G=r.enabledAttributes;for(let ee=0,y=G.length;ee<y;ee++)G[ee]!==q[ee]&&(i.disableVertexAttribArray(ee),G[ee]=0)}function A(q,G,ee,y,$,Q,W){W===!0?i.vertexAttribIPointer(q,G,ee,$,Q):i.vertexAttribPointer(q,G,ee,y,$,Q)}function E(q,G,ee,y){x();let $=y.attributes,Q=ee.getAttributes(),W=G.defaultAttributeValues;for(let le in Q){let D=Q[le];if(D.location>=0){let ne=$[le];if(ne===void 0&&(le==="instanceMatrix"&&q.instanceMatrix&&(ne=q.instanceMatrix),le==="instanceColor"&&q.instanceColor&&(ne=q.instanceColor)),ne!==void 0){let ie=ne.normalized,I=ne.itemSize,de=e.get(ne);if(de===void 0)continue;let te=de.buffer,pe=de.type,ge=de.bytesPerElement,se=pe===i.INT||pe===i.UNSIGNED_INT||ne.gpuType===_l;if(ne.isInterleavedBufferAttribute){let he=ne.data,me=he.isInterleavedBuffer===!0?he.stride:he.itemSize,we=ne.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ie=0;Ie<D.locationSize;Ie++)g(D.location+Ie,he.meshPerAttribute);q.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ie=0;Ie<D.locationSize;Ie++)m(D.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ie=0;Ie<D.locationSize;Ie++)A(D.location+Ie,I/D.locationSize,pe,ie,me*ge,(we+I/D.locationSize*Ie)*ge,se)}else{if(ne.isInstancedBufferAttribute){for(let he=0;he<D.locationSize;he++)g(D.location+he,ne.meshPerAttribute);q.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let he=0;he<D.locationSize;he++)m(D.location+he);i.bindBuffer(i.ARRAY_BUFFER,te);for(let he=0;he<D.locationSize;he++)A(D.location+he,I/D.locationSize,pe,ie,I*ge,I/D.locationSize*he*ge,se)}}else if(W!==void 0){let ie=W[le];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(D.location,ie);break;case 3:i.vertexAttrib3fv(D.location,ie);break;case 4:i.vertexAttrib4fv(D.location,ie);break;default:i.vertexAttrib1fv(D.location,ie)}}}}M()}function P(){X();for(let q in n){let G=n[q];for(let ee in G){let y=G[ee];for(let $ in y){let Q=y[$];for(let W in Q)u(Q[W].object),delete Q[W];delete y[$]}}delete n[q]}}function C(q){if(n[q.id]===void 0)return;let G=n[q.id];for(let ee in G){let y=G[ee];for(let $ in y){let Q=y[$];for(let W in Q)u(Q[W].object),delete Q[W];delete y[$]}}delete n[q.id]}function _(q){for(let G in n){let ee=n[G];for(let y in ee){let $=ee[y];if($[q.id]===void 0)continue;let Q=$[q.id];for(let W in Q)u(Q[W].object),delete Q[W];delete $[q.id]}}}function T(q){for(let G in n){let ee=n[G],y=q.isInstancedMesh===!0?q.id:0,$=ee[y];if($!==void 0){for(let Q in $){let W=$[Q];for(let le in W)u(W[le].object),delete W[le];delete $[Q]}delete ee[y],Object.keys(ee).length===0&&delete n[G]}}}function X(){O(),o=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:X,resetDefaultState:O,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function sv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function rv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==pi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ei&&_!==ai&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:E,maxSamples:P,samples:C}}function ov(i){let e=this,t=null,n=0,s=!1,r=!1,o=new bi,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,A=M*4,E=g.clippingState||null;l.value=E,E=u(p,d,A,f);for(let P=0;P!==A;++P)E[P]=t[P];g.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,E=f;A!==x;++A,E+=4)o.copy(h[A]).applyMatrix4(M,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Ha=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:_r});r.uniforms.tEquirect.value=t;let o=new _e(s,r),a=t.minFilter;return t.minFilter===Qn&&(t.minFilter=_n),new mo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},gm=256,av=3,cv=20,Hm=256,zm=16,lv=3,uv=new w,hv=new Ve,So=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new _e(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=uv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(hv));let m=new mo(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gm,Jh(e))}_fromTexture(e,t){e.mapping===vr||e.mapping===_o?this._setSize(e.image.length===0?gm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xm(e,!1,!1),n=Math.log2(e)-av;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===vr||e.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_m()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dv(),this._integrationMaterial=fv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-lv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Hm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function xm(i,e,t){return new Ha(i,{minFilter:Qn,generateMipmaps:e,type:Ci,colorSpace:Xn,depthBuffer:t})}function za(i,e,t){return new Vi({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:Mn,blending:_r,depthTest:!1,depthWrite:!1})}function dv(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function fv(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zm}},`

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
	`)}function pv(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function _m(){return za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ym(){return za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ml||f===gl)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ha(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ml||f===gl,x=f===vr||f===_o;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new So(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new So(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===ml?d.mapping=vr:f===gl&&(d.mapping=_o),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function gv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&rr("WebGLRenderer: "+n+" extension not supported."),s}}}function xv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.array.length:m.array.length/3-1,A=m.count>=65535?ha:ua,E=new A(Math.ceil(M/3)*6,1),P=E.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,X=0;T<M;T+=3){let O=_[T+0],q=_[T+1],G=_[T+2];P[X++]=O,P[X++]=q,P[X++]=q,P[X++]=G,P[X++]=G,P[X++]=O}}else{g=m.version;for(let _=0,T=0;_<M;_+=3){let X=_+0,O=_+1,q=_+2;P[T++]=X,P[T++]=O,P[T++]=O,P[T++]=q,P[T++]=q,P[T++]=X}}E.version=g;let C=r.get(p);C&&e.remove(C),r.set(p,E)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function _v(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vv(i,e,t){let n=new WeakMap,s=new kt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let X=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",X)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let E=a.attributes.position.count*A,P=1;E>e.maxTextureSize&&(P=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let C=new Float32Array(E*P*4*h),_=new ca(C,E,P,h);_.type=ai,_.needsUpdate=!0;let T=A*4;for(let O=0;O<h;O++){let q=m[O],G=g[O],ee=M[O],y=E*P*4*O;for(let $=0;$<q.count;$++){let Q=$*T;f===!0&&(s.fromBufferAttribute(q,$),C[y+Q+0]=s.x,C[y+Q+1]=s.y,C[y+Q+2]=s.z,C[y+Q+3]=0),p===!0&&(s.fromBufferAttribute(G,$),C[y+Q+4]=s.x,C[y+Q+5]=s.y,C[y+Q+6]=s.z,C[y+Q+7]=0),x===!0&&(s.fromBufferAttribute(ee,$),C[y+Q+8]=s.x,C[y+Q+9]=s.y,C[y+Q+10]=s.z,C[y+Q+11]=ee.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new je(E,P)},n.set(a,d),a.addEventListener("dispose",X)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Mv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Ev={[Ih]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Aa]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function Sv(i,e,t,n,s,r){let o=new oi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new $t;u.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let h=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _e(u,h),f=new xr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,A=[],E=!1;this.setSize=function(P,C){o.setSize(P,C),a!==null&&a.setSize(P,C),l!==null&&l.setSize(P,C);for(let _=0;_<A.length;_++){let T=A[_];T.setSize&&T.setSize(P,C)}},this.setEffects=function(P){A=P,E=A.length>0&&A[0].isRenderPass===!0;let C=o.width,_=o.height;A.length>0&&a===null&&(a=new oi(C,_,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new oi(C,_,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&A.some(X=>X.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new ps(C,_),r===!0&&(c.format=Es,c.type=Er)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let X=0;X<A.length;X++){let O=A[X];O.setSize&&O.setSize(C,_),T&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(P,C){if(m||P.toneMapping===Xi&&A.length===0)return!1;if(M=C,C!==null){let _=C.width,T=C.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return E===!1&&P.setRenderTarget(o),g=P.toneMapping,P.toneMapping=Xi,!0},this.hasRenderPass=function(){return E},this.end=function(P,C){P.toneMapping=g,m=!0;let _=o,T=a;for(let X=0;X<A.length;X++){let O=A[X];O.enabled!==!1&&(O.render(P,T,_,C),O.needsSwap!==!1&&(_=T,T=T===a?l:a))}if(p!==P.outputColorSpace||x!==P.toneMapping){p=P.outputColorSpace,x=P.toneMapping,h.defines={},Et.getTransfer(p)===Bt&&(h.defines.SRGB_TRANSFER="");let X=Ev[x];X&&(h.defines[X]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,P.setRenderTarget(M),P.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Vm=new yn,km=new ps(1,1),Gm=new ga(1),Wm=new ca,Xm=new $c,qm=new ma,vm=[],Mm=[],Em=new Float32Array(16),Sm=new Float32Array(9),bm=new Float32Array(4);function bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vm[s];if(r===void 0&&(r=new Float32Array(s),vm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function En(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function au(i,e){let t=Mm[e];t===void 0&&(t=new Int32Array(e),Mm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(En(t,n))return;bm.set(n),i.uniformMatrix2fv(this.addr,!1,bm),Sn(t,n)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(En(t,n))return;Sm.set(n),i.uniformMatrix3fv(this.addr,!1,Sm),Sn(t,n)}}function Iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(En(t,n))return;Em.set(n),i.uniformMatrix4fv(this.addr,!1,Em),Sn(t,n)}}function Pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function Uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function cu(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function Hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cu(km):r=Vm,t.setTexture2D(e||r,s)}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xm,s)}function Vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cu(Gm):r=qm,t.setTextureCube(e||r,s)}function kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wm,s)}function Gv(i){switch(i){case 5126:return bv;case 35664:return wv;case 35665:return Tv;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Nv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return kv}}function Wv(i,e){i.uniform1fv(this.addr,e)}function Xv(i,e){let t=bo(e,this.size,2);i.uniform2fv(this.addr,t)}function qv(i,e){let t=bo(e,this.size,3);i.uniform3fv(this.addr,t)}function Yv(i,e){let t=bo(e,this.size,4);i.uniform4fv(this.addr,t)}function jv(i,e){let t=bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zv(i,e){let t=bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jv(i,e){let t=bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kv(i,e){i.uniform1iv(this.addr,e)}function $v(i,e){i.uniform2iv(this.addr,e)}function Qv(i,e){i.uniform3iv(this.addr,e)}function eM(i,e){i.uniform4iv(this.addr,e)}function tM(i,e){i.uniform1uiv(this.addr,e)}function nM(i,e){i.uniform2uiv(this.addr,e)}function iM(i,e){i.uniform3uiv(this.addr,e)}function sM(i,e){i.uniform4uiv(this.addr,e)}function rM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cu(km):o=Vm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function oM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xm,r[o])}function aM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cu(Gm):o=qm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function cM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wm,r[o])}function lM(i){switch(i){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return jv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return Kv;case 35667:case 35671:return $v;case 35668:case 35672:return Qv;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return cM}}var rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gv(t.type)}},od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lM(t.type)}},ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function wm(i,e){i.seq.push(e),i.map[e.id]=e}function uM(i,e,t){let n=i.name,s=n.length;for(id.lastIndex=0;;){let r=id.exec(n),o=id.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wm(t,c===void 0?new rd(a,i,e):new od(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new ad(a),wm(t,h)),t=h}}}var Eo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);uM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Tm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hM=37297,dM=0;function fM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Am=new pt;function pM(i){Et._getMatrix(Am,Et.workingColorSpace,i);let e=`mat3( ${Am.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case oa:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+fM(i.getShaderSource(e),a)}else return r}function mM(i,e){let t=pM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gM={[Ih]:"Linear",[Ph]:"Reinhard",[Lh]:"Cineon",[Aa]:"ACESFilmic",[Nh]:"AgX",[Uh]:"Neutral",[Dh]:"Custom"};function xM(i,e){let t=gM[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new w;function _M(){Et.getLuminanceCoefficients(ru);let i=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function vM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function MM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ba(i){return i!==""}function Cm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Im(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var EM=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(i){return i.replace(EM,SM)}function SM(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cd(t)}var bM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(i){return i.replace(bM,wM)}function wM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var TM={[Ta]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function AM(i){return TM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RM={[_o]:"ENVMAP_MODE_REFRACTION"};function CM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":RM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var IM={[pl]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[jp]:"ENVMAP_BLENDING_ADD"};function PM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":IM[i.combine]||"ENVMAP_BLENDING_NONE"}function LM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=AM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=CM(t),h=PM(t),d=yM(t),f=vM(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ba).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ba).join(`
`),m.length>0&&(m+=`
`)):(x=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),m=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?vt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?xM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,mM("linearToOutputTexel",t.outputColorSpace),_M(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ba).join(`
`)),o=cd(o),o=Cm(o,t),o=Im(o,t),a=cd(a),a=Cm(a,t),a=Im(a,t),o=Pm(o),a=Pm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+o,A=g+m+a,E=Tm(s,s.VERTEX_SHADER,M),P=Tm(s,s.FRAGMENT_SHADER,A);s.attachShader(p,E),s.attachShader(p,P),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function C(O){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(E)||"",ee=s.getShaderInfoLog(P)||"",y=q.trim(),$=G.trim(),Q=ee.trim(),W=!0,le=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,P);else{let D=Rm(s,E,"vertex"),ne=Rm(s,P,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+y+`
`+D+`
`+ne)}else y!==""?Je("WebGLProgram: Program Info Log:",y):($===""||Q==="")&&(le=!1);le&&(O.diagnostics={runnable:W,programLog:y,vertexShader:{log:$,prefix:x},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(E),s.deleteShader(P),_=new Eo(s,p),T=MM(s,p)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(p,hM)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=P,this}var DM=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ud(e),t.set(e,n)),n}},ud=class{constructor(e){this.id=DM++,this.code=e,this.usedTimes=0}};function NM(i){return i===Vs||i===La||i===Da}function UM(i,e,t,n,s,r){let o=new co,a=new ld,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,X,O,q,G){let ee=O.fog,y=q.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?O.environment:null,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=e.get(_.envMap||$,Q),le=d[_.type],D=n.precision;_.precision!==null&&(D=n.getMaxPrecision(_.precision),D!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",D,"instead."));let ne=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,ie=ne!==void 0?ne.length:0,I=0;y.morphAttributes.position!==void 0&&(I=1),y.morphAttributes.normal!==void 0&&(I=2),y.morphAttributes.color!==void 0&&(I=3);let de,te,pe,ge;if(le){let Te=ji[le];de=Te.vertexShader,te=Te.fragmentShader}else{de=_.vertexShader,te=_.fragmentShader;let Te=a.getVertexShaderStage(_),xt=a.getFragmentShaderStage(_);a.update(_,Te,xt),pe=Te.id,ge=xt.id}let se=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),me=q.isInstancedMesh===!0,we=q.isBatchedMesh===!0,Ie=!!_.map,Ue=!!_.matcap,Fe=!!W,Pe=Fe&&W.isPMREMTexture===!0,Le=!!_.aoMap,He=!!_.lightMap,at=!!_.bumpMap&&_.wireframe===!1,xe=!!_.normalMap,Mt=!!_.displacementMap,lt=!!_.emissiveMap,Ut=!!_.metalnessMap,Ft=!!_.roughnessMap,Lt=_.anisotropy>0,Y=_.clearcoat>0,mt=_.diffuseRoughness>0,gt=_.dispersion>0,st=_.retroreflectivity>0,Ce=_.iridescence>0,nn=_.sheen>0,Qe=_.transmission>0,Ke=Lt&&!!_.anisotropyMap,N=Y&&!!_.clearcoatMap,b=Y&&!!_.clearcoatNormalMap,re=Y&&!!_.clearcoatRoughnessMap,F=mt&&!!_.diffuseRoughnessMap,U=Ce&&!!_.iridescenceMap,j=Ce&&!!_.iridescenceThicknessMap,H=nn&&!!_.sheenColorMap,z=nn&&!!_.sheenRoughnessMap,L=!!_.specularMap,k=!!_.specularColorMap,S=!!_.specularIntensityMap,V=Qe&&!!_.transmissionMap,J=Qe&&!!_.thicknessMap,ce=!!_.gradientMap,ye=!!_.alphaMap,ve=_.alphaTest>0,Se=!!_.alphaHash,be=!!_.extensions,Me=Xi;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Ee=Pe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Re={shaderID:le,shaderType:_.type,shaderName:_.name,vertexShader:de,fragmentShader:te,defines:_.defines,customVertexShaderID:pe,customFragmentShaderID:ge,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:D,batching:we,batchingColor:we&&q._colorsTexture!==null,instancing:me,instancingColor:me&&q.instanceColor!==null,instancingMorph:me&&q.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:Ue,envMap:Fe,envMapMode:Fe&&W.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?Ee.length-1:null,envMapSize:Pe?Ee[0].width:null,aoMap:Le,lightMap:He,bumpMap:at,normalMap:xe,displacementMap:Mt,emissiveMap:lt,normalMapObjectSpace:xe&&_.normalMapType===em,normalMapTangentSpace:xe&&_.normalMapType===Ua,packedNormalMap:xe&&_.normalMapType===Ua&&NM(_.normalMap.format),metalnessMap:Ut,roughnessMap:Ft,anisotropy:Lt,anisotropyMap:Ke,clearcoat:Y,clearcoatMap:N,clearcoatNormalMap:b,clearcoatRoughnessMap:re,diffuseRoughness:mt,diffuseRoughnessMap:F,dispersion:gt,retroreflection:st,iridescence:Ce,iridescenceMap:U,iridescenceThicknessMap:j,sheen:nn,sheenColorMap:H,sheenRoughnessMap:z,specularMap:L,specularColorMap:k,specularIntensityMap:S,transmission:Qe,transmissionMap:V,thicknessMap:J,gradientMap:ce,opaque:_.transparent===!1&&_.blending===xo&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:ve,alphaHash:Se,combine:_.combine,mapUv:Ie&&f(_.map.channel),aoMapUv:Le&&f(_.aoMap.channel),lightMapUv:He&&f(_.lightMap.channel),bumpMapUv:at&&f(_.bumpMap.channel),normalMapUv:xe&&f(_.normalMap.channel),displacementMapUv:Mt&&f(_.displacementMap.channel),emissiveMapUv:lt&&f(_.emissiveMap.channel),metalnessMapUv:Ut&&f(_.metalnessMap.channel),roughnessMapUv:Ft&&f(_.roughnessMap.channel),anisotropyMapUv:Ke&&f(_.anisotropyMap.channel),clearcoatMapUv:N&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:U&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:j&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:H&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:z&&f(_.sheenRoughnessMap.channel),specularMapUv:L&&f(_.specularMap.channel),specularColorMapUv:k&&f(_.specularColorMap.channel),specularIntensityMapUv:S&&f(_.specularIntensityMap.channel),transmissionMapUv:V&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:ye&&f(_.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(xe||Lt),vertexNormals:!!y.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!y.attributes.uv&&(Ie||ye),fog:!!ee,useFog:_.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||y.attributes.normal===void 0&&xe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:I,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:G.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&Et.getTransfer(_.map.colorSpace)===Bt,decodeVideoTextureEmissive:lt&&_.emissiveMap.isVideoTexture===!0&&Et.getTransfer(_.emissiveMap.colorSpace)===Bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Wt,flipSided:_.side===Mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:be&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&_.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let X in _.defines)T.push(X),T.push(_.defines[X]);return _.isRawShaderMaterial===!1&&(m(T,_),g(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let T=d[_.type],X;if(T){let O=ji[T];X=fm.clone(O.uniforms)}else X=_.uniforms;return X}function A(_,T){let X=u.get(T);return X!==void 0?++X.usedTimes:(X=new LM(i,T,_,s),c.push(X),u.set(T,X)),X}function E(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function P(_){a.remove(_)}function C(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:A,releaseProgram:E,releaseShaderCache:P,programs:c,dispose:C}}function FM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function OM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=o(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=m,M.group=g),e++,M}function l(d,f,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let A=a(d,f,p,x,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(d,f,p,x,m,g){let M=a(d,f,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(d,f){t.length>1&&t.sort(d||OM),n.length>1&&n.sort(f||Dm),s.length>1&&s.sort(f||Dm)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function BM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Nm,i.set(n,[o])):s>=r.length?(o=new Nm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function HM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Ve};break;case"SpotLight":t={position:new w,direction:new w,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new w,halfWidth:new w,halfHeight:new w};break}return i[e.id]=t,t}}}function zM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var VM=0;function kM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function GM(i){let e=new HM,t=zM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);let s=new w,r=new nt,o=new nt;function a(c){let u=0,h=0,d=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,M=0,A=0,E=0,P=0,C=0,_=0,T=0,X=0,O=0;c.sort(kM);for(let G=0,ee=c.length;G<ee;G++){let y=c[G],$=y.color,Q=y.intensity,W=y.distance,le=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Vs?le=y.shadow.map.texture:le=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)u+=$.r*Q,h+=$.g*Q,d+=$.b*Q;else if(y.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(y.sh.coefficients[D],Q);O++}else if(y.isSunLight){let D=e.get(y);if(D.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let ne=y.shadow,ie=t.get(y);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[p]=ie,n.sunShadowMap[p]=le;let I=ne.getViewportCount();for(let de=0;de<I;de++)n.sunShadowMatrix[x+de]=ne.getMatrix(de),n.sunShadowCascade[x+de]=ne._cascadeData[de];x+=I,p++}n.sun[f]=D,f++}else if(y.isDirectionalLight){let D=e.get(y);if(D.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let ne=y.shadow,ie=t.get(y);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=le,n.directionalShadowMatrix[m]=y.shadow.matrix,P++}n.directional[m]=D,m++}else if(y.isSpotLight){let D=e.get(y);D.position.setFromMatrixPosition(y.matrixWorld),D.color.copy($).multiplyScalar(Q),D.distance=W,D.coneCos=Math.cos(y.angle),D.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),D.decay=y.decay,n.spot[M]=D;let ne=y.shadow;if(y.map&&(n.spotLightMap[T]=y.map,T++,ne.updateMatrices(y),y.castShadow&&X++),n.spotLightMatrix[M]=ne.matrix,y.castShadow){let ie=t.get(y);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,n.spotShadow[M]=ie,n.spotShadowMap[M]=le,_++}M++}else if(y.isRectAreaLight){let D=e.get(y);D.color.copy($).multiplyScalar(Q),D.halfWidth.set(y.width*.5,0,0),D.halfHeight.set(0,y.height*.5,0),n.rectArea[A]=D,A++}else if(y.isPointLight){let D=e.get(y);if(D.color.copy(y.color).multiplyScalar(y.intensity),D.distance=y.distance,D.decay=y.decay,y.castShadow){let ne=y.shadow,ie=t.get(y);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,ie.shadowCameraNear=ne.camera.near,ie.shadowCameraFar=ne.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=le,n.pointShadowMatrix[g]=y.shadow.matrix,C++}n.point[g]=D,g++}else if(y.isHemisphereLight){let D=e.get(y);D.skyColor.copy(y.color).multiplyScalar(Q),D.groundColor.copy(y.groundColor).multiplyScalar(Q),n.hemi[E]=D,E++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let q=n.hash;(q.sunLength!==f||q.directionalLength!==m||q.pointLength!==g||q.spotLength!==M||q.rectAreaLength!==A||q.hemiLength!==E||q.numSunShadows!==p||q.numDirectionalShadows!==P||q.numPointShadows!==C||q.numSpotShadows!==_||q.numSpotMaps!==T||q.numLightProbes!==O)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=A,n.point.length=g,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-X,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=O,q.sunLength=f,q.directionalLength=m,q.pointLength=g,q.spotLength=M,q.rectAreaLength=A,q.hemiLength=E,q.numSunShadows=p,q.numDirectionalShadows=P,q.numPointShadows=C,q.numSpotShadows=_,q.numSpotMaps=T,q.numLightProbes=O,n.version=VM++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let E=c[M];if(E.isSunLight){let P=n.sun[h];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(g),h++}else if(E.isDirectionalLight){let P=n.directional[d];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),d++}else if(E.isSpotLight){let P=n.spot[p];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let P=n.rectArea[x];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let P=n.point[f];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Um(i){let e=new GM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function WM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Um(i),e.set(s,[a])):r>=o.length?(a=new Um(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var XM=`void main() {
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
}`,YM=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],jM=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],Fm=new nt,Oa=new w,sd=new w;function ZM(i,e,t){let n=new Os,s=new je,r=new je,o=new kt,a=new il,l=new sl,c={},u=t.maxTextureSize,h={[Wi]:Mn,[Mn]:Wi,[Wt]:Wt},d=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:XM,fragmentShader:qM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new $t;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _e(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let g=this.type;this.render=function(C,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Rp&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ta);let X=i.getRenderTarget(),O=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),G=i.state;G.setBlending(_r),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let ee=g!==this.type;ee&&_.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach($=>$.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,$=C.length;y<$;y++){let Q=C[y],W=Q.shadow;if(W===void 0){Je("WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let le=W.getFrameExtents();s.multiply(le),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,W.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=D,W.map===null||ee===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===go){if(Q.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new oi(s.x,s.y,{format:Vs,type:Ci,minFilter:_n,magFilter:_n,generateMipmaps:!1}),W.map.texture.name=Q.name+".shadowMap",W.map.depthTexture=new ps(s.x,s.y,ai),W.map.depthTexture.name=Q.name+".shadowMapDepth",W.map.depthTexture.format=hs,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=dn,W.map.depthTexture.magFilter=dn}else Q.isPointLight?(W.map=new Ha(s.x),W.map.depthTexture=new ga(s.x,Ri)):(W.map=new oi(s.x,s.y),W.map.depthTexture=new ps(s.x,s.y,Ri)),W.map.depthTexture.name=Q.name+".shadowMap",W.map.depthTexture.format=hs,this.type===Ta?(W.map.depthTexture.compareFunction=D?Xh:Wh,W.map.depthTexture.minFilter=_n,W.map.depthTexture.magFilter=_n):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=dn,W.map.depthTexture.magFilter=dn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let ne=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Q.isPointLight!==!0&&W.updateMatrices(Q,T);let ie=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let I=0;I<ne;I++){let de=W.getCamera(I);if(Q.isPointLight){let te=W.camera,pe=W.matrix,ge=Q.distance||te.far;ge!==te.far&&(te.far=ge,te.updateProjectionMatrix()),Oa.setFromMatrixPosition(Q.matrixWorld),te.position.copy(Oa),sd.copy(te.position),sd.add(YM[I]),te.up.copy(jM[I]),te.lookAt(sd),te.updateMatrixWorld(),pe.makeTranslation(-Oa.x,-Oa.y,-Oa.z),Fm.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Fm,te.coordinateSystem,te.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,I),i.clear();else{I===0&&(i.setRenderTarget(W.map),i.clear());let te=W.getViewport(I);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),G.viewport(o)}n=W.getFrustum(I),E(_,T,de,Q,ie,this.type)}W.isPointLightShadow!==!0&&this.type===go&&M(W,T),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(X,O,q)};function M(C,_){let T=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new oi(s.x,s.y,{format:Vs,type:Ci}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(_,null,T,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(_,null,T,f,x,null)}function A(C,_,T,X){let O=null,q=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(q!==void 0)O=q;else if(O=T.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let G=O.uuid,ee=_.uuid,y=c[G];y===void 0&&(y={},c[G]=y);let $=y[ee];$===void 0&&($=O.clone(),y[ee]=$,_.addEventListener("dispose",P)),O=$}if(O.visible=_.visible,O.wireframe=_.wireframe,X===go?O.side=_.shadowSide!==null?_.shadowSide:_.side:O.side=_.shadowSide!==null?_.shadowSide:h[_.side],O.alphaMap=_.alphaMap,O.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,O.map=_.map,O.clipShadows=_.clipShadows,O.clippingPlanes=_.clippingPlanes,O.clipIntersection=_.clipIntersection,O.displacementMap=_.displacementMap,O.displacementScale=_.displacementScale,O.displacementBias=_.displacementBias,O.wireframeLinewidth=_.wireframeLinewidth,O.linewidth=_.linewidth,T.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let G=i.properties.get(O);G.light=T}return O}function E(C,_,T,X,O,q){if(C.visible===!1)return;if(C.layers.test(O)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&q===go)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let y=e.update(C),$=C.material;if(Array.isArray($)){let Q=y.groups;for(let W=0,le=Q.length;W<le;W++){let D=Q[W],ne=$[D.materialIndex];if(ne&&ne.visible){let ie=A(C,ne,X,q);C.onBeforeShadow(i,C,_,T,y,ie,D),i.renderBufferDirect(T,null,y,ie,C,D),C.onAfterShadow(i,C,_,T,y,ie,D)}}}else if($.visible){let Q=A(C,$,X,q);C.onBeforeShadow(i,C,_,T,y,Q,null),i.renderBufferDirect(T,null,y,Q,C,null),C.onAfterShadow(i,C,_,T,y,Q,null)}}let ee=C.children;for(let y=0,$=ee.length;y<$;y++)E(ee[y],_,T,X,O,q)}function P(C){C.target.removeEventListener("dispose",P);for(let T in c){let X=c[T],O=C.target.uuid;O in X&&(X[O].dispose(),delete X[O])}}}function JM(i,e){function t(){let S=!1,V=new kt,J=null,ce=new kt(0,0,0,0);return{setMask:function(ye){J!==ye&&!S&&(i.colorMask(ye,ye,ye,ye),J=ye)},setLocked:function(ye){S=ye},setClear:function(ye,ve,Se,be,Me){Me===!0&&(ye*=be,ve*=be,Se*=be),V.set(ye,ve,Se,be),ce.equals(V)===!1&&(i.clearColor(ye,ve,Se,be),ce.copy(V))},reset:function(){S=!1,J=null,ce.set(-1,0,0,0)}}}function n(){let S=!1,V=!1,J=null,ce=null,ye=null;return{setReversed:function(ve){if(V!==ve){let Se=e.get("EXT_clip_control");ve?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),V=ve;let be=ye;ye=null,this.setClear(be)}},getReversed:function(){return V},setTest:function(ve){ve?he(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(ve){J!==ve&&!S&&(i.depthMask(ve),J=ve)},setFunc:function(ve){if(V&&(ve=um[ve]),ce!==ve){switch(ve){case Gc:i.depthFunc(i.NEVER);break;case Wc:i.depthFunc(i.ALWAYS);break;case Xc:i.depthFunc(i.LESS);break;case to:i.depthFunc(i.LEQUAL);break;case qc:i.depthFunc(i.EQUAL);break;case Yc:i.depthFunc(i.GEQUAL);break;case jc:i.depthFunc(i.GREATER);break;case Zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=ve}},setLocked:function(ve){S=ve},setClear:function(ve){ye!==ve&&(ye=ve,V&&(ve=1-ve),i.clearDepth(ve))},reset:function(){S=!1,J=null,ce=null,ye=null,V=!1}}}function s(){let S=!1,V=null,J=null,ce=null,ye=null,ve=null,Se=null,be=null,Me=null;return{setTest:function(Ee){S||(Ee?he(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(Ee){V!==Ee&&!S&&(i.stencilMask(Ee),V=Ee)},setFunc:function(Ee,Re,Te){(J!==Ee||ce!==Re||ye!==Te)&&(i.stencilFunc(Ee,Re,Te),J=Ee,ce=Re,ye=Te)},setOp:function(Ee,Re,Te){(ve!==Ee||Se!==Re||be!==Te)&&(i.stencilOp(Ee,Re,Te),ve=Ee,Se=Re,be=Te)},setLocked:function(Ee){S=Ee},setClear:function(Ee){Me!==Ee&&(i.clearStencil(Ee),Me=Ee)},reset:function(){S=!1,V=null,J=null,ce=null,ye=null,ve=null,Se=null,be=null,Me=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,A=null,E=null,P=null,C=null,_=null,T=new Ve(0,0,0),X=0,O=!1,q=null,G=null,ee=null,y=null,$=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,le=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(D)[1]),W=le>=1):D.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),W=le>=2);let ne=null,ie={},I=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),te=new kt().fromArray(I),pe=new kt().fromArray(de);function ge(S,V,J,ce){let ye=new Uint8Array(4),ve=i.createTexture();i.bindTexture(S,ve),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<J;Se++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(V,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(V+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return ve}let se={};se[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(to),at(!1),xe(wh),he(i.CULL_FACE),Le(_r);function he(S){u[S]!==!0&&(i.enable(S),u[S]=!0)}function me(S){u[S]!==!1&&(i.disable(S),u[S]=!1)}function we(S,V){return d[S]!==V?(i.bindFramebuffer(S,V),d[S]=V,S===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=V),S===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=V),!0):!1}function Ie(S,V){let J=p,ce=!1;if(S){J=f.get(V),J===void 0&&(J=[],f.set(V,J));let ye=S.textures;if(J.length!==ye.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Se=ye.length;ve<Se;ve++)J[ve]=i.COLOR_ATTACHMENT0+ve;J.length=ye.length,ce=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ce=!0);ce&&i.drawBuffers(J)}function Ue(S){return x!==S?(i.useProgram(S),x=S,!0):!1}let Fe={[yr]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};Fe[Lp]=i.MIN,Fe[Dp]=i.MAX;let Pe={[Np]:i.ZERO,[Up]:i.ONE,[Fp]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[zp]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[Op]:i.ONE_MINUS_SRC_COLOR,[Ch]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[Hp]:i.ONE_MINUS_DST_ALPHA,[Gp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(S,V,J,ce,ye,ve,Se,be,Me,Ee){if(S===_r){m===!0&&(me(i.BLEND),m=!1);return}if(m===!1&&(he(i.BLEND),m=!0),S!==Cp){if(S!==g||Ee!==O){if((M!==yr||P!==yr)&&(i.blendEquation(i.FUNC_ADD),M=yr,P=yr),Ee)switch(S){case xo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",S);break}else switch(S){case xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",S);break}A=null,E=null,C=null,_=null,T.set(0,0,0),X=0,g=S,O=Ee}return}ye=ye||V,ve=ve||J,Se=Se||ce,(V!==M||ye!==P)&&(i.blendEquationSeparate(Fe[V],Fe[ye]),M=V,P=ye),(J!==A||ce!==E||ve!==C||Se!==_)&&(i.blendFuncSeparate(Pe[J],Pe[ce],Pe[ve],Pe[Se]),A=J,E=ce,C=ve,_=Se),(be.equals(T)===!1||Me!==X)&&(i.blendColor(be.r,be.g,be.b,Me),T.copy(be),X=Me),g=S,O=!1}function He(S,V){S.side===Wt?me(i.CULL_FACE):he(i.CULL_FACE);let J=S.side===Mn;V&&(J=!J),at(J),S.blending===xo&&S.transparent===!1?Le(_r):Le(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),o.setFunc(S.depthFunc),o.setTest(S.depthTest),o.setMask(S.depthWrite),r.setMask(S.colorWrite);let ce=S.stencilWrite;a.setTest(ce),ce&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),lt(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(S){q!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),q=S)}function xe(S){S!==Tp?(he(i.CULL_FACE),S!==G&&(S===wh?i.cullFace(i.BACK):S===Ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),G=S}function Mt(S){S!==ee&&(W&&i.lineWidth(S),ee=S)}function lt(S,V,J){S?(he(i.POLYGON_OFFSET_FILL),(y!==V||$!==J)&&(y=V,$=J,o.getReversed()&&(V=-V,J=-J),i.polygonOffset(V,J))):me(i.POLYGON_OFFSET_FILL)}function Ut(S){S?he(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function Ft(S){S===void 0&&(S=i.TEXTURE0+Q-1),ne!==S&&(i.activeTexture(S),ne=S)}function Lt(S,V,J){J===void 0&&(ne===null?J=i.TEXTURE0+Q-1:J=ne);let ce=ie[J];ce===void 0&&(ce={type:void 0,texture:void 0},ie[J]=ce),(ce.type!==S||ce.texture!==V)&&(ne!==J&&(i.activeTexture(J),ne=J),i.bindTexture(S,V||se[S]),ce.type=S,ce.texture=V)}function Y(){let S=ie[ne];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(S){ct("WebGLState:",S)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(S){ct("WebGLState:",S)}}function st(){try{i.texSubImage2D(...arguments)}catch(S){ct("WebGLState:",S)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(S){ct("WebGLState:",S)}}function nn(){try{i.compressedTexSubImage2D(...arguments)}catch(S){ct("WebGLState:",S)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(S){ct("WebGLState:",S)}}function Ke(){try{i.texStorage2D(...arguments)}catch(S){ct("WebGLState:",S)}}function N(){try{i.texStorage3D(...arguments)}catch(S){ct("WebGLState:",S)}}function b(){try{i.texImage2D(...arguments)}catch(S){ct("WebGLState:",S)}}function re(){try{i.texImage3D(...arguments)}catch(S){ct("WebGLState:",S)}}function F(S){return h[S]!==void 0?h[S]:i.getParameter(S)}function U(S,V){h[S]!==V&&(i.pixelStorei(S,V),h[S]=V)}function j(S){te.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),te.copy(S))}function H(S){pe.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),pe.copy(S))}function z(S,V){let J=c.get(V);J===void 0&&(J=new WeakMap,c.set(V,J));let ce=J.get(S);ce===void 0&&(ce=i.getUniformBlockIndex(V,S.name),i.uniformBlockBinding(V,ce,ce),J.set(S,ce))}function L(S,V,J){let ye=c.get(V).get(S);l[ye]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,J),l[ye]=J)}function k(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},ne=null,ie={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,A=null,E=null,P=null,C=null,_=null,T=new Ve(0,0,0),X=0,O=!1,q=null,G=null,ee=null,y=null,$=null,te.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:me,bindFramebuffer:we,drawBuffers:Ie,useProgram:Ue,setBlending:Le,setMaterial:He,setFlipSided:at,setCullFace:xe,setLineWidth:Mt,setPolygonOffset:lt,setScissorTest:Ut,activeTexture:Ft,bindTexture:Lt,unbindTexture:Y,compressedTexImage2D:mt,compressedTexImage3D:gt,texImage2D:b,texImage3D:re,pixelStorei:U,getParameter:F,updateUBOMapping:z,uniformBlockBinding:L,texStorage2D:Ke,texStorage3D:N,texSubImage2D:st,texSubImage3D:Ce,compressedTexSubImage2D:nn,compressedTexSubImage3D:Qe,scissor:j,viewport:H,reset:k}}function KM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,b){return m?new OffscreenCanvas(N,b):ro("canvas")}function M(N,b,re){let F=1,U=Ke(N);if((U.width>re||U.height>re)&&(F=re/Math.max(U.width,U.height)),F<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let j=Math.floor(F*U.width),H=Math.floor(F*U.height);d===void 0&&(d=g(j,H));let z=b?g(j,H):d;return z.width=j,z.height=H,z.getContext("2d").drawImage(N,0,0,j,H),Je("WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+j+"x"+H+")."),z}else return"data"in N&&Je("WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),N;return N}function A(N){return N.generateMipmaps}function E(N){i.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(N,b,re,F,U,j=!1){if(N!==null){if(i[N]!==void 0)return i[N];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let H;F&&(H=e.get("EXT_texture_norm16"),H||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=b;if(b===i.RED&&(re===i.FLOAT&&(z=i.R32F),re===i.HALF_FLOAT&&(z=i.R16F),re===i.UNSIGNED_BYTE&&(z=i.R8),re===i.UNSIGNED_SHORT&&H&&(z=H.R16_EXT),re===i.SHORT&&H&&(z=H.R16_SNORM_EXT)),b===i.RED_INTEGER&&(re===i.UNSIGNED_BYTE&&(z=i.R8UI),re===i.UNSIGNED_SHORT&&(z=i.R16UI),re===i.UNSIGNED_INT&&(z=i.R32UI),re===i.BYTE&&(z=i.R8I),re===i.SHORT&&(z=i.R16I),re===i.INT&&(z=i.R32I)),b===i.RG&&(re===i.FLOAT&&(z=i.RG32F),re===i.HALF_FLOAT&&(z=i.RG16F),re===i.UNSIGNED_BYTE&&(z=i.RG8),re===i.UNSIGNED_SHORT&&H&&(z=H.RG16_EXT),re===i.SHORT&&H&&(z=H.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(re===i.UNSIGNED_BYTE&&(z=i.RG8UI),re===i.UNSIGNED_SHORT&&(z=i.RG16UI),re===i.UNSIGNED_INT&&(z=i.RG32UI),re===i.BYTE&&(z=i.RG8I),re===i.SHORT&&(z=i.RG16I),re===i.INT&&(z=i.RG32I)),b===i.RGB_INTEGER&&(re===i.UNSIGNED_BYTE&&(z=i.RGB8UI),re===i.UNSIGNED_SHORT&&(z=i.RGB16UI),re===i.UNSIGNED_INT&&(z=i.RGB32UI),re===i.BYTE&&(z=i.RGB8I),re===i.SHORT&&(z=i.RGB16I),re===i.INT&&(z=i.RGB32I)),b===i.RGBA_INTEGER&&(re===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),re===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),re===i.UNSIGNED_INT&&(z=i.RGBA32UI),re===i.BYTE&&(z=i.RGBA8I),re===i.SHORT&&(z=i.RGBA16I),re===i.INT&&(z=i.RGBA32I)),b===i.RGB&&(re===i.UNSIGNED_SHORT&&H&&(z=H.RGB16_EXT),re===i.SHORT&&H&&(z=H.RGB16_SNORM_EXT),re===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),re===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),b===i.RGBA){let L=j?oa:Et.getTransfer(U);re===i.FLOAT&&(z=i.RGBA32F),re===i.HALF_FLOAT&&(z=i.RGBA16F),re===i.UNSIGNED_BYTE&&(z=L===Bt?i.SRGB8_ALPHA8:i.RGBA8),re===i.UNSIGNED_SHORT&&H&&(z=H.RGBA16_EXT),re===i.SHORT&&H&&(z=H.RGBA16_SNORM_EXT),re===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),re===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function _(N,b){let re;return N?b===null||b===Ri||b===Er?re=i.DEPTH24_STENCIL8:b===ai?re=i.DEPTH32F_STENCIL8:b===vo&&(re=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ri||b===Er?re=i.DEPTH_COMPONENT24:b===ai?re=i.DEPTH_COMPONENT32F:b===vo&&(re=i.DEPTH_COMPONENT16),re}function T(N,b){return A(N)===!0||N.isFramebufferTexture&&N.minFilter!==dn&&N.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function X(N){let b=new WeakRef(N);n.get(N).__ref=b,p.add(b),x.register(N,b,b)}function O(N){let b=n.get(N).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function q(N){ee(N.target)}function G(N){y(N.target)}function ee(N){N.removeEventListener("dispose",q),O(N),Q(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function y(N){N.removeEventListener("dispose",G),O(N),le(N)}function $(){for(let N of p){let b=N.deref();b!==void 0&&(b.isRenderTarget===!0?y(b):ee(b))}p.clear(),h.clear()}function Q(N){let b=n.get(N);if(b.__webglInit===void 0)return;let re=N.source,F=f.get(re);if(F){let U=F[b.__cacheKey];U.usedTimes--,U.usedTimes===0&&W(N),Object.keys(F).length===0&&f.delete(re)}n.remove(N)}function W(N){let b=n.get(N);i.deleteTexture(b.__webglTexture);let re=N.source,F=f.get(re);delete F[b.__cacheKey],o.memory.textures--}function le(N){let b=n.get(N);b.__depthDisposeCallback&&b.__depthDisposeCallback();let re=N.depthTexture;if(re&&re.renderTarget===N&&ee(re),N.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(b.__webglFramebuffer[U]))for(let j=0;j<b.__webglFramebuffer[U].length;j++)i.deleteFramebuffer(b.__webglFramebuffer[U][j]);else i.deleteFramebuffer(b.__webglFramebuffer[U]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[U])}else{if(Array.isArray(b.__webglFramebuffer))for(let U=0;U<b.__webglFramebuffer.length;U++)i.deleteFramebuffer(b.__webglFramebuffer[U]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let U=0;U<b.__webglColorRenderbuffer.length;U++)b.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[U]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let F=N.textures;for(let U=0,j=F.length;U<j;U++){let H=n.get(F[U]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(F[U])}n.remove(N)}let D=0;function ne(){D=0}function ie(){return D}function I(N){D=N}function de(){let N=D;return N>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,N}function te(N){let b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.mipmapsAutoUpdate),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function pe(N,b){let re=n.get(N);if(N.isVideoTexture&&nn(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&re.__version!==N.version){let F=N.image;if(F===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{He(re,N,b);return}}else N.isExternalTexture&&(re.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,re.__webglTexture,i.TEXTURE0+b)}function ge(N,b){let re=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&re.__version!==N.version){He(re,N,b);return}else N.isExternalTexture&&(re.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,re.__webglTexture,i.TEXTURE0+b)}function se(N,b){let re=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&re.__version!==N.version){He(re,N,b);return}t.bindTexture(i.TEXTURE_3D,re.__webglTexture,i.TEXTURE0+b)}function he(N,b){let re=n.get(N);if(N.version>0&&re.__version!==N.version){at(re,N,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture,i.TEXTURE0+b)}let me={[Hi]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[no]:i.MIRRORED_REPEAT},we={[dn]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[yo]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},Ie={[nm]:i.NEVER,[qh]:i.ALWAYS,[im]:i.LESS,[Wh]:i.LEQUAL,[sm]:i.EQUAL,[Xh]:i.GEQUAL,[rm]:i.GREATER,[om]:i.NOTEQUAL};function Ue(N,b){if(b.type===ai&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===yo||b.magFilter===Mr||b.magFilter===Qn||b.minFilter===_n||b.minFilter===yo||b.minFilter===Mr||b.minFilter===Qn)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,me[b.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,me[b.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,me[b.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,we[b.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,we[b.minFilter]),b.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dn||b.minFilter!==Mr&&b.minFilter!==Qn||b.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Fe(N,b){let re=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",q),X(b));let F=b.source,U=f.get(F);U===void 0&&(U={},f.set(F,U));let j=te(b);if(j!==N.__cacheKey){U[j]===void 0&&(U[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,re=!0),U[j].usedTimes++;let H=U[N.__cacheKey];H!==void 0&&(U[N.__cacheKey].usedTimes--,H.usedTimes===0&&W(b)),N.__cacheKey=j,N.__webglTexture=U[j].texture}return re}function Pe(N,b,re){return Math.floor(Math.floor(N/re)/b)}function Le(N,b,re,F){let j=N.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,re,F,b.data);else{j.sort((S,V)=>S.start-V.start);let H=0;for(let S=1;S<j.length;S++){let V=j[H],J=j[S],ce=V.start+V.count,ye=Pe(J.start,b.width,4),ve=Pe(V.start,b.width,4);J.start<=ce+1&&ye===ve&&Pe(J.start+J.count-1,b.width,4)===ye?V.count=Math.max(V.count,J.start+J.count-V.start):(++H,j[H]=J)}j.length=H+1;let z=t.getParameter(i.UNPACK_ROW_LENGTH),L=t.getParameter(i.UNPACK_SKIP_PIXELS),k=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let S=0,V=j.length;S<V;S++){let J=j[S],ce=Math.floor(J.start/4),ye=Math.ceil(J.count/4),ve=ce%b.width,Se=Math.floor(ce/b.width),be=ye,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,ve,Se,be,Me,re,F,b.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,L),t.pixelStorei(i.UNPACK_SKIP_ROWS,k)}}function He(N,b,re){let F=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(F=i.TEXTURE_3D);let U=Fe(N,b),j=b.source;t.bindTexture(F,N.__webglTexture,i.TEXTURE0+re);let H=n.get(j);if(j.version!==H.__version||U===!0){if(t.activeTexture(i.TEXTURE0+re),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Me=Et.getPrimaries(Et.workingColorSpace),Ee=b.colorSpace===Ss?null:Et.getPrimaries(b.colorSpace),Re=b.colorSpace===Ss||Me===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let L=M(b.image,!1,s.maxTextureSize);L=Qe(b,L);let k=r.convert(b.format,b.colorSpace),S=r.convert(b.type),V=C(b.internalFormat,k,S,b.normalized,b.colorSpace,b.isVideoTexture);Ue(F,b);let J,ce=b.mipmaps,ye=b.isVideoTexture!==!0,ve=H.__version===void 0||U===!0,Se=j.dataReady,be=T(b,L);if(b.isDepthTexture)V=_(b.format===Es,b.type),ve&&(ye?t.texStorage2D(i.TEXTURE_2D,1,V,L.width,L.height):t.texImage2D(i.TEXTURE_2D,0,V,L.width,L.height,0,k,S,null));else if(b.isDataTexture)if(ce.length>0){ye&&ve&&t.texStorage2D(i.TEXTURE_2D,be,V,ce[0].width,ce[0].height);for(let Me=0,Ee=ce.length;Me<Ee;Me++)J=ce[Me],ye?Se&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,J.width,J.height,k,S,J.data):t.texImage2D(i.TEXTURE_2D,Me,V,J.width,J.height,0,k,S,J.data);b.generateMipmaps=!1}else ye?(ve&&t.texStorage2D(i.TEXTURE_2D,be,V,L.width,L.height),Se&&Le(b,L,k,S)):t.texImage2D(i.TEXTURE_2D,0,V,L.width,L.height,0,k,S,L.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ye&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,V,ce[0].width,ce[0].height,L.depth);for(let Me=0,Ee=ce.length;Me<Ee;Me++)if(J=ce[Me],b.format!==pi)if(k!==null)if(ye){if(Se)if(b.layerUpdates.size>0){let Re=nd(J.width,J.height,b.format,b.type);for(let Te of b.layerUpdates){let xt=J.data.subarray(Te*Re/J.data.BYTES_PER_ELEMENT,(Te+1)*Re/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Te,J.width,J.height,1,k,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,J.width,J.height,L.depth,k,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,V,J.width,J.height,L.depth,0,J.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,J.width,J.height,L.depth,k,S,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,V,J.width,J.height,L.depth,0,k,S,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ye&&ve&&t.texStorage2D(i.TEXTURE_2D,be,V,ce[0].width,ce[0].height);for(let Me=0,Ee=ce.length;Me<Ee;Me++)J=ce[Me],b.format!==pi?k!==null?ye?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,J.width,J.height,k,J.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,V,J.width,J.height,0,J.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Se&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,J.width,J.height,k,S,J.data):t.texImage2D(i.TEXTURE_2D,Me,V,J.width,J.height,0,k,S,J.data)}else if(b.isDataArrayTexture)if(ye){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,V,L.width,L.height,L.depth),Se)if(b.layerUpdates.size>0){let Me=nd(L.width,L.height,b.format,b.type);for(let Ee of b.layerUpdates){let Re=L.data.subarray(Ee*Me/L.data.BYTES_PER_ELEMENT,(Ee+1)*Me/L.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,L.width,L.height,1,k,S,Re)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,k,S,L.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,V,L.width,L.height,L.depth,0,k,S,L.data);else if(b.isData3DTexture)ye?(ve&&t.texStorage3D(i.TEXTURE_3D,be,V,L.width,L.height,L.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,k,S,L.data)):t.texImage3D(i.TEXTURE_3D,0,V,L.width,L.height,L.depth,0,k,S,L.data);else if(b.isFramebufferTexture){if(ve)if(ye)t.texStorage2D(i.TEXTURE_2D,be,V,L.width,L.height);else{let Me=L.width,Ee=L.height;for(let Re=0;Re<be;Re++)t.texImage2D(i.TEXTURE_2D,Re,V,Me,Ee,0,k,S,null),Me>>=1,Ee>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),L.parentNode!==Me){Me.appendChild(L),h.add(b),Me.onpaint=Ee=>{let Re=Ee.changedElements;for(let Te of h)Re.includes(Te.image)&&(Te.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,L);else{let Re=i.RGBA,Te=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Re,Te,xt,L)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ye&&ve){let Me=Ke(ce[0]);t.texStorage2D(i.TEXTURE_2D,be,V,Me.width,Me.height)}for(let Me=0,Ee=ce.length;Me<Ee;Me++)J=ce[Me],ye?Se&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,k,S,J):t.texImage2D(i.TEXTURE_2D,Me,V,k,S,J);b.generateMipmaps=!1}else if(ye){if(ve){let Me=Ke(L);t.texStorage2D(i.TEXTURE_2D,be,V,Me.width,Me.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,k,S,L)}else t.texImage2D(i.TEXTURE_2D,0,V,k,S,L);A(b)&&b.mipmapsAutoUpdate===!0&&E(F),H.__version=j.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function at(N,b,re){if(b.image.length!==6)return;let F=Fe(N,b),U=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+re);let j=n.get(U);if(U.version!==j.__version||F===!0){t.activeTexture(i.TEXTURE0+re);let H=Et.getPrimaries(Et.workingColorSpace),z=b.colorSpace===Ss?null:Et.getPrimaries(b.colorSpace),L=b.colorSpace===Ss||H===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let k=b.isCompressedTexture||b.image[0].isCompressedTexture,S=b.image[0]&&b.image[0].isDataTexture,V=[];for(let Te=0;Te<6;Te++)!k&&!S?V[Te]=M(b.image[Te],!0,s.maxCubemapSize):V[Te]=S?b.image[Te].image:b.image[Te],V[Te]=Qe(b,V[Te]);let J=V[0],ce=r.convert(b.format,b.colorSpace),ye=r.convert(b.type),ve=C(b.internalFormat,ce,ye,b.normalized,b.colorSpace),Se=b.isVideoTexture!==!0,be=j.__version===void 0||F===!0,Me=U.dataReady,Ee=T(b,J);Ue(i.TEXTURE_CUBE_MAP,b);let Re;if(b.isDepthTexture){if(ve=_(b.format===Es,b.type),be)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,J.width,J.height,0,ce,ye,null)}else if(k){Se&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,ve,J.width,J.height);for(let Te=0;Te<6;Te++){Re=V[Te].mipmaps;for(let xt=0;xt<Re.length;xt++){let Ct=Re[xt];b.format!==pi?ce!==null?Se?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt,0,0,Ct.width,Ct.height,ce,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt,ve,Ct.width,Ct.height,0,Ct.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt,0,0,Ct.width,Ct.height,ce,ye,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt,ve,Ct.width,Ct.height,0,ce,ye,Ct.data)}}}else{if(Re=b.mipmaps,Se&&be){Re.length>0&&Ee++;let Te=Ke(V[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,ve,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(S){Se?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,V[Te].width,V[Te].height,ce,ye,V[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,V[Te].width,V[Te].height,0,ce,ye,V[Te].data);for(let xt=0;xt<Re.length;xt++){let An=Re[xt].image[Te].image;Se?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt+1,0,0,An.width,An.height,ce,ye,An.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt+1,ve,An.width,An.height,0,ce,ye,An.data)}}else{Se?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ce,ye,V[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,ce,ye,V[Te]);for(let xt=0;xt<Re.length;xt++){let Ct=Re[xt];Se?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt+1,0,0,ce,ye,Ct.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt+1,ve,ce,ye,Ct.image[Te])}}}A(b)&&b.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),j.__version=U.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function xe(N,b,re,F,U,j){let H=r.convert(re.format,re.colorSpace),z=r.convert(re.type),L=C(re.internalFormat,H,z,re.normalized,re.colorSpace),k=n.get(b),S=n.get(re);if(S.__renderTarget=b,!k.__hasExternalTextures){let V=Math.max(1,b.width>>j),J=Math.max(1,b.height>>j);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?t.texImage3D(U,j,L,V,J,b.depth,0,H,z,null):t.texImage2D(U,j,L,V,J,0,H,z,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Ce(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,U,S.__webglTexture,0,st(b)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,U,S.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(N,b,re){if(i.bindRenderbuffer(i.RENDERBUFFER,N),b.depthBuffer){let F=b.depthTexture,U=F&&F.isDepthTexture?F.type:null,j=_(b.stencilBuffer,U),H=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ce(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(b),j,b.width,b.height):re?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(b),j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,N)}else{let F=b.textures;for(let U=0;U<F.length;U++){let j=F[U],H=r.convert(j.format,j.colorSpace),z=r.convert(j.type),L=C(j.internalFormat,H,z,j.normalized,j.colorSpace);Ce(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(b),L,b.width,b.height):re?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(b),L,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,L,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(N,b,re){let F=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let U=n.get(b.depthTexture);U.__renderTarget=b;let j=F?b.depthTexture.image[0]:b.depthTexture.image;(!U.__webglTexture||j.width!==b.width||j.height!==b.height)&&(j.width=b.width,j.height=b.height,b.depthTexture.needsUpdate=!0),F?he(b.depthTexture,0):pe(b.depthTexture,0);let H=U.__webglTexture,z=st(b),L=F?i.TEXTURE_CUBE_MAP_POSITIVE_X+re:i.TEXTURE_2D,k=b.depthTexture.format===Es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===hs)Ce(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,L,H,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,k,L,H,0);else if(b.depthTexture.format===Es)Ce(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,L,H,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,k,L,H,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(N){let b=n.get(N),re=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){let F=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),F){let U=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,F.removeEventListener("dispose",U)};F.addEventListener("dispose",U),b.__depthDisposeCallback=U}b.__boundDepthTexture=F}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(re)for(let F=0;F<6;F++)lt(b.__webglFramebuffer[F],N,F);else N.texture.mipmaps.length>0?lt(b.__webglFramebuffer[0],N,0):lt(b.__webglFramebuffer,N,0);else if(re){b.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[F]),b.__webglDepthbuffer[F]===void 0)b.__webglDepthbuffer[F]=i.createRenderbuffer(),Mt(b.__webglDepthbuffer[F],N,!1);else{let U=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,j)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Mt(b.__webglDepthbuffer,N,!1);else{let U=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(N,b,re){let F=n.get(N);b!==void 0&&xe(F.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),re!==void 0&&Ut(N)}function Lt(N){let b=N.texture,re=n.get(N),F=n.get(b);N.addEventListener("dispose",G),X(N);let U=N.textures,j=N.isWebGLCubeRenderTarget===!0,H=U.length>1;if(H||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=b.version,o.memory.textures++),j){re.__webglFramebuffer=[];for(let z=0;z<6;z++)if(b.mipmaps.length>0){re.__webglFramebuffer[z]=[];for(let L=0;L<b.mipmaps.length;L++)re.__webglFramebuffer[z][L]=i.createFramebuffer()}else re.__webglFramebuffer[z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){re.__webglFramebuffer=[];for(let z=0;z<b.mipmaps.length;z++)re.__webglFramebuffer[z]=i.createFramebuffer()}else re.__webglFramebuffer=i.createFramebuffer();if(H)for(let z=0,L=U.length;z<L;z++){let k=n.get(U[z]);k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Ce(N)===!1){re.__webglMultisampledFramebuffer=i.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let z=0;z<U.length;z++){let L=U[z];re.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,re.__webglColorRenderbuffer[z]);let k=r.convert(L.format,L.colorSpace),S=r.convert(L.type),V=C(L.internalFormat,k,S,L.normalized,L.colorSpace,N.isXRRenderTarget===!0),J=st(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,V,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,re.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(re.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(re.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,b);for(let z=0;z<6;z++)if(b.mipmaps.length>0)for(let L=0;L<b.mipmaps.length;L++)xe(re.__webglFramebuffer[z][L],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,L);else xe(re.__webglFramebuffer[z],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);A(b)?E(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(H){for(let z=0,L=U.length;z<L;z++){let k=U[z],S=n.get(k),V=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(V=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,S.__webglTexture),Ue(V,k),xe(re.__webglFramebuffer,N,k,i.COLOR_ATTACHMENT0+z,V,0),A(k)&&E(V)}t.unbindTexture()}else{let z=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,F.__webglTexture),Ue(z,b),b.mipmaps.length>0)for(let L=0;L<b.mipmaps.length;L++)xe(re.__webglFramebuffer[L],N,b,i.COLOR_ATTACHMENT0,z,L);else xe(re.__webglFramebuffer,N,b,i.COLOR_ATTACHMENT0,z,0);A(b)?E(z):b.mipmaps.length>0&&i.texParameteri(z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Ut(N)}function Y(N){let b=N.textures;for(let re=0,F=b.length;re<F;re++){let U=b[re];if(A(U)&&U.mipmapsAutoUpdate===!0){let j=P(N),H=n.get(U).__webglTexture;t.bindTexture(j,H),E(j),t.unbindTexture()}}}let mt=[];function gt(N){if(N.samples>0){if(Ce(N)===!1){let b=N.textures,re=N.width,F=N.height,U=i.COLOR_BUFFER_BIT,j=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=n.get(N),z=b.length>1;if(z)for(let k=0;k<b.length;k++)t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let k=0;k<b.length;k++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,H.__webglColorRenderbuffer[k]);let S=n.get(b[k]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,S,0)}i.blitFramebuffer(0,0,re,F,0,0,re,F,U,i.NEAREST),l===!0&&(mt.length=0,mt.push(i.COLOR_ATTACHMENT0+k),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&mt.push(j),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let k=0;k<b.length;k++){t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,H.__webglColorRenderbuffer[k]);let S=n.get(b[k]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,S,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let b=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function st(N){return Math.min(s.maxSamples,N.samples)}function Ce(N){let b=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function nn(N){let b=o.render.frame;u.get(N)!==b&&(u.set(N,b),N.update())}function Qe(N,b){let re=N.colorSpace,F=N.format,U=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||re!==Xn&&re!==Ss&&(Et.getTransfer(re)===Bt?(F!==pi||U!==ei)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",re)),b}function Ke(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=ne,this.getTextureUnits=ie,this.setTextureUnits=I,this.setTexture2D=pe,this.setTexture2DArray=ge,this.setTexture3D=se,this.setTextureCube=he,this.rebindTextures=Ft,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ce,this.dispose=$}function $M(i,e){function t(n,s=Ss){let r,o=Et.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===vo)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===kh)return i.RGB;if(n===pi)return i.RGBA;if(n===hs)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===El)return i.RED_INTEGER;if(n===Vs)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Ra||n===Ca||n===Ia||n===Pa)if(o===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Tl||n===Al||n===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===La||n===Nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Il)return o===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===La)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===Hl||n===zl||n===Vl||n===kl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Jl||n===Kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return o===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Ql||n===Da||n===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var QM=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vi({vertexShader:QM,fragmentShader:eE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _e(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new hd,g={},M=t.getContextAttributes(),A=null,E=null,P=[],C=[],_=new je,T=null,X=null,O=new xn;O.viewport=new kt;let q=new xn;q.viewport=new kt;let G=[O,q],ee=new hl,y=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let pe=P[te];return pe===void 0&&(pe=new lo,P[te]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(te){let pe=P[te];return pe===void 0&&(pe=new lo,P[te]=pe),pe.getGripSpace()},this.getHand=function(te){let pe=P[te];return pe===void 0&&(pe=new lo,P[te]=pe),pe.getHandSpace()};function Q(te){let pe=C.indexOf(te.inputSource);if(pe===-1)return;let ge=P[pe];ge!==void 0&&(ge.update(te.inputSource,te.frame,c||o),ge.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",le);for(let te=0;te<P.length;te++){let pe=C[te];pe!==null&&(C[te]=null,P[te].disconnect(pe))}y=null,$=null,m.reset();for(let te in g)delete g[te];if(e.setRenderTarget(A),f=null,d=null,h=null,s=null,E=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),X!==null){let te=X.camera;te.fov=X.fov,te.zoom=X.zoom,te.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",le),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,se=null,he=null;M.depth&&(he=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=M.stencil?Es:hs,se=M.stencil?Er:Ri);let me={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(me),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new oi(d.textureWidth,d.textureHeight,{format:pi,type:ei,depthTexture:new ps(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new oi(f.framebufferWidth,f.framebufferHeight,{format:pi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(te){for(let pe=0;pe<te.removed.length;pe++){let ge=te.removed[pe],se=C.indexOf(ge);se>=0&&(C[se]=null,P[se].disconnect(ge))}for(let pe=0;pe<te.added.length;pe++){let ge=te.added[pe],se=C.indexOf(ge);if(se===-1){for(let me=0;me<P.length;me++)if(me>=C.length){C.push(ge),se=me;break}else if(C[me]===null){C[me]=ge,se=me;break}if(se===-1)break}let he=P[se];he&&he.connect(ge)}}function D(te,pe){pe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(pe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let pe=te.near,ge=te.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),ee.near=q.near=O.near=pe,ee.far=q.far=O.far=ge,(y!==ee.near||$!==ee.far)&&(s.updateRenderState({depthNear:ee.near,depthFar:ee.far}),y=ee.near,$=ee.far),ee.layers.mask=te.layers.mask|6,O.layers.mask=ee.layers.mask&-5,q.layers.mask=ee.layers.mask&-3;let se=te.parent,he=ee.cameras;D(ee,se);for(let me=0;me<he.length;me++)D(he[me],se);ee.projectionMatrix.copy(O.projectionMatrix),ee.projectionMatrixInverse.copy(O.projectionMatrixInverse),X===null&&te.isPerspectiveCamera&&(X={camera:te,fov:te.fov,zoom:te.zoom}),ne(te,ee,se)};function ne(te,pe,ge){ge===null?te.matrix.copy(pe.matrixWorld):(te.matrix.copy(ge.matrixWorld),te.matrix.invert(),te.matrix.multiply(pe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(pe.projectionMatrix),te.projectionMatrixInverse.copy(pe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=cr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(ee)},this.getCameraTexture=function(te){return g[te]};let ie=null;function I(te,pe){if(u=pe.getViewerPose(c||o),p=pe,u!==null){let ge=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let se=!1;ge.length!==ee.cameras.length&&(ee.cameras.length=0,se=!0);for(let Ie=0;Ie<ge.length;Ie++){let Ue=ge[Ie],Fe=null;if(f!==null)Fe=f.getViewport(Ue);else{let Le=h.getViewSubImage(d,Ue);Fe=Le.viewport,Ie===0&&(e.setRenderTargetTextures(E,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(E))}let Pe=G[Ie];Pe===void 0&&(Pe=new xn,Pe.layers.enable(Ie),Pe.viewport=new kt,G[Ie]=Pe),Pe.matrix.fromArray(Ue.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ue.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Ie===0&&(ee.matrix.copy(Pe.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),se===!0&&ee.cameras.push(Pe)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ie=h.getDepthInformation(ge[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ie=0;Ie<ge.length;Ie++){let Ue=ge[Ie].camera;if(Ue){let Fe=g[Ue];Fe||(Fe=new xa,g[Ue]=Fe);let Pe=h.getCameraImage(Ue);Fe.sourceTexture=Pe}}}}for(let ge=0;ge<P.length;ge++){let se=C[ge],he=P[ge];se!==null&&he!==void 0&&he.update(se,pe,c||o)}ie&&ie(te,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let de=new Om;de.setAnimationLoop(I),this.setAnimationLoop=function(te){ie=te},this.dispose=function(){}}},tE=new nt,Ym=new pt;Ym.set(-1,0,0,0,1,0,0,0,1);function nE(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Qh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,A,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),A=M.envMap,E=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(tE.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ym),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iE(i,e,t,n){let s={},r={};function o(M,A){let E=A.program;n.uniformBlockBinding(M,E,s[M.id])}function a(M,A){let E=s[M.id];E===void 0&&(p(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",m));let P=A.program;n.updateUBOMapping(M,P);let C=e.render.frame;r[M.id]!==C&&(c(M),r[M.id]=C)}function l(M){let A=i.createBuffer(),E=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,E,P),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],E=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let C=0,_=E.length;C<_;C++){let T=E[C];if(Array.isArray(T))for(let X=0,O=T.length;X<O;X++)u(T[X],C,X,P);else u(T,C,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,A,E,P){if(d(M,A,E,P)===!0){let C=M.__offset,_=M.value;if(Array.isArray(_)){let T=0;for(let X=0;X<_.length;X++){let O=_[X],q=x(O,!0);h(O,M.__data,T),T+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,M.__data)}}function h(M,A,E){typeof M=="number"||typeof M=="boolean"?A[E]=M:M.isMatrix3?(A[E]=M.elements[0],A[E+1]=M.elements[1],A[E+2]=M.elements[2],A[E+3]=0,A[E+4]=M.elements[3],A[E+5]=M.elements[4],A[E+6]=M.elements[5],A[E+7]=0,A[E+8]=M.elements[6],A[E+9]=M.elements[7],A[E+10]=M.elements[8],A[E+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-E),E):M.toArray(A,E)}function d(M,A,E,P){let C=M.value,_=A+"_"+E;if(Array.isArray(C)){P[_]===void 0&&(P[_]=[]);let T=P[_],X=!1;for(let O=0;O<C.length;O++)f(C[O],T,O)===!0&&(X=!0);return X}return f(C,P,_)}function f(M,A,E){if(A[E]===void 0)return typeof M=="number"||typeof M=="boolean"?A[E]=M:ArrayBuffer.isView(M)?A[E]=M.slice():A[E]=M.clone(),!0;{let P=A[E];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return A[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function p(M){let A=M.uniforms,E=0,P=16;for(let _=0,T=A.length;_<T;_++){let X=Array.isArray(A[_])?A[_]:[A[_]];for(let O=0,q=X.length;O<q;O++){let G=X[O],ee=Array.isArray(G.value)?G.value:[G.value],y=Array.isArray(A[_])||Array.isArray(G.value),$=E;for(let W=0,le=ee.length;W<le;W++){let D=ee[W],ne=x(D,y),ie=E%P,I=ie%ne.boundary,de=ie+I;E+=I,de!==0&&P-de<ne.storage&&(E+=P-de),W===0&&($=E),E+=ne.storage}let Q=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new Q((E-$)/Float32Array.BYTES_PER_ELEMENT),G.__offset=$}}let C=E%P;return C>0&&(E+=P-C),M.__size=E,M.__cache={},this}function x(M,A){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(M){let A=M.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var sE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function rE(){return Yi===null&&(Yi=new ho(sE,16,16,Vs,Ci),Yi.name="DFG_LUT",Yi.minFilter=_n,Yi.magFilter=_n,Yi.wrapS=di,Yi.wrapT=di,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var ou=class{constructor(e={}){let{canvas:t=am(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ei}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([bl,Sl,El]),g=new Set([ei,Ri,vo,Er,yl,vl]),M=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},P=null,C=null,_=[],T=[],X=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,q=!1,G=null,ee=null,y=null,$=null;this._outputColorSpace=Pt;let Q=0,W=0,le=null,D=-1,ne=null,ie=new kt,I=new kt,de=null,te=new Ve(0),pe=0,ge=t.width,se=t.height,he=1,me=null,we=null,Ie=new kt(0,0,ge,se),Ue=new kt(0,0,ge,se),Fe=!1,Pe=new Os,Le=new Qc,He=!1,at=!1,xe=new nt,Mt=new w,lt=new kt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function Lt(){return le===null?he:1}let Y=n;function mt(R,K){return t.getContext(R,K)}let gt,st,Ce,nn,Qe,Ke,N,b,re,F,U,j,H,z,L,k,S,V,J,ce,ye,ve,Se;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Te,!1),Y===null){let K="webgl2";if(Y=mt(K,R),Y===null)throw mt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(R){throw t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ct("WebGLRenderer: "+R.message),R}function be(){gt=new gv(Y),gt.init(),ye=new $M(Y,gt),st=new rv(Y,gt,e,ye),Ce=new JM(Y,gt),st.reversedDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),ee=Y.createFramebuffer(),y=Y.createFramebuffer(),$=Y.createFramebuffer(),nn=new yv(Y),Qe=new FM,Ke=new KM(Y,gt,Ce,Qe,st,ye,nn),N=new mv(O),b=new Mx(Y),ve=new iv(Y,b),re=new xv(Y,b,nn,ve),F=new Mv(Y,re,b,ve,nn),V=new vv(Y,st,Ke),L=new ov(Qe),U=new UM(O,N,gt,st,ve,L),j=new nE(O,Qe),H=new BM,z=new WM(gt),S=new nv(O,N,Ce,F,p,l),k=new ZM(O,F,st),Se=new iE(Y,nn,st,Ce),J=new sv(Y,gt,nn),ce=new _v(Y,gt,nn),nn.programs=U.programs,O.capabilities=st,O.extensions=gt,O.properties=Qe,O.renderLists=H,O.shadowMap=k,O.state=Ce,O.info=nn}x!==ei&&(X=new Sv(x,t.width,t.height,a,s,r));let Me=new dd(O,Y);this.xr=Me,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=gt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=gt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(R){R!==void 0&&(he=R,this.setSize(ge,se,!1))},this.getSize=function(R){return R.set(ge,se)},this.setSize=function(R,K,ue=!0){if(Me.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=R,se=K,t.width=Math.floor(R*he),t.height=Math.floor(K*he),ue===!0&&(t.style.width=R+"px",t.style.height=K+"px"),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(ge*he,se*he).floor()},this.setDrawingBufferSize=function(R,K,ue){ge=R,se=K,he=ue,t.width=Math.floor(R*ue),t.height=Math.floor(K*ue),this.setViewport(0,0,R,K)},this.setEffects=function(R){if(x===ei){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let K=0;K<R.length;K++)if(R[K].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ie)},this.getViewport=function(R){return R.copy(Ie)},this.setViewport=function(R,K,ue,oe){R.isVector4?Ie.set(R.x,R.y,R.z,R.w):Ie.set(R,K,ue,oe),Ce.viewport(ie.copy(Ie).multiplyScalar(Lt()).round())},this.getScissor=function(R){return R.copy(Ue)},this.setScissor=function(R,K,ue,oe){R.isVector4?Ue.set(R.x,R.y,R.z,R.w):Ue.set(R,K,ue,oe),Ce.scissor(I.copy(Ue).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(R){Ce.setScissorTest(Fe=R)},this.setOpaqueSort=function(R){me=R},this.setTransparentSort=function(R){we=R},this.getClearColor=function(R){return R.copy(S.getClearColor())},this.setClearColor=function(){S.setClearColor(...arguments)},this.getClearAlpha=function(){return S.getClearAlpha()},this.setClearAlpha=function(){S.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,ue=!0){let oe=0;if(R){let ae=!1;if(le!==null){let Ne=le.texture.format;ae=m.has(Ne)}if(ae){let Ne=le.texture.type,ze=g.has(Ne),De=S.getClearColor(),Oe=S.getClearAlpha(),We=De.r,ut=De.g,yt=De.b;ze?(M[0]=We,M[1]=ut,M[2]=yt,M[3]=Oe,Y.clearBufferuiv(Y.COLOR,0,M)):(A[0]=We,A[1]=ut,A[2]=yt,A[3]=Oe,Y.clearBufferiv(Y.COLOR,0,A))}else oe|=Y.COLOR_BUFFER_BIT}K&&(oe|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(oe|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&Y.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),G=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),S.dispose(),H.dispose(),z.dispose(),Ke.dispose(),Qe.dispose(),N.dispose(),F.dispose(),re.dispose(),ve.dispose(),Se.dispose(),U.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Ln),Me.removeEventListener("sessionend",ac),Ui.stop()};function Ee(R){R.preventDefault(),aa("WebGLRenderer: Context Lost."),q=!0}function Re(){aa("WebGLRenderer: Context Restored."),q=!1;let R=nn.autoReset,K=k.enabled,ue=k.autoUpdate,oe=k.needsUpdate,ae=k.type;be(),nn.autoReset=R,k.enabled=K,k.autoUpdate=ue,k.needsUpdate=oe,k.type=ae}function Te(R){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xt(R){let K=R.target;K.removeEventListener("dispose",xt),Ct(K)}function Ct(R){An(R),Qe.remove(R)}function An(R){let K=Qe.get(R).programs;K!==void 0&&(K.forEach(function(ue){U.releaseProgram(ue)}),R.isShaderMaterial&&U.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,ue,oe,ae,Ne){K===null&&(K=Ut);let ze=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,De=Df(R,K,ue,oe,ae);Ce.setMaterial(oe,ze);let Oe=ue.index,We=1;if(oe.wireframe===!0){if(Oe=re.getWireframeAttribute(ue),Oe===void 0)return;We=2}let ut=ue.drawRange,yt=ue.attributes.position,Ge=ut.start*We,bt=(ut.start+ut.count)*We;Ne!==null&&(Ge=Math.max(Ge,Ne.start*We),bt=Math.min(bt,(Ne.start+Ne.count)*We)),Oe!==null?(Ge=Math.max(Ge,0),bt=Math.min(bt,Oe.count)):yt!=null&&(Ge=Math.max(Ge,0),bt=Math.min(bt,yt.count));let cn=bt-Ge;if(cn<0||cn===1/0)return;ve.setup(ae,oe,De,ue,Oe);let wt,qt=J;if(Oe!==null&&(wt=b.get(Oe),qt=ce,qt.setIndex(wt)),ae.isMesh)oe.wireframe===!0?(Ce.setLineWidth(oe.wireframeLinewidth*Lt()),qt.setMode(Y.LINES)):qt.setMode(Y.TRIANGLES);else if(ae.isLine){let B=oe.linewidth;B===void 0&&(B=1),Ce.setLineWidth(B*Lt()),ae.isLineSegments?qt.setMode(Y.LINES):ae.isLineLoop?qt.setMode(Y.LINE_LOOP):qt.setMode(Y.LINE_STRIP)}else ae.isPoints?qt.setMode(Y.POINTS):ae.isSprite&&qt.setMode(Y.TRIANGLES);if(ae.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))qt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let B=ae._multiDrawStarts,Z=ae._multiDrawCounts,fe=ae._multiDrawCount,Ae=Oe?b.get(Oe).bytesPerElement:1,et=Qe.get(oe).currentProgram.getUniforms();for(let Ze=0;Ze<fe;Ze++)et.setValue(Y,"_gl_DrawID",Ze),qt.render(B[Ze]/Ae,Z[Ze])}else if(ae.isInstancedMesh)qt.renderInstances(Ge,cn,ae.count);else if(ue.isInstancedBufferGeometry){let B=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Z=Math.min(ue.instanceCount,B);qt.renderInstances(Ge,cn,Z)}else qt.render(Ge,cn)};function Jn(R,K,ue,oe){G!==null&&R.isNodeMaterial&&G.setObject(oe,R),He===!0&&L.setState(R,ue,!1),R.transparent===!0&&R.side===Wt&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,Fi(R,K,oe),R.side=Wi,R.needsUpdate=!0,Fi(R,K,oe),R.side=Wt):Fi(R,K,oe)}this.compile=function(R,K,ue=null){ue===null&&(ue=R),G!==null&&G.renderStart(R,K,ue),C=z.get(ue),C.init(K),T.push(C),ue.traverseVisible(function(ae){ae.isLight&&ae.layers.test(K.layers)&&(C.pushLight(ae),ae.castShadow&&C.pushShadow(ae))}),R!==ue&&R.traverseVisible(function(ae){ae.isLight&&ae.layers.test(K.layers)&&(C.pushLight(ae),ae.castShadow&&C.pushShadow(ae))}),C.setupLights(),G!==null&&G.updateLights(C.state.lightsArray),at=this.localClippingEnabled,He=L.init(this.clippingPlanes,at),He===!0&&L.setGlobalState(this.clippingPlanes,K),G!==null&&k.render(C.state.shadowsArray,ue,K);let oe=new Set;return R.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ne=ae.material;if(Ne)if(Array.isArray(Ne))for(let ze=0;ze<Ne.length;ze++){let De=Ne[ze];Jn(De,ue,K,ae),oe.add(De)}else Jn(Ne,ue,K,ae),oe.add(Ne)}),C=T.pop(),G!==null&&G.renderEnd(),oe},this.compileAsync=function(R,K,ue=null){let oe=this.compile(R,K,ue);return new Promise(ae=>{function Ne(){if(oe.forEach(function(ze){let Oe=Qe.get(ze).currentProgram;(Oe===void 0||Oe.isReady())&&oe.delete(ze)}),oe.size===0){ae(R);return}setTimeout(Ne,10)}gt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let es=null;function ts(R){es&&es(R)}function Ln(){Ui.stop()}function ac(){Ui.start()}let Ui=new Om;Ui.setAnimationLoop(ts),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(R){es=R,Me.setAnimationLoop(R),R===null?Ui.stop():Ui.start()},Me.addEventListener("sessionstart",Ln),Me.addEventListener("sessionend",ac),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;G!==null&&G.renderStart(R,K);let ue=Me.enabled===!0&&Me.isPresenting===!0,oe=X!==null&&(le===null||ue)&&X.begin(O,le);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(K),K=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(O,R,K,le),C=z.get(R,T.length),C.init(K),C.state.textureUnits=Ke.getTextureUnits(),T.push(C),xe.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Le.setFromArrayCamera(K):Pe.setFromProjectionMatrix(xe,fi,K.reversedDepth),at=this.localClippingEnabled,He=L.init(this.clippingPlanes,at),P=H.get(R,_.length),P.init(),_.push(P),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let ze=O.xr.getDepthSensingMesh();ze!==null&&Nr(ze,K,-1/0,O.sortObjects)}Nr(R,K,0,O.sortObjects),P.finish(),G!==null&&G.updateLights(C.state.lightsArray),O.sortObjects===!0&&P.sort(me,we),Ft=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Ft&&S.addToRenderList(P,R),this.info.autoReset===!0&&this.info.reset(),He===!0&&L.beginShadows();let ae=C.state.shadowsArray;if(k.render(ae,R,K),He===!0&&L.endShadows(),(oe&&X.hasRenderPass())===!1){let ze=P.opaque,De=P.transmissive;if(C.setupLights(),K.isArrayCamera){let Oe=K.cameras;if(De.length>0)for(let We=0,ut=Oe.length;We<ut;We++){let yt=Oe[We];Wo(ze,De,R,yt)}Ft&&S.render(R);for(let We=0,ut=Oe.length;We<ut;We++){let yt=Oe[We];cc(P,R,yt,yt.viewport)}}else De.length>0&&Wo(ze,De,R,K),Ft&&S.render(R),cc(P,R,K)}le!==null&&W===0&&(Ke.updateMultisampleRenderTarget(le),Ke.updateRenderTargetMipmap(le)),oe&&X.end(O),R.isScene===!0&&R.onAfterRender(O,R,K),ve.resetDefaultState(),D=-1,ne=null,T.pop(),T.length>0?(C=T[T.length-1],Ke.setTextureUnits(C.state.textureUnits),He===!0&&L.setGlobalState(O.clippingPlanes,C.state.camera)):C=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,G!==null&&G.renderEnd()};function Nr(R,K,ue,oe){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)ue=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)C.pushLight(R),R.castShadow&&C.pushShadow(R);else if(R.isSprite){let ze=K.isArrayCamera?Le:Pe;if(!R.frustumCulled||R.intersectsFrustum(ze)){oe&&lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(xe);let De=F.update(R),Oe=R.material;Oe.visible&&P.push(R,De,Oe,ue,lt.z,null,K)}}else if(R.isMesh||R.isLine||R.isPoints){let ze=K.isArrayCamera?Le:Pe;if(!R.frustumCulled||R.intersectsFrustum(ze)){let De=F.update(R),Oe=R.material;if(oe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),lt.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),lt.copy(De.boundingSphere.center)),lt.applyMatrix4(R.matrixWorld).applyMatrix4(xe)),Array.isArray(Oe)){let We=De.groups;for(let ut=0,yt=We.length;ut<yt;ut++){let Ge=We[ut],bt=Oe[Ge.materialIndex];bt&&bt.visible&&P.push(R,De,bt,ue,lt.z,Ge,K)}}else Oe.visible&&P.push(R,De,Oe,ue,lt.z,null,K)}}}let Ne=R.children;for(let ze=0,De=Ne.length;ze<De;ze++)Nr(Ne[ze],K,ue,oe)}function cc(R,K,ue,oe){let{opaque:ae,transmissive:Ne,transparent:ze}=R;C.setupLightsView(ue),He===!0&&L.setGlobalState(O.clippingPlanes,ue),oe&&Ce.viewport(ie.copy(oe)),ae.length>0&&Js(ae,K,ue),Ne.length>0&&Js(Ne,K,ue),ze.length>0&&Js(ze,K,ue),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Wo(R,K,ue,oe){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[oe.id]===void 0){let Ge=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[oe.id]=new oi(1,1,{generateMipmaps:!0,type:Ge?Ci:ei,minFilter:Qn,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Ne=C.state.transmissionRenderTarget[oe.id],ze=oe.viewport||ie;Ne.setSize(ze.z*O.transmissionResolutionScale,ze.w*O.transmissionResolutionScale);let De=O.getRenderTarget(),Oe=O.getActiveCubeFace(),We=O.getActiveMipmapLevel();O.setRenderTarget(Ne),O.getClearColor(te),pe=O.getClearAlpha(),pe<1&&O.setClearColor(16777215,.5),O.clear(),Ft&&S.render(ue);let ut=O.toneMapping;O.toneMapping=Xi;let yt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),C.setupLightsView(oe),He===!0&&L.setGlobalState(O.clippingPlanes,oe),Js(R,ue,oe),Ke.updateMultisampleRenderTarget(Ne),Ke.updateRenderTargetMipmap(Ne),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let bt=0,cn=K.length;bt<cn;bt++){let wt=K[bt],{object:qt,geometry:B,material:Z,group:fe}=wt;if(Z.side===Wt&&qt.layers.test(oe.layers)){let Ae=Z.side;Z.side=Mn,Z.needsUpdate=!0,lc(qt,ue,oe,B,Z,fe),Z.side=Ae,Z.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ke.updateMultisampleRenderTarget(Ne),Ke.updateRenderTargetMipmap(Ne))}O.setRenderTarget(De,Oe,We),O.setClearColor(te,pe),yt!==void 0&&(oe.viewport=yt),O.toneMapping=ut}function Js(R,K,ue){let oe=K.isScene===!0?K.overrideMaterial:null;for(let ae=0,Ne=R.length;ae<Ne;ae++){let ze=R[ae],{object:De,geometry:Oe,group:We}=ze,ut=ze.material;ut.allowOverride===!0&&oe!==null&&(ut=oe),De.layers.test(ue.layers)&&lc(De,K,ue,Oe,ut,We)}}function lc(R,K,ue,oe,ae,Ne){G!==null&&ae.isNodeMaterial&&G.setObject(R,ae),R.onBeforeRender(O,K,ue,oe,ae,Ne),R.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ae.onBeforeRender(O,K,ue,oe,R,Ne),ae.transparent===!0&&ae.side===Wt&&ae.forceSinglePass===!1?(ae.side=Mn,ae.needsUpdate=!0,O.renderBufferDirect(ue,K,oe,ae,R,Ne),ae.side=Wi,ae.needsUpdate=!0,O.renderBufferDirect(ue,K,oe,ae,R,Ne),ae.side=Wt):O.renderBufferDirect(ue,K,oe,ae,R,Ne),R.onAfterRender(O,K,ue,oe,ae,Ne)}function uc(R){let K=0;for(let ue of R)ue.texture!==null&&K++;return K}function Fi(R,K,ue){K.isScene!==!0&&(K=Ut);let oe=Qe.get(R),ae=C.state.lights,Ne=C.state.shadowsArray,ze=ae.state.version,De=U.getParameters(R,ae.state,Ne,K,ue,C.state.lightProbeGridArray),Oe=U.getProgramCacheKey(De),We=oe.programs;oe.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?K.environment:null,oe.fog=K.fog;let ut=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;oe.envMap=N.get(R.envMap||oe.environment,ut),oe.envMapRotation=oe.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,We===void 0&&(R.addEventListener("dispose",xt),We=new Map,oe.programs=We,oe.programVariants=new Map);let yt=We.get(Oe);if(yt!==void 0){if(oe.currentProgram===yt&&oe.lightsStateVersion===ze)return $s(R,De),yt}else De.uniforms=U.getUniforms(R),G!==null&&R.isNodeMaterial&&G.build(R,ue,De),R.onBeforeCompile(De,O),yt=U.acquireProgram(De,Oe),We.set(Oe,yt),oe.uniforms=De.uniforms;let Ge=oe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=L.uniform),$s(R,De),oe.needsLights=Nf(R),oe.lightsStateVersion=ze,oe.needsLights&&(Ge.ambientLightColor.value=ae.state.ambient,Ge.lightProbe.value=ae.state.probe,Ge.sunLights.value=ae.state.sun,Ge.sunLightShadows.value=ae.state.sunShadow,Ge.directionalLights.value=ae.state.directional,Ge.directionalLightShadows.value=ae.state.directionalShadow,Ge.spotLights.value=ae.state.spot,Ge.spotLightShadows.value=ae.state.spotShadow,Ge.rectAreaLights.value=ae.state.rectArea,Ge.ltc_1.value=ae.state.rectAreaLTC1,Ge.ltc_2.value=ae.state.rectAreaLTC2,Ge.pointLights.value=ae.state.point,Ge.pointLightShadows.value=ae.state.pointShadow,Ge.hemisphereLights.value=ae.state.hemi,Ge.sunShadowMatrix.value=ae.state.sunShadowMatrix,Ge.sunShadowCascade.value=ae.state.sunShadowCascade,Ge.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ge.spotLightMatrix.value=ae.state.spotLightMatrix,Ge.spotLightMap.value=ae.state.spotLightMap,Ge.pointShadowMatrix.value=ae.state.pointShadowMatrix),oe.numLightProbeGrids=uc(C.state.lightProbeGridArray),oe.currentProgram=yt,oe.uniformsList=null,yt}function hc(R,K,ue,oe,ae){let Ne=Qe.get(R),ze=Ne.currentProgram.id+","+oe+","+ae,De=Ne.programVariants.get(ze);return De===void 0?(De=Fi(R,K,ue),Ne.programVariants.set(ze,De)):(Ne.currentProgram=De,Ne.uniformsList=null,Ne.outputColorSpace=oe,Ne.toneMapping=ae),De}function Ks(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=Eo.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function $s(R,K){let ue=Qe.get(R);ue.outputColorSpace=K.outputColorSpace,ue.batching=K.batching,ue.batchingColor=K.batchingColor,ue.instancing=K.instancing,ue.instancingColor=K.instancingColor,ue.instancingMorph=K.instancingMorph,ue.skinning=K.skinning,ue.morphTargets=K.morphTargets,ue.morphNormals=K.morphNormals,ue.morphColors=K.morphColors,ue.morphTargetsCount=K.morphTargetsCount,ue.numClippingPlanes=K.numClippingPlanes,ue.numIntersection=K.numClipIntersection,ue.vertexAlphas=K.vertexAlphas,ue.vertexTangents=K.vertexTangents,ue.toneMapping=K.toneMapping}function Df(R,K,ue,oe,ae){K.isScene!==!0&&(K=Ut),Ke.resetTextureUnits();let Ne=K.fog,ze=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?K.environment:null,De=le===null?O.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Et.workingColorSpace,Oe=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,We=N.get(oe.envMap||ze,Oe),ut=oe.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,yt=!!ue.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ge=!!ue.morphAttributes.position,bt=!!ue.morphAttributes.normal,cn=!!ue.morphAttributes.color,wt=Xi;oe.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(wt=O.toneMapping);let qt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,B=qt!==void 0?qt.length:0,Z=Qe.get(oe),fe=C.state.lights;if(He===!0&&(at===!0||R!==ne)){let Vt=R===ne&&oe.id===D;L.setState(oe,R,Vt)}let Ae=!1,et=!1;oe.version===Z.__version?Z.needsLights&&Z.lightsStateVersion!==fe.state.version||ae.isBatchedMesh&&Z.batching===!1||!ae.isBatchedMesh&&Z.batching===!0||ae.isBatchedMesh&&Z.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Z.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Z.instancing===!1||!ae.isInstancedMesh&&Z.instancing===!0||ae.isSkinnedMesh&&Z.skinning===!1||!ae.isSkinnedMesh&&Z.skinning===!0||ae.isInstancedMesh&&Z.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Z.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Z.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Z.instancingMorph===!1&&ae.morphTexture!==null||Z.envMap!==We||oe.fog===!0&&Z.fog!==Ne||Z.numClippingPlanes!==void 0&&(Z.numClippingPlanes!==L.numPlanes||Z.numIntersection!==L.numIntersection)||Z.vertexAlphas!==ut||Z.vertexTangents!==yt||Z.morphTargets!==Ge||Z.morphNormals!==bt||Z.morphColors!==cn||Z.morphTargetsCount!==B||Z.numLightProbeGrids!==uc(C.state.lightProbeGridArray)?Ae=!0:(Z.outputColorSpace!==De||Z.toneMapping!==wt)&&(et=!0):(Ae=!0,Z.__version=oe.version);let Ze=Z.currentProgram;(Ae===!0||et===!0)&&(Ze=et===!0?hc(oe,K,ae,De,wt):Fi(oe,K,ae),G&&oe.isNodeMaterial&&G.onUpdateProgram(oe,Ze,Z));let Tt=!1,gn=!1,It=!1,ot=Ze.getUniforms(),zt=Z.uniforms;if(Ce.useProgram(Ze.program)&&(Tt=!0,gn=!0,It=!0),oe.id!==D&&(D=oe.id,gn=!0),Tt||ne!==R){Ce.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ot.setValue(Y,"projectionMatrix",R.projectionMatrix),ot.setValue(Y,"viewMatrix",R.matrixWorldInverse);let Rn=ot.map.cameraPosition;Rn!==void 0&&Rn.setValue(Y,Mt.setFromMatrixPosition(R.matrixWorld)),st.logarithmicDepthBuffer&&ot.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&ot.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),ne!==R&&(ne=R,gn=!0,It=!0)}if(Z.needsLights&&(fe.state.sunShadowMap.length>0&&ot.setValue(Y,"sunShadowMap",fe.state.sunShadowMap,Ke),fe.state.directionalShadowMap.length>0&&ot.setValue(Y,"directionalShadowMap",fe.state.directionalShadowMap,Ke),fe.state.spotShadowMap.length>0&&ot.setValue(Y,"spotShadowMap",fe.state.spotShadowMap,Ke),fe.state.pointShadowMap.length>0&&ot.setValue(Y,"pointShadowMap",fe.state.pointShadowMap,Ke)),ae.isSkinnedMesh){ot.setOptional(Y,ae,"bindMatrix"),ot.setOptional(Y,ae,"bindMatrixInverse");let Vt=ae.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),ot.setValue(Y,"boneTexture",Vt.boneTexture,Ke))}ae.isBatchedMesh&&(ot.setOptional(Y,ae,"batchingTexture"),ot.setValue(Y,"batchingTexture",ae._matricesTexture,Ke),ot.setOptional(Y,ae,"batchingIdTexture"),ot.setValue(Y,"batchingIdTexture",ae._indirectTexture,Ke),ot.setOptional(Y,ae,"batchingColorTexture"),ae._colorsTexture!==null&&ot.setValue(Y,"batchingColorTexture",ae._colorsTexture,Ke));let hn=ue.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&V.update(ae,ue,Ze),(gn||Z.receiveShadow!==ae.receiveShadow)&&(Z.receiveShadow=ae.receiveShadow,ot.setValue(Y,"receiveShadow",ae.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&K.environment!==null&&(zt.envMapIntensity.value=K.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=rE()),gn){if(ot.setValue(Y,"toneMappingExposure",O.toneMappingExposure),Z.needsLights&&Ur(zt,It),Ne&&oe.fog===!0&&j.refreshFogUniforms(zt,Ne),j.refreshMaterialUniforms(zt,oe,he,se,C.state.transmissionRenderTarget[R.id]),Z.needsLights&&Z.numLightProbeGrids>0){let Vt=E,Rn=0;for(let ns of C.state.lightProbeGridArray)ns.texture!==null&&(Vt.textures[Rn]=ns.texture,Vt.min[Rn]=ns.boundingBox.min,Vt.max[Rn]=ns.boundingBox.max,Vt.resolution[Rn]=ns.resolution,Rn++);for(let ns in Vt)Vt[ns].length=Rn;zt.probesSH.value=Vt.textures,zt.probesMin.value=Vt.min,zt.probesMax.value=Vt.max,zt.probesResolution.value=Vt.resolution}Eo.upload(Y,Ks(Z),zt,Ke)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Eo.upload(Y,Ks(Z),zt,Ke),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&ot.setValue(Y,"center",ae.center),ot.setValue(Y,"modelViewMatrix",ae.modelViewMatrix),ot.setValue(Y,"normalMatrix",ae.normalMatrix),ot.setValue(Y,"modelMatrix",ae.matrixWorld),oe.uniformsGroups!==void 0){let Vt=oe.uniformsGroups;for(let Rn=0,ns=Vt.length;Rn<ns;Rn++){let Uf=Vt[Rn];Se.update(Uf,Ze),Se.bind(Uf,Ze)}}return Ze}function Ur(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.sunLights.needsUpdate=K,R.sunLightShadows.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function Nf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(R,K,ue){let oe=Qe.get(R);oe.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),Qe.get(R.texture).__webglTexture=K,Qe.get(R.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ue,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){let ue=Qe.get(R);ue.__webglFramebuffer=K,ue.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,ue=0){le=R,Q=K,W=ue;let oe=null,ae=!1,Ne=!1;if(R){let De=Qe.get(R);if(De.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(Y.FRAMEBUFFER,De.__webglFramebuffer),ie.copy(R.viewport),I.copy(R.scissor),de=R.scissorTest,Ce.viewport(ie),Ce.scissor(I),Ce.setScissorTest(de),D=-1;return}else if(De.__webglFramebuffer===void 0)Ke.setupRenderTarget(R);else if(De.__hasExternalTextures)Ke.rebindTextures(R,Qe.get(R.texture).__webglTexture,Qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ut=R.depthTexture;if(De.__boundDepthTexture!==ut){if(ut!==null&&Qe.has(ut)&&(R.width!==ut.image.width||R.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(R)}}let Oe=R.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ne=!0);let We=Qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(We[K])?oe=We[K][ue]:oe=We[K],ae=!0):R.samples>0&&Ke.useMultisampledRTT(R)===!1?oe=Qe.get(R).__webglMultisampledFramebuffer:Array.isArray(We)?oe=We[ue]:oe=We,ie.copy(R.viewport),I.copy(R.scissor),de=R.scissorTest}else ie.copy(Ie).multiplyScalar(he).floor(),I.copy(Ue).multiplyScalar(he).floor(),de=Fe;if(ue!==0&&(oe=ee),Ce.bindFramebuffer(Y.FRAMEBUFFER,oe)&&Ce.drawBuffers(R,oe),Ce.viewport(ie),Ce.scissor(I),Ce.setScissorTest(de),ae){let De=Qe.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+K,De.__webglTexture,ue)}else if(Ne){let De=K;for(let Oe=0;Oe<R.textures.length;Oe++){let We=Qe.get(R.textures[Oe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Oe,We.__webglTexture,ue,De)}}else if(R!==null&&ue!==0){let De=Qe.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,De.__webglTexture,ue)}D=-1};function dc(R){let K=Qe.get(R);return(K.__readFormat!==R.format||K.__readType!==R.type)&&(K.__readFormat=R.format,K.__readType=R.type,K.__formatReadable=st.textureFormatReadable(R.format),K.__typeReadable=st.textureTypeReadable(R.type)),K}this.readRenderTargetPixels=function(R,K,ue,oe,ae,Ne,ze,De=0){if(!(R&&R.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Oe=Oe[ze],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Ce.bindFramebuffer(Y.FRAMEBUFFER,Oe);try{let We=R.textures[De],ut=We.format,yt=We.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+De);let Ge=dc(We);if(Ge.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-oe&&ue>=0&&ue<=R.height-ae&&Y.readPixels(K,ue,oe,ae,ye.convert(ut),ye.convert(yt),Ne)}finally{let We=le!==null?Qe.get(le).__webglFramebuffer:null;Ce.bindFramebuffer(Y.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,K,ue,oe,ae,Ne,ze,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Oe=Oe[ze],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(K>=0&&K<=R.width-oe&&ue>=0&&ue<=R.height-ae){Ce.bindFramebuffer(Y.FRAMEBUFFER,Oe);let We=R.textures[De],ut=We.format,yt=We.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+De);let Ge=dc(We);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,bt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ne.byteLength,Y.STREAM_READ),Y.readPixels(K,ue,oe,ae,ye.convert(ut),ye.convert(yt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let cn=le!==null?Qe.get(le).__webglFramebuffer:null;Ce.bindFramebuffer(Y.FRAMEBUFFER,cn);let wt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await lm(Y,wt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,bt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ne),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(bt),Y.deleteSync(wt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,ue=0){let oe=Math.pow(2,-ue),ae=Math.floor(R.image.width*oe),Ne=Math.floor(R.image.height*oe),ze=K!==null?K.x:0,De=K!==null?K.y:0;Ke.setTexture2D(R,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ue,0,0,ze,De,ae,Ne),Ce.unbindTexture()},this.copyTextureToTexture=function(R,K,ue=null,oe=null,ae=0,Ne=0){let ze,De,Oe,We,ut,yt,Ge,bt,cn,wt=R.isCompressedTexture?R.mipmaps[Ne]:R.image;if(ue!==null)ze=ue.max.x-ue.min.x,De=ue.max.y-ue.min.y,Oe=ue.isBox3?ue.max.z-ue.min.z:1,We=ue.min.x,ut=ue.min.y,yt=ue.isBox3?ue.min.z:0;else{let ot=Math.pow(2,-ae);ze=Math.floor(wt.width*ot),De=Math.floor(wt.height*ot),R.isDataArrayTexture?Oe=wt.depth:R.isData3DTexture?Oe=Math.floor(wt.depth*ot):Oe=1,We=0,ut=0,yt=0}oe!==null?(Ge=oe.x,bt=oe.y,cn=oe.z):(Ge=0,bt=0,cn=0);let qt=ye.convert(K.format),B=ye.convert(K.type),Z;K.isData3DTexture?(Ke.setTexture3D(K,0),Z=Y.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Ke.setTexture2DArray(K,0),Z=Y.TEXTURE_2D_ARRAY):(Ke.setTexture2D(K,0),Z=Y.TEXTURE_2D),Ce.activeTexture(Y.TEXTURE0),Ce.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,K.flipY),Ce.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Ce.pixelStorei(Y.UNPACK_ALIGNMENT,K.unpackAlignment);let fe=Ce.getParameter(Y.UNPACK_ROW_LENGTH),Ae=Ce.getParameter(Y.UNPACK_IMAGE_HEIGHT),et=Ce.getParameter(Y.UNPACK_SKIP_PIXELS),Ze=Ce.getParameter(Y.UNPACK_SKIP_ROWS),Tt=Ce.getParameter(Y.UNPACK_SKIP_IMAGES);Ce.pixelStorei(Y.UNPACK_ROW_LENGTH,wt.width),Ce.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,wt.height),Ce.pixelStorei(Y.UNPACK_SKIP_PIXELS,We),Ce.pixelStorei(Y.UNPACK_SKIP_ROWS,ut),Ce.pixelStorei(Y.UNPACK_SKIP_IMAGES,yt);let gn=R.isDataArrayTexture||R.isData3DTexture,It=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){let ot=Qe.get(R),zt=Qe.get(K),hn=Qe.get(ot.__renderTarget),Vt=Qe.get(zt.__renderTarget);Ce.bindFramebuffer(Y.READ_FRAMEBUFFER,hn.__webglFramebuffer),Ce.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Rn=0;Rn<Oe;Rn++)gn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Qe.get(R).__webglTexture,ae,yt+Rn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Qe.get(K).__webglTexture,Ne,cn+Rn)),Y.blitFramebuffer(We,ut,We+ze,ut+De,Ge,bt,Ge+ze,bt+De,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ce.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ae!==0||R.isRenderTargetTexture||Qe.has(R)){let ot=Qe.get(R),zt=Qe.get(K);Ce.bindFramebuffer(Y.READ_FRAMEBUFFER,y),Ce.bindFramebuffer(Y.DRAW_FRAMEBUFFER,$);for(let hn=0;hn<Oe;hn++)gn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ot.__webglTexture,ae,yt+hn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ot.__webglTexture,ae),It?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,zt.__webglTexture,Ne,cn+hn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,zt.__webglTexture,Ne),ae!==0?Y.blitFramebuffer(We,ut,We+ze,ut+De,Ge,bt,Ge+ze,bt+De,Y.COLOR_BUFFER_BIT,Y.NEAREST):It?Y.copyTexSubImage3D(Z,Ne,Ge,bt,cn+hn,We,ut,ze,De):Y.copyTexSubImage2D(Z,Ne,Ge,bt,We,ut,ze,De);Ce.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else It?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Z,Ne,Ge,bt,cn,ze,De,Oe,qt,B,wt.data):K.isCompressedArrayTexture?Y.compressedTexSubImage3D(Z,Ne,Ge,bt,cn,ze,De,Oe,qt,wt.data):Y.texSubImage3D(Z,Ne,Ge,bt,cn,ze,De,Oe,qt,B,wt):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ne,Ge,bt,ze,De,qt,B,wt.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ne,Ge,bt,wt.width,wt.height,qt,wt.data):Y.texSubImage2D(Y.TEXTURE_2D,Ne,Ge,bt,ze,De,qt,B,wt);Ce.pixelStorei(Y.UNPACK_ROW_LENGTH,fe),Ce.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ae),Ce.pixelStorei(Y.UNPACK_SKIP_PIXELS,et),Ce.pixelStorei(Y.UNPACK_SKIP_ROWS,Ze),Ce.pixelStorei(Y.UNPACK_SKIP_IMAGES,Tt),Ne===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&Y.generateMipmap(Z),Ce.unbindTexture()},this.initRenderTarget=function(R){Qe.get(R).__webglFramebuffer===void 0&&Ke.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ke.setTextureCube(R,0):R.isData3DTexture?Ke.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ke.setTexture2DArray(R,0):Ke.setTexture2D(R,0),Ce.unbindTexture()},this.resetState=function(){Q=0,W=0,le=null,Ce.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};function wr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new $t;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=jm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let p=jm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function jm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new tn(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let x=u.getComponent(d,p);a.setComponent(d+h,p,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function fd(i,e){if(e===Gh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Mo||e===Na){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Mo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Gs(i){let e=new Map,t=new Map,n=i.clone();return Zm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Zm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Zm(i.children[n],e.children[n],t)}var Ii=class extends Gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new lu(t,St.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lu(t,St.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=vs.extractUrlBase(e);o=vs.resolveURL(c,this.path)}else o=vs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new fo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===eg){try{o[St.KHR_BINARY_GLTF]=new Ud(e)}catch(h){s&&s(h);return}r=JSON.parse(o[St.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case St.KHR_MATERIALS_UNLIT:o[h]=new _d;break;case St.KHR_DRACO_MESH_COMPRESSION:o[h]=new Fd(r,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:o[h]=new Od;break;case St.KHR_MESH_QUANTIZATION:o[h]=new Bd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function oE(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function rn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xd=class{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ve(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Xn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new zs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ys(u),c.distance=h;break;case"spot":c=new gr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Zi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},_d=class{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return _t}extendParams(e,t,n){let s=[];e.color=new Ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new je(r,r)}return Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Pt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(r[0],r[1],r[2],Xn),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Rd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(r[0],r[1],r[2],Xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Pt)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ld=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Dd=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},lu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Nd=class{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==mi.TRIANGLES&&c.mode!==mi.TRIANGLE_STRIP&&c.mode!==mi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let x=new nt,m=new w,g=new dt,M=new w(1,1,1),A=new Hn(p.geometry,p.material,d);for(let P=0;P<d;P++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,P),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,P),l.SCALE&&M.fromBufferAttribute(l.SCALE,P),A.setMatrixAt(P,x.compose(m,g,M));let E=null;for(let P in l)if(P==="_COLOR_0"){let C=l[P];A.instanceColor=new ds(C.array,C.itemSize,C.normalized)}else if(P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"){if(E===null){let _=A.geometry;E=new $t,E.name=_.name;for(let T in _.attributes)E.setAttribute(T,_.attributes[T]);for(let T in _.morphAttributes)E.morphAttributes[T]=_.morphAttributes[T];_.index!==null&&E.setIndex(_.index),E.morphTargetsRelative=_.morphTargetsRelative;for(let T of _.groups)E.addGroup(T.start,T.count,T.materialIndex);_.boundingBox!==null&&(E.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(E.boundingSphere=_.boundingSphere.clone()),E.drawRange.start=_.drawRange.start,E.drawRange.count=_.drawRange.count,E.userData=Object.assign({},_.userData),A.geometry=E}let C=l[P];E.setAttribute(P,new ds(C.array,C.itemSize,C.normalized))}Gt.prototype.copy.call(A,p),this.parser.assignFinalMaterial(A),f.push(A)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},eg="glTF",Va=12,Jm={JSON:1313821514,BIN:5130562},Ud=class{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==eg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Va,r=new DataView(e,Va),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Jm.JSON){let c=new Uint8Array(e,Va+o,a);this.content=n.decode(c)}else if(l===Jm.BIN){let c=Va+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=zd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=zd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=wo[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}h(f)},a,c,Xn,d)})})}},Od=class{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Bd=class{constructor(){this.name=St.KHR_MESH_QUANTIZATION}},uu=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,M=1-m,A=g-d+h;for(let E=0;E!==a;E++){let P=o[x+E+a],C=o[x+E+l]*u,_=o[p+E+a],T=o[p+E]*u;r[E]=M*P+A*C+m*_+g*T}return r}},aE=new dt,Hd=class extends uu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return aE.fromArray(r).normalize().toArray(r),r}},mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Km={9728:dn,9729:_n,9984:xl,9985:yo,9986:Mr,9987:Qn},$m={33071:di,33648:no,10497:Hi},pd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cE={CUBICSPLINE:void 0,LINEAR:ar,STEP:or},md={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lE(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wi})),i.DefaultMaterial}function Tr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function uE(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function hE(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dE(i){let e,t=i.extensions&&i.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gd(t.attributes):e=i.indices+":"+gd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gd(i.targets[n]);return e}function gd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Vd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var pE=new nt,kd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new oE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new va(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Tr(r,a,s),Zi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(vs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=pd[s.type],a=wo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new tn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=pd[s.type],c=wo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(f&&f!==h){let g=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,A=t.cache.get(M);A||(x=new c(a,g*f,s.count*f/u),A=new ur(x,f/u),t.cache.add(M,A)),m=new Us(A,l,d%f/u,p)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),m=new tn(x,l,p);if(s.sparse!==void 0){let g=pd.SCALAR,M=wo[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,P=new M(o[1],A,s.sparse.count*g),C=new c(o[2],E,s.sparse.count*l);a!==null&&(m=new tn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,T=P.length;_<T;_++){let X=P[_];if(m.setX(X,C[_*l]),l>=2&&m.setY(X,C[_*l+1]),l>=3&&m.setZ(X,C[_*l+2]),l>=4&&m.setW(X,C[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Km[d.magFilter]||_n,u.minFilter=Km[d.minFilter]||Qn,u.wrapS=$m[d.wrapS]||Hi,u.wrapT=$m[d.wrapT]||Hi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==dn&&u.minFilter!==_n,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new yn(m);g.needsUpdate=!0,f(g)}),t.load(vs.resolveURL(d,r.path),x,void 0,p)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),Zi(d,o),d.userData.mimeType=o.mimeType||fE(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[St.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new zi,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Bs,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ft}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[St.KHR_MATERIALS_UNLIT]){let h=s[St.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ve(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Xn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Pt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Wt);let u=r.alphaMode||md.OPAQUE;if(u===md.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===md.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==_t&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new je(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==_t&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==_t){let h=r.emissiveFactor;a.emissive=new Ve().setRGB(h[0],h[1],h[2],Xn)}return r.emissiveTexture!==void 0&&o!==_t&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Zi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Tr(s,h,r),h})}createUniqueName(e){let t=Yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Qm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=dE(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[St.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Qm(new $t,c,t),c.mode===mi.TRIANGLE_STRIP?d=d.then(f=>fd(f,Na)):c.mode===mi.TRIANGLE_FAN&&(d=d.then(f=>fd(f,Mo))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?lE(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],m=o[f],g,M=c[f];if(m.mode===mi.TRIANGLES||m.mode===mi.TRIANGLE_STRIP||m.mode===mi.TRIANGLE_FAN||m.mode===void 0){let A=r.isSkinnedMesh===!0,E=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");A&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=A&&E?new da(x,M):new _e(x,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===mi.LINES)g=new dr(x,M);else if(m.mode===mi.LINE_STRIP)g=new hr(x,M);else if(m.mode===mi.LINE_LOOP)g=new pa(x,M);else if(m.mode===mi.POINTS)g=new fs(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&hE(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Zi(g,r),m.extensions&&Tr(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Tr(s,h[0],r),h[0];let d=new ht;r.extensions&&Tr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xn(iu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new xr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new nt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new fa(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],x=f.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let A=0,E=d.length;A<E;A++){let P=d[A],C=f[A],_=p[A],T=x[A],X=m[A];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();let O=n._createAnimationTracks(P,C,_,T,X);if(O)for(let q=0;q<O.length;q++)g.push(O[q])}let M=new pr(r,void 0,g);return Zi(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,pE)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new w().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new uo:c.length>1?u=new ht:c.length===1?u=c[0]:u=new Gt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Zi(u,r),r.extensions&&Tr(n,u,r),r.matrix!==void 0){let h=new nt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ht;n.name&&(r.name=s.createUniqueName(n.name)),Zi(r,n),n.extensions&&Tr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(Gs(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof On||d instanceof yn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ws[r.path]===Ws.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Ws[r.path]){case Ws.weights:u=gs;break;case Ws.rotation:u=xs;break;case Ws.translation:case Ws.scale:u=Hs;break;default:n.itemSize===1?u=gs:u=Hs;break}let h=s.interpolation!==void 0?cE[s.interpolation]:ar,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new u(l[f]+"."+Ws[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof xs?Hd:uu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function mE(i,e,t){let n=e.attributes,s=new ln;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),a.normalized){let u=Vd(wo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new w,l=new w;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Vd(wo[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Kn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Qm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=zd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Et.workingColorSpace!==Xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),Zi(i,e),mE(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?uE(i,e.targets,t):i})}function tg(i,e){let t=i.geometry,n=t.attributes.position,s=i.skeleton,r=G=>s.bones.findIndex(ee=>G.test(ee.name)),o=G=>new w().setFromMatrixPosition(s.boneInverses[G].clone().invert()),a=r(/Head$/),l=r(/Neck$/),c=r(/LeftShoulder$/),u=r(/RightShoulder$/),h=r(/LeftFoot$/),d=r(/LeftToeBase$/);if([a,l,c,u].some(G=>G<0))return null;let f=o(a),p=o(l),x=new w(0,1,0),m=o(c).sub(o(u));m.addScaledVector(x,-m.dot(x)).normalize();let g=new w().crossVectors(m,x).normalize();h>=0&&d>=0&&o(d).sub(o(h)).dot(g)<0&&g.negate();let M=r(/HeadTop_End$/),A=M>=0?o(M).distanceTo(f):1.4*f.distanceTo(p),E=new w,P=new Float32Array(n.count),C=new Float32Array(n.count),_=.2225*A,T=G=>(G=Math.max(0,Math.min(1,G)),G*G*(3-2*G));for(let G=0;G<n.count;G++){E.fromBufferAttribute(n,G).sub(f);let ee=E.dot(x)/A,y=E.dot(g)/A,$=Math.abs(E.dot(m))/A;if(y<.05||ee>.245||ee<-.3)continue;let Q=T((.2224-ee)/.0018)*T((ee+.28)/.18),W=1-T(($-.12)/.25),le=T((y-.05)/.2);P[G]=Q*W*le}t.setAttribute("jawW",new tn(P,1)),t.setAttribute("gapW",new tn(C,1));let X=f.clone().addScaledVector(x,.2*A).addScaledVector(g,-.05*A),O={uAbre:{value:0},uPivo:{value:X},uEixo:{value:m.clone()},uSinal:{value:1},uH:{value:f.clone()},uUp:{value:x.clone()},uLat:{value:m.clone()},uFr:{value:g.clone()},uA:{value:A},uYL:{value:_}},q=G=>{G.onBeforeCompile=ee=>{Object.assign(ee.uniforms,O),ee.vertexShader=`attribute float jawW;
attribute float gapW;
varying float vGap;
varying vec3 vBind;
varying float vW;
uniform float uAbre;
uniform float uSinal;
uniform vec3 uPivo;
uniform vec3 uEixo;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vGap = gapW * uAbre; vBind = position; vW = jawW;
        { float a = uAbre * jawW * uSinal; vec3 r = transformed - uPivo; float c = cos(a), s = sin(a);
          transformed = uPivo + r * c + cross(uEixo, r) * s + uEixo * dot(uEixo, r) * (1.0 - c); }`),ee.fragmentShader=`float bocaM = 0.0;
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
`+ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        { vec3 d = vBind - uH; float u = dot(d, uUp) / uA, l = dot(d, uLat) / uA, f = dot(d, uFr) / uA;
          float ab = clamp(uAbre / .03, 0.0, 1.0);
          // o que foi esticado entre o l\xE1bio de cima (peso 0) e o de baixo (peso 1) vira o "buraco" da boca
          float tt = .12 + .3 * ab; float est = smoothstep(.0, .015, vW) * (1.0 - smoothstep(tt * .6, tt, vW));
          float zona = (1.0 - smoothstep(.12, .16, abs(l))) * smoothstep(.17, .2, u) * (1.0 - smoothstep(.27, .3, u)) * smoothstep(.42, .48, f);
          float e = pow(l / .085, 2.0) + pow((u - .2225) / (.003 + .005 * ab), 2.0);
          float elip = (1.0 - smoothstep(.6, 1.0, e)) * smoothstep(.42, .48, f);
          float m = max(smoothstep(.0, .45, est * zona), elip) * smoothstep(.0, .12, ab);
          bocaM = m; bocaD = 0.0; }`).replace("#include <opaque_fragment>",`outgoingLight = mix(outgoingLight, mix(vec3(.06, .02, .015), vec3(.62, .57, .5), bocaD), bocaM * .88);
#include <opaque_fragment>`)},G.customProgramCacheKey=()=>"boca-julius",G.needsUpdate=!0};return q(i.material),{uni:O,prep:q,n:P.filter(G=>G>0).length,ng:C.filter(G=>G>0).length}}var hu=class extends lr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ye;e.deleteAttribute("uv");let t=new ft({side:Mn}),n=new ft,s=new ys(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new _e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Hn(e,n,6),a=new Gt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new _e(e,To(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new _e(e,To(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new _e(e,To(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new _e(e,To(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new _e(e,To(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new _e(e,To(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function To(i){return new Zn({color:0,emissive:16777215,emissiveIntensity:i})}function ng(i,e){let t=String(i||"");return/^(rose|rosa)$/i.test(t.trim())?"ajudante":/finger\s*heart|cora[çc][aã]o com os dedos/i.test(t)?"cafe":/tiny\s*din[oy]|mini\s*din[oy]/i.test(t)?"vento":/s(l|h)ow\s*-?\s*mo(tion)?|c[âa]mera\s*lenta|snail|caracol|lesma/i.test(t)?"passaros":/capybara|capivara/i.test(t)?"carrinho":/hat\s*(and|&|e)\s*mustache|chap[eé]u\s*e\s*bigode/i.test(t)?"empilhadeira":"ajudante"}function ig(i){let{scene:e,J:t,tio:n,PACOTE:s,RUA:r,PILHA:o,ENTREGA:a,BOCA:l,CAMINHAO:c}=i,u=new w,h=new w,d=new w,f=(F,U,j)=>new w(F,U,j),p=F=>Math.abs(F-r)<3.65?.02:.16,x=(F,U=.6,j=0,H={})=>new ft({color:F,roughness:U,metalness:j,...H}),m=[],g={};n.obj.traverse(F=>{if(F.isBone){let U=F.name.replace(/^mixamorig:?/,"");g[U]||(g[U]=F)}});let M=F=>(F.nome||"?").slice(0,24);t.top=t.top||{};function A(F,U,j){if(!F||!(j>0))return;let H=t.top[F]||(t.top[F]={foto:"",n:0});H.n+=j,U&&(H.foto=U)}let E=(F,U=1)=>{try{let j=new Audio(F);return j.volume=U,j.play().catch(()=>{}),j}catch{return null}},P=()=>i.ruido(.18,2600,1300,.4,.8),C=()=>{i.ruido(.4,300,60,.7,.8);let F=i.ctxSom();if(!F)return;let U=F.createOscillator(),j=F.createGain();U.frequency.setValueAtTime(110,F.currentTime),U.frequency.exponentialRampToValueAtTime(40,F.currentTime+.25),j.gain.setValueAtTime(.35,F.currentTime),j.gain.exponentialRampToValueAtTime(.001,F.currentTime+.3),U.connect(j),j.connect(i.saida()),U.start(),U.stop(F.currentTime+.32)},_=F=>{i.gritoForte?i.gritoForte(F):i.grito(F)};function T(F){n.musicaCena=F,window.__cenaJogo=!!F}let X=[],O=null;function q(F){X.push(F),O||G()}function G(){if(O=X.shift()||null,!O){T(null);return}O.t=0,O.inicio&&O.inicio()}function ee(){let F=O;if(F){try{F.fim&&F.fim()}catch(U){console.log("fim da cena:",U.message)}if(F.agradece)try{window.__sock&&window.__sock.emit("jogoAgradece",{tipo:F.tipo,nomes:[F.agradece]})}catch{}O=null,T(null),G()}}let y=()=>!!(O&&O.prendeTio);function $(F){O&&O.tio&&O.tio(F)}function Q(F,U){return O&&O.cam?O.cam(F,U):!1}function W(){if(t.carregando){let F=t.carregando;return t.carregando=null,F}return null}let le=[16765503,2278750,3900150,16020150,16347926,11032055],D=(()=>{let F=new ht,U=new _e(new Ot(.03,.03,.014,18),new ft({color:16765503,roughness:.3,emissive:3351040}));return U.rotation.x=Math.PI/2,F.add(U),F.userData.p=U,F.visible=!1,e.add(F),F})(),ne=new ys(16765503,0,7,1.4);e.add(ne);let ie=new _e(new Ot(.35,1.1,4.2,28,1,!0),new _t({color:16769126,transparent:!0,opacity:0,blending:zn,depthWrite:!1,side:Wt}));ie.renderOrder=6,e.add(ie);let I=new Yn(new Bn({map:(()=>{let F=document.createElement("canvas");F.width=F.height=128;let U=F.getContext("2d"),j=U.createRadialGradient(64,64,0,64,64,64);return j.addColorStop(0,"rgba(255,240,150,1)"),j.addColorStop(.4,"rgba(255,214,63,.55)"),j.addColorStop(1,"rgba(255,200,0,0)"),U.fillStyle=j,U.fillRect(0,0,128,128),new vn(F)})(),transparent:!0,blending:zn,depthWrite:!1,opacity:0}));I.scale.set(2.4,3.2,1),I.renderOrder=6,e.add(I);let de=new sn(.035,6,4),te=new _t({color:16769126,transparent:!0,blending:zn,depthWrite:!1}),pe=[],ge=()=>{let F=i.ctxSom();F&&([392,523,659,784,1046].forEach((U,j)=>{let H=F.createOscillator(),z=F.createGain();H.type="triangle",H.frequency.value=U;let L=F.currentTime+j*.07;z.gain.setValueAtTime(1e-4,L),z.gain.exponentialRampToValueAtTime(.16,L+.03),z.gain.exponentialRampToValueAtTime(.001,L+.5),H.connect(z),z.connect(i.saida()),H.start(L),H.stop(L+.55)}),i.ruido(.6,300,3e3,.25,.8))},se=()=>{i.ruido(.08,3e3,1500,.35,1.5),setTimeout(()=>i.ruido(.12,1200,500,.3,1.8),220),setTimeout(()=>i.ruido(.1,1300,600,.25,1.8),420)};function he(F,U){let j=Math.max(1,Math.min(25,U));if(A(F.nome,F.foto,j*s),t.cafe&&t.cafe.fase==="turbo"){t.cafe.falta+=j,i.pop("\u2615 +"+j+" pacotes no turbo","#fde68a");return}q({tipo:"cafe",agradece:M(F),prendeTio:!1,inicio(){t.cafe={fase:"espera",t:0,falta:j,quem:[M(F)],nome:F.nome}},update(){return!!t.cafe},cam(H,z){let L=t.cafe;if(!L||L.fase!=="bebe"||L.t<1||L.t>3.2)return!1;let k=u.set(Math.sin(n.yaw),0,Math.cos(n.yaw)),S=L.var||{lado:1,zoom:1.9};return H.copy(n.pos).addScaledVector(k,S.zoom).add(h.set(.35*S.lado,1.75,0)),z.copy(n.pos).add(h.set(0,1.5,0)),!0}})}function me(){let F=t.cafe;!F||F.fase!=="turbo"||(F.falta--,(F.falta<=0||i.restam()<=0)&&we())}function we(){t.cafe&&(t.cafe=null)}function Ie(F){let U=t.cafe,j=performance.now(),H=0;if(U){if(U.fase==="espera")t.estado==="livre"&&(U.fase="bebe",U.t=0,T("cafe"),D.userData.p.material.color.setHex(le[Math.floor(Math.random()*le.length)]),U.var={lado:Math.random()<.5?1:-1,sacode:.3+Math.random()*.3,zoom:1.6+Math.random()*.6});else if(U.fase==="bebe"){if(U.t+=F,D.visible=U.t<.62,g.RightArm&&g.Head){n.obj.updateMatrixWorld(!0),g.Head.getWorldPosition(u);let L=h.set(Math.sin(n.yaw),0,Math.cos(n.yaw)),k=d.set(-Math.cos(n.yaw),0,Math.sin(n.yaw)),S=u.clone().addScaledVector(L,.16).add(f(0,-.07,0)),V=u.clone().addScaledVector(L,.35).addScaledVector(k,.22).add(f(0,-.55,0)),J=U.t<.5?U.t/.5:U.t<1.1?1:Math.max(0,1-(U.t-1.1)/.4);if(i.ikBraco([g.RightArm,g.RightForeArm,g.RightHand],V.clone().lerp(S,J),k),g.RightHand.getWorldPosition(D.position),D.position.addScaledVector(L,.05),D.rotation.set(0,n.yaw,0),U.t>.55&&!U.gole&&(U.gole=1,se()),U.t>.7&&U.t<1.1&&(g.Head.rotation.x+=Math.abs(Math.sin((U.t-.7)*24))*.12,g.Head.updateMatrixWorld(!0)),U.t>1.15&&U.t<2.1){let ce=Math.sin((U.t-1.15)*26)*(U.var?U.var.sacode:.45)*(1-(U.t-1.15)/.95);g.Head.rotation.y+=ce,g.Head.updateMatrixWorld(!0)}}U.t>1.2&&!U.poder&&(U.poder=1,ge()),U.t>3.2&&(U.fase="turbo",U.t=0,D.visible=!1)}else U.fase==="turbo"&&(U.t+=F,U.t>60&&we());H=U.fase==="bebe"?Math.max(0,Math.min(1,(U.t-1.15)/.4)):U.fase==="turbo"?1:0}else D.visible=!1;let z=n.obj.position;if(ne.intensity+=((H?9+Math.sin(j/70)*2:0)-ne.intensity)*Math.min(1,F*8),ne.position.set(z.x,z.y+2.6,z.z+.3),ie.material.opacity+=(H*.22-ie.material.opacity)*Math.min(1,F*8),ie.visible=ie.material.opacity>.01,ie.position.set(z.x,z.y+2.1,z.z),I.material.opacity+=(H*.75-I.material.opacity)*Math.min(1,F*8),I.visible=I.material.opacity>.01,I.position.set(z.x,z.y+1.05,z.z),H>.5&&Math.random()<F*40){let L=new _e(de,te);L.position.set(z.x+(Math.random()-.5)*.8,z.y+Math.random()*1.8,z.z+(Math.random()-.5)*.8),e.add(L),pe.push({m:L,t:0,v:.6+Math.random()})}for(let L=pe.length-1;L>=0;L--){let k=pe[L];k.t+=F,k.m.position.y+=k.v*F,k.m.scale.setScalar(Math.max(.01,1-k.t/.7)),k.t>.7&&(e.remove(k.m),pe.splice(L,1))}}let Ue=f(r+4.35,0,o.z-6.5);{let F=new ht,U=x(2046508,.5,.4),j=new _e(new Ot(.06,.09,3.8,10),U);j.position.y=1.9,F.add(j);let H=new _e(new Ot(.16,.2,.35,10),U);H.position.y=.32,F.add(H);let z=new _e(new Ot(.03,.03,.7,8),U);z.rotation.z=Math.PI/2,z.position.set(-.3,3.7,0),F.add(z);let L=new _e(new Ai(.22,.3,12,1,!0),x(1118481,.5,.3,{side:Wt}));L.position.set(-.62,3.55,0),F.add(L);let k=new _e(new sn(.09,10,8),new _t({color:16773560}));k.position.set(-.62,3.45,0),F.add(k),F.position.set(Ue.x,.16,Ue.z),e.add(F)}let Fe=new fn(.34,.42),Pe=null;function Le(F,U,j=1,H=5){Pe||(Pe=new ft({map:i.texturaJornal(),roughness:.9,side:Wt}));let z=[];for(let k=0;k<U;k++){let S=new _e(Fe,Pe);S.position.copy(F).add(u.set((Math.random()-.5)*.5,Math.random()*.4,(Math.random()-.5)*.5)),S.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),e.add(S),z.push({m:S,v:f(-(2+Math.random()*5)*j,(1+Math.random()*3)*j,(Math.random()-.5)*4),r:f(Math.random()*8,Math.random()*8,Math.random()*8),atraso:Math.random()*H*.5})}let L=0;m.push({update(k){L+=k;for(let S of z)L<S.atraso||(S.v.x+=(-2.4+Math.sin(L*3+S.atraso*9)*2)*j*k,S.v.y+=(Math.sin(L*5+S.atraso*7)*3-1)*k,S.v.z+=Math.cos(L*4+S.atraso*5)*2*k,S.m.position.addScaledVector(S.v,k),S.m.position.y<.2&&(S.m.position.y=.2,S.v.y=Math.abs(S.v.y)*.4),S.m.rotation.x+=S.r.x*k,S.m.rotation.y+=S.r.y*k,S.m.rotation.z+=S.r.z*k);if(L>H+1.5){for(let S of z)e.remove(S.m);return!1}return!0}})}function He(F){let U=i.tiraJornais?i.tiraJornais(F*s):0,j=Math.ceil(U/s);for(let H=0;H<F;H++){let z=i.novoPacote(),k=H<j?i.bocaMundo(new w).add(f((Math.random()-.5)*.8,.2,0)):o.clone().add(f(-.3,.9+Math.random()*.4,(Math.random()-.5)*.6));z.position.copy(k);let S=f(-(4+Math.random()*4),3+Math.random()*3,(Math.random()-.5)*4),V=f(Math.random()*6,Math.random()*6,Math.random()*6),J=-H*.18;m.push({update(ce){return J+=ce,J<0?!0:(S.x-=2*ce,S.y+=(Math.sin(J*4+H)*2-.8)*ce,z.position.addScaledVector(S,ce),z.rotation.x+=V.x*ce,z.rotation.y+=V.y*ce,z.rotation.z+=V.z*ce,J>5?(i.tiraPacote(z),!1):!0)}})}U>0&&i.pop("\u{1F32A}\uFE0F -"+U+" \u{1F4F0}","#93c5fd")}function at(F){let U=null,j=null,H={},z=!1;q({tipo:"vento",agradece:M(F),prendeTio:!0,leva:6,inicio(){T("silencio"),U=E("sons/cena_vento.mp3",.95),j=n.pos.clone()},update(){let L=this.t;if(L>.6&&!H.a&&(H.a=1,_("ventoEstranha")),L>3&&!z){z=!0;let k=W();if(k){let S=k.position.clone();i.tiraPacote(k),Le(S,18,1.2,4)}Le(o.clone().add(u.set(-.3,1.1,0)),14,.9,5)}return L>3.4&&!H.b&&(H.b=1,_("ventoForte")),L>7&&!H.c&&(H.c=1,Le(o.clone().add(u.set(-.3,1.2,0)),30,1.6,5),He(this.leva)),L>7.6&&!H.d&&(H.d=1,_("ventoPoste")),L>10.2&&!H.e&&(H.e=1,_("ventoLevou")),L>14.2&&!H.f&&(H.f=1,_("ventoLevou2")),L<17},tio(L){let k=this.t;if(k<3)i.anim(t.carregando?"carregando_caixa":"parado",.25),n.yaw=Math.sin(k*2.2)*.9+Math.PI/2;else if(k<7){i.anim("andar",.2,1.25),n.yaw=Math.PI/2;let S=Math.min(1,(k-3)/4),V=u.set(Ue.x+.55,0,Ue.z+.1);n.pos.x=j.x+(V.x-j.x)*S,n.pos.z=j.z+(V.z-j.z)*S,n.pos.y=p(n.pos.x)}else k<12?i.anim("correndo",.2,.55):k<12.15?(i.anim("caindo_de_cara",.1,1.4),n.pos.set(Ue.x-1.2,p(Ue.x-1.2),Ue.z),n.yaw=-Math.PI/2):k>13.4&&k<13.6?i.anim("levantando_do_chao",.15,1.3):k>15.6&&(i.anim("parado",.3),n.yaw=-Math.PI/2+Math.sin(k*3)*.4)},pose(){let L=this.t;if(L<7||L>12)return;let k=Math.min(1,(L-7)/.5),S=Math.sin(L*11)*.1+Math.sin(L*17)*.05;n.obj.position.set(Ue.x-2.05*k+(n.pos.x-Ue.x)*(1-k),.16+1.35*k+Math.sin(L*13)*.06*k,Ue.z+.08),n.obj.rotation.set(0,0,0),n.obj.rotateZ((-Math.PI/2+S)*k),n.obj.updateMatrixWorld(!0),g.RightArm&&i.ikBraco([g.RightArm,g.RightForeArm,g.RightHand],f(Ue.x-.05,1.55,Ue.z+.12),f(0,0,1)),g.LeftArm&&i.ikBraco([g.LeftArm,g.LeftForeArm,g.LeftHand],f(Ue.x-.3,1.15+Math.sin(L*9)*.2,Ue.z+.5),f(0,-1,0))},cam(L,k){let S=this.t;if(S<6.8||S>12.3)return!1;let V=this.var||(this.var={cx:-1.8+Math.random()*1.4,cy:1.6+Math.random()*.8,cz:4.2+Math.random()*1.8});return L.set(Ue.x+V.cx,V.cy,Ue.z+V.cz),k.set(Ue.x-1.1,1.35,Ue.z),!0},fim(){if(n.obj.rotation.set(0,0,0),U)try{U.pause()}catch{}}})}function xe(F){let U=[],j=0,H=!1,z=null;q({tipo:"passaros",agradece:M(F),prendeTio:!0,inicio(){T("silencio");let L=W();L&&i.tiraPacote(L),this.var={n:10+Math.floor(Math.random()*7),cx:(Math.random()-.5)*2.4,cy:2.4+Math.random()*.8,cz:3.8+Math.random()*1.6,dir:Math.random()<.6?-1:1};for(let k=0;k<this.var.n;k++){let S=i.criaAve();if(!S)break;S.scale.multiplyScalar(.42),e.add(S);let V=Math.random()*Math.PI*2;S.position.set(n.pos.x+Math.cos(V)*14,8+Math.random()*4,n.pos.z+Math.sin(V)*14),U.push({ave:S,fase:Math.random()*6,r:.9+Math.random()*1.1,h:2.05+Math.random()*1.1,v:1.6+Math.random()*1.4,pac:null,sai:null})}z=i.rotulos.pega(M(F),F.foto||""),e.add(z)},update(L){let k=this.t;if(j-=L,k<6.5&&j<=0&&(j=.18+Math.random()*.3,i.efeito&&i.efeito("garca",.7)),k>.8&&!this.g1&&(this.g1=1,_("passaros")),k>3.6&&!this.g2&&(this.g2=1,_("passaros2")),k>6.2&&!H){H=!0;{let V=i.tiraJornais?i.tiraJornais(10*s):0;V>0&&i.pop("\u{1F426} -"+V+" \u{1F4F0}","#93c5fd")}for(let V of U)V.pac=i.novoPacote(),V.pac.scale.setScalar(.55),V.pac.position.copy(V.ave.position),V.sai=f(n.pos.x+(Math.random()-.5)*20,12+Math.random()*6,n.pos.z+(this.var?this.var.dir:-1)*(60+Math.random()*20))}k>6.8&&!this.g3&&(this.g3=1,_("passarosFoge"));let S=performance.now();for(let V of U){let J;V.sai?J=V.sai:(V.fase+=L*V.v,J=u.set(n.pos.x+Math.cos(V.fase)*V.r,V.h+Math.sin(V.fase*2.3)*.25,n.pos.z+Math.sin(V.fase)*V.r));let ce=h.subVectors(J,V.ave.position),ye=ce.length();V.ave.position.addScaledVector(ce.normalize(),Math.min(ye,(V.sai?9:8)*L)),ye>.05&&V.ave.lookAt(J);let ve=Math.sin(S/45+V.fase*3)*.8;if(V.ave.userData.asas)for(let[Se,be]of V.ave.userData.asas)Se.rotation.z=be*ve;V.ave.userData.flap&&(V.ave.userData.flap.value=ve),V.pac&&V.pac.position.copy(V.ave.position).add(d.set(0,-.3,0))}return z&&z.position.copy(n.pos).add(u.set(0,3.3,0)),k<13},tio(L){let k=this.t;if(k<6.2)i.anim("parado",.2),n.yaw+=Math.sin(k*7)*L*6;else if(k<11.5){let S=this.var?this.var.dir:-1;i.anim("correndo",.2,1.3),n.yaw=S<0?Math.PI:0,n.pos.z=Math.max(i.AZ0+.5,Math.min(i.AZ1-.5,n.pos.z+S*4.2*L)),n.pos.y=p(n.pos.x)}else i.anim("parado",.3)},pose(){let L=this.t;if(L>6.2||!g.RightArm||!g.Head)return;n.obj.updateMatrixWorld(!0),g.Head.getWorldPosition(u);let k=h.set(-Math.cos(n.yaw),0,Math.sin(n.yaw)).clone();i.ikBraco([g.RightArm,g.RightForeArm,g.RightHand],u.clone().addScaledVector(k,.35+Math.sin(L*13)*.25).add(f(0,.35+Math.cos(L*11)*.2,0)),k.clone()),i.ikBraco([g.LeftArm,g.LeftForeArm,g.LeftHand],u.clone().addScaledVector(k,-.35-Math.sin(L*12+1)*.25).add(f(0,.3+Math.cos(L*10)*.2,0)),k.clone().negate())},cam(L,k){if(this.t>6.4)return!1;let S=this.var||{cx:.7,cy:2.7,cz:4.6};return L.copy(n.pos).add(h.set(S.cx,S.cy,S.cz)),k.copy(n.pos).add(h.set(0,1.9,0)),!0},fim(){for(let L of U)e.remove(L.ave),L.pac&&i.tiraPacote(L.pac);z&&i.rotulos.solta(M(F),z)}})}function Mt(F){let U=i.turma();if(!U||!U.length)return null;let j=i.clonaPessoa(U[Math.floor(Math.random()*U.length)]),H=new ht;H.add(j.inner),e.add(H);for(let J in j.acts)j.acts[J].stop();let z=null;j.inner.traverse(J=>{!z&&/^bip[_\s]?Head\d*_\d+$/i.test(J.name)&&(z=J)});let L=new ht,k=new ft({color:328965,roughness:.15,metalness:.6});for(let J of[-1,1]){let ce=new _e(new Ye(.075,.045,.015),k);ce.position.set(J*.045,0,0),L.add(ce)}L.add(new _e(new Ye(.03,.01,.01),k)),e.add(L);let S=i.rotulos.pega(M(F),F.foto||"");S.scale.multiplyScalar(1.25),e.add(S);let V={g:H,pe:j,osCab:z,oc:L,sp:S,yaw:0,atual:null,toca(J,ce=1){let ye=j.acts[J]||j.acts.andar;V.atual!==ye&&(ye.reset().play(),V.atual&&ye.crossFadeFrom(V.atual,.25,!1),V.atual=ye),ye.timeScale=ce},anda(J,ce,ye){let ve=J.x-H.position.x,Se=J.z-H.position.z,be=Math.hypot(ve,Se);if(be<.1)return!0;let Me=Math.min(be,ce*ye);return H.position.x+=ve/be*Me,H.position.z+=Se/be*Me,V.yaw=Math.atan2(ve,Se),V.toca("andar",Math.min(2.2,ce/1.3)),!1},quadro(J){if(H.position.y=p(H.position.x),H.rotation.y=V.yaw,j.mixer.update(J),H.updateMatrixWorld(!0),z){z.getWorldPosition(u);let ce=h.set(Math.sin(V.yaw),0,Math.cos(V.yaw));L.position.copy(u).addScaledVector(ce,.1).add(d.set(0,.11,0)),L.rotation.set(0,V.yaw,0),S.position.copy(u).add(d.set(0,.45,0))}else S.position.copy(H.position).add(d.set(0,2.1,0))},tira(){e.remove(H),e.remove(L),i.rotulos.solta(M(F),S)}};return V}let lt=[12653087,1920728,1120295,16096779,16317180,1483594,8141549];function Ut(F=1){let U=new ht,j=x(lt[Math.floor(Math.random()*lt.length)],.25,.5),H=x(1976635,.1,.6,{transparent:!0,opacity:.75}),z=x(1118481,.7),L=x(13751771,.2,.9),k=new _e(new Ye(1.75,.5,4.1),j);k.position.y=.5,U.add(k);let S=new _e(new Ye(1.5,.45,1.9),H);S.position.set(0,.97,-.25),U.add(S);let V=new _e(new Ye(1.52,.06,1.6),j);V.position.set(0,1.21,-.3),U.add(V);for(let[ye,ve]of[[-.85,1.3],[.85,1.3],[-.85,-1.35],[.85,-1.35]]){let Se=new _e(new Ot(.34,.34,.26,18),z);Se.rotation.z=Math.PI/2,Se.position.set(ye,.34,ve),U.add(Se);let be=new _e(new Ot(.2,.2,.27,12),L);be.rotation.z=Math.PI/2,be.position.copy(Se.position),U.add(be)}for(let ye of[-.6,.6]){let ve=new _e(new Ye(.3,.12,.04),new _t({color:16775106}));ve.position.set(ye,.6,2.06),U.add(ve);let Se=new _e(new Ye(.3,.1,.04),new _t({color:16720418}));Se.position.set(ye,.62,-2.06),U.add(Se)}let J=new ht;J.position.set(.88*F,.55,.45),U.add(J);let ce=new _e(new Ye(.06,.7,1.2),j);return ce.position.set(0,.1,-.6),J.add(ce),U.userData={porta:J,sinal:F},U}function Ft(F,U){let j=Math.min(Math.max(1,U)*s,i.restam());if(j<=0)return;t.voando+=j,A(F.nome,F.foto,j),i.pop("\u{1F6D2} "+(F.nome||"").slice(0,14)+" +"+j+" \u{1F4F0}","#fde68a");let H,z,L=null,k=null,S="chega",V=0,J=[],ce=0,ye=0,ve=Math.min(10,Math.max(3,Math.round(j/s))),Se=r+1.75;q({tipo:"carrinho",agradece:M(F),prendeTio:!0,inicio(){T("acao"),z=Math.max(i.AZ0+3,Math.min(i.AZ1-1,n.pos.z-1.5)),this.lado=Math.random()<.5?1:-1,this.var={cx:4.4+Math.random()*1.8,cy:1.6+Math.random()*.8,cz:2.4+Math.random()*2.2},H=Ut(this.lado),H.position.set(Se,0,z-34*this.lado),H.rotation.y=this.lado>0?0:Math.PI,e.add(H),ye=16,k=i.montaCarrinho(0),k.position.set(o.x-1.4,p(o.x-1.4),o.z+1.4),k.rotation.y=Math.PI,e.add(k)},update(be){V+=be;let Me=this.t;if(S==="chega"){let Ee=(z-H.position.z)*this.lado;ye=Math.max(1.5,Math.min(16,Ee*1.6)),H.position.z+=Math.min(Ee,ye*be)*this.lado,Ee<7&&!this.freou&&(this.freou=1,i.efeito&&i.efeito("freio",1)),Ee<.05&&(S="parou",V=0,_("freio"))}else if(S==="parou"){if(V>.7&&(H.userData.porta.rotation.y=Math.min(1.1,(V-.7)*3)*H.userData.sinal),V>1&&!L){if(L=Mt(F),!L)return S="sai",V=0,!0;L.g.position.set(Se+1.1,0,z+.2),L.yaw=Math.PI/2}L&&V>1&&V<1.8&&L.anda(f(Se+2.3,0,z+.2),1.6,be),L&&V>1.8&&(S="danca1",V=0,L.yaw=0,L.toca(["danca1","robo","danca2"][Math.floor(Math.random()*3)]))}else if(S==="danca1")V>3.2&&(S="vaiCarrinho",V=0);else if(S==="vaiCarrinho")L.anda(f(k.position.x,0,k.position.z+1.05),3.4,be)&&(S="enche",V=0,L.yaw=Math.PI,L.toca("andar",0));else if(S==="enche"){for(;J.length<ve&&V>J.length*.2;){let Ee=i.novoPacote();Ee.scale.setScalar(.85);let Re=J.length;J.push(Ee);let Te=f((Re%2-.5)*.26,.52+Math.floor(Re/4)*.2,-.08+Math.floor(Re/2)%2*.3),xt=o.clone().add(f(-.2,1,0));m.push({t:0,update(Ct){this.t+=Ct;let An=Math.min(1,this.t/.3);k.updateMatrixWorld(!0);let Jn=k.localToWorld(Te.clone());return Ee.position.lerpVectors(xt,Jn,An),Ee.position.y+=Math.sin(An*Math.PI)*.5,An>=1?(k.attach(Ee),!1):!0}}),P()}V>ve*.2+.4&&(S="leva",V=0)}else if(S==="leva"){let Ee=L.anda(f(a.x,0,a.z+1.6),4.4,be);Ee||L.toca(L.pe.acts.correndo?"correndo":"andar",2.2);let Re=u.set(Math.sin(L.yaw),0,Math.cos(L.yaw));k.position.copy(L.g.position).addScaledVector(Re,.95),k.position.y=p(k.position.x),k.rotation.y=L.yaw,Ee&&(S="despeja",V=0,L.toca("andar",0))}else if(S==="despeja"){for(;ce<J.length&&V>ce*.12;){let Ee=J[ce++],Re=Ee.getWorldPosition(new w);e.attach(Ee);let Te=ce===J.length;t.voos.push({obj:Ee,de:Re,para:i.bocaMundo(new w).add(u.set((Math.random()-.5)*.6,0,-.4)),t:0,dur:.5,h:.7,gira:!0,fim:xt=>{i.tiraPacote(xt),Te&&(t.voando=Math.max(0,t.voando-j),i.chegouNoCaminhao(j))}}),Te&&(this.entregou=!0),i.somJogar()}ce>=J.length&&V>J.length*.12+.5&&(S="vaiTio",V=0,e.remove(k),k=null)}else if(S==="vaiTio")L.anda(f(n.pos.x,0,n.pos.z+1.5),3.2,be)&&(S="danca2",V=0,L.yaw=0,L.toca(L.pe.acts.robo?"robo":"danca1"));else if(S==="danca2")V>3&&(S="volta",V=0);else if(S==="volta")L.anda(f(Se+1.1,0,z+.2),3.4,be)&&(L.tira(),L=null,S="sai",V=0);else if(S==="sai"&&(H.userData.porta.rotation.y*=Math.max(0,1-be*6),V>.4&&(ye=Math.min(18,ye+be*9),H.position.z+=ye*be*this.lado),V>4))return!1;return L&&L.quadro(be),Me<60},tio(){i.anim("parado",.25);let be=L?L.g.position:H?H.position:null;be&&(n.yaw=Math.atan2(be.x-n.pos.x,be.z-n.pos.z))},cam(be,Me){if(S==="chega"&&H)return be.set(r-.8,1.8,z+6*this.lado*-1+(this.lado>0,0)),be.z=this.lado>0?Math.min(H.position.z+6,z+6):Math.max(H.position.z-6,z-6),Me.set(H.position.x,.9,H.position.z),!0;if((S==="parou"||S==="danca1")&&H){let Ee=this.var;return be.set(Se+Ee.cx,Ee.cy,z+Ee.cz),Me.set(Se+1.6,1.15,z+.1),!0}return!1},fim(){L&&L.tira(),H&&e.remove(H),k&&e.remove(k);for(let be=ce;be<J.length;be++)i.tiraPacote(J[be]);this.entregou||(t.voando=Math.max(0,t.voando-j),i.chegouNoCaminhao(j))}})}function Lt(){let F=new ht,U=x(15906565,.45,.2),j=x(2042167,.7),H=x(10265519,.4,.6),z=new _e(new Ye(1.15,.7,1.7),U);z.position.set(0,.65,0),F.add(z);let L=new _e(new Ye(1.15,.55,.4),j);L.position.set(0,.7,-.95),F.add(L);let k=new _e(new Ye(.5,.12,.45),j);k.position.set(0,1.06,-.25),F.add(k);let S=new _e(new Ye(.5,.45,.1),j);S.position.set(0,1.3,-.48),F.add(S);for(let[Me,Ee]of[[-.5,.55],[.5,.55],[-.5,-.55],[.5,-.55]]){let Re=new _e(new Ye(.06,1.3,.06),j);Re.position.set(Me,1.65,Ee),F.add(Re)}let V=new _e(new Ye(1.15,.06,1.25),j);V.position.set(0,2.3,0),F.add(V);let J=[];for(let[Me,Ee,Re]of[[-.6,.55,.3],[.6,.55,.3],[-.6,-.65,.24],[.6,-.65,.24]]){let Te=new _e(new Ot(Re,Re,.22,16),j);Te.rotation.z=Math.PI/2,Te.position.set(Me,Re,Ee),F.add(Te),J.push(Te)}for(let Me of[-.4,.4]){let Ee=new _e(new Ye(.09,2.5,.09),H);Ee.position.set(Me,1.3,.95),F.add(Ee)}let ce=new ht;ce.position.set(0,.15,1),F.add(ce);let ye=new _e(new Ye(.95,.55,.05),H);ye.position.set(0,.25,0),ce.add(ye);for(let Me of[-.28,.28]){let Ee=new _e(new Ye(.12,.05,1.05),H);Ee.position.set(Me,0,.52),ce.add(Ee)}let ve=new _e(new Ye(1,.13,1),x(10251068,.9));ve.position.set(0,.09,.55),ce.add(ve);let Se=new ht;ce.add(Se);for(let Me=0;Me<3;Me++)for(let Ee=0;Ee<2;Ee++)for(let Re=0;Re<2;Re++){let Te=i.novoPacote();e.remove(Te),Te.position.set(-.22+Ee*.44,.3+Me*.3,.32+Re*.45),Se.add(Te)}let be=new _e(new sn(.07,10,8),new _t({color:16746496}));return be.position.set(0,2.38,-.3),F.add(be),F.userData={rodas:J,garfo:ce,carga:Se,sirene:be},F}let Y=null;function mt(F){let U=i.ctxSom();if(U){if(F&&!Y){let j=U.createOscillator(),H=U.createOscillator(),z=U.createGain(),L=U.createBiquadFilter();j.type="sawtooth",H.type="square",j.frequency.value=55,H.frequency.value=82,L.type="lowpass",L.frequency.value=700,z.gain.value=0,j.connect(L),H.connect(L),L.connect(z),z.connect(i.saida()),j.start(),H.start(),Y={o:j,o2:H,g:z}}if(!F&&Y){let j=Y;Y=null,j.g.gain.setTargetAtTime(0,U.currentTime,.2),setTimeout(()=>{try{j.o.stop(),j.o2.stop()}catch{}},900)}}}let gt=(F,U)=>{let j=i.ctxSom();!j||!Y||(Y.g.gain.setTargetAtTime(F,j.currentTime,.15),Y.o.frequency.setTargetAtTime(45+U*70,j.currentTime,.2),Y.o2.frequency.setTargetAtTime(70+U*100,j.currentTime,.2))},st=()=>{let F=i.ctxSom();if(!F)return;let U=F.createOscillator(),j=F.createGain();U.type="square",U.frequency.value=1100,j.gain.setValueAtTime(.06,F.currentTime),j.gain.setValueAtTime(1e-4,F.currentTime+.18),U.connect(j),j.connect(i.saida()),U.start(),U.stop(F.currentTime+.2)};function Ce(F,U){let j=Math.min(Math.max(1,U)*s,i.restam());if(j<=0)return;t.voando+=j,A(F.nome,F.foto,j),i.pop("\u{1F69C} "+(F.nome||"").slice(0,14)+" +"+j+" \u{1F4F0}","#fde68a");let H=null,z=null,L=null,k="escuta",S=0,V=[],J=0,ce,ye=!1,ve=0,Se=[],be=!1,Me=f(c.x+.3,0,l.z+2.9);q({tipo:"empilhadeira",agradece:M(F),prendeTio:!0,inicio(){T("silencio"),mt(!0),gt(.05,.2),ce=n.pos.clone()},update(Ee){if(S+=Ee,k==="escuta"){if(gt(.04+S*.03,.2+S*.15),S>.5&&!this.g1&&(this.g1=1,_("empilhadeira")),S>2.4){k="vem",S=0,T("tensao"),this.var={x:r-2.8+Math.random()*1.6,para:11+Math.random()*5,lado:Math.random()<.5?1:-1,vel:10+Math.random()*3},H=Lt(),e.add(H),H.position.set(this.var.x,0,ce.z+30),H.rotation.y=Math.PI,J=this.var.vel;let Re=i.turma();if(Re&&Re.length){z=i.clonaPessoa(Re[Math.floor(Math.random()*Re.length)]),z.inner.position.set(0,.6,-.28),H.add(z.inner);for(let Te in z.acts)z.acts[Te].stop();(z.acts.sentar||z.acts.andar).reset().play()}L=i.rotulos.pega(M(F),F.foto||""),L.scale.multiplyScalar(1.6),e.add(L),Se=H.userData.carga.children.slice()}}else if(k==="vem"){H.position.z-=J*Ee,gt(.12,1);for(let Re of H.userData.rodas)Re.rotation.x+=J*Ee/.3;H.position.z<ce.z+this.var.para&&(k="pausa",S=0)}else if(k==="pausa")gt(.06,.4),S>2&&(k="ataca",S=0,E("sons/sai_da_frente.mp3",1),V=[f(ce.x-.85,0,ce.z+2.2),f(ce.x-.85,0,ce.z-2.5),Me.clone()],J=12);else if(k==="ataca"){let Re=V[0];if(!Re)k="sobe",S=0;else{let Te=Re.x-H.position.x,xt=Re.z-H.position.z,Ct=Math.hypot(Te,xt),An=V.length===1?Math.max(1.5,Math.min(J,Ct*1.5)):J,Jn=Math.min(Ct,An*Ee);if(Ct>.01){H.position.x+=Te/Ct*Jn,H.position.z+=xt/Ct*Jn;let ts=Math.atan2(Te,xt)-H.rotation.y;ts=Math.atan2(Math.sin(ts),Math.cos(ts)),H.rotation.y+=ts*Math.min(1,Ee*9)}for(let es of H.userData.rodas)es.rotation.x+=An*Ee/.3;Ct<.15&&V.shift(),gt(.13,An/12)}if(!ye&&Math.hypot(H.position.x-n.pos.x,H.position.z-n.pos.z)<1.4){ye=!0,this.caiuEm=this.t,C(),Le(n.pos.clone().add(u.set(0,1,0)),8,.8,2.5);let Te=W();Te&&i.tiraPacote(Te)}ye&&this.t-this.caiuEm>1.2&&!this.g2&&(this.g2=1,_("derrubado"))}else if(k==="sobe"){let Re=Math.PI-H.rotation.y;Re=Math.atan2(Math.sin(Re),Math.cos(Re)),H.rotation.y+=Re*Math.min(1,Ee*6),H.userData.garfo.position.y=.15+Math.min(1,S/1.4)*1.15,gt(.08,.6),S>1.5&&(k="despeja",S=0)}else if(k==="despeja"){for(;ve<Se.length&&S>ve*.14;){let Re=Se[ve++];Re.updateMatrixWorld(!0);let Te=Re.getWorldPosition(new w);e.attach(Re);let xt=ve===Se.length;t.voos.push({obj:Re,de:Te,para:i.bocaMundo(new w).add(u.set((Math.random()-.5)*.7,0,-.4-Math.random()*.6)),t:0,dur:.5,h:.6,gira:!0,fim:Ct=>{i.tiraPacote(Ct),xt&&(be=!0,t.voando=Math.max(0,t.voando-j),i.chegouNoCaminhao(j))}}),i.somJogar()}ve>=Se.length&&S>Se.length*.14+.5&&(k="desce",S=0)}else if(k==="desce")H.userData.garfo.position.y=.15+Math.max(0,1-S/1.1)*1.15,S>1.2&&(k="vai",S=0,T("silencio"));else if(k==="vai"){let Re=Math.min(5,.5+S*2.5);H.position.z+=Re*Ee;for(let Te of H.userData.rodas)Te.rotation.x-=Re*Ee/.3;if(this.bip=(this.bip||0)+Ee,this.bip>.5&&(this.bip=0,st()),gt(.07*Math.max(0,1-S/5),.5),S>5)return!1}return H&&(H.userData.sirene.material.color.setHex(Math.sin(performance.now()/120)>0?16746496:5579264),z&&z.mixer.update(Ee),L&&L.position.copy(H.position).add(u.set(0,2.85,0))),this.t<70},tio(){let Ee=this.t,Re=this.caiuEm!=null?Ee-this.caiuEm:-1;Re<0?(i.anim("parado",.25),H?n.yaw=Math.atan2(H.position.x-n.pos.x,H.position.z-n.pos.z):n.yaw=Math.sin(Ee*2)*.7):Re<.05?(n.yaw=Math.PI/2+.4,i.anim("caindo_de_cara",.08,1.5)):Re<.7?(n.pos.x=Math.min(i.AX1,n.pos.x+.04),n.pos.y=p(n.pos.x)):Re>2.6&&Re<2.7?i.anim("levantando_do_chao",.15,1.2):Re>5.2&&i.anim("parado",.3)},cam(Ee,Re){if(k==="pausa"&&H){let Te=Math.min(1,S/.6),xt=this.var?this.var.lado:1;return Ee.set(H.position.x+.9*xt,1.9,H.position.z-3.6-3*(1-Te)),Re.set(H.position.x,1.45,H.position.z),!0}if(k==="vem"||k==="pausa"){Ee.set(ce.x-1.3,1.6,ce.z-3.8);let Te=H?H.position:f(r-2.2,0,ce.z+14);return Re.set(Te.x,1.4,Te.z),!0}return k==="ataca"&&!ye?(Ee.set(ce.x+1.6,2.1,ce.z-5.5),Re.set(ce.x-.5,1,ce.z+2),!0):!1},fim(){mt(!1),H&&e.remove(H),L&&i.rotulos.solta(M(F),L);for(let Ee=ve;Ee<Se.length;Ee++)i.tiraPacote(Se[Ee]);!be&&ve<Se.length&&(t.voando=Math.max(0,t.voando-j),i.chegouNoCaminhao(j))}})}let nn=new sn(.11,6,4);function Qe(F=8){let U=0,j=0,H=[];m.push({update(z){if(U+=z,U<F&&U>j){j=U+.35+Math.random()*.4;let L=new _t({color:new Ve().setHSL(Math.random(),1,.6),transparent:!0,blending:zn,depthWrite:!1}),k=f(n.pos.x+(Math.random()-.5)*7,5.5+Math.random()*2.5,n.pos.z-3-Math.random()*5);for(let S=0;S<44;S++){let V=new _e(nn,L);V.position.copy(k),e.add(V),H.push({s:V,v:new w().randomDirection().multiplyScalar(2.5+Math.random()*1.5),t:0})}i.ruido(.5,200,60,.5,.7)}for(let L=H.length-1;L>=0;L--){let k=H[L];k.t+=z,k.v.y-=2.5*z,k.v.multiplyScalar(1-z*.8),k.s.position.addScaledVector(k.v,z),k.s.scale.setScalar(Math.max(.01,1-k.t/1.4)),k.t>1.4&&(e.remove(k.s),H.splice(L,1))}return U<F+1.5||H.length>0}})}function Ke(F=8){let U=i.turma();if(!U||!U.length)return;let j=[];[[-1.6,-1.2],[1.6,-1.2],[-2.4,.4],[2.4,.4],[-1.2,1.4],[1.3,1.5]].forEach(([z,L],k)=>{let S=i.clonaPessoa(U[k%U.length]),V=new ht;V.add(S.inner),e.add(V);let J=Math.max(r+4.2,Math.min(r+8.8,n.pos.x+z)),ce=n.pos.z+L;V.position.set(J,p(J),ce),V.rotation.y=Math.atan2(n.pos.x-J,n.pos.z-ce)+(Math.random()-.5);for(let ve in S.acts)S.acts[ve].stop();let ye=S.acts[["danca1","danca2","robo"][k%3]]||S.acts.danca1||S.acts.andar;ye&&(ye.reset().play(),ye.time=Math.random()*2),j.push({g:V,pe:S})});let H=0;m.push({update(z){H+=z;for(let L of j)L.pe.mixer.update(z);if(H>F){for(let L of j)e.remove(L.g);return!1}return!0}})}function N(){let F=document.getElementById("top3");if(!F)return;let U=Object.entries(t.top||{}).sort((z,L)=>L[1].n-z[1].n).slice(0,3),j=["\u{1F947}","\u{1F948}","\u{1F949}"],H=z=>String(z||"").replace(/[&<>"]/g,L=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[L]);F.innerHTML='<div class="tt">\u{1F389} CAMINH\xC3O CHEIO! \xB7 \u{1F3C6} TOP 3</div>'+(U.length?U.map(([z,L],k)=>`<div class="lin"><span class="md">${j[k]}</span>${L.foto?`<img src="${/^https?:/.test(L.foto)?"foto?u="+encodeURIComponent(L.foto):H(L.foto)}" onerror="this.style.visibility='hidden'">`:'<span class="sf">\u{1F642}</span>'}<span class="nm">${H(z.slice(0,18))}</span><span class="qt">${L.n} \u{1F4F0}</span></div>`).join(""):'<div class="lin"><span class="nm">O Tio carregou tudo sozinho hoje!</span></div>'),F.classList.add("mostra"),document.body.classList.add("na-festa"),clearTimeout(N.t),N.t=setTimeout(()=>{F.classList.remove("mostra"),document.body.classList.remove("na-festa")},9e3)}function b(){Qe(8),Ke(8.5),N()}function re(F,U){let j=Math.max(1,Number(F.qtd)||1),H=Math.max(1,Number(F.moedas)||1);return U==="cafe"?(he(F,H*j),!0):U==="vento"?(at(F),!0):U==="passaros"?(xe(F),!0):U==="carrinho"?(Ft(F,H*j),!0):U==="empilhadeira"?(Ce(F,H*j),!0):!1}return i.C.anima(F=>{try{Ie(F)}catch(U){console.log("caf\xE9:",U.message)}if(window.__cenaAtual=O?{tipo:O.tipo,t:O.t}:null,O){O.t+=F;let U=!0;try{U=O.update(F)}catch(j){console.log("cena:",j.message),U=!1}try{U!==!1&&O&&O.pose&&O.pose(F)}catch(j){console.log("pose:",j.message)}U===!1&&ee()}for(let U=m.length-1;U>=0;U--){let j=!0;try{j=m[U].update(F)}catch(H){console.log("presente:",H.message),j=!1}j===!1&&m.splice(U,1)}}),{presente:re,pacoteEntregue:me,festa:b,soma:A,fimCafe:we,controlaTio:y,moverTio:$,camera:Q,temCena:()=>!!O,limpa(){t.cafe=null,t.top={},X.length=0,O&&ee()}}}var gE=12;function sg(i){let{scene:e,J:t,RUA:n,PILHA:s,ENTREGA:r,CAMINHAO:o}=i,a=[],l=[],c=0,u=-1,h=0,d=D=>Math.abs(D-n)<3.65?.02:.16,f=new w,p=new w,x=new w,m=new w,g=new w,{pega:M,solta:A}=i.rotulos,E={fase:"jornal",chao:D=>d(D),inicio:()=>new w(n+6.3+Math.random()*2.3,0,s.z+7+Math.random()*2.5),pega:D=>new w(s.x-.35-D%3*.55,0,s.z-1.05-D%2*.45),yawPega:0,origem:()=>new w(s.x-.2,s.y+.9,s.z-.3),objeto:()=>i.novoPacote(),tira:D=>i.tiraPacote(D),joga:D=>new w(r.x+(D%5-2)*.5,0,r.z+.4+D%2*.5),yawJoga:Math.PI,alvo:()=>i.bocaMundo(new w).add(new w((Math.random()-.5)*.6,0,-.4)),chegou:D=>i.chegouNoCaminhao(D),volta:()=>new w(n+6.8+Math.random()*1.6,0,r.z+.6),sai:()=>new w(n+6.8+Math.random()*1.6,0,o.z-14),restam:()=>i.restam(),reserva:D=>{t.voando+=D},libera:D=>{t.voando=Math.max(0,t.voando-D)},por:i.PACOTE},P=D=>D==="jornal"?E:i.rotaPeixe&&i.rotaPeixe(),C=null,_=[];function T(D){let ne=new ht,ie=new ft({color:1409085,roughness:.5,metalness:.3}),I=new ft({color:3621201,roughness:.5,metalness:.6}),de=new _e(new Ot(.42,.3,.3,4,1,!0),ie);de.rotation.y=Math.PI/4,de.scale.set(1,1,1.4),de.position.set(0,.55,.1),de.material.side=Wt,ne.add(de);let te=new _e(new Ye(.42,.03,.58),ie);te.position.set(0,.41,.1),ne.add(te);let pe=new _e(new Ot(.17,.17,.09,16),new ft({color:1118481,roughness:.8}));pe.rotation.z=Math.PI/2,pe.position.set(0,.17,.58),ne.add(pe);for(let se of[-.22,.22]){let he=new _e(new Ot(.022,.022,1.25,8),I);he.rotation.x=Math.PI/2-.32,he.position.set(se,.5,-.12),ne.add(he);let me=new _e(new Ot(.018,.018,.38,6),I);me.position.set(se*.8,.2,-.15),ne.add(me)}let ge=new ht;ne.add(ge);for(let se=0;se<Math.min(10,D);se++){let he=i.novoPacote();e.remove(he),he.position.set((se%2-.5)*.26,.52+Math.floor(se/4)*.2,-.08+Math.floor(se/2)%2*.3),he.scale.setScalar(.85),ge.add(he)}return ne.userData={roda:pe,carga:ge,maos:[new w(-.24,.74,-.66),new w(.24,.74,-.66)]},ne}function X(D){let ne=i.turma();if(!ne||!ne.length)return!1;let ie=P(D.fase);if(!ie)return!1;let I=Math.floor(Math.random()*ne.length);I===u&&(I=(I+1)%ne.length),u=I;let de=ne[I],te=i.clonaPessoa(de),pe=new ht;pe.add(te.inner),e.add(pe);let ge=te.acts;for(let Fe in ge)Fe!=="andar"&&ge[Fe].stop();let se=null;te.inner.traverse(Fe=>{!se&&/^bip[_\s]?Head\d*_\d+$/i.test(Fe.name)&&(se=Fe)}),se||te.inner.traverse(Fe=>{!se&&Fe.isBone&&/head/i.test(Fe.name)&&!/nub|top|end/i.test(Fe.name)&&(se=Fe)});let he=M(D.nome,D.foto);ie.escalaRotulo&&he.scale.multiplyScalar(ie.escalaRotulo),e.add(he);let me=c++,we=(i.passo()||1.5)*de.alt/1.78,Ie=l.length>20?1.35:1,Ue={R:ie,g:pe,mixer:te.mixer,andar:ge.andar,ossos:i.ossosBraco(te.inner),osCab:se,sp:he,alt:de.alt,estado:"entra",t:0,n:D.n,nome:D.nome,pos:ie.inicio(me),pega:ie.pega(me),corta:ie.corta?ie.corta(me):null,joga:ie.joga(me),volta:ie.volta(me),sai:ie.sai(me),vel:we,v:1.55*Ie,obj:null,obj0:null,yaw:Math.PI,braco:0,golpes:0,faca:null};if(D.carrinho){let Fe=T(D.pac);Fe.position.set(0,0,.95),pe.add(Fe),Ue.carrinho=Fe,Ue.estado="leva",Ue.v=2,ie.fase==="jornal"&&Ue.pos.set(n+6.6+Math.random()*.8,0,s.z+2.5),Ue.joga=ie.joga(1).add(new w(0,0,.5))}return Ue.pos.y=ie.chao(Ue.pos.x),Ue.andar.play(),a.push(Ue),!0}function O(D,ne,ie){let I=ne.x-D.pos.x,de=ne.z-D.pos.z,te=Math.hypot(I,de);if(te<.12)return D.andar.timeScale=0,!0;let pe=Math.min(te,D.v*ie);return D.pos.x+=I/te*pe,D.pos.z+=de/te*pe,D.andar.timeScale=Math.min(1.8,D.v/D.vel),q(D,Math.atan2(I,de),ie),!1}function q(D,ne,ie){let I=ne-D.yaw;I=Math.atan2(Math.sin(I),Math.cos(I)),D.yaw+=I*Math.min(1,ie*8)}function G(D){D.obj&&(D.R.tira||(ne=>e.remove(ne)))(D.obj),D.faca&&D.R.tiraCutelo&&D.R.tiraCutelo(D.faca),D.carrinho&&D.carrinho.userData.carga.clear(),A(D.nome,D.sp),e.remove(D.g),D.mixer.stopAllAction(),D.g.traverse(ne=>{ne.isMesh&&ne.material.dispose?.()})}function ee(D,ne){let ie=D.ossos;return ie?(ie.Lupperarm.getWorldPosition(f),ie.Rupperarm.getWorldPosition(p),m.set(Math.sin(D.yaw),0,Math.cos(D.yaw)),ne.copy(f).add(p).multiplyScalar(.5).addScaledVector(m,.32*D.alt/1.75).setY((f.y+p.y)/2-.2*D.alt/1.75)):ne.copy(D.pos).setY(D.pos.y+D.alt*.62)}function y(D,ne,ie){let I=D.ossos;if(!I)return;m.set(Math.sin(D.yaw),0,Math.cos(D.yaw)),g.set(m.z,0,-m.x);let de=.2*D.alt/1.75;i.ikBraco([I.Lupperarm,I.Lforearm,I.Lhand],ne.clone().addScaledVector(g,de),g.clone()),ie||i.ikBraco([I.Rupperarm,I.Rforearm,I.Rhand],ne.clone().addScaledVector(g,-de),g.clone().negate())}function $(D){t.fase!==C&&((a.length||l.length||_.length)&&le(),C=t.fase);let ne=performance.now();if(a.length<gE&&l.length&&ne>h&&i.turma()){let ie=l[0];X(ie)?(l.shift(),h=ne+(l.length>20?260:420)):P(ie.fase)||l.shift()}for(let ie=a.length-1;ie>=0;ie--){let I=a[ie],de=I.R;I.t+=D;let te=!1,pe=null;if(I.estado==="entra")O(I,I.pega,D)&&(I.estado="pega",I.t=0);else if(I.estado==="pega")q(I,de.yawPega,D),I.obj||(I.obj=de.objeto(),I.obj0=de.origem()),te=!0,I.t>.55&&(I.estado=I.corta?"vaiCortar":"leva",I.t=0);else if(I.estado==="vaiCortar")te=!0,O(I,I.corta.pos,D*.92)&&(I.estado="corta",I.t=0,I.golpes=0,!I.faca&&de.cutelo&&(I.faca=de.cutelo()));else if(I.estado==="corta"){q(I,I.corta.yaw,D);let ge=(I.t-.3)/.42;if(I.t>.3){let se=ge-Math.floor(ge),he=se<.55?se/.55:1-(se-.55)/.45;pe=I.corta.tabua.clone().add(x.set(0,.06+he*.38,0)),Math.floor(ge)>I.golpes-1&&se>.9&&I.golpes<3&&(I.golpes++,i.somTac&&i.somTac())}I.t>.3+3*.42&&(I.estado="leva",I.t=0,I.faca&&de.tiraCutelo&&(de.tiraCutelo(I.faca),I.faca=null))}else if(I.estado==="leva")te=!0,O(I,I.joga,D*.92)&&(I.estado="joga",I.t=0);else if(I.estado==="joga"&&I.carrinho){q(I,de.yawJoga,D);let ge=I.carrinho.userData.carga.children;if(I.solta=I.solta||0,I.t>.4&&ge.length&&I.t>.4+I.solta*.15){let se=ge[ge.length-1];se.updateMatrixWorld(!0);let he=se.getWorldPosition(new w);I.carrinho.userData.carga.remove(se),se.position.copy(he),se.scale.setScalar(1),e.add(se),I.solta++;let me=ge.length===0,we=I.n;i.somJogar&&i.somJogar(),_.push({o:se,R:de,de:he,para:de.alvo(),t:0,dur:.55,h:.9,n:me?we:0,so:!me}),me&&(I.n=0)}!ge.length&&I.t>.4+I.solta*.15+.5&&(I.estado="volta",I.t=0)}else if(I.estado==="joga"){if(q(I,de.yawJoga,D),te=I.t<.3,I.t>.3&&I.obj){let ge=I.obj,se=I.n;I.obj=null,i.somJogar&&i.somJogar(),_.push({o:ge,R:de,de:ge.position.clone(),para:de.alvo(),t:0,dur:.6,h:1.1,n:se}),I.n=0}I.t>.8&&(I.estado="volta",I.t=0)}else if(I.estado==="volta")O(I,I.volta,D)&&(I.estado="sai");else if(I.estado==="sai"&&O(I,I.sai,D)){G(I),a.splice(ie,1);continue}if(I.pos.y=de.chao(I.pos.x),I.g.position.copy(I.pos),I.g.rotation.y=I.yaw,I.mixer.update(D),I.g.updateMatrixWorld(!0),I.carrinho){if(I.carrinho.userData.roda.rotation.x+=(I.andar.timeScale>0?I.v:0)*D/.17,I.ossos){I.carrinho.updateMatrixWorld(!0);let[ge,se]=I.carrinho.userData.maos;m.set(Math.sin(I.yaw),0,Math.cos(I.yaw)),g.set(m.z,0,-m.x),i.ikBraco([I.ossos.Lupperarm,I.ossos.Lforearm,I.ossos.Lhand],I.carrinho.localToWorld(se.clone()),g.clone()),i.ikBraco([I.ossos.Rupperarm,I.ossos.Rforearm,I.ossos.Rhand],I.carrinho.localToWorld(ge.clone()),g.clone().negate())}I.osCab?I.osCab.getWorldPosition(f):f.copy(I.pos).setY(I.pos.y+I.alt),I.sp.position.set(f.x,f.y+.4*I.alt/1.75,f.z);continue}if(I.braco=Math.max(0,Math.min(1,I.braco+(te||I.estado==="corta"?D*6:-D*4))),I.estado==="corta"&&I.obj)I.obj.position.lerp(I.corta.tabua.clone().add(x.set(0,.05,0)),Math.min(1,D*10)),I.obj.rotation.set(0,I.yaw+Math.PI/2,0),pe&&I.ossos&&(i.ikBraco([I.ossos.Rupperarm,I.ossos.Rforearm,I.ossos.Rhand],pe,g.set(-Math.cos(I.yaw),0,Math.sin(I.yaw))),I.faca&&i.seguraCutelo&&i.seguraCutelo(I.faca,I.ossos.Rhand,I.ossos.Rforearm,g)),y(I,I.corta.tabua.clone().add(x.set(0,.08,0)),!0);else if(I.obj||I.braco>.02){let ge=ee(I,new w);if(I.obj){if(I.estado==="pega"){let se=Math.min(1,I.t/.45);I.obj.position.lerpVectors(I.obj0,ge,se),I.obj.position.y+=Math.sin(se*Math.PI)*.25}else I.obj.position.copy(ge);I.obj.rotation.set(0,I.yaw+(de.fase==="jornal"?0:Math.PI/2),0)}if(I.braco>.02){let se=I.obj?I.obj.position:ge;y(I,new w().copy(I.pos).setY(se.y-.35).lerp(se,I.braco))}}I.osCab?I.osCab.getWorldPosition(f):f.copy(I.pos).setY(I.pos.y+I.alt),I.sp.position.set(f.x,f.y+.4*I.alt/1.75,f.z)}for(let ie=_.length-1;ie>=0;ie--){let I=_[ie];I.t+=D/I.dur;let de=Math.min(1,I.t);I.o.position.lerpVectors(I.de,I.para,de),I.o.position.y+=Math.sin(de*Math.PI)*I.h,I.o.rotation.z+=D*8,de>=1&&(_.splice(ie,1),(I.R.tira||(te=>e.remove(te)))(I.o),I.n&&(I.R.libera(I.n),I.R.chegou(I.n)))}}function Q(D,ne){let ie=P(t.fase);if(!ie)return 0;ne=Math.max(1,Math.min(400,Math.floor(ne)||1));let I=0;for(let de=0;de<ne;de++){let te=ie.restam();if(te<=0)break;let pe=Math.min(ie.por,te);ie.reserva(pe),I+=pe,l.push({n:pe,fase:t.fase,nome:(D.nome||"?").slice(0,24),foto:D.foto||""})}return I}function W(D,ne){let ie=P(t.fase);if(!ie)return 0;let I=Math.min(Math.max(1,ne)*ie.por,ie.restam());return I<=0?0:(ie.reserva(I),l.unshift({n:I,pac:Math.max(1,ne),carrinho:!0,fase:t.fase,nome:(D.nome||"?").slice(0,24),foto:D.foto||""}),I)}function le(){for(let D of a)G(D),D.n&&D.R.libera(D.n);for(let D of l){let ne=P(D.fase);ne&&ne.libera(D.n)}for(let D of _)(D.R.tira||(ne=>e.remove(ne)))(D.o),D.R.libera(D.n);a.length=0,l.length=0,_.length=0}return{montaCarrinho:T,update:$,chegam:Q,chegaCarrinho:W,limpa:le,quantos:()=>a.length+l.length,dbg:()=>({fila:l.length,l:a.map(D=>[D.estado,+D.pos.x.toFixed(1),+D.pos.z.toFixed(1)])})}}function rg(i){let e=new Map;function t(s,r){let o=e.get(s);if(!o){let l=document.createElement("canvas");l.width=512,l.height=600;let c=l.getContext("2d");c.scale(2,2),c.imageSmoothingQuality="high";let u=new vn(l);u.colorSpace=Pt,u.anisotropy=4,u.generateMipmaps=!0,u.minFilter=Qn;let h=d=>{if(c.clearRect(0,0,256,300),c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.fillStyle="#1b1b1b",c.beginPath(),c.arc(128,104,100,0,Math.PI*2),c.fill(),c.fillStyle="#f97316",c.beginPath(),c.arc(128,104,94,0,Math.PI*2),c.fill(),c.save(),c.beginPath(),c.arc(128,104,82,0,Math.PI*2),c.clip(),d){let x=Math.min(d.width,d.height);c.drawImage(d,(d.width-x)/2,(d.height-x)/2,x,x,46,22,164,164)}else c.fillStyle="#0f5132",c.fillRect(0,0,256,300),c.fillStyle="#fff",c.font="bold 96px Arial",c.textAlign="center",c.textBaseline="middle",c.fillText((s||"?")[0].toUpperCase(),128,108);c.restore();let f=(s||"").slice(0,12);c.font="bold 46px Arial";let p=Math.min(254,c.measureText(f).width+28);c.fillStyle="rgba(17,24,39,.94)",c.beginPath(),c.roundRect(128-p/2,220,p,66,33),c.fill(),c.fillStyle="#fff",c.textAlign="center",c.textBaseline="middle",c.fillText(f,128,254,244),u.needsUpdate=!0};if(h(null),r){let d=new Image;d.crossOrigin="anonymous",d.onload=()=>h(d),d.src=/^https?:/.test(r)?"foto?u="+encodeURIComponent(r):r}o={tex:u,n:0},e.set(s,o)}o.n++;let a=new Yn(new Bn({map:o.tex,transparent:!0,depthWrite:!1}));return a.scale.set(.55,.55*300/256,1),a}function n(s,r){i.remove(r),r.material.dispose();let o=e.get(s);o&&--o.n<=0&&(o.tex.dispose(),e.delete(s))}return{pega:t,solta:n}}var og=["correndo","correndo_com_caixa","carregando_caixa","parado","pegando_objeto","arremessando","pulo","tropecando","comemorando","pose_sentado_homem","caindo_de_cara","levantando_do_chao","sentado_vitoria","sentado_parado","sentado_conversando","sentado_conversando_2"],xE=new Set(["pegando_objeto","arremessando","pulo","tropecando","comemorando","caindo_de_cara","levantando_do_chao","sentado_vitoria"]);function ag(i){let{scene:e,tio:t,trocar:n,nodePos:s,texturaJornal:r,criaCaminhao:o,batida:a,ctxSom:l,saida:c,relata:u,poeira:h,qs:d}=i,f=s(2),p=f-9,x=f+8.5,m=new w(f+3.6,0,s(2)-37.5),g=new w(m.x,0,m.z+3),M=new w(m.x+.3,.05,g.z+1.6),A=new w(f+9.35,.16,s(2)-21),E=new w(x-.05,.16,A.z),P=m.z-6.5,C=E.z+8,_=m.x-1.55,T=m.x+1.55,X=m.z-4.3,O=g.z+.35;function q(B){if(st&&st.visible&&Math.abs(st.position.z-m.z)<.5&&B.x>_&&B.x<T&&B.z>X&&B.z<O){let Z=[B.x-_,T-B.x,B.z-X,O-B.z],fe=Math.min(...Z);fe===Z[0]?B.x=_:fe===Z[1]?B.x=T:fe===Z[2]?B.z=X:B.z=O}}let G=f+4,ee=(()=>{try{return JSON.parse(localStorage.getItem("tioTrabalho")||"{}")}catch{return{}}})(),y={nivel:Math.max(1,ee.nivel|0)||1,feitos:Math.max(0,ee.feitos|0),carregando:null,estado:"livre",t:0,chao:[],voos:[],fim:!1,piloto:0,boost:0,prontoAnim:!1},$=5,Q=rg(e),W=()=>1e3,le=()=>1e3,D=B=>B<=1?5:B<=5?10:B<=10?20:B<=30?30:Math.round(B),ne=B=>{let Z=Math.max(1,Number(B.qtd)||1),fe=Number(B.moedas)||Math.max(1,Math.round((Number(B.valor)||Z)/Z));return D(fe)*Z};y.meta=W(y.nivel),y.feitos>=y.meta&&(y.feitos=0),y.voando=0,y.fase="jornal";let ie=()=>{try{localStorage.setItem("tioTrabalho",JSON.stringify({nivel:y.nivel,feitos:y.feitos,fase:y.fase,entregas:y.entregas}))}catch{}},I=null,de=.548/104.3,te=new dt().setFromAxisAngle(new w(1,0,0),-Math.PI/2),pe=new dt;function ge(B){for(let Z of B.tracks){let fe=Z.values;if(/Hips\.position$/.test(Z.name)){for(let Ae=0;Ae<fe.length;Ae+=3){let et=fe[Ae],Ze=fe[Ae+1],Tt=fe[Ae+2];fe[Ae]=de*et,fe[Ae+1]=de*Tt,fe[Ae+2]=-de*Ze}for(let Ae=3;Ae<fe.length;Ae+=3)fe[Ae]=fe[0],fe[Ae+1]=fe[1]}else if(/Hips\.quaternion$/.test(Z.name))for(let Ae=0;Ae<fe.length;Ae+=4)pe.fromArray(fe,Ae),pe.premultiply(te),pe.toArray(fe,Ae)}return B}let se=new Ii,he=og.length;for(let B of og)se.load("models/jogo/"+B+".glb",Z=>{let fe=ge(Z.animations[0]);fe.name=B;let Ae=t.mixer.clipAction(fe);t.acts[B]=Ae,xE.has(B)&&(Ae.setLoop(ks,1),Ae.clampWhenFinished=!0),--he===0&&(y.prontoAnim=!0,console.log("anima\xE7\xF5es do trabalho prontas"))},void 0,Z=>{u("anima\xE7\xE3o do trabalho falhou: "+B+" "+(Z&&Z.message)),--he===0&&(y.prontoAnim=!0)});function me(B){let Z=document.createElement("canvas");Z.width=256,Z.height=128;let fe=Z.getContext("2d");if(B){fe.fillStyle="#efe9db",fe.fillRect(0,0,256,128),fe.fillStyle="#1f3b73",fe.fillRect(0,0,256,18),fe.fillStyle="#b3242a",fe.font="bold 30px Georgia, serif",fe.textAlign="center",fe.fillText("JORNAL",128,52),fe.fillStyle="#333";for(let et=0;et<6;et++)fe.fillRect(18,66+et*9,100,4),fe.fillRect(138,66+et*9,100,4)}else{fe.fillStyle="#e9e2d0",fe.fillRect(0,0,256,128);for(let et=0;et<128;et+=3)fe.fillStyle=et%6?"#d8cfb9":"#f6f1e4",fe.fillRect(0,et,256,1.5)}fe.fillStyle="#7a5a33",fe.fillRect(120,0,16,128),B&&fe.fillRect(0,56,256,14);let Ae=new vn(Z);return Ae.colorSpace=Pt,Ae}let we=new Ye(.5,.26,.38),Ie=new ft({map:me(!1),roughness:.85}),Ue=new ft({map:me(!0),roughness:.8}),Fe=[Ie,Ie,Ue,Ie,Ie,Ie],Pe=()=>{let B=new _e(we,Fe);return B.castShadow=!1,e.add(B),B},Le=B=>{B&&B.parent&&B.parent.remove(B)},He=new ht;He.position.copy(A),e.add(He);{let B=new ft({color:9069111,roughness:.9});for(let Ze of[-.42,0,.42]){let Tt=new _e(new Ye(1.2,.05,.22),B);Tt.position.set(0,.13,Ze),He.add(Tt)}for(let Ze of[-.5,0,.5]){let Tt=new _e(new Ye(.14,.11,1.06),B);Tt.position.set(Ze,.055,0),He.add(Tt)}let Z=document.createElement("canvas");Z.width=256,Z.height=96;let fe=Z.getContext("2d");fe.fillStyle="#1f3b73",fe.fillRect(0,0,256,96),fe.fillStyle="#fff",fe.font="bold 34px Arial",fe.textAlign="center",fe.fillText("JORNAL",128,44),fe.font="bold 22px Arial",fe.fillText("DO BAIRRO",128,78);let Ae=new vn(Z);Ae.colorSpace=Pt;let et=new _e(new fn(.9,.34),new ft({map:Ae,roughness:.6}));et.position.set(0,1.75,-.66),He.add(et);for(let Ze of[-1,1]){let Tt=new _e(new Ye(.05,1.6,.05),B);Tt.position.set(Ze*.4,.9,-.66),He.add(Tt)}}let at=16,xe=new Hn(we,Fe,at);xe.position.copy(A),e.add(xe);let Mt=new nt,lt=new w,Ut=new w(1,1,1),Ft=new dt,Lt=new qn;function Y(B){let Z=Math.floor(B/4),fe=B%4;return lt.set(fe%2?.27:-.27,.29+Z*.27,fe<2?-.2:.2)}let mt=()=>Math.max(0,y.meta-y.feitos-(y.carregando?$:0)-y.chao.length*$-y.voando);function gt(){let B=Math.min(at,Math.ceil(mt()/$));for(let Z=0;Z<B;Z++)Lt.set(0,(Z*37%7-3)*.03,0),Ft.setFromEuler(Lt),Mt.compose(Y(Z),Ft,Ut),xe.setMatrixAt(Z,Mt);xe.count=B,xe.instanceMatrix.needsUpdate=!0}let st=null,Ce=null;function nn(){let B=o(),Z=B.children[0],fe=Z.material.slice();fe[5]=new _t({visible:!1}),Z.material=fe;let Ae=new _e(new Ye(2.18,2.28,4.1),new ft({color:8020552,roughness:1,side:Mn}));Ae.position.copy(Z.position),B.add(Ae);let et=[];for(let Ze of[-1,1]){let Tt=new ht;Tt.position.set(Ze*1.15,1.85,-3),B.add(Tt);let gn=new _e(new Ye(1.12,2.3,.05),new ft({color:15328211,roughness:.7}));gn.position.set(-Ze*.56,0,0),Tt.add(gn),Tt.rotation.y=Ze*1.95,et.push(Tt)}B.userData.portas=et,Ce=new Hn(we,Fe,64),Ce.count=0,B.add(Ce),B.position.copy(m),B.rotation.y=Math.PI,e.add(B),st=B,Ke()}function Qe(B){let Z=Math.floor(B/16),fe=B%16,Ae=Math.floor(fe/4),et=fe%4;return lt.set(-.8+et*.53,.78+Z*.27,.95-Ae*.52)}function Ke(){if(!Ce)return;let B=Math.min(64,Math.round(y.feitos/y.meta*64));for(let Z=0;Z<B;Z++)Lt.set(0,(Z*53%5-2)*.05,0),Ft.setFromEuler(Lt),Mt.compose(Qe(Z),Ft,Ut),Ce.setMatrixAt(Z,Mt);Ce.count=B,Ce.instanceMatrix.needsUpdate=!0}let N=B=>B.set(m.x,1.55,g.z-.7);function b(B,Z,fe,Ae,et=1){let Ze=l();if(!Ze)return;let Tt=Math.floor(Ze.sampleRate*B),gn=Ze.createBuffer(1,Tt,Ze.sampleRate),It=gn.getChannelData(0);for(let Vt=0;Vt<Tt;Vt++)It[Vt]=(Math.random()*2-1)*Math.pow(1-Vt/Tt,1.4);let ot=Ze.createBufferSource();ot.buffer=gn;let zt=Ze.createBiquadFilter();zt.type="bandpass",zt.Q.value=et,zt.frequency.setValueAtTime(Z,Ze.currentTime),zt.frequency.exponentialRampToValueAtTime(fe,Ze.currentTime+B);let hn=Ze.createGain();hn.gain.value=Ae,ot.connect(zt),zt.connect(hn),hn.connect(c()),ot.start()}let re=()=>b(.25,2400,1200,.5,.8),F=()=>b(.35,500,2e3,.35,1.2);function U(){let B=l();if(!B)return;let Z=B.currentTime;[523,659,784,1047].forEach((fe,Ae)=>{let et=B.createOscillator(),Ze=B.createGain();et.type="triangle",et.frequency.value=fe,Ze.gain.setValueAtTime(0,Z+Ae*.13),Ze.gain.linearRampToValueAtTime(.22,Z+Ae*.13+.02),Ze.gain.exponentialRampToValueAtTime(.001,Z+Ae*.13+(Ae===3?.9:.3)),et.connect(Ze),Ze.connect(c()),et.start(Z+Ae*.13),et.stop(Z+Ae*.13+1)})}let j=()=>{let B=l();if(!B)return;let Z=B.createOscillator(),fe=B.createGain();Z.type="square",Z.frequency.value=1150,fe.gain.setValueAtTime(.06,B.currentTime),fe.gain.setValueAtTime(0,B.currentTime+.22),Z.connect(fe),fe.connect(c()),Z.start(),Z.stop(B.currentTime+.25)},H=()=>{let B=l();if(!B)return;let Z=B.createOscillator(),fe=B.createGain();Z.type="sine",Z.frequency.setValueAtTime(880,B.currentTime),Z.frequency.exponentialRampToValueAtTime(1320,B.currentTime+.08),fe.gain.setValueAtTime(.18,B.currentTime),fe.gain.exponentialRampToValueAtTime(.001,B.currentTime+.35),Z.connect(fe),fe.connect(c()),Z.start(),Z.stop(B.currentTime+.4)},z=document.getElementById("placa"),L=document.getElementById("jogo-banner"),k=document.getElementById("jogo-pops");function S(){document.body.classList.toggle("fase-moto",y.fase==="moto"),z&&(z.innerHTML=y.fase==="moto"?`\u{1F41F} PEIXES <b>${y.entregas}/${y.metaE}</b>`:`\u{1F4F0} CAMINH\xC3O <b>${y.feitos}/${y.meta}</b>`)}let V=document.getElementById("jogo-fade");function J(B){if(!V)return B();V.classList.add("mostra"),setTimeout(()=>{try{B()}finally{setTimeout(()=>V.classList.remove("mostra"),250)}},550)}function ce(B,Z){if(!k)return;let fe=document.createElement("div");fe.className="pop",fe.textContent=B,Z&&(fe.style.color=Z),fe.style.left=30+Math.random()*40+"%",k.appendChild(fe),setTimeout(()=>fe.remove(),2600)}function ye(){ve(y.fase==="moto"?"\u{1F41F} COMANDOS<small>ESPA\xC7O d\xE1 uma facada (3 facadas = peixe no balde)<br>P piloto autom\xE1tico<br>0 zera o placar</small>":"\u{1F4F0} COMANDOS<small>W A S D anda \xB7 SHIFT corre \xB7 ESPA\xC7O pega na banca / joga no caminh\xE3o / pula<br>P piloto autom\xE1tico \xB7 0 zera o placar</small>",6e3)}function ve(B,Z=4500){L&&(L.innerHTML=B,L.classList.add("mostra"),clearTimeout(ve.t),ve.t=setTimeout(()=>L.classList.remove("mostra"),Z))}let Se={w:0,a:0,s:0,d:0,shift:0},be={w:0,a:0,s:0,d:0,shift:0},Me=!1,Ee=0,Re={w:"w",arrowup:"w",a:"a",arrowleft:"a",s:"s",arrowdown:"s",d:"d",arrowright:"d",shift:"shift"};addEventListener("keydown",B=>{let Z=B.key.toLowerCase();Re[Z]?(Se[Re[Z]]=1,Ee=performance.now(),B.preventDefault()):Z===" "||Z==="spacebar"?(B.repeat||(Me=!0),Ee=performance.now(),B.preventDefault()):Z==="p"&&!B.repeat?Ct(!y.piloto):Z==="0"&&!B.repeat?xt():Z==="t"&&!B.repeat?ye():Z==="1"&&!B.repeat?ue("jornal"):Z==="2"&&!B.repeat&&ue("moto")}),addEventListener("keyup",B=>{let Z=B.key.toLowerCase();Re[Z]&&(Se[Re[Z]]=0)}),addEventListener("blur",()=>{Se.w=Se.a=Se.s=Se.d=0});function Te(B){B&&(B.k&&B.k in be&&(be[B.k]=B.v?1:0,Ee=performance.now(),B.v&&(be.t=performance.now())),B.acao&&(Me=!0,Ee=performance.now()),"piloto"in B&&Ct(!!B.piloto),(B.fase==="moto"||B.fase==="jornal")&&ue(B.fase),B.zera&&xt())}function xt(){try{Ne.limpa(),wt.limpa()}catch{}y.nivel=1,y.feitos=0,y.meta=W(1),y.entregas=0,y.metaE=le(1),y.voando=0,y.voandoP=0,y.fim=!1,y.carregando&&(Le(y.carregando),y.carregando=null);for(let B of y.chao)Le(B);y.chao=[],ie(),Ke(),gt(),S(),y.fase!=="jornal"&&ue("jornal"),ve("\u{1F504} PLACAR ZERADO<small>dia 1 \xB7 caminh\xE3o e balde vazios</small>",3e3)}setInterval(()=>{be.t&&performance.now()-be.t>4e3&&(be.w||be.a||be.s||be.d)&&(be.w=be.a=be.s=be.d=0)},1e3);function Ct(B){y.piloto=B?1/0:0;try{window.__sock&&window.__sock.emit("jogoPiloto",{on:!!B,ate:0})}catch{}console.log("piloto autom\xE1tico",B?"ligado":"desligado")}let An=new w,Jn=new w,es=new w,ts="";function Ln(B,Z=.18,fe=1){let Ae=t.acts[B];Ae&&((ts!==B||!Ae.isRunning())&&(n(B,Z),ts=B),Ae.timeScale=fe)}let ac=(B,Z)=>Math.hypot(t.pos.x-B.x,t.pos.z-B.z)<Z,Ui=()=>t.pos.x>E.x-1.6&&Math.abs(t.pos.z-E.z)<1.5,Nr=()=>ac(M,1.9);function cc(){if(!(y.estado!=="livre"||y.fim)){if(!y.carregando){let B=y.chao.find(Z=>Math.hypot(Z.position.x-t.pos.x,Z.position.z-t.pos.z)<1.3);return B?Js(B):Ui()&&mt()>0?Js(null):uc()}if(Nr())return lc();Fi()}}function Wo(B){t.yawAlvo=Math.atan2(B.x-t.pos.x,B.z-t.pos.z)}function Js(B){y.estado="pegar",y.t=0,y.doChao=B,Wo(B?B.position:A),Ln("pegando_objeto",.15,y.cafe&&y.cafe.fase==="turbo"?2.3:1.6)}function lc(){y.estado="jogar",y.t=0,Wo(g),Ln("arremessando",.15,y.cafe&&y.cafe.fase==="turbo"?1.95:1.35)}function uc(){y.estado="pular",y.t=0,Ln("pulo",.1,1.05)}function Fi(){let B=y.carregando;B&&(y.carregando=null,y.voos.push({obj:B,de:B.position.clone(),para:new w(t.pos.x+Math.sin(t.yaw)*.5,.29,t.pos.z+Math.cos(t.yaw)*.5),t:0,dur:.35,h:.1,fim:Z=>{Z.rotation.set(0,t.yaw+.3,0),y.chao.push(Z)}}))}function hc(B){if(!y.fim){if(y.estado!=="livre"||!y.prontoAnim){y.carregando&&Fi();return}if(y.estado="tropeco",y.t=0,Ln("tropecando",.12,1.15),y.carregando){let Z=y.carregando;y.carregando=null;let fe=An.set(Math.sin(t.yaw),0,Math.cos(t.yaw));y.voos.push({obj:Z,de:Z.position.clone(),para:new w(Ks(t.pos.x+fe.x*1.6),.29,$s(t.pos.z+fe.z*1.6)),t:0,dur:.6,h:.7,fim:Ae=>{Ae.rotation.set(0,Math.random()*3,0),y.chao.push(Ae),a()}})}B&&ce("\u{1F635} "+B,"#fca5a5")}}let Ks=B=>Math.max(p,Math.min(x,B)),$s=B=>Math.max(P,Math.min(C,B));function Df(B=0,Z=$){let fe=Pe();fe.visible=!1,y.voando+=Z;let Ae=A.clone().add(Jn.set((Math.random()-.5)*.5,1.1,0)),et=N(new w).add(Jn.set((Math.random()-.5)*.8,0,-.5));y.voos.push({obj:fe,de:Ae,para:et,t:-B,dur:1.4,h:4.5,gira:!0,fim:Ze=>{Le(Ze),y.voando-=Z,Ur(Z)}})}function Ur(B=$){y.feitos=Math.min(y.meta,y.feitos+B),a(),Ke(),S(),ie(),y.feitos>=y.meta&&!y.fim&&dc()}function Nf(B){if(y.feitos<=0||y.fim)return hc(B);y.feitos--,Ke(),S(),ie();let Z=Pe(),fe=N(new w),Ae=A.clone().add(Jn.set(0,.6,0));y.voos.push({obj:Z,de:fe,para:Ae,t:0,dur:1.2,h:3,gira:!0,fim:et=>{Le(et),gt()}}),ce("\u{1F4F0} \u22121 "+(B||""),"#fca5a5")}function dc(){y.fim=!0,ie(),setTimeout(()=>{y.carregando&&Fi(),y.estado="comemora",y.t=0,Ln("comemorando",.2,1),U(),y.cafe&&wt.fimCafe(),wt.festa()},600);let B=0,Z=st.userData.portas,fe=st.position.z;i.anima(Ae=>{B+=Ae;let et=Math.min(1,Math.max(0,B-8.2)/1.2);Z.forEach((Tt,gn)=>{Tt.rotation.y=(gn?1:-1)*1.95*(1-et)});let Ze=9.5;if(B>Ze){let Tt=B-Ze;st.position.z=fe-2.4*Tt*Tt;for(let gn of st.userData.rodas)gn.rotation.x+=Ae*Tt*6}if(B>Ze+5.5)return J(()=>{t.pos.set((p+x)/2,.16,E.z-2),t.yaw=0,t.yawAlvo=0,y.estado="livre",y.top={},oe()}),!1})}function R(){J(()=>{for(let B of y.chao)Le(B);y.chao=[],y.fase="moto",y.entregas=0,y.metaE=le(y.nivel),y.fim=!1,y.estado="livre",st.position.copy(m),st.visible=!0,I.entra(),ie(),S(),setTimeout(()=>ve(`\u{1F41F} HORA DA PEIXARIA!<small>${y.metaE} peixes pra cortar</small>`,4e3),600)})}function K(){y.fim=!0,ie(),Ln("sentado_vitoria",.2,1),U(),ve(`\u{1F389} DIA ${y.nivel} CONCLU\xCDDO!<small>${y.metaE} peixes no balde</small>`,5500),setTimeout(()=>J(()=>{I.sai(),y.fase="jornal",t.pos.set((p+x)/2,.16,E.z-2),t.yaw=0,t.yawAlvo=0,y.estado="livre",oe()}),4500)}function ue(B){B===y.fase||!I||J(()=>{if(y.fim=!1,y.estado="livre",B==="moto"){y.carregando&&(Le(y.carregando),y.carregando=null);for(let Z of y.chao)Le(Z);y.chao=[],y.fase="moto",y.metaE=le(y.nivel),y.entregas>=y.metaE&&(y.entregas=0),I.entra()}else I.sai(),y.fase="jornal",st.position.copy(m),st.userData.portas.forEach((Z,fe)=>{Z.rotation.y=(fe?1:-1)*1.95}),t.pos.set((p+x)/2,.16,E.z-2),t.yaw=0,t.yawAlvo=0,gt(),Ke();ie(),S()})}function oe(){y.nivel++,y.meta=W(y.nivel),y.feitos=0,y.fim=!1;for(let Ae of y.chao)Le(Ae);y.chao=[],ie(),S(),gt(),st.userData.portas.forEach((Ae,et)=>{Ae.rotation.y=(et?1:-1)*1.95}),Ke();let B=0,Z=0,fe=m.z-60;st.position.set(m.x,0,fe),i.anima(Ae=>{B+=Ae;let et=Math.min(1,B/6),Ze=1-Math.pow(1-et,3);et<.95&&(Z-=Ae)<=0&&(Z=.55,j()),st.position.z=fe+(m.z-fe)*Ze;for(let Tt of st.userData.rodas)Tt.rotation.x-=Ae*(1-Ze)*10;if(et>=1)return ve(`\u{1F4F0} DIA ${y.nivel}<small>${y.meta} jornais pra carregar</small>`,3500),!1})}function ae(B){if(!y.prontoAnim){Ln("parado");return}if(y.fase==="moto"&&I){I.M.ativo||I.entra();let It=performance.now();y.piloto&&It>y.piloto&&Ct(!1);let ot=Se.w||Se.a||Se.s||Se.d||be.w||be.a||be.s||be.d,zt={w:Se.w||be.w,a:Se.a||be.a,s:Se.s||be.s,d:Se.d||be.d,acao:Me,piloto:!!y.piloto&&!ot&&It-Ee>1500};Me=!1,y.fim?(t.pos.copy(I.M.pos),I.M.v=Math.max(0,I.M.v-8*B)):I.mover(B,zt);return}if(y.t+=B,wt.controlaTio()){wt.moverTio(B);return}if(y.tchauAte>performance.now()&&!y.carregando&&y.estado==="livre"){Ln("parado",.2),t.yawAlvo=0;return}if(y.cafe&&y.cafe.fase==="bebe"){Ln(y.carregando?"carregando_caixa":"parado",.2),t.yawAlvo=0;let It=-t.yaw;It=Math.atan2(Math.sin(It),Math.cos(It)),t.yaw+=It*Math.min(1,B*10);return}let Z=!!(y.cafe&&y.cafe.fase==="turbo");Z&&(y.t+=B*1.4),(t.pos.x<p-.3||t.pos.x>x+.3||t.pos.z<P-.3||t.pos.z>C+.3)&&(t.pos.x=Ks(t.pos.x),t.pos.z=$s(t.pos.z),t.pos.y=.16);let fe=0,Ae=0,et=performance.now();y.piloto&&et>y.piloto&&Ct(!1);let Ze=Se.w||Se.a||Se.s||Se.d||be.w||be.a||be.s||be.d;if(Z||y.piloto&&!Ze&&et-Ee>1500){let It=y.carregando?M:y.chao[0]?y.chao[0].position:E,ot=It.x-t.pos.x,zt=It.z-t.pos.z,hn=Math.hypot(ot,zt);y.estado==="livre"&&!y.fim&&((y.carregando?Nr():y.chao[0]?hn<1.1:Ui()&&hn<.9)&&mt()+(y.chao.length?1:0)+(y.carregando?1:0)>0?Me=!0:hn>.15&&(fe=ot/hn,Ae=zt/hn))}else fe=(Se.d||be.d)-(Se.a||be.a),Ae=(Se.s||be.s)-(Se.w||be.w);Me&&(Me=!1,cc());let Tt=Math.hypot(fe,Ae);if((y.estado==="livre"||y.estado==="pular")&&Tt>.01&&!y.fim){fe/=Tt,Ae/=Tt;let It=Z||Se.shift||be.shift||y.piloto&&!Ze,ot=(y.carregando?It?2.7:1.7:It?3.6:1.9)*(et<y.boost?1.3:1)*(Z?3.2:1);t.pos.x=Ks(t.pos.x+fe*ot*B),t.pos.z=$s(t.pos.z+Ae*ot*B),q(t.pos),t.pos.y=Math.abs(t.pos.x-f)<3.65?.02:.16,t.yawAlvo=Math.atan2(fe,Ae),y.estado==="livre"&&(y.carregando?Ln("correndo_com_caixa",.2,Math.min(2.6,ot/2.7)):It?Ln("correndo",.2,Math.min(2.6,ot/2.9)):Ln("andar",.25,ot/(t.passo||1.5)))}else y.estado==="livre"&&Ln(y.carregando?"carregando_caixa":"parado",.25,1);if(t.yawAlvo!=null){let It=t.yawAlvo-t.yaw;It=Math.atan2(Math.sin(It),Math.cos(It)),t.yaw+=It*Math.min(1,B*12)}if(y.estado==="pegar"){if(y.t>.62&&!y.carregando){if(y.doChao){let It=y.chao.indexOf(y.doChao);It>=0&&y.chao.splice(It,1),y.carregando=y.doChao}else y.carregando=Pe();re(),gt()}y.t>1.05&&(y.estado="livre",y.doChao=null)}else if(y.estado==="jogar"){if(y.t>.62&&y.carregando){let It=y.carregando;y.carregando=null,F(),y.voando+=$,y.voos.push({obj:It,de:It.position.clone(),para:N(new w).add(Jn.set((Math.random()-.5)*.6,0,-.4)),t:0,dur:.6,h:1.2,gira:!0,fim:ot=>{Le(ot),y.voando-=$,Ur($),ce("\u{1F4F0} +"+$,"#fde68a")}}),wt.pacoteEntregue()}y.t>1.15&&(y.estado="livre")}else y.estado==="pular"?y.t>.85&&(y.estado="livre"):y.estado==="tropeco"?(y.t<.9&&(t.pos.x=Ks(t.pos.x+Math.sin(t.yaw)*1.2*B),t.pos.z=$s(t.pos.z+Math.cos(t.yaw)*1.2*B)),y.t>2.3&&(y.estado="livre")):y.estado==="comemora"&&y.t>2.9&&(y.estado="livre")}let Ne=sg({rotaPeixe:()=>I&&I.rotaAjudante,seguraCutelo:(...B)=>I&&I.seguraCutelo&&I.seguraCutelo(...B),somTac:()=>I&&I.somTac&&I.somTac(),rotulos:Q,scene:e,turma:()=>i.turma&&i.turma(),clonaPessoa:i.clonaPessoa,ossosBraco:i.ossosBraco,ikBraco:i.ikBraco,passo:()=>t.passo||1.5,J:y,RUA:f,PILHA:A,ENTREGA:M,CAMINHAO:m,novoPacote:Pe,tiraPacote:Le,bocaMundo:N,chegouNoCaminhao:Ur,somJogar:F,restam:mt,PACOTE:$}),ze={};t.obj.traverse(B=>{B.isBone&&/LeftHand$/.test(B.name)&&(ze.e=B),B.isBone&&/RightHand$/.test(B.name)&&(ze.d=B)});let De={};t.obj.traverse(B=>{if(B.isBone){let Z=B.name.replace(/^mixamorig:?/,"");De[Z]||(De[Z]=B)}});let Oe=new w,We=new w,ut=new w;i.anima(B=>{try{Ne.update(B)}catch(Z){u("ajudantes: "+Z.message)}if(y.fase==="jornal"&&y.tchauAte>performance.now()&&!y.carregando&&De.RightArm&&i.ikBraco){let Z=performance.now();De.RightArm.getWorldPosition(We),ut.set(-Math.cos(t.yaw),0,Math.sin(t.yaw)),Oe.copy(We).addScaledVector(ut,.3+Math.sin(Z/110)*.13).add(We.set(Math.sin(t.yaw)*.12,.45,Math.cos(t.yaw)*.12)),i.ikBraco([De.RightArm,De.RightForeArm,De.RightHand],Oe,ut)}if(y.carregando&&t.estado!=="andar"&&Fi(),st&&(st.visible=!t.caminhao),y.carregando&&ze.e&&ze.d){ze.e.getWorldPosition(Jn),ze.d.getWorldPosition(es);let Z=y.carregando;Z.position.copy(Jn).add(es).multiplyScalar(.5),Z.position.x+=Math.sin(t.yaw)*.06,Z.position.z+=Math.cos(t.yaw)*.06,Z.position.y+=.02,Z.rotation.set(0,t.yaw,0)}for(let Z=y.voos.length-1;Z>=0;Z--){let fe=y.voos[Z];if(fe.t+=B,fe.t<0)continue;fe.obj.visible=!0;let Ae=Math.min(1,fe.t/fe.dur);fe.obj.position.lerpVectors(fe.de,fe.para,Ae),fe.obj.position.y+=Math.sin(Math.PI*Ae)*fe.h,fe.gira&&(fe.obj.rotation.x+=B*7,fe.obj.rotation.y+=B*3),Ae>=1&&(y.voos.splice(Z,1),fe.fim&&fe.fim(fe.obj))}return!0});function yt(B){!B||B.tipo!=="presente"||setTimeout(()=>{if(B.evento||y.fim)return;let Z=Math.max(1,Number(B.qtd)||1),fe=Math.max(1,Number(B.moedas)||1),Ae=B.evJogo||ng(B.gift,fe);if(wt.presente(B,Ae))return;let et=Ne.chegam(B,fe*Z);if(et<=0)return;wt.soma(B.nome,B.foto,et);let Ze=Math.ceil(et/$);H(),ce("\u{1F64B} "+(B.nome||"").slice(0,16)+(Ze>1?" trouxe "+Ze+" ajudantes":" trouxe um ajudante")+" +"+et+" \u{1F4F0}","#fda4af")},250)}function Ge(B){y.boost=performance.now()+4500,ce("\u{1F4AA} "+(B&&B.nome||"").slice(0,16),"#86efac")}function bt(B,Z){if(y.fase==="moto"&&I&&I.M.ativo)return I.camera(B,Z);if(wt.camera(B,Z))return[B,Z];let fe=G+(t.pos.x-G)*.75;return B.set(fe,t.pos.y+4.1,t.pos.z+6.4),Z.set(fe-.3,1,t.pos.z-3),[B,Z]}let cn=(B,Z)=>y.fase==="jornal"&&B>f-10.5&&B<f+10.5&&Z>P-8&&Z<C+4;nn(),gt(),S(),I=null;let wt=ig({C:i,J:y,scene:e,tio:t,anim:Ln,pop:ce,aviso:ve,ruido:b,ctxSom:l,saida:c,somJogar:F,somPlim:H,novoPacote:Pe,tiraPacote:Le,bocaMundo:N,chegouNoCaminhao:Ur,restam:mt,PACOTE:$,RUA:f,PILHA:A,PEGA:E,ENTREGA:M,BOCA:g,CAMINHAO:m,rotulos:Q,criaAve:i.criaAve,texturaJornal:r,grito:B=>i.grito&&i.grito(B),gritoForte:i.gritoForte,efeito:i.efeito,tiraJornais:B=>{let Z=Math.min(y.feitos,B);return Z>0&&(y.feitos-=Z,Ke(),S(),ie()),Z},AZ0:P,AZ1:C,AX1:x,montaCarrinho:B=>Ne.montaCarrinho(B),turma:()=>i.turma&&i.turma(),clonaPessoa:i.clonaPessoa,ossosBraco:i.ossosBraco,ikBraco:i.ikBraco,desenhaPilha:gt});return t.pos.set((p+x)/2,.16,E.z-2),t.yaw=0,t.yawAlvo=0,setTimeout(()=>ve(`\u{1F4F0} DIA ${y.nivel}<small>carregar o caminh\xE3o do jornal</small>`,4e3),1500),d.get("piloto")==="1"&&setTimeout(()=>Ct(!0),2500),{depoisRender:B=>{I&&I.pip(B)},mover:ae,camera:bt,presente:yt,torcida:Ge,controleRemoto:Te,piloto:Ct,naArea:cn,estado:y,RUA:f,AZ0:P,AZ1:C,AX0:p,AX1:x,irPara:ue,moto:()=>I,festa:()=>wt.festa(),tchau:()=>{y.tchauAte=performance.now()+3600},ajudantes:()=>Ne.quantos(),ajudDbg:()=>Ne.dbg(),tropecar:()=>hc("teste"),ajuda:B=>yt({tipo:"presente",nome:"teste",valor:B,gift:"Rose"}),atrapalha:()=>yt({tipo:"presente",nome:"teste",gift:"GG"}),zera:()=>{y.nivel=1,y.feitos=0,y.meta=W(1),ie(),Ke(),gt(),S()}}}var pn=36,xi=20,Rt=pn+xi,un=4,Ar=4,Ki=xi/2,gi=Ki-Ar,jt=i=>(i-un/2)*Rt,Gd=1984;function Xe(){return Gd=Gd*16807%2147483647,(Gd-1)/2147483646}var ti=i=>i[Math.floor(Xe()*i.length)],Xt=(i,e)=>i+Xe()*(e-i);function $i(i,e,t,n=!0){let s=i*e<=65536?2:1,r=document.createElement("canvas");r.width=i*s,r.height=e*s;let o=r.getContext("2d");o.scale(s,s),t(o,i,e);let a=new vn(r);return a.colorSpace=Pt,n&&(a.wrapS=a.wrapT=Hi),a.anisotropy=8,a}function Ao(i,e,t,n,s=900){for(let r=0;r<s;r++)i.fillStyle=`rgba(${Xe()<.5?"0,0,0":"255,255,255"},${Xe()*n})`,i.fillRect(Xe()*e,Xe()*t,Xt(1,3),Xt(1,3))}function ug(i,e,t,n,s){i.fillStyle=s,i.fillRect(0,0,e,t);let r=6,o=16;for(let a=0,l=0;a<t;a+=r,l++)for(let c=l%2*-o/2;c<e;c+=o){let u=Xt(-14,14);i.fillStyle=qd(n,u),i.fillRect(c+1,a+1,o-1.5,r-1.5)}}function qd(i,e){let t=new Ve(i);return t.offsetHSL(0,0,e/255),"#"+t.getHexString()}var Xd=["#8a3b2a","#7a4a36","#9b5a3c","#6b3a2e","#a0705a","#5e4a42","#8c6046"];function cg(i,e,t){return $i(128,128,(n,s,r)=>{ug(n,s,r,i,"#5a5048");let o=34,a=26,l=60,c=74;n.fillStyle=e,n.fillRect(o-6,a-8,l+12,8),n.fillStyle=qd(e,-30),n.fillRect(o-5,a+c,l+10,7),n.fillStyle="#e9e2cf",n.fillRect(o,a,l,c);let u=t?"#f2c66b":ti(["#24303f","#2c3a4a","#1f2833","#34404d"]);n.fillStyle=u,n.fillRect(o+4,a+4,l-8,c/2-6),n.fillRect(o+4,a+c/2+2,l-8,c/2-6),!t&&Xe()<.5&&(n.fillStyle=ti(["#c9b48a","#a9c2c9","#d8a07a","#9c8f7a"]),n.fillRect(o+4,a+4,l-8,Xt(10,30))),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(o+8,a+8,8,c/2-14),Ao(n,s,r,.12,500)})}var _E=[["DELI","#c0392b"],["PIZZA","#1e7a3a"],["BARBER","#2054a8"],["LAUNDRY","#6a3d9a"],["RECORDS","#d35400"],["BODEGA","#b8860b"],["SHOES","#7f1d1d"],["DINER","#0f766e"],["GROCERY","#9a3412"],["ARCADE","#7c3aed"],["VIDEO","#be185d"],["DONUTS","#c2410c"]];function yE(i,e){return $i(256,128,(t,n,s)=>{ug(t,n,s,ti(Xd),"#4e463f"),t.fillStyle="#1b1b1b",t.fillRect(10,30,236,98),t.fillStyle=e,t.fillRect(6,4,244,28),t.fillStyle="#fff6d8",t.font="bold 22px Impact, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,128,19);for(let r=0;r<16;r++)t.fillStyle=r%2?"#f5f0e6":e,t.fillRect(8+r*15,32,15,12);t.fillStyle=Xe()<.5?"#3a4a55":"#4b4030",t.fillRect(16,50,150,72),t.fillStyle="rgba(255,220,150,.55)",t.fillRect(16,50,150,72),t.fillStyle="#d9d0b8",t.fillRect(16,84,150,3);for(let r=0;r<6;r++)t.fillStyle=ti(["#e74c3c","#f1c40f","#2ecc71","#3498db","#ecf0f1"]),t.fillRect(Xt(22,150),Xt(92,112),10,12);t.fillStyle="#2b2018",t.fillRect(180,50,52,78),t.fillStyle="#41505c",t.fillRect(186,56,40,34),Ao(t,n,s,.1,600)})}function vE(){return $i(128,128,(i,e,t)=>{i.fillStyle="#8b8f94",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=6)i.fillStyle="#6f7378",i.fillRect(0,n,e,2);Ao(i,e,t,.2,700)})}var ME=["FRESH","DEF","BX84","KING","BOOM","JULIUS","CREW","RAD","WILD","BEAT","DOPE","TIO","FUNK","JAM","SUPER"];function EE(){return $i(256,128,(i,e,t)=>{i.clearRect(0,0,e,t);let n=ti(ME),s=ti(["#ff3b6b","#22d3ee","#facc15","#a3e635","#fb923c","#c084fc","#f472b6"]),r=ti(["#ffffff","#fde047","#38bdf8","#f97316"]);i.save(),i.translate(128,66),i.rotate(Xt(-.12,.12)),i.font=`bold ${n.length>5?50:64}px Impact, Arial Black, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=16,i.strokeStyle="#111",i.strokeText(n,4,5),i.lineWidth=9,i.strokeStyle=r,i.strokeText(n,0,0);let o=i.createLinearGradient(0,-30,0,30);o.addColorStop(0,s),o.addColorStop(1,qd(s,-60)),i.fillStyle=o,i.fillText(n,0,0),i.restore();for(let a=0;a<7;a++)i.fillStyle=s,i.fillRect(Xt(40,210),Xt(80,96),3,Xt(8,30));for(let a=0;a<4;a++)i.fillStyle="#fff",i.beginPath(),i.arc(Xt(30,230),Xt(20,110),3,0,7),i.fill()},!1)}function SE(){return $i(256,256,(i,e,t)=>{i.fillStyle="#3a3a3d",i.fillRect(0,0,e,t),Ao(i,e,t,.18,4e3);for(let n=0;n<6;n++){i.strokeStyle="rgba(20,20,20,.5)",i.lineWidth=1,i.beginPath();let s=Xe()*e,r=Xe()*t;i.moveTo(s,r);for(let o=0;o<6;o++)s+=Xt(-20,20),r+=Xt(-20,20),i.lineTo(s,r);i.stroke()}for(let n=0;n<5;n++)i.fillStyle="rgba(25,25,28,.6)",i.beginPath(),i.ellipse(Xe()*e,Xe()*t,Xt(8,30),Xt(5,15),Xe(),0,7),i.fill()})}function bE(){return $i(128,128,(i,e,t)=>{i.fillStyle="#9d9a92",i.fillRect(0,0,e,t),Ao(i,e,t,.12,1500),i.strokeStyle="#7b7870",i.lineWidth=2,i.strokeRect(1,1,e-2,t-2),i.fillStyle="rgba(60,55,50,.25)",i.beginPath(),i.arc(Xt(20,100),Xt(20,100),Xt(3,9),0,7),i.fill()})}function lg(){return $i(64,64,(i,e,t)=>{i.clearRect(0,0,e,t),i.strokeStyle="#b9bec4",i.lineWidth=2,i.beginPath(),i.moveTo(0,0),i.lineTo(e,t),i.moveTo(e,0),i.lineTo(0,t),i.stroke()})}function wE(){return $i(512,512,(i,e,t)=>{i.fillStyle="#4b5a4f",i.fillRect(0,0,e,t),Ao(i,e,t,.15,3e3),i.strokeStyle="#e8e2c8",i.lineWidth=5,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t/2),i.lineTo(e-30,t/2),i.stroke(),i.beginPath(),i.arc(e/2,t/2,50,0,7),i.stroke();for(let n of[30,t-30])i.strokeRect(e/2-60,n===30?30:t-170,120,140),i.beginPath(),i.arc(e/2,n===30?170:t-170,60,0,7),i.stroke()},!1)}function ci(){return $i(64,64,(i,e,t)=>{let n=i.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function Wd(i,e,t,n,s,r,o,a,l=0){let c=new Ye(i,e,t),u=c.attributes.uv,h=c.attributes.normal;for(let d=0;d<u.count;d++){let f=Math.abs(h.getX(d)),p=Math.abs(h.getY(d)),x=1,m=1;p>.5?(x=i/n,m=t/n):f>.5?(x=t/n,m=e/s):(x=i/n,m=e/s),u.setXY(d,u.getX(d)*x,u.getY(d)*m)}return l&&c.rotateY(l),c.translate(r,o,a),c}function Dt(i,e,t,n,s,r,o=0){let a=new Ye(i,e,t);return o&&a.rotateY(o),a.translate(n,s,r),a}function Ji(i,e,t,n,s,r,o=8){let a=new Ot(i,e,t,o);return a.translate(n,s,r),a}function TE(i){return i.map(e=>{let t=e.index?e.toNonIndexed():e;for(let n of Object.keys(t.attributes))["position","normal","uv"].includes(n)||t.deleteAttribute(n);return t})}function In(i,e,t){if(!i.length)return null;let n=new _e(wr(TE(i)),e);return n.matrixAutoUpdate=!1,n.updateMatrix(),t.add(n),n}function hg(i){let e={steam:[],lampHeads:[],semaforos:[]},t=se=>new Zn(se),n=$i(4,512,(se,he,me)=>{let we=se.createLinearGradient(0,0,0,me);we.addColorStop(0,"#3a4f9a"),we.addColorStop(.45,"#9a78b8"),we.addColorStop(.72,"#f6a473"),we.addColorStop(.86,"#ffd08f"),we.addColorStop(1,"#ffe3b5"),se.fillStyle=we,se.fillRect(0,0,he,me)},!1);i.background=n,i.fog=new la(15776658,32,120);let s=SE();s.repeat.set(60,60);let r=new _e(new fn(500,500),t({map:s}));r.rotation.x=-Math.PI/2,i.add(r);let o=[];for(let se=0;se<9;se++)o.push(t({map:cg(ti(Xd),ti(["#d8cfb8","#c9c2b0","#e6dcc6","#8d8577"]),!1)}));let a=[];for(let se=0;se<3;se++)a.push(t({map:cg(ti(Xd),"#d8cfb8",!0),emissive:new Ve(5583633)}));let l=_E.map(([se,he])=>t({map:yE(se,he)}));l.forEach(se=>se.userData.geos=[]),o.concat(a).forEach(se=>{se.userData.geos=[]});let c=t({map:vE()});c.userData.geos=[];let u=[],h=[],d=[],f=[],p=[],x=[],m=[],g=[],M=[],A=[],E=[],P=[],C=[],_=[],T=[],X=[],O=bE();O.repeat.set(1,1);let q=[];for(let se=0;se<10;se++)q.push(new Zn({map:EE(),transparent:!0,alphaTest:.05,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));let G=q.map(()=>[]),ee=[1,2],y=[];for(let se=-2;se<=un+1;se++)y.push(se);for(let se of y)for(let he of y){let me=jt(se)+xi/2,we=jt(he)+xi/2,Ie=me+pn,Ue=we+pn,Fe=(me+Ie)/2,Pe=(we+Ue)/2;x.push(Wd(pn+2*gi,.16,pn+2*gi,3*(pn+2*gi)/(pn+6),3*(pn+2*gi)/(pn+6),Fe,.08,Pe)),m.push(Dt(pn+2*gi+.2,.17,.25,Fe,.085,we-gi-.05),Dt(pn+2*gi+.2,.17,.25,Fe,.085,Ue+gi+.05),Dt(.25,.17,pn+2*gi+.2,me-gi-.05,.085,Pe),Dt(.25,.17,pn+2*gi+.2,Ie+gi+.05,.085,Pe));let Le=se===ee[0]&&he===ee[1],He=se<0||he<0||se>=un||he>=un,at=[{ax:"x",from:me,to:Ie,fixed:we,out:-1},{ax:"x",from:me,to:Ie,fixed:Ue,out:1},{ax:"z",from:we+12,to:Ue-12,fixed:me,out:-1},{ax:"z",from:we+12,to:Ue-12,fixed:Ie,out:1}];for(let xe of at){if(Le&&xe.out===-1)continue;let Mt=xe.from;for(;Mt<xe.to-3;){let lt=Math.min(Xt(6,10),xe.to-Mt);xe.to-Mt-lt<4&&(lt=xe.to-Mt);let Ut=Math.floor(Xt(3,6)),Ft=3.2,Lt=Ut*Ft+(Xe()<.3?1.5:0),Y=12,mt=Mt+lt/2,gt=xe.ax==="x"?0:Math.PI/2,st=xe.ax==="x"?mt:xe.fixed-xe.out*Y/2,Ce=xe.ax==="x"?xe.fixed-xe.out*Y/2:mt,nn=H=>xe.ax==="x"?H:xe.fixed+xe.out*0,Qe=Xe()<.12,Ke=ti(Qe?a:o),N=Xe()<.42,b=N?Lt-4:Lt,re=N?4+b/2:Lt/2,F=xe.ax==="x"?lt:Y,U=xe.ax==="x"?Y:lt;Ke.userData.geos.push(Wd(F,b,U,3,Ft,st,re,Ce));let j=H=>xe.ax==="x"?[mt,xe.fixed+xe.out*H]:[xe.fixed+xe.out*H,mt];if(N){let H=Xe()<.18?c:ti(l),z=new Ye(lt,4,Y),L=z.attributes.uv,k=z.attributes.normal;for(let J=0;J<L.count;J++)(xe.ax==="x"?Math.abs(k.getZ(J)):Math.abs(k.getX(J)))>.5?H===c&&L.setXY(J,L.getX(J)*lt/3,L.getY(J)*1.3):L.setXY(J,L.getX(J)*.05,.5+L.getY(J)*.05);z.rotateY(gt),z.translate(st,2,Ce),H.userData.geos.push(z);let[S,V]=j(.6);u.push(Dt(xe.ax==="x"?lt:1.2,.15,xe.ax==="x"?1.2:lt,S,3.8,V))}else if(!He&&Xe()<.8){let z=Xt(-lt/4,lt/4);for(let S=0;S<5;S++){let V=1.15-S*.21,J=.25*(S+1),ce=xe.ax==="x"?[mt+z,xe.fixed+xe.out*V/2]:[xe.fixed+xe.out*V/2,mt+z];f.push(Dt(xe.ax==="x"?1.8:V,J,xe.ax==="x"?V:1.8,ce[0],J/2,ce[1]))}let L=xe.ax==="x"?[mt+z-1.8/2,xe.fixed+xe.out*.58]:[xe.fixed+xe.out*.58,mt+z-1.8/2],k=xe.ax==="x"?[mt+z+1.8/2,xe.fixed+xe.out*.58]:[xe.fixed+xe.out*.58,mt+z+1.8/2];for(let S of[L,k])d.push(Dt(xe.ax==="x"?.05:1.15,.05,xe.ax==="x"?1.15:.05,S[0],1.6,S[1]),Dt(.05,1,.05,S[0],1.1,S[1]))}if(h.push(Dt(F+.5,.5,U+.5,st,Lt+.25,Ce)),u.push(Dt(F-.2,.1,U-.2,st,Lt+.52,Ce)),!He&&Xe()<.22){let H=st+Xt(-2,2),z=Ce+Xt(-2,2),L=Lt+.5;p.push(Ji(1.3,1.3,2.4,H,L+2.6,z,10));let k=new Ai(1.45,1,10);k.translate(H,L+4.3,z),p.push(k);for(let[S,V]of[[-1,-1],[1,-1],[-1,1],[1,1]])p.push(Dt(.12,1.4,.12,H+S*.9,L+.7,z+V*.9))}if(!He&&Ut>=3&&Xe()<.45){let H=Math.min(lt-1.5,4),z=mt+Xt(-(lt-H)/2+.3,(lt-H)/2-.3);for(let L=1;L<Ut;L++){let k=L*Ft+(N?1:0)+.1,S=xe.ax==="x"?[z,xe.fixed+xe.out*.6]:[xe.fixed+xe.out*.6,z];d.push(Dt(xe.ax==="x"?H:1.2,.07,xe.ax==="x"?1.2:H,S[0],k,S[1]));let V=xe.ax==="x"?[z,xe.fixed+xe.out*1.18]:[xe.fixed+xe.out*1.18,z];d.push(Dt(xe.ax==="x"?H:.04,.04,xe.ax==="x"?.04:H,V[0],k+.9,V[1]));for(let ve=-1;ve<=1;ve++){let Se=xe.ax==="x"?[z+ve*H/2,V[1]]:[V[0],z+ve*H/2];d.push(Dt(.04,.9,.04,Se[0],k+.45,Se[1]))}new Ye(.5,.06,3.6).rotateX(Math.atan2(Ft,H-.6)*0);let ce=new Ye(H*.85,.06,.5);ce.rotateZ((L%2?1:-1)*Math.atan2(Ft,H*.85)),xe.ax==="z"&&ce.rotateY(Math.PI/2);let ye=xe.ax==="x"?[z,xe.fixed+xe.out*.85]:[xe.fixed+xe.out*.85,z];ce.translate(ye[0],k-Ft/2,ye[1]),L>1&&d.push(ce)}}if(!He&&!N&&Xe()<.35){let H=Math.floor(Xe()*q.length),z=new fn(Math.min(lt-1,5),2.5),L=xe.ax==="x"?xe.out>0?0:Math.PI:xe.out>0?Math.PI/2:-Math.PI/2;z.rotateY(L);let k=xe.ax==="x"?[mt+Xt(-lt/5,lt/5),xe.fixed+xe.out*.03]:[xe.fixed+xe.out*.03,mt+Xt(-lt/5,lt/5)];z.translate(k[0],1.7,k[1]),G[H].push(z)}Mt+=lt}}if(Le){let xe=new _e(new fn(pn-2,pn/2+6),t({map:wE()}));xe.rotation.x=-Math.PI/2,xe.position.set(Fe,.17,we+(pn/2+6)/2+.5),i.add(xe);let Mt=lg();Mt.repeat.set(30,4);let lt=new Zn({map:Mt,transparent:!0,alphaTest:.3,side:Wt}),Ut=pn-1,Ft=4;for(let[Y,mt,gt,st]of[[Ut,Fe,we+.5,0],[Ut/2+6,me+.5,we+(Ut/2+6)/2,Math.PI/2],[Ut/2+6,Ie-.5,we+(Ut/2+6)/2,Math.PI/2]]){let Ce=new fn(Y,Ft);Ce.rotateY(st),Ce.translate(mt,Ft/2+.16,gt),T.push(Ce)}for(let Y=0;Y<=12;Y++)X.push(Ji(.05,.05,4.2,me+.5+Y*(Ut/12),2.1,we+.5));for(let Y of[we+3,we+pn/2+4]){X.push(Ji(.1,.1,3.6,Fe,1.8,Y+(Y===we+3?-1:1))),E.push(Dt(1.8,1.1,.08,Fe,3.6,Y));let mt=new fr(.25,.025,6,14);mt.rotateX(Math.PI/2),mt.translate(Fe,3.15,Y+(Y===we+3?.35:-.35)),A.push(mt)}let Lt=Wd(pn-4,4.5,.4,3,3.2,Fe,2.25,we+pn/2+7);o[0].userData.geos.push(Lt);for(let Y=0;Y<4;Y++){let mt=new fn(6.5,3.2);mt.rotateY(Math.PI),mt.translate(me+5+Y*8.5,2.2,we+pn/2+6.78),G[Y*3%G.length].push(mt)}}}let $=jt(-2)-Rt/2,Q=jt(un+2)+Rt/2;for(let se=-2;se<=un+2;se++){let he=jt(se);for(let me=$;me<Q;me+=5)y.concat([un+2]).some(Ie=>Math.abs(me+1.5-jt(Ie))<xi/2+1)||(g.push(Dt(.14,.02,3,he-.12,.015,me+1.5),Dt(.14,.02,3,he+.12,.015,me+1.5)),g.push(Dt(3,.02,.14,me+1.5,.015,he-.12),Dt(3,.02,.14,me+1.5,.015,he+.12)))}for(let se=0;se<=un;se++)for(let he=0;he<=un;he++){let me=jt(se),we=jt(he);for(let Le=-3;Le<=3;Le++){let He=Ki-1.8;M.push(Dt(.5,.02,2,me+Le*1.05,.016,we-He),Dt(.5,.02,2,me+Le*1.05,.016,we+He)),M.push(Dt(2,.02,.5,me-He,.016,we+Le*1.05),Dt(2,.02,.5,me+He,.016,we+Le*1.05))}for(let[Le,He]of[[1,1],[-1,-1]]){let at=me+Le*(Ar+.3),xe=we+He*(xi/2+1.2);C.push(Ji(.09,.12,6.5,at,3.25,xe,6),Dt(1.6,.08,.08,at-Le*.8,6.4,xe));let Mt=Dt(.6,.2,.35,at-Le*1.5,6.3,xe);_.push(Mt),e.lampHeads.push(new w(at-Le*1.5,6.15,xe))}for(let[Le,He,at]of[[-1,-1,0],[1,1,1]]){let xe=me+Le*(Ar+.3),Mt=we+He*(Ar+.3);C.push(Ji(.07,.07,3.4,xe,1.7,Mt,6)),C.push(Dt(.38,1.05,.32,xe,3.6,Mt)),e.semaforos.push({x:xe,z:Mt,axis:at,face:at?[0,-He]:[-Le,0]})}let Ie=me+(Ar+.3),Ue=we-xi/2-6;A.push(Ji(.17,.2,.7,Ie,.5,Ue,8),Ji(.12,.12,.2,Ie,.95,Ue,8),Dt(.5,.1,.1,Ie,.65,Ue));let Fe=me-(Ki-.5),Pe=we+xi/2+7;E.push(Ji(.32,.28,.95,Fe,.64,Pe,10),Ji(.35,.35,.08,Fe,1.14,Pe,10)),(se+he)%2===0&&P.push(Dt(.55,1.1,.5,me+(Ki-.45),.7,we+xi/2+4),Ji(.28,.28,.55,me+(Ki-.45),1.25,we+xi/2+4)),e.steam.push(new w(me+Xt(-2,2),.1,we+Xt(-2,2)))}In(x,t({map:O}),i),In(m,t({color:8815484}),i),In(g,t({color:14266938}),i),In(M,t({color:14276300}),i);for(let se of o.concat(a,l,[c]))In(se.userData.geos,se,i);if(In(h,t({color:5983298}),i),In(u,t({color:3880757}),i),In(d,t({color:1907999}),i),In(f,t({color:7230534}),i),In(p,t({color:7031603}),i),In(A,t({color:11740702}),i),In(E,t({color:8159622}),i),In(P,t({color:2051724}),i),In(C,t({color:3095091}),i),In(_,new _t({color:16765834}),i),In(X,t({color:5922659}),i),T.length){let se=lg();se.repeat.set(24,4),In(T,new Zn({map:se,transparent:!0,alphaTest:.3,side:Wt}),i)}q.forEach((se,he)=>In(G[he],se,i));let W=ci(),le=new $t().setFromPoints(e.lampHeads),D=new fs(le,new zi({map:W,color:16760944,size:3,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:zn,opacity:.55,fog:!0}));D.matrixAutoUpdate=!1,i.add(D);let ne=new sn(.1,8,6),ie=e.semaforos.length*3,I=new Hn(ne,new _t({color:16777215}),ie),de=new nt;e.semaforos.forEach((se,he)=>{for(let me=0;me<3;me++)de.makeTranslation(se.x+(se.axis,0),3.95-me*.33,se.z),I.setMatrixAt(he*3+me,de.multiply(new nt().makeScale(2.1,1,2.1)))}),i.add(I);let te=[new Ve(3805200),new Ve(3813392),new Ve(1063448)],pe=[new Ve(16724e3),new Ve(16760864),new Ve(3211104)],ge=-1;return e.atualizaSemaforos=se=>{let he=se%20,me=he<8?0:he<10?1:he<18?2:3;me!==ge&&(ge=me,e.semaforos.forEach((we,Ie)=>{let Ue=we.axis===0&&me===0||we.axis===1&&me===2,Fe=we.axis===0&&me===1||we.axis===1&&me===3,Pe=Ue?2:Fe?1:0;for(let Le=0;Le<3;Le++)I.setColorAt(Ie*3+Le,Le===Pe?pe[Le]:te[Le])}),I.instanceColor.needsUpdate=!0)},e.atualizaSemaforos(0),e}function dg(i,e){let t=[],n=new Ye(4.6,.7,1.9);n.translate(0,.65,0);let s=new Ye(2.5,.6,1.75);s.translate(-.25,1.3,0);let r=new Ye(2.3,.45,1.8);r.translate(-.25,1.3,0);let o=wr([Dt(.15,.25,1.95,2.33,.45,0),Dt(.15,.25,1.95,-2.33,.45,0)]),a=new Ot(.36,.36,.28,10);a.rotateX(Math.PI/2);let l=wr([[1.45,.9],[1.45,-.9],[-1.45,.9],[-1.45,-.9]].map(([M,A])=>a.clone().translate(M,.36,A))),c=wr([Dt(.06,.16,.4,2.31,.75,.65),Dt(.06,.16,.4,2.31,.75,-.65)]),u=(M,A)=>{let E=new Hn(M,A,e);return E.instanceMatrix.setUsage(Fa),i.add(E),t.push(E),E},h=u(n,new Zn({color:16777215}));u(s,new Zn({color:16777215})),u(r,new Zn({color:1845043})),u(o,new Zn({color:13225168})),u(l,new Zn({color:1381653})),u(c,new _t({color:16773568}));let d=[8007199,9071931,3100495,5972787,14207909,3955322,7356948,10234410,2973246,11570519,4605514,2046559];for(let M=0;M<e;M++){let A=new Ve(ti(d));t[0].setColorAt(M,A),t[1].setColorAt(M,M%3===0?new Ve(15262416):A)}t[0].instanceColor.needsUpdate=!0,t[1].instanceColor.needsUpdate=!0;let f=new nt,p=new dt,x=new w(1,1,1),m=new w(0,1,0),g=new w;return{set(M,A,E,P){p.setFromAxisAngle(m,P),f.compose(g.set(A,0,E),p,x);for(let C of t)C.setMatrixAt(M,f)},commit(){for(let M of t)M.instanceMatrix.needsUpdate=!0}}}var Di=new URLSearchParams(location.search),ef={};try{ef=JSON.parse(localStorage.getItem("tioJulius")||"{}")}catch{}var Jt={usuario:(Di.get("user")||ef.usuario||"").replace(/^@/,""),voz:Di.get("voz")||ef.voz||"",auto:Di.get("auto")==="1",demo:Di.get("demo")==="1",jogo:Di.get("jogo")==="1"},tt=null;Jt.jogo&&document.documentElement.classList.add("modo-jogo");var Nn=new ou({antialias:!0,powerPreference:"high-performance"}),qs=1;Nn.setPixelRatio(qs);var _u=document.getElementById("palco"),Tn=0,Gn=0;function Bg(){Gn=innerHeight,Tn=Math.round(Gn*9/16),Tn>innerWidth&&(Tn=innerWidth,Gn=Math.round(Tn*16/9)),_u.style.width=Tn+"px",_u.style.height=Gn+"px",_u.style.setProperty("--u",Tn/100+"px")}Bg();Nn.setSize(Tn,Gn);Nn.outputColorSpace=Pt;Nn.toneMapping=Aa;Nn.toneMappingExposure=1.12;document.getElementById("cena").appendChild(Nn.domElement);var $e=new lr,on=new xn(58,9/16,.1,130);addEventListener("resize",()=>{Bg(),Nn.setSize(Tn,Gn),wn=0});$e.add(new Ma(16770760,6247778,1.75));var Hg=new zs(16761482,2.6);Hg.position.set(-60,45,-30);$e.add(Hg);var Za=new zs(16773600,1);$e.add(Za);$e.add(Za.target);{let i=new So(Nn);$e.environment=i.fromScene(new hu,.04).texture,$e.environmentIntensity=.3,i.dispose()}var tf=hg($e),zg=6.6,ka=4.9,mf=[[1,0],[-1,0],[0,1],[0,-1]];function Fu(i,e,t){return{i:e,j:t,d:[1,0],pts:[],off:i}}function vi(i,e=!0){let t=mf.filter(([x,m])=>{let g=i.i+x,M=i.j+m;return!(g<0||M<0||g>un||M>un||e&&x===-i.d[0]&&m===-i.d[1])}),n=t.find(x=>x[0]===i.d[0]&&x[1]===i.d[1]);(!n||Xe()<.45)&&(n=t[Math.floor(Xe()*t.length)]);let s=i.d,r=i.off,o=Math.abs(r),a=new je(jt(i.i),jt(i.j)),l=new je(n[0],n[1]),c=new je(-l.y,l.x),u=new je(-s[1],s[0]),h=new je(s[0],s[1]),d=s[0]===-n[1]&&s[1]===n[0],f=n[0]===-s[1]&&n[1]===s[0];i.pts.length&&(r>0&&d||r<0&&f)&&i.pts.push(a.clone().addScaledVector(u,r).addScaledVector(h,o)),i.pts.push(a.clone().addScaledVector(c,r).addScaledVector(l,o)),i.i+=n[0],i.j+=n[1],i.d=n;let p=new je(jt(i.i),jt(i.j));i.pts.push(p.clone().addScaledVector(c,r).addScaledVector(l,-o))}var v={obj:null,mixer:null,acts:{},pos:new w,yaw:0,speed:0,walker:Fu(zg,1,1),estado:"andar",fimDanca:0,cabeca:null,falando:!1,topo:1.9},rc=!1;new Ii().load(window.MODELO||"models/tio.glb",i=>{let e=i.scene;v.malhas=[],e.traverse(h=>{h.isMesh&&(h.frustumCulled=!1,v.malhas.push(h),h.material&&(h.material.metalness=0,h.material.roughness=.72)),h.isBone&&/Head$/.test(h.name)&&(v.cabeca=h),h.isBone&&/Spine2$/.test(h.name)&&(v.peito=h),h.isBone&&/(Spine2|Spine1|Spine|Hips|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg|LeftArm|RightArm)$/.test(h.name)&&(v.ossosMancha=v.ossosMancha||[]).push(h)});try{let h=v.malhas.find(d=>d.isSkinnedMesh);v.boca=h&&tg(h)}catch(h){console.warn("boca: "+h.message)}e.updateMatrixWorld(!0);let t=new ln().setFromObject(e,!0),s=1.78/(t.max.y-t.min.y),r=new ht;e.scale.multiplyScalar(s),e.position.y=-t.min.y*s,r.add(e),$e.add(r),v.obj=r,v.mixer=new Ms(e);let o=1;e.traverse(h=>{h.name==="Armature"&&(o=h.scale.x)});for(let h of i.animations){if(/^(andar|virar|cambalhota|saltando|levantando|cancan|silly|salsa|maraschino)/.test(h.name)){for(let f of h.tracks)if(/Hips\.position$/.test(f.name)){let p=f.values,x=p.length;h.name==="andar"&&(v.passo=Math.abs(p[x-2]-p[1])*o*s/h.duration);for(let m=0;m<x;m+=3)p[m]=p[0],p[m+1]=p[1]}}if(h.name==="debatendo"){let f=i.animations.find(p=>p.name==="bravo")?.tracks.find(p=>/Hips\.position$/.test(p.name));for(let p of h.tracks)if(/Hips\.position$/.test(p.name)){let x=p.values,m=f?f.values:x;for(let g=0;g<x.length;g+=3)x[g]=m[0],x[g+1]=m[1],x[g+2]=m[2]}}let d=v.mixer.clipAction(h);v.acts[h.name]=d,(Ou[h.name]?.once||/^(saltando|levantando)$/.test(h.name))&&(d.setLoop(ks,1),d.clampWhenFinished=!0)}v.clips=i.animations;let a=null;e.traverse(h=>{h.isBone&&/Hips$/.test(h.name)&&(a=h)});{let h=[[/(Left|Right)ToeBase$/,0],[/(Left|Right)Foot$/,0],[/(Left|Right)Leg$/,.06],[/(Left|Right)Hand$/,.03],[/Head$/,.13],[/Spine2$/,.11],[/Hips$/,.1]];v.ossosChao=[],e.traverse(x=>{if(!x.isBone)return;let m=h.find(([g])=>g.test(x.name));m&&v.ossosChao.push({o:x,f:m[1],pe:m[1]===0})});let d=v.acts.bravo||v.acts.andar;d&&(d.reset().play(),v.mixer.update(.1),r.updateMatrixWorld(!0));let f=new w,p=9;for(let x of v.ossosChao)x.pe&&(p=Math.min(p,r.worldToLocal(x.o.getWorldPosition(f)).y));v.peChao=p<9?p:0,d&&(d.stop(),v.mixer.update(0));for(let x of v.ossosChao)x.pe&&(x.f=v.peChao-.01)}if(v.acts.sentar&&a){v.acts.sentar.reset().play(),v.mixer.update(1.2),r.updateMatrixWorld(!0);let h=r.worldToLocal(a.getWorldPosition(new w));v.acts.sentar.stop(),v.mixer.update(0);let d=Math.max(.25,h.y-.13);Ts=gf(d),Ts.position.set(h.x,d/2,h.z-.06),Ts.visible=!1,r.add(Ts),console.log("altura do caixote",d.toFixed(2))}{r.updateMatrixWorld(!0);let h=new w,d=-9,f=9;for(let x of v.malhas){let m=x.geometry.attributes.position;for(let g=0;g<m.count;g+=3)h.fromBufferAttribute(m,g),x.boneTransform?x.boneTransform(g,h):x.applyBoneTransform&&x.applyBoneTransform(g,h),h.applyMatrix4(x.matrixWorld),r.worldToLocal(h),h.y>1.22&&h.y<1.42&&Math.abs(h.x)<.12&&(d=Math.max(d,h.z),f=Math.min(f,h.z))}v.peitoZ=d>-9?d:.18,console.log("frente do peito",d.toFixed(3),"costas",f.toFixed(3));let p=new Map;for(let x of v.malhas){let m=x.geometry.attributes.position;for(let g=0;g<m.count;g+=2){if(h.fromBufferAttribute(m,g),x.boneTransform?x.boneTransform(g,h):x.applyBoneTransform&&x.applyBoneTransform(g,h),h.applyMatrix4(x.matrixWorld),r.worldToLocal(h),h.y<.5||h.y>1.47||Math.abs(h.x)>.3)continue;let M=Math.round(h.y/.05)+":"+Math.round(h.x/.04);(!p.has(M)||p.get(M)<h.z)&&p.set(M,h.z)}}if(v.frenteCorpo=p,v.cabeca){let x=null;for(let m of v.malhas){let g=m.geometry.attributes.position;for(let M=0;M<g.count;M+=3)h.fromBufferAttribute(g,M),m.boneTransform?m.boneTransform(M,h):m.applyBoneTransform&&m.applyBoneTransform(M,h),h.applyMatrix4(m.matrixWorld),(!x||h.y>x.y)&&(x=h.clone())}x&&(v.topoCabeca=v.cabeca.worldToLocal(x.clone()))}}console.log("velocidade dos p\xE9s",v.passo),v.acts.andar.play();let l=new _e(new Ti(.55,20),new _t({map:ci(),color:0,transparent:!0,opacity:.45,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.18,r.add(l),vi(v.walker,!1),vi(v.walker);let c=v.walker.pts.shift();v.pos.set(c.x,.16,c.y);let u=v.walker.pts[0];if(v.yaw=Math.atan2(u.x-c.x,u.y-c.y),rc=!0,Jt.jogo)try{tt=ag({efeito:(h,d)=>Qt(h,d),gritoForte:h=>Og(h,!0),criaAve:()=>Mf(),turma:()=>Dn,clonaPessoa:ku,ossosBraco:Pf,ikBraco:Ho,grito:Og,scene:$e,tio:v,trocar:Nt,nodePos:jt,texturaJornal:Qg,criaCaminhao:Sf,batida:No,ctxSom:Af,saida:()=>ui(),relata:an,poeira:bu,qs:Di,anima:rt}),window.__jogo=tt;for(let[h,d,f]of Bu)Math.abs(d-tt.RUA)<6&&f>tt.AZ0-10&&f<tt.AZ1+14&&As.set(h,999,999,0)}catch(h){an("modo jogo falhou: "+h.message)}{let[h,d]=qg("frente");Do.copy(h),Eu.copy(d)}document.getElementById("carregando").style.display="none"});var Ou={danca:{dur:9},capoeira:{dur:6.9},flutuar:{dur:7.2},cambalhota:{dur:3.4,once:!0},alongar:{dur:8.6,once:!0},sentar:{dur:8.2,once:!0},bravo:{dur:7.8,once:!0}},Ts=null;function gf(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#9a6b3f",t.fillRect(0,0,128,128);for(let s=0;s<4;s++)t.fillStyle=s%2?"#a87648":"#8f6038",t.fillRect(4,6+s*30,120,24);t.strokeStyle="rgba(60,35,15,.55)",t.lineWidth=3;for(let s=0;s<40;s++){t.beginPath();let r=Math.random()*128;t.moveTo(Math.random()*128,r),t.lineTo(Math.random()*128,r+Math.random()*3),t.stroke()}t.strokeStyle="#5a3a1e",t.lineWidth=8,t.strokeRect(4,4,120,120);let n=new vn(e);return n.colorSpace=Pt,new _e(new Ye(.5,i,.44),new ft({map:n,roughness:.9}))}function Fo(i){let e=Ou[i];if(!rc||!e||v.estado==="evento")return;let t=i==="danca"?["danca1","danca2","robo"][Math.floor(Xe()*3)]:i;v.acts[t]&&(v.estado="acao",v.acaoAtual=i,v.restoAcao=e.dur,Nt(t,i==="sentar"?.6:.4),Ts&&(Ts.visible=i==="sentar"))}function AE(){Fo("danca")}function Nt(i,e=.4){let t=v.acts[i];if(t){for(let[n,s]of Object.entries(v.acts))n!==i&&(s.isRunning()?s.fadeOut(e):s.getEffectiveWeight()>0&&s.stop());t.reset().setEffectiveWeight(1).fadeIn(e).play()}}setInterval(()=>{if(!(!v.acts||v.estado!=="andar"||v.falando||Jt.jogo))for(let[i,e]of Object.entries(v.acts))i==="andar"||i==="andar2"||(!e.isRunning()&&e.getEffectiveWeight()>0&&e.stop(),e.isRunning()&&e.getEffectiveWeight()<.01&&e.stop())},2e3);var ec=[],Vg=14,fg=[14039599,8362554,10251070,11053224,6988e3,11546720,14725184,3815994,4170651,15260864,11563200,14711338],pg=[[1,1,1],[1.25,1.18,1.1],[1.55,1.42,1.3],[1.8,1.62,1.45],[.85,.85,.85]];function RE(i,e,t){let n=document.createElement("canvas");n.width=i.width,n.height=i.height;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,n.width,n.height),o=r.data,a=new Ve(e),l=a.r*255,c=a.g*255,u=a.b*255,h=0,d=0;for(let x=0;x<o.length;x+=16){let m=o[x],g=o[x+1],M=o[x+2];M>m+12&&M>g&&(h+=(m+g+M)/3,d++)}let f=d?h/d:60;for(let x=0;x<o.length;x+=4){let m=o[x],g=o[x+1],M=o[x+2];if(M>m+12&&M>g){let A=Math.min(1.6,(m+g+M)/3/f)*1.15;o[x]=Math.min(255,l*A),o[x+1]=Math.min(255,c*A),o[x+2]=Math.min(255,u*A)}else m>M+18&&m>=g&&(o[x]=Math.min(255,m*t[0]),o[x+1]=Math.min(255,g*t[1]),o[x+2]=Math.min(255,M*t[2]))}s.putImageData(r,0,0);let p=new vn(n);return p.colorSpace=Pt,p.flipY=!1,p}function CE(i){let e=Gs(i);e.updateMatrixWorld(!0);let t=null;if(e.traverse(d=>{d.isBone&&/Head$/.test(d.name)&&(t=d)}),!t)return null;let n=t.getWorldPosition(new w),s=new w,r=-1e9,o=1e9,a=-1e9,l=[];if(e.traverse(d=>{if(!d.isSkinnedMesh)return;let f=d.geometry.attributes.position;for(let p=0;p<f.count;p+=2)s.fromBufferAttribute(f,p),d.applyBoneTransform(p,s),s.applyMatrix4(d.matrixWorld),s.y>n.y&&Math.abs(s.x-n.x)<n.y*.12&&(l.push(s.clone()),r=Math.max(r,s.y),o=Math.min(o,s.x),a=Math.max(a,s.x))}),!l.length)return null;let c=r-n.y,u=-1e9,h=1e9;for(let d of l)d.y>n.y+c*.3&&d.y<n.y+c*.75&&(u=Math.max(u,d.z),h=Math.min(h,d.z));return{head:t,neck:n.y,top:r,H:c,cx:(o+a)/2,w:a-o,front:u,back:h,cz:(u+h)/2,d:u-h,hx:n.x}}var mg=[2759184,4861466,1118481,9071162,13214298,10132122,6957588];function IE(i,e,t){let n=e.w/2,s=(C,_=.8)=>new ft({color:C,roughness:_,metalness:0}),r=new ht,o=C=>Math.floor(Xe()*C),a=mg[o(mg.length)],l=e.top,c=e.cx,u=e.cz,h=e.front,d=t%6,f=["cabelo","bone","chapeu","cabelo","black","careca"][d];if(f==="cabelo"||f==="black"){let C=n*(f==="black"?1.35:1.06),_=new _e(new sn(C,14,10,0,Math.PI*2,0,Math.PI*(f==="black"?.62:.5)),s(a,.95));_.position.set(c,l-C*(f==="black"?.55:.62),u-e.d*.06),_.scale.set(1,f==="black"?1:.8,e.d/e.w*1.05),r.add(_)}else if(f==="bone"){let C=[12597547,2899536,2600544,15844367,16777215][o(5)],_=new _e(new sn(n*1.08,14,8,0,Math.PI*2,0,Math.PI*.5),s(C));_.position.set(c,l-n*.7,u),_.scale.set(1,.75,e.d/e.w*1.08),r.add(_);let T=new _e(new Ot(n*.75,n*.75,n*.08,16,1,!1,-Math.PI/2,Math.PI),s(C));T.position.set(c,l-n*.68,h-n*.15),T.scale.set(1,1,1.1),r.add(T)}else if(f==="chapeu"){let C=[3877402,2236962,12098138,5921370][o(4)],_=new _e(new Ot(n*1.75,n*1.75,n*.07,20),s(C));_.position.set(c,l-n*.3,u),r.add(_);let T=new _e(new Ot(n*.9,n*1.02,n*.85,18),s(C));T.position.set(c,l+n*.08,u),r.add(T);let X=new _e(new Ot(n*1.03,n*1.03,n*.16,18),s(1118481));X.position.set(c,l-n*.2,u),r.add(X)}let p=[!0,!1,!0,!1,!1,!0][d]||Xe()<.25,x=["bigode","barba","","barba","bigode","cavanhaque"][d],m=e.neck+e.H*.55,g=e.neck+e.H*.36;if(p){let C=s(1118481,.4),_=n*.24;for(let X of[-1,1]){let O=new _e(new fr(_,_*.18,6,16),C);O.position.set(c+X*n*.38,m,h+n*.02),r.add(O)}let T=new _e(new Ye(n*.25,_*.25,_*.25),C);T.position.set(c,m,h+n*.03),r.add(T);for(let X of[-1,1]){let O=new _e(new Ye(_*.2,_*.2,e.d*.55),C);O.position.set(c+X*n*.78,m,h-e.d*.27),r.add(O)}}let M=Xe()<.3?10132122:a;if(x==="bigode"||x==="barba"){let C=new _e(new Ye(n*.7,n*.13,n*.12),s(M,.95));C.position.set(c,g-n*.05,h-n*.04),r.add(C)}if(x==="barba"){let C=new _e(new sn(n*.74,12,8,0,Math.PI*2,Math.PI*.55,Math.PI*.45),s(M,.95));C.position.set(c,g-n*.15,u+e.d*.1),C.scale.set(1.05,1.15,e.d/e.w*1.08),r.add(C)}if(x==="cavanhaque"){let C=new _e(new Ye(n*.32,n*.42,n*.16),s(M,.95));C.position.set(c,g-n*.62,h-n*.1),r.add(C)}let A=null;i.traverse(C=>{C.isBone&&/Head$/.test(C.name)&&(A=C)});let E=i.scale.clone(),P=i.position.y;i.scale.set(1,1,1),i.position.y=0,i.updateMatrixWorld(!0),i.add(r),i.updateMatrixWorld(!0);for(let C of[...r.children])A&&A.attach(C);i.remove(r),i.scale.copy(E),i.position.y=P}function kg(){let i=v.walker,e=Math.max(0,Math.min(un,i.i+Math.floor(Xe()*5)-2)),t=Math.max(0,Math.min(un,i.j+Math.floor(Xe()*5)-2));return[e,t]}function yu(i){let e=v.walker,t=Xe(),n,s,r,o;t<.7&&e.d?(n=e.i,s=e.j,r=[-e.d[0],-e.d[1]],o=Xe()<.5?-ka:ka,Kt.length>=3&&(o=ka)):([n,s]=kg(),r=mf[Math.floor(Xe()*4)],o=Xe()<.5?-ka:ka),i.walker=Fu(o,n,s),i.walker.d=r;let a=new je(jt(n),jt(s)),l=new je(r[0],r[1]),c=new je(-l.y,l.x),u=Math.abs(o),h=n+r[0],d=s+r[1];h<0||d<0||h>un||d>un?(vi(i.walker,!1),vi(i.walker)):(i.walker.pts.push(a.clone().addScaledVector(c,o).addScaledVector(l,u)),i.walker.i=h,i.walker.j=d,i.walker.pts.push(new je(jt(h),jt(d)).addScaledVector(c,o).addScaledVector(l,-u)),vi(i.walker));let f=i.walker.pts.shift();i.pos.set(f.x,.16,f.y);let p=i.walker.pts[0],x=Xe()*.7;i.pos.x+=(p.x-f.x)*x,i.pos.z+=(p.y-f.y)*x,i.yaw=Math.atan2(p.x-f.x,p.y-f.y)}new Ii().load(window.MODELO_NPC||"models/npc.glb",i=>{let e=i.scene;e.updateMatrixWorld(!0);let t=new ln().setFromObject(e,!0),n=t.max.y-t.min.y,s=1;e.traverse(f=>{f.name==="Armature"&&(s=f.scale.x)});let r=i.animations[0],o=1.5;for(let f of r.tracks)if(/Hips\.position$/.test(f.name)){let p=f.values,x=p.length;o=Math.abs(p[x-2]-p[1])*s/n/r.duration;for(let m=0;m<x;m+=3)p[m]=p[0],p[m+1]=p[1]}let a=null;e.traverse(f=>{f.isMesh&&(a=f.material)});let l=a.map.image,c=[];for(let f=0;f<10;f++)c.push(RE(l,fg[f*5%fg.length],pg[f%pg.length]));Dg={base:e,clip:r,srcMat:a,img:l,box:t,h0:n,passo:o,texs:c};let u=new _t({map:ci(),color:0,transparent:!0,opacity:.35,depthWrite:!1}),h=new Ti(.45,16),d=CE(e);Dg.cab=d;for(let f=0;f<Vg;f++){let p=Gs(e),x=1.6+Xe()*.3,m=x/n,g=.9+Xe()*.25,M=a.clone();if(M.map=c[f%c.length],M.metalness=0,M.roughness=.9,p.traverse(X=>{X.isMesh&&(X.material=M,X.frustumCulled=!1)}),p.scale.set(m*g,m,m*g),p.position.y=-t.min.y*m,d)try{IE(p,d,f)}catch(X){an("enfeite falhou: "+X.message)}let A=new ht;A.add(p);let E=new _e(h,u);E.rotation.x=-Math.PI/2,E.position.y=.18,A.add(E),$e.add(A);let P=new Ms(p),C=P.clipAction(r);C.play(),C.time=Xe()*r.duration;let _=o*x*(.92+Xe()*.1),T={obj:A,mixer:P,act:C,vel:_,pos:new w,yaw:0,walker:null};yu(T),ec.push(T)}});function PE(i){let e=Math.max(4,Vg-Kt.length);for(let t=0;t<ec.length;t++){let n=ec[t];if(t>=e){n.obj.visible=!1;continue}let s=n.walker;for(;s.pts.length<4;)vi(s);let r=s.pts[0],o=r.x-n.pos.x,a=r.y-n.pos.z;Math.hypot(o,a)<.6&&s.pts.shift();let l=Math.atan2(o,a)-n.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),n.yaw+=Math.sign(l)*Math.min(Math.abs(l),2.4*i);let c=n.vel*(1-Math.min(.5,Math.abs(l)/2)),u=n.pos.x+Math.sin(n.yaw)*.9,h=n.pos.z+Math.cos(n.yaw)*.9;Math.hypot(u-v.pos.x,h-v.pos.z)<.75&&(c*=.2),n.pos.x+=Math.sin(n.yaw)*c*i,n.pos.z+=Math.cos(n.yaw)*c*i,n.act.timeScale=c/n.vel;let d=Math.hypot(n.pos.x-v.pos.x,n.pos.z-v.pos.z);d>55&&(yu(n),Math.hypot(n.pos.x-on.position.x,n.pos.z-on.position.z)<12&&yu(n));let f=d<60;(v.caminhao||v.cenaLivre)&&d<45||tt&&tt.naArea(n.pos.x,n.pos.z)?(f=!1,n.sumiu=!0):n.sumiu&&(n.sumiu=!1,yu(n)),f&&Math.hypot(n.pos.x-on.position.x,n.pos.z-on.position.z)<1.8&&(f=!1),n.obj.visible=f,f&&(n.mixer.update(i),n.obj.position.copy(n.pos),n.obj.rotation.y=n.yaw)}}var xf=9,_f=new $t;_f.setAttribute("position",new Ht([0,0,.12,-.45,.12,-.05,0,0,-.18,0,0,.12,0,0,-.18,.45,.12,-.05],3));_f.computeVertexNormals();var Ja=new Hn(_f,new _t({color:2762288,side:Wt}),xf);Ja.frustumCulled=!1;$e.add(Ja);var bn={t:99,dur:14,o:new w,d:new w,offs:[]};for(let i=0;i<xf;i++)bn.offs.push([(Xe()-.5)*6,(Xe()-.5)*2,(Xe()-.5)*6,Xe()*6]);var gg=new nt,xg=new dt,_g=new w,Ga=new w,LE=new w(0,1,0);function DE(i){if(bn.t+=i,bn.t>bn.dur+10){bn.t=0;let t=Xe()*Math.PI*2;bn.d.set(Math.cos(t),0,Math.sin(t)),bn.o.copy(v.pos).addScaledVector(bn.d,-60),bn.o.y=14+Xe()*8}let e=Math.atan2(bn.d.x,bn.d.z);for(let t=0;t<xf;t++){let n=bn.offs[t];Ga.copy(bn.o).addScaledVector(bn.d,bn.t*9),Ga.x+=n[0],Ga.y+=n[1]+Math.sin(bn.t*1.5+n[3])*.5,Ga.z+=n[2];let s=Math.sin(bn.t*14+n[3]);xg.setFromAxisAngle(LE,e),_g.set(1,s,1),gg.compose(Ga,xg,_g),Ja.setMatrixAt(t,gg)}Ja.instanceMatrix.needsUpdate=!0,Ja.visible=bn.t<bn.dur}var zo=30,Gg=12,As=dg($e,zo+Gg),Pr=0,Bu=[];for(let i=0;i<=un&&Pr<zo;i++)for(let e=0;e<=un&&Pr<zo;e++){if(Xe()<.4)continue;let t=Xe()<.5,n=Xe()<.5?1:-1,s=(Xe()-.5)*(Rt-xi-14),r=jt(i)+(t?Rt/2+s:n*3.15),o=jt(e)+(t?n*3.15:Rt/2+s);Math.abs(r)>jt(un)||Math.abs(o)>jt(un)||(Bu.push([Pr,r,o,t?0:Math.PI/2]),As.set(Pr++,r,o,t?0:Math.PI/2))}for(;Pr<zo;Pr++)As.set(Pr,999,999,0);var nf=[];for(let i=0;i<Gg;i++){let e=Fu(1.25,Math.floor(Xe()*(un+1)),Math.floor(Xe()*(un+1)));vi(e,!1),vi(e);let t=e.pts.shift();nf.push({w:e,x:t.x,z:t.y,yaw:0,v:7+Xe()*3})}var Wg=3,oc=tf.steam.length*Wg,vu=new Float32Array(oc*3),Mu=new Float32Array(oc*3),sf=new Float32Array(oc);for(let i=0;i<oc;i++)sf[i]=Xe()*4;var tc=new $t;tc.setAttribute("position",new tn(vu,3));tc.setAttribute("color",new tn(Mu,3));var Xg=new fs(tc,new zi({map:ci(),size:2.6,vertexColors:!0,transparent:!0,depthWrite:!1,blending:zn,fog:!0}));Xg.frustumCulled=!1;$e.add(Xg);var NE=0,yg=null,Do=new w(0,5,10),Eu=new w,Wa=new w,vg=new w,kw=new w,ni=new w,bs=new w,UE={atras:[-4.2,-1.2,2.4,2,1.6],lado:[1.2,-4.8,1.7,0,1.4],frente:[3.6,-.9,1.75,0,1.5],alto:[-7,-6,11,3,0],danca:[3.2,-2.2,1.5,0,1.1]};function Ru(i){let e=((i.x-jt(0))%Rt+Rt)%Rt,t=((i.z-jt(0))%Rt+Rt)%Rt,n=Math.min(e,Rt-e),s=Math.min(t,Rt-t),r=Ki-.7;return n>r&&s>r&&(n-r<s-r?i.x+=(e<Rt/2?-1:1)*(n-r):i.z+=(t<Rt/2?-1:1)*(s-r)),i}function qg(i){if(tt&&v.estado!=="evento")return tt.camera(ni,bs);let e=v.planoEvento;if(e&&e.cam&&v.estado==="evento")return ni.copy(e.cam),bs.copy(e.olha),[ni,bs];if(e&&v.estado==="evento")return ni.copy(e.base).addScaledVector(e.f,7.2).addScaledVector(e.r,.7),ni.y+=2.3,bs.copy(e.base).addScaledVector(e.r,-1.3).addScaledVector(e.f,-.4),bs.y+=1.3,Ru(ni),[ni,bs];let t=UE[i],n=v.camYaw??v.yaw;Wa.set(Math.sin(n),0,Math.cos(n)),vg.set(-Wa.z,0,Wa.x),ni.copy(v.pos).addScaledVector(Wa,t[0]).addScaledVector(vg,t[1]),ni.y+=t[2],bs.copy(v.pos).addScaledVector(Wa,t[3]),bs.y+=t[4],Ru(ni);let s=Math.hypot(ni.x-v.pos.x,ni.z-v.pos.z);return s<3.2&&i!=="frente"&&(ni.y+=(3.2-s)*1.2),[ni,bs]}var Pn=document.getElementById("balao"),FE=document.getElementById("b-foto"),OE=document.getElementById("b-nome"),Rr=document.getElementById("b-perg"),Ni=document.getElementById("b-resp"),Xa=new w,wn=0,Ro=0,Mg=-1,Eg=-1;function rf(){if(!v.obj||Pn.style.display==="none")return;Xa.copy(v.pos),Xa.y+=2,Xa.project(on);let i=(Xa.x*.5+.5)*Tn,e=(-Xa.y*.5+.5)*Gn-18;wn||(wn=Pn.offsetWidth,Ro=Pn.offsetHeight),i=Math.max(wn/2+8,Math.min(Tn-wn/2-8,i)),e=Math.max(Ro+Gn*.07,Math.min(Gn*.6,e));let t=document.getElementById("cardapio");if(t&&t.offsetParent){let s=t.offsetTop+t.offsetHeight+8,r=t.offsetLeft-8;i+wn/2>r&&e-Ro<s&&(r-wn>=8?i=r-wn/2:e=Math.min(Gn*.6,s+Ro))}let n=null;if(Jt.jogo){let s=i;i=Math.max(wn/2+8,Math.min(Tn-wn/2-6,s+wn*.34)),n=Math.round(Math.max(wn*.1,Math.min(wn*.9,s-(i-wn/2))))}(yi||v.balaoCanto)&&(i=wn/2+6,e=Ro+Gn*.095),i=Math.round(i-wn/2),e=Math.round(e-Ro),(i!==Mg||e!==Eg)&&(Mg=i,Eg=e,Pn.style.transform=`translate(${i}px, ${e}px)`),n!==null&&n!==rf.c&&(rf.c=n,Pn.style.setProperty("--cauda",n+"px"))}var li=[],Ka=!1,_i=new Audio,ke=null;_i.crossOrigin="anonymous";var Yg=Math.max(.2,Math.min(5,parseFloat(Di.get("volume")||"2.8"))),du=null;function ui(){if(du&&du.context===ke)return du;let i=ke.createDynamicsCompressor();return i.threshold.value=-3,i.knee.value=2,i.ratio.value=20,i.attack.value=.001,i.release.value=.12,i.connect(ke.destination),du=i}var BE=-19;function jg(i){if(i.__g)return i.__g;let e=i.getChannelData(0),t=Math.max(1,Math.floor(i.sampleRate*.4)),n=0,s=0;for(let o=0;o+t<=e.length;o+=t){let a=0;for(let l=o;l<o+t;l+=4)a+=e[l]*e[l];a/=t/4,a>3e-5&&(n+=a,s++)}let r=s?10*Math.log10(n/s):-20;return i.__g=Math.min(4,Math.pow(10,(BE-r)/20))}var Sg=!1,$a=null,fu=new Uint8Array(512);async function HE(){if(!Sg)try{if(ke=ke||new(window.AudioContext||window.webkitAudioContext),ke.state!=="running")try{await Promise.race([ke.resume(),new Promise(n=>setTimeout(n,300))])}catch{}if(ke.state!=="running")return;Sg=!0;let i=ke.createMediaElementSource(_i);$a=ke.createAnalyser(),$a.fftSize=512,i.connect($a);let e=ke.createGain();e.gain.value=Yg;let t=ke.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=6,t.ratio.value=5,t.attack.value=.003,t.release.value=.2,i.connect(e),e.connect(t),t.connect(ui())}catch(i){an("amplificador falhou: "+i.message)}}var of={garca:"sons/garca.mp3",peido:"sons/peido.mp3",freio:"sons/freio.mp3",patrao:"sons/patrao.mp3",passos:"sons/touro_passos.mp3",touroBravo:"sons/touro_bravo.mp3",mugido:"sons/touro_mugido.mp3",bizarro:"sons/touro_bizarro.mp3",grito:"sons/touro_grito.mp3",subindo:"sons/touro_subindo.mp3",caindo:"sons/touro_caindo.mp3",impacto:"sons/touro_impacto.mp3",survive:"sons/survive.mp3",briga:"sons/briga.mp3",surviveIntro:"sons/survive_intro.mp3"},Yd={},Zg={};for(let[i,e]of Object.entries(of))Zg[i]=fetch(e).then(t=>t.arrayBuffer()).catch(()=>null);var Vo=!0,Go=!0,Cu={};function Dr(i,e=.15){let t=Cu[i];if(t){try{t.g.gain.setTargetAtTime(0,ke.currentTime,e/3),t.src.stop(ke.currentTime+e)}catch{}delete Cu[i]}}async function Qt(i,e=1){if(Go){try{if(ke=ke||new(window.AudioContext||window.webkitAudioContext),ke.state!=="running")try{await Promise.race([ke.resume(),new Promise(t=>setTimeout(t,300))])}catch{}if(ke.state==="running"){if(!Yd[i]){let o=await Zg[i];Yd[i]=ke.decodeAudioData(o?o.slice(0):await(await fetch(of[i])).arrayBuffer())}let t=ke.createBufferSource();t.buffer=await Yd[i];let n=jg(t.buffer)*e,s=ke.createGain();s.gain.value=n,t.connect(s),s.connect(ui());let r=new Promise(o=>{t.onended=o,setTimeout(o,(t.buffer.duration+.5)*1e3)});return Cu[i]={src:t,g:s,base:n},t.start(),r}}catch(t){an("efeito "+i+" falhou: "+t.message)}try{let t=new Audio(of[i]);return t.volume=Math.min(1,e),await t.play(),new Promise(n=>{t.onended=n,t.onerror=n,setTimeout(n,8e3)})}catch{}}}function No(){if(Go)try{ke=ke||new(window.AudioContext||window.webkitAudioContext);let i=ke.currentTime,e=ke.createBuffer(1,ke.sampleRate*.35,ke.sampleRate),t=e.getChannelData(0);for(let l=0;l<t.length;l++)t[l]=(Math.random()*2-1)*Math.pow(1-l/t.length,3);let n=ke.createBufferSource();n.buffer=e;let s=ke.createBiquadFilter();s.type="lowpass",s.frequency.value=700;let r=ke.createGain();r.gain.value=1.1,n.connect(s),s.connect(r),r.connect(ui()),n.start(i);let o=ke.createOscillator();o.type="sine",o.frequency.setValueAtTime(110,i),o.frequency.exponentialRampToValueAtTime(40,i+.3);let a=ke.createGain();a.gain.setValueAtTime(1.1,i),a.gain.exponentialRampToValueAtTime(.001,i+.35),o.connect(a),a.connect(ui()),o.start(i),o.stop(i+.4)}catch{}}function Jg(i){!i||!Go||(async()=>{try{if(ke=ke||new(window.AudioContext||window.webkitAudioContext),ke.state!=="running")try{await Promise.race([ke.resume(),new Promise(e=>setTimeout(e,300))])}catch{}if(ke.state==="running"){let e=await ke.decodeAudioData(await(await fetch(i)).arrayBuffer()),t=ke.createBufferSource();t.buffer=e;let n=ke.createGain();n.gain.value=jg(e)*1.15,t.connect(n),n.connect(ui()),t.start();return}}catch{}try{let e=new Audio(i);e.volume=1,e.play().catch(()=>{})}catch{}})()}function an(i){console.warn(i);try{window.__sock&&window.__sock.emit("log",i)}catch{}}async function ii(i,e){let t=Math.max(2.5,i.length/14),n,s=new Promise(d=>n=d),r=!1,o=!Go;if(o&&(e=null),e){try{_i.src=e,_i.volume=1,await HE(),await _i.play(),r=!0,_i.onended=()=>n(),_i.onerror=()=>n(),await new Promise(d=>{isFinite(_i.duration)?d():_i.onloadedmetadata=d,setTimeout(d,800)}),isFinite(_i.duration)&&(t=_i.duration)}catch(d){an("\xE1udio 1 falhou: "+(d&&d.name+" "+d.message))}if(!r)try{if(ke=ke||new(window.AudioContext||window.webkitAudioContext),ke.state!=="running")try{await Promise.race([ke.resume(),new Promise(m=>setTimeout(m,400))])}catch{}if(ke.state!=="running")throw new Error("som bloqueado: clique na tela");let d=await(await fetch(e)).arrayBuffer(),f=await ke.decodeAudioData(d),p=ke.createBufferSource();p.buffer=f;let x=ke.createGain();x.gain.value=Yg,p.connect(x),x.connect(ui()),p.onended=()=>n(),p.start(),r=!0,t=f.duration,an("\xE1udio tocado pelo 2\xBA jeito (Web Audio), estado: "+ke.state)}catch(d){an("\xE1udio 2 falhou: "+(d&&d.name+" "+d.message))}}if(!r&&!e&&!o&&"speechSynthesis"in window){let d=new SpeechSynthesisUtterance(i);d.lang="pt-BR",d.rate=1.02,d.pitch=.8;let f=speechSynthesis.getVoices().find(p=>/pt[-_]BR/i.test(p.lang)&&/\bmale|antonio|daniel|ricardo|homem|masculin/i.test(p.name)&&!/female|feminin|maria|francisca|luciana|helo/i.test(p.name));f?(d.voice=f,d.onend=()=>n(),d.onerror=()=>n(),speechSynthesis.speak(d),r=!0):an("sem \xE1udio para esta fala (e sem voz masculina no navegador): s\xF3 o texto")}let a=performance.now(),l=-1,c=()=>{let d=Math.min(1,(performance.now()-a)/(t*1e3*.92)),f=Math.ceil(i.length*d);f!==l&&(l=f,Ni.textContent=i.slice(0,f),wn=0),d<1&&v.falando&&requestAnimationFrame(c)};c();let u=new Promise(d=>setTimeout(d,(t+6)*1e3));r||setTimeout(()=>n(),t*1e3);let h=new Promise(d=>setTimeout(d,Math.max(2500,i.length/15*1e3)));await Promise.race([Promise.all([s,h]),u]),Ni.textContent=i}var pu=new Set;function Hu(i){if(i.id){if(pu.has(i.id))return;pu.add(i.id),pu.size>300&&pu.clear()}if(i.urgente){let e=li.findIndex(t=>!t.urgente&&!t.evento);e>=0?li.splice(e,0,i):li.push(i),Oo();return}if(i.evento||i.prioridade){let e=li.findIndex(t=>!t.evento);if(e>=0){li.splice(e,0,i),Oo();return}}li.push(i),Oo()}function ws(i){i.forcaSom=!0,li.unshift(i),Oo()}var Kg=0;setInterval(()=>{if(Ka&&performance.now()-Kg>15e4){if(an("fala travada por 150 s: destravando a fila"+(qe.voo?" (estava no voo dos bal\xF5es)":"")),qe.voo)try{Rf()}catch{}Ka=!1,v.falando=!1,Oo()}},5e3);async function Oo(){if(Ka||!li.length)return;Ka=!0,Kg=performance.now(),o0()&&!(li[0]&&li[0].evento==="voo")&&await oS();let i=li.shift();if(FE.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#f59e0b"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>"),OE.textContent=i.nome?"@"+i.nome:"",i.presenteImg){Rr.textContent="";let n=document.createElement("img");if(n.className="presente-img",n.src=i.presenteImg,n.alt="",n.onerror=()=>{n.src="img/coracao.png"},Rr.appendChild(n),(i.qtd||1)>1){let s=document.createElement("span");s.className="presente-qtd",s.textContent=i.qtd+"x",Rr.appendChild(s)}Rr.style.display="block"}else Rr.textContent=i.pergunta||(i.tipo==="chegada"?"chegou na live \u{1F44B}":""),Rr.style.display=Rr.textContent?"block":"none";Ni.textContent="",Jt.jogo||(i.acao?Fo(i.acao):i.danca&&Fo("danca"));let e=i.tipo!=="monologo"&&i.tipo!=="operador";if(Pn.classList.toggle("vip",!!i.vip),e&&(Pn.style.display="block",wn=0,Pn.classList.remove("sai"),Pn.offsetWidth,Pn.classList.add("entra")),v.falando=!0,yg=v.estado==="acao"?null:"frente",Go=Vo||!!i.forcaSom,Uu=i.tipo==="presente",tt&&i.tipo==="presente"&&!i.jornaisJa)try{tt.presente(i)}catch(n){an("presente no jogo: "+n.message)}i.turma&&ko(i.turma);try{if(i.evento==="garca"){Pn.style.display="none";let n=i.garcaLugares||[],s=Math.max(1,Math.min(3,n.length||i.qtd||1));for(let r=0;r<s;r++)await lf(r,n[r]);Fo("bravo"),Pn.style.display="block",wn=0,await VE(.3)}else i.evento==="patrao"&&(v.musicaCena="patrao",await YE(),await Qt("patrao"))}catch(n){an("evento falhou: "+n.message)}if(i.evento==="diva")try{await gS(i)}catch(n){an("diva falhou: "+n.message),mS()}else if(i.evento==="voo")try{await hS(i)}catch(n){an("voo falhou: "+n.message),Rf()}else if(i.evento==="touro"&&nc&&Dn)try{await nS(i)}catch(n){an("touro falhou: "+n.message),i0()}else await ii(i.resposta,i.audio);if(i.evento==="patrao"&&v.caminhao){try{await JE(i),v.caminhao&&df(),i.resposta3?(Ni.textContent="",await ii(i.resposta3,i.audio4)):i.resposta2&&!i.resposta3&&!v.protestou&&(Ni.textContent="",await ii(i.resposta2,i.audio2))}catch(n){an("caminh\xE3o falhou: "+n.message)}bf(),zu(),v.musicaCena=null}let t=i.rapida&&li[0]&&li[0].rapida;await new Promise(n=>setTimeout(n,i.rapida?250:1400)),e&&!t&&(Pn.classList.remove("entra"),Pn.classList.add("sai"),await new Promise(n=>setTimeout(n,i.rapida?200:350)),Pn.style.display="none"),v.falando=!1,Uu=!1,yg=null,NE=performance.now()+4e3,i.onDone&&i.onDone(),Ka=!1,setTimeout(Oo,t?60:i.rapida?200:500)}var Su=[];function rt(i){Su.push(i)}function zE(i){for(let e=Su.length-1;e>=0;e--)Su[e](i)===!1&&Su.splice(e,1)}var VE=i=>new Promise(e=>setTimeout(e,i*1e3)),js=(i,e,t)=>{let n=e-i;return n=Math.atan2(Math.sin(n),Math.cos(n)),i+n*t},Li=i=>i*i*(3-2*i);function yf(){let i=u=>{let h=((u-jt(0))%Rt+Rt)%Rt;return h<Rt/2?h:h-Rt},e=i(v.pos.x),t=i(v.pos.z),n=Ar-1.5,s=Ki+1.5,r=Math.abs(e)>n&&Math.abs(e)<s,o=Math.abs(t)>n&&Math.abs(t)<s,a;r&&!o?a=!0:o&&!r?a=!1:a=Math.abs(Math.cos(v.yaw))>=Math.abs(Math.sin(v.yaw));let l=a?new w(0,0,-Math.sign(e||1)):new w(Math.sign(t||1),0,0),c=new w(-l.z,0,l.x);return{f:l,r:c}}var af=!1;function kE(){v.estado="evento",v.camYaw=v.yaw,af=!0}function zu(){bf(),v.balaoCanto=!1,v.estado="andar",v.camYaw=null,v.planoEvento=null,v.obj.visible=!0,Nt("andar",.5)}var GE=["rig_CharRoot","rig_CharRoot003","rig_CharRoot004","rig_CharRoot001","rig_CharRoot006","rig_CharRoot002","rig_CharRoot007","rig_CharRoot005"],WE=[1.68,1.78,1.8,1.7,1.25,1.82,1.72,1.66],Dn=null,Iu=null,cf=[],Vu=null;new Ii().load("models/turma.glb",i=>{i.scene.updateMatrixWorld(!0),Dn=GE.map((e,t)=>{let n=i.scene.getObjectByName(e);if(!n)return null;let s=i.animations.filter(r=>r.name.startsWith("c"+t+"_")).map(r=>{let o=r.clone();return o.name=r.name.slice(r.name.indexOf("_")+1),o});return{rig:n,clips:s,k:t,alt:WE[t]}}).filter(e=>e&&e.alt>=1.4),console.log("turma carregada",Dn.length)},void 0,i=>an("turma.glb falhou: "+i.message));new Ii().load("models/patrao.glb",i=>{Iu=i.scene,cf=i.animations;let e=i.animations.find(n=>n.name.startsWith("bravo"))?.tracks.find(n=>/Hips\.position$/.test(n.name)),t=i.animations.find(n=>n.name.startsWith("carregando"));if(e&&t){for(let n of t.tracks)if(/Hips\.position$/.test(n.name)){let s=n.values;for(let r=0;r<s.length;r+=3)s[r]=e.values[0],s[r+1]=e.values[1],s[r+2]=e.values[2]}}},void 0,i=>an("patrao.glb falhou: "+i.message));var nc=null,Uo=[];new Ii().load("models/touro.glb",i=>{let e=new ln().setFromObject(i.scene),t=2.7/(e.max.z-e.min.z);i.scene.scale.setScalar(t),i.scene.position.y=-e.min.y*t,nc=i.scene,Uo=i.animations,console.log("touro carregado",Uo.map(n=>n.name+" "+n.duration.toFixed(1)).join(", "))},void 0,i=>an("touro n\xE3o carregou: "+(i.message||i)));new Ii().load("models/gaivota.glb",i=>{i.scene.updateMatrixWorld(!0);let e=new ht,t=new ln;i.scene.traverse(r=>{if(r.isMesh){let o=new _e(r.geometry.clone().applyMatrix4(r.matrixWorld),r.material.clone());o.material.metalness=0,o.material.roughness=.8,e.add(o),t.expandByObject(o)}});let n=t.getCenter(new w),s=t.max.x-t.min.x;for(let r of e.children)r.geometry.translate(-n.x,-n.y,-n.z),r.geometry.scale(1/s,1/s,1/s);Vu=e},void 0,i=>an("gaivota.glb falhou: "+i.message));function ku(i){let e=Gs(i.rig);i.rig.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.position.set(0,0,0);let t=new ht;t.add(e),e.traverse(c=>{c.isMesh&&(c.frustumCulled=!1,c.material=c.material.clone(),c.material.metalness=0,c.material.roughness=.85)});let n=new Ms(e),s={};for(let c of i.clips){let u=n.clipAction(c);s[c.name]=u,Ou[c.name]?.once&&(u.setLoop(ks,1),u.clampWhenFinished=!0)}s.andar.play(),n.update(0),t.updateMatrixWorld(!0);let r=new ln().setFromObject(t,!0),o=r.max.y-r.min.y,a=i.alt/o;e.scale.multiplyScalar(a),t.updateMatrixWorld(!0);let l=new ln().setFromObject(t,!0);return e.position.set(-(l.min.x+l.max.x)/2,-l.min.y,-(l.min.z+l.max.z)/2),{inner:t,mixer:n,acts:s}}function vf(){if(!Iu)return null;let i=Gs(Iu);i.traverse(u=>{u.isMesh&&(u.frustumCulled=!1,u.material&&(u.material.metalness=0))});let e=new ht;e.add(i);let t=new Ms(i),n=cf.find(u=>u.name.startsWith("bravo"));n&&(t.clipAction(n).play(),t.update(0)),e.updateMatrixWorld(!0);let s=new ln().setFromObject(i,!0),r=1.72/(s.max.y-s.min.y);i.scale.multiplyScalar(r),e.updateMatrixWorld(!0);let o=new ln().setFromObject(i,!0);i.position.set(-(o.min.x+o.max.x)/2,-o.min.y,-(o.min.z+o.max.z)/2);let a=t,l={};for(let u of cf)l[u.name.split(".")[0]]=a.clipAction(u);l.bravo&&l.bravo.play();let c=u=>{let h=null;return i.traverse(d=>{!h&&d.isBone&&d.name.replace(/[^a-z]/gi,"").toLowerCase().endsWith(u.toLowerCase())&&(h=d)}),h};return e.userData.bracos={R:[c("mixamorigRightArm"),c("mixamorigRightForeArm"),c("mixamorigRightHand")],L:[c("mixamorigLeftArm"),c("mixamorigLeftForeArm"),c("mixamorigLeftHand")]},e.userData.mixer=a,e.userData.acts=l,e.userData.ik=null,$e.add(e),rt(u=>{if(!e.parent)return!1;a.update(u),e.userData.ik&&(e.updateMatrixWorld(!0),e.userData.ik())}),e}function XE(){let i=new ht,e={value:0};for(let t of Vu.children){let n=t.material.clone();n.onBeforeCompile=s=>{s.uniforms.uFlap=e,s.vertexShader=`uniform float uFlap;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        { float sx = sign(transformed.x); float ax = abs(transformed.x);
          float w = smoothstep(.06, .5, ax); float ang = uFlap * w;
          vec2 p = vec2(ax - .06, transformed.y); float c = cos(ang), s = sin(ang);
          transformed.x = sx * (.06 + p.x * c - p.y * s); transformed.y = p.x * s + p.y * c; }`)},n.customProgramCacheKey=()=>"gaivota",i.add(new _e(t.geometry,n))}return i.userData.asas=[],i.userData.flap=e,i.scale.setScalar(1.7),i}function Mf(){if(Vu)return XE();let i=new ht,e=new ft({color:16052714,roughness:.8}),t=new ft({color:10133670,roughness:.8}),n=new ft({color:15905076,roughness:.6}),s=new _t({color:1118481}),r=new _e(new sn(.22,14,10),e);r.scale.set(1,.9,2.1),i.add(r);let o=new _e(new Ot(.045,.06,.55,8),e);o.position.set(0,.2,.45),o.rotation.x=.9,i.add(o);let a=new _e(new sn(.08,10,8),e);a.position.set(0,.38,.66),i.add(a);let l=new _e(new sn(.016,6,6),s);l.position.set(.06,.4,.7),i.add(l);let c=l.clone();c.position.x=-.06,i.add(c);let u=new _e(new Ai(.03,.32,8),n);u.rotation.x=Math.PI/2,u.position.set(0,.36,.88),i.add(u);for(let d of[-1,1]){let f=new _e(new Ot(.012,.012,.6,5),s);f.rotation.x=Math.PI/2-.2,f.position.set(d*.06,-.12,-.6),i.add(f)}let h=[];for(let d of[-1,1]){let f=new ht;f.position.set(d*.12,.08,.05),i.add(f);let p=new $t;p.setAttribute("position",new Ht([0,0,.28,d*.95,.02,.05,0,0,-.32,d*.95,.02,.05,d*.8,0,-.25,0,0,-.32],3)),p.computeVertexNormals(),f.add(new _e(p,new ft({color:16052714,roughness:.8,side:Wt})));let x=new _e(new fn(.22,.3),new ft({color:2829099,side:Wt}));x.rotation.x=-Math.PI/2,x.position.set(d*.88,.025,-.08),f.add(x),h.push([f,d])}return i.userData.asas=h,i.scale.setScalar(.95),i}function Ef(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#f7f6ef";let t=(s,r,o)=>{e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()};t(64,46,30),t(44,56,18),t(86,54,16),t(62,28,14);for(let[s,r,o]of[[42,46,7],[64,70,9],[88,40,6],[76,56,5]])e.fillRect(s-o/2,50,o,r),t(s,50+r,o*.75);e.fillStyle="rgba(120,130,90,.55)",t(60,44,9),t(70,50,6),e.fillStyle="rgba(40,40,40,.5)",t(56,40,4);let n=new vn(i);return n.colorSpace=Pt,n}var Rs=null,Qi=[],Gw=new ba,Pu=null,Bo=null;function qE(){if(!v.cabeca)return null;if(v.obj.updateMatrixWorld(!0),v.topoCabeca)return v.cabeca.localToWorld(v.topoCabeca.clone());let i=v.cabeca.getWorldPosition(new w);return i.y+=.2,i}function $g(){if(Rs=Rs||Ef(),Bo=Bo||new _t({map:Rs,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),!v.cabeca||!v.topoCabeca)return Lu();let i=v.topoCabeca.clone().normalize(),e=.1,t=new _e(new sn(e,20,10,0,Math.PI*2,0,Math.PI*.3),Bo),n=1/v.cabeca.getWorldScale(new w).x;t.scale.setScalar(n),t.position.copy(v.topoCabeca).addScaledVector(i,(-e+.004)*n),t.quaternion.setFromUnitVectors(new w(0,1,0),i),t.rotateY(Xe()*6.28),v.cabeca.add(t),Qi.push(t),clearTimeout(Pu),Pu=setTimeout(()=>{for(let s of Qi)s.parent&&s.parent.remove(s),s.geometry.dispose();Qi.length=0},9e4)}function Lu(){Rs=Rs||Ef(),Bo=Bo||new _t({map:Rs,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});let i=Qi.length,e=Math.min(1,i/10),t=0,n=1.3,s=v.peitoZ||.18;for(let d=0;d<12;d++){let f=(Xe()-.5)*2*(.08+.17*e),p=1.24+Xe()*.14-e*Xe()*.7+e*Xe()*.06,x=v.frenteCorpo&&v.frenteCorpo.get(Math.round(p/.05)+":"+Math.round(f/.04));if(x!==void 0||!v.frenteCorpo){t=f,n=p,s=x??s;break}}let r=.26+Xe()*.1+e*.06,o=new _e(new fn(r*.85,r),Bo),a=v.obj.localToWorld(new w(t,n,s+.02)),l=new w(Math.sin(v.yaw),0,Math.cos(v.yaw));o.position.copy(a),o.lookAt(a.clone().add(l)),o.rotateZ((Xe()-.5)*1.6),$e.add(o);let c=v.peito||v.obj,u=1e9,h=new w;for(let d of v.ossosMancha||[]){d.getWorldPosition(h);let f=h.distanceToSquared(a);f<u&&(u=f,c=d)}for(c.attach(o),Qi.push(o);Qi.length>40;){let d=Qi.shift();d.parent&&d.parent.remove(d),d.geometry.dispose()}clearTimeout(Pu),Pu=setTimeout(()=>{for(let d of Qi)d.parent&&d.parent.remove(d),d.geometry.dispose();Qi.length=0},9e4)}var bg=-1;function lf(i=0,e){let t=(e?e==="careca":Xe()<.35)&&!!v.topoCabeca;return new Promise(n=>{let s=Mf();$e.add(s),Qt("garca"),s.traverse(x=>{if(x.isMesh){for(let m of[].concat(x.material))m.transparent=!0;x.renderOrder=20,x.onBeforeRender=m=>{let g=m.info.render.frame;bg!==g&&(bg=g,m.clearDepth())}}});let r=document.getElementById("cardapio");r&&(r.style.transition="opacity .3s",r.style.opacity=".25");let o=()=>{r&&(r.style.opacity="")},{f:a}={f:new w(Math.sin(v.yaw),0,Math.cos(v.yaw))},l=new w(a.z,0,-a.x),c=i?(i%2?-1:1)*(lf.lado||1):lf.lado=Xe()<.5?1:-1,u=5.2,h=0,d=!1,f=null,p=0;rt(x=>{h+=x;let m=h/u,g;m<.35?g=-12+11.7*Li(m/.35):m<.6?g=-.3+.6*((m-.35)/.25):g=.3+14*Math.pow((m-.6)/.4,2);let M=Math.sin(m*Math.PI)*.25,A=new w(Math.sin(v.camYaw??v.yaw),0,Math.cos(v.camYaw??v.yaw)),E=new w(A.z,0,-A.x);s.position.copy(v.pos).addScaledVector(A,-1.4).addScaledVector(E,g*c*.8),s.position.y=v.pos.y+2.5+M,s.lookAt(s.position.clone().addScaledVector(E,c).add(new w(0,m>.6?.15:0,0)));let P=m>.35&&m<.6?Math.sin(h*22)*.45:Math.sin(h*11)*.7;for(let[C,_]of s.userData.asas)C.rotation.z=_*P;if(s.userData.flap&&(s.userData.flap.value=P),!d&&m>.45&&(d=!0,f=new _e(new sn(.05,8,6),new _t({color:16250607,transparent:!0})),f.renderOrder=21,f.position.copy(s.position),f.position.y-=.15,$e.add(f)),f){p+=x;let C=t?qE()||v.pos.clone().setY(v.pos.y+1.75):v.pos.clone().addScaledVector(A,.18).setY(v.pos.y+1.4);f.position.lerp(C,Math.min(1,x*7+p*.12)),(f.position.distanceTo(C)<.08||p>.7)&&($e.remove(f),f=null,t?$g():Lu(),Qt("peido"),n())}if(h>u)return $e.remove(s),o(),d||(Lu(),Qt("peido"),n()),!1})})}var jd=null;function Qg(){if(jd)return jd;let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d");e.fillStyle="#f3eee2",e.fillRect(0,0,512,256),e.fillStyle="#1f3b73",e.fillRect(0,0,512,46),e.fillRect(0,210,512,46),e.fillStyle="#c0262d",e.font="bold 64px Georgia, serif",e.textAlign="center",e.fillText("JORNAL",256,112),e.fillStyle="#1b1b1b",e.font="bold 34px Georgia, serif",e.fillText("DO BAIRRO",256,156),e.font="italic 22px Georgia, serif",e.fillText("entregas desde 1962",256,192),e.fillStyle="#ffffff",e.font="bold 22px Arial",e.fillText("DAILY NEWS \u2022 DAILY NEWS \u2022 DAILY NEWS",256,31);let t=new vn(i);return t.colorSpace=Pt,jd=t}function Sf(){let i=new ht,e=new ft({color:2046835,roughness:.5}),t=new ft({color:15986402,roughness:.7}),n=new ft({map:Qg(),roughness:.7}),s=new ft({color:2240576,roughness:.2,metalness:.3}),r=new ft({color:1381653,roughness:.9}),o=new ft({color:13620182,roughness:.3,metalness:.6}),a=new _e(new Ye(2.3,2.4,4.2),[n,n,t,t,n,t]);a.position.set(0,1.85,-.9),i.add(a),a.geometry.groups.forEach((P,C)=>P.materialIndex=C);let l=new _e(new Ye(2.2,1.7,1.8),e);l.position.set(0,1.4,2.15),i.add(l);let c=new _e(new Ye(2.1,.8,.8),e);c.position.set(0,.95,3.35),i.add(c);let u=new _e(new Ye(2.05,.7,.05),s);u.position.set(0,1.8,3.06),u.rotation.x=-.15,i.add(u);for(let P of[-1,1]){let C=new _e(new Ye(.05,.6,.9),s);C.position.set(P*1.11,1.75,2.25),i.add(C)}let h=new ht;h.position.set(-1.12,1.25,2.2+.475),i.add(h);let d=new _e(new Ye(.04,1.25,.95),new ft({color:2772111,roughness:.5}));d.position.set(0,0,-.475),h.add(d);let f=new _e(new Ye(.05,.45,.7),s);f.position.set(-.01,.3,-.45),h.add(f),i.userData.portaGeo=d,i.userData.dobra=h;let p=new _e(new fn(.68,.68),new _t({color:328965}));p.rotation.x=-Math.PI/2,p.position.set(-.55,3.056,-.9),i.add(p);let x=new ht;x.position.set(-.55+.38,3.06,-.9),i.add(x);let m=new _e(new Ye(.76,.05,.76),new ft({color:9080726,roughness:.45,metalness:.5}));m.position.set(-.38,.025,0),x.add(m);let g=new _e(new Ye(.06,.04,.22),o);g.position.set(-.66,.065,0),x.add(g),i.userData.alcapao=x;let M=new _e(new Ye(1.4,.5,.05),o);M.position.set(0,.95,3.76),i.add(M);for(let P of[-1,1]){let C=new _e(new Ti(.15,12),new _t({color:16774084}));C.position.set(P*.78,1,3.77),i.add(C)}let A=new _e(new Ye(2,.3,6.6),new ft({color:2236962}));A.position.set(0,.55,.35),i.add(A);let E=[];for(let P of[2.6,-.7,-2.1])for(let C of[-1,1]){let _=new _e(new Ot(.48,.48,.35,16),r);_.rotation.z=Math.PI/2,_.position.set(C*1.02,.48,P),i.add(_),E.push(_)}return i.userData.rodas=E,i}function e0(){let i=t=>{let n=((t-jt(0))%Rt+Rt)%Rt;return Math.abs(n<Rt/2?n:n-Rt)},e=Ki+1.5;return i(v.pos.x)<e&&i(v.pos.z)<e}async function YE(){if(e0()){let i=a=>{let l=((a-jt(0))%Rt+Rt)%Rt;return l<Rt/2?l:l-Rt},e=i(v.pos.x),t=i(v.pos.z),n=Ki+2.5,s=Math.abs(Math.sin(v.yaw))>=Math.abs(Math.cos(v.yaw)),r=s?new w(Math.sign(e)||1,0,0):new w(0,0,Math.sign(t)||1),o=n-Math.abs(s?e:t);if(o>0){let a=v.pos.clone(),l=a.clone().addScaledVector(r,o),c=o/1.5;v.estado="evento",Nt("andar",.25);let u=v.yaw,h=Math.atan2(r.x,r.z);await new Promise(d=>{let f=0;rt(p=>{f+=p;let x=Math.min(1,f/c);if(v.yaw=js(u,h,Math.min(1,x*4)),v.pos.lerpVectors(a,l,x),x>=1)return d(),!1})})}}return new Promise(i=>{kE(),Nt("bravo",.5);let{f:e,r:t}=yf(),n=Sf();$e.add(n);let s=v.pos.clone().addScaledVector(t,-(zg-3.05)).addScaledVector(e,-1.6);s.y=0,v.planoEvento={base:v.pos.clone(),f:e,r:t};for(let[c,u,h]of Bu){let d=u-s.x,f=h-s.z,p=d*e.x+f*e.z;Math.abs(d*t.x+f*t.z)<3&&p>-40&&p<8&&As.set(c,999,999,0)}let r=s.clone().addScaledVector(e,-34);n.position.copy(r),n.rotation.set(0,Math.atan2(e.x,e.z),0,"YXZ");let o=2.6,a=0,l=!1;rt(c=>{a+=c,!l&&a>o-1.6&&(l=!0,Qt("freio"));let u=Math.min(1,a/o),h=1-Math.pow(1-u,3),d=n.position.clone();n.position.lerpVectors(r,s,h);let f=n.position.distanceTo(d)/Math.max(c,.001);for(let p of n.userData.rodas)p.rotation.x+=f*c/.48;if(n.rotation.x=u>.92&&u<1?Math.sin(a*30)*.01:0,u>=1){let p=vf();if(p){let x=n.position.clone().addScaledVector(t,1.6).addScaledVector(e,2.2);p.position.set(x.x,v.pos.y,x.z),p.rotation.y=Math.atan2(v.pos.x-x.x,v.pos.z-x.z),v.caminhao.patrao=p}return i({cam:n,f:e,r:t}),!1}}),v.caminhao={cam:n,f:e,r:t}})}function jE(){if(bf(),!v.cabeca)return;v.obj.updateMatrixWorld(!0);let i=v.cabeca.getWorldPosition(new w),e=new w(0,0,1).transformDirection(v.obj.matrixWorld);e.y=0,e.normalize();let t=new w(-e.z,0,e.x),n=v.altCabeca||.26,s=new _e(new sn(n*.13,16,12),new ft({color:4857180,roughness:.55,emissive:2230828}));s.scale.set(1.15,.85,.3),s.position.copy(i).addScaledVector(new w(0,1,0),n*(v.olhoY??.52)).addScaledVector(e,n*(v.olhoF??.4)).addScaledVector(t,n*(v.olhoL??.24)),s.lookAt(s.position.clone().add(e)),$e.add(s),v.cabeca.attach(s),v.olhoRoxo=s}function bf(){let i=v.olhoRoxo;i&&(i.parent&&i.parent.remove(i),i.geometry.dispose(),v.olhoRoxo=null)}function ZE(i=1){if(Go)try{ke=ke||new(window.AudioContext||window.webkitAudioContext);let e=ke.currentTime,t=ke.createBuffer(1,ke.sampleRate*.12,ke.sampleRate),n=t.getChannelData(0);for(let u=0;u<n.length;u++)n[u]=(Math.random()*2-1)*Math.pow(1-u/n.length,5);let s=ke.createBufferSource();s.buffer=t;let r=ke.createBiquadFilter();r.type="bandpass",r.frequency.value=900+Math.random()*900,r.Q.value=.8;let o=ke.createGain();o.gain.value=1.6*i,s.connect(r),r.connect(o),o.connect(ui()),s.start(e);let a=ke.createOscillator();a.type="sine";let l=130+Math.random()*60;a.frequency.setValueAtTime(l,e),a.frequency.exponentialRampToValueAtTime(45,e+.18);let c=ke.createGain();c.gain.setValueAtTime(1.2*i,e),c.gain.exponentialRampToValueAtTime(.001,e+.22),a.connect(c),c.connect(ui()),a.start(e),a.stop(e+.25)}catch{}}function t0(i,e=16){let t=[];for(let s=0;s<e;s++){let r=new Yn(new Bn({map:ci(),color:11901558,transparent:!0,opacity:.7,depthWrite:!1}));r.position.copy(i),r.position.y+=.15+Math.random()*.4,r.position.x+=(Math.random()-.5)*1.4,r.position.z+=(Math.random()-.5)*1.4;let o=.6+Math.random()*.8;r.scale.setScalar(o),$e.add(r),t.push({m:r,s0:o,v:new w((Math.random()-.5)*1.5,.4+Math.random()*.6,(Math.random()-.5)*1.5),vida:1.6+Math.random()})}let n=0;rt(s=>{n+=s;let r=0;for(let o of t){let a=n/o.vida;if(a>=1){o.m.parent&&$e.remove(o.m);continue}r++,o.m.position.addScaledVector(o.v,s*(1-a)),o.m.scale.setScalar(o.s0*(1+a*2.2)),o.m.material.opacity=.7*(1-a)}if(!r)return!1})}async function JE(i){let e=i.audio3;v.protestou=!1;let{cam:t,f:n,r:s}=v.caminhao,r=v.caminhao.patrao,o=t.position.clone().addScaledVector(s,1.35).addScaledVector(n,2.2);o.y=v.pos.y;let a=t.userData.dobra,l=(G,ee)=>new Promise(y=>{if(!a)return y();let $=a.rotation.y,Q=0;rt(W=>{Q+=W;let le=Math.min(1,Q/ee);if(a.rotation.y=$+(G-$)*Li(le),le>=1)return y(),!1})}),c=G=>new Promise(ee=>{let y=0;rt($=>{if(y+=$,y>G)return ee(),!1})}),u=(G,ee)=>new Promise(y=>{let $=0;rt(Q=>{$+=Q;let W=G*(1-$/ee);if(t.rotation.z=Math.sin($*22)*.04*W,t.position.y=Math.abs(Math.sin($*13))*.08*W,$>ee)return t.rotation.z=0,t.position.y=0,y(),!1})}),h=t.localToWorld(new w(0,1.3,2.15));if(r){let G=r.userData.acts,ee=(Pe,Le=.25)=>{let He=G[Pe];if(He){for(let[at,xe]of Object.entries(G))if(at!==Pe&&xe.isRunning()){He.reset().play(),He.crossFadeFrom(xe,Le,!1);return}He.reset().play()}},y=(Pe,Le,He)=>new Promise(at=>{let xe=r.position.clone(),Mt=r.rotation.y,lt=Math.atan2(Le.x,Le.z),Ut=0;rt(Ft=>{Ut+=Ft;let Lt=Math.min(1,Ut/He);if(r.rotation.y=js(Mt,lt,Math.min(1,Lt*2.5)),r.position.lerpVectors(xe,Pe,Li(Lt)),Lt>=1)return at(),!1})}),$=s.clone().negate(),Q=t.position.clone().addScaledVector(s,1.75).addScaledVector(n,1.55);Q.y=r.position.y,ee("andar"),await y(Q,$,.55),G.abrir_porta&&(G.abrir_porta.timeScale=1.7,G.abrir_porta.setLoop(ks,1),G.abrir_porta.clampWhenFinished=!0,ee("abrir_porta",.2)),await c(.45),await l(1.25,.4),await c(.15),v.yaw=Math.atan2($.x,$.z);let W=v.pos.clone().addScaledVector(s,.75);W.y=r.position.y,ee("andar"),await y(W,$,.8),ee("bravo");let le=null,D=null,ne=[],ie=new w;v.obj.traverse(Pe=>{Pe.isBone&&/Neck$/.test(Pe.name)&&(le=Pe),Pe.isBone&&/Hips$/.test(Pe.name)&&(D=Pe),Pe.isBone&&/(Head|Neck|Spine2|Hips|Arm|ForeArm|Hand|UpLeg|Leg|Foot)$/.test(Pe.name)&&ne.push(Pe)});let I=0,de=()=>{let Pe=new w(Math.sin(r.rotation.y),0,Math.cos(r.rotation.y)),Le=new w(-Pe.z,0,Pe.x),He=new dt().setFromAxisAngle(new w(0,1,0),r.rotation.y),at=r.position.clone().addScaledVector(Pe,.55);return at.y=.12+.25*I,v.carregado={pos:at,quat:He},{bF:Pe,bR:Le}};r.userData.ik=()=>{let{bF:Pe,bR:Le}=de();if(!le||!D)return;v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(v.carregado.quat),v.obj.updateMatrixWorld(!0);let He=1e9;for(let Mt of ne)Mt.getWorldPosition(ie),He=Math.min(He,ie.sub(r.position).dot(Pe));He<.35&&(v.carregado.pos.addScaledVector(Pe,.35-He),v.obj.position.copy(v.carregado.pos),v.obj.updateMatrixWorld(!0));let at=le.getWorldPosition(new w).addScaledVector(Pe,-.1);at.y+=.04;let xe=D.getWorldPosition(new w).addScaledVector(Pe,-.14);Ho(r.userData.bracos.R,at,Le),Ho(r.userData.bracos.L,xe,Le.clone().negate())},Nt(v.acts.debatendo?"debatendo":"flutuar",.2);let te=Promise.resolve();i.resposta2&&i.resposta3&&(Ni.textContent="",v.protestou=!0,te=ii(i.resposta2,i.audio2)),await new Promise(Pe=>{let Le=0;rt(He=>{if(Le+=He,I=Math.min(1,Le/.35),Le>.7)return Pe(),!1})});let pe=o.clone().addScaledVector(s,1.3);pe.y=r.position.y,ee("andar"),G.andar&&(G.andar.timeScale=1.6),await y(pe,$,1),ee("bravo"),await Promise.race([te,c(3.5)]);let ge=v.carregado.pos.clone(),se=v.carregado.quat.clone();r.userData.ik=null,await new Promise(Pe=>{let Le=0;rt(He=>{Le+=He;let at=Math.min(1,Le/.5),xe=ge.clone().lerp(h.clone().setY(.4),at);xe.y+=Math.sin(at*Math.PI)*1;let Mt=se.clone().multiply(new dt().setFromAxisAngle(new w(1,0,0),at*Math.PI*1.5));if(v.carregado={pos:xe,quat:Mt},at>=1)return Pe(),!1})}),v.carregado=null,v.obj.visible=!1,v.pos.copy(o),r.visible=!1,No();let he=u(1.4,.5);await c(.15),await l(0,.2),No(),await he,await c(.15);let me=Qt("briga",1.1),we=(async()=>{await c(.3),i.briga&&(Ni.textContent="",await ii(i.briga,i.audioBriga)),await c(.3)})(),Ie=!1,Ue=!1,Fe=!0;me.then(()=>{Ie=!0}),we.then(()=>{Ue=!0,Fe=!1,Dr("briga",.3)}),setTimeout(()=>{Fe=!1,Dr("briga",.3)},6e3),await new Promise(Pe=>{let Le=0,He=null;rt(at=>{Le+=at,!Fe&&He===null&&(He=Le);let xe=Fe?1:Math.max(0,1-(Le-He)*3);if(t.rotation.z=(Math.sin(Le*19)*.05+Math.sin(Le*31)*.025)*xe,t.position.y=Math.abs(Math.sin(Le*11))*.1*xe,!Fe&&xe<=0)return t.rotation.z=0,t.position.y=0,Pe(),!1})}),await c(.15)}else Nt("andar",.3),v.acts.andar.timeScale=1,await new Promise(G=>{let ee=v.pos.clone(),y=v.yaw,$=Math.atan2(o.x-ee.x,o.z-ee.z),Q=0;rt(W=>{Q+=W;let le=Math.min(1,Q/1.4);if(v.yaw=js(y,$,Math.min(1,le*3)),v.pos.lerpVectors(ee,o,Li(le)),le>=1)return G(),!1})}),v.obj.visible=!1,await u(1,1.5);let d=Math.atan2(s.x,s.z),f=new dt().setFromAxisAngle(new w(0,1,0),d),p=t.localToWorld(new w(0,3.05,-.9)).addScaledVector(s,.55),x=v.pos.y;Nt("bravo",.01),v.yaw=d,v.carregado={pos:p.clone().setY(p.y-3),quat:f.clone()},v.obj.visible=!0,v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(f),v.mixer.update(.05),v.obj.updateMatrixWorld(!0);let m=v.cabeca?v.cabeca.getWorldPosition(new w).y-v.obj.position.y:1.6,g=p.clone().setY(p.y-m+.04),M=g.clone().setY(g.y-.45);v.carregado={pos:M.clone(),quat:f.clone()};let A=v.planoEvento,E=t.userData.alcapao;E&&(No(),await new Promise(G=>{let ee=0;rt(y=>{ee+=y;let $=Math.min(1,ee/.22);if(E.rotation.z=-1.95*(1-Math.pow(1-$,3)),$>=1)return G(),!1})})),await c(.1),jE();let P=p.clone().setY(p.y+.22);v.balaoCanto=!0,v.planoEvento={cam:P.clone().addScaledVector(s,1.05).addScaledVector(n,.15).setY(P.y+.12),olha:P.clone().setY(P.y-.03),corte:!0},await new Promise(G=>{let ee=0;rt(y=>{ee+=y;let $=Li(Math.min(1,ee/.35));if(v.carregado={pos:M.clone().lerp(g,$),quat:f.clone()},$>=1)return G(),!1})}),await c(1.5);let C=o.clone().addScaledVector(s,2.1).addScaledVector(n,.8);C.y=x;let _=p.clone().lerp(C,.5);v.planoEvento={cam:_.clone().addScaledVector(n,9.5).addScaledVector(s,3.2).setY(x+3.1),olha:_.clone().addScaledVector(s,.3).setY(x+2.3),corte:!0};let T=p.clone();v.acts.saltando&&Nt("saltando",.15),await new Promise(G=>{let ee=0;rt(y=>{ee+=y;let $=Math.min(1,ee/.5),Q=g.clone().lerp(T,Li($));if(Q.y+=Math.sin($*Math.PI)*.35,v.carregado={pos:Q,quat:f.clone()},$>=1)return G(),!1})}),Nt("bravo",.25);let X=(G,ee)=>new Promise(y=>{let $=v.yaw,Q=0;rt(W=>{Q+=W;let le=Li(Math.min(1,Q/ee));if(v.yaw=js($,G,le),v.carregado={pos:T.clone(),quat:new dt().setFromAxisAngle(new w(0,1,0),v.yaw)},le>=1)return y(),!1})});await c(.1),await X(d+1,.3),await c(.25),await X(d-1,.4),await c(.25),await X(d,.2),await c(.1);let O=o,q=O.clone().addScaledVector(s,.3);q.y=x;{Nt("flutuar",.1),v.yaw=Math.atan2(s.x*1.7+n.x*.8,s.z*1.7+n.z*.8);let G=new dt().setFromAxisAngle(new w(0,1,0),v.yaw),ee=pe=>G.clone().multiply(new dt().setFromAxisAngle(new w(1,0,0),pe)),y=new w(0,.95,0),$=T.clone();$.y=T.y+.95;let Q=O.clone().addScaledVector(s,2.1).addScaledVector(n,.8);Q.y=x+.2;let W=.8;await new Promise(pe=>{let ge=0;rt(se=>{ge+=se;let he=Math.min(1,ge/W),me=$.clone().lerp(Q,he);me.y=$.y+(Q.y-$.y)*he*he+Math.sin(he*Math.PI)*.7;let we=ee(Math.min(Math.PI/2,.3+he*1.6));if(v.carregado={pos:me.clone().sub(y.clone().applyQuaternion(we)),quat:we},he>=1)return pe(),!1})}),t0(Q.clone().setY(x),18),ZE(1.4),v.balaoCanto=!1,No();let le=Q.clone(),D=Q.clone().addScaledVector(s,.45).addScaledVector(n,.2);await new Promise(pe=>{let ge=0;rt(se=>{ge+=se;let he=Math.min(1,ge/.3),me=le.clone().lerp(D,1-Math.pow(1-he,2)),we=ee(Math.PI/2);if(v.carregado={pos:me.clone().sub(y.clone().applyQuaternion(we)),quat:we},he>=1)return pe(),!1})}),v.pos.copy(D).setY(q.y);let ne=v.acts.levantando,ie=ee(Math.PI/2),I=D.clone().sub(y.clone().applyQuaternion(ie)),de=new dt().setFromAxisAngle(new w(0,1,0),v.yaw),te=v.pos.clone();ne&&(ne.timeScale=0,ne.time=0,Nt("levantando",.3)),await new Promise(pe=>{let ge=0;rt(se=>{ge+=se;let he=Li(Math.min(1,ge/.3));if(v.carregado={pos:I.clone().lerp(te,he),quat:ie.clone().slerp(de,he)},he>=1)return pe(),!1})}),v.carregado=null}if(l(0,.3),v.acts.levantando){v.acts.levantando.timeScale=2.3,v.mixer&&v.acts.levantando.getEffectiveWeight()<.9&&Nt("levantando",.25);let G=v.acts.levantando.getClip().duration/2.3;setTimeout(()=>{v.caminhao&&df()},900);let ee=v.acts.levantando,y=ee.getClip().duration;await new Promise($=>{let Q=0;rt(W=>{if(Q+=W,ee.time>=y-.3||Q>G*3)return $(),!1})})}else df();$e.remove(r||new Gt),v.caminhao&&(v.caminhao.patrao=null),v.yaw=Math.atan2(n.x,n.z),Nt("bravo",.4)}var KE=new w;function $E(){if(!v.ossosChao||!v.obj.visible)return;let i=v.chaoY!=null?v.chaoY:v.pos.y;if(v.obj.position.y>i+3)return;v.obj.updateMatrixWorld(!0);let e=0;for(let t of v.ossosChao){let n=t.o.getWorldPosition(KE).y;e=Math.max(e,i+t.f-n)}e>.002&&(v.obj.position.y+=e,v.obj.updateMatrixWorld(!0))}var yi=null;function n0(){let i=new ht,e=Gs(nc);i.add(e),e.traverse(o=>{o.isMesh&&(o.frustumCulled=!1,o.castShadow=!1)});let t=new Ms(e),n=t.clipAction(Uo[2]||Uo[0]);n.timeScale=2.1,n.play();let s=Uo[0]?t.clipAction(Uo[0]):null,r={};return e.traverse(o=>{o.isBone&&(r[o.name.replace(/_\d+$/,"").replace("Quadruped_Skeleton_","")]=o)}),i.userData={mixer:t,corre:n,parado:s,pescoco:[r.Spine5,r.Spine6,r.Chest1].filter(Boolean),lombo:r.Spine2||r.Spine1,chifrada:0},$e.add(i),i}function QE(i){let e=Dn[(eS(i.nome||"")>>>0)%Dn.length],t=ku(e),n=new ht;n.add(t.inner),$e.add(n);let s=t.acts.sentar,r=0;if(s){s.play();let f=1e9,p=null;t.inner.traverse(x=>{!p&&x.isBone&&/Pelvis|Hips|bip[_\s]?\d*_?\d*$/i.test(x.name)&&(p=x)});for(let x=0;x<s.getClip().duration;x+=.2){s.time=x,t.mixer.update(0),t.inner.updateMatrixWorld(!0);let m=p?p.getWorldPosition(new w).y:0;m<f&&(f=m,r=x)}s.time=r,s.paused=!0,t.acts.andar.stop()}t.mixer.update(0),t.inner.updateMatrixWorld(!0);let o={};t.inner.traverse(f=>{let p=f.isBone&&/bip[_\s]?([LR])[_\s]?(Thigh|Calf)/i.exec(f.name);p&&!o[p[1]+p[2]]&&(o[p[1]+p[2]]=f)});let a=null;t.inner.traverse(f=>{!a&&f.isBone&&/Pelvis/i.test(f.name)&&(a=f)});let l=o.LThigh?o.LThigh.getWorldPosition(new w).y:e.alt*.45,c=null;t.inner.traverse(f=>{!c&&/^bip[_\s]?Head\d*_\d+$/i.test(f.name)&&(c=f)}),c||t.inner.traverse(f=>{!c&&f.isBone&&/head/i.test(f.name)&&!/nub|top|end/i.test(f.name)&&(c=f)}),c&&c.scale.setScalar(.001);let u=d0(i.foto,i.nome);$e.add(u);let h=document.createElement("div");h.className="morador";let d=document.createElement("span");return d.textContent="@"+String(i.nome||i.arroba||"").slice(0,18),h.append(d),{holder:n,pe:t,ossos:Pf(t.inner),pernas:o,osCab:c,cab:u,rot:h,yQ:l,alt:e.alt,tchau:0}}function eS(i){let e=0;for(let t of String(i))e=e*31+t.charCodeAt(0)|0;return e}function bu(i,e,t=1){let n=new Yn(new Bn({map:ci(),color:11901558,transparent:!0,opacity:.6*t,depthWrite:!1}));n.position.copy(e),n.position.y+=.3+Math.random()*.5,n.position.x+=(Math.random()-.5)*1.2,n.position.z+=(Math.random()-.5)*1.2;let s=1+Math.random();n.scale.setScalar(s),$e.add(n),i.poeiras.push({m:n,t:0,s0:s,vida:2+Math.random()*1.2})}function tS(i){let e=new ht;e.position.copy(i);let t=new _e(new Ai(1.9,9,32,1,!0),new _t({color:16773572,transparent:!0,opacity:0,blending:zn,depthWrite:!1,side:Wt}));t.position.y=4.5,e.add(t);let n=new _e(new Ti(2,32),new _t({color:16773572,transparent:!0,opacity:0,blending:zn,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.2,e.add(n),$e.add(e);let s=1,r=0;return rt(o=>{if(r+=(s-r)*Math.min(1,o*6),t.material.opacity=.22*r,n.material.opacity=.35*r,s===0&&r<.02)return $e.remove(e),!1}),{some:()=>{s=0}}}function i0(){let i=yi;if(i){yi=null,v.musicaCena=null;for(let e of i.poeiras)$e.remove(e.m);for(let e of i.nuvens||[])$e.remove(e);i.touro&&$e.remove(i.touro),i.mont&&($e.remove(i.mont.holder),$e.remove(i.mont.cab),i.mont.rot.remove()),v.carregado=null,v.cenaLivre=!1,v.obj.visible=!0}}async function nS(i){let e=de=>new Promise(te=>{let pe=0;rt(ge=>{if(pe+=ge,pe>de)return te(),!1})}),{r:t}=yf(),n=new w(Math.sin(v.yaw),0,Math.cos(v.yaw)),s=new w(-t.z,0,t.x);n.dot(s)<0&&s.negate();let r=s;v.estado="evento",v.cenaLivre=!0,Nt("bravo",.4);let o=v.pos.clone(),a=yi={poeiras:[],nuvens:[],lento:1};v.planoEvento={cam:o.clone().addScaledVector(r,5.2).addScaledVector(t,.9).setY(o.y+1.9),olha:o.clone().addScaledVector(r,-6).setY(o.y+1.1),corte:!0};let l=a.touro=n0(),c=l.userData,u=o.clone().addScaledVector(r,-34);u.y=o.y-.16,l.position.copy(u),l.rotation.y=Math.atan2(r.x,r.z),l.visible=!1;let h=a.mont=QE(i);rt(de=>{if(yi!==a)return!1;if(c.pescocoBase&&c.pescoco.forEach((me,we)=>me.quaternion.copy(c.pescocoBase[we])),c.mixer.update(de*a.lento),h.pe.mixer.timeScale=a.lento,c.pescoco.length){c.pescocoBase=c.pescoco.map(we=>we.quaternion.clone());let me=c.chifrada;for(let we of c.pescoco)we.rotateX(me*.5)}l.updateMatrixWorld(!0);let te=c.lombo?c.lombo.getWorldPosition(new w):l.position.clone().setY(1.3);h.holder.position.set(te.x,te.y+.32-h.yQ,te.z),h.holder.rotation.y=l.rotation.y,h.holder.visible=l.visible,h.cab.visible=l.visible,h.pe.mixer.update(de),h.holder.updateMatrixWorld(!0);let pe=new w(Math.sin(l.rotation.y),0,Math.cos(l.rotation.y)),ge=new w(-pe.z,0,pe.x);for(let[me,we]of[["L",-1],["R",1]]){let Ie=h.pernas[me+"Thigh"],Ue=h.pernas[me+"Calf"];if(!Ie||!Ue)continue;let Fe=Ie.getWorldPosition(new w),Pe=Ue.getWorldPosition(new w),Le=Pe.clone().sub(Fe),He=ge.clone().multiplyScalar(we*Math.sign(ge.dot(Fe.clone().sub(h.holder.position))||we));sc(Ie,Le,Le.clone().normalize().addScaledVector(He,.8).normalize())}if(h.ossos){let me=performance.now()/1e3,we=Math.abs(Math.sin(me*7))*.05,Ie=h.ossos.Lupperarm.getWorldPosition(new w),Ue=h.ossos.Rupperarm.getWorldPosition(new w),Fe=Ie.clone().add(Ue).multiplyScalar(.5),Pe=Ie.clone().sub(Fe).setY(0).normalize(),Le=Ue.clone().sub(Fe).setY(0).normalize(),He=Fe.clone().addScaledVector(pe,.32);if(He.y-=.28-we,Ho([h.ossos.Lupperarm,h.ossos.Lforearm,h.ossos.Lhand],He.clone().addScaledVector(Pe,.1),Pe),h.tchau>0){let at=Ue.clone().addScaledVector(Le,.3+Math.sin(me*9)*.12);at.y+=.42,Ho([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],at,Le)}else Ho([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],He.clone().addScaledVector(Le,.1),Le)}h.osCab&&(h.osCab.getWorldPosition(h.cab.position),h.cab.position.y+=.1*h.alt/1.75);let se=h.cab.position.clone();se.y+=.3,se.project(on);let he=l.visible&&se.z<1&&Math.abs(se.x)<1.1&&Math.abs(se.y)<1.1;h.rot.style.display=he?"flex":"none",he&&(h.rot.style.transform=`translate(${Math.round((se.x*.5+.5)*Tn)}px, ${Math.round((-se.y*.5+.5)*Gn)}px) translate(-50%, -100%)`);for(let me=a.poeiras.length-1;me>=0;me--){let we=a.poeiras[me];we.t+=de*a.lento;let Ie=we.t/we.vida;we.m.scale.setScalar(we.s0*(1+Ie*3)),we.m.material.opacity=.6*(1-Ie),we.m.position.y+=de*.4,Ie>=1&&($e.remove(we.m),a.poeiras.splice(me,1))}});let d=(de,te,pe,ge)=>new Promise(se=>{let he=de.distanceTo(te),me=te.clone().sub(de).normalize();l.rotation.y=Math.atan2(me.x,me.z);let we=0,Ie=0;rt(Ue=>{if(yi!==a||(we=Math.min(he,we+pe*Ue*a.lento),l.position.copy(de).addScaledVector(me,we),Ie+=Ue,Ie>.06&&(Ie=0,bu(a,l.position,1)),ge&&ge(we/he),we>=he))return se(),!1})});v.musicaCena="tensao",Qt("passos",.5),Qt("passos",.5);let f=v.yaw,p=Math.atan2(-r.x+t.x*.6,-r.z+t.z*.6);rt(de=>{if(yi!==a||(v.yaw=js(v.yaw,p,Math.min(1,de*4)),Math.abs(v.yaw-p)<.02))return!1});let x=!0;(async()=>{for(;x&&yi===a;){for(let de=0;de<3;de++)bu(a,u,1.3);await e(.12)}})(),await e(2.6),Qt("passos",.7),await ii(i.resposta,i.audio),l.visible=!0,v.musicaCena="acao",Qt("touroBravo",1),Qt("passos",1);let m=o.clone().addScaledVector(r,-1.9);m.y=u.y;let g=u.clone().addScaledVector(r,5.5);setTimeout(()=>{x=!1},900);let M=v.planoEvento,A={cam:new w,olha:new w,corte:!0},E=!0;rt(()=>{if(!E||yi!==a)return!1;A.cam.copy(l.position).addScaledVector(r,4.2).addScaledVector(t,1.6),A.cam.y=l.position.y+1.9,A.olha.copy(h.cab.position),A.olha.y-=.35,A.corte=!0,v.planoEvento=A}),await d(u,g,7),c.parado&&(c.parado.reset().play(),c.parado.crossFadeFrom(c.corre,.3,!1));let P=tS(l.position);Qt("mugido",.9),await e(3),P.some(),E=!1,M.corte=!0,v.planoEvento=M;{let de=Math.atan2(r.x,r.z);rt(te=>{if(yi!==a||(v.yaw=js(v.yaw,de,Math.min(1,te*6)),Math.abs(v.yaw-de)<.02))return!1})}c.parado&&(c.corre.reset().play(),c.corre.crossFadeFrom(c.parado,.2,!1)),Qt("touroBravo",1),Qt("passos",1),setTimeout(()=>Qt("passos",1),1400),await d(g,m,11,de=>{c.chifrada=de>.9?-(de-.9)*10:0}),Qt("mugido",.8),No();let C=performance.now(),_=Qt("grito",1.1);Qt("subindo",.9);let T=0;rt(de=>{if(T+=de,c.chifrada=T<.18?-1+T/.18*2.2:Math.max(0,1.2-(T-.18)*3),T>.8)return c.chifrada=0,!1}),Nt(v.acts.debatendo?"debatendo":"flutuar",.1);let X=new w(0,.95,0),O=o.clone();O.y=o.y+.95,await new Promise(de=>{let te=0;rt(pe=>{te+=pe;let ge=O.clone().addScaledVector(r,te*2.2);ge.y+=te*13-te*te*1.5;let se=new dt().setFromAxisAngle(new w(0,1,0),v.yaw).multiply(new dt().setFromAxisAngle(new w(1,0,0),-te*5));if(v.carregado={pos:ge.sub(X.clone().applyQuaternion(se)),quat:se},te>1.3)return de(),!1})}),c.corre.timeScale=.9;let q=o.clone();q.y=380;let G=q.clone().addScaledVector(r,4.6).addScaledVector(t,.6);G.y-=.4,v.planoEvento={cam:G,olha:q.clone().setY(q.y+1.7),corte:!0};let ee=new Bn({map:ci(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1});for(let de=0;de<14;de++){let te=new Yn(ee);te.position.copy(q).addScaledVector(r,-18-Math.random()*14).addScaledVector(t,(Math.random()-.5)*40),te.position.y+=(Math.random()-.3)*30,te.scale.set(9+Math.random()*8,4+Math.random()*3,1),$e.add(te),a.nuvens.push(te)}let y=!0,$=0;rt(de=>{if(!y||yi!==a)return!1;$+=de;for(let ge of a.nuvens)ge.position.y-=de*7,ge.position.y<q.y-20&&(ge.position.y+=45);let te=new dt().setFromAxisAngle(new w(0,1,0),Math.atan2(-r.x,-r.z)+Math.sin($*1.3)*.5).multiply(new dt().setFromAxisAngle(new w(0,0,1),Math.sin($*2.1)*.35)),pe=q.clone();pe.y+=1+Math.sin($*2.5)*.15,v.carregado={pos:pe.sub(X.clone().applyQuaternion(te)),quat:te}}),await Promise.race([_,e(3.2)]),await e(.15),await ii(i.resposta2||"Pra que fazer isso?! Eu n\xE3o posso pegar atestado, sou pai de fam\xEDlia!",i.audio2),y=!1,Qt("caindo",1),await new Promise(de=>{let te=0;rt(pe=>{te+=pe;for(let he of a.nuvens)he.position.y+=pe*(8+te*14);let ge=new dt().setFromAxisAngle(new w(0,1,0),Math.atan2(-r.x,-r.z)).multiply(new dt().setFromAxisAngle(new w(1,0,0),Math.PI/2*Math.min(1,te))),se=q.clone();if(se.y+=1-te*te*3,v.carregado={pos:se.sub(X.clone().applyQuaternion(ge)),quat:ge},te>1.3)return de(),!1})});for(let de of a.nuvens)$e.remove(de);a.nuvens=[],v.planoEvento={cam:o.clone().addScaledVector(r,5.6).addScaledVector(t,.9).setY(o.y+2.1),olha:o.clone().addScaledVector(r,-2).setY(o.y+.7),corte:!0};let Q=o.clone().addScaledVector(r,-7).addScaledVector(t,-2.6);Q.y=u.y;let W=o.clone().addScaledVector(r,30).addScaledVector(t,-2.6);W.y=u.y,c.corre.timeScale=2.1,l.position.copy(Q),h.tchau=1,Qt("bizarro",.8),d(Q,W,6.5).then(()=>{yi===a&&(l.visible=!1)});let le=o.clone().addScaledVector(r,.6);le.y=o.y+.2;let D=Math.atan2(r.x,r.z),ne=new dt().setFromAxisAngle(new w(0,1,0),D).multiply(new dt().setFromAxisAngle(new w(1,0,0),Math.PI/2));Nt("flutuar",.1),await new Promise(de=>{let te=0;rt(pe=>{te+=pe;let ge=Math.min(1,te/.9),se=le.clone();if(se.y+=(1-ge*ge)*14,v.carregado={pos:se.sub(X.clone().applyQuaternion(ne)),quat:ne},ge>=1)return de(),!1})}),Dr("caindo",.1),Qt("impacto",1.2);for(let de=0;de<14;de++)bu(a,le,.9);v.yaw=D,v.pos.copy(le).setY(o.y);let ie={pos:le.clone().sub(X.clone().applyQuaternion(ne)),quat:ne.clone()};v.carregado=ie;let I=v.acts.flutuar;I&&(I.time=.35,I.timeScale=0),await e(.8),i.audio3&&(Jg(i.audio3),await e(2.2)),await e(.4);{let de=v.acts.levantando,te=new dt().setFromAxisAngle(new w(0,1,0),D),pe=v.pos.clone();de&&(de.timeScale=0,de.time=0,Nt("levantando",.5)),await new Promise(ge=>{let se=0;rt(he=>{se+=he;let me=Li(Math.min(1,se/.5));if(v.carregado={pos:ie.pos.clone().lerp(pe,me),quat:ie.quat.clone().slerp(te,me)},me>=1)return ge(),!1})}),v.carregado=null,I&&(I.timeScale=1)}if(v.acts.levantando){v.acts.levantando.timeScale=.75;let de=v.acts.levantando,te=de.getClip().duration;await new Promise(pe=>{let ge=0;rt(se=>{if(ge+=se,de.time>=te-.3||ge>16)return pe(),!1})})}else await e(2);Nt("bravo",.3),await e(.4),i.resposta3&&(Ni.textContent="",await ii(i.resposta3,i.audio4)),await e(.8),i0(),v.planoEvento=null,zu()}var Zs=50,wg=[16726876,16760878,3654655,8118346,11824127,16742959,16740039,3073732,16773194,4881407],s0=new sn(1,20,14),iS=(()=>{let i=new Ai(.16,.22,8);return i.rotateX(Math.PI),i.translate(0,-1.06,0),wr([s0.toNonIndexed(),i.toNonIndexed()])})(),qe={lista:[],malha:null,linhas:null,voo:!1,alvoN:0,nuvens:[]};qe.malha=new Hn(iS||s0,new ft({roughness:.22,metalness:.05,transparent:!0,opacity:.9,emissive:16777215,emissiveIntensity:.06}),Zs);qe.malha.instanceMatrix.setUsage(Fa);qe.malha.count=0;qe.malha.frustumCulled=!1;qe.malha.renderOrder=2;for(let i=0;i<Zs;i++)qe.malha.setColorAt(i,new Ve(16777215));$e.add(qe.malha);{let i=new $t;i.setAttribute("position",new tn(new Float32Array(Zs*2*3+6),3)),qe.linhas=new dr(i,new Bs({color:16052714,transparent:!0,opacity:.75})),qe.linhas.frustumCulled=!1,$e.add(qe.linhas)}var wf=()=>Vo||Jt.modoTeste,r0=i=>Math.max(.062,Math.min(.15,.15*Math.pow(8/(8+i),.35))),Zd=new Map;function sS(i){if(Zd.has(i))return Zd.get(i);let e=Math.PI*(3-Math.sqrt(5)),t=[];for(let n=0;n<i;n++){let s=(n+.5)/i,r=1-2*s,o=Math.sqrt(Math.max(0,1-r*r)),a=n*e,l=Math.cbrt(n*.618034%1*.85+.15);t.push(new w(Math.cos(a)*o*l,r*l*1.05,Math.sin(a)*o*l))}return Zd.set(i,t),t}function uf(i=!0){let e=new Ve(wg[(qe.lista.length*7+Math.floor(Math.random()*3))%wg.length]),t={cor:e,s:i?0:1,fase:Math.random()*6.28,rel:null,vel:new w,pos:new w};return qe.malha.setColorAt(qe.lista.length,e),qe.malha.instanceColor.needsUpdate=!0,qe.lista.push(t),i&&wf()&&lS(),t}function ic(i=!1){let e=qe.lista.pop();e&&(i&&(cS(e.pos,e.cor,r0(qe.lista.length+1)),wf()&&uS()),qe.malha.count=qe.lista.length)}var wu=null;function Tf(i,e){i=Math.max(0,Math.min(Zs,i|0)),qe.alvoN=i;try{Jt.modoTeste||(localStorage.setItem("tioBaloes",String(i)),localStorage.setItem("tioBaloesT",String(Date.now())))}catch{}if(qe.voo){Ya(i);return}if(clearTimeout(wu),!e){for(;qe.lista.length>i;)ic();for(;qe.lista.length<i;)uf(!1);Ya(i);return}for(;qe.lista.length>i;)ic();Ya(qe.lista.length);let t=()=>{if(!(qe.voo||qe.lista.length>=qe.alvoN)){if(!rS()){wu=setTimeout(t,200);return}uf(!0),Ya(qe.lista.length),wu=setTimeout(t,qe.alvoN-qe.lista.length>20?90:180)}};t()}var rS=()=>!qe.voo&&v.estado!=="evento"&&Pn.style.display!=="block",o0=()=>!qe.voo&&qe.lista.length<qe.alvoN;async function oS(){let i=performance.now();for(;o0()&&performance.now()-i<6e3;)await new Promise(e=>setTimeout(e,100))}function Ya(i){let e=document.getElementById("cont-baloes");e&&(e.textContent=`\u{1F388} ${i}/${Zs}`);let t=document.getElementById("barra-baloes");t&&(t.style.width=100*i/Zs+"%")}var Xs=new w,Tg=new w,Co=new w,Cr=new w,mu=new w,Io=new w,Ag=new w,Rg=new nt,Cg=new dt,Ig=new w,Pg=new qn,Jd=!1;function aS(i){if(Jt.jogo){qe.malha&&(qe.malha.visible=!1),qe.linhas&&(qe.linhas.visible=!1);return}let e=qe.lista.length,t=e>0&&v.obj&&v.obj.visible&&(qe.voo||v.estado!=="evento");if(qe.malha.visible=t,qe.linhas.visible=t,!t){for(let l of qe.lista)l.rel=null;Jd=!1;return}Cr.set(0,0,1).applyQuaternion(v.obj.quaternion),Cr.y=0,Cr.lengthSq()<1e-4&&Cr.set(0,0,1),Cr.normalize(),(v.peito||v.obj).getWorldPosition(Xs),Xs.addScaledVector(Cr,-.17),Jd&&i>0?(Co.subVectors(Xs,Tg).divideScalar(i),Co.y=0,Co.length()>6&&Co.setLength(6)):Co.set(0,0,0),Tg.copy(Xs),Jd=!0,mu.set(-1,0,0).applyQuaternion(on.quaternion),mu.y=0,mu.normalize();let n=r0(e),s=n*1.2*Math.cbrt(e)+n,r=qe.voo?0:.15+s*.2,o=performance.now()/1e3,a=qe.linhas.geometry.attributes.position.array;for(let l=0;l<e;l++){let c=qe.lista[l],u=sS(e)[l];c.s<1&&(c.s=Math.min(1,c.s+i*3.2));let h=c.s<1?1-Math.pow(1-c.s,3)*(1-.25*Math.sin(c.s*9)):1;Io.set(u.x*s,.75+s*1.05+u.y*s,u.z*s).addScaledVector(Cr,-.18).addScaledVector(mu,r).addScaledVector(Co,-.06),Io.x+=Math.sin(o*.9+c.fase)*n*.25,Io.y+=Math.sin(o*1.3+c.fase*1.7)*n*.2,Io.z+=Math.cos(o*.8+c.fase)*n*.25,c.rel||(c.rel=c.s<1?new w(0,0,0):Io.clone()),Ag.copy(Io).sub(c.rel).multiplyScalar(18*i),c.vel.add(Ag),c.vel.multiplyScalar(Math.exp(-i*5)),c.rel.addScaledVector(c.vel,i*3),c.pos.copy(Xs).add(c.rel),Pg.set(0,0,Math.sin(o+c.fase)*.1),Cg.setFromEuler(Pg),Ig.set(n*h,n*1.18*h,n*h),Rg.compose(c.pos,Cg,Ig),qe.malha.setMatrixAt(l,Rg);let d=l*6;a[d]=Xs.x,a[d+1]=Xs.y,a[d+2]=Xs.z,a[d+3]=c.pos.x,a[d+4]=c.pos.y-n*1.25*h,a[d+5]=c.pos.z}qe.malha.count=e,qe.malha.instanceMatrix.needsUpdate=!0,qe.linhas.geometry.setDrawRange(0,e*2),qe.linhas.geometry.attributes.position.needsUpdate=!0}function cS(i,e,t){let n=new _t({color:e,transparent:!0,opacity:1,side:Wt}),s=[],r=new fn(t*.35,t*.22);for(let a=0;a<7;a++){let l=new _e(r,n);l.position.copy(i),$e.add(l),s.push({m:l,v:new w((Math.random()-.5)*5,Math.random()*3,(Math.random()-.5)*5),w:Math.random()*12})}let o=0;rt(a=>{o+=a;for(let l of s)l.v.y-=9*a,l.m.position.addScaledVector(l.v,a),l.m.rotation.x+=l.w*a,l.m.rotation.y+=l.w*.7*a;if(n.opacity=Math.max(0,1-o/.6),o>.6){for(let l of s)$e.remove(l.m);return r.dispose(),n.dispose(),!1}})}function Af(){if(ke=ke||new(window.AudioContext||window.webkitAudioContext),ke.state!=="running")try{ke.resume()}catch{}return ke.state==="running"?ke:null}var Lg=0;function lS(){let i=Af();if(!i)return;let e=Math.max(i.currentTime,Lg);Lg=e+.05;try{let n=i.createBuffer(1,i.sampleRate*.42,i.sampleRate),s=n.getChannelData(0),r=0;for(let m=0;m<s.length;m++)r=r*.6+(Math.random()*2-1)*.4,s[m]=r;let o=i.createBufferSource();o.buffer=n;let a=i.createBiquadFilter();a.type="bandpass",a.Q.value=2.2;let l=380+Math.random()*120;a.frequency.setValueAtTime(l,e),a.frequency.exponentialRampToValueAtTime(l*3.6,e+.42);let c=i.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(.55,e+.08),c.gain.setValueAtTime(.55,e+.42*.7),c.gain.exponentialRampToValueAtTime(1e-4,e+.42),o.connect(a),a.connect(c),c.connect(ui()),o.start(e);let u=i.createOscillator();u.type="triangle";let h=e+.42*.78,d=700+Math.random()*300;u.frequency.setValueAtTime(d,h),u.frequency.linearRampToValueAtTime(d*1.5,h+.09);let f=i.createOscillator();f.frequency.value=38;let p=i.createGain();p.gain.value=60,f.connect(p),p.connect(u.frequency);let x=i.createGain();x.gain.setValueAtTime(1e-4,h),x.gain.exponentialRampToValueAtTime(.16,h+.02),x.gain.exponentialRampToValueAtTime(1e-4,h+.11),u.connect(x),x.connect(ui()),u.start(h),f.start(h),u.stop(h+.13),f.stop(h+.13)}catch{}}function uS(i=1){let e=Af();if(!e)return;let t=e.currentTime;try{let s=e.createBuffer(1,e.sampleRate*.09,e.sampleRate),r=s.getChannelData(0);for(let h=0;h<r.length;h++)r[h]=(Math.random()*2-1)*Math.pow(1-h/r.length,6);let o=e.createBufferSource();o.buffer=s,o.playbackRate.value=.85+Math.random()*.4;let a=e.createBiquadFilter();a.type="highpass",a.frequency.value=700;let l=e.createGain();l.gain.value=1.3*i,o.connect(a),a.connect(l),l.connect(ui()),o.start(t);let c=e.createOscillator();c.type="sine",c.frequency.setValueAtTime(260+Math.random()*80,t),c.frequency.exponentialRampToValueAtTime(70,t+.07);let u=e.createGain();u.gain.setValueAtTime(.9*i,t),u.gain.exponentialRampToValueAtTime(.001,t+.09),c.connect(u),u.connect(ui()),c.start(t),c.stop(t+.1)}catch{}}var en={el:null,v:0,alvo:0,vel:1};function ja(i,e=.8){en.el||(en.el=new Audio("sons/vento.mp3"),en.el.loop=!0,en.el.volume=0),en.alvo=wf()?i:0,en.vel=1/Math.max(.1,e),en.alvo>0&&en.el.paused&&en.el.play().catch(()=>{})}setInterval(()=>{if(!en.el)return;let i=en.alvo-en.v,e=.05*en.vel;en.v+=Math.abs(i)<e?i:Math.sign(i)*e,en.el.volume=Math.max(0,Math.min(1,en.v)),en.v<=.001&&en.alvo===0&&!en.el.paused&&en.el.pause()},50);async function hS(i){let e=Q=>new Promise(W=>{let le=0;rt(D=>{if(le+=D,le>Q)return W(),!1})});for(qe.voo=!0,clearTimeout(wu);qe.lista.length<Zs;)uf(!1);v.estado="evento",v.cenaLivre=!0,v.balaoCanto=!0,Nt("bravo",.3);let t=v.pos.clone(),n=new w(Math.sin(v.yaw),0,Math.cos(v.yaw)),s=new w(-n.z,0,n.x),r=new w(0,.95,0),o=(Q,W=0,le=0)=>new dt().setFromAxisAngle(new w(0,1,0),Q).multiply(new dt().setFromEuler(new qn(W,0,le))),a=v.yaw;v.planoEvento={cam:t.clone().addScaledVector(n,6).addScaledVector(s,1.2).setY(t.y+1.4),olha:t.clone().setY(t.y+2.4),corte:!0,ceu:!0},v.musicaCena="voo",ja(.7,1),await new Promise(Q=>{let W=0;rt(le=>{W+=le;let D=W>1.6?Math.max(0,Math.sin((W-1.6)*5))*Math.min(.18,(W-1.6)*.08):0,ne=o(a,0,Math.sin(W*6)*.04*Math.min(1,W));if(v.carregado={pos:t.clone().add(r).setY(t.y+r.y+D).sub(r.clone().applyQuaternion(ne)),quat:ne},W>4)return Q(),!1})}),Nt(v.acts.debatendo?"debatendo":"flutuar",.25),Qt("subindo",.9),ja(.35,2);let l=t.clone().add(r),c=yf(),u=t.clone().addScaledVector(n.dot(c.f)>=0?c.f:c.f.clone().negate(),7.5).addScaledVector(c.r,-1.8);Ru(u);let h=new Bn({map:ci(),color:16777215,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}),d=qe.nuvens=[],f=l.clone().addScaledVector(n,2).setY(l.y+25);for(let Q=0;Q<16;Q++){let W=new Yn(h);W.position.copy(f).addScaledVector(n,(Math.random()-.3)*60).addScaledVector(s,(Math.random()-.5)*60),W.position.y+=6+Math.random()*14,W.scale.set(9+Math.random()*8,4+Math.random()*3,1),$e.add(W),d.push(W)}let p=l.clone(),x=a;await new Promise(Q=>{let W=0;rt(le=>{W+=le;let D=Math.min(1,W/3.8);p=l.clone(),p.y+=D*D*25,p.addScaledVector(n,D*D*2);let ne=o(x,0,Math.sin(W*4)*.12);if(v.carregado={pos:p.clone().sub(r.clone().applyQuaternion(ne)),quat:ne},v.planoEvento={cam:u.clone().setY(t.y+1.4+D*D*21),olha:p.clone().setY(p.y+1.2),corte:!0},D>=1)return Q(),!1})});let m=p.clone(),g=!0,M=0,A=p.clone(),E=null,P=Q=>{let W=m.clone().addScaledVector(n,Q*2.4).addScaledVector(s,Math.sin(Q*.45)*7);return W.y+=Math.min(1,Q/4)*4+Math.sin(Q*.9)*.8,W};rt(Q=>{if(!g)return!1;M+=Q;let W=P(M),le=P(M+.2),D=le.clone().sub(W);D.y=0,D.normalize(),A.copy(W);let ne=s.clone().multiplyScalar(Math.cos(M*.45)>=0?-1:1),ie=W.clone().addScaledVector(D,4.8).addScaledVector(ne,1.4);ie.y+=.55,E=E?E.lerp(ie,Math.min(1,Q*3)):ie.clone();let I=E.clone().sub(W);x=js(x,Math.atan2(I.x,I.z),Math.min(1,Q*4));let de=o(x,Math.sin(M*2.2)*.1,Math.sin(M*3.1)*.18);v.carregado={pos:W.clone().sub(r.clone().applyQuaternion(de)),quat:de},v.planoEvento={cam:E.clone(),olha:W.clone().setY(W.y+.75),corte:!0,ceu:!0}}),await e(.6),await ii(i.resposta||"Me desce daqui, pessoal! Pra que tanto bal\xE3o?!",i.audio),await e(.4);let C=.2;for(;qe.lista.length>1;)ic(!0),await e(C),C=Math.max(.035,C*.93);await e(.35),g=!1;let _=A.clone(),T=o(x);v.carregado={pos:_.clone().sub(r.clone().applyQuaternion(T)),quat:T};let X=new w(Math.sin(x),0,Math.cos(x));v.planoEvento={cam:_.clone().addScaledVector(X,2.4).setY(_.y+.75),olha:_.clone().setY(_.y+.65),corte:!0,ceu:!0},await e(.5),ic(!0),v.musicaCena="silencio",ja(.08,.3),Nt(v.acts.flutuar?"flutuar":"bravo",.25);let O=!0;rt(Q=>{if(!O)return!1;let W=performance.now()/1e3,le=_.clone();le.y+=Math.sin(W*2.2)*.06;let D=o(x,0,Math.sin(W*1.7)*.05);v.carregado={pos:le.sub(r.clone().applyQuaternion(D)),quat:D}}),await e(1),await ii(i.ultimas||"Ferrou.",i.audioUltimas),await e(.35),O=!1,ja(0,.2),Qt("grito",1.1),Qt("caindo",1),Nt(v.acts.debatendo?"debatendo":"flutuar",.1),await new Promise(Q=>{let W=0;rt(le=>{W+=le;for(let ie of d)ie.position.y+=le*(8+W*16);let D=o(x,Math.PI/2*Math.min(1,W*1.2)),ne=_.clone();if(ne.y-=W*W*7,v.carregado={pos:ne.sub(r.clone().applyQuaternion(D)),quat:D},v.planoEvento={cam:_.clone().addScaledVector(X,2.6).setY(_.y+1.2),olha:_.clone().setY(_.y-W*W*6),corte:!0,ceu:!0},W>1.1)return Q(),!1})});for(let Q of d)$e.remove(Q);h.dispose();let q=t.clone().addScaledVector(n,.6);q.y=t.y+.2;let G=Math.atan2(n.x,n.z),ee=o(G,Math.PI/2);v.planoEvento={cam:t.clone().addScaledVector(n,5.6).addScaledVector(s,.9).setY(t.y+2.1),olha:t.clone().addScaledVector(n,-2).setY(t.y+.7),corte:!0,ceu:!0},Nt("flutuar",.1),await new Promise(Q=>{let W=0;rt(le=>{W+=le;let D=Math.min(1,W/.8),ne=q.clone();if(ne.y+=(1-D*D)*14,v.carregado={pos:ne.sub(r.clone().applyQuaternion(ee)),quat:ee},D>=1)return Q(),!1})}),Dr("caindo",.1),Qt("impacto",1.2),t0(q.clone().setY(t.y),22),v.yaw=G,v.pos.copy(q).setY(t.y);let y={pos:q.clone().sub(r.clone().applyQuaternion(ee)),quat:ee.clone()};v.carregado=y;let $=v.acts.flutuar;$&&($.time=.35,$.timeScale=0),await e(.9),i.audio3&&(Jg(i.audio3),await e(2.2)),await e(.3);{let Q=v.acts.levantando,W=o(G),le=v.pos.clone();Q&&(Q.timeScale=0,Q.time=0,Nt("levantando",.5)),await new Promise(D=>{let ne=0;rt(ie=>{ne+=ie;let I=Li(Math.min(1,ne/.5));if(v.carregado={pos:y.pos.clone().lerp(le,I),quat:y.quat.clone().slerp(W,I)},I>=1)return D(),!1})}),v.carregado=null,$&&($.timeScale=1)}if(v.acts.levantando){v.acts.levantando.timeScale=.8;let Q=v.acts.levantando,W=Q.getClip().duration;await new Promise(le=>{let D=0;rt(ne=>{if(D+=ne,Q.time>=W-.3||D>14)return le(),!1})})}else await e(2);Nt("bravo",.3),v.balaoCanto=!1,await e(.4),i.resposta2&&(Ni.textContent="",await ii(i.resposta2,i.audio2)),await e(.6),Rf()}function Rf(){for(ja(0,.3),(v.musicaCena==="voo"||v.musicaCena==="silencio")&&(v.musicaCena=null);qe.lista.length;)ic();for(let e of qe.nuvens||[])$e.remove(e);qe.nuvens=[],qe.voo=!1,qe.alvoN=0,Ya(0);try{Jt.modoTeste||localStorage.setItem("tioBaloes","0")}catch{}v.carregado=null,v.cenaLivre=!1,v.balaoCanto=!1,v.obj.visible=!0;let i=v.acts.flutuar;i&&(i.timeScale=1),window.__sock&&window.__sock.connected&&window.__sock.emit("vooFim"),zu()}var kn=null,Qa=!1;function a0(i,e){v.obj.updateMatrixWorld(!0);let t=new w(0,0,1).transformDirection(v.obj.matrixWorld);t.y=0,t.normalize();let n=new w(-t.z,0,t.x),s=e-i.y,r=Math.max(.1,s*.5),o=new ft({color:16110187,roughness:.65}),a=[],l=(c,u,h)=>{let d=new _e(new sn(c,18,14),o);return d.position.copy(u),h&&d.scale.copy(h),d.lookAt(u.clone().add(t)),$e.add(d),a.push(d),d};l(r*1.02,new w(i.x,e-r*.45,i.z).addScaledVector(t,-r*.8),new w(1.2,.9,1)),l(r*1,new w(i.x,i.y-r*.3,i.z).addScaledVector(t,-r*1.25),new w(1.25,1.8,.6));for(let c of[-1,1])l(r*.42,new w(i.x,i.y-r*.05,i.z).addScaledVector(n,c*r*1.2).addScaledVector(t,-r*.6),new w(1,2,1));l(r*.42,new w(i.x,e+r*.02,i.z).addScaledVector(t,r*.1),new w(1.7,.45,.6));for(let c of a)v.cabeca.attach(c);return a}function dS(){if(!kn)return;let i=kn.pecas.filter(n=>n.userData.peruca);for(let n of i)n.parent&&n.parent.remove(n),n.geometry.dispose();v.obj.updateMatrixWorld(!0);let e=v.cabeca.getWorldPosition(new w),t=a0(e,e.y+kn.alturaCabeca);for(let n of t)n.userData.peruca=!0,n.visible=!1;kn.pecas=kn.pecas.filter(n=>!n.userData.peruca).concat(t)}function Cf(){if(kn)return kn;let i=v.malhas[0];if(!i||!i.material.map)return null;let e=i.material.map.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let g=0;g<r.length;g+=4){let M=r[g],A=r[g+1],E=r[g+2];if(E>M+18&&E>=A+6){let P=Math.min(1.25,Math.max(.35,(M+A+E)/3/70));r[g]=Math.min(255,245*P),r[g+1]=Math.min(255,75*P),r[g+2]=Math.min(255,165*P)}}n.putImageData(s,0,0);let o=new vn(t);o.colorSpace=i.material.map.colorSpace,o.flipY=i.material.map.flipY,o.needsUpdate=!0,v.obj.updateMatrixWorld(!0);let a=null;v.obj.traverse(g=>{!a&&g.isBone&&/Hips$/.test(g.name)&&(a=g)});let l=v.cabeca.getWorldPosition(new w),c=a.getWorldPosition(new w),u=new w,h=l.y+.2,d=.2;for(let g of v.malhas){let M=g.geometry.attributes.position;for(let A=0;A<M.count;A+=3){u.fromBufferAttribute(M,A),g.applyBoneTransform(A,u),u.applyMatrix4(g.matrixWorld),Math.hypot(u.x-l.x,u.z-l.z)<.13&&u.y>l.y&&(h=Math.max(h,u.y));let P=Math.hypot(u.x-c.x,u.z-c.z);Math.abs(u.y-(c.y+.02))<.05&&P<.3&&(d=Math.max(d,P))}}let f=a0(l,h),p={rt:d*1.08,rb:d*1.9,h:.58,rad:28,seg:6},x=new _e(new Ot(p.rt,p.rb,p.h,p.rad,p.seg,!0),new ft({color:16732067,roughness:.45,metalness:.15,side:Wt}));x.position.copy(c),x.position.y-=.22,$e.add(x),a.attach(x),x.userData.sr=p;let m=g=>{let M=null;return v.obj.traverse(A=>{!M&&A.isBone&&g.test(A.name)&&(M=A)}),M};x.userData.pernas=[m(/LeftLeg$/),m(/LeftFoot$/),m(/RightLeg$/),m(/RightFoot$/)].filter(Boolean),rt(()=>{x.visible&&pS(x)});for(let g of f)g.userData.peruca=!0;kn={rosa:o,azul:i.material.map,pecas:[...f,x],alturaCabeca:h-l.y};for(let g of kn.pecas)g.visible=!1;return kn}var fS=new w;function pS(i){let{rt:e,rb:t,h:n,rad:s,seg:r}=i.userData.sr,o=i.geometry.attributes.position;i.updateMatrixWorld(!0);let a=i.userData.pernas.map(u=>i.worldToLocal(u.getWorldPosition(fS.clone()))),l=Math.hypot(n,t-e),c=Math.atan2(t-e,n);for(let u=0;u<=s;u++){let h=u/s*Math.PI*2,d=Math.sin(h),f=Math.cos(h),p=c;for(let x of a){let m=Math.hypot(x.x,x.z);if(m<1e-4)continue;let g=(x.x*d+x.z*f)/m,M=Math.min(1,Math.max(0,(g-.55)/.35));if(M<=0)continue;let A=m-e,E=n/2-x.y;if(E<-.05||Math.hypot(A,E)>l*1.35)continue;let P=Math.atan2(A,Math.max(E,.01))+.22;P>c&&(p=Math.max(p,c+(Math.min(P,2.2)-c)*M))}for(let x=0;x<=r;x++){let m=x/r,g=x*(s+1)+u,M=e+Math.sin(p)*l*m;o.setXYZ(g,M*d,n/2-Math.cos(p)*l*m,M*f)}}o.needsUpdate=!0,i.geometry.computeVertexNormals()}var gu=null;function Du(i,e){if(!gu){let t=new ht,n=new _e(new Ot(.18,1.25,7,32,1,!0),new _t({color:16774084,transparent:!0,opacity:0,blending:zn,depthWrite:!1,side:Wt,fog:!1}));n.position.y=3.5,t.add(n);let s=new _e(new Ti(1.25,32),new _t({color:16774084,transparent:!0,opacity:0,blending:zn,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.03,t.add(s);let r=new gr(16773580,0,12,.32,.45,1);r.position.set(0,7,0),t.add(r),t.add(r.target),$e.add(t),gu={g:t,cone:n,chao:s,luz:r,k:0,alvo:0},rt(o=>{let a=gu;a.k+=(a.alvo-a.k)*Math.min(1,o*6),a.cone.material.opacity=.28*a.k,a.chao.material.opacity=.35*a.k,a.luz.intensity=60*a.k,a.g.visible=a.k>.01,Nn.toneMappingExposure=1.12-.5*a.k,v.obj&&a.g.position.set(v.pos.x,v.pos.y-.16,v.pos.z)})}gu.alvo=i?1:0}function hf(i){let e=Cf();if(e){for(let t of v.malhas)t.material.map=i?e.rosa:e.azul,t.material.needsUpdate=!0;for(let t of e.pecas)t.visible=i}}function mS(){Qa=!1;try{hf(!1),Du(!1)}catch{}Dr("survive",.3),Dr("surviveIntro",.3)}async function gS(i){let e=m=>new Promise(g=>{let M=0;rt(A=>{if(M+=A,M>m)return g(),!1})}),t=(m,g,M)=>new Promise(A=>{let E=0;rt(P=>{E+=P;let C=Math.min(1,E/M);if(v.yaw=m+(g-m)*Li(C),C>=1)return A(),!1})});v.estado="evento",v.cenaLivre=!0,Nt("bravo",.3);let n=v.yaw,s=new w(Math.sin(n),0,Math.cos(n)),r=v.pos.clone();v.planoEvento={cam:r.clone().addScaledVector(s,4.3).setY(r.y+1.6),olha:r.clone().setY(r.y+1.15),corte:!0},Cf(),Nt("bravo",.01),v.mixer.update(.5),dS(),Qa=!0;let o=performance.now(),a=Qt("survive",1.1);for(await t(n,n+Math.PI,.6),hf(!0);performance.now()-o<5100;)await e(.05);Du(!0,r),await t(n+Math.PI,n+Math.PI*2,.6),v.yaw=n;let l=["cancan","silly","salsa","maraschino","salsa2"].filter(m=>v.acts[m]);for(let m=l.length-1;m>0;m--){let g=Math.floor(Math.random()*(m+1));[l[m],l[g]]=[l[g],l[m]]}l.length||l.push("danca1","danca2");let c=m=>{let g=Cu.survive;g&&g.g.gain.setTargetAtTime(g.base/1.1*m,ke.currentTime,.15)};c(.85);let u=o+24e3,h=0,d=()=>{Nt(l[h++%l.length],.35)};d();let f=performance.now()+4200,p=!0;rt(()=>{if(!Qa||!p)return!1;performance.now()>f&&(d(),f=performance.now()+4200)}),await e(.5),c(.45),await ii(i.resposta,i.audio),c(.85),await e(1.2),i.resposta2&&(Ni.textContent="",c(.45),await ii(i.resposta2,i.audio2),c(.85)),c(1.1);let x=Math.max(u+4e3,performance.now()+6e3);for(;performance.now()<x;)await e(.1);p=!1,await e(.3),Nt("bravo",.3),await t(n,n+Math.PI,.5),hf(!1),Du(!1),await t(n+Math.PI,n+Math.PI*2,.5),v.yaw=n,Dr("survive",1),Qa=!1,Nt("bravo",.3),i.resposta3&&(Ni.textContent="",await e(.6),await ii(i.resposta3,i.audio4)),v.cenaLivre=!1,v.planoEvento=null,zu()}var Kd=["sons/trilha2.mp3","sons/trilha1.mp3"],$d=Math.max(0,Math.min(1,parseFloat(Di.get("musica")??"0.35"))),Zt={el:null,i:Math.random()<.5?0:1,vol:0,tocando:!1};function c0(){Zt.el||(Zt.el=new Audio,Zt.el.preload="auto",Zt.el.onended=()=>{Zt.i=(Zt.i+1)%Kd.length,Zt.el.src=Kd[Zt.i],Zt.el.play().catch(()=>{Zt.tocando=!1})},Zt.el.src=Kd[Zt.i],Zt.el.volume=0),Zt.el.play().then(()=>{Zt.tocando=!0}).catch(()=>{Zt.tocando=!1})}setInterval(()=>{if($d<=0)return;let i=rc&&Vo;if(i&&!Zt.tocando&&c0(),!Zt.el)return;let e=!i||Qa||v.musicaCena?0:v.falando||window.__gritando>performance.now()?$d*(Jt.jogo?.2:.4):$d;Zt.vol+=(e-Zt.vol)*.25,Zt.el.volume=Math.max(0,Math.min(1,Zt.vol)),v.musicaCena&&v.estado!=="evento"&&!window.__cenaJogo?(Zt.foraCena=(Zt.foraCena||0)+1)>30&&(v.musicaCena=null,Zt.foraCena=0):Zt.foraCena=0;for(let t of l0){let n=i&&v.musicaCena===t.nome;if(n&&!t.ligada&&(t.ligada=!0,t.el||(t.el=new Audio(t.url),t.el.loop=!0,t.el.volume=0),t.doComeco&&(t.el.currentTime=0),t.el.play().catch(()=>{})),!n&&t.ligada&&(t.ligada=!1),!t.el)continue;let s=n?v.falando?t.vol*t.naFala:t.vol:0;t.v+=(s-t.v)*.2,t.el.volume=Math.max(0,Math.min(1,t.v)),!n&&t.v<.01&&!t.el.paused&&t.el.pause()}},100);var l0=[{nome:"patrao",url:"sons/patrao_musica.mp3",vol:.85,naFala:.65,doComeco:!1,v:0},{nome:"tensao",url:"sons/tensao.mp3",vol:.55,naFala:.7,doComeco:!0,v:0},{nome:"cafe",url:"sons/cafe.mp3",vol:.9,naFala:.55,doComeco:!0,v:0},{nome:"acao",url:"sons/acao_touro.mp3",vol:.3,naFala:.6,doComeco:!0,v:0},{nome:"voo",url:"sons/balao_magico.mp3",vol:.55,naFala:.5,doComeco:!0,v:0}];setTimeout(()=>{let i=l0.find(e=>e.nome==="voo");i.el||(i.el=new Audio(i.url),i.el.preload="auto",i.el.loop=!0,i.el.volume=0,i.el.load()),en.el||(en.el=new Audio("sons/vento.mp3"),en.el.loop=!0,en.el.volume=0,en.el.preload="auto",en.el.load())},8e3);document.addEventListener("pointerdown",()=>{!Zt.tocando&&Zt.el&&c0()});function df(){let i=v.caminhao;if(!i)return;v.caminhao=null;let{cam:e,f:t}=i,n=0,s=0;rt(r=>{n+=r,s=Math.min(12,s+r*4.5),e.position.addScaledVector(t,s*r);for(let o of e.userData.rodas)o.rotation.x+=s*r/.48;if(n>7){$e.remove(e);for(let[o,a,l,c]of Bu)As.set(o,a,l,c);return As.commit(),!1}})}var Dg=null,Kt=[],Lr=[],qa=null;function xS(){(!qa||Math.hypot(v.pos.x-qa.x,v.pos.z-qa.z)>.25)&&(qa={x:v.pos.x,z:v.pos.z},Lr.unshift(qa),Lr.length>160&&Lr.pop())}function u0(i){let e=Math.hypot(v.pos.x-(Lr[0]?.x??v.pos.x),v.pos.z-(Lr[0]?.z??v.pos.z)),t={x:v.pos.x,z:v.pos.z};for(let s=0;s<Lr.length;s++){let r=Lr[s],o=Math.hypot(r.x-t.x,r.z-t.z);if(e+o>=i&&o>0){let a=(i-e)/o;return{x:t.x+(r.x-t.x)*a,z:t.z+(r.z-t.z)*a,dx:(t.x-r.x)/o,dz:(t.z-r.z)/o}}e+=o,t=r}let n=v.yaw;return{x:v.pos.x-Math.sin(n)*i,z:v.pos.z-Math.cos(n)*i,dx:Math.sin(n),dz:Math.cos(n)}}function _S(i){let e=0;for(let t of i)e=e*31+t.charCodeAt(0)>>>0;return e}function h0(i){if(!Dn||!Dn.length)return null;let e=_S(i.nome),t=new Set(Kt.map(m=>m.k)),n=(e+(i.troca||0))%Dn.length;for(let m=0;m<Dn.length&&t.has(n);m++)n=(n+1)%Dn.length;let s=Dn[n],r=ku(s),o=new ht;o.add(r.inner);let a=new _e(new Ti(.42,16),new _t({map:ci(),color:0,transparent:!0,opacity:.35,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.18,o.add(a);let l=gf(.44*s.alt/1.75);l.position.set(0,.22*s.alt/1.75,-.12),l.visible=!1,o.add(l),$e.add(o);let c=document.createElement("div");c.className="morador";let u=document.createElement("img");u.alt="",u.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>");let h=document.createElement("span");h.textContent="@"+(i.arroba||i.nome).slice(0,18),u.onerror=()=>{u.onerror=null,u.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>")},c.append(h),document.getElementById("palco").appendChild(c);let d=d0(i.foto,i.nome);$e.add(d);let f=null;r.inner.traverse(m=>{!f&&/^bip[_\s]?Head\d*_\d+$/i.test(m.name)&&(f=m)}),f||r.inner.traverse(m=>{!f&&m.isBone&&/head/i.test(m.name)&&!/nub|top|end/i.test(m.name)&&(f=m)}),f&&f.scale.setScalar(.001);let p=document.createElement("div");p.className="fala-morador",document.getElementById("palco").appendChild(p);let x=u0(8+Kt.length*1.2);return{nome:i.nome,foto:i.foto||"",arroba:i.arroba||"",troca:i.troca||0,ossos:Pf(r.inner),palma:0,k:n,obj:o,mixer:r.mixer,acts:r.acts,act:r.acts.andar,vel:(v.passo||1.5)*s.alt/1.78,pos:new w(x.x,.16,x.z),yaw:Math.atan2(x.dx,x.dz),rotulo:c,cab:d,osCab:f,fala:p,caixote:l,alt:s.alt,estado:"andar",resto:0}}function If(i,e){let t=Kt.find(o=>o.nome===i);if(!t||t.estado==="acao")return;let n=e==="danca"?"danca1":e,s=t.acts[n],r=Ou[e];if(!(!s||!r)){t.estado="acao",t.resto=r.dur,t.acaoAtual=e;for(let[o,a]of Object.entries(t.acts))o!==n&&a.isRunning()&&a.fadeOut(.35);s.reset().setEffectiveWeight(1).fadeIn(.35).play(),s.timeScale=1,t.caixote.visible=e==="sentar"}}function Nu(i,e){let t=Kt.find(n=>n.nome===i);!t||!e||(t.fala.textContent=e.length>70?e.slice(0,68)+"\u2026":e,t.fala.classList.add("mostra"),t.falaAte=performance.now()+Math.max(5e3,e.length*90))}function Gu(i,e){let t=Kt.findIndex(r=>r.nome===i);if(t<0||!Dn)return;let n=Kt[t],s=h0({nome:i,foto:n.foto,arroba:n.arroba,troca:e??n.troca+1});s&&(s.pos.copy(n.pos),s.yaw=n.yaw,n.falaAte&&(s.fala.textContent=n.fala.textContent,s.falaAte=n.falaAte),Kt[t]=s,f0(n))}function d0(i,e){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=new vn(t);s.colorSpace=Pt;let r=a=>{if(n.clearRect(0,0,256,256),n.fillStyle="#1b1b1b",n.beginPath(),n.arc(128,128,127,0,Math.PI*2),n.fill(),n.fillStyle="#f97316",n.beginPath(),n.arc(128,128,120,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(128,128,106,0,Math.PI*2),n.clip(),a){let l=Math.min(a.width,a.height);n.drawImage(a,(a.width-l)/2,(a.height-l)/2,l,l,22,22,212,212)}else n.fillStyle="#0f5132",n.fillRect(0,0,256,256),n.fillStyle="#fff",n.font="bold 120px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((e||"?")[0].toUpperCase(),128,136);n.restore(),s.needsUpdate=!0};if(r(null),i){let a=new Image;a.crossOrigin="anonymous",a.onload=()=>r(a),a.src=/^https?:/.test(i)?"foto?u="+encodeURIComponent(i):i}let o=new Yn(new Bn({map:s,alphaTest:.5,depthTest:!0,depthWrite:!0}));return o.scale.set(.44,.44,1),o.renderOrder=1,o}function f0(i){$e.remove(i.obj),i.rotulo.classList.add("sai"),setTimeout(()=>i.rotulo.remove(),600),i.fala.remove(),$e.remove(i.cab),i.cab.material.map.dispose(),i.cab.material.dispose(),i.obj.traverse(e=>{e.isMesh&&(e.material.map?.dispose(),e.material.dispose())})}var Tu=null;function ko(i){if(!Dn){Tu=i;return}let e=new Set(i.map(t=>t.nome));for(let t=Kt.length-1;t>=0;t--)e.has(Kt[t].nome)||(f0(Kt[t]),Kt.splice(t,1));for(let t of i){let n=Kt.find(s=>s.nome===t.nome);n&&(t.troca||0)!==n.troca&&Gu(t.nome,t.troca||0)}for(let t of i)if(!Kt.some(n=>n.nome===t.nome)){let n=h0(t);n&&Kt.push(n)}Kt.sort((t,n)=>i.findIndex(s=>s.nome===t.nome)-i.findIndex(s=>s.nome===n.nome))}var Pi=new w,Uu=!1;function yS(i,e){let t=[-.85,.85,-1.7,1.7,0],n=[-.425,.425,-1.275,1.275];return i<5?[2.1,t[i]]:i<9?[3.15,n[i-5]]:[4.2,0]}function Pf(i){let e={};return i.traverse(t=>{let n=t.isBone&&/bip_?([LR])_?(UpperArm|Forearm|Hand)/i.exec(t.name);n&&!e[n[1].toUpperCase()+n[2].toLowerCase()]&&(e[n[1].toUpperCase()+n[2].toLowerCase()]=t)}),e.Lupperarm&&e.Lforearm&&e.Lhand&&e.Rupperarm&&e.Rforearm&&e.Rhand?e:null}var it={S:new w,E:new w,H:new w,T:new w,E2:new w,C:new w,q:new dt,qw:new dt,qp:new dt,a:new w,b:new w,d:new w,p:new w};function sc(i,e,t){it.a.copy(e).normalize(),it.b.copy(t).normalize(),it.q.setFromUnitVectors(it.a,it.b),i.getWorldQuaternion(it.qw),it.qw.premultiply(it.q),i.parent.getWorldQuaternion(it.qp),i.quaternion.copy(it.qp.invert().multiply(it.qw)),i.updateMatrixWorld(!0)}function Ho([i,e,t],n,s){if(!i||!e||!t)return;let r=i.getWorldPosition(new w),o=e.getWorldPosition(new w),a=t.getWorldPosition(new w),l=r.distanceTo(o),c=o.distanceTo(a),u=n.clone().sub(r),h=Math.min(u.length(),(l+c)*.995);u.normalize();let d=(l*l-c*c+h*h)/(2*h),f=Math.sqrt(Math.max(0,l*l-d*d)),p=new w(0,-1,0).addScaledVector(s,.7);p.addScaledVector(u,-p.dot(u)).normalize();let x=r.clone().addScaledVector(u,d).addScaledVector(p,f);sc(i,o.clone().sub(r),x.clone().sub(r)),e.getWorldPosition(o),t.getWorldPosition(a),sc(e,a.clone().sub(o),r.clone().addScaledVector(u,h).sub(o))}function vS(i,e,t){let n=i.ossos,s=i.alt/1.75,r=new w(Math.sin(i.yaw),0,Math.cos(i.yaw)),o=n.Lupperarm.getWorldPosition(new w),a=n.Rupperarm.getWorldPosition(new w);it.C.copy(o).add(a).multiplyScalar(.5);let l=.5+.5*Math.sin(t*Math.PI*2*2.3);for(let c of["L","R"]){let u=n[c+"upperarm"],h=n[c+"forearm"],d=n[c+"hand"];u.getWorldPosition(it.S),h.getWorldPosition(it.E),d.getWorldPosition(it.H);let f=it.S.distanceTo(it.E),p=it.E.distanceTo(it.H),x=it.d.copy(it.S).sub(it.C);x.y=0,x.normalize(),it.T.copy(it.C).addScaledVector(r,.3*s).addScaledVector(x,(.035+.13*l)*s),it.T.y-=.1*s,it.T.lerpVectors(it.H,it.T,e);let m=it.a.copy(it.T).sub(it.S),g=Math.min(m.length(),(f+p)*.995);m.normalize();let M=(f*f-p*p+g*g)/(2*g),A=Math.sqrt(Math.max(0,f*f-M*M));it.p.set(0,-1,0).addScaledVector(x,.6),it.p.addScaledVector(m,-it.p.dot(m)).normalize(),it.E2.copy(it.S).addScaledVector(m,M).addScaledVector(it.p,A),it.E2.lerpVectors(it.E,it.E2,e),sc(u,it.b.copy(it.E).sub(it.S),it.d.copy(it.E2).sub(it.S)),h.getWorldPosition(it.E),d.getWorldPosition(it.H),sc(h,it.b.copy(it.H).sub(it.E),it.d.copy(it.T).sub(it.E))}}var Po=null;function MS(i){if(v.obj){let l=v.pos.clone();l.y+=.1,l.project(on);let c=v.pos.clone();c.y+=1.95,c.project(on);let u=v.pos.distanceTo(on.position),h=.42/Math.max(.5,u)/Math.tan(on.fov*Math.PI/360)*Gn/2,d=(l.x*.5+.5)*Tn;Po={x0:d-h,x1:d+h,y0:(-c.y*.5+.5)*Gn,y1:(-l.y*.5+.5)*Gn}}if(Tu&&Dn){let l=Tu;Tu=null,ko(l)}let e=Kt.length;if(!e)return;let t=v.estado!=="andar";for(let l=0;l<e;l++){let c=Kt[e-1-l],[u,h]=yS(l,e),d=u0(u),f=d.dz,p=-d.dx,x=d.x+f*h,m=d.z+p*h,g=x-c.pos.x,M=m-c.pos.z,A=Math.hypot(g,M),E=t&&A<.6||tt&&tt.estado.fase==="moto"?0:Math.min(c.vel*(A>2?1.6:1),A/Math.max(i,.001)*.9);if(c.estado==="acao"&&(E=0,(c.resto-=i)<=0)){c.estado="andar";let X=c.acts[c.acaoAtual==="danca"?"danca1":c.acaoAtual];X&&X.fadeOut(.45),c.act.reset().setEffectiveWeight(1).fadeIn(.45).play(),setTimeout(()=>{c.caixote.visible=!1},450)}A>.02&&(c.pos.x+=g/A*E*i,c.pos.z+=M/A*E*i);let P=c.estado==="acao"?c.yaw:E>.15?Math.atan2(g,M):Math.atan2(v.pos.x-c.pos.x,v.pos.z-c.pos.z);c.yaw=js(c.yaw,P,Math.min(1,i*5)),c.estado==="andar"&&(c.act.timeScale=Math.min(1.6,E/c.vel)),c.mixer.update(i),c.obj.position.copy(c.pos),c.obj.rotation.y=c.yaw;let C=(Uu||v.estado==="acao")&&c.estado!=="acao"&&E<.2;c.palma=Math.max(0,Math.min(1,c.palma+(C?i*3:-i*4))),c.palma>0&&c.ossos&&(c.obj.updateMatrixWorld(!0),vS(c,c.palma,performance.now()/1e3+c.k*.37));let _=Math.hypot(c.pos.x-on.position.x,c.pos.z-on.position.z)<1.6;c.obj.visible=!_,c.osCab?(c.obj.updateMatrixWorld(!0),c.osCab.getWorldPosition(Pi),Pi.y+=.1*c.alt/1.75):(Pi.copy(c.pos),Pi.y+=c.alt-.1);let T=Pi.distanceTo(on.position);if(Pi.project(on),c._vis=!_&&Pi.z<1&&Math.abs(Pi.x)<1.15&&Math.abs(Pi.y)<1.15,c._vis){c._dc=T,c._esc=Math.max(.55,Math.min(1,6/T)),c._hx=(Pi.x*.5+.5)*Tn,c._hy=(-Pi.y*.5+.5)*Gn;let X=Tn*.105*c._esc;c._x=c._hx,c._y=c._hy-X/2-3;let O=v.pos.distanceTo(on.position);c._atras=Po&&T>O&&c._hx>Po.x0&&c._hx<Po.x1&&c._hy>Po.y0&&c._hy<Po.y1}}for(let l of Kt)l.osCab?(l.osCab.getWorldPosition(l.cab.position),l.cab.position.y+=.1*l.alt/1.75):(l.cab.position.copy(l.pos),l.cab.position.y+=l.alt-.1),l.cab.visible=l.obj.visible!==!1;let n=Kt.filter(l=>l._vis).sort((l,c)=>l._dc-c._dc),s=[],r=null;if(n.length&&Pn.style.display==="block"){let l=_u.getBoundingClientRect(),c=Pn.getBoundingClientRect();r={x0:c.left-l.left-4,x1:c.right-l.left+4,y0:c.top-l.top-4,y1:c.bottom-l.top+4}}let o=(l,c,u,h)=>r&&l+u/2>r.x0&&l-u/2<r.x1&&c>r.y0&&c-h<r.y1,a=(l,c,u,h)=>{if(!o(l,c,u,h))return[l,c];let d=r.x0-u/2,f=r.x1+u/2,p=d>=u/2+2,x=f<=Tn-u/2-2;return p&&(!x||l-d<f-l)?[d,c]:x?[f,c]:[l,r.y1+h+2]};for(let l of Kt)l._vis||(l.rotulo.style.display="none",l.fala.style.display="none");for(let l of n){l.rotulo.style.display!=="flex"&&(l.rotulo.style.display="flex",l.rotW=l.rotulo.offsetWidth,l.rotH=l.rotulo.offsetHeight);let c=Math.max(.75,l._esc),u=l.rotW*c,h=l.rotH*c,d=Math.max(u/2+2,Math.min(Tn-u/2-2,l._x)),f=l._y;for(let p=0;p<12;p++){[d,f]=a(d,f,u,h);let x=s.find(m=>Math.abs(m.x-d)<(m.w+u)/2+3&&Math.abs(m.y-m.h/2-(f-h/2))<(m.h+h)/2+2);if(!x)break;f=x.y-x.h-3}if(s.push({x:d,y:f,w:u,h}),l.rotulo.style.zIndex=String(100-Math.round(l._dc)),l.rotulo.style.transform=`translate(${Math.round(d)}px, ${Math.round(f)}px) translate(-50%, -100%) scale(${c.toFixed(2)})`,l.falaAte&&performance.now()<l.falaAte){l.fala.style.display!=="block"&&(l.fala.style.display="block",l.falaW=l.fala.offsetWidth,l.falaH=l.fala.offsetHeight);let p=f-h-6,x=Math.max(l.falaW/2+4,Math.min(Tn-l.falaW/2-4,d)),m=Math.max(l.falaH+4,p);[x,m]=a(x,m,l.falaW,l.falaH),x=Math.max(l.falaW/2+4,Math.min(Tn-l.falaW/2-4,x)),l.fala.style.zIndex=String(200-Math.round(l._dc)),l.fala.style.transform=`translate(${Math.round(x-l.falaW/2)}px, ${Math.round(m-l.falaH)}px)`}else l.fala.style.display!=="none"&&(l.fala.style.display="none",l.falaAte=0)}}var ff=!1;function ES(){if(!(ff||!rc||!Dn||!Iu||!Vu||!nc)){ff=!0;try{let i=performance.now();Du(!1);try{Cf()}catch(n){an("roupa diva: "+n.message)}let e=new ht;if(kn)for(let n of kn.pecas)n.visible=!0;let t=n=>{n&&(n.parent&&n.parent.remove(n),e.add(n))};if(t(Mf()),t(Sf()),t(vf()),nc){let n=n0();t(n)}for(let n of Dn)t(ku(n).inner);if(Rs=Rs||Ef(),t(new _e(new fn(.3,.36),new _t({map:Rs,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}))),t(new _e(new sn(.05,8,6),new _t({color:16250607}))),t(new _e(new Ti(.42,16),new _t({map:ci(),color:0,transparent:!0,opacity:.35,depthWrite:!1}))),t(gf(.44)),t(new Yn(new Bn({map:ci(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}))),t(new Yn(new Bn({map:ci(),color:11901558,transparent:!0,opacity:.6,depthWrite:!1}))),e.position.copy(on.position),$e.add(e),e.updateMatrixWorld(!0),Nn.compile(e,on,$e),e.traverse(n=>{let s=n.material?Array.isArray(n.material)?n.material:[n.material]:[];for(let r of s)r.map&&Nn.initTexture(r.map)}),$e.remove(e),kn){Nn.compile($e,on);for(let n of kn.pecas)n.visible=!1;kn.rosa&&Nn.initTexture(kn.rosa)}console.log("eventos pr\xE9-carregados em",Math.round(performance.now()-i),"ms")}catch(i){an("pr\xE9-carga falhou: "+i.message)}}}var SS=setInterval(()=>{ES(),ff&&clearInterval(SS)},1500);window.__criaPatrao=()=>vf();window.__turma=ko;window.__mAcao=If;window.__mFala=Nu;window.__mTroca=Gu;window.__touro=()=>ws({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"});window.__diva=()=>ws({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",resposta3:"Joao, nunca mais me faz passar uma humilha\xE7\xE3o dessas, viu?",tipo:"presente",evento:"diva"});window.__palmas=i=>{Uu=i};window.__suja=i=>{for(let e=0;e<i;e++)Lu()};window.__manchas=Qi;window.__cabOk=()=>Kt.map(i=>[i.k,i.osCab?i.osCab.name:null]);window.__naEsquina=()=>e0();window.__offs=()=>{let i=t=>{let n=((t-jt(0))%Rt+Rt)%Rt;return Math.abs(n<Rt/2?n:n-Rt)},e=t=>{let n=i(t.x),s=i(t.z);return+(n<9&&(s>=9||n<s)?n:s).toFixed(2)};return{tio:e(v.pos),turma:Kt.map(t=>e(t.pos))}};window.__evento=(i,e=1)=>Hu({qtd:e,nome:"teste",foto:"",pergunta:"",presenteImg:{garca:"img/coracao.png",patrao:"img/dino.png",touro:"img/capivara.png",diva:"img/caracol.png"}[i]||"img/coracao.png",resposta:i==="patrao"?"N\xE3o acredito que voc\xEA chamou meu patr\xE3o!":"Ah, como voc\xEA faz uma coisa dessas?",resposta2:i==="patrao"?"Me solta! Me solta! Eu n\xE3o quero trabalhar!":null,resposta3:i==="patrao"?"Olha meu olho roxo! Hoje \xE9 minha folga!":null,briga:i==="patrao"?"Toma essa pra aprender que hoje \xE9 meu dia de folga!":null,tipo:"presente",evento:i});var bS=new wa,Ir={n:0,t:0},Ww=performance.now()+9e4;function p0(){requestAnimationFrame(p0);let i=Math.min(bS.getDelta(),.05),e=performance.now();if(rc){if(v.estado==="andar"&&tt)tt.mover(i);else if(v.estado==="andar"){let o=v.walker;for(;o.pts.length<4;)vi(o);let a=o.pts[0],l=a.x-v.pos.x,c=a.y-v.pos.z;Math.hypot(l,c)<.7&&o.pts.shift();let d=Math.atan2(l,c)-v.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),v.yaw+=Math.sign(d)*Math.min(Math.abs(d),2.2*i);let f=v.passo||1.5,p=f*(1-Math.min(.5,Math.abs(d)/2));v.pos.x+=Math.sin(v.yaw)*p*i,v.pos.z+=Math.cos(v.yaw)*p*i,v.acts.andar.timeScale=p/f}else v.estado==="acao"&&(v.restoAcao-=i)<=0&&(v.estado="andar",Nt("andar",v.acaoAtual==="sentar"?.7:.5),Ts&&Ts.visible&&setTimeout(()=>{(v.estado!=="acao"||v.acaoAtual!=="sentar")&&(Ts.visible=!1)},650));v.carregado?(v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(v.carregado.quat)):(v.obj.position.copy(v.pos),v.obj.rotation.set(0,v.yaw,0)),v.cabeca&&v.cabBase&&v.cabeca.quaternion.copy(v.cabBase),v.mixer.update(i),$E(),v.cabeca&&((v.cabBase=v.cabBase||new dt).copy(v.cabeca.quaternion),v.falando&&(v.cabeca.rotateX(Math.sin(e/160)*.05),v.cabeca.rotateY(Math.sin(e/410)*.06))),v.estado==="andar"&&xS(),zE(i),v.carregado&&(v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(v.carregado.quat)),MS(i),aS(i),PE(i),DE(i),tf.atualizaSemaforos(e/1e3);for(let o=0;o<nf.length;o++){let a=nf[o],l=a.w;for(;l.pts.length<4;)vi(l);let c=l.pts[0],u=c.x-a.x,h=c.y-a.z;Math.hypot(u,h)<1.2&&l.pts.shift();let p=Math.atan2(u,h)-a.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),a.yaw+=Math.sign(p)*Math.min(Math.abs(p),1.6*i);let m=Math.hypot(v.pos.x-(a.x+Math.sin(a.yaw)*4),v.pos.z-(a.z+Math.cos(a.yaw)*4))<4.5;if(!m){let M=a.x+Math.sin(a.yaw)*4,A=a.z+Math.cos(a.yaw)*4;for(let E of ec)if(Math.abs(E.pos.x-M)<2.5&&Math.abs(E.pos.z-A)<2.5){m=!0;break}}let g=m?0:a.v*(1-Math.min(.6,Math.abs(p)));if(a.x+=Math.sin(a.yaw)*g*i,a.z+=Math.cos(a.yaw)*g*i,Math.hypot(a.x-v.pos.x,a.z-v.pos.z)>90){let[M,A]=kg();a.w=Fu(1.25,M,A),a.w.d=mf[Math.floor(Xe()*4)],vi(a.w,!1),vi(a.w);let E=a.w.pts.shift();a.x=E.x,a.z=E.y}if((v.caminhao||v.cenaLivre)&&Math.hypot(a.x-v.pos.x,a.z-v.pos.z)<50){As.set(zo+o,999,999,0);continue}As.set(zo+o,a.x,a.z,a.yaw-Math.PI/2)}As.commit();for(let o=0;o<oc;o++){let a=tf.steam[o/Wg|0],l=sf[o]+=i;l>4&&(l=sf[o]-=4);let c=l/4,u=.22*Math.sin(Math.PI*c);vu[o*3]=a.x+Math.sin(l*1.3)*.4*c,vu[o*3+1]=.3+c*3.2,vu[o*3+2]=a.z+Math.cos(l)*.3*c,Mu[o*3]=u,Mu[o*3+1]=u*.97,Mu[o*3+2]=u*.94}tc.attributes.position.needsUpdate=!0,tc.attributes.color.needsUpdate=!0;let t="frente",[n,s]=qg(t),r=1-Math.exp(-i*(tt&&v.estado!=="evento"?5:1.8));(af||v.planoEvento&&v.planoEvento.corte)&&v.planoEvento&&(v.planoEvento.corte&&(v.planoEvento.corte=!1),af=!1,Do.copy(n),Eu.copy(s)),Do.lerp(n,r),v.planoEvento&&v.planoEvento.ceu||Ru(Do),Eu.lerp(s,1-Math.exp(-i*4)),on.position.copy(Do),on.lookAt(Eu),Za.position.copy(Do),Za.position.y+=2.5,Za.target.position.copy(v.pos)}if(v.boca){let t=0;if(v.falando)if($a&&!_i.paused){$a.getByteTimeDomainData(fu);let n=0;for(let s=0;s<fu.length;s++){let r=(fu[s]-128)/128;n+=r*r}t=Math.min(1,Math.sqrt(n/fu.length)*5.5)}else t=Math.max(0,Math.sin(e/95)*.5+Math.sin(e/57)*.35+.25);v.bocaK=(v.bocaK||0)+(t-(v.bocaK||0))*Math.min(1,i*(t>(v.bocaK||0)?28:16)),v.boca.uni.uAbre.value=v.bocaK*.033}if(Nn.render($e,on),tt&&tt.depoisRender(Nn),rf(),Ir.n++,Ir.t+=i,Ir.t>2){let t=Ir.n/Ir.t;Ir.n=0,Ir.t=0;let n=t<48?Math.max(.55,qs-.1):t>58&&qs<1?Math.min(1,qs+.05):qs;n!==qs&&(qs=n,Nn.setPixelRatio(qs))}}p0();window.__info=()=>Nn.info.render;window.__dancar=AE;window.__acao=Fo;window.__tio=v;window.__cam=on;window.__npcs=ec;var Lo=document.getElementById("seguiu"),Au=[],pf=!1;function m0(i){Au.length>=6&&Au.pop(),Au.push(i),pf||g0()}function g0(){let i=Au.shift();if(!i){pf=!1;return}pf=!0;let e=(i.nome||"?")[0].toUpperCase();Lo.querySelector("img").src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#c2410c"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+e+"</text></svg>"),Lo.querySelector("span").textContent="@"+(i.nome||"").slice(0,22)+" seguiu o criador",Lo.classList.remove("mostra"),Lo.offsetWidth,Lo.classList.add("mostra");let t=document.getElementById("palco"),n=["#f43f5e","#22c55e","#3b82f6","#fbbf24","#a855f7","#fff"];for(let s=0;s<26;s++){let r=document.createElement("div");r.className="confete",r.style.left=30+Math.random()*40+"%",r.style.top="calc(var(--u) * "+(14+Math.random()*5).toFixed(1)+")",r.style.background=n[s%n.length],r.style.setProperty("--dx","calc(var(--u) * "+((Math.random()-.5)*30).toFixed(1)+")"),r.style.setProperty("--r",((Math.random()-.5)*900).toFixed(0)+"deg"),r.style.animationDelay=(Math.random()*.25).toFixed(2)+"s",t.appendChild(r),setTimeout(()=>r.remove(),2300)}setTimeout(()=>{Lo.classList.remove("mostra"),setTimeout(g0,300)},3800)}window.__seguiu=m0;var xu=document.getElementById("status");function Ys(i,e){xu.textContent=i,xu.className=e?"ok":"",xu.style.opacity=1,clearTimeout(Ys.t),e&&(Ys.t=setTimeout(()=>xu.style.opacity=0,6e3))}var Ng=[["maria_lu","Oi tio Julius! De onde o senhor \xE9?","Oi Maria! Sou daqui do bairro mesmo, nascido e criado. Conhe\xE7o cada esquina dessas!"],["joaozinho77","Tio, o senhor t\xE1 indo pra onde?","T\xF4 indo pro trabalho, Jo\xE3o. Homem que \xE9 homem acorda cedo e n\xE3o reclama!"],["bia_santos","Que macac\xE3o bonito","Obrigado, Bia! Macac\xE3o de trabalhador, aguenta tudo e ainda fica elegante."],["carlos.ff","Dan\xE7a a\xED tio!","Dan\xE7ar? Carlos, aqui no bairro todo mundo sabe que eu sou o rei da pista!"],["ana_paula","Boa noite tio, tudo bem?","Boa noite, Ana Paula! Tudo \xF3timo, gra\xE7as a Deus. E por a\xED, tudo em paz?"]],wS=0;function Ug(){let[i,e,t]=Ng[wS++%Ng.length];Hu({nome:i,pergunta:e,resposta:t,tipo:"comentario"})}var Qd=0;function TS(){if(document.getElementById("testes"))return;let i=document.createElement("div");i.id="testes";let e=(n,s)=>{let r=document.createElement("button");r.textContent=n,r.onclick=s,i.appendChild(r)},t=(n,s)=>()=>{if(!(window.__sock&&window.__sock.connected))return s();Ys("Gerando a fala do teste\u2026",!0);let r=!1,o=setTimeout(()=>{r||(r=!0,s())},25e3);window.__sock.emit("testeEvento",n,a=>{if(!r){if(r=!0,clearTimeout(o),!a||a.erro){Ys(a&&a.erro?"Teste: "+a.erro:"Teste falhou, usando vers\xE3o simples",!1),(!a||a.erro!=="espere uns segundos")&&s();return}if(n==="bairro"){let l=Kt.map(c=>({nome:c.nome,foto:c.foto,arroba:c.arroba,troca:c.troca}));for(l.push({nome:a.nome,foto:"",arroba:a.nome});l.length>10;)l.shift();a.turma=l}ws(a)}})};if(!Jt.jogo){e("\u{1F9A2} Gar\xE7a",t("garca",()=>ws({nome:"teste_garca",foto:"",pergunta:"",presenteImg:"img/coracao.png",resposta:"Ah, como voc\xEA faz uma coisa dessas? Agora vou gastar sab\xE3o pra limpar essa farda!",tipo:"presente",evento:"garca"}))),e("\u{1F69A} Patr\xE3o",t("patrao",()=>ws({nome:"teste_patrao",foto:"",pergunta:"",presenteImg:"img/dino.png",resposta:"N\xE3o acredito que voc\xEA chamou meu patr\xE3o! Eu n\xE3o tenho paz!",resposta2:"Hoje \xE9 minha folga! N\xE3o inventem de me colocar pra trabalhar!",tipo:"presente",evento:"patrao"}))),e("\u{1F40C} Peruca e vestido",t("diva",()=>ws({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",tipo:"presente",evento:"diva"}))),e("\u{1F402} Touro",t("touro",()=>ws({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"}))),e("\u{1F388} +10 bal\xF5es",()=>{let r=Math.min(Zs-1,qe.lista.length+10);window.__sock&&window.__sock.connected?window.__sock.emit("testeBaloes",r):Tf(r,!0)}),e("\u{1F388} Voo (50)",t("voo",()=>ws({nome:"Pedro",foto:"",qtd:50,pergunta:"",presenteImg:"img/rosa.png",resposta:"Me desce daqui, pessoal! Pra que tanto bal\xE3o?! Eu tenho medo de altura!",resposta2:"Ai... chega de bal\xE3o, pessoal. Quem vai pagar meu t\xE1xi?",tipo:"presente",evento:"voo"}))),e("\u{1F439} Entrar no bairro",t("bairro",()=>{Qd++;let r=Kt.map(o=>({nome:o.nome,foto:o.foto,arroba:o.arroba,troca:o.troca}));for(r.push({nome:"morador_"+Qd,foto:"",arroba:"morador_"+Qd});r.length>10;)r.shift();ko(r)}));let n=()=>Kt[Kt.length-1]?.nome,s=(r,o)=>()=>{let a=n();a&&(Nu(a,r),o&&If(a,o))};e("\u{1F4AC} Morador fala",s("Oi tio, t\xF4 aqui andando com voc\xEA!")),e("\u{1F483} Morador dan\xE7a",s("dan\xE7a a\xED, eu tamb\xE9m vou dan\xE7ar!","danca")),e("\u{1F504} Morador @trocar",()=>{let r=n();r&&(Gu(r),Nu(r,"trocou de personagem \u{1F504}"))}),e("\u{1F44F} Tio agradece",()=>ws({nome:"teste_rosa",foto:"",qtd:3,pergunta:"",presenteImg:"img/coracao.png",resposta:"Muito obrigado pela rosa! Vou at\xE9 tomar um banho pra comemorar, reaproveitando a toalha!",tipo:"presente",acao:"danca"})),e("\u{1F9F9} Limpar turma",()=>ko([]))}Jt.jogo&&(e("\u{1F916} Piloto",()=>tt&&tt.piloto(!tt.estado.piloto)),e("\u{1F504} Zerar placar",()=>tt&&tt.controleRemoto({zera:1})),e("\u{1F44B} Tchau",()=>tt&&tt.tchau()),e("\u{1F339} 1 ajudante",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Rose",qtd:1,moedas:1})),e("\u{1F339} x10 ajudantes",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Rose",qtd:10,moedas:1})),e("\u2615 Caf\xE9 (Finger Heart)",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Finger Heart",qtd:1,moedas:5})),e("\u{1F426} Passarada (Slow Motion)",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Slow Motion",qtd:1,moedas:1})),e("\u{1F32A}\uFE0F Ventania (Tiny Dino)",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Tiny Dino",qtd:1,moedas:10})),e("\u{1F6D2} Carrinho (Capivara)",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Capybara",qtd:1,moedas:30})),e("\u{1F69C} Empilhadeira (Chap\xE9u)",()=>tt&&tt.presente({tipo:"presente",nome:"teste",gift:"Hat and Mustache",qtd:1,moedas:99})),e("\u{1F389} Festa",()=>tt&&tt.festa&&tt.festa())),document.getElementById("palco").appendChild(i)}function Lf(i){Object.assign(Jt,i);try{localStorage.setItem("tioJulius",JSON.stringify({usuario:Jt.usuario,voz:Jt.voz}))}catch{}if(document.getElementById("inicio").style.display="none",(Jt.modoTeste||!Jt.usuario)&&TS(),Jt.demo||typeof io>"u"){Ys("Modo teste (sem servidor): coment\xE1rios de exemplo",!0),setTimeout(Ug,3e3),setInterval(Ug,16e3);return}let e=io();e.on("connect",()=>{e.emit("iniciar",{usuario:Jt.usuario,voz:Jt.voz,teste:Jt.modoTeste,testeAuto:Di.get("testeauto")==="1",jogo:Jt.jogo})}),e.on("jogoCtrl",n=>{tt&&tt.controleRemoto(n)}),e.on("torcida",n=>{tt&&tt.torcida(n)}),e.on("jogoPresente",n=>{if(tt)try{tt.presente(n)}catch(s){an("presente no jogo: "+s.message)}}),Jt.jogo&&setInterval(()=>{if(tt&&e.connected){let n=tt.estado;e.emit("jogoEstado",{fase:n.fase,nivel:n.nivel,feitos:n.feitos,meta:n.meta,entregas:n.entregas,metaE:n.metaE,carregando:!!n.carregando,piloto:!!n.piloto,ajudantes:tt.ajudantes?tt.ajudantes():0,caes:0})}},5e3),e.on("status",n=>Ys(n.texto,n.ok)),e.on("fala",n=>{n.onDone=()=>e.emit("tocou",n.id),Hu(n)}),e.on("seguiu",m0),e.on("papel",n=>{Vo=!!n.voz,Vo||Ys("Esta tela est\xE1 sem voz (a voz sai s\xF3 na tela do OBS)",!0)}),e.on("turma",ko);let t=null;e.on("recado",n=>{let s=document.getElementById("recado"),r=document.getElementById("recado-txt");!s||!r||!n||!n.texto||(r.textContent=n.texto,s.classList.add("mostra"),clearTimeout(t),t=setTimeout(()=>s.classList.remove("mostra"),Math.min(2e4,6e3+n.texto.length*90)))}),e.on("movimentoJa",n=>{if(n==="tchau"){tt&&tt.tchau&&tt.tchau();return}v.estado!=="evento"&&Fo(n)}),e.on("baloes",n=>{if(n.teste&&!Jt.modoTeste)return;let s=0;try{s=parseInt(localStorage.getItem("tioBaloes")||"0",10)||0}catch{}let r=0;try{r=parseInt(localStorage.getItem("tioBaloesT")||"0",10)||0}catch{}if(n.inicio&&!n.n&&s>0&&!Jt.modoTeste&&Date.now()-r<30*6e4){e.emit("baloesTela",{n:s,t:r});return}Tf(n.n,!0)}),e.on("moradorAcao",n=>If(n.nome,n.acao)),e.on("moradorFala",n=>Nu(n.nome,n.texto)),e.on("moradorTroca",n=>Gu(n.nome,n.troca)),e.on("disconnect",()=>Ys("Servidor desconectado, tentando de novo\u2026")),window.__sock=e}document.getElementById("in-user").value=Jt.usuario;document.getElementById("in-voz").value=Jt.voz;document.getElementById("btn-live").onclick=()=>Lf({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!1});document.getElementById("btn-teste").onclick=()=>Lf({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!0});if(Jt.auto){let i=(Di.get("user")||"").replace(/^@/,""),e=Di.get("teste")==="1"||!i;Lf({usuario:i,modoTeste:e})}window.__careca=()=>$g();window.__baloes=i=>Tf(i,!0);window.__tempoJogo=()=>{let i=0;rt(e=>{i+=e,window.__tj=i})};window.__receberFala=i=>Hu(i);var Fg=0;function Og(i,e){!Vo||!window.__sock||!e&&(v.falando||performance.now()<Fg)||(Fg=performance.now()+4e3,window.__sock.emit("jogoGrito",i,t=>{if(t&&t.url&&(e||!v.falando)){let n=new Audio(t.url);n.volume=1,window.__gritando=performance.now()+2500,n.onplaying=()=>{window.__gritando=performance.now()+Math.max(1500,(n.duration||2)*1e3+300)},n.play().catch(()=>{})}}))}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
