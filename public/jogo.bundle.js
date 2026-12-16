(()=>{var bp=0,wh=1,Ep=2;var wa=1,wp=2,go=3,Vi=0,gn=1,en=2,_r=0,xo=1,Ti=2,Th=3,Ah=4,Tp=5;var yr=100,Ap=101,Rp=102,Cp=103,Ip=104,Pp=200,Lp=201,Np=202,Dp=203,Rh=204,Ch=205,Up=206,Fp=207,Op=208,Bp=209,Hp=210,zp=211,Vp=212,kp=213,Gp=214,Wc=0,Xc=1,qc=2,to=3,Yc=4,Zc=5,Kc=6,Jc=7,ml=0,Wp=1,Xp=2,ki=0,Ih=1,Ph=2,Lh=3,Ta=4,Nh=5,Dh=6,Uh=7,mh="attached",qp="detached",Fh=300,vr=301,_o=302,gl=303,xl=304,Fi=1e3,ai=1001,no=1002,cn=1003,_l=1004;var Mr=1005;var fn=1006,yo=1007;var ui=1008;var Zn=1009,Oh=1010,Bh=1011,vo=1012,yl=1013,Ai=1014,ni=1015,Ri=1016,vl=1017,Ml=1018,Sr=1020,Hh=35902,zh=35899,Vh=1021,kh=1022,hi=1023,ls=1026,vs=1027,Sl=1028,bl=1029,zs=1030,El=1031;var wl=1033,Aa=33776,Ra=33777,Ca=33778,Ia=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Il=36196,Pl=37492,Ll=37496,Nl=37488,Dl=37489,Pa=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,Hl=37811,zl=37812,Vl=37813,kl=37814,Gl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,Kl=37821,Jl=36492,$l=36494,jl=36495,Ql=36283,eu=36284,La=36285,tu=36286,Vs=2200,Yp=2201,Zp=2202,rr=2300,or=2301,kc=2302,gh=2303,nr=2400,ir=2401,sa=2402,nu=2500,Kp=2501,Gh=0,Na=1,Mo=2,Jp=3200;var Da=0,$p=1,Ms="",Pt="srgb",Vn="srgb-linear",ra="linear",Dt="srgb";var Gc=7680;var jp=519,Qp=512,em=513,tm=514,Wh=515,nm=516,im=517,Xh=518,qh=519,Yh=35044,Ua=35048;var Zh="300 es",ci=2e3,so=2001;function l0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function u0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sm(){let i=ro("canvas");return i.style.display="block",i}var Nf={},oo=null;function oa(...i){let e="THREE."+i.shift();oo?oo("log",e,...i):console.log(e,...i)}function rm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=rm(i);let e="THREE."+i.shift();if(oo)oo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=rm(i);let e="THREE."+i.shift();if(oo)oo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function sr(...i){let e=i.join(" ");e in Nf||(Nf[e]=!0,We(...i))}function om(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var am={[Wc]:Wc,[qc]:Kc,[Yc]:Yc,[to]:Zc,[Xc]:Xc,[Kc]:qc,[Jc]:Jc,[Zc]:to},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,na=Math.PI/180,ar=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function h0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function d0(i,e,t){return i!==e?(t-i)/(e-i):0}function ia(i,e,t){return(1-t)*i+t*e}function f0(i,e,t,n){return ia(i,e,1-Math.exp(-t*n))}function p0(i,e=1){return e-Math.abs(Kh(i,e*2)-e)}function m0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function g0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function x0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _0(i,e){return i+Math.random()*(e-i)}function y0(i){return i*(.5-Math.random())}function v0(i){i!==void 0&&(Df=i);let e=Df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function M0(i){return i*na}function S0(i){return i*ar}function b0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function E0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function w0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function iu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $h(i,e){if(e.constructor===Float32Array)return i;let t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jh(i,e){if(e.constructor===Float32Array)return i;let t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var su={DEG2RAD:na,RAD2DEG:ar,generateUUID:Gi,clamp:gt,euclideanModulo:Kh,mapLinear:h0,inverseLerp:d0,lerp:ia,damp:f0,pingpong:p0,smoothstep:m0,smootherstep:g0,randInt:x0,randFloat:_0,randFloatSpread:y0,seededRandom:v0,degToRad:M0,radToDeg:S0,isPowerOfTwo:b0,ceilPowerOfTwo:E0,floorPowerOfTwo:Jh,setQuaternionFromProperEuler:w0,normalize:jh,denormalize:$h},ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wu=new R,Uf=new rt,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],T=s[4],S=s[7],C=s[2],A=s[5],_=s[8];return r[0]=o*x+a*v+l*C,r[3]=o*m+a*T+l*A,r[6]=o*g+a*S+l*_,r[1]=c*x+u*v+h*C,r[4]=c*m+u*T+h*A,r[7]=c*g+u*S+h*_,r[2]=d*x+f*v+p*C,r[5]=d*m+f*T+p*A,r[8]=d*g+f*S+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xu.makeScale(e,t)),this}rotate(e){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xu.makeRotation(-e)),this}translate(e,t){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xu=new ot,Ff=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let i={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vn]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var dt=T0();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,$c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fr===void 0&&(Fr=ro("canvas")),Fr.width=e.width,Fr.height=e.height;let s=Fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},A0=0,ao=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qu(s[o].image)):r.push(qu(s[o]))}else r=qu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$c.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var R0=0,Yu=new R,pn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=fn,o=ui,a=hi,l=Zn,c=i.DEFAULT_ANISOTROPY,u=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Gi(),this.name="",this.source=new ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Fh;pn.DEFAULT_ANISOTROPY=1;var Ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(f+1)/2,C=(g+1)/2,A=(u+d)/4,_=(h+x)/4,E=(p+m)/4;return T>S&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=_/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=E/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=_/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jc=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ao(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends jc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qc=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Or.setFromMatrixColumn(e,0).length(),r=1/Or.setFromMatrixColumn(e,1).length(),o=1/Or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C0,e,I0)}lookAt(e,t,n){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Rs.crossVectors(n,Qn),Rs.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Rs.crossVectors(n,Qn)),Rs.normalize(),pc.crossVectors(Qn,Rs),s[0]=Rs.x,s[4]=pc.x,s[8]=Qn.x,s[1]=Rs.y,s[5]=pc.y,s[9]=Qn.y,s[2]=Rs.z,s[6]=pc.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],T=n[7],S=n[11],C=n[15],A=s[0],_=s[4],E=s[8],w=s[12],N=s[1],F=s[5],D=s[9],z=s[13],P=s[2],V=s[6],H=s[10],U=s[14],Q=s[3],G=s[7],j=s[11],ae=s[15];return r[0]=o*A+a*N+l*P+c*Q,r[4]=o*_+a*F+l*V+c*G,r[8]=o*E+a*D+l*H+c*j,r[12]=o*w+a*z+l*U+c*ae,r[1]=u*A+h*N+d*P+f*Q,r[5]=u*_+h*F+d*V+f*G,r[9]=u*E+h*D+d*H+f*j,r[13]=u*w+h*z+d*U+f*ae,r[2]=p*A+x*N+m*P+g*Q,r[6]=p*_+x*F+m*V+g*G,r[10]=p*E+x*D+m*H+g*j,r[14]=p*w+x*z+m*U+g*ae,r[3]=v*A+T*N+S*P+C*Q,r[7]=v*_+T*F+S*V+C*G,r[11]=v*E+T*D+S*H+C*j,r[15]=v*w+T*z+S*U+C*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*f-c*d,T=a*f-c*h,S=a*d-l*h,C=o*f-c*u,A=o*d-l*u,_=o*h-a*u;return t*(x*v-m*T+g*S)-n*(p*v-m*C+g*A)+s*(p*T-x*C+g*_)-r*(p*S-x*A+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*a-n*o,T=t*l-s*o,S=t*c-r*o,C=n*l-s*a,A=n*c-r*a,_=s*c-r*l,E=u*x-h*p,w=u*m-d*p,N=u*g-f*p,F=h*m-d*x,D=h*g-f*x,z=d*g-f*m,P=v*z-T*D+S*F+C*N-A*w+_*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/P;return e[0]=(a*z-l*D+c*F)*V,e[1]=(s*D-n*z-r*F)*V,e[2]=(x*_-m*A+g*C)*V,e[3]=(d*A-h*_-f*C)*V,e[4]=(l*N-o*z-c*w)*V,e[5]=(t*z-s*N+r*w)*V,e[6]=(m*S-p*_-g*T)*V,e[7]=(u*_-d*S+f*T)*V,e[8]=(o*D-a*N+c*E)*V,e[9]=(n*N-t*D-r*E)*V,e[10]=(p*A-x*S+g*v)*V,e[11]=(h*S-u*A-f*v)*V,e[12]=(a*w-o*F-l*E)*V,e[13]=(t*F-n*w+s*E)*V,e[14]=(x*T-p*C-m*v)*V,e[15]=(u*C-h*T+d*v)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,m=o*h,g=a*h,v=l*c,T=l*u,S=l*h,C=n.x,A=n.y,_=n.z;return s[0]=(1-(x+g))*C,s[1]=(f+S)*C,s[2]=(p-T)*C,s[3]=0,s[4]=(f-S)*A,s[5]=(1-(d+g))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(p+T)*_,s[9]=(m-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Or.set(s[0],s[1],s[2]).length(),a=Or.set(s[4],s[5],s[6]).length(),l=Or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let c=1/o,u=1/a,h=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,t.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ci,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===ci)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===so)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ci,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===ci)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===so)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Or=new R,yi=new Je,C0=new R(0,0,0),I0=new R(1,1,1),Rs=new R,pc=new R,Qn=new R,Bf=new Je,Hf=new rt,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},P0=0,zf=new R,Br=new rt,ts=new Je,mc=new R,Wo=new R,L0=new R,N0=new rt,Vf=new R(1,0,0),kf=new R(0,1,0),Gf=new R(0,0,1),Wf={type:"added"},D0={type:"removed"},Hr={type:"childadded",child:null},Zu={type:"childremoved",child:null},Ot=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new kn,n=new rt,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new ot}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.multiply(Br),this}rotateOnWorldAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.premultiply(Br),this}rotateX(e){return this.rotateOnAxis(Vf,e)}rotateY(e){return this.rotateOnAxis(kf,e)}rotateZ(e){return this.rotateOnAxis(Gf,e)}translateOnAxis(e,t){return zf.copy(e).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vf,e)}translateY(e){return this.translateOnAxis(kf,e)}translateZ(e){return this.translateOnAxis(Gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mc.copy(e):mc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Wo,mc,this.up):ts.lookAt(mc,Wo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(ts),this.quaternion.premultiply(Br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D0),Zu.child=e,this.dispatchEvent(Zu),Zu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,L0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,N0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ot.DEFAULT_UP=new R(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},gc={h:0,s:0,l:0};function Ku(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Kh(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ku(o,r,e+1/3),this.g=Ku(o,r,e),this.b=Ku(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=cm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return dt.workingToColorSpace(Pn.copy(this),e),Math.round(gt(Pn.r*255,0,255))*65536+Math.round(gt(Pn.g*255,0,255))*256+Math.round(gt(Pn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Pt){dt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,s=Pn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+t,Cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cs),e.getHSL(gc);let n=ia(Cs.h,gc.h,t),s=ia(Cs.s,gc.s,t),r=ia(Cs.l,gc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new De;De.NAMES=cm;var ca=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cr=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new R,ns=new R,Ju=new R,is=new R,zr=new R,Vr=new R,Xf=new R,$u=new R,ju=new R,Qu=new R,eh=new Ft,th=new Ft,nh=new Ft,as=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vi.subVectors(e,t),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vi.subVectors(s,t),ns.subVectors(n,t),Ju.subVectors(e,t);let o=vi.dot(vi),a=vi.dot(ns),l=vi.dot(Ju),c=ns.dot(ns),u=ns.dot(Ju),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(o,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,n),nh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(eh,r.x),o.addScaledVector(th,r.y),o.addScaledVector(nh,r.z),o}static isFrontFacing(e,t,n,s){return vi.subVectors(n,t),ns.subVectors(e,t),vi.cross(ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),vi.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;zr.subVectors(s,n),Vr.subVectors(r,n),$u.subVectors(e,n);let l=zr.dot($u),c=Vr.dot($u);if(l<=0&&c<=0)return t.copy(n);ju.subVectors(e,s);let u=zr.dot(ju),h=Vr.dot(ju);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(zr,o);Qu.subVectors(e,r);let f=zr.dot(Qu),p=Vr.dot(Qu);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Vr,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Xf.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Xf,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(zr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xc.copy(n.boundingBox)),xc.applyMatrix4(e.matrixWorld),this.union(xc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),_c.subVectors(this.max,Xo),kr.subVectors(e.a,Xo),Gr.subVectors(e.b,Xo),Wr.subVectors(e.c,Xo),Is.subVectors(Gr,kr),Ps.subVectors(Wr,Gr),js.subVectors(kr,Wr);let t=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-js.z,js.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,js.z,0,-js.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-js.y,js.x,0];return!ih(t,kr,Gr,Wr,_c)||(t=[1,0,0,0,1,0,0,0,1],!ih(t,kr,Gr,Wr,_c))?!1:(yc.crossVectors(Is,Ps),t=[yc.x,yc.y,yc.z],ih(t,kr,Gr,Wr,_c))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new R,new R,new R,new R,new R,new R,new R,new R],Mi=new R,xc=new rn,kr=new R,Gr=new R,Wr=new R,Is=new R,Ps=new R,js=new R,Xo=new R,_c=new R,yc=new R,Qs=new R;function ih(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qs.fromArray(i,r);let a=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=e.dot(Qs),c=t.dot(Qs),u=n.dot(Qs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var hn=new R,vc=new ke,F0=0,$t=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?iu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vc.fromBufferAttribute(this,t),vc.applyMatrix3(e),this.setXY(t,vc.x,vc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$h(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jh(e,this.array)}};var la=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ut=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},O0=new rn,qo=new R,sh=new R,qn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):O0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);let t=qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(sh)),this.expandByPoint(qo.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},B0=0,oi=new Je,rh=new Ot,Xr=new R,ei=new rn,Yo=new rn,Mn=new R,qt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(l0(e)?ua:la)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ei.min,Yo.min),ei.expandByPoint(Mn),Mn.addVectors(ei.max,Yo.max),ei.expandByPoint(Mn)):(ei.expandByPoint(Yo.min),ei.expandByPoint(Yo.max))}ei.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mn.fromBufferAttribute(a,c),l&&(Xr.fromBufferAttribute(e,c),Mn.add(Xr)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $t(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new R,l[w]=new R;let u=new R,h=new R,d=new R,f=new ke,p=new ke,x=new ke,m=new R,g=new R;function v(w,N,F){c[w]=c[N]=c[F]=1,u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,N),x.fromBufferAttribute(r,F),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(D),a[w].add(m),a[N].add(m),a[F].add(m),l[w].add(g),l[N].add(g),l[F].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let w=0,N=T.length;w<N;++w){let F=T[w],D=F.start,z=F.count;for(let P=D,V=D+z;P<V;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new R,C=new R,A=new R,_=new R;function E(w){A.fromBufferAttribute(s,w),_.copy(A);let N=a[w];S.copy(N),S.sub(A.multiplyScalar(A.dot(N))).normalize(),C.crossVectors(_,N);let D=C.dot(l[w])<0?-1:1;o.setXYZW(w,S.x,S.y,S.z,D)}for(let w=0,N=n.count;w<N;++w)c[w]&&E(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,u=new R,h=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new $t(d,u,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yh,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var zn=new R,Ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?iu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$h(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jh(e,this.data.array)}},oh=new R,H0=new R,z0=new ot,Si=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=oh.subVectors(n,t).cross(H0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||z0.getNormalMatrix(e),s=this.coplanarPoint(oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},V0=0,Ln=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=xo,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ch,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gc,this.stencilZFail=Gc,this.stencilZPass=Gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},li=class extends Ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qr,Zo=new R,Yr=new R,Zr=new R,Kr=new ke,Ko=new ke,lm=new Je,Mc=new R,Jo=new R,Sc=new R,Yf=new ke,ah=new ke,Zf=new ke,Ei=class extends Ot{constructor(e=new li){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lr(t,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Ds(n,3,0,!1)),qr.setAttribute("uv",new Ds(n,2,3,!1))}this.geometry=qr,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),lm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;bc(Mc.set(-.5,-.5,0),Zr,o,Yr,s,r),bc(Jo.set(.5,-.5,0),Zr,o,Yr,s,r),bc(Sc.set(.5,.5,0),Zr,o,Yr,s,r),Yf.set(0,0),ah.set(1,0),Zf.set(1,1);let a=e.ray.intersectTriangle(Mc,Jo,Sc,!1,Zo);if(a===null&&(bc(Jo.set(-.5,.5,0),Zr,o,Yr,s,r),ah.set(0,1),a=e.ray.intersectTriangle(Mc,Sc,Jo,!1,Zo),a===null))return;let l=e.ray.origin.distanceTo(Zo);l<e.near||l>e.far||t.push({distance:l,point:Zo.clone(),uv:as.getInterpolation(Zo,Mc,Jo,Sc,Yf,ah,Zf,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function bc(i,e,t,n,s,r){Kr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ko.x=r*Kr.x-s*Kr.y,Ko.y=s*Kr.x+r*Kr.y):Ko.copy(Kr),i.copy(e),i.x+=Ko.x,i.y+=Ko.y,i.applyMatrix4(lm)}var rs=new R,ch=new R,Ec=new R,wc=new R,Us=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ch.copy(e).add(t).multiplyScalar(.5),Ec.copy(t).sub(e).normalize(),wc.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ec),a=wc.dot(this.direction),l=-wc.dot(Ec),c=wc.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ch).addScaledVector(Ec,d),f}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,T=n.z-o.z,S=Math.abs(l),C=Math.abs(c),A=Math.abs(u),_,E,w,N,F,D,z,P,V,H,U,Q;if(S>=C&&S>=A?(w=l,D=h,V=p,Q=g,l>=0?(_=c,E=u,N=d,F=f,z=x,P=m,H=v,U=T):(_=u,E=c,N=f,F=d,z=m,P=x,H=T,U=v)):C>=A?(w=c,D=d,V=x,Q=v,c>=0?(_=u,E=l,N=f,F=h,z=m,P=p,H=T,U=g):(_=l,E=u,N=h,F=f,z=p,P=m,H=g,U=T)):(w=u,D=f,V=m,Q=T,u>=0?(_=l,E=c,N=h,F=d,z=p,P=x,H=g,U=v):(_=c,E=l,N=d,F=h,z=x,P=p,H=v,U=g)),w===0)return null;let G=_/w,j=E/w,ae=1/w,be=N-G*D,fe=F-j*D,X=z-G*V,ue=P-j*V,de=H-G*Q,ee=U-j*Q,ne=de*ue-ee*X,ce=be*ee-fe*de,pe=X*fe-ue*be;if(s){if(ne<0||ce<0||pe<0)return null}else if((ne<0||ce<0||pe<0)&&(ne>0||ce>0||pe>0))return null;let we=ne+ce+pe;if(we===0)return null;let Xe=ae*(ne*D+ce*V+pe*Q);return(we>0?Xe<0:Xe>0)?null:this.at(Xe/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kf=new Je,er=new Us,Tc=new qn,Jf=new R,Ac=new R,Rc=new R,Cc=new R,lh=new R,Ic=new R,$f=new R,Pc=new R,Se=class extends Ot{constructor(e=new qt,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ic.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(lh.fromBufferAttribute(h,e),o?Ic.addScaledVector(lh,u):Ic.addScaledVector(lh.sub(t),u))}t.add(Ic)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(r),er.copy(e.ray).recast(e.near),!(Tc.containsPoint(er.origin)===!1&&(er.intersectSphere(Tc,Jf)===null||er.origin.distanceToSquared(Jf)>(e.far-e.near)**2))&&(Kf.copy(r).invert(),er.copy(e.ray).applyMatrix4(Kf),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,er)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,C=T;S<C;S+=3){let A=a.getX(S),_=a.getX(S+1),E=a.getX(S+2);s=Lc(this,g,e,n,c,u,h,A,_,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);s=Lc(this,o,e,n,c,u,h,v,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,C=T;S<C;S+=3){let A=S,_=S+1,E=S+2;s=Lc(this,g,e,n,c,u,h,A,_,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,T=m+1,S=m+2;s=Lc(this,o,e,n,c,u,h,v,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function k0(i,e,t,n,s,r,o,a){let l;if(e.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Vi,a),l===null)return null;Pc.copy(a),Pc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pc);return c<t.near||c>t.far?null:{distance:c,point:Pc.clone(),object:i}}function Lc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ac),i.getVertexPosition(l,Rc),i.getVertexPosition(c,Cc);let u=k0(i,e,t,n,Ac,Rc,Cc,$f);if(u){let h=new R;as.getBarycoord($f,Ac,Rc,Cc,h),s&&(u.uv=as.getInterpolatedAttribute(s,a,l,c,h,new ke)),r&&(u.uv1=as.getInterpolatedAttribute(r,a,l,c,h,new ke)),o&&(u.normal=as.getInterpolatedAttribute(o,a,l,c,h,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new R,materialIndex:0};as.getNormal(Ac,Rc,Cc,d.normal),u.face=d,u.barycoord=h}return u}var $o=new Ft,jf=new Ft,Qf=new Ft,G0=new Ft,ep=new Je,Nc=new R,uh=new qn,tp=new Je,hh=new Us,ha=class extends Se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mh,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nc),this.boundingBox.expandByPoint(Nc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nc),this.boundingSphere.expandByPoint(Nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uh.copy(this.boundingSphere),uh.applyMatrix4(s),e.ray.intersectsSphere(uh)!==!1&&(tp.copy(s).invert(),hh.copy(e.ray).applyMatrix4(tp),!(this.boundingBox!==null&&hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qp?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;jf.fromBufferAttribute(s.attributes.skinIndex,e),Qf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($o.copy(t),t.set(0,0,0,0)):($o.set(t.x,t.y,t.z,1),t.set(0,0,0)),$o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Qf.getComponent(r);if(o!==0){let a=jf.getComponent(r);ep.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(G0.copy($o).applyMatrix4(ep),o)}}return t.isVector4&&(t.w=$o.w),t.applyMatrix4(this.bindMatrixInverse)}},uo=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},ho=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=cn,u=cn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},np=new Je,W0=new Je,da=class i{constructor(e=[],t=[]){this.uuid=Gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:W0;np.multiplyMatrices(a,t[r]),np.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ho(t,e,e,hi,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(We("Skeleton: No bone found with UUID:",r),o=new uo),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},us=class extends $t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new Je,ip=new Je,Dc=[],sp=new rn,X0=new Je,jo=new Se,Qo=new qn,Nn=class extends Se{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,X0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),sp.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(sp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),Qo.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(Qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(n),e.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),ip.multiplyMatrices(n,Jr),jo.matrixWorld=ip,jo.raycast(e,Dc);for(let o=0,a=Dc.length;o<a;o++){let l=Dc[o];l.instanceId=r,l.object=this,t.push(l)}Dc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ho(new Float32Array(s*this.count),s,this.count,Sl,ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tr=new qn,q0=new ke(.5,.5),Uc=new R,Fs=class{constructor(e=new Si,t=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],T=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-o,f-u,g-p,C-v).normalize(),s[1].setComponents(c+o,f+u,g+p,C+v).normalize(),s[2].setComponents(c+a,f+h,g+x,C+T).normalize(),s[3].setComponents(c-a,f-h,g-x,C-T).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,f-d,g-m,C-S).normalize();else if(s[4].setComponents(c-l,f-d,g-m,C-S).normalize(),t===ci)s[5].setComponents(c+l,f+d,g+m,C+S).normalize();else if(t===so)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let t=q0.distanceTo(e.center);return tr.radius=.7071067811865476+t,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Uc.x=s.normal.x>0?e.max.x:e.min.x,Uc.y=s.normal.y>0?e.max.y:e.min.y,Uc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rp=new Je,el=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];rp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fs),n[s].setFromProjectionMatrix(rp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Os=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new R,nl=new R,op=new Je,ea=new Us,Fc=new qn,dh=new R,ap=new R,ur=class extends Ot{constructor(e=new qt,t=new Os){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)tl.fromBufferAttribute(t,s-1),nl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=tl.distanceTo(nl);e.setAttribute("lineDistance",new Ut(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fc.copy(n.boundingSphere),Fc.applyMatrix4(s),Fc.radius+=r,e.ray.intersectsSphere(Fc)===!1)return;op.copy(s).invert(),ea.copy(e.ray).applyMatrix4(op);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),v=u.getX(x+1),T=Oc(this,e,ea,l,g,v,x);T&&t.push(T)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=Oc(this,e,ea,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=Oc(this,e,ea,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Oc(this,e,ea,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(tl.fromBufferAttribute(a,s),nl.fromBufferAttribute(a,r),t.distanceSqToSegment(tl,nl,dh,ap)>n)return;dh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(dh);if(!(c<e.near||c>e.far))return{distance:c,point:ap.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cp=new R,lp=new R,hr=class extends ur{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cp.fromBufferAttribute(t,s),lp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cp.distanceTo(lp);e.setAttribute("lineDistance",new Ut(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fa=class extends ur{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Oi=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},up=new Je,xh=new Us,Bc=new qn,Hc=new R,hs=class extends Ot{constructor(e=new qt,t=new Oi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(s),Bc.radius+=r,e.ray.intersectsSphere(Bc)===!1)return;up.copy(s).invert(),xh.copy(e.ray).applyMatrix4(up);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Hc.fromBufferAttribute(h,m),hp(Hc,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Hc.fromBufferAttribute(h,p),hp(Hc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hp(i,e,t,n,s,r,o){let a=xh.distanceSqToPoint(i);if(a<t){let l=new R;xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pa=class extends pn{constructor(e=[],t=vr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gn=class extends pn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends pn{constructor(e,t,n=Ai,s,r,o,a=cn,l=cn,c,u=ls,h=1){if(u!==ls&&u!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ma=class extends ds{constructor(e,t=Ai,n=vr,s,r,o=cn,a=cn,l,c=ls){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ga=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ut=class i extends qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2));function p(x,m,g,v,T,S,C,A,_,E,w){let N=S/_,F=C/E,D=S/2,z=C/2,P=A/2,V=_+1,H=E+1,U=0,Q=0,G=new R;for(let j=0;j<H;j++){let ae=j*F-z;for(let be=0;be<V;be++){let fe=be*N-D;G[x]=fe*v,G[m]=ae*T,G[g]=P,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=A>0?1:-1,u.push(G.x,G.y,G.z),h.push(be/_),h.push(1-j/E),U+=1}}for(let j=0;j<E;j++)for(let ae=0;ae<_;ae++){let be=d+ae+V*j,fe=d+ae+V*(j+1),X=d+(ae+1)+V*(j+1),ue=d+(ae+1)+V*j;l.push(be,fe,ue),l.push(fe,X,ue),Q+=6}a.addGroup(f,Q,w),f+=Q,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wi=class i extends qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new R,u=new ke;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(a,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tn=class i extends qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function v(){let S=new R,C=new R,A=0,_=(t-e)/n;for(let E=0;E<=r;E++){let w=[],N=E/r,F=N*(t-e)+e;for(let D=0;D<=s;D++){let z=D/s,P=z*l+a,V=Math.sin(P),H=Math.cos(P);C.x=F*V,C.y=-N*n+m,C.z=F*H,h.push(C.x,C.y,C.z),S.set(V,_,H).normalize(),d.push(S.x,S.y,S.z),f.push(z,1-N),w.push(p++)}x.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){let N=x[w][E],F=x[w+1][E],D=x[w+1][E+1],z=x[w][E+1];(e>0||w!==0)&&(u.push(N,F,z),A+=3),(t>0||w!==r-1)&&(u.push(F,D,z),A+=3)}c.addGroup(g,A,0),g+=A}function T(S){let C=p,A=new ke,_=new R,E=0,w=S===!0?e:t,N=S===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*N,0),d.push(0,N,0),f.push(.5,.5),p++;let F=p;for(let D=0;D<=s;D++){let P=D/s*l+a,V=Math.cos(P),H=Math.sin(P);_.x=w*H,_.y=m*N,_.z=w*V,h.push(_.x,_.y,_.z),d.push(0,N,0),A.x=V*.5+.5,A.y=H*.5*N+.5,f.push(A.x,A.y),p++}for(let D=0;D<s;D++){let z=C+D,P=F+D;S===!0?u.push(P,P+1,z):u.push(P+1,P,z),E+=3}c.addGroup(g,E,S===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fs=class i extends Tn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mn=class i extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*d-o;for(let T=0;T<c;T++){let S=T*h-r;p.push(S,-v,0),x.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let T=v+c*g,S=v+c*(g+1),C=v+1+c*(g+1),A=v+1+c*g;f.push(T,S,A),f.push(S,C,A)}this.setIndex(f),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Sn=class i extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new R,d=new R,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],T=g/n,S=o+T*a,C=e*Math.cos(S),A=Math.sqrt(e*e-C*C),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let w=E/t,N=s+w*r;h.x=-A*Math.cos(N),h.y=C,h.z=A*Math.sin(N),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(w+_,1-T),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let T=u[g][v+1],S=u[g][v],C=u[g+1][v],A=u[g+1][v+1];(g!==0||o>0)&&f.push(T,S,A),(g!==n-1||l<Math.PI)&&f.push(S,C,A)}this.setIndex(f),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var dr=class i extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new R,f=new R,p=new R;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,T=(s+1)*(x-1)+m,S=(s+1)*x+m;l.push(g,v,S),l.push(v,T,S)}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(dp(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(dp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=br(i[t]);for(let s in n)e[s]=n[s]}return e}function dp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Y0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var um={clone:br,merge:Dn},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bi=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},il=class extends Bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mt=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wn=class extends mt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return sr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){sr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xn=class extends Ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sl=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function J0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function fp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function $0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Hi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends Hi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nr,endingEnd:nr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ir:r=e,a=2*t-n;break;case sa:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ir:o=e,l=2*n-t;break;case sa:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,T=(-1-f)*m+(1.5+f)*x+.5*p,S=f*m-f*x;for(let C=0;C!==a;++C)r[C]=g*o[u+C]+v*o[c+C]+T*o[l+C]+S*o[h+C];return r}},xa=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},al=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cl=class extends Hi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,v=h[g],T=h[g+1],S=e*d+p*2,C=u[S],A=u[S+1],_=Q0(n,t,v,C,s);r[p]=hm(_,x,T,A,m)}return r}};function hm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function j0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Q0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=hm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=j0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ta(e.settings)&&(n.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case or:t=this.InterpolantFactoryMethodLinear;break;case kc:t=this.InterpolantFactoryMethodSmooth;break;case gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return or;case this.InterpolantFactoryMethodSmooth:return kc;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ta(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ta(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){tt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&u0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=or;var ps=class extends Yn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=rr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="color";var ms=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};ms.prototype.ValueTypeName="number";var ll=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)rt.slerpFlat(r,0,o,c-a,o,c,l);return r}},gs=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}};gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Yn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=rr;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Bs.prototype.ValueTypeName="vector";var fr=class{constructor(e="",t=-1,n=[],s=nu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(tx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=J0(l);l=fp(l,1,u),c=fp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ms(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ex(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ms;case"vector":case"vector2":case"vector3":case"vector4":return Bs;case"color":return _a;case"quaternion":return gs;case"bool":case"boolean":return ps;case"string":return xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function tx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ex(i.type);if(i.times===void 0){let n=[],s=[];$0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ta(i.settings)&&(t.settings={inTangents:Ns(i.settings.inTangents,Float32Array),outTangents:Ns(i.settings.outTangents,Float32Array)}),t}var Ui={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(gp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!gp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ul=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dm=new ul,zi=class{constructor(e){this.manager=e!==void 0?e:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var os={},_h=class extends Error{constructor(e,t){super(e),this.response=t}},fo=class extends zi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ui.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(os[e]!==void 0){os[e].push({onLoad:t,onProgress:n,onError:s});return}os[e]=[],os[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=os[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){v();function v(){h.read().then(({done:T,value:S})=>{if(T)g.close();else{x+=S.byteLength;let C=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let A=0,_=u.length;A<_;A++){let E=u[A];E.onProgress&&E.onProgress(C)}g.enqueue(S),v()}},T=>{g.error(T)})}}});return new Response(m)}else throw new _h(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ui.add(`file:${e}`,c);let u=os[e];delete os[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=os[e];if(u===void 0)throw this.manager.itemError(e),c;delete os[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $r=new WeakMap,hl=class extends zi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ui.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=$r.get(o);h===void 0&&(h=[],$r.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=ro("img");function l(){u(),t&&t(this);let h=$r.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}$r.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Ui.remove(`image:${e}`);let d=$r.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}$r.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ui.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ya=class extends zi{constructor(e){super(e)}load(e,t,n,s){let r=new pn,o=new hl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},pr=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},va=class extends pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fh=new Je,xp=new R,_p=new R,po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(xp),_p.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_p),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===so||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zc=new R,Vc=new rt,Di=new R,Ma=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zc,Vc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,Vc,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(zc,Vc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,Vc,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ls=new R,yp=new ke,vp=new ke,dn=class extends Ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,yp,vp),t.subVectors(vp,yp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yh=class extends po{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ar*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},mr=class extends pr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vh=class extends po{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},gr=class extends pr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xr=class extends Ma{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mh=class extends po{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ph=new WeakMap,Sa=class extends zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ui.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{ph.has(o)===!0?(s&&s(ph.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ui.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ph.set(l,c),Ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ui.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var jr=-90,Qr=1,mo=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(jr,Qr,e,t);s.layers=this.layers,this.add(s);let r=new dn(jr,Qr,e,t);r.layers=this.layers,this.add(r);let o=new dn(jr,Qr,e,t);o.layers=this.layers,this.add(o);let a=new dn(jr,Qr,e,t);a.layers=this.layers,this.add(a);let l=new dn(jr,Qr,e,t);l.layers=this.layers,this.add(l);let c=new dn(jr,Qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dl=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){rt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;rt.multiplyQuaternionsFlat(e,o,e,t,e,n),rt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},ed="\\[\\]\\.:\\/",nx=new RegExp("["+ed+"]","g"),td="[^"+ed+"]",ix="[^"+ed.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",td),rx=/(WCOD+)?/.source.replace("WCOD",ix),ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),cx=new RegExp("^"+sx+rx+ox+ax+"$"),lx=["material","materials","bones","map"],Sh=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(e){let t=cx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Sh;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:nr,endingEnd:nr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Yp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Kp:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case nu:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Zp;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Vs){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=ir,s.endingEnd=ir):(e?s.endingStart=this.zeroSlopeAtStart?ir:nr:s.endingStart=sa,t?s.endingEnd=this.zeroSlopeAtEnd?ir:nr:s.endingEnd=sa)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},ux=new Float32Array(1),ys=class extends bi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,p=u[f];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;p=new fl(Ht.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new xa(new Float32Array(2),new Float32Array(2),1,ux),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?fr.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=nu),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new pl(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?fr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Mp=new Je,ba=class{constructor(e,t,n=0,s=1/0){this.ray=new Us(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mp),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(Sp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,n,t);return n.sort(Sp),n}};function Sp(i,e){return i.distance-e.distance}function bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)bh(r[o],e,t,!0)}}var Ea=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,We("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Eh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function nd(i,e,t,n){let s=hx(n);switch(t){case Vh:return i*e;case Sl:return i*e/s.components*s.byteLength;case bl:return i*e/s.components*s.byteLength;case zs:return i*e*2/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case kh:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case wl:return i*e*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(e,8)/4;case Tl:case Rl:return Math.max(i,8)*Math.max(e,8)/2;case Il:case Pl:case Nl:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Pa:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jl:case $l:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ql:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case La:case tu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hx(i){switch(i){case Zn:case Oh:return{byteLength:1,components:1};case vo:case Bh:case Ri:return{byteLength:2,components:1};case vl:case Ml:return{byteLength:2,components:4};case Ai:case yl:case ni:return{byteLength:4,components:1};case Hh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Dm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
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
#endif`,Mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ox=`#define PI 3.141592653589793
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
} // validated`,Bx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e_=`#ifdef USE_GRADIENTMAP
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
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u_=`PhysicalMaterial material;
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
#endif`,h_=`uniform sampler2D dfgLUT;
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
}`,d_=`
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,E_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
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
#endif`,R_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,I_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F_=`#ifdef USE_NORMALMAP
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
#endif`,O_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j_=`float getShadowMask() {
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
}`,Q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,py=`uniform sampler2D t2D;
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform float backgroundBlurriness;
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`#include <common>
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
}`,vy=`#if DEPTH_PACKING == 3200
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
}`,My=`#define DISTANCE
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
}`,Sy=`#define DISTANCE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`uniform float scale;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#define LAMBERT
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
}`,Iy=`#define LAMBERT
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
}`,Py=`#define MATCAP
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
}`,Ly=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,Dy=`#define NORMAL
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
}`,Uy=`#define PHONG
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
}`,Fy=`#define PHONG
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
}`,Oy=`#define STANDARD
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
}`,By=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,zy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,ky=`uniform vec3 diffuse;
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
}`,Gy=`#include <common>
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
}`,Wy=`uniform vec3 color;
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
}`,Xy=`uniform float rotation;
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
}`,qy=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:xx,alphatest_fragment:_x,alphatest_pars_fragment:yx,aomap_fragment:vx,aomap_pars_fragment:Mx,batching_pars_vertex:Sx,batching_vertex:bx,begin_vertex:Ex,beginnormal_vertex:wx,bsdfs:Tx,iridescence_fragment:Ax,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Ix,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Lx,color_fragment:Nx,color_pars_fragment:Dx,color_pars_vertex:Ux,color_vertex:Fx,common:Ox,defaultnormal_vertex:Bx,displacementmap_pars_vertex:Hx,displacementmap_vertex:zx,emissivemap_fragment:Vx,emissivemap_pars_fragment:kx,colorspace_fragment:Gx,colorspace_pars_fragment:Wx,envmap_fragment:Xx,envmap_common_pars_fragment:qx,envmap_pars_fragment:Yx,envmap_pars_vertex:Zx,envmap_physical_pars_fragment:r_,envmap_vertex:Kx,fog_vertex:Jx,fog_pars_vertex:$x,fog_fragment:jx,fog_pars_fragment:Qx,gradientmap_pars_fragment:e_,lightmap_pars_fragment:t_,lights_lambert_fragment:n_,lights_lambert_pars_fragment:i_,lights_pars_begin:s_,lights_toon_fragment:o_,lights_toon_pars_fragment:a_,lights_phong_fragment:c_,lights_phong_pars_fragment:l_,lights_physical_fragment:u_,lights_physical_pars_fragment:h_,lights_fragment_begin:d_,lights_fragment_maps:f_,lights_fragment_end:p_,lightprobes_pars_fragment:m_,logdepthbuf_fragment:g_,logdepthbuf_pars_fragment:x_,logdepthbuf_pars_vertex:__,logdepthbuf_vertex:y_,map_fragment:v_,map_pars_fragment:M_,map_particle_fragment:S_,map_particle_pars_fragment:b_,metalnessmap_fragment:E_,metalnessmap_pars_fragment:w_,morphinstance_vertex:T_,morphcolor_vertex:A_,morphnormal_vertex:R_,morphtarget_pars_vertex:C_,morphtarget_vertex:I_,normal_fragment_begin:P_,normal_fragment_maps:L_,normal_pars_fragment:N_,normal_pars_vertex:D_,normal_vertex:U_,normalmap_pars_fragment:F_,clearcoat_normal_fragment_begin:O_,clearcoat_normal_fragment_maps:B_,clearcoat_pars_fragment:H_,iridescence_pars_fragment:z_,opaque_fragment:V_,packing:k_,premultiplied_alpha_fragment:G_,project_vertex:W_,dithering_fragment:X_,dithering_pars_fragment:q_,roughnessmap_fragment:Y_,roughnessmap_pars_fragment:Z_,shadowmap_pars_fragment:K_,shadowmap_pars_vertex:J_,shadowmap_vertex:$_,shadowmask_pars_fragment:j_,skinbase_vertex:Q_,skinning_pars_vertex:ey,skinning_vertex:ty,skinnormal_vertex:ny,specularmap_fragment:iy,specularmap_pars_fragment:sy,tonemapping_fragment:ry,tonemapping_pars_fragment:oy,transmission_fragment:ay,transmission_pars_fragment:cy,uv_pars_fragment:ly,uv_pars_vertex:uy,uv_vertex:hy,worldpos_vertex:dy,background_vert:fy,background_frag:py,backgroundCube_vert:my,backgroundCube_frag:gy,cube_vert:xy,cube_frag:_y,depth_vert:yy,depth_frag:vy,distance_vert:My,distance_frag:Sy,equirect_vert:by,equirect_frag:Ey,linedashed_vert:wy,linedashed_frag:Ty,meshbasic_vert:Ay,meshbasic_frag:Ry,meshlambert_vert:Cy,meshlambert_frag:Iy,meshmatcap_vert:Py,meshmatcap_frag:Ly,meshnormal_vert:Ny,meshnormal_frag:Dy,meshphong_vert:Uy,meshphong_frag:Fy,meshphysical_vert:Oy,meshphysical_frag:By,meshtoon_vert:Hy,meshtoon_frag:zy,points_vert:Vy,points_frag:ky,shadow_vert:Gy,shadow_frag:Wy,sprite_vert:Xy,sprite_frag:qy},Pe={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Xi={basic:{uniforms:Dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Dn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Dn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new De(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Dn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Dn([Pe.points,Pe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Dn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Dn([Pe.common,Pe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Dn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Dn([Pe.sprite,Pe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Dn([Pe.common,Pe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Dn([Pe.lights,Pe.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Xi.physical={uniforms:Dn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var ru={r:0,b:0,g:0},Yy=new Je,Um=new ot;Um.set(-1,0,0,0,1,0,0,0,1);function Zy(i,e,t,n,s,r){let o=new De(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let S=v.backgroundBlurriness>0;T=e.get(T,S)}return T}function p(v){let T=!1,S=f(v);S===null?m(o,a):S&&S.isColor&&(m(S,1),T=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,T){let S=f(T);S&&S.isCubeTexture?(c===void 0&&(c=new Se(new ut(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:br(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yy.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Um),c.material.toneMapped=dt.getTransfer(S.colorSpace)!==Dt,(u!==S||h!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Se(new mn(2,2),new Bi({name:"BackgroundMaterial",uniforms:br(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=dt.getTransfer(S.colorSpace)!==Dt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,T){v.getRGB(ru,Qh(i)),t.buffers.color.setClear(ru.r,ru.g,ru.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Ky(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,D,z,P,V){let H=!1,U=h(F,P,z,D);r!==U&&(r=U,c(r.object)),H=f(F,P,z,V),H&&p(F,P,z,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,S(F,D,z,P),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function h(F,D,z,P){let V=P.wireframe===!0,H=n[D.id];H===void 0&&(H={},n[D.id]=H);let U=F.isInstancedMesh===!0?F.id:0,Q=H[U];Q===void 0&&(Q={},H[U]=Q);let G=Q[z.id];G===void 0&&(G={},Q[z.id]=G);let j=G[V];return j===void 0&&(j=d(l()),G[V]=j),j}function d(F){let D=[],z=[],P=[];for(let V=0;V<t;V++)D[V]=0,z[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:P,object:F,attributes:{},index:null}}function f(F,D,z,P){let V=r.attributes,H=D.attributes,U=0,Q=z.getAttributes();for(let G in Q)if(Q[G].location>=0){let ae=V[G],be=H[G];if(be===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(be=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(be=F.instanceColor)),ae===void 0||ae.attribute!==be||be&&ae.data!==be.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function p(F,D,z,P){let V={},H=D.attributes,U=0,Q=z.getAttributes();for(let G in Q)if(Q[G].location>=0){let ae=H[G];ae===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(ae=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(ae=F.instanceColor));let be={};be.attribute=ae,ae&&ae.data&&(be.data=ae.data),V[G]=be,U++}r.attributes=V,r.attributesNum=U,r.index=P}function x(){let F=r.newAttributes;for(let D=0,z=F.length;D<z;D++)F[D]=0}function m(F){g(F,0)}function g(F,D){let z=r.newAttributes,P=r.enabledAttributes,V=r.attributeDivisors;z[F]=1,P[F]===0&&(i.enableVertexAttribArray(F),P[F]=1),V[F]!==D&&(i.vertexAttribDivisor(F,D),V[F]=D)}function v(){let F=r.newAttributes,D=r.enabledAttributes;for(let z=0,P=D.length;z<P;z++)D[z]!==F[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function T(F,D,z,P,V,H,U){U===!0?i.vertexAttribIPointer(F,D,z,V,H):i.vertexAttribPointer(F,D,z,P,V,H)}function S(F,D,z,P){x();let V=P.attributes,H=z.getAttributes(),U=D.defaultAttributeValues;for(let Q in H){let G=H[Q];if(G.location>=0){let j=V[Q];if(j===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(j=F.instanceColor)),j!==void 0){let ae=j.normalized,be=j.itemSize,fe=e.get(j);if(fe===void 0)continue;let X=fe.buffer,ue=fe.type,de=fe.bytesPerElement,ee=ue===i.INT||ue===i.UNSIGNED_INT||j.gpuType===yl;if(j.isInterleavedBufferAttribute){let ne=j.data,ce=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,pe=j.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let we=0;we<G.locationSize;we++)g(G.location+we,ne.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let we=0;we<G.locationSize;we++)m(G.location+we);i.bindBuffer(i.ARRAY_BUFFER,X);for(let we=0;we<G.locationSize;we++)T(G.location+we,be/G.locationSize,ue,ae,ce*de,(pe+be/G.locationSize*we)*de,ee)}else{if(j.isInstancedBufferAttribute){for(let ne=0;ne<G.locationSize;ne++)g(G.location+ne,j.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ne=0;ne<G.locationSize;ne++)m(G.location+ne);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ne=0;ne<G.locationSize;ne++)T(G.location+ne,be/G.locationSize,ue,ae,be*de,be/G.locationSize*ne*de,ee)}}else if(U!==void 0){let ae=U[Q];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(G.location,ae);break;case 3:i.vertexAttrib3fv(G.location,ae);break;case 4:i.vertexAttrib4fv(G.location,ae);break;default:i.vertexAttrib1fv(G.location,ae)}}}}v()}function C(){w();for(let F in n){let D=n[F];for(let z in D){let P=D[z];for(let V in P){let H=P[V];for(let U in H)u(H[U].object),delete H[U];delete P[V]}}delete n[F]}}function A(F){if(n[F.id]===void 0)return;let D=n[F.id];for(let z in D){let P=D[z];for(let V in P){let H=P[V];for(let U in H)u(H[U].object),delete H[U];delete P[V]}}delete n[F.id]}function _(F){for(let D in n){let z=n[D];for(let P in z){let V=z[P];if(V[F.id]===void 0)continue;let H=V[F.id];for(let U in H)u(H[U].object),delete H[U];delete V[F.id]}}}function E(F){for(let D in n){let z=n[D],P=F.isInstancedMesh===!0?F.id:0,V=z[P];if(V!==void 0){for(let H in V){let U=V[H];for(let Q in U)u(U[Q].object),delete U[Q];delete V[H]}delete z[P],Object.keys(z).length===0&&delete n[D]}}}function w(){N(),o=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:N,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Jy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $y(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==hi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Zn&&_!==ni&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,maxSamples:C,samples:A}}function jy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Si,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,T=v*4,S=g.clippingState||null;l.value=S,S=u(p,d,T,f);for(let C=0;C!==T;++C)S[C]=t[C];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=f;T!==x;++T,S+=4)o.copy(h[T]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Ba=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ut(5,5,5),r=new Bi({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:_r});r.uniforms.tEquirect.value=t;let o=new Se(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=fn),new mo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},fm=256,Qy=3,ev=20,Fm=256,Om=16,tv=3,nv=new R,iv=new De,bo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new Se(new ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=nv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(iv));let m=new mo(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fm,Jh(e))}_fromTexture(e,t){e.mapping===vr||e.mapping===_o?this._setSize(e.image.length===0?fm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pm(e,!1,!1),n=Math.log2(e)-Qy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===vr||e.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sv(),this._integrationMaterial=rv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Om);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-tv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Fm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ov());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function pm(i,e,t){return new Ba(i,{minFilter:ui,generateMipmaps:e,type:Ri,colorSpace:Vn,depthBuffer:t})}function Ha(i,e,t){return new Bi({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:gn,blending:_r,depthTest:!1,depthWrite:!1})}function sv(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fm}u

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
	`)}function rv(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Om}},`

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
	`)}function ov(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ev}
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
	`)}function mm(){return Ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gm(){return Ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function av(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===gl||f===xl)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ba(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===gl||f===xl,x=f===vr||f===_o;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new bo(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new bo(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===gl?d.mapping=vr:f===xl&&(d.mapping=_o),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function cv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&sr("WebGLRenderer: "+n+" extension not supported."),s}}}function lv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,T=m.count>=65535?ua:la,S=new T(Math.ceil(v/3)*6,1),C=S.array;if(x!==null){let _=x.array;g=x.version;for(let E=0,w=0;E<v;E+=3){let N=_[E+0],F=_[E+1],D=_[E+2];C[w++]=N,C[w++]=F,C[w++]=F,C[w++]=D,C[w++]=D,C[w++]=N}}else{g=m.version;for(let _=0,E=0;_<v;_+=3){let w=_+0,N=_+1,F=_+2;C[E++]=w,C[E++]=N,C[E++]=N,C[E++]=F,C[E++]=F,C[E++]=w}}S.version=g;let A=r.get(p);A&&e.remove(A),r.set(p,S)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function uv(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function hv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function dv(i,e,t){let n=new WeakMap,s=new Ft;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let w=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let S=a.attributes.position.count*T,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*C*4*h),_=new aa(A,S,C,h);_.type=ni,_.needsUpdate=!0;let E=T*4;for(let N=0;N<h;N++){let F=m[N],D=g[N],z=v[N],P=S*C*4*N;for(let V=0;V<F.count;V++){let H=V*E;f===!0&&(s.fromBufferAttribute(F,V),A[P+H+0]=s.x,A[P+H+1]=s.y,A[P+H+2]=s.z,A[P+H+3]=0),p===!0&&(s.fromBufferAttribute(D,V),A[P+H+4]=s.x,A[P+H+5]=s.y,A[P+H+6]=s.z,A[P+H+7]=0),x===!0&&(s.fromBufferAttribute(z,V),A[P+H+8]=s.x,A[P+H+9]=s.y,A[P+H+10]=s.z,A[P+H+11]=z.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new ke(S,C)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function fv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var pv={[Ih]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function mv(i,e,t,n,s,r){let o=new ti(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new qt;u.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let h=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Se(u,h),f=new xr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,T=[],S=!1;this.setSize=function(C,A){o.setSize(C,A),a!==null&&a.setSize(C,A),l!==null&&l.setSize(C,A);for(let _=0;_<T.length;_++){let E=T[_];E.setSize&&E.setSize(C,A)}},this.setEffects=function(C){T=C,S=T.length>0&&T[0].isRenderPass===!0;let A=o.width,_=o.height;T.length>0&&a===null&&(a=new ti(A,_,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new ti(A,_,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&T.some(w=>w.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ds(A,_),r===!0&&(c.format=vs,c.type=Sr)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let w=0;w<T.length;w++){let N=T[w];N.setSize&&N.setSize(A,_),E&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(C,A){if(m||C.toneMapping===ki&&T.length===0)return!1;if(v=A,A!==null){let _=A.width,E=A.height;(o.width!==_||o.height!==E)&&this.setSize(_,E)}return S===!1&&C.setRenderTarget(o),g=C.toneMapping,C.toneMapping=ki,!0},this.hasRenderPass=function(){return S},this.end=function(C,A){C.toneMapping=g,m=!0;let _=o,E=a;for(let w=0;w<T.length;w++){let N=T[w];N.enabled!==!1&&(N.render(C,E,_,A),N.needsSwap!==!1&&(_=E,E=E===a?l:a))}if(p!==C.outputColorSpace||x!==C.toneMapping){p=C.outputColorSpace,x=C.toneMapping,h.defines={},dt.getTransfer(p)===Dt&&(h.defines.SRGB_TRANSFER="");let w=pv[x];w&&(h.defines[w]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,C.setRenderTarget(v),C.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Bm=new pn,Hm=new ds(1,1),zm=new ma(1),Vm=new aa,km=new Qc,Gm=new pa,xm=[],_m=[],ym=new Float32Array(16),vm=new Float32Array(9),Mm=new Float32Array(4);function Eo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xm[s];if(r===void 0&&(r=new Float32Array(s),xm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cu(i,e){let t=_m[e];t===void 0&&(t=new Int32Array(e),_m[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Mm.set(n),i.uniformMatrix2fv(this.addr,!1,Mm),_n(t,n)}}function Mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;vm.set(n),i.uniformMatrix3fv(this.addr,!1,vm),_n(t,n)}}function Sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;ym.set(n),i.uniformMatrix4fv(this.addr,!1,ym),_n(t,n)}}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function Av(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function lu(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function Pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lu(Hm):r=Bm,t.setTexture2D(e||r,s)}function Lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||km,s)}function Nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lu(zm):r=Gm,t.setTextureCube(e||r,s)}function Dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vm,s)}function Uv(i){switch(i){case 5126:return gv;case 35664:return xv;case 35665:return _v;case 35666:return yv;case 35674:return vv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return bv;case 35667:case 35671:return Ev;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Rv;case 36295:return Cv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Dv}}function Fv(i,e){i.uniform1fv(this.addr,e)}function Ov(i,e){let t=Eo(e,this.size,2);i.uniform2fv(this.addr,t)}function Bv(i,e){let t=Eo(e,this.size,3);i.uniform3fv(this.addr,t)}function Hv(i,e){let t=Eo(e,this.size,4);i.uniform4fv(this.addr,t)}function zv(i,e){let t=Eo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vv(i,e){let t=Eo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kv(i,e){let t=Eo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gv(i,e){i.uniform1iv(this.addr,e)}function Wv(i,e){i.uniform2iv(this.addr,e)}function Xv(i,e){i.uniform3iv(this.addr,e)}function qv(i,e){i.uniform4iv(this.addr,e)}function Yv(i,e){i.uniform1uiv(this.addr,e)}function Zv(i,e){i.uniform2uiv(this.addr,e)}function Kv(i,e){i.uniform3uiv(this.addr,e)}function Jv(i,e){i.uniform4uiv(this.addr,e)}function $v(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=lu(Hm):o=Bm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function jv(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||km,r[o])}function Qv(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=lu(zm):o=Gm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function eM(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vm,r[o])}function tM(i){switch(i){case 5126:return Fv;case 35664:return Ov;case 35665:return Bv;case 35666:return Hv;case 35674:return zv;case 35675:return Vv;case 35676:return kv;case 5124:case 35670:return Gv;case 35667:case 35671:return Wv;case 35668:case 35672:return Xv;case 35669:case 35673:return qv;case 5125:return Yv;case 36294:return Zv;case 36295:return Kv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return eM}}var rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Uv(t.type)}},od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tM(t.type)}},ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function Sm(i,e){i.seq.push(e),i.map[e.id]=e}function nM(i,e,t){let n=i.name,s=n.length;for(id.lastIndex=0;;){let r=id.exec(n),o=id.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sm(t,c===void 0?new rd(a,i,e):new od(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new ad(a),Sm(t,h)),t=h}}}var So=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);nM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function bm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var iM=37297,sM=0;function rM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Em=new ot;function oM(i){dt._getMatrix(Em,dt.workingColorSpace,i);let e=`mat3( ${Em.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+rM(i.getShaderSource(e),a)}else return r}function aM(i,e){let t=oM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cM={[Ih]:"Linear",[Ph]:"Reinhard",[Lh]:"Cineon",[Ta]:"ACESFilmic",[Dh]:"AgX",[Uh]:"Neutral",[Nh]:"Custom"};function lM(i,e){let t=cM[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ou=new R;function uM(){dt.getLuminanceCoefficients(ou);let i=ou.x.toFixed(4),e=ou.y.toFixed(4),t=ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function dM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Oa(i){return i!==""}function Tm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Am(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pM=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(i){return i.replace(pM,mM)}function mM(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cd(t)}var gM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rm(i){return i.replace(gM,xM)}function xM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _M={[wa]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function yM(i){return _M[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vM={[_o]:"ENVMAP_MODE_REFRACTION"};function MM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var SM={[ml]:"ENVMAP_BLENDING_MULTIPLY",[Wp]:"ENVMAP_BLENDING_MIX",[Xp]:"ENVMAP_BLENDING_ADD"};function bM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":SM[i.combine]||"ENVMAP_BLENDING_NONE"}function EM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=yM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=MM(t),h=bM(t),d=hM(t),f=dM(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(x=[Cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[Cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?ht.tonemapping_pars_fragment:"",t.toneMapping!==ki?lM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,aM("linearToOutputTexel",t.outputColorSpace),uM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),o=cd(o),o=Tm(o,t),o=Am(o,t),a=cd(a),a=Tm(a,t),a=Am(a,t),o=Rm(o),a=Rm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,T=g+m+a,S=bm(s,s.VERTEX_SHADER,v),C=bm(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(N){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(C)||"",P=F.trim(),V=D.trim(),H=z.trim(),U=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,C);else{let G=wm(s,S,"vertex"),j=wm(s,C,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+P+`
`+G+`
`+j)}else P!==""?We("WebGLProgram: Program Info Log:",P):(V===""||H==="")&&(Q=!1);Q&&(N.diagnostics={runnable:U,programLog:P,vertexShader:{log:V,prefix:x},fragmentShader:{log:H,prefix:m}})}s.deleteShader(S),s.deleteShader(C),_=new So(s,p),E=fM(s,p)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(p,iM)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=C,this}var wM=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ud(e),t.set(e,n)),n}},ud=class{constructor(e){this.id=wM++,this.code=e,this.usedTimes=0}};function TM(i){return i===zs||i===Pa||i===La}function AM(i,e,t,n,s,r){let o=new co,a=new ld,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,w,N,F,D){let z=N.fog,P=F.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||V,H),Q=d[_.type],G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&We("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ae=j!==void 0?j.length:0,be=0;P.morphAttributes.position!==void 0&&(be=1),P.morphAttributes.normal!==void 0&&(be=2),P.morphAttributes.color!==void 0&&(be=3);let fe,X,ue,de;if(Q){let Ie=Xi[Q];fe=Ie.vertexShader,X=Ie.fragmentShader}else{fe=_.vertexShader,X=_.fragmentShader;let Ie=a.getVertexShaderStage(_),Et=a.getFragmentShaderStage(_);a.update(_,Ie,Et),ue=Ie.id,de=Et.id}let ee=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),ce=F.isInstancedMesh===!0,pe=F.isBatchedMesh===!0,we=!!_.map,Xe=!!_.matcap,Ye=!!U,Ee=Ye&&U.isPMREMTexture===!0,Re=!!_.aoMap,Le=!!_.lightMap,et=!!_.bumpMap&&_.wireframe===!1,ie=!!_.normalMap,St=!!_.displacementMap,nt=!!_.emissiveMap,Lt=!!_.metalnessMap,Gt=!!_.roughnessMap,Wt=_.anisotropy>0,B=_.clearcoat>0,pt=_.diffuseRoughness>0,Nt=_.dispersion>0,bt=_.retroreflectivity>0,Me=_.iridescence>0,Jt=_.sheen>0,Ke=_.transmission>0,je=Wt&&!!_.anisotropyMap,I=B&&!!_.clearcoatMap,M=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,le=pt&&!!_.diffuseRoughnessMap,se=Me&&!!_.iridescenceMap,ye=Me&&!!_.iridescenceThicknessMap,he=Jt&&!!_.sheenColorMap,Z=Jt&&!!_.sheenRoughnessMap,K=!!_.specularMap,me=!!_.specularColorMap,L=!!_.specularIntensityMap,te=Ke&&!!_.transmissionMap,$=Ke&&!!_.thicknessMap,ge=!!_.gradientMap,_e=!!_.alphaMap,ve=_.alphaTest>0,Be=!!_.alphaHash,lt=!!_.extensions,xe=ki;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Ze=Ee?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ct={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:fe,fragmentShader:X,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:pe,batchingColor:pe&&F._colorsTexture!==null,instancing:ce,instancingColor:ce&&F.instanceColor!==null,instancingMorph:ce&&F.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:we,matcap:Xe,envMap:Ye,envMapMode:Ye&&U.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?Ze.length-1:null,envMapSize:Ee?Ze[0].width:null,aoMap:Re,lightMap:Le,bumpMap:et,normalMap:ie,displacementMap:St,emissiveMap:nt,normalMapObjectSpace:ie&&_.normalMapType===$p,normalMapTangentSpace:ie&&_.normalMapType===Da,packedNormalMap:ie&&_.normalMapType===Da&&TM(_.normalMap.format),metalnessMap:Lt,roughnessMap:Gt,anisotropy:Wt,anisotropyMap:je,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:pt,diffuseRoughnessMap:le,dispersion:Nt,retroreflection:bt,iridescence:Me,iridescenceMap:se,iridescenceThicknessMap:ye,sheen:Jt,sheenColorMap:he,sheenRoughnessMap:Z,specularMap:K,specularColorMap:me,specularIntensityMap:L,transmission:Ke,transmissionMap:te,thicknessMap:$,gradientMap:ge,opaque:_.transparent===!1&&_.blending===xo&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:ve,alphaHash:Be,combine:_.combine,mapUv:we&&f(_.map.channel),aoMapUv:Re&&f(_.aoMap.channel),lightMapUv:Le&&f(_.lightMap.channel),bumpMapUv:et&&f(_.bumpMap.channel),normalMapUv:ie&&f(_.normalMap.channel),displacementMapUv:St&&f(_.displacementMap.channel),emissiveMapUv:nt&&f(_.emissiveMap.channel),metalnessMapUv:Lt&&f(_.metalnessMap.channel),roughnessMapUv:Gt&&f(_.roughnessMap.channel),anisotropyMapUv:je&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:me&&f(_.specularColorMap.channel),specularIntensityMapUv:L&&f(_.specularIntensityMap.channel),transmissionMapUv:te&&f(_.transmissionMap.channel),thicknessMapUv:$&&f(_.thicknessMap.channel),alphaMapUv:_e&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ie||Wt),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(we||_e),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&ie===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ne,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:be,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:D.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:we&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===Dt,decodeVideoTextureEmissive:nt&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===Dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===en,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:lt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&_.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)E.push(w),E.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(m(E,_),g(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let E=d[_.type],w;if(E){let N=Xi[E];w=um.clone(N.uniforms)}else w=_.uniforms;return w}function T(_,E){let w=u.get(E);return w!==void 0?++w.usedTimes:(w=new EM(i,E,_,s),c.push(w),u.set(E,w)),w}function S(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function C(_){a.remove(_)}function A(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:A}}function RM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function CM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Im(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let T=a(d,f,p,x,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(d,f,p,x,m,g){let v=a(d,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||CM),n.length>1&&n.sort(f||Im),s.length>1&&s.sort(f||Im)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function IM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Pm,i.set(n,[o])):s>=r.length?(o=new Pm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function PM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new De};break;case"SpotLight":t={position:new R,direction:new R,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function LM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var NM=0;function DM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function UM(i){let e=new PM,t=LM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new Je,o=new Je;function a(c){let u=0,h=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,T=0,S=0,C=0,A=0,_=0,E=0,w=0,N=0;c.sort(DM);for(let D=0,z=c.length;D<z;D++){let P=c[D],V=P.color,H=P.intensity,U=P.distance,Q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zs?Q=P.shadow.map.texture:Q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=V.r*H,h+=V.g*H,d+=V.b*H;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],H);N++}else if(P.isSunLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,ae=t.get(P);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=ae,n.sunShadowMap[p]=Q;let be=j.getViewportCount();for(let fe=0;fe<be;fe++)n.sunShadowMatrix[x+fe]=j.getMatrix(fe),n.sunShadowCascade[x+fe]=j._cascadeData[fe];x+=be,p++}n.sun[f]=G,f++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,ae=t.get(P);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,n.directionalShadow[m]=ae,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=P.shadow.matrix,C++}n.directional[m]=G,m++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(V).multiplyScalar(H),G.distance=U,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[v]=G;let j=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,j.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[v]=j.matrix,P.castShadow){let ae=t.get(P);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,n.spotShadow[v]=ae,n.spotShadowMap[v]=Q,_++}v++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(V).multiplyScalar(H),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=G,T++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let j=P.shadow,ae=t.get(P);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,ae.shadowCameraNear=j.camera.near,ae.shadowCameraFar=j.camera.far,n.pointShadow[g]=ae,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=P.shadow.matrix,A++}n.point[g]=G,g++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(H),G.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[S]=G,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let F=n.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==g||F.spotLength!==v||F.rectAreaLength!==T||F.hemiLength!==S||F.numSunShadows!==p||F.numDirectionalShadows!==C||F.numPointShadows!==A||F.numSpotShadows!==_||F.numSpotMaps!==E||F.numLightProbes!==N)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=N,F.sunLength=f,F.directionalLength=m,F.pointLength=g,F.spotLength=v,F.rectAreaLength=T,F.hemiLength=S,F.numSunShadows=p,F.numDirectionalShadows=C,F.numPointShadows=A,F.numSpotShadows=_,F.numSpotMaps=E,F.numLightProbes=N,n.version=NM++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let S=c[v];if(S.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),h++}else if(S.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(S.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let C=n.rectArea[x];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Lm(i){let e=new UM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function FM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Lm(i),e.set(s,[a])):r>=o.length?(a=new Lm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var OM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BM=`uniform sampler2D shadow_pass;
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
}`,HM=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],zM=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Nm=new Je,Fa=new R,sd=new R;function VM(i,e,t){let n=new Fs,s=new ke,r=new ke,o=new Ft,a=new sl,l=new rl,c={},u=t.maxTextureSize,h={[Vi]:gn,[gn]:Vi,[en]:en},d=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:OM,fragmentShader:BM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new qt;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let g=this.type;this.render=function(A,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===wp&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);let w=i.getRenderTarget(),N=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),D=i.state;D.setBlending(_r),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=g!==this.type;z&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=A.length;P<V;P++){let H=A[P],U=H.shadow;if(U===void 0){We("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Q=U.getFrameExtents();s.multiply(Q),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,U.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||z===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===go){if(H.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new ti(s.x,s.y,{format:zs,type:Ri,minFilter:fn,magFilter:fn,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new ds(s.x,s.y,ni),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=ls,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=cn,U.map.depthTexture.magFilter=cn}else H.isPointLight?(U.map=new Ba(s.x),U.map.depthTexture=new ma(s.x,Ai)):(U.map=new ti(s.x,s.y),U.map.depthTexture=new ds(s.x,s.y,Ai)),U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=ls,this.type===wa?(U.map.depthTexture.compareFunction=G?Xh:Wh,U.map.depthTexture.minFilter=fn,U.map.depthTexture.magFilter=fn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=cn,U.map.depthTexture.magFilter=cn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let j=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();H.isPointLight!==!0&&U.updateMatrices(H,E);let ae=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:E.layers;for(let be=0;be<j;be++){let fe=U.getCamera(be);if(H.isPointLight){let X=U.camera,ue=U.matrix,de=H.distance||X.far;de!==X.far&&(X.far=de,X.updateProjectionMatrix()),Fa.setFromMatrixPosition(H.matrixWorld),X.position.copy(Fa),sd.copy(X.position),sd.add(HM[be]),X.up.copy(zM[be]),X.lookAt(sd),X.updateMatrixWorld(),ue.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Nm.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Nm,X.coordinateSystem,X.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,be),i.clear();else{be===0&&(i.setRenderTarget(U.map),i.clear());let X=U.getViewport(be);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),D.viewport(o)}n=U.getFrustum(be),S(_,E,fe,H,ae,this.type)}U.isPointLightShadow!==!0&&this.type===go&&v(U,E),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,N,F)};function v(A,_){let E=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new ti(s.x,s.y,{format:zs,type:Ri}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,E,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,E,f,x,null)}function T(A,_,E,w){let N=null,F=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)N=F;else if(N=E.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=N.uuid,z=_.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let V=P[z];V===void 0&&(V=N.clone(),P[z]=V,_.addEventListener("dispose",C)),N=V}if(N.visible=_.visible,N.wireframe=_.wireframe,w===go?N.side=_.shadowSide!==null?_.shadowSide:_.side:N.side=_.shadowSide!==null?_.shadowSide:h[_.side],N.alphaMap=_.alphaMap,N.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,N.map=_.map,N.clipShadows=_.clipShadows,N.clippingPlanes=_.clippingPlanes,N.clipIntersection=_.clipIntersection,N.displacementMap=_.displacementMap,N.displacementScale=_.displacementScale,N.displacementBias=_.displacementBias,N.wireframeLinewidth=_.wireframeLinewidth,N.linewidth=_.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let D=i.properties.get(N);D.light=E}return N}function S(A,_,E,w,N,F){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===go)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let P=e.update(A),V=A.material;if(Array.isArray(V)){let H=P.groups;for(let U=0,Q=H.length;U<Q;U++){let G=H[U],j=V[G.materialIndex];if(j&&j.visible){let ae=T(A,j,w,F);A.onBeforeShadow(i,A,_,E,P,ae,G),i.renderBufferDirect(E,null,P,ae,A,G),A.onAfterShadow(i,A,_,E,P,ae,G)}}}else if(V.visible){let H=T(A,V,w,F);A.onBeforeShadow(i,A,_,E,P,H,null),i.renderBufferDirect(E,null,P,H,A,null),A.onAfterShadow(i,A,_,E,P,H,null)}}let z=A.children;for(let P=0,V=z.length;P<V;P++)S(z[P],_,E,w,N,F)}function C(A){A.target.removeEventListener("dispose",C);for(let E in c){let w=c[E],N=A.target.uuid;N in w&&(w[N].dispose(),delete w[N])}}}function kM(i,e){function t(){let L=!1,te=new Ft,$=null,ge=new Ft(0,0,0,0);return{setMask:function(_e){$!==_e&&!L&&(i.colorMask(_e,_e,_e,_e),$=_e)},setLocked:function(_e){L=_e},setClear:function(_e,ve,Be,lt,xe){xe===!0&&(_e*=lt,ve*=lt,Be*=lt),te.set(_e,ve,Be,lt),ge.equals(te)===!1&&(i.clearColor(_e,ve,Be,lt),ge.copy(te))},reset:function(){L=!1,$=null,ge.set(-1,0,0,0)}}}function n(){let L=!1,te=!1,$=null,ge=null,_e=null;return{setReversed:function(ve){if(te!==ve){let Be=e.get("EXT_clip_control");ve?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),te=ve;let lt=_e;_e=null,this.setClear(lt)}},getReversed:function(){return te},setTest:function(ve){ve?ne(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(ve){$!==ve&&!L&&(i.depthMask(ve),$=ve)},setFunc:function(ve){if(te&&(ve=am[ve]),ge!==ve){switch(ve){case Wc:i.depthFunc(i.NEVER);break;case Xc:i.depthFunc(i.ALWAYS);break;case qc:i.depthFunc(i.LESS);break;case to:i.depthFunc(i.LEQUAL);break;case Yc:i.depthFunc(i.EQUAL);break;case Zc:i.depthFunc(i.GEQUAL);break;case Kc:i.depthFunc(i.GREATER);break;case Jc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=ve}},setLocked:function(ve){L=ve},setClear:function(ve){_e!==ve&&(_e=ve,te&&(ve=1-ve),i.clearDepth(ve))},reset:function(){L=!1,$=null,ge=null,_e=null,te=!1}}}function s(){let L=!1,te=null,$=null,ge=null,_e=null,ve=null,Be=null,lt=null,xe=null;return{setTest:function(Ze){L||(Ze?ne(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Ze){te!==Ze&&!L&&(i.stencilMask(Ze),te=Ze)},setFunc:function(Ze,ct,Ie){($!==Ze||ge!==ct||_e!==Ie)&&(i.stencilFunc(Ze,ct,Ie),$=Ze,ge=ct,_e=Ie)},setOp:function(Ze,ct,Ie){(ve!==Ze||Be!==ct||lt!==Ie)&&(i.stencilOp(Ze,ct,Ie),ve=Ze,Be=ct,lt=Ie)},setLocked:function(Ze){L=Ze},setClear:function(Ze){xe!==Ze&&(i.clearStencil(Ze),xe=Ze)},reset:function(){L=!1,te=null,$=null,ge=null,_e=null,ve=null,Be=null,lt=null,xe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,T=null,S=null,C=null,A=null,_=null,E=new De(0,0,0),w=0,N=!1,F=null,D=null,z=null,P=null,V=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=Q>=2);let j=null,ae={},be=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),X=new Ft().fromArray(be),ue=new Ft().fromArray(fe);function de(L,te,$,ge){let _e=new Uint8Array(4),ve=i.createTexture();i.bindTexture(L,ve),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<$;Be++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(te+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ve}let ee={};ee[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(to),et(!1),ie(wh),ne(i.CULL_FACE),Re(_r);function ne(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function ce(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function pe(L,te){return d[L]!==te?(i.bindFramebuffer(L,te),d[L]=te,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function we(L,te){let $=p,ge=!1;if(L){$=f.get(te),$===void 0&&($=[],f.set(te,$));let _e=L.textures;if($.length!==_e.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Be=_e.length;ve<Be;ve++)$[ve]=i.COLOR_ATTACHMENT0+ve;$.length=_e.length,ge=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ge=!0);ge&&i.drawBuffers($)}function Xe(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let Ye={[yr]:i.FUNC_ADD,[Ap]:i.FUNC_SUBTRACT,[Rp]:i.FUNC_REVERSE_SUBTRACT};Ye[Cp]=i.MIN,Ye[Ip]=i.MAX;let Ee={[Pp]:i.ZERO,[Lp]:i.ONE,[Np]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[Hp]:i.SRC_ALPHA_SATURATE,[Op]:i.DST_COLOR,[Up]:i.DST_ALPHA,[Dp]:i.ONE_MINUS_SRC_COLOR,[Ch]:i.ONE_MINUS_SRC_ALPHA,[Bp]:i.ONE_MINUS_DST_COLOR,[Fp]:i.ONE_MINUS_DST_ALPHA,[zp]:i.CONSTANT_COLOR,[Vp]:i.ONE_MINUS_CONSTANT_COLOR,[kp]:i.CONSTANT_ALPHA,[Gp]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(L,te,$,ge,_e,ve,Be,lt,xe,Ze){if(L===_r){m===!0&&(ce(i.BLEND),m=!1);return}if(m===!1&&(ne(i.BLEND),m=!0),L!==Tp){if(L!==g||Ze!==N){if((v!==yr||C!==yr)&&(i.blendEquation(i.FUNC_ADD),v=yr,C=yr),Ze)switch(L){case xo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ti:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",L);break}else switch(L){case xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",L);break}T=null,S=null,A=null,_=null,E.set(0,0,0),w=0,g=L,N=Ze}return}_e=_e||te,ve=ve||$,Be=Be||ge,(te!==v||_e!==C)&&(i.blendEquationSeparate(Ye[te],Ye[_e]),v=te,C=_e),($!==T||ge!==S||ve!==A||Be!==_)&&(i.blendFuncSeparate(Ee[$],Ee[ge],Ee[ve],Ee[Be]),T=$,S=ge,A=ve,_=Be),(lt.equals(E)===!1||xe!==w)&&(i.blendColor(lt.r,lt.g,lt.b,xe),E.copy(lt),w=xe),g=L,N=!1}function Le(L,te){L.side===en?ce(i.CULL_FACE):ne(i.CULL_FACE);let $=L.side===gn;te&&($=!$),et($),L.blending===xo&&L.transparent===!1?Re(_r):Re(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ge=L.stencilWrite;a.setTest(ge),ge&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),nt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function ie(L){L!==bp?(ne(i.CULL_FACE),L!==D&&(L===wh?i.cullFace(i.BACK):L===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),D=L}function St(L){L!==z&&(U&&i.lineWidth(L),z=L)}function nt(L,te,$){L?(ne(i.POLYGON_OFFSET_FILL),(P!==te||V!==$)&&(P=te,V=$,o.getReversed()&&(te=-te,$=-$),i.polygonOffset(te,$))):ce(i.POLYGON_OFFSET_FILL)}function Lt(L){L?ne(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Gt(L){L===void 0&&(L=i.TEXTURE0+H-1),j!==L&&(i.activeTexture(L),j=L)}function Wt(L,te,$){$===void 0&&(j===null?$=i.TEXTURE0+H-1:$=j);let ge=ae[$];ge===void 0&&(ge={type:void 0,texture:void 0},ae[$]=ge),(ge.type!==L||ge.texture!==te)&&(j!==$&&(i.activeTexture($),j=$),i.bindTexture(L,te||ee[L]),ge.type=L,ge.texture=te)}function B(){let L=ae[j];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function bt(){try{i.texSubImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function Me(){try{i.texSubImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function je(){try{i.texStorage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function I(){try{i.texStorage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function M(){try{i.texImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function W(){try{i.texImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function le(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function se(L,te){h[L]!==te&&(i.pixelStorei(L,te),h[L]=te)}function ye(L){X.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),X.copy(L))}function he(L){ue.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ue.copy(L))}function Z(L,te){let $=c.get(te);$===void 0&&($=new WeakMap,c.set(te,$));let ge=$.get(L);ge===void 0&&(ge=i.getUniformBlockIndex(te,L.name),i.uniformBlockBinding(te,ge,ge),$.set(L,ge))}function K(L,te,$){let _e=c.get(te).get(L);l[_e]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,$),l[_e]=$)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},j=null,ae={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,T=null,S=null,C=null,A=null,_=null,E=new De(0,0,0),w=0,N=!1,F=null,D=null,z=null,P=null,V=null,X.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:ce,bindFramebuffer:pe,drawBuffers:we,useProgram:Xe,setBlending:Re,setMaterial:Le,setFlipSided:et,setCullFace:ie,setLineWidth:St,setPolygonOffset:nt,setScissorTest:Lt,activeTexture:Gt,bindTexture:Wt,unbindTexture:B,compressedTexImage2D:pt,compressedTexImage3D:Nt,texImage2D:M,texImage3D:W,pixelStorei:se,getParameter:le,updateUBOMapping:Z,uniformBlockBinding:K,texStorage2D:je,texStorage3D:I,texSubImage2D:bt,texSubImage3D:Me,compressedTexSubImage2D:Jt,compressedTexSubImage3D:Ke,scissor:ye,viewport:he,reset:me}}function GM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,M){return m?new OffscreenCanvas(I,M):ro("canvas")}function v(I,M,W){let le=1,se=je(I);if((se.width>W||se.height>W)&&(le=W/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ye=Math.floor(le*se.width),he=Math.floor(le*se.height);d===void 0&&(d=g(ye,he));let Z=M?g(ye,he):d;return Z.width=ye,Z.height=he,Z.getContext("2d").drawImage(I,0,0,ye,he),We("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ye+"x"+he+")."),Z}else return"data"in I&&We("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function T(I){return I.generateMipmaps}function S(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(I,M,W,le,se,ye=!1){if(I!==null){if(i[I]!==void 0)return i[I];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let he;le&&(he=e.get("EXT_texture_norm16"),he||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===i.RED&&(W===i.FLOAT&&(Z=i.R32F),W===i.HALF_FLOAT&&(Z=i.R16F),W===i.UNSIGNED_BYTE&&(Z=i.R8),W===i.UNSIGNED_SHORT&&he&&(Z=he.R16_EXT),W===i.SHORT&&he&&(Z=he.R16_SNORM_EXT)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.R8UI),W===i.UNSIGNED_SHORT&&(Z=i.R16UI),W===i.UNSIGNED_INT&&(Z=i.R32UI),W===i.BYTE&&(Z=i.R8I),W===i.SHORT&&(Z=i.R16I),W===i.INT&&(Z=i.R32I)),M===i.RG&&(W===i.FLOAT&&(Z=i.RG32F),W===i.HALF_FLOAT&&(Z=i.RG16F),W===i.UNSIGNED_BYTE&&(Z=i.RG8),W===i.UNSIGNED_SHORT&&he&&(Z=he.RG16_EXT),W===i.SHORT&&he&&(Z=he.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.RG8UI),W===i.UNSIGNED_SHORT&&(Z=i.RG16UI),W===i.UNSIGNED_INT&&(Z=i.RG32UI),W===i.BYTE&&(Z=i.RG8I),W===i.SHORT&&(Z=i.RG16I),W===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),W===i.UNSIGNED_INT&&(Z=i.RGB32UI),W===i.BYTE&&(Z=i.RGB8I),W===i.SHORT&&(Z=i.RGB16I),W===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),W===i.UNSIGNED_INT&&(Z=i.RGBA32UI),W===i.BYTE&&(Z=i.RGBA8I),W===i.SHORT&&(Z=i.RGBA16I),W===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_SHORT&&he&&(Z=he.RGB16_EXT),W===i.SHORT&&he&&(Z=he.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),M===i.RGBA){let K=ye?ra:dt.getTransfer(se);W===i.FLOAT&&(Z=i.RGBA32F),W===i.HALF_FLOAT&&(Z=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Z=K===Dt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&he&&(Z=he.RGBA16_EXT),W===i.SHORT&&he&&(Z=he.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(I,M){let W;return I?M===null||M===Ai||M===Sr?W=i.DEPTH24_STENCIL8:M===ni?W=i.DEPTH32F_STENCIL8:M===vo&&(W=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===Sr?W=i.DEPTH_COMPONENT24:M===ni?W=i.DEPTH_COMPONENT32F:M===vo&&(W=i.DEPTH_COMPONENT16),W}function E(I,M){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==cn&&I.minFilter!==fn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function w(I){let M=new WeakRef(I);n.get(I).__ref=M,p.add(M),x.register(I,M,M)}function N(I){let M=n.get(I).__ref;M!==void 0&&(p.delete(M),x.unregister(M))}function F(I){z(I.target)}function D(I){P(I.target)}function z(I){I.removeEventListener("dispose",F),N(I),H(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function P(I){I.removeEventListener("dispose",D),N(I),Q(I)}function V(){for(let I of p){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):z(M))}p.clear(),h.clear()}function H(I){let M=n.get(I);if(M.__webglInit===void 0)return;let W=I.source,le=f.get(W);if(le){let se=le[M.__cacheKey];se.usedTimes--,se.usedTimes===0&&U(I),Object.keys(le).length===0&&f.delete(W)}n.remove(I)}function U(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let W=I.source,le=f.get(W);delete le[M.__cacheKey],o.memory.textures--}function Q(I){let M=n.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&z(W),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(M.__webglFramebuffer[se]))for(let ye=0;ye<M.__webglFramebuffer[se].length;ye++)i.deleteFramebuffer(M.__webglFramebuffer[se][ye]);else i.deleteFramebuffer(M.__webglFramebuffer[se]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[se])}else{if(Array.isArray(M.__webglFramebuffer))for(let se=0;se<M.__webglFramebuffer.length;se++)i.deleteFramebuffer(M.__webglFramebuffer[se]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let se=0;se<M.__webglColorRenderbuffer.length;se++)M.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[se]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let le=I.textures;for(let se=0,ye=le.length;se<ye;se++){let he=n.get(le[se]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(le[se])}n.remove(I)}let G=0;function j(){G=0}function ae(){return G}function be(I){G=I}function fe(){let I=G;return I>=s.maxTextures&&We("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}function X(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function ue(I,M){let W=n.get(I);if(I.isVideoTexture&&Jt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let le=I.image;if(le===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(W,I,M);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function de(I,M){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Le(W,I,M);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function ee(I,M){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Le(W,I,M);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function ne(I,M){let W=n.get(I);if(I.version>0&&W.__version!==I.version){et(W,I,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let ce={[Fi]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[no]:i.MIRRORED_REPEAT},pe={[cn]:i.NEAREST,[_l]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[yo]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},we={[Qp]:i.NEVER,[qh]:i.ALWAYS,[em]:i.LESS,[Wh]:i.LEQUAL,[tm]:i.EQUAL,[Xh]:i.GEQUAL,[nm]:i.GREATER,[im]:i.NOTEQUAL};function Xe(I,M){if(M.type===ni&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===fn||M.magFilter===yo||M.magFilter===Mr||M.magFilter===ui||M.minFilter===fn||M.minFilter===yo||M.minFilter===Mr||M.minFilter===ui)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ce[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ce[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ce[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,pe[M.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,pe[M.minFilter]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,we[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===cn||M.minFilter!==Mr&&M.minFilter!==ui||M.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ye(I,M){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",F),w(M));let le=M.source,se=f.get(le);se===void 0&&(se={},f.set(le,se));let ye=X(M);if(ye!==I.__cacheKey){se[ye]===void 0&&(se[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),se[ye].usedTimes++;let he=se[I.__cacheKey];he!==void 0&&(se[I.__cacheKey].usedTimes--,he.usedTimes===0&&U(M)),I.__cacheKey=ye,I.__webglTexture=se[ye].texture}return W}function Ee(I,M,W){return Math.floor(Math.floor(I/W)/M)}function Re(I,M,W,le){let ye=I.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,le,M.data);else{ye.sort((L,te)=>L.start-te.start);let he=0;for(let L=1;L<ye.length;L++){let te=ye[he],$=ye[L],ge=te.start+te.count,_e=Ee($.start,M.width,4),ve=Ee(te.start,M.width,4);$.start<=ge+1&&_e===ve&&Ee($.start+$.count-1,M.width,4)===_e?te.count=Math.max(te.count,$.start+$.count-te.start):(++he,ye[he]=$)}ye.length=he+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let L=0,te=ye.length;L<te;L++){let $=ye[L],ge=Math.floor($.start/4),_e=Math.ceil($.count/4),ve=ge%M.width,Be=Math.floor(ge/M.width),lt=_e,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,ve,Be,lt,xe,W,le,M.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function Le(I,M,W){let le=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=i.TEXTURE_3D);let se=Ye(I,M),ye=M.source;t.bindTexture(le,I.__webglTexture,i.TEXTURE0+W);let he=n.get(ye);if(ye.version!==he.__version||se===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let xe=dt.getPrimaries(dt.workingColorSpace),Ze=M.colorSpace===Ms?null:dt.getPrimaries(M.colorSpace),ct=M.colorSpace===Ms||xe===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let K=v(M.image,!1,s.maxTextureSize);K=Ke(M,K);let me=r.convert(M.format,M.colorSpace),L=r.convert(M.type),te=A(M.internalFormat,me,L,M.normalized,M.colorSpace,M.isVideoTexture);Xe(le,M);let $,ge=M.mipmaps,_e=M.isVideoTexture!==!0,ve=he.__version===void 0||se===!0,Be=ye.dataReady,lt=E(M,K);if(M.isDepthTexture)te=_(M.format===vs,M.type),ve&&(_e?t.texStorage2D(i.TEXTURE_2D,1,te,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,te,K.width,K.height,0,me,L,null));else if(M.isDataTexture)if(ge.length>0){_e&&ve&&t.texStorage2D(i.TEXTURE_2D,lt,te,ge[0].width,ge[0].height);for(let xe=0,Ze=ge.length;xe<Ze;xe++)$=ge[xe],_e?Be&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,$.width,$.height,me,L,$.data):t.texImage2D(i.TEXTURE_2D,xe,te,$.width,$.height,0,me,L,$.data);M.generateMipmaps=!1}else _e?(ve&&t.texStorage2D(i.TEXTURE_2D,lt,te,K.width,K.height),Be&&Re(M,K,me,L)):t.texImage2D(i.TEXTURE_2D,0,te,K.width,K.height,0,me,L,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){_e&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,te,ge[0].width,ge[0].height,K.depth);for(let xe=0,Ze=ge.length;xe<Ze;xe++)if($=ge[xe],M.format!==hi)if(me!==null)if(_e){if(Be)if(M.layerUpdates.size>0){let ct=nd($.width,$.height,M.format,M.type);for(let Ie of M.layerUpdates){let Et=$.data.subarray(Ie*ct/$.data.BYTES_PER_ELEMENT,(Ie+1)*ct/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ie,$.width,$.height,1,me,Et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,$.width,$.height,K.depth,me,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,te,$.width,$.height,K.depth,0,$.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,$.width,$.height,K.depth,me,L,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,te,$.width,$.height,K.depth,0,me,L,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{_e&&ve&&t.texStorage2D(i.TEXTURE_2D,lt,te,ge[0].width,ge[0].height);for(let xe=0,Ze=ge.length;xe<Ze;xe++)$=ge[xe],M.format!==hi?me!==null?_e?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,$.width,$.height,me,$.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,te,$.width,$.height,0,$.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Be&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,$.width,$.height,me,L,$.data):t.texImage2D(i.TEXTURE_2D,xe,te,$.width,$.height,0,me,L,$.data)}else if(M.isDataArrayTexture)if(_e){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,te,K.width,K.height,K.depth),Be)if(M.layerUpdates.size>0){let xe=nd(K.width,K.height,M.format,M.type);for(let Ze of M.layerUpdates){let ct=K.data.subarray(Ze*xe/K.data.BYTES_PER_ELEMENT,(Ze+1)*xe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,K.width,K.height,1,me,L,ct)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,me,L,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,K.width,K.height,K.depth,0,me,L,K.data);else if(M.isData3DTexture)_e?(ve&&t.texStorage3D(i.TEXTURE_3D,lt,te,K.width,K.height,K.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,me,L,K.data)):t.texImage3D(i.TEXTURE_3D,0,te,K.width,K.height,K.depth,0,me,L,K.data);else if(M.isFramebufferTexture){if(ve)if(_e)t.texStorage2D(i.TEXTURE_2D,lt,te,K.width,K.height);else{let xe=K.width,Ze=K.height;for(let ct=0;ct<lt;ct++)t.texImage2D(i.TEXTURE_2D,ct,te,xe,Ze,0,me,L,null),xe>>=1,Ze>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),K.parentNode!==xe){xe.appendChild(K),h.add(M),xe.onpaint=Ze=>{let ct=Ze.changedElements;for(let Ie of h)ct.includes(Ie.image)&&(Ie.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let ct=i.RGBA,Ie=i.RGBA,Et=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,Ie,Et,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(_e&&ve){let xe=je(ge[0]);t.texStorage2D(i.TEXTURE_2D,lt,te,xe.width,xe.height)}for(let xe=0,Ze=ge.length;xe<Ze;xe++)$=ge[xe],_e?Be&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,me,L,$):t.texImage2D(i.TEXTURE_2D,xe,te,me,L,$);M.generateMipmaps=!1}else if(_e){if(ve){let xe=je(K);t.texStorage2D(i.TEXTURE_2D,lt,te,xe.width,xe.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,L,K)}else t.texImage2D(i.TEXTURE_2D,0,te,me,L,K);T(M)&&M.mipmapsAutoUpdate===!0&&S(le),he.__version=ye.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function et(I,M,W){if(M.image.length!==6)return;let le=Ye(I,M),se=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let ye=n.get(se);if(se.version!==ye.__version||le===!0){t.activeTexture(i.TEXTURE0+W);let he=dt.getPrimaries(dt.workingColorSpace),Z=M.colorSpace===Ms?null:dt.getPrimaries(M.colorSpace),K=M.colorSpace===Ms||he===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let me=M.isCompressedTexture||M.image[0].isCompressedTexture,L=M.image[0]&&M.image[0].isDataTexture,te=[];for(let Ie=0;Ie<6;Ie++)!me&&!L?te[Ie]=v(M.image[Ie],!0,s.maxCubemapSize):te[Ie]=L?M.image[Ie].image:M.image[Ie],te[Ie]=Ke(M,te[Ie]);let $=te[0],ge=r.convert(M.format,M.colorSpace),_e=r.convert(M.type),ve=A(M.internalFormat,ge,_e,M.normalized,M.colorSpace),Be=M.isVideoTexture!==!0,lt=ye.__version===void 0||le===!0,xe=se.dataReady,Ze=E(M,$);Xe(i.TEXTURE_CUBE_MAP,M);let ct;if(M.isDepthTexture){if(ve=_(M.format===vs,M.type),lt)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,$.width,$.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,$.width,$.height,0,ge,_e,null)}else if(me){Be&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ve,$.width,$.height);for(let Ie=0;Ie<6;Ie++){ct=te[Ie].mipmaps;for(let Et=0;Et<ct.length;Et++){let sn=ct[Et];M.format!==hi?ge!==null?Be?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Et,0,0,sn.width,sn.height,ge,sn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Et,ve,sn.width,sn.height,0,sn.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Et,0,0,sn.width,sn.height,ge,_e,sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Et,ve,sn.width,sn.height,0,ge,_e,sn.data)}}}else{if(ct=M.mipmaps,Be&&lt){ct.length>0&&Ze++;let Ie=je(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ve,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(L){Be?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,te[Ie].width,te[Ie].height,ge,_e,te[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,te[Ie].width,te[Ie].height,0,ge,_e,te[Ie].data);for(let Et=0;Et<ct.length;Et++){let jn=ct[Et].image[Ie].image;Be?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Et+1,0,0,jn.width,jn.height,ge,_e,jn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Et+1,ve,jn.width,jn.height,0,ge,_e,jn.data)}}else{Be?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ge,_e,te[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,ge,_e,te[Ie]);for(let Et=0;Et<ct.length;Et++){let sn=ct[Et];Be?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Et+1,0,0,ge,_e,sn.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Et+1,ve,ge,_e,sn.image[Ie])}}}T(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ye.__version=se.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ie(I,M,W,le,se,ye){let he=r.convert(W.format,W.colorSpace),Z=r.convert(W.type),K=A(W.internalFormat,he,Z,W.normalized,W.colorSpace),me=n.get(M),L=n.get(W);if(L.__renderTarget=M,!me.__hasExternalTextures){let te=Math.max(1,M.width>>ye),$=Math.max(1,M.height>>ye);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ye,K,te,$,M.depth,0,he,Z,null):t.texImage2D(se,ye,K,te,$,0,he,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Me(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,se,L.__webglTexture,0,bt(M)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,se,L.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(I,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let le=M.depthTexture,se=le&&le.isDepthTexture?le.type:null,ye=_(M.stencilBuffer,se),he=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(M),ye,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(M),ye,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ye,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,I)}else{let le=M.textures;for(let se=0;se<le.length;se++){let ye=le[se],he=r.convert(ye.format,ye.colorSpace),Z=r.convert(ye.type),K=A(ye.internalFormat,he,Z,ye.normalized,ye.colorSpace);Me(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(M),K,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(M),K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(I,M,W){let le=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(M.depthTexture);se.__renderTarget=M;let ye=le?M.depthTexture.image[0]:M.depthTexture.image;(!se.__webglTexture||ye.width!==M.width||ye.height!==M.height)&&(ye.width=M.width,ye.height=M.height,M.depthTexture.needsUpdate=!0),le?ne(M.depthTexture,0):ue(M.depthTexture,0);let he=se.__webglTexture,Z=bt(M),K=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,me=M.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ls)Me(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,K,he,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,me,K,he,0);else if(M.depthTexture.format===vs)Me(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,K,he,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,me,K,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(I){let M=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let le=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){let se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),M.__depthDisposeCallback=se}M.__boundDepthTexture=le}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)nt(M.__webglFramebuffer[le],I,le);else I.texture.mipmaps.length>0?nt(M.__webglFramebuffer[0],I,0):nt(M.__webglFramebuffer,I,0);else if(W){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=i.createRenderbuffer(),St(M.__webglDepthbuffer[le],I,!1);else{let se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=M.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ye)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),St(M.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(I,M,W){let le=n.get(I);M!==void 0&&ie(le.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Lt(I)}function Wt(I){let M=I.texture,W=n.get(I),le=n.get(M);I.addEventListener("dispose",D),w(I);let se=I.textures,ye=I.isWebGLCubeRenderTarget===!0,he=se.length>1;if(he||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=M.version,o.memory.textures++),ye){W.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){W.__webglFramebuffer[Z]=[];for(let K=0;K<M.mipmaps.length;K++)W.__webglFramebuffer[Z][K]=i.createFramebuffer()}else W.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)W.__webglFramebuffer[Z]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(he)for(let Z=0,K=se.length;Z<K;Z++){let me=n.get(se[Z]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Me(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Z=0;Z<se.length;Z++){let K=se[Z];W.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);let me=r.convert(K.format,K.colorSpace),L=r.convert(K.type),te=A(K.internalFormat,me,L,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),$=bt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,te,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,W.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),St(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ie(W.__webglFramebuffer[Z][K],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else ie(W.__webglFramebuffer[Z],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Z=0,K=se.length;Z<K;Z++){let me=se[Z],L=n.get(me),te=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,L.__webglTexture),Xe(te,me),ie(W.__webglFramebuffer,I,me,i.COLOR_ATTACHMENT0+Z,te,0),T(me)&&S(te)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,le.__webglTexture),Xe(Z,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ie(W.__webglFramebuffer[K],I,M,i.COLOR_ATTACHMENT0,Z,K);else ie(W.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,Z,0);T(M)?S(Z):M.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Lt(I)}function B(I){let M=I.textures;for(let W=0,le=M.length;W<le;W++){let se=M[W];if(T(se)&&se.mipmapsAutoUpdate===!0){let ye=C(I),he=n.get(se).__webglTexture;t.bindTexture(ye,he),S(ye),t.unbindTexture()}}}let pt=[];function Nt(I){if(I.samples>0){if(Me(I)===!1){let M=I.textures,W=I.width,le=I.height,se=i.COLOR_BUFFER_BIT,ye=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(I),Z=M.length>1;if(Z)for(let me=0;me<M.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let me=0;me<M.length;me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[me]);let L=n.get(M[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,W,le,0,0,W,le,se,i.NEAREST),l===!0&&(pt.length=0,pt.push(i.COLOR_ATTACHMENT0+me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&pt.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let me=0;me<M.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,he.__webglColorRenderbuffer[me]);let L=n.get(M[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function bt(I){return Math.min(s.maxSamples,I.samples)}function Me(I){let M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Jt(I){let M=o.render.frame;u.get(I)!==M&&(u.set(I,M),I.update())}function Ke(I,M){let W=I.colorSpace,le=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Vn&&W!==Ms&&(dt.getTransfer(W)===Dt?(le!==hi||se!==Zn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",W)),M}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=j,this.getTextureUnits=ae,this.setTextureUnits=be,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=ee,this.setTextureCube=ne,this.rebindTextures=Gt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Me,this.dispose=V}function WM(i,e){function t(n,s=Ms){let r,o=dt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===vo)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===kh)return i.RGB;if(n===hi)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===El)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Ia)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll||n===Nl||n===Dl||n===Pa||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===Hl||n===zl||n===Vl||n===kl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===$l||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===eu||n===La||n===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var XM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qM=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bi({vertexShader:XM,fragmentShader:qM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Se(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new hd,g={},v=t.getContextAttributes(),T=null,S=null,C=[],A=[],_=new ke,E=null,w=null,N=new dn;N.viewport=new Ft;let F=new dn;F.viewport=new Ft;let D=[N,F],z=new dl,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ue=C[X];return ue===void 0&&(ue=new lo,C[X]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(X){let ue=C[X];return ue===void 0&&(ue=new lo,C[X]=ue),ue.getGripSpace()},this.getHand=function(X){let ue=C[X];return ue===void 0&&(ue=new lo,C[X]=ue),ue.getHandSpace()};function H(X){let ue=A.indexOf(X.inputSource);if(ue===-1)return;let de=C[ue];de!==void 0&&(de.update(X.inputSource,X.frame,c||o),de.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<C.length;X++){let ue=A[X];ue!==null&&(A[X]=null,C[X].disconnect(ue))}P=null,V=null,m.reset();for(let X in g)delete g[X];if(e.setRenderTarget(T),f=null,d=null,h=null,s=null,S=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),w!==null){let X=w.camera;X.fov=w.fov,X.zoom=w.zoom,X.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ee=null,ne=null;v.depth&&(ne=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=v.stencil?vs:ls,ee=v.stencil?Sr:Ai);let ce={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new ti(d.textureWidth,d.textureHeight,{format:hi,type:Zn,depthTexture:new ds(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new ti(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(X){for(let ue=0;ue<X.removed.length;ue++){let de=X.removed[ue],ee=A.indexOf(de);ee>=0&&(A[ee]=null,C[ee].disconnect(de))}for(let ue=0;ue<X.added.length;ue++){let de=X.added[ue],ee=A.indexOf(de);if(ee===-1){for(let ce=0;ce<C.length;ce++)if(ce>=A.length){A.push(de),ee=ce;break}else if(A[ce]===null){A[ce]=de,ee=ce;break}if(ee===-1)break}let ne=C[ee];ne&&ne.connect(de)}}function G(X,ue){ue===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ue.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ue=X.near,de=X.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(de=m.depthFar)),z.near=F.near=N.near=ue,z.far=F.far=N.far=de,(P!==z.near||V!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,V=z.far),z.layers.mask=X.layers.mask|6,N.layers.mask=z.layers.mask&-5,F.layers.mask=z.layers.mask&-3;let ee=X.parent,ne=z.cameras;G(z,ee);for(let ce=0;ce<ne.length;ce++)G(ne[ce],ee);z.projectionMatrix.copy(N.projectionMatrix),z.projectionMatrixInverse.copy(N.projectionMatrixInverse),w===null&&X.isPerspectiveCamera&&(w={camera:X,fov:X.fov,zoom:X.zoom}),j(X,z,ee)};function j(X,ue,de){de===null?X.matrix.copy(ue.matrixWorld):(X.matrix.copy(de.matrixWorld),X.matrix.invert(),X.matrix.multiply(ue.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ue.projectionMatrix),X.projectionMatrixInverse.copy(ue.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ar*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(X){return g[X]};let ae=null;function be(X,ue){if(u=ue.getViewerPose(c||o),p=ue,u!==null){let de=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ee=!1;de.length!==z.cameras.length&&(z.cameras.length=0,ee=!0);for(let we=0;we<de.length;we++){let Xe=de[we],Ye=null;if(f!==null)Ye=f.getViewport(Xe);else{let Re=h.getViewSubImage(d,Xe);Ye=Re.viewport,we===0&&(e.setRenderTargetTextures(S,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(S))}let Ee=D[we];Ee===void 0&&(Ee=new dn,Ee.layers.enable(we),Ee.viewport=new Ft,D[we]=Ee),Ee.matrix.fromArray(Xe.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Xe.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),we===0&&(z.matrix.copy(Ee.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ee===!0&&z.cameras.push(Ee)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let we=h.getDepthInformation(de[0]);we&&we.isValid&&we.texture&&m.init(we,s.renderState)}if(ne&&ne.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let we=0;we<de.length;we++){let Xe=de[we].camera;if(Xe){let Ye=g[Xe];Ye||(Ye=new ga,g[Xe]=Ye);let Ee=h.getCameraImage(Xe);Ye.sourceTexture=Ee}}}}for(let de=0;de<C.length;de++){let ee=A[de],ne=C[de];ee!==null&&ne!==void 0&&ne.update(ee,ue,c||o)}ae&&ae(X,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}let fe=new Dm;fe.setAnimationLoop(be),this.setAnimationLoop=function(X){ae=X},this.dispose=function(){}}},YM=new Je,Wm=new ot;Wm.set(-1,0,0,0,1,0,0,0,1);function ZM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Qh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,S=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(YM.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function KM(i,e,t,n){let s={},r={};function o(v,T){let S=T.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,T){let S=s[v.id];S===void 0&&(p(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",m));let C=T.program;n.updateUBOMapping(v,C);let A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let T=i.createBuffer(),S=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],S=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,_=S.length;A<_;A++){let E=S[A];if(Array.isArray(E))for(let w=0,N=E.length;w<N;w++)u(E[w],A,w,C);else u(E,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,T,S,C){if(d(v,T,S,C)===!0){let A=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let w=0;w<_.length;w++){let N=_[w],F=x(N,!0);h(N,v.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function h(v,T,S){typeof v=="number"||typeof v=="boolean"?T[S]=v:v.isMatrix3?(T[S]=v.elements[0],T[S+1]=v.elements[1],T[S+2]=v.elements[2],T[S+3]=0,T[S+4]=v.elements[3],T[S+5]=v.elements[4],T[S+6]=v.elements[5],T[S+7]=0,T[S+8]=v.elements[6],T[S+9]=v.elements[7],T[S+10]=v.elements[8],T[S+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-S),S):v.toArray(T,S)}function d(v,T,S,C){let A=v.value,_=T+"_"+S;if(Array.isArray(A)){C[_]===void 0&&(C[_]=[]);let E=C[_],w=!1;for(let N=0;N<A.length;N++)f(A[N],E,N)===!0&&(w=!0);return w}return f(A,C,_)}function f(v,T,S){if(T[S]===void 0)return typeof v=="number"||typeof v=="boolean"?T[S]=v:ArrayBuffer.isView(v)?T[S]=v.slice():T[S]=v.clone(),!0;{let C=T[S];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return T[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function p(v){let T=v.uniforms,S=0,C=16;for(let _=0,E=T.length;_<E;_++){let w=Array.isArray(T[_])?T[_]:[T[_]];for(let N=0,F=w.length;N<F;N++){let D=w[N],z=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(T[_])||Array.isArray(D.value),V=S;for(let U=0,Q=z.length;U<Q;U++){let G=z[U],j=x(G,P),ae=S%C,be=ae%j.boundary,fe=ae+be;S+=be,fe!==0&&C-fe<j.storage&&(S+=C-fe),U===0&&(V=S),S+=j.storage}let H=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new H((S-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}let A=S%C;return A>0&&(S+=C-A),v.__size=S,v.__cache={},this}function x(v,T){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var JM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function $M(){return Wi===null&&(Wi=new ho(JM,16,16,zs,Ri),Wi.name="DFG_LUT",Wi.minFilter=fn,Wi.magFilter=fn,Wi.wrapS=ai,Wi.wrapT=ai,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var au=class{constructor(e={}){let{canvas:t=sm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Zn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([wl,El,bl]),g=new Set([Zn,Ai,vo,Sr,vl,Ml]),v=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,A=null,_=[],E=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,F=!1,D=null,z=null,P=null,V=null;this._outputColorSpace=Pt;let H=0,U=0,Q=null,G=-1,j=null,ae=new Ft,be=new Ft,fe=null,X=new De(0),ue=0,de=t.width,ee=t.height,ne=1,ce=null,pe=null,we=new Ft(0,0,de,ee),Xe=new Ft(0,0,de,ee),Ye=!1,Ee=new Fs,Re=new el,Le=!1,et=!1,ie=new Je,St=new R,nt=new Ft,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function Wt(){return Q===null?ne:1}let B=n;function pt(b,O){return t.getContext(b,O)}let Nt,bt,Me,Jt,Ke,je,I,M,W,le,se,ye,he,Z,K,me,L,te,$,ge,_e,ve,Be;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),B===null){let O="webgl2";if(B=pt(O,b),B===null)throw pt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(b){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),tt("WebGLRenderer: "+b.message),b}function lt(){Nt=new cv(B),Nt.init(),_e=new WM(B,Nt),bt=new $y(B,Nt,e,_e),Me=new kM(B,Nt),bt.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),z=B.createFramebuffer(),P=B.createFramebuffer(),V=B.createFramebuffer(),Jt=new hv(B),Ke=new RM,je=new GM(B,Nt,Me,Ke,bt,_e,Jt),I=new av(N),M=new fx(B),ve=new Ky(B,M),W=new lv(B,M,Jt,ve),le=new fv(B,W,M,ve,Jt),te=new dv(B,bt,je),K=new jy(Ke),se=new AM(N,I,Nt,bt,ve,K),ye=new ZM(N,Ke),he=new IM,Z=new FM(Nt),L=new Zy(N,I,Me,le,p,l),me=new VM(N,le,bt),Be=new KM(B,Jt,bt,Me),$=new Jy(B,Nt,Jt),ge=new uv(B,Nt,Jt),Jt.programs=se.programs,N.capabilities=bt,N.extensions=Nt,N.properties=Ke,N.renderLists=he,N.shadowMap=me,N.state=Me,N.info=Jt}x!==Zn&&(w=new mv(x,t.width,t.height,a,s,r));let xe=new dd(N,B);this.xr=xe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=Nt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Nt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(b){b!==void 0&&(ne=b,this.setSize(de,ee,!1))},this.getSize=function(b){return b.set(de,ee)},this.setSize=function(b,O,J=!0){if(xe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}de=b,ee=O,t.width=Math.floor(b*ne),t.height=Math.floor(O*ne),J===!0&&(t.style.width=b+"px",t.style.height=O+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(de*ne,ee*ne).floor()},this.setDrawingBufferSize=function(b,O,J){de=b,ee=O,ne=J,t.width=Math.floor(b*J),t.height=Math.floor(O*J),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(x===Zn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ae)},this.getViewport=function(b){return b.copy(we)},this.setViewport=function(b,O,J,q){b.isVector4?we.set(b.x,b.y,b.z,b.w):we.set(b,O,J,q),Me.viewport(ae.copy(we).multiplyScalar(Wt()).round())},this.getScissor=function(b){return b.copy(Xe)},this.setScissor=function(b,O,J,q){b.isVector4?Xe.set(b.x,b.y,b.z,b.w):Xe.set(b,O,J,q),Me.scissor(be.copy(Xe).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(b){Me.setScissorTest(Ye=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){pe=b},this.getClearColor=function(b){return b.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,J=!0){let q=0;if(b){let Y=!1;if(Q!==null){let Te=Q.texture.format;Y=m.has(Te)}if(Y){let Te=Q.texture.type,Fe=g.has(Te),Ae=L.getClearColor(),Ne=L.getClearAlpha(),Ve=Ae.r,at=Ae.g,_t=Ae.b;Fe?(v[0]=Ve,v[1]=at,v[2]=_t,v[3]=Ne,B.clearBufferuiv(B.COLOR,0,v)):(T[0]=Ve,T[1]=at,T[2]=_t,T[3]=Ne,B.clearBufferiv(B.COLOR,0,T))}else q|=B.COLOR_BUFFER_BIT}O&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),L.dispose(),he.dispose(),Z.dispose(),je.dispose(),Ke.dispose(),I.dispose(),le.dispose(),W.dispose(),ve.dispose(),Be.dispose(),se.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",lc),xe.removeEventListener("sessionend",uc),ji.stop()};function Ze(b){b.preventDefault(),oa("WebGLRenderer: Context Lost."),F=!0}function ct(){oa("WebGLRenderer: Context Restored."),F=!1;let b=Jt.autoReset,O=me.enabled,J=me.autoUpdate,q=me.needsUpdate,Y=me.type;lt(),Jt.autoReset=b,me.enabled=O,me.autoUpdate=J,me.needsUpdate=q,me.type=Y}function Ie(b){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Et(b){let O=b.target;O.removeEventListener("dispose",Et),sn(O)}function sn(b){jn(b),Ke.remove(b)}function jn(b){let O=Ke.get(b).programs;O!==void 0&&(O.forEach(function(J){se.releaseProgram(J)}),b.isShaderMaterial&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,J,q,Y,Te){O===null&&(O=Lt);let Fe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ae=Ce(b,O,J,q,Y);Me.setMaterial(q,Fe);let Ne=J.index,Ve=1;if(q.wireframe===!0){if(Ne=W.getWireframeAttribute(J),Ne===void 0)return;Ve=2}let at=J.drawRange,_t=J.attributes.position,He=at.start*Ve,yt=(at.start+at.count)*Ve;Te!==null&&(He=Math.max(He,Te.start*Ve),yt=Math.min(yt,(Te.start+Te.count)*Ve)),Ne!==null?(He=Math.max(He,0),yt=Math.min(yt,Ne.count)):_t!=null&&(He=Math.max(He,0),yt=Math.min(yt,_t.count));let un=yt-He;if(un<0||un===1/0)return;ve.setup(Y,q,Ae,J,Ne);let Yt,Xt=$;if(Ne!==null&&(Yt=M.get(Ne),Xt=ge,Xt.setIndex(Yt)),Y.isMesh)q.wireframe===!0?(Me.setLineWidth(q.wireframeLinewidth*Wt()),Xt.setMode(B.LINES)):Xt.setMode(B.TRIANGLES);else if(Y.isLine){let Rn=q.linewidth;Rn===void 0&&(Rn=1),Me.setLineWidth(Rn*Wt()),Y.isLineSegments?Xt.setMode(B.LINES):Y.isLineLoop?Xt.setMode(B.LINE_LOOP):Xt.setMode(B.LINE_STRIP)}else Y.isPoints?Xt.setMode(B.POINTS):Y.isSprite&&Xt.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Xt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Rn=Y._multiDrawStarts,ze=Y._multiDrawCounts,Hn=Y._multiDrawCount,It=Ne?M.get(Ne).bytesPerElement:1,Js=Ke.get(q).currentProgram.getUniforms();for(let Cn=0;Cn<Hn;Cn++)Js.setValue(B,"_gl_DrawID",Cn),Xt.render(Rn[Cn]/It,ze[Cn])}else if(Y.isInstancedMesh)Xt.renderInstances(He,un,Y.count);else if(J.isInstancedBufferGeometry){let Rn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ze=Math.min(J.instanceCount,Rn);Xt.renderInstances(He,un,ze)}else Xt.render(He,un)};function Ks(b,O,J,q){D!==null&&b.isNodeMaterial&&D.setObject(q,b),Le===!0&&K.setState(b,J,!1),b.transparent===!0&&b.side===en&&b.forceSinglePass===!1?(b.side=gn,b.needsUpdate=!0,Ur(b,O,q),b.side=Vi,b.needsUpdate=!0,Ur(b,O,q),b.side=en):Ur(b,O,q)}this.compile=function(b,O,J=null){J===null&&(J=b),D!==null&&D.renderStart(b,O,J),A=Z.get(J),A.init(O),E.push(A),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),b!==J&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),A.setupLights(),D!==null&&D.updateLights(A.state.lightsArray),et=this.localClippingEnabled,Le=K.init(this.clippingPlanes,et),Le===!0&&K.setGlobalState(this.clippingPlanes,O),D!==null&&me.render(A.state.shadowsArray,J,O);let q=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Te=Y.material;if(Te)if(Array.isArray(Te))for(let Fe=0;Fe<Te.length;Fe++){let Ae=Te[Fe];Ks(Ae,J,O,Y),q.add(Ae)}else Ks(Te,J,O,Y),q.add(Te)}),A=E.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(b,O,J=null){let q=this.compile(b,O,J);return new Promise(Y=>{function Te(){if(q.forEach(function(Fe){let Ne=Ke.get(Fe).currentProgram;(Ne===void 0||Ne.isReady())&&q.delete(Fe)}),q.size===0){Y(b);return}setTimeout(Te,10)}Nt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Vo=null;function ko(b){Vo&&Vo(b)}function lc(){ji.stop()}function uc(){ji.start()}let ji=new Dm;ji.setAnimationLoop(ko),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(b){Vo=b,xe.setAnimationLoop(b),b===null?ji.stop():ji.start()},xe.addEventListener("sessionstart",lc),xe.addEventListener("sessionend",uc),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;D!==null&&D.renderStart(b,O);let J=xe.enabled===!0&&xe.isPresenting===!0,q=w!==null&&(Q===null||J)&&w.begin(N,Q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(O),O=xe.getCamera()),b.isScene===!0&&b.onBeforeRender(N,b,O,Q),A=Z.get(b,E.length),A.init(O),A.state.textureUnits=je.getTextureUnits(),E.push(A),ie.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Re.setFromArrayCamera(O):Ee.setFromProjectionMatrix(ie,ci,O.reversedDepth),et=this.localClippingEnabled,Le=K.init(this.clippingPlanes,et),C=he.get(b,_.length),C.init(),_.push(C),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Fe=N.xr.getDepthSensingMesh();Fe!==null&&Go(Fe,O,-1/0,N.sortObjects)}Go(b,O,0,N.sortObjects),C.finish(),D!==null&&D.updateLights(A.state.lightsArray),N.sortObjects===!0&&C.sort(ce,pe),Gt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Gt&&L.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),Le===!0&&K.beginShadows();let Y=A.state.shadowsArray;if(me.render(Y,b,O),Le===!0&&K.endShadows(),(q&&w.hasRenderPass())===!1){let Fe=C.opaque,Ae=C.transmissive;if(A.setupLights(),O.isArrayCamera){let Ne=O.cameras;if(Ae.length>0)for(let Ve=0,at=Ne.length;Ve<at;Ve++){let _t=Ne[Ve];Nr(Fe,Ae,b,_t)}Gt&&L.render(b);for(let Ve=0,at=Ne.length;Ve<at;Ve++){let _t=Ne[Ve];Qi(C,b,_t,_t.viewport)}}else Ae.length>0&&Nr(Fe,Ae,b,O),Gt&&L.render(b),Qi(C,b,O)}Q!==null&&U===0&&(je.updateMultisampleRenderTarget(Q),je.updateRenderTargetMipmap(Q)),q&&w.end(N),b.isScene===!0&&b.onAfterRender(N,b,O),ve.resetDefaultState(),G=-1,j=null,E.pop(),E.length>0?(A=E[E.length-1],je.setTextureUnits(A.state.textureUnits),Le===!0&&K.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,D!==null&&D.renderEnd()};function Go(b,O,J,q){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)J=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let Fe=O.isArrayCamera?Re:Ee;if(!b.frustumCulled||b.intersectsFrustum(Fe)){q&&nt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ie);let Ae=le.update(b),Ne=b.material;Ne.visible&&C.push(b,Ae,Ne,J,nt.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){let Fe=O.isArrayCamera?Re:Ee;if(!b.frustumCulled||b.intersectsFrustum(Fe)){let Ae=le.update(b),Ne=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),nt.copy(b.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),nt.copy(Ae.boundingSphere.center)),nt.applyMatrix4(b.matrixWorld).applyMatrix4(ie)),Array.isArray(Ne)){let Ve=Ae.groups;for(let at=0,_t=Ve.length;at<_t;at++){let He=Ve[at],yt=Ne[He.materialIndex];yt&&yt.visible&&C.push(b,Ae,yt,J,nt.z,He,O)}}else Ne.visible&&C.push(b,Ae,Ne,J,nt.z,null,O)}}}let Te=b.children;for(let Fe=0,Ae=Te.length;Fe<Ae;Fe++)Go(Te[Fe],O,J,q)}function Qi(b,O,J,q){let{opaque:Y,transmissive:Te,transparent:Fe}=b;A.setupLightsView(J),Le===!0&&K.setGlobalState(N.clippingPlanes,J),q&&Me.viewport(ae.copy(q)),Y.length>0&&Dr(Y,O,J),Te.length>0&&Dr(Te,O,J),Fe.length>0&&Dr(Fe,O,J),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Nr(b,O,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){let He=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new ti(1,1,{generateMipmaps:!0,type:He?Ri:Zn,minFilter:ui,samples:Math.max(4,bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Te=A.state.transmissionRenderTarget[q.id],Fe=q.viewport||ae;Te.setSize(Fe.z*N.transmissionResolutionScale,Fe.w*N.transmissionResolutionScale);let Ae=N.getRenderTarget(),Ne=N.getActiveCubeFace(),Ve=N.getActiveMipmapLevel();N.setRenderTarget(Te),N.getClearColor(X),ue=N.getClearAlpha(),ue<1&&N.setClearColor(16777215,.5),N.clear(),Gt&&L.render(J);let at=N.toneMapping;N.toneMapping=ki;let _t=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),Le===!0&&K.setGlobalState(N.clippingPlanes,q),Dr(b,J,q),je.updateMultisampleRenderTarget(Te),je.updateRenderTargetMipmap(Te),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let yt=0,un=O.length;yt<un;yt++){let Yt=O[yt],{object:Xt,geometry:Rn,material:ze,group:Hn}=Yt;if(ze.side===en&&Xt.layers.test(q.layers)){let It=ze.side;ze.side=gn,ze.needsUpdate=!0,hc(Xt,J,q,Rn,ze,Hn),ze.side=It,ze.needsUpdate=!0,He=!0}}He===!0&&(je.updateMultisampleRenderTarget(Te),je.updateRenderTargetMipmap(Te))}N.setRenderTarget(Ae,Ne,Ve),N.setClearColor(X,ue),_t!==void 0&&(q.viewport=_t),N.toneMapping=at}function Dr(b,O,J){let q=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Te=b.length;Y<Te;Y++){let Fe=b[Y],{object:Ae,geometry:Ne,group:Ve}=Fe,at=Fe.material;at.allowOverride===!0&&q!==null&&(at=q),Ae.layers.test(J.layers)&&hc(Ae,O,J,Ne,at,Ve)}}function hc(b,O,J,q,Y,Te){D!==null&&Y.isNodeMaterial&&D.setObject(b,Y),b.onBeforeRender(N,O,J,q,Y,Te),b.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(N,O,J,q,b,Te),Y.transparent===!0&&Y.side===en&&Y.forceSinglePass===!1?(Y.side=gn,Y.needsUpdate=!0,N.renderBufferDirect(J,O,q,Y,b,Te),Y.side=Vi,Y.needsUpdate=!0,N.renderBufferDirect(J,O,q,Y,b,Te),Y.side=en):N.renderBufferDirect(J,O,q,Y,b,Te),b.onAfterRender(N,O,J,q,Y,Te)}function dc(b){let O=0;for(let J of b)J.texture!==null&&O++;return O}function Ur(b,O,J){O.isScene!==!0&&(O=Lt);let q=Ke.get(b),Y=A.state.lights,Te=A.state.shadowsArray,Fe=Y.state.version,Ae=se.getParameters(b,Y.state,Te,O,J,A.state.lightProbeGridArray),Ne=se.getProgramCacheKey(Ae),Ve=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let at=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=I.get(b.envMap||q.environment,at),q.envMapRotation=q.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Ve===void 0&&(b.addEventListener("dispose",Et),Ve=new Map,q.programs=Ve,q.programVariants=new Map);let _t=Ve.get(Ne);if(_t!==void 0){if(q.currentProgram===_t&&q.lightsStateVersion===Fe)return oe(b,Ae),_t}else Ae.uniforms=se.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,J,Ae),b.onBeforeCompile(Ae,N),_t=se.acquireProgram(Ae,Ne),Ve.set(Ne,_t),q.uniforms=Ae.uniforms;let He=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(He.clippingPlanes=K.uniform),oe(b,Ae),q.needsLights=it(b),q.lightsStateVersion=Fe,q.needsLights&&(He.ambientLightColor.value=Y.state.ambient,He.lightProbe.value=Y.state.probe,He.sunLights.value=Y.state.sun,He.sunLightShadows.value=Y.state.sunShadow,He.directionalLights.value=Y.state.directional,He.directionalLightShadows.value=Y.state.directionalShadow,He.spotLights.value=Y.state.spot,He.spotLightShadows.value=Y.state.spotShadow,He.rectAreaLights.value=Y.state.rectArea,He.ltc_1.value=Y.state.rectAreaLTC1,He.ltc_2.value=Y.state.rectAreaLTC2,He.pointLights.value=Y.state.point,He.pointLightShadows.value=Y.state.pointShadow,He.hemisphereLights.value=Y.state.hemi,He.sunShadowMatrix.value=Y.state.sunShadowMatrix,He.sunShadowCascade.value=Y.state.sunShadowCascade,He.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,He.spotLightMatrix.value=Y.state.spotLightMatrix,He.spotLightMap.value=Y.state.spotLightMap,He.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=dc(A.state.lightProbeGridArray),q.currentProgram=_t,q.uniformsList=null,_t}function k(b,O,J,q,Y){let Te=Ke.get(b),Fe=Te.currentProgram.id+","+q+","+Y,Ae=Te.programVariants.get(Fe);return Ae===void 0?(Ae=Ur(b,O,J),Te.programVariants.set(Fe,Ae)):(Te.currentProgram=Ae,Te.uniformsList=null,Te.outputColorSpace=q,Te.toneMapping=Y),Ae}function re(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=So.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function oe(b,O){let J=Ke.get(b);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Ce(b,O,J,q,Y){O.isScene!==!0&&(O=Lt),je.resetTextureUnits();let Te=O.fog,Fe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Ae=Q===null?N.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:dt.workingColorSpace,Ne=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ve=I.get(q.envMap||Fe,Ne),at=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,_t=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),He=!!J.morphAttributes.position,yt=!!J.morphAttributes.normal,un=!!J.morphAttributes.color,Yt=ki;q.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Yt=N.toneMapping);let Xt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Rn=Xt!==void 0?Xt.length:0,ze=Ke.get(q),Hn=A.state.lights;if(Le===!0&&(et===!0||b!==j)){let Qt=b===j&&q.id===G;K.setState(q,b,Qt)}let It=!1,Js=!1;q.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Hn.state.version||Y.isBatchedMesh&&ze.batching===!1||!Y.isBatchedMesh&&ze.batching===!0||Y.isBatchedMesh&&ze.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ze.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ze.instancing===!1||!Y.isInstancedMesh&&ze.instancing===!0||Y.isSkinnedMesh&&ze.skinning===!1||!Y.isSkinnedMesh&&ze.skinning===!0||Y.isInstancedMesh&&ze.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ze.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ze.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ze.instancingMorph===!1&&Y.morphTexture!==null||ze.envMap!==Ve||q.fog===!0&&ze.fog!==Te||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==K.numPlanes||ze.numIntersection!==K.numIntersection)||ze.vertexAlphas!==at||ze.vertexTangents!==_t||ze.morphTargets!==He||ze.morphNormals!==yt||ze.morphColors!==un||ze.morphTargetsCount!==Rn||ze.numLightProbeGrids!==dc(A.state.lightProbeGridArray)?It=!0:(ze.outputColorSpace!==Ae||ze.toneMapping!==Yt)&&(Js=!0):(It=!0,ze.__version=q.version);let Cn=ze.currentProgram;(It===!0||Js===!0)&&(Cn=Js===!0?k(q,O,Y,Ae,Yt):Ur(q,O,Y),D&&q.isNodeMaterial&&D.onUpdateProgram(q,Cn,ze));let fc=!1,As=!1,$s=!1,wt=Cn.getUniforms(),wn=ze.uniforms;if(Me.useProgram(Cn.program)&&(fc=!0,As=!0,$s=!0),q.id!==G&&(G=q.id,As=!0),fc||j!==b){Me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),wt.setValue(B,"projectionMatrix",b.projectionMatrix),wt.setValue(B,"viewMatrix",b.matrixWorldInverse);let vn=wt.map.cameraPosition;vn!==void 0&&vn.setValue(B,St.setFromMatrixPosition(b.matrixWorld)),bt.logarithmicDepthBuffer&&wt.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&wt.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),j!==b&&(j=b,As=!0,$s=!0)}if(ze.needsLights&&(Hn.state.sunShadowMap.length>0&&wt.setValue(B,"sunShadowMap",Hn.state.sunShadowMap,je),Hn.state.directionalShadowMap.length>0&&wt.setValue(B,"directionalShadowMap",Hn.state.directionalShadowMap,je),Hn.state.spotShadowMap.length>0&&wt.setValue(B,"spotShadowMap",Hn.state.spotShadowMap,je),Hn.state.pointShadowMap.length>0&&wt.setValue(B,"pointShadowMap",Hn.state.pointShadowMap,je)),Y.isSkinnedMesh){wt.setOptional(B,Y,"bindMatrix"),wt.setOptional(B,Y,"bindMatrixInverse");let Qt=Y.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),wt.setValue(B,"boneTexture",Qt.boneTexture,je))}Y.isBatchedMesh&&(wt.setOptional(B,Y,"batchingTexture"),wt.setValue(B,"batchingTexture",Y._matricesTexture,je),wt.setOptional(B,Y,"batchingIdTexture"),wt.setValue(B,"batchingIdTexture",Y._indirectTexture,je),wt.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&wt.setValue(B,"batchingColorTexture",Y._colorsTexture,je));let _i=J.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&te.update(Y,J,Cn),(As||ze.receiveShadow!==Y.receiveShadow)&&(ze.receiveShadow=Y.receiveShadow,wt.setValue(B,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(wn.envMapIntensity.value=O.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=$M()),As){if(wt.setValue(B,"toneMappingExposure",N.toneMappingExposure),ze.needsLights&&st(wn,$s),Te&&q.fog===!0&&ye.refreshFogUniforms(wn,Te),ye.refreshMaterialUniforms(wn,q,ne,ee,A.state.transmissionRenderTarget[b.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Qt=S,vn=0;for(let es of A.state.lightProbeGridArray)es.texture!==null&&(Qt.textures[vn]=es.texture,Qt.min[vn]=es.boundingBox.min,Qt.max[vn]=es.boundingBox.max,Qt.resolution[vn]=es.resolution,vn++);for(let es in Qt)Qt[es].length=vn;wn.probesSH.value=Qt.textures,wn.probesMin.value=Qt.min,wn.probesMax.value=Qt.max,wn.probesResolution.value=Qt.resolution}So.upload(B,re(ze),wn,je)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(So.upload(B,re(ze),wn,je),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&wt.setValue(B,"center",Y.center),wt.setValue(B,"modelViewMatrix",Y.modelViewMatrix),wt.setValue(B,"normalMatrix",Y.normalMatrix),wt.setValue(B,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Qt=q.uniformsGroups;for(let vn=0,es=Qt.length;vn<es;vn++){let Lf=Qt[vn];Be.update(Lf,Cn),Be.bind(Lf,Cn)}}return Cn}function st(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function it(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(b,O,J){let q=Ke.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ke.get(b.texture).__webglTexture=O,Ke.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let J=Ke.get(b);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,J=0){Q=b,H=O,U=J;let q=null,Y=!1,Te=!1;if(b){let Ae=Ke.get(b);if(Ae.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(B.FRAMEBUFFER,Ae.__webglFramebuffer),ae.copy(b.viewport),be.copy(b.scissor),fe=b.scissorTest,Me.viewport(ae),Me.scissor(be),Me.setScissorTest(fe),G=-1;return}else if(Ae.__webglFramebuffer===void 0)je.setupRenderTarget(b);else if(Ae.__hasExternalTextures)je.rebindTextures(b,Ke.get(b.texture).__webglTexture,Ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let at=b.depthTexture;if(Ae.__boundDepthTexture!==at){if(at!==null&&Ke.has(at)&&(b.width!==at.image.width||b.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(b)}}let Ne=b.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Te=!0);let Ve=Ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[O])?q=Ve[O][J]:q=Ve[O],Y=!0):b.samples>0&&je.useMultisampledRTT(b)===!1?q=Ke.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?q=Ve[J]:q=Ve,ae.copy(b.viewport),be.copy(b.scissor),fe=b.scissorTest}else ae.copy(we).multiplyScalar(ne).floor(),be.copy(Xe).multiplyScalar(ne).floor(),fe=Ye;if(J!==0&&(q=z),Me.bindFramebuffer(B.FRAMEBUFFER,q)&&Me.drawBuffers(b,q),Me.viewport(ae),Me.scissor(be),Me.setScissorTest(fe),Y){let Ae=Ke.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ae.__webglTexture,J)}else if(Te){let Ae=O;for(let Ne=0;Ne<b.textures.length;Ne++){let Ve=Ke.get(b.textures[Ne]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ne,Ve.__webglTexture,J,Ae)}}else if(b!==null&&J!==0){let Ae=Ke.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ae.__webglTexture,J)}G=-1};function vt(b){let O=Ke.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=bt.textureFormatReadable(b.format),O.__typeReadable=bt.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,J,q,Y,Te,Fe,Ae=0){if(!(b&&b.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ne=Ne[Fe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){Me.bindFramebuffer(B.FRAMEBUFFER,Ne);try{let Ve=b.textures[Ae],at=Ve.format,_t=Ve.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let He=vt(Ve);if(He.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-q&&J>=0&&J<=b.height-Y&&B.readPixels(O,J,q,Y,_e.convert(at),_e.convert(_t),Te)}finally{let Ve=Q!==null?Ke.get(Q).__webglFramebuffer:null;Me.bindFramebuffer(B.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(b,O,J,q,Y,Te,Fe,Ae=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ne=Ne[Fe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(O>=0&&O<=b.width-q&&J>=0&&J<=b.height-Y){Me.bindFramebuffer(B.FRAMEBUFFER,Ne);let Ve=b.textures[Ae],at=Ve.format,_t=Ve.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let He=vt(Ve);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,yt),B.bufferData(B.PIXEL_PACK_BUFFER,Te.byteLength,B.STREAM_READ),B.readPixels(O,J,q,Y,_e.convert(at),_e.convert(_t),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let un=Q!==null?Ke.get(Q).__webglFramebuffer:null;Me.bindFramebuffer(B.FRAMEBUFFER,un);let Yt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await om(B,Yt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,yt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Te),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(yt),B.deleteSync(Yt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,J=0){let q=Math.pow(2,-J),Y=Math.floor(b.image.width*q),Te=Math.floor(b.image.height*q),Fe=O!==null?O.x:0,Ae=O!==null?O.y:0;je.setTexture2D(b,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Fe,Ae,Y,Te),Me.unbindTexture()},this.copyTextureToTexture=function(b,O,J=null,q=null,Y=0,Te=0){let Fe,Ae,Ne,Ve,at,_t,He,yt,un,Yt=b.isCompressedTexture?b.mipmaps[Te]:b.image;if(J!==null)Fe=J.max.x-J.min.x,Ae=J.max.y-J.min.y,Ne=J.isBox3?J.max.z-J.min.z:1,Ve=J.min.x,at=J.min.y,_t=J.isBox3?J.min.z:0;else{let wt=Math.pow(2,-Y);Fe=Math.floor(Yt.width*wt),Ae=Math.floor(Yt.height*wt),b.isDataArrayTexture?Ne=Yt.depth:b.isData3DTexture?Ne=Math.floor(Yt.depth*wt):Ne=1,Ve=0,at=0,_t=0}q!==null?(He=q.x,yt=q.y,un=q.z):(He=0,yt=0,un=0);let Xt=_e.convert(O.format),Rn=_e.convert(O.type),ze;O.isData3DTexture?(je.setTexture3D(O,0),ze=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(je.setTexture2DArray(O,0),ze=B.TEXTURE_2D_ARRAY):(je.setTexture2D(O,0),ze=B.TEXTURE_2D),Me.activeTexture(B.TEXTURE0),Me.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),Me.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Me.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Hn=Me.getParameter(B.UNPACK_ROW_LENGTH),It=Me.getParameter(B.UNPACK_IMAGE_HEIGHT),Js=Me.getParameter(B.UNPACK_SKIP_PIXELS),Cn=Me.getParameter(B.UNPACK_SKIP_ROWS),fc=Me.getParameter(B.UNPACK_SKIP_IMAGES);Me.pixelStorei(B.UNPACK_ROW_LENGTH,Yt.width),Me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Yt.height),Me.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),Me.pixelStorei(B.UNPACK_SKIP_ROWS,at),Me.pixelStorei(B.UNPACK_SKIP_IMAGES,_t);let As=b.isDataArrayTexture||b.isData3DTexture,$s=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let wt=Ke.get(b),wn=Ke.get(O),_i=Ke.get(wt.__renderTarget),Qt=Ke.get(wn.__renderTarget);Me.bindFramebuffer(B.READ_FRAMEBUFFER,_i.__webglFramebuffer),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let vn=0;vn<Ne;vn++)As&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ke.get(b).__webglTexture,Y,_t+vn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ke.get(O).__webglTexture,Te,un+vn)),B.blitFramebuffer(Ve,at,Ve+Fe,at+Ae,He,yt,He+Fe,yt+Ae,B.DEPTH_BUFFER_BIT,B.NEAREST);Me.bindFramebuffer(B.READ_FRAMEBUFFER,null),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||Ke.has(b)){let wt=Ke.get(b),wn=Ke.get(O);Me.bindFramebuffer(B.READ_FRAMEBUFFER,P),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,V);for(let _i=0;_i<Ne;_i++)As?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wt.__webglTexture,Y,_t+_i):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wt.__webglTexture,Y),$s?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wn.__webglTexture,Te,un+_i):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wn.__webglTexture,Te),Y!==0?B.blitFramebuffer(Ve,at,Ve+Fe,at+Ae,He,yt,He+Fe,yt+Ae,B.COLOR_BUFFER_BIT,B.NEAREST):$s?B.copyTexSubImage3D(ze,Te,He,yt,un+_i,Ve,at,Fe,Ae):B.copyTexSubImage2D(ze,Te,He,yt,Ve,at,Fe,Ae);Me.bindFramebuffer(B.READ_FRAMEBUFFER,null),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else $s?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(ze,Te,He,yt,un,Fe,Ae,Ne,Xt,Rn,Yt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(ze,Te,He,yt,un,Fe,Ae,Ne,Xt,Yt.data):B.texSubImage3D(ze,Te,He,yt,un,Fe,Ae,Ne,Xt,Rn,Yt):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Te,He,yt,Fe,Ae,Xt,Rn,Yt.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Te,He,yt,Yt.width,Yt.height,Xt,Yt.data):B.texSubImage2D(B.TEXTURE_2D,Te,He,yt,Fe,Ae,Xt,Rn,Yt);Me.pixelStorei(B.UNPACK_ROW_LENGTH,Hn),Me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It),Me.pixelStorei(B.UNPACK_SKIP_PIXELS,Js),Me.pixelStorei(B.UNPACK_SKIP_ROWS,Cn),Me.pixelStorei(B.UNPACK_SKIP_IMAGES,fc),Te===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(ze),Me.unbindTexture()},this.initRenderTarget=function(b){Ke.get(b).__webglFramebuffer===void 0&&je.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?je.setTextureCube(b,0):b.isData3DTexture?je.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?je.setTexture2DArray(b,0):je.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){H=0,U=0,Q=null,Me.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Er(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new qt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Xm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let p=Xm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Xm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new $t(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let x=u.getComponent(d,p);a.setComponent(d+h,p,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function fd(i,e){if(e===Gh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Mo||e===Na){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Mo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ks(i){let e=new Map,t=new Map,n=i.clone();return qm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function qm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)qm(i.children[n],e.children[n],t)}var Ci=class extends zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new hu(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new hu(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=_s.extractUrlBase(e);o=_s.resolveURL(c,this.path)}else o=_s.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new fo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===$m){try{o[ft.KHR_BINARY_GLTF]=new Ud(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ft.KHR_MATERIALS_UNLIT:o[h]=new _d;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[h]=new Fd(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[h]=new Od;break;case ft.KHR_MESH_QUANTIZATION:o[h]=new Bd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function jM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function tn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xd=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new De(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Vn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Hs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new gr(u),c.distance=h;break;case"spot":c=new mr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),qi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},_d=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,n){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Vn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(r,r)}return Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},bd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Pt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],Vn),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Rd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],Vn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Pt)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ld=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Nd=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},hu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Dd=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let x=new Je,m=new R,g=new rt,v=new R(1,1,1),T=new Nn(p.geometry,p.material,d);for(let C=0;C<d;C++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,C),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,C),l.SCALE&&v.fromBufferAttribute(l.SCALE,C),T.setMatrixAt(C,x.compose(m,g,v));let S=null;for(let C in l)if(C==="_COLOR_0"){let A=l[C];T.instanceColor=new us(A.array,A.itemSize,A.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(S===null){let _=T.geometry;S=new qt,S.name=_.name;for(let E in _.attributes)S.setAttribute(E,_.attributes[E]);for(let E in _.morphAttributes)S.morphAttributes[E]=_.morphAttributes[E];_.index!==null&&S.setIndex(_.index),S.morphTargetsRelative=_.morphTargetsRelative;for(let E of _.groups)S.addGroup(E.start,E.count,E.materialIndex);_.boundingBox!==null&&(S.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(S.boundingSphere=_.boundingSphere.clone()),S.drawRange.start=_.drawRange.start,S.drawRange.count=_.drawRange.count,S.userData=Object.assign({},_.userData),T.geometry=S}let A=l[C];S.setAttribute(C,new us(A.array,A.itemSize,A.normalized))}Ot.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},$m="glTF",za=12,Ym={JSON:1313821514,BIN:5130562},Ud=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$m)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-za,r=new DataView(e,za),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ym.JSON){let c=new Uint8Array(e,za+o,a);this.content=n.decode(c)}else if(l===Ym.BIN){let c=za+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=zd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=zd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=wo[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}h(f)},a,c,Vn,d)})})}},Od=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Bd=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},du=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,v=1-m,T=g-d+h;for(let S=0;S!==a;S++){let C=o[x+S+a],A=o[x+S+l]*u,_=o[p+S+a],E=o[p+S]*u;r[S]=v*C+T*A+m*_+g*E}return r}},QM=new rt,Hd=class extends du{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return QM.fromArray(r).normalize().toArray(r),r}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zm={9728:cn,9729:fn,9984:_l,9985:yo,9986:Mr,9987:ui},Km={33071:ai,33648:no,10497:Fi},pd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},eS={CUBICSPLINE:void 0,LINEAR:or,STEP:rr},md={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function tS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new mt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vi})),i.DefaultMaterial}function wr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function nS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function iS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sS(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gd(t.attributes):e=i.indices+":"+gd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gd(i.targets[n]);return e}function gd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Vd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var oS=new Je,kd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ya(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return wr(r,a,s),qi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(_s.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=pd[s.type],a=wo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new $t(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=pd[s.type],c=wo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(f&&f!==h){let g=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,T=t.cache.get(v);T||(x=new c(a,g*f,s.count*f/u),T=new lr(x,f/u),t.cache.add(v,T)),m=new Ds(T,l,d%f/u,p)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),m=new $t(x,l,p);if(s.sparse!==void 0){let g=pd.SCALAR,v=wo[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,C=new v(o[1],T,s.sparse.count*g),A=new c(o[2],S,s.sparse.count*l);a!==null&&(m=new $t(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,E=C.length;_<E;_++){let w=C[_];if(m.setX(w,A[_*l]),l>=2&&m.setY(w,A[_*l+1]),l>=3&&m.setZ(w,A[_*l+2]),l>=4&&m.setW(w,A[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Zm[d.magFilter]||fn,u.minFilter=Zm[d.minFilter]||ui,u.wrapS=Km[d.wrapS]||Fi,u.wrapT=Km[d.wrapT]||Fi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==cn&&u.minFilter!==fn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new pn(m);g.needsUpdate=!0,f(g)}),t.load(_s.resolveURL(d,r.path),x,void 0,p)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),qi(d,o),d.userData.mimeType=o.mimeType||rS(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Oi,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Os,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return mt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let h=s[ft.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new De(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Vn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Pt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=en);let u=r.alphaMode||md.OPAQUE;if(u===md.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===md.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Mt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ke(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Mt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Mt){let h=r.emissiveFactor;a.emissive=new De().setRGB(h[0],h[1],h[2],Vn)}return r.emissiveTexture!==void 0&&o!==Mt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),qi(h,r),t.associations.set(h,{materials:e}),r.extensions&&wr(s,h,r),h})}createUniqueName(e){let t=Ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Jm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=sS(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Jm(new qt,c,t),c.mode===di.TRIANGLE_STRIP?d=d.then(f=>fd(f,Na)):c.mode===di.TRIANGLE_FAN&&(d=d.then(f=>fd(f,Mo))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?tS(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],m=o[f],g,v=c[f];if(m.mode===di.TRIANGLES||m.mode===di.TRIANGLE_STRIP||m.mode===di.TRIANGLE_FAN||m.mode===void 0){let T=r.isSkinnedMesh===!0,S=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");T&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&S?new ha(x,v):new Se(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===di.LINES)g=new hr(x,v);else if(m.mode===di.LINE_STRIP)g=new ur(x,v);else if(m.mode===di.LINE_LOOP)g=new fa(x,v);else if(m.mode===di.POINTS)g=new hs(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&iS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),qi(g,r),m.extensions&&wr(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&wr(s,h[0],r),h[0];let d=new Tt;r.extensions&&wr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new dn(su.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new xr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Je;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new da(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],x=f.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let T=0,S=d.length;T<S;T++){let C=d[T],A=f[T],_=p[T],E=x[T],w=m[T];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let N=n._createAnimationTracks(C,A,_,E,w);if(N)for(let F=0;F<N.length;F++)g.push(N[F])}let v=new fr(r,void 0,g);return qi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,oS)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new R().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new uo:c.length>1?u=new Tt:c.length===1?u=c[0]:u=new Ot,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),qi(u,r),r.extensions&&wr(n,u,r),r.matrix!==void 0){let h=new Je;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Tt;n.name&&(r.name=s.createUniqueName(n.name)),qi(r,n),n.extensions&&wr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(ks(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Ln||d instanceof pn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Gs[r.path]===Gs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Gs[r.path]){case Gs.weights:u=ms;break;case Gs.rotation:u=gs;break;case Gs.translation:case Gs.scale:u=Bs;break;default:n.itemSize===1?u=ms:u=Bs;break}let h=s.interpolation!==void 0?eS[s.interpolation]:or,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new u(l[f]+"."+Gs[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gs?Hd:du;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function aS(i,e,t){let n=e.attributes,s=new rn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){let u=Vd(wo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new R,l=new R;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Vd(wo[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new qn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Jm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=zd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return dt.workingColorSpace!==Vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),qi(i,e),aS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?nS(i,e.targets,t):i})}function jm(i,e){let t=i.geometry,n=t.attributes.position,s=i.skeleton,r=D=>s.bones.findIndex(z=>D.test(z.name)),o=D=>new R().setFromMatrixPosition(s.boneInverses[D].clone().invert()),a=r(/Head$/),l=r(/Neck$/),c=r(/LeftShoulder$/),u=r(/RightShoulder$/),h=r(/LeftFoot$/),d=r(/LeftToeBase$/);if([a,l,c,u].some(D=>D<0))return null;let f=o(a),p=o(l),x=new R(0,1,0),m=o(c).sub(o(u));m.addScaledVector(x,-m.dot(x)).normalize();let g=new R().crossVectors(m,x).normalize();h>=0&&d>=0&&o(d).sub(o(h)).dot(g)<0&&g.negate();let v=r(/HeadTop_End$/),T=v>=0?o(v).distanceTo(f):1.4*f.distanceTo(p),S=new R,C=new Float32Array(n.count),A=new Float32Array(n.count),_=.2225*T,E=D=>(D=Math.max(0,Math.min(1,D)),D*D*(3-2*D));for(let D=0;D<n.count;D++){S.fromBufferAttribute(n,D).sub(f);let z=S.dot(x)/T,P=S.dot(g)/T,V=Math.abs(S.dot(m))/T;if(P<.05||z>.245||z<-.3)continue;let H=E((.2224-z)/.0018)*E((z+.28)/.18),U=1-E((V-.12)/.25),Q=E((P-.05)/.2);C[D]=H*U*Q}t.setAttribute("jawW",new $t(C,1)),t.setAttribute("gapW",new $t(A,1));let w=f.clone().addScaledVector(x,.2*T).addScaledVector(g,-.05*T),N={uAbre:{value:0},uPivo:{value:w},uEixo:{value:m.clone()},uSinal:{value:1},uH:{value:f.clone()},uUp:{value:x.clone()},uLat:{value:m.clone()},uFr:{value:g.clone()},uA:{value:T},uYL:{value:_}},F=D=>{D.onBeforeCompile=z=>{Object.assign(z.uniforms,N),z.vertexShader=`attribute float jawW;
attribute float gapW;
varying float vGap;
varying vec3 vBind;
varying float vW;
uniform float uAbre;
uniform float uSinal;
uniform vec3 uPivo;
uniform vec3 uEixo;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vGap = gapW * uAbre; vBind = position; vW = jawW;
        { float a = uAbre * jawW * uSinal; vec3 r = transformed - uPivo; float c = cos(a), s = sin(a);
          transformed = uPivo + r * c + cross(uEixo, r) * s + uEixo * dot(uEixo, r) * (1.0 - c); }`),z.fragmentShader=`float bocaM = 0.0;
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
`+z.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        { vec3 d = vBind - uH; float u = dot(d, uUp) / uA, l = dot(d, uLat) / uA, f = dot(d, uFr) / uA;
          float ab = clamp(uAbre / .03, 0.0, 1.0);
          // o que foi esticado entre o l\xE1bio de cima (peso 0) e o de baixo (peso 1) vira o "buraco" da boca
          float tt = .12 + .3 * ab; float est = smoothstep(.0, .015, vW) * (1.0 - smoothstep(tt * .6, tt, vW));
          float zona = (1.0 - smoothstep(.12, .16, abs(l))) * smoothstep(.17, .2, u) * (1.0 - smoothstep(.27, .3, u)) * smoothstep(.42, .48, f);
          float e = pow(l / .085, 2.0) + pow((u - .2225) / (.003 + .005 * ab), 2.0);
          float elip = (1.0 - smoothstep(.6, 1.0, e)) * smoothstep(.42, .48, f);
          float m = max(smoothstep(.0, .45, est * zona), elip) * smoothstep(.0, .12, ab);
          bocaM = m; bocaD = 0.0; }`).replace("#include <opaque_fragment>",`outgoingLight = mix(outgoingLight, mix(vec3(.06, .02, .015), vec3(.62, .57, .5), bocaD), bocaM * .88);
#include <opaque_fragment>`)},D.customProgramCacheKey=()=>"boca-julius",D.needsUpdate=!0};return F(i.material),{uni:N,prep:F,n:C.filter(D=>D>0).length,ng:A.filter(D=>D>0).length}}var fu=class extends cr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new ut;e.deleteAttribute("uv");let t=new mt({side:gn}),n=new mt,s=new gr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Se(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Nn(e,n,6),a=new Ot;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Se(e,To(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Se(e,To(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Se(e,To(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Se(e,To(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Se(e,To(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Se(e,To(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function To(i){return new Xn({color:0,emissive:16777215,emissiveIntensity:i})}var Qm=["correndo","correndo_com_caixa","carregando_caixa","parado","pegando_objeto","arremessando","pulo","tropecando","comemorando"],cS=new Set(["pegando_objeto","arremessando","pulo","tropecando","comemorando"]);function eg(i){let{scene:e,tio:t,trocar:n,nodePos:s,texturaJornal:r,criaCaminhao:o,batida:a,ctxSom:l,saida:c,relata:u,poeira:h,qs:d}=i,f=s(2),p=f+4.95,x=f+8.5,m=new R(f+3.6,0,s(2)-37.5),g=new R(m.x,0,m.z+3),v=new R(p+.2,.16,g.z+1.5),T=new R(f+9.35,.16,s(2)-21),S=new R(x-.05,.16,T.z),C=v.z-.6,A=S.z+1.6,_=f+7,E=(()=>{try{return JSON.parse(localStorage.getItem("tioTrabalho")||"{}")}catch{return{}}})(),w={nivel:Math.max(1,E.nivel|0)||1,feitos:Math.max(0,E.feitos|0),carregando:null,estado:"livre",t:0,chao:[],voos:[],fim:!1,piloto:0,boost:0,prontoAnim:!1},N=k=>Math.min(40,20+(k-1)*5);w.meta=N(w.nivel),w.feitos>=w.meta&&(w.feitos=0);let F=()=>{try{localStorage.setItem("tioTrabalho",JSON.stringify({nivel:w.nivel,feitos:w.feitos}))}catch{}},D=.548/104.3,z=new rt().setFromAxisAngle(new R(1,0,0),-Math.PI/2),P=new rt;function V(k){for(let re of k.tracks){let oe=re.values;if(/Hips\.position$/.test(re.name)){for(let Ce=0;Ce<oe.length;Ce+=3){let st=oe[Ce],it=oe[Ce+1],vt=oe[Ce+2];oe[Ce]=D*st,oe[Ce+1]=D*vt,oe[Ce+2]=-D*it}for(let Ce=3;Ce<oe.length;Ce+=3)oe[Ce]=oe[0],oe[Ce+1]=oe[1]}else if(/Hips\.quaternion$/.test(re.name))for(let Ce=0;Ce<oe.length;Ce+=4)P.fromArray(oe,Ce),P.premultiply(z),P.toArray(oe,Ce)}return k}let H=new Ci,U=Qm.length;for(let k of Qm)H.load("models/jogo/"+k+".glb",re=>{let oe=V(re.animations[0]);oe.name=k;let Ce=t.mixer.clipAction(oe);t.acts[k]=Ce,cS.has(k)&&(Ce.setLoop(Vs,1),Ce.clampWhenFinished=!0),--U===0&&(w.prontoAnim=!0,console.log("anima\xE7\xF5es do trabalho prontas"))},void 0,re=>{u("anima\xE7\xE3o do trabalho falhou: "+k+" "+(re&&re.message)),--U===0&&(w.prontoAnim=!0)});function Q(k){let re=document.createElement("canvas");re.width=256,re.height=128;let oe=re.getContext("2d");if(k){oe.fillStyle="#efe9db",oe.fillRect(0,0,256,128),oe.fillStyle="#1f3b73",oe.fillRect(0,0,256,18),oe.fillStyle="#b3242a",oe.font="bold 30px Georgia, serif",oe.textAlign="center",oe.fillText("JORNAL",128,52),oe.fillStyle="#333";for(let st=0;st<6;st++)oe.fillRect(18,66+st*9,100,4),oe.fillRect(138,66+st*9,100,4)}else{oe.fillStyle="#e9e2d0",oe.fillRect(0,0,256,128);for(let st=0;st<128;st+=3)oe.fillStyle=st%6?"#d8cfb9":"#f6f1e4",oe.fillRect(0,st,256,1.5)}oe.fillStyle="#7a5a33",oe.fillRect(120,0,16,128),k&&oe.fillRect(0,56,256,14);let Ce=new Gn(re);return Ce.colorSpace=Pt,Ce}let G=new ut(.5,.26,.38),j=new mt({map:Q(!1),roughness:.85}),ae=new mt({map:Q(!0),roughness:.8}),be=[j,j,ae,j,j,j],fe=()=>{let k=new Se(G,be);return k.castShadow=!1,e.add(k),k},X=k=>{k&&k.parent&&k.parent.remove(k)},ue=new Tt;ue.position.copy(T),e.add(ue);{let k=new mt({color:9069111,roughness:.9});for(let it of[-.42,0,.42]){let vt=new Se(new ut(1.2,.05,.22),k);vt.position.set(0,.13,it),ue.add(vt)}for(let it of[-.5,0,.5]){let vt=new Se(new ut(.14,.11,1.06),k);vt.position.set(it,.055,0),ue.add(vt)}let re=document.createElement("canvas");re.width=256,re.height=96;let oe=re.getContext("2d");oe.fillStyle="#1f3b73",oe.fillRect(0,0,256,96),oe.fillStyle="#fff",oe.font="bold 34px Arial",oe.textAlign="center",oe.fillText("JORNAL",128,44),oe.font="bold 22px Arial",oe.fillText("DO BAIRRO",128,78);let Ce=new Gn(re);Ce.colorSpace=Pt;let st=new Se(new mn(.9,.34),new mt({map:Ce,roughness:.6}));st.position.set(0,1.75,-.66),ue.add(st);for(let it of[-1,1]){let vt=new Se(new ut(.05,1.6,.05),k);vt.position.set(it*.4,.9,-.66),ue.add(vt)}}let de=16,ee=new Nn(G,be,de);ee.position.copy(T),e.add(ee);let ne=new Je,ce=new R,pe=new R(1,1,1),we=new rt,Xe=new kn;function Ye(k){let re=Math.floor(k/4),oe=k%4;return ce.set(oe%2?.27:-.27,.29+re*.27,oe<2?-.2:.2)}let Ee=()=>Math.max(0,w.meta-w.feitos-(w.carregando?1:0)-w.chao.length-w.voos.filter(k=>k.paraCaminhao).length);function Re(){let k=Math.min(de,Ee());for(let re=0;re<k;re++)Xe.set(0,(re*37%7-3)*.03,0),we.setFromEuler(Xe),ne.compose(Ye(re),we,pe),ee.setMatrixAt(re,ne);ee.count=k,ee.instanceMatrix.needsUpdate=!0}let Le=null,et=null;function ie(){let k=o(),re=k.children[0],oe=re.material.slice();oe[5]=new Mt({visible:!1}),re.material=oe;let Ce=new Se(new ut(2.18,2.28,4.1),new mt({color:8020552,roughness:1,side:gn}));Ce.position.copy(re.position),k.add(Ce);let st=[];for(let it of[-1,1]){let vt=new Tt;vt.position.set(it*1.15,1.85,-3),k.add(vt);let b=new Se(new ut(1.12,2.3,.05),new mt({color:15328211,roughness:.7}));b.position.set(-it*.56,0,0),vt.add(b),vt.rotation.y=it*1.95,st.push(vt)}k.userData.portas=st,et=new Nn(G,be,64),et.count=0,k.add(et),k.position.copy(m),k.rotation.y=Math.PI,e.add(k),Le=k,nt()}function St(k){let re=Math.floor(k/16),oe=k%16,Ce=Math.floor(oe/4),st=oe%4;return ce.set(-.8+st*.53,.78+re*.27,.95-Ce*.52)}function nt(){if(!et)return;let k=Math.min(64,w.feitos);for(let re=0;re<k;re++)Xe.set(0,(re*53%5-2)*.05,0),we.setFromEuler(Xe),ne.compose(St(re),we,pe),et.setMatrixAt(re,ne);et.count=k,et.instanceMatrix.needsUpdate=!0}let Lt=k=>k.set(m.x,1.55,g.z-.7);function Gt(k,re,oe,Ce,st=1){let it=l();if(!it)return;let vt=Math.floor(it.sampleRate*k),b=it.createBuffer(1,vt,it.sampleRate),O=b.getChannelData(0);for(let Te=0;Te<vt;Te++)O[Te]=(Math.random()*2-1)*Math.pow(1-Te/vt,1.4);let J=it.createBufferSource();J.buffer=b;let q=it.createBiquadFilter();q.type="bandpass",q.Q.value=st,q.frequency.setValueAtTime(re,it.currentTime),q.frequency.exponentialRampToValueAtTime(oe,it.currentTime+k);let Y=it.createGain();Y.gain.value=Ce,J.connect(q),q.connect(Y),Y.connect(c()),J.start()}let Wt=()=>Gt(.25,2400,1200,.5,.8),B=()=>Gt(.35,500,2e3,.35,1.2);function pt(){let k=l();if(!k)return;let re=k.currentTime;[523,659,784,1047].forEach((oe,Ce)=>{let st=k.createOscillator(),it=k.createGain();st.type="triangle",st.frequency.value=oe,it.gain.setValueAtTime(0,re+Ce*.13),it.gain.linearRampToValueAtTime(.22,re+Ce*.13+.02),it.gain.exponentialRampToValueAtTime(.001,re+Ce*.13+(Ce===3?.9:.3)),st.connect(it),it.connect(c()),st.start(re+Ce*.13),st.stop(re+Ce*.13+1)})}let Nt=()=>{let k=l();if(!k)return;let re=k.createOscillator(),oe=k.createGain();re.type="square",re.frequency.value=1150,oe.gain.setValueAtTime(.06,k.currentTime),oe.gain.setValueAtTime(0,k.currentTime+.22),re.connect(oe),oe.connect(c()),re.start(),re.stop(k.currentTime+.25)},bt=()=>{let k=l();if(!k)return;let re=k.createOscillator(),oe=k.createGain();re.type="sine",re.frequency.setValueAtTime(880,k.currentTime),re.frequency.exponentialRampToValueAtTime(1320,k.currentTime+.08),oe.gain.setValueAtTime(.18,k.currentTime),oe.gain.exponentialRampToValueAtTime(.001,k.currentTime+.35),re.connect(oe),oe.connect(c()),re.start(),re.stop(k.currentTime+.4)},Me=document.getElementById("placa"),Jt=document.getElementById("jogo-banner"),Ke=document.getElementById("jogo-pops");function je(){Me&&(Me.innerHTML=`\u{1F4F0} DIA ${w.nivel} <b>${w.feitos}/${w.meta}</b>`)}function I(k,re){if(!Ke)return;let oe=document.createElement("div");oe.className="pop",oe.textContent=k,re&&(oe.style.color=re),oe.style.left=30+Math.random()*40+"%",Ke.appendChild(oe),setTimeout(()=>oe.remove(),2600)}function M(k,re=4500){Jt&&(Jt.innerHTML=k,Jt.classList.add("mostra"),clearTimeout(M.t),M.t=setTimeout(()=>Jt.classList.remove("mostra"),re))}let W={w:0,a:0,s:0,d:0},le={w:0,a:0,s:0,d:0},se=!1,ye=0,he={w:"w",arrowup:"w",a:"a",arrowleft:"a",s:"s",arrowdown:"s",d:"d",arrowright:"d"};addEventListener("keydown",k=>{let re=k.key.toLowerCase();he[re]?(W[he[re]]=1,ye=performance.now(),k.preventDefault()):re===" "||re==="spacebar"?(k.repeat||(se=!0),ye=performance.now(),k.preventDefault()):re==="p"&&!k.repeat&&K(!w.piloto)}),addEventListener("keyup",k=>{let re=k.key.toLowerCase();he[re]&&(W[he[re]]=0)}),addEventListener("blur",()=>{W.w=W.a=W.s=W.d=0});function Z(k){k&&(k.k&&k.k in le&&(le[k.k]=k.v?1:0,ye=performance.now(),k.v&&(le.t=performance.now())),k.acao&&(se=!0,ye=performance.now()),"piloto"in k&&K(!!k.piloto))}setInterval(()=>{le.t&&performance.now()-le.t>4e3&&(le.w||le.a||le.s||le.d)&&(le.w=le.a=le.s=le.d=0)},1e3);function K(k){w.piloto=k?performance.now()+10*6e4:0;try{window.__sock&&window.__sock.emit("jogoPiloto",{on:!!k,ate:w.piloto?Date.now()+10*6e4:0})}catch{}console.log("piloto autom\xE1tico",k?"ligado (10 min)":"desligado")}let me=new R,L=new R,te=new R,$="";function ge(k,re=.18,oe=1){let Ce=t.acts[k];Ce&&(($!==k||!Ce.isRunning())&&(n(k,re),$=k),Ce.timeScale=oe)}let _e=(k,re)=>Math.hypot(t.pos.x-k.x,t.pos.z-k.z)<re,ve=()=>t.pos.x>S.x-1.6&&Math.abs(t.pos.z-S.z)<1.5,Be=()=>_e(v,1.9);function lt(){if(!(w.estado!=="livre"||w.fim)){if(!w.carregando){let k=w.chao.find(re=>Math.hypot(re.position.x-t.pos.x,re.position.z-t.pos.z)<1.3);return k?Ze(k):ve()&&Ee()>0?Ze(null):Ie()}if(Be())return ct();Et()}}function xe(k){t.yawAlvo=Math.atan2(k.x-t.pos.x,k.z-t.pos.z)}function Ze(k){w.estado="pegar",w.t=0,w.doChao=k,xe(k?k.position:T),ge("pegando_objeto",.15,1.6)}function ct(){w.estado="jogar",w.t=0,xe(g),ge("arremessando",.15,1.35)}function Ie(){w.estado="pular",w.t=0,ge("pulo",.1,1.05)}function Et(){let k=w.carregando;k&&(w.carregando=null,w.voos.push({obj:k,de:k.position.clone(),para:new R(t.pos.x+Math.sin(t.yaw)*.5,.29,t.pos.z+Math.cos(t.yaw)*.5),t:0,dur:.35,h:.1,fim:re=>{re.rotation.set(0,t.yaw+.3,0),w.chao.push(re)}}))}function sn(k){if(!w.fim){if(w.estado!=="livre"||!w.prontoAnim){w.carregando&&Et();return}if(w.estado="tropeco",w.t=0,ge("tropecando",.12,1.15),w.carregando){let re=w.carregando;w.carregando=null;let oe=me.set(Math.sin(t.yaw),0,Math.cos(t.yaw));w.voos.push({obj:re,de:re.position.clone(),para:new R(jn(t.pos.x+oe.x*1.6),.29,Ks(t.pos.z+oe.z*1.6)),t:0,dur:.6,h:.7,fim:Ce=>{Ce.rotation.set(0,Math.random()*3,0),w.chao.push(Ce),a()}})}k&&I("\u{1F635} "+k,"#fca5a5")}}let jn=k=>Math.max(p,Math.min(x,k)),Ks=k=>Math.max(C,Math.min(A,k));function Vo(k=0,re){let oe=fe();oe.visible=!1;let Ce=T.clone().add(L.set((Math.random()-.5)*.5,1.1,0)),st=Lt(new R).add(L.set((Math.random()-.5)*.8,0,-.5));w.voos.push({obj:oe,de:Ce,para:st,t:-k,dur:1.4,h:4.5,gira:!0,paraCaminhao:!0,fim:it=>{X(it),ko(),re&&re()}})}function ko(){w.feitos++,a(),nt(),je(),F(),w.feitos>=w.meta&&!w.fim&&uc()}function lc(k){if(w.feitos<=0||w.fim)return sn(k);w.feitos--,nt(),je(),F();let re=fe(),oe=Lt(new R),Ce=T.clone().add(L.set(0,.6,0));w.voos.push({obj:re,de:oe,para:Ce,t:0,dur:1.2,h:3,gira:!0,fim:st=>{X(st),Re()}}),I("\u{1F4F0} \u22121 "+(k||""),"#fca5a5")}function uc(){w.fim=!0,F(),setTimeout(()=>{w.carregando&&Et(),w.estado="comemora",w.t=0,ge("comemorando",.2,1),pt(),M(`\u{1F389} DIA ${w.nivel} CONCLU\xCDDO!<small>${w.meta} pacotes no caminh\xE3o</small>`,6e3)},600);let k=0,re=Le.userData.portas,oe=Le.position.z;i.anima(Ce=>{k+=Ce;let st=Math.min(1,k/1.2);if(re.forEach((it,vt)=>{it.rotation.y=(vt?1:-1)*1.95*(1-st)}),k>2.2){let it=k-2.2;Le.position.z=oe-2.4*it*it;for(let vt of Le.userData.rodas)vt.rotation.x+=Ce*it*6}if(k>8)return ji(),!1})}function ji(){w.nivel++,w.meta=N(w.nivel),w.feitos=0,w.fim=!1;for(let Ce of w.chao)X(Ce);w.chao=[],F(),je(),Re(),Le.userData.portas.forEach((Ce,st)=>{Ce.rotation.y=(st?1:-1)*1.95}),nt();let k=0,re=0,oe=m.z-60;Le.position.set(m.x,0,oe),i.anima(Ce=>{k+=Ce;let st=Math.min(1,k/6),it=1-Math.pow(1-st,3);st<.95&&(re-=Ce)<=0&&(re=.55,Nt()),Le.position.z=oe+(m.z-oe)*it;for(let vt of Le.userData.rodas)vt.rotation.x-=Ce*(1-it)*10;if(st>=1)return M(`\u{1F4F0} DIA ${w.nivel}<small>meta: ${w.meta} pacotes</small>`,3500),!1})}function Go(k){if(!w.prontoAnim){ge("parado");return}w.t+=k,(t.pos.x<p-.3||t.pos.x>x+.3||t.pos.z<C-.3||t.pos.z>A+.3)&&(t.pos.x=jn(t.pos.x),t.pos.z=Ks(t.pos.z),t.pos.y=.16);let re=0,oe=0,Ce=performance.now();w.piloto&&Ce>w.piloto&&K(!1);let st=W.w||W.a||W.s||W.d||le.w||le.a||le.s||le.d;if(w.piloto&&!st&&Ce-ye>1500){let b=w.carregando?v:w.chao[0]?w.chao[0].position:S,O=b.x-t.pos.x,J=b.z-t.pos.z,q=Math.hypot(O,J);w.estado==="livre"&&!w.fim&&((w.carregando?Be():w.chao[0]?q<1.1:ve()&&q<.9)&&Ee()+(w.chao.length?1:0)+(w.carregando?1:0)>0?se=!0:q>.15&&(re=O/q,oe=J/q))}else re=(W.d||le.d)-(W.a||le.a),oe=(W.s||le.s)-(W.w||le.w);se&&(se=!1,lt());let it=Math.hypot(re,oe);if((w.estado==="livre"||w.estado==="pular")&&it>.01&&!w.fim){re/=it,oe/=it;let b=(w.carregando?2.5:3)*(Ce<w.boost?1.3:1);t.pos.x=jn(t.pos.x+re*b*k),t.pos.z=Ks(t.pos.z+oe*b*k),t.yawAlvo=Math.atan2(re,oe),w.estado==="livre"&&ge(w.carregando?"correndo_com_caixa":"correndo",.18,b/2.7)}else w.estado==="livre"&&ge(w.carregando?"carregando_caixa":"parado",.25,1);if(t.yawAlvo!=null){let b=t.yawAlvo-t.yaw;b=Math.atan2(Math.sin(b),Math.cos(b)),t.yaw+=b*Math.min(1,k*12)}if(w.estado==="pegar"){if(w.t>.62&&!w.carregando){if(w.doChao){let b=w.chao.indexOf(w.doChao);b>=0&&w.chao.splice(b,1),w.carregando=w.doChao}else w.carregando=fe();Wt(),Re()}w.t>1.05&&(w.estado="livre",w.doChao=null)}else if(w.estado==="jogar"){if(w.t>.62&&w.carregando){let b=w.carregando;w.carregando=null,B(),w.voos.push({obj:b,de:b.position.clone(),para:Lt(new R).add(L.set((Math.random()-.5)*.6,0,-.4)),t:0,dur:.6,h:1.2,gira:!0,paraCaminhao:!0,fim:O=>{X(O),ko()}})}w.t>1.15&&(w.estado="livre")}else w.estado==="pular"?w.t>.85&&(w.estado="livre"):w.estado==="tropeco"?(w.t<.9&&(t.pos.x=jn(t.pos.x+Math.sin(t.yaw)*1.2*k),t.pos.z=Ks(t.pos.z+Math.cos(t.yaw)*1.2*k)),w.t>2.3&&(w.estado="livre")):w.estado==="comemora"&&w.t>2.9&&(w.estado="livre")}let Qi={};t.obj.traverse(k=>{k.isBone&&/LeftHand$/.test(k.name)&&(Qi.e=k),k.isBone&&/RightHand$/.test(k.name)&&(Qi.d=k)}),i.anima(k=>{if(w.carregando&&t.estado!=="andar"&&Et(),Le&&(Le.visible=!t.caminhao),w.carregando&&Qi.e&&Qi.d){Qi.e.getWorldPosition(L),Qi.d.getWorldPosition(te);let re=w.carregando;re.position.copy(L).add(te).multiplyScalar(.5),re.position.x+=Math.sin(t.yaw)*.06,re.position.z+=Math.cos(t.yaw)*.06,re.position.y+=.02,re.rotation.set(0,t.yaw,0)}for(let re=w.voos.length-1;re>=0;re--){let oe=w.voos[re];if(oe.t+=k,oe.t<0)continue;oe.obj.visible=!0;let Ce=Math.min(1,oe.t/oe.dur);oe.obj.position.lerpVectors(oe.de,oe.para,Ce),oe.obj.position.y+=Math.sin(Math.PI*Ce)*oe.h,oe.gira&&(oe.obj.rotation.x+=k*7,oe.obj.rotation.y+=k*3),Ce>=1&&(w.voos.splice(re,1),oe.fim&&oe.fim(oe.obj))}return!0});function Nr(k){if(!k||k.tipo!=="presente"||k.evento)return;let re=(k.nome||"").slice(0,16),oe=String(k.gift||"");if(/^gg$/i.test(oe.trim())){w.carregando||Math.random()<.5?sn(re):lc(re);return}if(w.fim)return;let Ce=Math.max(1,Math.min(Ee(),Number(k.valor)||Number(k.qtd)||1));if(!Ee())return;let st=Math.min(Ce,8),it=Ce-st;for(let vt=0;vt<st;vt++)Vo(vt*.18,vt===st-1&&it>0?()=>{for(;it>0;it--)ko()}:null);bt(),I("\u{1F4F0} +"+Ce+" "+re,"#fde68a")}function Dr(k){w.boost=performance.now()+4500,I("\u{1F4AA} "+(k&&k.nome||"").slice(0,16),"#86efac")}function hc(k,re){let oe=_+(t.pos.x-_)*.3;return k.set(oe,t.pos.y+5.4,t.pos.z+8.6),re.set(oe-.3,.9,t.pos.z-3.4),[k,re]}let dc=(k,re)=>k>f+3&&k<f+10.5&&re>C-8&&re<A+4;return ie(),Re(),je(),t.pos.set((p+x)/2,.16,S.z-2),t.yaw=0,t.yawAlvo=0,setTimeout(()=>M(`\u{1F4F0} DIA ${w.nivel}<small>carregar o caminh\xE3o do jornal</small>`,4e3),1500),d.get("piloto")==="1"&&setTimeout(()=>K(!0),2500),{mover:Go,camera:hc,presente:Nr,torcida:Dr,controleRemoto:Z,piloto:K,naArea:dc,estado:w,RUA:f,AZ0:C,AZ1:A,AX0:p,AX1:x,tropecar:()=>sn("teste"),ajuda:k=>Nr({tipo:"presente",nome:"teste",valor:k,gift:"Rose"}),atrapalha:()=>Nr({tipo:"presente",nome:"teste",gift:"GG"}),zera:()=>{w.nivel=1,w.feitos=0,w.meta=N(1),F(),nt(),Re(),je()}}}var ln=36,pi=20,xt=ln+pi,on=4,Tr=4,Zi=pi/2,fi=Zi-Tr,zt=i=>(i-on/2)*xt,Gd=1984;function Oe(){return Gd=Gd*16807%2147483647,(Gd-1)/2147483646}var Kn=i=>i[Math.floor(Oe()*i.length)],Bt=(i,e)=>i+Oe()*(e-i);function Ki(i,e,t,n=!0){let s=i*e<=65536?2:1,r=document.createElement("canvas");r.width=i*s,r.height=e*s;let o=r.getContext("2d");o.scale(s,s),t(o,i,e);let a=new Gn(r);return a.colorSpace=Pt,n&&(a.wrapS=a.wrapT=Fi),a.anisotropy=8,a}function Ao(i,e,t,n,s=900){for(let r=0;r<s;r++)i.fillStyle=`rgba(${Oe()<.5?"0,0,0":"255,255,255"},${Oe()*n})`,i.fillRect(Oe()*e,Oe()*t,Bt(1,3),Bt(1,3))}function ig(i,e,t,n,s){i.fillStyle=s,i.fillRect(0,0,e,t);let r=6,o=16;for(let a=0,l=0;a<t;a+=r,l++)for(let c=l%2*-o/2;c<e;c+=o){let u=Bt(-14,14);i.fillStyle=qd(n,u),i.fillRect(c+1,a+1,o-1.5,r-1.5)}}function qd(i,e){let t=new De(i);return t.offsetHSL(0,0,e/255),"#"+t.getHexString()}var Xd=["#8a3b2a","#7a4a36","#9b5a3c","#6b3a2e","#a0705a","#5e4a42","#8c6046"];function tg(i,e,t){return Ki(128,128,(n,s,r)=>{ig(n,s,r,i,"#5a5048");let o=34,a=26,l=60,c=74;n.fillStyle=e,n.fillRect(o-6,a-8,l+12,8),n.fillStyle=qd(e,-30),n.fillRect(o-5,a+c,l+10,7),n.fillStyle="#e9e2cf",n.fillRect(o,a,l,c);let u=t?"#f2c66b":Kn(["#24303f","#2c3a4a","#1f2833","#34404d"]);n.fillStyle=u,n.fillRect(o+4,a+4,l-8,c/2-6),n.fillRect(o+4,a+c/2+2,l-8,c/2-6),!t&&Oe()<.5&&(n.fillStyle=Kn(["#c9b48a","#a9c2c9","#d8a07a","#9c8f7a"]),n.fillRect(o+4,a+4,l-8,Bt(10,30))),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(o+8,a+8,8,c/2-14),Ao(n,s,r,.12,500)})}var lS=[["DELI","#c0392b"],["PIZZA","#1e7a3a"],["BARBER","#2054a8"],["LAUNDRY","#6a3d9a"],["RECORDS","#d35400"],["BODEGA","#b8860b"],["SHOES","#7f1d1d"],["DINER","#0f766e"],["GROCERY","#9a3412"],["ARCADE","#7c3aed"],["VIDEO","#be185d"],["DONUTS","#c2410c"]];function uS(i,e){return Ki(256,128,(t,n,s)=>{ig(t,n,s,Kn(Xd),"#4e463f"),t.fillStyle="#1b1b1b",t.fillRect(10,30,236,98),t.fillStyle=e,t.fillRect(6,4,244,28),t.fillStyle="#fff6d8",t.font="bold 22px Impact, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,128,19);for(let r=0;r<16;r++)t.fillStyle=r%2?"#f5f0e6":e,t.fillRect(8+r*15,32,15,12);t.fillStyle=Oe()<.5?"#3a4a55":"#4b4030",t.fillRect(16,50,150,72),t.fillStyle="rgba(255,220,150,.55)",t.fillRect(16,50,150,72),t.fillStyle="#d9d0b8",t.fillRect(16,84,150,3);for(let r=0;r<6;r++)t.fillStyle=Kn(["#e74c3c","#f1c40f","#2ecc71","#3498db","#ecf0f1"]),t.fillRect(Bt(22,150),Bt(92,112),10,12);t.fillStyle="#2b2018",t.fillRect(180,50,52,78),t.fillStyle="#41505c",t.fillRect(186,56,40,34),Ao(t,n,s,.1,600)})}function hS(){return Ki(128,128,(i,e,t)=>{i.fillStyle="#8b8f94",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=6)i.fillStyle="#6f7378",i.fillRect(0,n,e,2);Ao(i,e,t,.2,700)})}var dS=["FRESH","DEF","BX84","KING","BOOM","JULIUS","CREW","RAD","WILD","BEAT","DOPE","TIO","FUNK","JAM","SUPER"];function fS(){return Ki(256,128,(i,e,t)=>{i.clearRect(0,0,e,t);let n=Kn(dS),s=Kn(["#ff3b6b","#22d3ee","#facc15","#a3e635","#fb923c","#c084fc","#f472b6"]),r=Kn(["#ffffff","#fde047","#38bdf8","#f97316"]);i.save(),i.translate(128,66),i.rotate(Bt(-.12,.12)),i.font=`bold ${n.length>5?50:64}px Impact, Arial Black, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=16,i.strokeStyle="#111",i.strokeText(n,4,5),i.lineWidth=9,i.strokeStyle=r,i.strokeText(n,0,0);let o=i.createLinearGradient(0,-30,0,30);o.addColorStop(0,s),o.addColorStop(1,qd(s,-60)),i.fillStyle=o,i.fillText(n,0,0),i.restore();for(let a=0;a<7;a++)i.fillStyle=s,i.fillRect(Bt(40,210),Bt(80,96),3,Bt(8,30));for(let a=0;a<4;a++)i.fillStyle="#fff",i.beginPath(),i.arc(Bt(30,230),Bt(20,110),3,0,7),i.fill()},!1)}function pS(){return Ki(256,256,(i,e,t)=>{i.fillStyle="#3a3a3d",i.fillRect(0,0,e,t),Ao(i,e,t,.18,4e3);for(let n=0;n<6;n++){i.strokeStyle="rgba(20,20,20,.5)",i.lineWidth=1,i.beginPath();let s=Oe()*e,r=Oe()*t;i.moveTo(s,r);for(let o=0;o<6;o++)s+=Bt(-20,20),r+=Bt(-20,20),i.lineTo(s,r);i.stroke()}for(let n=0;n<5;n++)i.fillStyle="rgba(25,25,28,.6)",i.beginPath(),i.ellipse(Oe()*e,Oe()*t,Bt(8,30),Bt(5,15),Oe(),0,7),i.fill()})}function mS(){return Ki(128,128,(i,e,t)=>{i.fillStyle="#9d9a92",i.fillRect(0,0,e,t),Ao(i,e,t,.12,1500),i.strokeStyle="#7b7870",i.lineWidth=2,i.strokeRect(1,1,e-2,t-2),i.fillStyle="rgba(60,55,50,.25)",i.beginPath(),i.arc(Bt(20,100),Bt(20,100),Bt(3,9),0,7),i.fill()})}function ng(){return Ki(64,64,(i,e,t)=>{i.clearRect(0,0,e,t),i.strokeStyle="#b9bec4",i.lineWidth=2,i.beginPath(),i.moveTo(0,0),i.lineTo(e,t),i.moveTo(e,0),i.lineTo(0,t),i.stroke()})}function gS(){return Ki(512,512,(i,e,t)=>{i.fillStyle="#4b5a4f",i.fillRect(0,0,e,t),Ao(i,e,t,.15,3e3),i.strokeStyle="#e8e2c8",i.lineWidth=5,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t/2),i.lineTo(e-30,t/2),i.stroke(),i.beginPath(),i.arc(e/2,t/2,50,0,7),i.stroke();for(let n of[30,t-30])i.strokeRect(e/2-60,n===30?30:t-170,120,140),i.beginPath(),i.arc(e/2,n===30?170:t-170,60,0,7),i.stroke()},!1)}function ii(){return Ki(64,64,(i,e,t)=>{let n=i.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function Wd(i,e,t,n,s,r,o,a,l=0){let c=new ut(i,e,t),u=c.attributes.uv,h=c.attributes.normal;for(let d=0;d<u.count;d++){let f=Math.abs(h.getX(d)),p=Math.abs(h.getY(d)),x=1,m=1;p>.5?(x=i/n,m=t/n):f>.5?(x=t/n,m=e/s):(x=i/n,m=e/s),u.setXY(d,u.getX(d)*x,u.getY(d)*m)}return l&&c.rotateY(l),c.translate(r,o,a),c}function Rt(i,e,t,n,s,r,o=0){let a=new ut(i,e,t);return o&&a.rotateY(o),a.translate(n,s,r),a}function Yi(i,e,t,n,s,r,o=8){let a=new Tn(i,e,t,o);return a.translate(n,s,r),a}function xS(i){return i.map(e=>{let t=e.index?e.toNonIndexed():e;for(let n of Object.keys(t.attributes))["position","normal","uv"].includes(n)||t.deleteAttribute(n);return t})}function bn(i,e,t){if(!i.length)return null;let n=new Se(Er(xS(i)),e);return n.matrixAutoUpdate=!1,n.updateMatrix(),t.add(n),n}function sg(i){let e={steam:[],lampHeads:[],semaforos:[]},t=ee=>new Xn(ee),n=Ki(4,512,(ee,ne,ce)=>{let pe=ee.createLinearGradient(0,0,0,ce);pe.addColorStop(0,"#3a4f9a"),pe.addColorStop(.45,"#9a78b8"),pe.addColorStop(.72,"#f6a473"),pe.addColorStop(.86,"#ffd08f"),pe.addColorStop(1,"#ffe3b5"),ee.fillStyle=pe,ee.fillRect(0,0,ne,ce)},!1);i.background=n,i.fog=new ca(15776658,32,120);let s=pS();s.repeat.set(60,60);let r=new Se(new mn(500,500),t({map:s}));r.rotation.x=-Math.PI/2,i.add(r);let o=[];for(let ee=0;ee<9;ee++)o.push(t({map:tg(Kn(Xd),Kn(["#d8cfb8","#c9c2b0","#e6dcc6","#8d8577"]),!1)}));let a=[];for(let ee=0;ee<3;ee++)a.push(t({map:tg(Kn(Xd),"#d8cfb8",!0),emissive:new De(5583633)}));let l=lS.map(([ee,ne])=>t({map:uS(ee,ne)}));l.forEach(ee=>ee.userData.geos=[]),o.concat(a).forEach(ee=>{ee.userData.geos=[]});let c=t({map:hS()});c.userData.geos=[];let u=[],h=[],d=[],f=[],p=[],x=[],m=[],g=[],v=[],T=[],S=[],C=[],A=[],_=[],E=[],w=[],N=mS();N.repeat.set(1,1);let F=[];for(let ee=0;ee<10;ee++)F.push(new Xn({map:fS(),transparent:!0,alphaTest:.05,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));let D=F.map(()=>[]),z=[1,2],P=[];for(let ee=-2;ee<=on+1;ee++)P.push(ee);for(let ee of P)for(let ne of P){let ce=zt(ee)+pi/2,pe=zt(ne)+pi/2,we=ce+ln,Xe=pe+ln,Ye=(ce+we)/2,Ee=(pe+Xe)/2;x.push(Wd(ln+2*fi,.16,ln+2*fi,3*(ln+2*fi)/(ln+6),3*(ln+2*fi)/(ln+6),Ye,.08,Ee)),m.push(Rt(ln+2*fi+.2,.17,.25,Ye,.085,pe-fi-.05),Rt(ln+2*fi+.2,.17,.25,Ye,.085,Xe+fi+.05),Rt(.25,.17,ln+2*fi+.2,ce-fi-.05,.085,Ee),Rt(.25,.17,ln+2*fi+.2,we+fi+.05,.085,Ee));let Re=ee===z[0]&&ne===z[1],Le=ee<0||ne<0||ee>=on||ne>=on,et=[{ax:"x",from:ce,to:we,fixed:pe,out:-1},{ax:"x",from:ce,to:we,fixed:Xe,out:1},{ax:"z",from:pe+12,to:Xe-12,fixed:ce,out:-1},{ax:"z",from:pe+12,to:Xe-12,fixed:we,out:1}];for(let ie of et){if(Re&&ie.out===-1)continue;let St=ie.from;for(;St<ie.to-3;){let nt=Math.min(Bt(6,10),ie.to-St);ie.to-St-nt<4&&(nt=ie.to-St);let Lt=Math.floor(Bt(3,6)),Gt=3.2,Wt=Lt*Gt+(Oe()<.3?1.5:0),B=12,pt=St+nt/2,Nt=ie.ax==="x"?0:Math.PI/2,bt=ie.ax==="x"?pt:ie.fixed-ie.out*B/2,Me=ie.ax==="x"?ie.fixed-ie.out*B/2:pt,Jt=he=>ie.ax==="x"?he:ie.fixed+ie.out*0,Ke=Oe()<.12,je=Kn(Ke?a:o),I=Oe()<.42,M=I?Wt-4:Wt,W=I?4+M/2:Wt/2,le=ie.ax==="x"?nt:B,se=ie.ax==="x"?B:nt;je.userData.geos.push(Wd(le,M,se,3,Gt,bt,W,Me));let ye=he=>ie.ax==="x"?[pt,ie.fixed+ie.out*he]:[ie.fixed+ie.out*he,pt];if(I){let he=Oe()<.18?c:Kn(l),Z=new ut(nt,4,B),K=Z.attributes.uv,me=Z.attributes.normal;for(let $=0;$<K.count;$++)(ie.ax==="x"?Math.abs(me.getZ($)):Math.abs(me.getX($)))>.5?he===c&&K.setXY($,K.getX($)*nt/3,K.getY($)*1.3):K.setXY($,K.getX($)*.05,.5+K.getY($)*.05);Z.rotateY(Nt),Z.translate(bt,2,Me),he.userData.geos.push(Z);let[L,te]=ye(.6);u.push(Rt(ie.ax==="x"?nt:1.2,.15,ie.ax==="x"?1.2:nt,L,3.8,te))}else if(!Le&&Oe()<.8){let Z=Bt(-nt/4,nt/4);for(let L=0;L<5;L++){let te=1.15-L*.21,$=.25*(L+1),ge=ie.ax==="x"?[pt+Z,ie.fixed+ie.out*te/2]:[ie.fixed+ie.out*te/2,pt+Z];f.push(Rt(ie.ax==="x"?1.8:te,$,ie.ax==="x"?te:1.8,ge[0],$/2,ge[1]))}let K=ie.ax==="x"?[pt+Z-1.8/2,ie.fixed+ie.out*.58]:[ie.fixed+ie.out*.58,pt+Z-1.8/2],me=ie.ax==="x"?[pt+Z+1.8/2,ie.fixed+ie.out*.58]:[ie.fixed+ie.out*.58,pt+Z+1.8/2];for(let L of[K,me])d.push(Rt(ie.ax==="x"?.05:1.15,.05,ie.ax==="x"?1.15:.05,L[0],1.6,L[1]),Rt(.05,1,.05,L[0],1.1,L[1]))}if(h.push(Rt(le+.5,.5,se+.5,bt,Wt+.25,Me)),u.push(Rt(le-.2,.1,se-.2,bt,Wt+.52,Me)),!Le&&Oe()<.22){let he=bt+Bt(-2,2),Z=Me+Bt(-2,2),K=Wt+.5;p.push(Yi(1.3,1.3,2.4,he,K+2.6,Z,10));let me=new fs(1.45,1,10);me.translate(he,K+4.3,Z),p.push(me);for(let[L,te]of[[-1,-1],[1,-1],[-1,1],[1,1]])p.push(Rt(.12,1.4,.12,he+L*.9,K+.7,Z+te*.9))}if(!Le&&Lt>=3&&Oe()<.45){let he=Math.min(nt-1.5,4),Z=pt+Bt(-(nt-he)/2+.3,(nt-he)/2-.3);for(let K=1;K<Lt;K++){let me=K*Gt+(I?1:0)+.1,L=ie.ax==="x"?[Z,ie.fixed+ie.out*.6]:[ie.fixed+ie.out*.6,Z];d.push(Rt(ie.ax==="x"?he:1.2,.07,ie.ax==="x"?1.2:he,L[0],me,L[1]));let te=ie.ax==="x"?[Z,ie.fixed+ie.out*1.18]:[ie.fixed+ie.out*1.18,Z];d.push(Rt(ie.ax==="x"?he:.04,.04,ie.ax==="x"?.04:he,te[0],me+.9,te[1]));for(let ve=-1;ve<=1;ve++){let Be=ie.ax==="x"?[Z+ve*he/2,te[1]]:[te[0],Z+ve*he/2];d.push(Rt(.04,.9,.04,Be[0],me+.45,Be[1]))}new ut(.5,.06,3.6).rotateX(Math.atan2(Gt,he-.6)*0);let ge=new ut(he*.85,.06,.5);ge.rotateZ((K%2?1:-1)*Math.atan2(Gt,he*.85)),ie.ax==="z"&&ge.rotateY(Math.PI/2);let _e=ie.ax==="x"?[Z,ie.fixed+ie.out*.85]:[ie.fixed+ie.out*.85,Z];ge.translate(_e[0],me-Gt/2,_e[1]),K>1&&d.push(ge)}}if(!Le&&!I&&Oe()<.35){let he=Math.floor(Oe()*F.length),Z=new mn(Math.min(nt-1,5),2.5),K=ie.ax==="x"?ie.out>0?0:Math.PI:ie.out>0?Math.PI/2:-Math.PI/2;Z.rotateY(K);let me=ie.ax==="x"?[pt+Bt(-nt/5,nt/5),ie.fixed+ie.out*.03]:[ie.fixed+ie.out*.03,pt+Bt(-nt/5,nt/5)];Z.translate(me[0],1.7,me[1]),D[he].push(Z)}St+=nt}}if(Re){let ie=new Se(new mn(ln-2,ln/2+6),t({map:gS()}));ie.rotation.x=-Math.PI/2,ie.position.set(Ye,.17,pe+(ln/2+6)/2+.5),i.add(ie);let St=ng();St.repeat.set(30,4);let nt=new Xn({map:St,transparent:!0,alphaTest:.3,side:en}),Lt=ln-1,Gt=4;for(let[B,pt,Nt,bt]of[[Lt,Ye,pe+.5,0],[Lt/2+6,ce+.5,pe+(Lt/2+6)/2,Math.PI/2],[Lt/2+6,we-.5,pe+(Lt/2+6)/2,Math.PI/2]]){let Me=new mn(B,Gt);Me.rotateY(bt),Me.translate(pt,Gt/2+.16,Nt),E.push(Me)}for(let B=0;B<=12;B++)w.push(Yi(.05,.05,4.2,ce+.5+B*(Lt/12),2.1,pe+.5));for(let B of[pe+3,pe+ln/2+4]){w.push(Yi(.1,.1,3.6,Ye,1.8,B+(B===pe+3?-1:1))),S.push(Rt(1.8,1.1,.08,Ye,3.6,B));let pt=new dr(.25,.025,6,14);pt.rotateX(Math.PI/2),pt.translate(Ye,3.15,B+(B===pe+3?.35:-.35)),T.push(pt)}let Wt=Wd(ln-4,4.5,.4,3,3.2,Ye,2.25,pe+ln/2+7);o[0].userData.geos.push(Wt);for(let B=0;B<4;B++){let pt=new mn(6.5,3.2);pt.rotateY(Math.PI),pt.translate(ce+5+B*8.5,2.2,pe+ln/2+6.78),D[B*3%D.length].push(pt)}}}let V=zt(-2)-xt/2,H=zt(on+2)+xt/2;for(let ee=-2;ee<=on+2;ee++){let ne=zt(ee);for(let ce=V;ce<H;ce+=5)P.concat([on+2]).some(we=>Math.abs(ce+1.5-zt(we))<pi/2+1)||(g.push(Rt(.14,.02,3,ne-.12,.015,ce+1.5),Rt(.14,.02,3,ne+.12,.015,ce+1.5)),g.push(Rt(3,.02,.14,ce+1.5,.015,ne-.12),Rt(3,.02,.14,ce+1.5,.015,ne+.12)))}for(let ee=0;ee<=on;ee++)for(let ne=0;ne<=on;ne++){let ce=zt(ee),pe=zt(ne);for(let Re=-3;Re<=3;Re++){let Le=Zi-1.8;v.push(Rt(.5,.02,2,ce+Re*1.05,.016,pe-Le),Rt(.5,.02,2,ce+Re*1.05,.016,pe+Le)),v.push(Rt(2,.02,.5,ce-Le,.016,pe+Re*1.05),Rt(2,.02,.5,ce+Le,.016,pe+Re*1.05))}for(let[Re,Le]of[[1,1],[-1,-1]]){let et=ce+Re*(Tr+.3),ie=pe+Le*(pi/2+1.2);A.push(Yi(.09,.12,6.5,et,3.25,ie,6),Rt(1.6,.08,.08,et-Re*.8,6.4,ie));let St=Rt(.6,.2,.35,et-Re*1.5,6.3,ie);_.push(St),e.lampHeads.push(new R(et-Re*1.5,6.15,ie))}for(let[Re,Le,et]of[[-1,-1,0],[1,1,1]]){let ie=ce+Re*(Tr+.3),St=pe+Le*(Tr+.3);A.push(Yi(.07,.07,3.4,ie,1.7,St,6)),A.push(Rt(.38,1.05,.32,ie,3.6,St)),e.semaforos.push({x:ie,z:St,axis:et,face:et?[0,-Le]:[-Re,0]})}let we=ce+(Tr+.3),Xe=pe-pi/2-6;T.push(Yi(.17,.2,.7,we,.5,Xe,8),Yi(.12,.12,.2,we,.95,Xe,8),Rt(.5,.1,.1,we,.65,Xe));let Ye=ce-(Zi-.5),Ee=pe+pi/2+7;S.push(Yi(.32,.28,.95,Ye,.64,Ee,10),Yi(.35,.35,.08,Ye,1.14,Ee,10)),(ee+ne)%2===0&&C.push(Rt(.55,1.1,.5,ce+(Zi-.45),.7,pe+pi/2+4),Yi(.28,.28,.55,ce+(Zi-.45),1.25,pe+pi/2+4)),e.steam.push(new R(ce+Bt(-2,2),.1,pe+Bt(-2,2)))}bn(x,t({map:N}),i),bn(m,t({color:8815484}),i),bn(g,t({color:14266938}),i),bn(v,t({color:14276300}),i);for(let ee of o.concat(a,l,[c]))bn(ee.userData.geos,ee,i);if(bn(h,t({color:5983298}),i),bn(u,t({color:3880757}),i),bn(d,t({color:1907999}),i),bn(f,t({color:7230534}),i),bn(p,t({color:7031603}),i),bn(T,t({color:11740702}),i),bn(S,t({color:8159622}),i),bn(C,t({color:2051724}),i),bn(A,t({color:3095091}),i),bn(_,new Mt({color:16765834}),i),bn(w,t({color:5922659}),i),E.length){let ee=ng();ee.repeat.set(24,4),bn(E,new Xn({map:ee,transparent:!0,alphaTest:.3,side:en}),i)}F.forEach((ee,ne)=>bn(D[ne],ee,i));let U=ii(),Q=new qt().setFromPoints(e.lampHeads),G=new hs(Q,new Oi({map:U,color:16760944,size:3,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:Ti,opacity:.55,fog:!0}));G.matrixAutoUpdate=!1,i.add(G);let j=new Sn(.1,8,6),ae=e.semaforos.length*3,be=new Nn(j,new Mt({color:16777215}),ae),fe=new Je;e.semaforos.forEach((ee,ne)=>{for(let ce=0;ce<3;ce++)fe.makeTranslation(ee.x+(ee.axis,0),3.95-ce*.33,ee.z),be.setMatrixAt(ne*3+ce,fe.multiply(new Je().makeScale(2.1,1,2.1)))}),i.add(be);let X=[new De(3805200),new De(3813392),new De(1063448)],ue=[new De(16724e3),new De(16760864),new De(3211104)],de=-1;return e.atualizaSemaforos=ee=>{let ne=ee%20,ce=ne<8?0:ne<10?1:ne<18?2:3;ce!==de&&(de=ce,e.semaforos.forEach((pe,we)=>{let Xe=pe.axis===0&&ce===0||pe.axis===1&&ce===2,Ye=pe.axis===0&&ce===1||pe.axis===1&&ce===3,Ee=Xe?2:Ye?1:0;for(let Re=0;Re<3;Re++)be.setColorAt(we*3+Re,Re===Ee?ue[Re]:X[Re])}),be.instanceColor.needsUpdate=!0)},e.atualizaSemaforos(0),e}function rg(i,e){let t=[],n=new ut(4.6,.7,1.9);n.translate(0,.65,0);let s=new ut(2.5,.6,1.75);s.translate(-.25,1.3,0);let r=new ut(2.3,.45,1.8);r.translate(-.25,1.3,0);let o=Er([Rt(.15,.25,1.95,2.33,.45,0),Rt(.15,.25,1.95,-2.33,.45,0)]),a=new Tn(.36,.36,.28,10);a.rotateX(Math.PI/2);let l=Er([[1.45,.9],[1.45,-.9],[-1.45,.9],[-1.45,-.9]].map(([v,T])=>a.clone().translate(v,.36,T))),c=Er([Rt(.06,.16,.4,2.31,.75,.65),Rt(.06,.16,.4,2.31,.75,-.65)]),u=(v,T)=>{let S=new Nn(v,T,e);return S.instanceMatrix.setUsage(Ua),i.add(S),t.push(S),S},h=u(n,new Xn({color:16777215}));u(s,new Xn({color:16777215})),u(r,new Xn({color:1845043})),u(o,new Xn({color:13225168})),u(l,new Xn({color:1381653})),u(c,new Mt({color:16773568}));let d=[8007199,9071931,3100495,5972787,14207909,3955322,7356948,10234410,2973246,11570519,4605514,2046559];for(let v=0;v<e;v++){let T=new De(Kn(d));t[0].setColorAt(v,T),t[1].setColorAt(v,v%3===0?new De(15262416):T)}t[0].instanceColor.needsUpdate=!0,t[1].instanceColor.needsUpdate=!0;let f=new Je,p=new rt,x=new R(1,1,1),m=new R(0,1,0),g=new R;return{set(v,T,S,C){p.setFromAxisAngle(m,C),f.compose(g.set(T,0,S),p,x);for(let A of t)A.setMatrixAt(v,f)},commit(){for(let v of t)v.instanceMatrix.needsUpdate=!0}}}var Li=new URLSearchParams(location.search),ef={};try{ef=JSON.parse(localStorage.getItem("tioJulius")||"{}")}catch{}var jt={usuario:(Li.get("user")||ef.usuario||"").replace(/^@/,""),voz:Li.get("voz")||ef.voz||"",auto:Li.get("auto")==="1",demo:Li.get("demo")==="1",jogo:Li.get("jogo")==="1"},At=null;jt.jogo&&document.documentElement.classList.add("modo-jogo");var Bn=new au({antialias:!0,powerPreference:"high-performance"}),Xs=1;Bn.setPixelRatio(Xs);var vu=document.getElementById("palco"),En=0,On=0;function Rg(){On=innerHeight,En=Math.round(On*9/16),En>innerWidth&&(En=innerWidth,On=Math.round(En*16/9)),vu.style.width=En+"px",vu.style.height=On+"px",vu.style.setProperty("--u",En/100+"px")}Rg();Bn.setSize(En,On);Bn.outputColorSpace=Pt;Bn.toneMapping=Ta;Bn.toneMappingExposure=1.12;document.getElementById("cena").appendChild(Bn.domElement);var qe=new cr,nn=new dn(58,9/16,.1,130);addEventListener("resize",()=>{Rg(),Bn.setSize(En,On),si=0});qe.add(new va(16770760,6247778,1.75));var Cg=new Hs(16761482,2.6);Cg.position.set(-60,45,-30);qe.add(Cg);var Za=new Hs(16773600,1);qe.add(Za);qe.add(Za.target);{let i=new bo(Bn);qe.environment=i.fromScene(new fu,.04).texture,qe.environmentIntensity=.3,i.dispose()}var tf=sg(qe),Ig=6.6,Va=4.9,pf=[[1,0],[-1,0],[0,1],[0,-1]];function Bu(i,e,t){return{i:e,j:t,d:[1,0],pts:[],off:i}}function xi(i,e=!0){let t=pf.filter(([x,m])=>{let g=i.i+x,v=i.j+m;return!(g<0||v<0||g>on||v>on||e&&x===-i.d[0]&&m===-i.d[1])}),n=t.find(x=>x[0]===i.d[0]&&x[1]===i.d[1]);(!n||Oe()<.45)&&(n=t[Math.floor(Oe()*t.length)]);let s=i.d,r=i.off,o=Math.abs(r),a=new ke(zt(i.i),zt(i.j)),l=new ke(n[0],n[1]),c=new ke(-l.y,l.x),u=new ke(-s[1],s[0]),h=new ke(s[0],s[1]),d=s[0]===-n[1]&&s[1]===n[0],f=n[0]===-s[1]&&n[1]===s[0];i.pts.length&&(r>0&&d||r<0&&f)&&i.pts.push(a.clone().addScaledVector(u,r).addScaledVector(h,o)),i.pts.push(a.clone().addScaledVector(c,r).addScaledVector(l,o)),i.i+=n[0],i.j+=n[1],i.d=n;let p=new ke(zt(i.i),zt(i.j));i.pts.push(p.clone().addScaledVector(c,r).addScaledVector(l,-o))}var y={obj:null,mixer:null,acts:{},pos:new R,yaw:0,speed:0,walker:Bu(Ig,1,1),estado:"andar",fimDanca:0,cabeca:null,falando:!1,topo:1.9},ac=!1;new Ci().load(window.MODELO||"models/tio.glb",i=>{let e=i.scene;y.malhas=[],e.traverse(h=>{h.isMesh&&(h.frustumCulled=!1,y.malhas.push(h),h.material&&(h.material.metalness=0,h.material.roughness=.72)),h.isBone&&/Head$/.test(h.name)&&(y.cabeca=h),h.isBone&&/Spine2$/.test(h.name)&&(y.peito=h),h.isBone&&/(Spine2|Spine1|Spine|Hips|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg|LeftArm|RightArm)$/.test(h.name)&&(y.ossosMancha=y.ossosMancha||[]).push(h)});try{let h=y.malhas.find(d=>d.isSkinnedMesh);y.boca=h&&jm(h)}catch(h){console.warn("boca: "+h.message)}e.updateMatrixWorld(!0);let t=new rn().setFromObject(e,!0),s=1.78/(t.max.y-t.min.y),r=new Tt;e.scale.multiplyScalar(s),e.position.y=-t.min.y*s,r.add(e),qe.add(r),y.obj=r,y.mixer=new ys(e);let o=1;e.traverse(h=>{h.name==="Armature"&&(o=h.scale.x)});for(let h of i.animations){if(/^(andar|virar|cambalhota|saltando|levantando|cancan|silly|salsa|maraschino)/.test(h.name)){for(let f of h.tracks)if(/Hips\.position$/.test(f.name)){let p=f.values,x=p.length;h.name==="andar"&&(y.passo=Math.abs(p[x-2]-p[1])*o*s/h.duration);for(let m=0;m<x;m+=3)p[m]=p[0],p[m+1]=p[1]}}if(h.name==="debatendo"){let f=i.animations.find(p=>p.name==="bravo")?.tracks.find(p=>/Hips\.position$/.test(p.name));for(let p of h.tracks)if(/Hips\.position$/.test(p.name)){let x=p.values,m=f?f.values:x;for(let g=0;g<x.length;g+=3)x[g]=m[0],x[g+1]=m[1],x[g+2]=m[2]}}let d=y.mixer.clipAction(h);y.acts[h.name]=d,(Hu[h.name]?.once||/^(saltando|levantando)$/.test(h.name))&&(d.setLoop(Vs,1),d.clampWhenFinished=!0)}y.clips=i.animations;let a=null;e.traverse(h=>{h.isBone&&/Hips$/.test(h.name)&&(a=h)});{let h=[[/(Left|Right)ToeBase$/,0],[/(Left|Right)Foot$/,0],[/(Left|Right)Leg$/,.06],[/(Left|Right)Hand$/,.03],[/Head$/,.13],[/Spine2$/,.11],[/Hips$/,.1]];y.ossosChao=[],e.traverse(x=>{if(!x.isBone)return;let m=h.find(([g])=>g.test(x.name));m&&y.ossosChao.push({o:x,f:m[1],pe:m[1]===0})});let d=y.acts.bravo||y.acts.andar;d&&(d.reset().play(),y.mixer.update(.1),r.updateMatrixWorld(!0));let f=new R,p=9;for(let x of y.ossosChao)x.pe&&(p=Math.min(p,r.worldToLocal(x.o.getWorldPosition(f)).y));y.peChao=p<9?p:0,d&&(d.stop(),y.mixer.update(0));for(let x of y.ossosChao)x.pe&&(x.f=y.peChao-.01)}if(y.acts.sentar&&a){y.acts.sentar.reset().play(),y.mixer.update(1.2),r.updateMatrixWorld(!0);let h=r.worldToLocal(a.getWorldPosition(new R));y.acts.sentar.stop(),y.mixer.update(0);let d=Math.max(.25,h.y-.13);Es=mf(d),Es.position.set(h.x,d/2,h.z-.06),Es.visible=!1,r.add(Es),console.log("altura do caixote",d.toFixed(2))}{r.updateMatrixWorld(!0);let h=new R,d=-9,f=9;for(let x of y.malhas){let m=x.geometry.attributes.position;for(let g=0;g<m.count;g+=3)h.fromBufferAttribute(m,g),x.boneTransform?x.boneTransform(g,h):x.applyBoneTransform&&x.applyBoneTransform(g,h),h.applyMatrix4(x.matrixWorld),r.worldToLocal(h),h.y>1.22&&h.y<1.42&&Math.abs(h.x)<.12&&(d=Math.max(d,h.z),f=Math.min(f,h.z))}y.peitoZ=d>-9?d:.18,console.log("frente do peito",d.toFixed(3),"costas",f.toFixed(3));let p=new Map;for(let x of y.malhas){let m=x.geometry.attributes.position;for(let g=0;g<m.count;g+=2){if(h.fromBufferAttribute(m,g),x.boneTransform?x.boneTransform(g,h):x.applyBoneTransform&&x.applyBoneTransform(g,h),h.applyMatrix4(x.matrixWorld),r.worldToLocal(h),h.y<.5||h.y>1.47||Math.abs(h.x)>.3)continue;let v=Math.round(h.y/.05)+":"+Math.round(h.x/.04);(!p.has(v)||p.get(v)<h.z)&&p.set(v,h.z)}}if(y.frenteCorpo=p,y.cabeca){let x=null;for(let m of y.malhas){let g=m.geometry.attributes.position;for(let v=0;v<g.count;v+=3)h.fromBufferAttribute(g,v),m.boneTransform?m.boneTransform(v,h):m.applyBoneTransform&&m.applyBoneTransform(v,h),h.applyMatrix4(m.matrixWorld),(!x||h.y>x.y)&&(x=h.clone())}x&&(y.topoCabeca=y.cabeca.worldToLocal(x.clone()))}}console.log("velocidade dos p\xE9s",y.passo),y.acts.andar.play();let l=new Se(new wi(.55,20),new Mt({map:ii(),color:0,transparent:!0,opacity:.45,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.18,r.add(l),xi(y.walker,!1),xi(y.walker);let c=y.walker.pts.shift();y.pos.set(c.x,.16,c.y);let u=y.walker.pts[0];if(y.yaw=Math.atan2(u.x-c.x,u.y-c.y),ac=!0,jt.jogo)try{At=eg({scene:qe,tio:y,trocar:Ct,nodePos:zt,texturaJornal:Wg,criaCaminhao:bf,batida:Do,ctxSom:Af,saida:()=>ri(),relata:an,poeira:Tu,qs:Li,anima:Qe}),window.__jogo=At;for(let[h,d,f]of zu)Math.abs(d-At.RUA)<6&&f>At.AZ0-10&&f<At.AZ1+14&&ws.set(h,999,999,0)}catch(h){an("modo jogo falhou: "+h.message)}{let[h,d]=Fg("frente");No.copy(h),Eu.copy(d)}document.getElementById("carregando").style.display="none"});var Hu={danca:{dur:9},capoeira:{dur:6.9},flutuar:{dur:7.2},cambalhota:{dur:3.4,once:!0},alongar:{dur:8.6,once:!0},sentar:{dur:8.2,once:!0},bravo:{dur:7.8,once:!0}},Es=null;function mf(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#9a6b3f",t.fillRect(0,0,128,128);for(let s=0;s<4;s++)t.fillStyle=s%2?"#a87648":"#8f6038",t.fillRect(4,6+s*30,120,24);t.strokeStyle="rgba(60,35,15,.55)",t.lineWidth=3;for(let s=0;s<40;s++){t.beginPath();let r=Math.random()*128;t.moveTo(Math.random()*128,r),t.lineTo(Math.random()*128,r+Math.random()*3),t.stroke()}t.strokeStyle="#5a3a1e",t.lineWidth=8,t.strokeRect(4,4,120,120);let n=new Gn(e);return n.colorSpace=Pt,new Se(new ut(.5,i,.44),new mt({map:n,roughness:.9}))}function Fo(i){let e=Hu[i];if(!ac||!e||y.estado==="evento")return;let t=i==="danca"?["danca1","danca2","robo"][Math.floor(Oe()*3)]:i;y.acts[t]&&(y.estado="acao",y.acaoAtual=i,y.restoAcao=e.dur,Ct(t,i==="sentar"?.6:.4),Es&&(Es.visible=i==="sentar"))}function _S(){Fo("danca")}function Ct(i,e=.4){let t=y.acts[i];if(t){for(let[n,s]of Object.entries(y.acts))n!==i&&(s.isRunning()?s.fadeOut(e):s.getEffectiveWeight()>0&&s.stop());t.reset().setEffectiveWeight(1).fadeIn(e).play()}}setInterval(()=>{if(!(!y.acts||y.estado!=="andar"||y.falando||jt.jogo))for(let[i,e]of Object.entries(y.acts))i==="andar"||i==="andar2"||(!e.isRunning()&&e.getEffectiveWeight()>0&&e.stop(),e.isRunning()&&e.getEffectiveWeight()<.01&&e.stop())},2e3);var ec=[],Pg=14,og=[14039599,8362554,10251070,11053224,6988e3,11546720,14725184,3815994,4170651,15260864,11563200,14711338],ag=[[1,1,1],[1.25,1.18,1.1],[1.55,1.42,1.3],[1.8,1.62,1.45],[.85,.85,.85]];function yS(i,e,t){let n=document.createElement("canvas");n.width=i.width,n.height=i.height;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,n.width,n.height),o=r.data,a=new De(e),l=a.r*255,c=a.g*255,u=a.b*255,h=0,d=0;for(let x=0;x<o.length;x+=16){let m=o[x],g=o[x+1],v=o[x+2];v>m+12&&v>g&&(h+=(m+g+v)/3,d++)}let f=d?h/d:60;for(let x=0;x<o.length;x+=4){let m=o[x],g=o[x+1],v=o[x+2];if(v>m+12&&v>g){let T=Math.min(1.6,(m+g+v)/3/f)*1.15;o[x]=Math.min(255,l*T),o[x+1]=Math.min(255,c*T),o[x+2]=Math.min(255,u*T)}else m>v+18&&m>=g&&(o[x]=Math.min(255,m*t[0]),o[x+1]=Math.min(255,g*t[1]),o[x+2]=Math.min(255,v*t[2]))}s.putImageData(r,0,0);let p=new Gn(n);return p.colorSpace=Pt,p.flipY=!1,p}function vS(i){let e=ks(i);e.updateMatrixWorld(!0);let t=null;if(e.traverse(d=>{d.isBone&&/Head$/.test(d.name)&&(t=d)}),!t)return null;let n=t.getWorldPosition(new R),s=new R,r=-1e9,o=1e9,a=-1e9,l=[];if(e.traverse(d=>{if(!d.isSkinnedMesh)return;let f=d.geometry.attributes.position;for(let p=0;p<f.count;p+=2)s.fromBufferAttribute(f,p),d.applyBoneTransform(p,s),s.applyMatrix4(d.matrixWorld),s.y>n.y&&Math.abs(s.x-n.x)<n.y*.12&&(l.push(s.clone()),r=Math.max(r,s.y),o=Math.min(o,s.x),a=Math.max(a,s.x))}),!l.length)return null;let c=r-n.y,u=-1e9,h=1e9;for(let d of l)d.y>n.y+c*.3&&d.y<n.y+c*.75&&(u=Math.max(u,d.z),h=Math.min(h,d.z));return{head:t,neck:n.y,top:r,H:c,cx:(o+a)/2,w:a-o,front:u,back:h,cz:(u+h)/2,d:u-h,hx:n.x}}var cg=[2759184,4861466,1118481,9071162,13214298,10132122,6957588];function MS(i,e,t){let n=e.w/2,s=(A,_=.8)=>new mt({color:A,roughness:_,metalness:0}),r=new Tt,o=A=>Math.floor(Oe()*A),a=cg[o(cg.length)],l=e.top,c=e.cx,u=e.cz,h=e.front,d=t%6,f=["cabelo","bone","chapeu","cabelo","black","careca"][d];if(f==="cabelo"||f==="black"){let A=n*(f==="black"?1.35:1.06),_=new Se(new Sn(A,14,10,0,Math.PI*2,0,Math.PI*(f==="black"?.62:.5)),s(a,.95));_.position.set(c,l-A*(f==="black"?.55:.62),u-e.d*.06),_.scale.set(1,f==="black"?1:.8,e.d/e.w*1.05),r.add(_)}else if(f==="bone"){let A=[12597547,2899536,2600544,15844367,16777215][o(5)],_=new Se(new Sn(n*1.08,14,8,0,Math.PI*2,0,Math.PI*.5),s(A));_.position.set(c,l-n*.7,u),_.scale.set(1,.75,e.d/e.w*1.08),r.add(_);let E=new Se(new Tn(n*.75,n*.75,n*.08,16,1,!1,-Math.PI/2,Math.PI),s(A));E.position.set(c,l-n*.68,h-n*.15),E.scale.set(1,1,1.1),r.add(E)}else if(f==="chapeu"){let A=[3877402,2236962,12098138,5921370][o(4)],_=new Se(new Tn(n*1.75,n*1.75,n*.07,20),s(A));_.position.set(c,l-n*.3,u),r.add(_);let E=new Se(new Tn(n*.9,n*1.02,n*.85,18),s(A));E.position.set(c,l+n*.08,u),r.add(E);let w=new Se(new Tn(n*1.03,n*1.03,n*.16,18),s(1118481));w.position.set(c,l-n*.2,u),r.add(w)}let p=[!0,!1,!0,!1,!1,!0][d]||Oe()<.25,x=["bigode","barba","","barba","bigode","cavanhaque"][d],m=e.neck+e.H*.55,g=e.neck+e.H*.36;if(p){let A=s(1118481,.4),_=n*.24;for(let w of[-1,1]){let N=new Se(new dr(_,_*.18,6,16),A);N.position.set(c+w*n*.38,m,h+n*.02),r.add(N)}let E=new Se(new ut(n*.25,_*.25,_*.25),A);E.position.set(c,m,h+n*.03),r.add(E);for(let w of[-1,1]){let N=new Se(new ut(_*.2,_*.2,e.d*.55),A);N.position.set(c+w*n*.78,m,h-e.d*.27),r.add(N)}}let v=Oe()<.3?10132122:a;if(x==="bigode"||x==="barba"){let A=new Se(new ut(n*.7,n*.13,n*.12),s(v,.95));A.position.set(c,g-n*.05,h-n*.04),r.add(A)}if(x==="barba"){let A=new Se(new Sn(n*.74,12,8,0,Math.PI*2,Math.PI*.55,Math.PI*.45),s(v,.95));A.position.set(c,g-n*.15,u+e.d*.1),A.scale.set(1.05,1.15,e.d/e.w*1.08),r.add(A)}if(x==="cavanhaque"){let A=new Se(new ut(n*.32,n*.42,n*.16),s(v,.95));A.position.set(c,g-n*.62,h-n*.1),r.add(A)}let T=null;i.traverse(A=>{A.isBone&&/Head$/.test(A.name)&&(T=A)});let S=i.scale.clone(),C=i.position.y;i.scale.set(1,1,1),i.position.y=0,i.updateMatrixWorld(!0),i.add(r),i.updateMatrixWorld(!0);for(let A of[...r.children])T&&T.attach(A);i.remove(r),i.scale.copy(S),i.position.y=C}function Lg(){let i=y.walker,e=Math.max(0,Math.min(on,i.i+Math.floor(Oe()*5)-2)),t=Math.max(0,Math.min(on,i.j+Math.floor(Oe()*5)-2));return[e,t]}function Mu(i){let e=y.walker,t=Oe(),n,s,r,o;t<.7&&e.d?(n=e.i,s=e.j,r=[-e.d[0],-e.d[1]],o=Oe()<.5?-Va:Va,kt.length>=3&&(o=Va)):([n,s]=Lg(),r=pf[Math.floor(Oe()*4)],o=Oe()<.5?-Va:Va),i.walker=Bu(o,n,s),i.walker.d=r;let a=new ke(zt(n),zt(s)),l=new ke(r[0],r[1]),c=new ke(-l.y,l.x),u=Math.abs(o),h=n+r[0],d=s+r[1];h<0||d<0||h>on||d>on?(xi(i.walker,!1),xi(i.walker)):(i.walker.pts.push(a.clone().addScaledVector(c,o).addScaledVector(l,u)),i.walker.i=h,i.walker.j=d,i.walker.pts.push(new ke(zt(h),zt(d)).addScaledVector(c,o).addScaledVector(l,-u)),xi(i.walker));let f=i.walker.pts.shift();i.pos.set(f.x,.16,f.y);let p=i.walker.pts[0],x=Oe()*.7;i.pos.x+=(p.x-f.x)*x,i.pos.z+=(p.y-f.y)*x,i.yaw=Math.atan2(p.x-f.x,p.y-f.y)}new Ci().load(window.MODELO_NPC||"models/npc.glb",i=>{let e=i.scene;e.updateMatrixWorld(!0);let t=new rn().setFromObject(e,!0),n=t.max.y-t.min.y,s=1;e.traverse(f=>{f.name==="Armature"&&(s=f.scale.x)});let r=i.animations[0],o=1.5;for(let f of r.tracks)if(/Hips\.position$/.test(f.name)){let p=f.values,x=p.length;o=Math.abs(p[x-2]-p[1])*s/n/r.duration;for(let m=0;m<x;m+=3)p[m]=p[0],p[m+1]=p[1]}let a=null;e.traverse(f=>{f.isMesh&&(a=f.material)});let l=a.map.image,c=[];for(let f=0;f<10;f++)c.push(yS(l,og[f*5%og.length],ag[f%ag.length]));lb={base:e,clip:r,srcMat:a,img:l,box:t,h0:n,passo:o};let u=new Mt({map:ii(),color:0,transparent:!0,opacity:.35,depthWrite:!1}),h=new wi(.45,16),d=vS(e);for(let f=0;f<Pg;f++){let p=ks(e),x=1.6+Oe()*.3,m=x/n,g=.9+Oe()*.25,v=a.clone();if(v.map=c[f%c.length],v.metalness=0,v.roughness=.9,p.traverse(w=>{w.isMesh&&(w.material=v,w.frustumCulled=!1)}),p.scale.set(m*g,m,m*g),p.position.y=-t.min.y*m,d)try{MS(p,d,f)}catch(w){an("enfeite falhou: "+w.message)}let T=new Tt;T.add(p);let S=new Se(h,u);S.rotation.x=-Math.PI/2,S.position.y=.18,T.add(S),qe.add(T);let C=new ys(p),A=C.clipAction(r);A.play(),A.time=Oe()*r.duration;let _=o*x*(.92+Oe()*.1),E={obj:T,mixer:C,act:A,vel:_,pos:new R,yaw:0,walker:null};Mu(E),ec.push(E)}});function SS(i){let e=Math.max(4,Pg-kt.length);for(let t=0;t<ec.length;t++){let n=ec[t];if(t>=e){n.obj.visible=!1;continue}let s=n.walker;for(;s.pts.length<4;)xi(s);let r=s.pts[0],o=r.x-n.pos.x,a=r.y-n.pos.z;Math.hypot(o,a)<.6&&s.pts.shift();let l=Math.atan2(o,a)-n.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),n.yaw+=Math.sign(l)*Math.min(Math.abs(l),2.4*i);let c=n.vel*(1-Math.min(.5,Math.abs(l)/2)),u=n.pos.x+Math.sin(n.yaw)*.9,h=n.pos.z+Math.cos(n.yaw)*.9;Math.hypot(u-y.pos.x,h-y.pos.z)<.75&&(c*=.2),n.pos.x+=Math.sin(n.yaw)*c*i,n.pos.z+=Math.cos(n.yaw)*c*i,n.act.timeScale=c/n.vel;let d=Math.hypot(n.pos.x-y.pos.x,n.pos.z-y.pos.z);d>55&&(Mu(n),Math.hypot(n.pos.x-nn.position.x,n.pos.z-nn.position.z)<12&&Mu(n));let f=d<60;(y.caminhao||y.cenaLivre)&&d<45||At&&At.naArea(n.pos.x,n.pos.z)?(f=!1,n.sumiu=!0):n.sumiu&&(n.sumiu=!1,Mu(n)),f&&Math.hypot(n.pos.x-nn.position.x,n.pos.z-nn.position.z)<1.8&&(f=!1),n.obj.visible=f,f&&(n.mixer.update(i),n.obj.position.copy(n.pos),n.obj.rotation.y=n.yaw)}}var gf=9,xf=new qt;xf.setAttribute("position",new Ut([0,0,.12,-.45,.12,-.05,0,0,-.18,0,0,.12,0,0,-.18,.45,.12,-.05],3));xf.computeVertexNormals();var Ka=new Nn(xf,new Mt({color:2762288,side:en}),gf);Ka.frustumCulled=!1;qe.add(Ka);var yn={t:99,dur:14,o:new R,d:new R,offs:[]};for(let i=0;i<gf;i++)yn.offs.push([(Oe()-.5)*6,(Oe()-.5)*2,(Oe()-.5)*6,Oe()*6]);var lg=new Je,ug=new rt,hg=new R,ka=new R,bS=new R(0,1,0);function ES(i){if(yn.t+=i,yn.t>yn.dur+10){yn.t=0;let t=Oe()*Math.PI*2;yn.d.set(Math.cos(t),0,Math.sin(t)),yn.o.copy(y.pos).addScaledVector(yn.d,-60),yn.o.y=14+Oe()*8}let e=Math.atan2(yn.d.x,yn.d.z);for(let t=0;t<gf;t++){let n=yn.offs[t];ka.copy(yn.o).addScaledVector(yn.d,yn.t*9),ka.x+=n[0],ka.y+=n[1]+Math.sin(yn.t*1.5+n[3])*.5,ka.z+=n[2];let s=Math.sin(yn.t*14+n[3]);ug.setFromAxisAngle(bS,e),hg.set(1,s,1),lg.compose(ka,ug,hg),Ka.setMatrixAt(t,lg)}Ka.instanceMatrix.needsUpdate=!0,Ka.visible=yn.t<yn.dur}var Bo=30,Ng=12,ws=rg(qe,Bo+Ng),Ir=0,zu=[];for(let i=0;i<=on&&Ir<Bo;i++)for(let e=0;e<=on&&Ir<Bo;e++){if(Oe()<.4)continue;let t=Oe()<.5,n=Oe()<.5?1:-1,s=(Oe()-.5)*(xt-pi-14),r=zt(i)+(t?xt/2+s:n*3.15),o=zt(e)+(t?n*3.15:xt/2+s);Math.abs(r)>zt(on)||Math.abs(o)>zt(on)||(zu.push([Ir,r,o,t?0:Math.PI/2]),ws.set(Ir++,r,o,t?0:Math.PI/2))}for(;Ir<Bo;Ir++)ws.set(Ir,999,999,0);var nf=[];for(let i=0;i<Ng;i++){let e=Bu(1.25,Math.floor(Oe()*(on+1)),Math.floor(Oe()*(on+1)));xi(e,!1),xi(e);let t=e.pts.shift();nf.push({w:e,x:t.x,z:t.y,yaw:0,v:7+Oe()*3})}var Dg=3,cc=tf.steam.length*Dg,Su=new Float32Array(cc*3),bu=new Float32Array(cc*3),sf=new Float32Array(cc);for(let i=0;i<cc;i++)sf[i]=Oe()*4;var tc=new qt;tc.setAttribute("position",new $t(Su,3));tc.setAttribute("color",new $t(bu,3));var Ug=new hs(tc,new Oi({map:ii(),size:2.6,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ti,fog:!0}));Ug.frustumCulled=!1;qe.add(Ug);var wS=0,dg=null,No=new R(0,5,10),Eu=new R,Ga=new R,fg=new R,C1=new R,Jn=new R,Ss=new R,TS={atras:[-4.2,-1.2,2.4,2,1.6],lado:[1.2,-4.8,1.7,0,1.4],frente:[3.6,-.9,1.75,0,1.5],alto:[-7,-6,11,3,0],danca:[3.2,-2.2,1.5,0,1.1]};function Iu(i){let e=((i.x-zt(0))%xt+xt)%xt,t=((i.z-zt(0))%xt+xt)%xt,n=Math.min(e,xt-e),s=Math.min(t,xt-t),r=Zi-.7;return n>r&&s>r&&(n-r<s-r?i.x+=(e<xt/2?-1:1)*(n-r):i.z+=(t<xt/2?-1:1)*(s-r)),i}function Fg(i){if(At&&y.estado!=="evento")return At.camera(Jn,Ss);let e=y.planoEvento;if(e&&e.cam&&y.estado==="evento")return Jn.copy(e.cam),Ss.copy(e.olha),[Jn,Ss];if(e&&y.estado==="evento")return Jn.copy(e.base).addScaledVector(e.f,7.2).addScaledVector(e.r,.7),Jn.y+=2.3,Ss.copy(e.base).addScaledVector(e.r,-1.3).addScaledVector(e.f,-.4),Ss.y+=1.3,Iu(Jn),[Jn,Ss];let t=TS[i],n=y.camYaw??y.yaw;Ga.set(Math.sin(n),0,Math.cos(n)),fg.set(-Ga.z,0,Ga.x),Jn.copy(y.pos).addScaledVector(Ga,t[0]).addScaledVector(fg,t[1]),Jn.y+=t[2],Ss.copy(y.pos).addScaledVector(Ga,t[3]),Ss.y+=t[4],Iu(Jn);let s=Math.hypot(Jn.x-y.pos.x,Jn.z-y.pos.z);return s<3.2&&i!=="frente"&&(Jn.y+=(3.2-s)*1.2),[Jn,Ss]}var An=document.getElementById("balao"),AS=document.getElementById("b-foto"),RS=document.getElementById("b-nome"),Ar=document.getElementById("b-perg"),Ni=document.getElementById("b-resp"),Wa=new R,si=0,Ro=0,pg=-1,mg=-1;function CS(){if(!y.obj||An.style.display==="none")return;Wa.copy(y.pos),Wa.y+=2,Wa.project(nn);let i=(Wa.x*.5+.5)*En,e=(-Wa.y*.5+.5)*On-18;si||(si=An.offsetWidth,Ro=An.offsetHeight),i=Math.max(si/2+8,Math.min(En-si/2-8,i)),e=Math.max(Ro+On*.07,Math.min(On*.6,e));let t=document.getElementById("cardapio");if(t&&t.offsetParent){let n=t.offsetTop+t.offsetHeight+8,s=t.offsetLeft-8;i+si/2>s&&e-Ro<n&&(s-si>=8?i=s-si/2:e=Math.min(On*.6,n+Ro))}(gi||y.balaoCanto)&&(i=si/2+6,e=Ro+On*.095),i=Math.round(i-si/2),e=Math.round(e-Ro),(i!==pg||e!==mg)&&(pg=i,mg=e,An.style.transform=`translate(${i}px, ${e}px)`)}var Ji=[],Ja=!1,mi=new Audio,Ue=null;mi.crossOrigin="anonymous";var Og=Math.max(.2,Math.min(5,parseFloat(Li.get("volume")||"2.8"))),pu=null;function ri(){if(pu&&pu.context===Ue)return pu;let i=Ue.createDynamicsCompressor();return i.threshold.value=-3,i.knee.value=2,i.ratio.value=20,i.attack.value=.001,i.release.value=.12,i.connect(Ue.destination),pu=i}var IS=-19;function Bg(i){if(i.__g)return i.__g;let e=i.getChannelData(0),t=Math.max(1,Math.floor(i.sampleRate*.4)),n=0,s=0;for(let o=0;o+t<=e.length;o+=t){let a=0;for(let l=o;l<o+t;l+=4)a+=e[l]*e[l];a/=t/4,a>3e-5&&(n+=a,s++)}let r=s?10*Math.log10(n/s):-20;return i.__g=Math.min(4,Math.pow(10,(IS-r)/20))}var gg=!1,$a=null,mu=new Uint8Array(512);async function PS(){if(!gg)try{if(Ue=Ue||new(window.AudioContext||window.webkitAudioContext),Ue.state!=="running")try{await Promise.race([Ue.resume(),new Promise(n=>setTimeout(n,300))])}catch{}if(Ue.state!=="running")return;gg=!0;let i=Ue.createMediaElementSource(mi);$a=Ue.createAnalyser(),$a.fftSize=512,i.connect($a);let e=Ue.createGain();e.gain.value=Og;let t=Ue.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=6,t.ratio.value=5,t.attack.value=.003,t.release.value=.2,i.connect(e),e.connect(t),t.connect(ri())}catch(i){an("amplificador falhou: "+i.message)}}var rf={garca:"sons/garca.mp3",peido:"sons/peido.mp3",freio:"sons/freio.mp3",patrao:"sons/patrao.mp3",passos:"sons/touro_passos.mp3",touroBravo:"sons/touro_bravo.mp3",mugido:"sons/touro_mugido.mp3",bizarro:"sons/touro_bizarro.mp3",grito:"sons/touro_grito.mp3",subindo:"sons/touro_subindo.mp3",caindo:"sons/touro_caindo.mp3",impacto:"sons/touro_impacto.mp3",survive:"sons/survive.mp3",briga:"sons/briga.mp3",surviveIntro:"sons/survive_intro.mp3"},Yd={},Hg={};for(let[i,e]of Object.entries(rf))Hg[i]=fetch(e).then(t=>t.arrayBuffer()).catch(()=>null);var nc=!0,zo=!0,Pu={};function Lr(i,e=.15){let t=Pu[i];if(t){try{t.g.gain.setTargetAtTime(0,Ue.currentTime,e/3),t.src.stop(Ue.currentTime+e)}catch{}delete Pu[i]}}async function Zt(i,e=1){if(zo){try{if(Ue=Ue||new(window.AudioContext||window.webkitAudioContext),Ue.state!=="running")try{await Promise.race([Ue.resume(),new Promise(t=>setTimeout(t,300))])}catch{}if(Ue.state==="running"){if(!Yd[i]){let o=await Hg[i];Yd[i]=Ue.decodeAudioData(o?o.slice(0):await(await fetch(rf[i])).arrayBuffer())}let t=Ue.createBufferSource();t.buffer=await Yd[i];let n=Bg(t.buffer)*e,s=Ue.createGain();s.gain.value=n,t.connect(s),s.connect(ri());let r=new Promise(o=>{t.onended=o,setTimeout(o,(t.buffer.duration+.5)*1e3)});return Pu[i]={src:t,g:s,base:n},t.start(),r}}catch(t){an("efeito "+i+" falhou: "+t.message)}try{let t=new Audio(rf[i]);return t.volume=Math.min(1,e),await t.play(),new Promise(n=>{t.onended=n,t.onerror=n,setTimeout(n,8e3)})}catch{}}}function Do(){if(zo)try{Ue=Ue||new(window.AudioContext||window.webkitAudioContext);let i=Ue.currentTime,e=Ue.createBuffer(1,Ue.sampleRate*.35,Ue.sampleRate),t=e.getChannelData(0);for(let l=0;l<t.length;l++)t[l]=(Math.random()*2-1)*Math.pow(1-l/t.length,3);let n=Ue.createBufferSource();n.buffer=e;let s=Ue.createBiquadFilter();s.type="lowpass",s.frequency.value=700;let r=Ue.createGain();r.gain.value=1.1,n.connect(s),s.connect(r),r.connect(ri()),n.start(i);let o=Ue.createOscillator();o.type="sine",o.frequency.setValueAtTime(110,i),o.frequency.exponentialRampToValueAtTime(40,i+.3);let a=Ue.createGain();a.gain.setValueAtTime(1.1,i),a.gain.exponentialRampToValueAtTime(.001,i+.35),o.connect(a),a.connect(ri()),o.start(i),o.stop(i+.4)}catch{}}function zg(i){!i||!zo||(async()=>{try{if(Ue=Ue||new(window.AudioContext||window.webkitAudioContext),Ue.state!=="running")try{await Promise.race([Ue.resume(),new Promise(e=>setTimeout(e,300))])}catch{}if(Ue.state==="running"){let e=await Ue.decodeAudioData(await(await fetch(i)).arrayBuffer()),t=Ue.createBufferSource();t.buffer=e;let n=Ue.createGain();n.gain.value=Bg(e)*1.15,t.connect(n),n.connect(ri()),t.start();return}}catch{}try{let e=new Audio(i);e.volume=1,e.play().catch(()=>{})}catch{}})()}function an(i){console.warn(i);try{window.__sock&&window.__sock.emit("log",i)}catch{}}async function $n(i,e){let t=Math.max(2.5,i.length/14),n,s=new Promise(d=>n=d),r=!1,o=!zo;if(o&&(e=null),e){try{mi.src=e,mi.volume=1,await PS(),await mi.play(),r=!0,mi.onended=()=>n(),mi.onerror=()=>n(),await new Promise(d=>{isFinite(mi.duration)?d():mi.onloadedmetadata=d,setTimeout(d,800)}),isFinite(mi.duration)&&(t=mi.duration)}catch(d){an("\xE1udio 1 falhou: "+(d&&d.name+" "+d.message))}if(!r)try{if(Ue=Ue||new(window.AudioContext||window.webkitAudioContext),Ue.state!=="running")try{await Promise.race([Ue.resume(),new Promise(m=>setTimeout(m,400))])}catch{}if(Ue.state!=="running")throw new Error("som bloqueado: clique na tela");let d=await(await fetch(e)).arrayBuffer(),f=await Ue.decodeAudioData(d),p=Ue.createBufferSource();p.buffer=f;let x=Ue.createGain();x.gain.value=Og,p.connect(x),x.connect(ri()),p.onended=()=>n(),p.start(),r=!0,t=f.duration,an("\xE1udio tocado pelo 2\xBA jeito (Web Audio), estado: "+Ue.state)}catch(d){an("\xE1udio 2 falhou: "+(d&&d.name+" "+d.message))}}if(!r&&!e&&!o&&"speechSynthesis"in window){let d=new SpeechSynthesisUtterance(i);d.lang="pt-BR",d.rate=1.02,d.pitch=.8;let f=speechSynthesis.getVoices().find(p=>/pt[-_]BR/i.test(p.lang)&&/\bmale|antonio|daniel|ricardo|homem|masculin/i.test(p.name)&&!/female|feminin|maria|francisca|luciana|helo/i.test(p.name));f?(d.voice=f,d.onend=()=>n(),d.onerror=()=>n(),speechSynthesis.speak(d),r=!0):an("sem \xE1udio para esta fala (e sem voz masculina no navegador): s\xF3 o texto")}let a=performance.now(),l=-1,c=()=>{let d=Math.min(1,(performance.now()-a)/(t*1e3*.92)),f=Math.ceil(i.length*d);f!==l&&(l=f,Ni.textContent=i.slice(0,f),si=0),d<1&&y.falando&&requestAnimationFrame(c)};c();let u=new Promise(d=>setTimeout(d,(t+6)*1e3));r||setTimeout(()=>n(),t*1e3);let h=new Promise(d=>setTimeout(d,Math.max(2500,i.length/15*1e3)));await Promise.race([Promise.all([s,h]),u]),Ni.textContent=i}var gu=new Set;function _f(i){if(i.id){if(gu.has(i.id))return;gu.add(i.id),gu.size>300&&gu.clear()}if(At&&i.tipo==="presente")try{At.presente(i)}catch(e){an("presente no jogo: "+e.message)}if(i.evento||i.prioridade){let e=Ji.findIndex(t=>!t.evento);if(e>=0){Ji.splice(e,0,i),ic();return}}Ji.push(i),ic()}function bs(i){i.forcaSom=!0,Ji.unshift(i),ic()}var Vg=0;setInterval(()=>{if(Ja&&performance.now()-Vg>15e4){if(an("fala travada por 150 s: destravando a fila"+(Ge.voo?" (estava no voo dos bal\xF5es)":"")),Ge.voo)try{Rf()}catch{}Ja=!1,y.falando=!1,ic()}},5e3);async function ic(){if(Ja||!Ji.length)return;Ja=!0,Vg=performance.now(),$g()&&!(Ji[0]&&Ji[0].evento==="voo")&&await jS();let i=Ji.shift();if(AS.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#f59e0b"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>"),RS.textContent=i.nome?"@"+i.nome:"",i.presenteImg){Ar.textContent="";let n=document.createElement("img");if(n.className="presente-img",n.src=i.presenteImg,n.alt="",n.onerror=()=>{n.src="img/coracao.png"},Ar.appendChild(n),(i.qtd||1)>1){let s=document.createElement("span");s.className="presente-qtd",s.textContent=i.qtd+"x",Ar.appendChild(s)}Ar.style.display="block"}else Ar.textContent=i.pergunta||(i.tipo==="chegada"?"chegou na live \u{1F44B}":""),Ar.style.display=Ar.textContent?"block":"none";Ni.textContent="",jt.jogo||(i.acao?Fo(i.acao):i.danca&&Fo("danca"));let e=i.tipo!=="monologo"&&i.tipo!=="operador";An.classList.toggle("vip",!!i.vip),e&&(An.style.display="block",si=0,An.classList.remove("sai"),An.offsetWidth,An.classList.add("entra")),y.falando=!0,dg=y.estado==="acao"?null:"frente",zo=nc||!!i.forcaSom,Ou=i.tipo==="presente",i.turma&&Ho(i.turma);try{if(i.evento==="garca"){An.style.display="none";let n=i.garcaLugares||[],s=Math.max(1,Math.min(3,n.length||i.qtd||1));for(let r=0;r<s;r++)await cf(r,n[r]);Fo("bravo"),An.style.display="block",si=0,await NS(.3)}else i.evento==="patrao"&&(y.musicaCena="patrao",await HS(),await Zt("patrao"))}catch(n){an("evento falhou: "+n.message)}if(i.evento==="diva")try{await cb(i)}catch(n){an("diva falhou: "+n.message),ab()}else if(i.evento==="voo")try{await ib(i)}catch(n){an("voo falhou: "+n.message),Rf()}else if(i.evento==="touro"&&sc&&Un)try{await ZS(i)}catch(n){an("touro falhou: "+n.message),Zg()}else await $n(i.resposta,i.audio);if(i.evento==="patrao"&&y.caminhao){try{await kS(i),y.caminhao&&hf(),i.resposta3?(Ni.textContent="",await $n(i.resposta3,i.audio4)):i.resposta2&&!i.resposta3&&!y.protestou&&(Ni.textContent="",await $n(i.resposta2,i.audio2))}catch(n){an("caminh\xE3o falhou: "+n.message)}Ef(),Vu(),y.musicaCena=null}let t=i.rapida&&Ji[0]&&Ji[0].rapida;await new Promise(n=>setTimeout(n,i.rapida?250:1400)),e&&!t&&(An.classList.remove("entra"),An.classList.add("sai"),await new Promise(n=>setTimeout(n,i.rapida?200:350)),An.style.display="none"),y.falando=!1,Ou=!1,dg=null,wS=performance.now()+4e3,i.onDone&&i.onDone(),Ja=!1,setTimeout(ic,t?60:i.rapida?200:500)}var wu=[];function Qe(i){wu.push(i)}function LS(i){for(let e=wu.length-1;e>=0;e--)wu[e](i)===!1&&wu.splice(e,1)}var NS=i=>new Promise(e=>setTimeout(e,i*1e3)),Ys=(i,e,t)=>{let n=e-i;return n=Math.atan2(Math.sin(n),Math.cos(n)),i+n*t},Pi=i=>i*i*(3-2*i);function yf(){let i=u=>{let h=((u-zt(0))%xt+xt)%xt;return h<xt/2?h:h-xt},e=i(y.pos.x),t=i(y.pos.z),n=Tr-1.5,s=Zi+1.5,r=Math.abs(e)>n&&Math.abs(e)<s,o=Math.abs(t)>n&&Math.abs(t)<s,a;r&&!o?a=!0:o&&!r?a=!1:a=Math.abs(Math.cos(y.yaw))>=Math.abs(Math.sin(y.yaw));let l=a?new R(0,0,-Math.sign(e||1)):new R(Math.sign(t||1),0,0),c=new R(-l.z,0,l.x);return{f:l,r:c}}var of=!1;function DS(){y.estado="evento",y.camYaw=y.yaw,of=!0}function Vu(){Ef(),y.balaoCanto=!1,y.estado="andar",y.camYaw=null,y.planoEvento=null,y.obj.visible=!0,Ct("andar",.5)}var US=["rig_CharRoot","rig_CharRoot003","rig_CharRoot004","rig_CharRoot001","rig_CharRoot006","rig_CharRoot002","rig_CharRoot007","rig_CharRoot005"],FS=[1.68,1.78,1.8,1.7,1.25,1.82,1.72,1.66],Un=null,Lu=null,af=[],ku=null;new Ci().load("models/turma.glb",i=>{i.scene.updateMatrixWorld(!0),Un=US.map((e,t)=>{let n=i.scene.getObjectByName(e);if(!n)return null;let s=i.animations.filter(r=>r.name.startsWith("c"+t+"_")).map(r=>{let o=r.clone();return o.name=r.name.slice(r.name.indexOf("_")+1),o});return{rig:n,clips:s,k:t,alt:FS[t]}}).filter(e=>e&&e.alt>=1.4),console.log("turma carregada",Un.length)},void 0,i=>an("turma.glb falhou: "+i.message));new Ci().load("models/patrao.glb",i=>{Lu=i.scene,af=i.animations;let e=i.animations.find(n=>n.name.startsWith("bravo"))?.tracks.find(n=>/Hips\.position$/.test(n.name)),t=i.animations.find(n=>n.name.startsWith("carregando"));if(e&&t){for(let n of t.tracks)if(/Hips\.position$/.test(n.name)){let s=n.values;for(let r=0;r<s.length;r+=3)s[r]=e.values[0],s[r+1]=e.values[1],s[r+2]=e.values[2]}}},void 0,i=>an("patrao.glb falhou: "+i.message));var sc=null,Uo=[];new Ci().load("models/touro.glb",i=>{let e=new rn().setFromObject(i.scene),t=2.7/(e.max.z-e.min.z);i.scene.scale.setScalar(t),i.scene.position.y=-e.min.y*t,sc=i.scene,Uo=i.animations,console.log("touro carregado",Uo.map(n=>n.name+" "+n.duration.toFixed(1)).join(", "))},void 0,i=>an("touro n\xE3o carregou: "+(i.message||i)));new Ci().load("models/gaivota.glb",i=>{i.scene.updateMatrixWorld(!0);let e=new Tt,t=new rn;i.scene.traverse(r=>{if(r.isMesh){let o=new Se(r.geometry.clone().applyMatrix4(r.matrixWorld),r.material.clone());o.material.metalness=0,o.material.roughness=.8,e.add(o),t.expandByObject(o)}});let n=t.getCenter(new R),s=t.max.x-t.min.x;for(let r of e.children)r.geometry.translate(-n.x,-n.y,-n.z),r.geometry.scale(1/s,1/s,1/s);ku=e},void 0,i=>an("gaivota.glb falhou: "+i.message));function vf(i){let e=ks(i.rig);i.rig.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.position.set(0,0,0);let t=new Tt;t.add(e),e.traverse(c=>{c.isMesh&&(c.frustumCulled=!1,c.material=c.material.clone(),c.material.metalness=0,c.material.roughness=.85)});let n=new ys(e),s={};for(let c of i.clips){let u=n.clipAction(c);s[c.name]=u,Hu[c.name]?.once&&(u.setLoop(Vs,1),u.clampWhenFinished=!0)}s.andar.play(),n.update(0),t.updateMatrixWorld(!0);let r=new rn().setFromObject(t,!0),o=r.max.y-r.min.y,a=i.alt/o;e.scale.multiplyScalar(a),t.updateMatrixWorld(!0);let l=new rn().setFromObject(t,!0);return e.position.set(-(l.min.x+l.max.x)/2,-l.min.y,-(l.min.z+l.max.z)/2),{inner:t,mixer:n,acts:s}}function Mf(){if(!Lu)return null;let i=ks(Lu);i.traverse(u=>{u.isMesh&&(u.frustumCulled=!1,u.material&&(u.material.metalness=0))});let e=new Tt;e.add(i);let t=new ys(i),n=af.find(u=>u.name.startsWith("bravo"));n&&(t.clipAction(n).play(),t.update(0)),e.updateMatrixWorld(!0);let s=new rn().setFromObject(i,!0),r=1.72/(s.max.y-s.min.y);i.scale.multiplyScalar(r),e.updateMatrixWorld(!0);let o=new rn().setFromObject(i,!0);i.position.set(-(o.min.x+o.max.x)/2,-o.min.y,-(o.min.z+o.max.z)/2);let a=t,l={};for(let u of af)l[u.name.split(".")[0]]=a.clipAction(u);l.bravo&&l.bravo.play();let c=u=>{let h=null;return i.traverse(d=>{!h&&d.isBone&&d.name.replace(/[^a-z]/gi,"").toLowerCase().endsWith(u.toLowerCase())&&(h=d)}),h};return e.userData.bracos={R:[c("mixamorigRightArm"),c("mixamorigRightForeArm"),c("mixamorigRightHand")],L:[c("mixamorigLeftArm"),c("mixamorigLeftForeArm"),c("mixamorigLeftHand")]},e.userData.mixer=a,e.userData.acts=l,e.userData.ik=null,qe.add(e),Qe(u=>{if(!e.parent)return!1;a.update(u),e.userData.ik&&(e.updateMatrixWorld(!0),e.userData.ik())}),e}function OS(){let i=new Tt,e={value:0};for(let t of ku.children){let n=t.material.clone();n.onBeforeCompile=s=>{s.uniforms.uFlap=e,s.vertexShader=`uniform float uFlap;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        { float sx = sign(transformed.x); float ax = abs(transformed.x);
          float w = smoothstep(.06, .5, ax); float ang = uFlap * w;
          vec2 p = vec2(ax - .06, transformed.y); float c = cos(ang), s = sin(ang);
          transformed.x = sx * (.06 + p.x * c - p.y * s); transformed.y = p.x * s + p.y * c; }`)},n.customProgramCacheKey=()=>"gaivota",i.add(new Se(t.geometry,n))}return i.userData.asas=[],i.userData.flap=e,i.scale.setScalar(1.7),i}function kg(){if(ku)return OS();let i=new Tt,e=new mt({color:16052714,roughness:.8}),t=new mt({color:10133670,roughness:.8}),n=new mt({color:15905076,roughness:.6}),s=new Mt({color:1118481}),r=new Se(new Sn(.22,14,10),e);r.scale.set(1,.9,2.1),i.add(r);let o=new Se(new Tn(.045,.06,.55,8),e);o.position.set(0,.2,.45),o.rotation.x=.9,i.add(o);let a=new Se(new Sn(.08,10,8),e);a.position.set(0,.38,.66),i.add(a);let l=new Se(new Sn(.016,6,6),s);l.position.set(.06,.4,.7),i.add(l);let c=l.clone();c.position.x=-.06,i.add(c);let u=new Se(new fs(.03,.32,8),n);u.rotation.x=Math.PI/2,u.position.set(0,.36,.88),i.add(u);for(let d of[-1,1]){let f=new Se(new Tn(.012,.012,.6,5),s);f.rotation.x=Math.PI/2-.2,f.position.set(d*.06,-.12,-.6),i.add(f)}let h=[];for(let d of[-1,1]){let f=new Tt;f.position.set(d*.12,.08,.05),i.add(f);let p=new qt;p.setAttribute("position",new Ut([0,0,.28,d*.95,.02,.05,0,0,-.32,d*.95,.02,.05,d*.8,0,-.25,0,0,-.32],3)),p.computeVertexNormals(),f.add(new Se(p,new mt({color:16052714,roughness:.8,side:en})));let x=new Se(new mn(.22,.3),new mt({color:2829099,side:en}));x.rotation.x=-Math.PI/2,x.position.set(d*.88,.025,-.08),f.add(x),h.push([f,d])}return i.userData.asas=h,i.scale.setScalar(.95),i}function Sf(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#f7f6ef";let t=(s,r,o)=>{e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()};t(64,46,30),t(44,56,18),t(86,54,16),t(62,28,14);for(let[s,r,o]of[[42,46,7],[64,70,9],[88,40,6],[76,56,5]])e.fillRect(s-o/2,50,o,r),t(s,50+r,o*.75);e.fillStyle="rgba(120,130,90,.55)",t(60,44,9),t(70,50,6),e.fillStyle="rgba(40,40,40,.5)",t(56,40,4);let n=new Gn(i);return n.colorSpace=Pt,n}var Ts=null,$i=[],I1=new ba,Nu=null,Oo=null;function BS(){if(!y.cabeca)return null;if(y.obj.updateMatrixWorld(!0),y.topoCabeca)return y.cabeca.localToWorld(y.topoCabeca.clone());let i=y.cabeca.getWorldPosition(new R);return i.y+=.2,i}function Gg(){if(Ts=Ts||Sf(),Oo=Oo||new Mt({map:Ts,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),!y.cabeca||!y.topoCabeca)return Du();let i=y.topoCabeca.clone().normalize(),e=.1,t=new Se(new Sn(e,20,10,0,Math.PI*2,0,Math.PI*.3),Oo),n=1/y.cabeca.getWorldScale(new R).x;t.scale.setScalar(n),t.position.copy(y.topoCabeca).addScaledVector(i,(-e+.004)*n),t.quaternion.setFromUnitVectors(new R(0,1,0),i),t.rotateY(Oe()*6.28),y.cabeca.add(t),$i.push(t),clearTimeout(Nu),Nu=setTimeout(()=>{for(let s of $i)s.parent&&s.parent.remove(s),s.geometry.dispose();$i.length=0},9e4)}function Du(){Ts=Ts||Sf(),Oo=Oo||new Mt({map:Ts,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});let i=$i.length,e=Math.min(1,i/10),t=0,n=1.3,s=y.peitoZ||.18;for(let d=0;d<12;d++){let f=(Oe()-.5)*2*(.08+.17*e),p=1.24+Oe()*.14-e*Oe()*.7+e*Oe()*.06,x=y.frenteCorpo&&y.frenteCorpo.get(Math.round(p/.05)+":"+Math.round(f/.04));if(x!==void 0||!y.frenteCorpo){t=f,n=p,s=x??s;break}}let r=.26+Oe()*.1+e*.06,o=new Se(new mn(r*.85,r),Oo),a=y.obj.localToWorld(new R(t,n,s+.02)),l=new R(Math.sin(y.yaw),0,Math.cos(y.yaw));o.position.copy(a),o.lookAt(a.clone().add(l)),o.rotateZ((Oe()-.5)*1.6),qe.add(o);let c=y.peito||y.obj,u=1e9,h=new R;for(let d of y.ossosMancha||[]){d.getWorldPosition(h);let f=h.distanceToSquared(a);f<u&&(u=f,c=d)}for(c.attach(o),$i.push(o);$i.length>40;){let d=$i.shift();d.parent&&d.parent.remove(d),d.geometry.dispose()}clearTimeout(Nu),Nu=setTimeout(()=>{for(let d of $i)d.parent&&d.parent.remove(d),d.geometry.dispose();$i.length=0},9e4)}var xg=-1;function cf(i=0,e){let t=(e?e==="careca":Oe()<.35)&&!!y.topoCabeca;return new Promise(n=>{let s=kg();qe.add(s),Zt("garca"),s.traverse(x=>{if(x.isMesh){for(let m of[].concat(x.material))m.transparent=!0;x.renderOrder=20,x.onBeforeRender=m=>{let g=m.info.render.frame;xg!==g&&(xg=g,m.clearDepth())}}});let r=document.getElementById("cardapio");r&&(r.style.transition="opacity .3s",r.style.opacity=".25");let o=()=>{r&&(r.style.opacity="")},{f:a}={f:new R(Math.sin(y.yaw),0,Math.cos(y.yaw))},l=new R(a.z,0,-a.x),c=i?(i%2?-1:1)*(cf.lado||1):cf.lado=Oe()<.5?1:-1,u=5.2,h=0,d=!1,f=null,p=0;Qe(x=>{h+=x;let m=h/u,g;m<.35?g=-12+11.7*Pi(m/.35):m<.6?g=-.3+.6*((m-.35)/.25):g=.3+14*Math.pow((m-.6)/.4,2);let v=Math.sin(m*Math.PI)*.25,T=new R(Math.sin(y.camYaw??y.yaw),0,Math.cos(y.camYaw??y.yaw)),S=new R(T.z,0,-T.x);s.position.copy(y.pos).addScaledVector(T,-1.4).addScaledVector(S,g*c*.8),s.position.y=y.pos.y+2.5+v,s.lookAt(s.position.clone().addScaledVector(S,c).add(new R(0,m>.6?.15:0,0)));let C=m>.35&&m<.6?Math.sin(h*22)*.45:Math.sin(h*11)*.7;for(let[A,_]of s.userData.asas)A.rotation.z=_*C;if(s.userData.flap&&(s.userData.flap.value=C),!d&&m>.45&&(d=!0,f=new Se(new Sn(.05,8,6),new Mt({color:16250607,transparent:!0})),f.renderOrder=21,f.position.copy(s.position),f.position.y-=.15,qe.add(f)),f){p+=x;let A=t?BS()||y.pos.clone().setY(y.pos.y+1.75):y.pos.clone().addScaledVector(T,.18).setY(y.pos.y+1.4);f.position.lerp(A,Math.min(1,x*7+p*.12)),(f.position.distanceTo(A)<.08||p>.7)&&(qe.remove(f),f=null,t?Gg():Du(),Zt("peido"),n())}if(h>u)return qe.remove(s),o(),d||(Du(),Zt("peido"),n()),!1})})}var Zd=null;function Wg(){if(Zd)return Zd;let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d");e.fillStyle="#f3eee2",e.fillRect(0,0,512,256),e.fillStyle="#1f3b73",e.fillRect(0,0,512,46),e.fillRect(0,210,512,46),e.fillStyle="#c0262d",e.font="bold 64px Georgia, serif",e.textAlign="center",e.fillText("JORNAL",256,112),e.fillStyle="#1b1b1b",e.font="bold 34px Georgia, serif",e.fillText("DO BAIRRO",256,156),e.font="italic 22px Georgia, serif",e.fillText("entregas desde 1962",256,192),e.fillStyle="#ffffff",e.font="bold 22px Arial",e.fillText("DAILY NEWS \u2022 DAILY NEWS \u2022 DAILY NEWS",256,31);let t=new Gn(i);return t.colorSpace=Pt,Zd=t}function bf(){let i=new Tt,e=new mt({color:2046835,roughness:.5}),t=new mt({color:15986402,roughness:.7}),n=new mt({map:Wg(),roughness:.7}),s=new mt({color:2240576,roughness:.2,metalness:.3}),r=new mt({color:1381653,roughness:.9}),o=new mt({color:13620182,roughness:.3,metalness:.6}),a=new Se(new ut(2.3,2.4,4.2),[n,n,t,t,n,t]);a.position.set(0,1.85,-.9),i.add(a),a.geometry.groups.forEach((C,A)=>C.materialIndex=A);let l=new Se(new ut(2.2,1.7,1.8),e);l.position.set(0,1.4,2.15),i.add(l);let c=new Se(new ut(2.1,.8,.8),e);c.position.set(0,.95,3.35),i.add(c);let u=new Se(new ut(2.05,.7,.05),s);u.position.set(0,1.8,3.06),u.rotation.x=-.15,i.add(u);for(let C of[-1,1]){let A=new Se(new ut(.05,.6,.9),s);A.position.set(C*1.11,1.75,2.25),i.add(A)}let h=new Tt;h.position.set(-1.12,1.25,2.2+.475),i.add(h);let d=new Se(new ut(.04,1.25,.95),new mt({color:2772111,roughness:.5}));d.position.set(0,0,-.475),h.add(d);let f=new Se(new ut(.05,.45,.7),s);f.position.set(-.01,.3,-.45),h.add(f),i.userData.portaGeo=d,i.userData.dobra=h;let p=new Se(new mn(.68,.68),new Mt({color:328965}));p.rotation.x=-Math.PI/2,p.position.set(-.55,3.056,-.9),i.add(p);let x=new Tt;x.position.set(-.55+.38,3.06,-.9),i.add(x);let m=new Se(new ut(.76,.05,.76),new mt({color:9080726,roughness:.45,metalness:.5}));m.position.set(-.38,.025,0),x.add(m);let g=new Se(new ut(.06,.04,.22),o);g.position.set(-.66,.065,0),x.add(g),i.userData.alcapao=x;let v=new Se(new ut(1.4,.5,.05),o);v.position.set(0,.95,3.76),i.add(v);for(let C of[-1,1]){let A=new Se(new wi(.15,12),new Mt({color:16774084}));A.position.set(C*.78,1,3.77),i.add(A)}let T=new Se(new ut(2,.3,6.6),new mt({color:2236962}));T.position.set(0,.55,.35),i.add(T);let S=[];for(let C of[2.6,-.7,-2.1])for(let A of[-1,1]){let _=new Se(new Tn(.48,.48,.35,16),r);_.rotation.z=Math.PI/2,_.position.set(A*1.02,.48,C),i.add(_),S.push(_)}return i.userData.rodas=S,i}function Xg(){let i=t=>{let n=((t-zt(0))%xt+xt)%xt;return Math.abs(n<xt/2?n:n-xt)},e=Zi+1.5;return i(y.pos.x)<e&&i(y.pos.z)<e}async function HS(){if(Xg()){let i=a=>{let l=((a-zt(0))%xt+xt)%xt;return l<xt/2?l:l-xt},e=i(y.pos.x),t=i(y.pos.z),n=Zi+2.5,s=Math.abs(Math.sin(y.yaw))>=Math.abs(Math.cos(y.yaw)),r=s?new R(Math.sign(e)||1,0,0):new R(0,0,Math.sign(t)||1),o=n-Math.abs(s?e:t);if(o>0){let a=y.pos.clone(),l=a.clone().addScaledVector(r,o),c=o/1.5;y.estado="evento",Ct("andar",.25);let u=y.yaw,h=Math.atan2(r.x,r.z);await new Promise(d=>{let f=0;Qe(p=>{f+=p;let x=Math.min(1,f/c);if(y.yaw=Ys(u,h,Math.min(1,x*4)),y.pos.lerpVectors(a,l,x),x>=1)return d(),!1})})}}return new Promise(i=>{DS(),Ct("bravo",.5);let{f:e,r:t}=yf(),n=bf();qe.add(n);let s=y.pos.clone().addScaledVector(t,-(Ig-3.05)).addScaledVector(e,-1.6);s.y=0,y.planoEvento={base:y.pos.clone(),f:e,r:t};for(let[c,u,h]of zu){let d=u-s.x,f=h-s.z,p=d*e.x+f*e.z;Math.abs(d*t.x+f*t.z)<3&&p>-40&&p<8&&ws.set(c,999,999,0)}let r=s.clone().addScaledVector(e,-34);n.position.copy(r),n.rotation.set(0,Math.atan2(e.x,e.z),0,"YXZ");let o=2.6,a=0,l=!1;Qe(c=>{a+=c,!l&&a>o-1.6&&(l=!0,Zt("freio"));let u=Math.min(1,a/o),h=1-Math.pow(1-u,3),d=n.position.clone();n.position.lerpVectors(r,s,h);let f=n.position.distanceTo(d)/Math.max(c,.001);for(let p of n.userData.rodas)p.rotation.x+=f*c/.48;if(n.rotation.x=u>.92&&u<1?Math.sin(a*30)*.01:0,u>=1){let p=Mf();if(p){let x=n.position.clone().addScaledVector(t,1.6).addScaledVector(e,2.2);p.position.set(x.x,y.pos.y,x.z),p.rotation.y=Math.atan2(y.pos.x-x.x,y.pos.z-x.z),y.caminhao.patrao=p}return i({cam:n,f:e,r:t}),!1}}),y.caminhao={cam:n,f:e,r:t}})}function zS(){if(Ef(),!y.cabeca)return;y.obj.updateMatrixWorld(!0);let i=y.cabeca.getWorldPosition(new R),e=new R(0,0,1).transformDirection(y.obj.matrixWorld);e.y=0,e.normalize();let t=new R(-e.z,0,e.x),n=y.altCabeca||.26,s=new Se(new Sn(n*.13,16,12),new mt({color:4857180,roughness:.55,emissive:2230828}));s.scale.set(1.15,.85,.3),s.position.copy(i).addScaledVector(new R(0,1,0),n*(y.olhoY??.52)).addScaledVector(e,n*(y.olhoF??.4)).addScaledVector(t,n*(y.olhoL??.24)),s.lookAt(s.position.clone().add(e)),qe.add(s),y.cabeca.attach(s),y.olhoRoxo=s}function Ef(){let i=y.olhoRoxo;i&&(i.parent&&i.parent.remove(i),i.geometry.dispose(),y.olhoRoxo=null)}function VS(i=1){if(zo)try{Ue=Ue||new(window.AudioContext||window.webkitAudioContext);let e=Ue.currentTime,t=Ue.createBuffer(1,Ue.sampleRate*.12,Ue.sampleRate),n=t.getChannelData(0);for(let u=0;u<n.length;u++)n[u]=(Math.random()*2-1)*Math.pow(1-u/n.length,5);let s=Ue.createBufferSource();s.buffer=t;let r=Ue.createBiquadFilter();r.type="bandpass",r.frequency.value=900+Math.random()*900,r.Q.value=.8;let o=Ue.createGain();o.gain.value=1.6*i,s.connect(r),r.connect(o),o.connect(ri()),s.start(e);let a=Ue.createOscillator();a.type="sine";let l=130+Math.random()*60;a.frequency.setValueAtTime(l,e),a.frequency.exponentialRampToValueAtTime(45,e+.18);let c=Ue.createGain();c.gain.setValueAtTime(1.2*i,e),c.gain.exponentialRampToValueAtTime(.001,e+.22),a.connect(c),c.connect(ri()),a.start(e),a.stop(e+.25)}catch{}}function qg(i,e=16){let t=[];for(let s=0;s<e;s++){let r=new Ei(new li({map:ii(),color:11901558,transparent:!0,opacity:.7,depthWrite:!1}));r.position.copy(i),r.position.y+=.15+Math.random()*.4,r.position.x+=(Math.random()-.5)*1.4,r.position.z+=(Math.random()-.5)*1.4;let o=.6+Math.random()*.8;r.scale.setScalar(o),qe.add(r),t.push({m:r,s0:o,v:new R((Math.random()-.5)*1.5,.4+Math.random()*.6,(Math.random()-.5)*1.5),vida:1.6+Math.random()})}let n=0;Qe(s=>{n+=s;let r=0;for(let o of t){let a=n/o.vida;if(a>=1){o.m.parent&&qe.remove(o.m);continue}r++,o.m.position.addScaledVector(o.v,s*(1-a)),o.m.scale.setScalar(o.s0*(1+a*2.2)),o.m.material.opacity=.7*(1-a)}if(!r)return!1})}async function kS(i){let e=i.audio3;y.protestou=!1;let{cam:t,f:n,r:s}=y.caminhao,r=y.caminhao.patrao,o=t.position.clone().addScaledVector(s,1.35).addScaledVector(n,2.2);o.y=y.pos.y;let a=t.userData.dobra,l=(D,z)=>new Promise(P=>{if(!a)return P();let V=a.rotation.y,H=0;Qe(U=>{H+=U;let Q=Math.min(1,H/z);if(a.rotation.y=V+(D-V)*Pi(Q),Q>=1)return P(),!1})}),c=D=>new Promise(z=>{let P=0;Qe(V=>{if(P+=V,P>D)return z(),!1})}),u=(D,z)=>new Promise(P=>{let V=0;Qe(H=>{V+=H;let U=D*(1-V/z);if(t.rotation.z=Math.sin(V*22)*.04*U,t.position.y=Math.abs(Math.sin(V*13))*.08*U,V>z)return t.rotation.z=0,t.position.y=0,P(),!1})}),h=t.localToWorld(new R(0,1.3,2.15));if(r){let D=r.userData.acts,z=(Ee,Re=.25)=>{let Le=D[Ee];if(Le){for(let[et,ie]of Object.entries(D))if(et!==Ee&&ie.isRunning()){Le.reset().play(),Le.crossFadeFrom(ie,Re,!1);return}Le.reset().play()}},P=(Ee,Re,Le)=>new Promise(et=>{let ie=r.position.clone(),St=r.rotation.y,nt=Math.atan2(Re.x,Re.z),Lt=0;Qe(Gt=>{Lt+=Gt;let Wt=Math.min(1,Lt/Le);if(r.rotation.y=Ys(St,nt,Math.min(1,Wt*2.5)),r.position.lerpVectors(ie,Ee,Pi(Wt)),Wt>=1)return et(),!1})}),V=s.clone().negate(),H=t.position.clone().addScaledVector(s,1.75).addScaledVector(n,1.55);H.y=r.position.y,z("andar"),await P(H,V,.55),D.abrir_porta&&(D.abrir_porta.timeScale=1.7,D.abrir_porta.setLoop(Vs,1),D.abrir_porta.clampWhenFinished=!0,z("abrir_porta",.2)),await c(.45),await l(1.25,.4),await c(.15),y.yaw=Math.atan2(V.x,V.z);let U=y.pos.clone().addScaledVector(s,.75);U.y=r.position.y,z("andar"),await P(U,V,.8),z("bravo");let Q=null,G=null,j=[],ae=new R;y.obj.traverse(Ee=>{Ee.isBone&&/Neck$/.test(Ee.name)&&(Q=Ee),Ee.isBone&&/Hips$/.test(Ee.name)&&(G=Ee),Ee.isBone&&/(Head|Neck|Spine2|Hips|Arm|ForeArm|Hand|UpLeg|Leg|Foot)$/.test(Ee.name)&&j.push(Ee)});let be=0,fe=()=>{let Ee=new R(Math.sin(r.rotation.y),0,Math.cos(r.rotation.y)),Re=new R(-Ee.z,0,Ee.x),Le=new rt().setFromAxisAngle(new R(0,1,0),r.rotation.y),et=r.position.clone().addScaledVector(Ee,.55);return et.y=.12+.25*be,y.carregado={pos:et,quat:Le},{bF:Ee,bR:Re}};r.userData.ik=()=>{let{bF:Ee,bR:Re}=fe();if(!Q||!G)return;y.obj.position.copy(y.carregado.pos),y.obj.quaternion.copy(y.carregado.quat),y.obj.updateMatrixWorld(!0);let Le=1e9;for(let St of j)St.getWorldPosition(ae),Le=Math.min(Le,ae.sub(r.position).dot(Ee));Le<.35&&(y.carregado.pos.addScaledVector(Ee,.35-Le),y.obj.position.copy(y.carregado.pos),y.obj.updateMatrixWorld(!0));let et=Q.getWorldPosition(new R).addScaledVector(Ee,-.1);et.y+=.04;let ie=G.getWorldPosition(new R).addScaledVector(Ee,-.14);Qa(r.userData.bracos.R,et,Re),Qa(r.userData.bracos.L,ie,Re.clone().negate())},Ct(y.acts.debatendo?"debatendo":"flutuar",.2);let X=Promise.resolve();i.resposta2&&i.resposta3&&(Ni.textContent="",y.protestou=!0,X=$n(i.resposta2,i.audio2)),await new Promise(Ee=>{let Re=0;Qe(Le=>{if(Re+=Le,be=Math.min(1,Re/.35),Re>.7)return Ee(),!1})});let ue=o.clone().addScaledVector(s,1.3);ue.y=r.position.y,z("andar"),D.andar&&(D.andar.timeScale=1.6),await P(ue,V,1),z("bravo"),await Promise.race([X,c(3.5)]);let de=y.carregado.pos.clone(),ee=y.carregado.quat.clone();r.userData.ik=null,await new Promise(Ee=>{let Re=0;Qe(Le=>{Re+=Le;let et=Math.min(1,Re/.5),ie=de.clone().lerp(h.clone().setY(.4),et);ie.y+=Math.sin(et*Math.PI)*1;let St=ee.clone().multiply(new rt().setFromAxisAngle(new R(1,0,0),et*Math.PI*1.5));if(y.carregado={pos:ie,quat:St},et>=1)return Ee(),!1})}),y.carregado=null,y.obj.visible=!1,y.pos.copy(o),r.visible=!1,Do();let ne=u(1.4,.5);await c(.15),await l(0,.2),Do(),await ne,await c(.15);let ce=Zt("briga",1.1),pe=(async()=>{await c(.3),i.briga&&(Ni.textContent="",await $n(i.briga,i.audioBriga)),await c(.3)})(),we=!1,Xe=!1,Ye=!0;ce.then(()=>{we=!0}),pe.then(()=>{Xe=!0,Ye=!1,Lr("briga",.3)}),setTimeout(()=>{Ye=!1,Lr("briga",.3)},6e3),await new Promise(Ee=>{let Re=0,Le=null;Qe(et=>{Re+=et,!Ye&&Le===null&&(Le=Re);let ie=Ye?1:Math.max(0,1-(Re-Le)*3);if(t.rotation.z=(Math.sin(Re*19)*.05+Math.sin(Re*31)*.025)*ie,t.position.y=Math.abs(Math.sin(Re*11))*.1*ie,!Ye&&ie<=0)return t.rotation.z=0,t.position.y=0,Ee(),!1})}),await c(.15)}else Ct("andar",.3),y.acts.andar.timeScale=1,await new Promise(D=>{let z=y.pos.clone(),P=y.yaw,V=Math.atan2(o.x-z.x,o.z-z.z),H=0;Qe(U=>{H+=U;let Q=Math.min(1,H/1.4);if(y.yaw=Ys(P,V,Math.min(1,Q*3)),y.pos.lerpVectors(z,o,Pi(Q)),Q>=1)return D(),!1})}),y.obj.visible=!1,await u(1,1.5);let d=Math.atan2(s.x,s.z),f=new rt().setFromAxisAngle(new R(0,1,0),d),p=t.localToWorld(new R(0,3.05,-.9)).addScaledVector(s,.55),x=y.pos.y;Ct("bravo",.01),y.yaw=d,y.carregado={pos:p.clone().setY(p.y-3),quat:f.clone()},y.obj.visible=!0,y.obj.position.copy(y.carregado.pos),y.obj.quaternion.copy(f),y.mixer.update(.05),y.obj.updateMatrixWorld(!0);let m=y.cabeca?y.cabeca.getWorldPosition(new R).y-y.obj.position.y:1.6,g=p.clone().setY(p.y-m+.04),v=g.clone().setY(g.y-.45);y.carregado={pos:v.clone(),quat:f.clone()};let T=y.planoEvento,S=t.userData.alcapao;S&&(Do(),await new Promise(D=>{let z=0;Qe(P=>{z+=P;let V=Math.min(1,z/.22);if(S.rotation.z=-1.95*(1-Math.pow(1-V,3)),V>=1)return D(),!1})})),await c(.1),zS();let C=p.clone().setY(p.y+.22);y.balaoCanto=!0,y.planoEvento={cam:C.clone().addScaledVector(s,1.05).addScaledVector(n,.15).setY(C.y+.12),olha:C.clone().setY(C.y-.03),corte:!0},await new Promise(D=>{let z=0;Qe(P=>{z+=P;let V=Pi(Math.min(1,z/.35));if(y.carregado={pos:v.clone().lerp(g,V),quat:f.clone()},V>=1)return D(),!1})}),await c(1.5);let A=o.clone().addScaledVector(s,2.1).addScaledVector(n,.8);A.y=x;let _=p.clone().lerp(A,.5);y.planoEvento={cam:_.clone().addScaledVector(n,9.5).addScaledVector(s,3.2).setY(x+3.1),olha:_.clone().addScaledVector(s,.3).setY(x+2.3),corte:!0};let E=p.clone();y.acts.saltando&&Ct("saltando",.15),await new Promise(D=>{let z=0;Qe(P=>{z+=P;let V=Math.min(1,z/.5),H=g.clone().lerp(E,Pi(V));if(H.y+=Math.sin(V*Math.PI)*.35,y.carregado={pos:H,quat:f.clone()},V>=1)return D(),!1})}),Ct("bravo",.25);let w=(D,z)=>new Promise(P=>{let V=y.yaw,H=0;Qe(U=>{H+=U;let Q=Pi(Math.min(1,H/z));if(y.yaw=Ys(V,D,Q),y.carregado={pos:E.clone(),quat:new rt().setFromAxisAngle(new R(0,1,0),y.yaw)},Q>=1)return P(),!1})});await c(.1),await w(d+1,.3),await c(.25),await w(d-1,.4),await c(.25),await w(d,.2),await c(.1);let N=o,F=N.clone().addScaledVector(s,.3);F.y=x;{Ct("flutuar",.1),y.yaw=Math.atan2(s.x*1.7+n.x*.8,s.z*1.7+n.z*.8);let D=new rt().setFromAxisAngle(new R(0,1,0),y.yaw),z=ue=>D.clone().multiply(new rt().setFromAxisAngle(new R(1,0,0),ue)),P=new R(0,.95,0),V=E.clone();V.y=E.y+.95;let H=N.clone().addScaledVector(s,2.1).addScaledVector(n,.8);H.y=x+.2;let U=.8;await new Promise(ue=>{let de=0;Qe(ee=>{de+=ee;let ne=Math.min(1,de/U),ce=V.clone().lerp(H,ne);ce.y=V.y+(H.y-V.y)*ne*ne+Math.sin(ne*Math.PI)*.7;let pe=z(Math.min(Math.PI/2,.3+ne*1.6));if(y.carregado={pos:ce.clone().sub(P.clone().applyQuaternion(pe)),quat:pe},ne>=1)return ue(),!1})}),qg(H.clone().setY(x),18),VS(1.4),y.balaoCanto=!1,Do();let Q=H.clone(),G=H.clone().addScaledVector(s,.45).addScaledVector(n,.2);await new Promise(ue=>{let de=0;Qe(ee=>{de+=ee;let ne=Math.min(1,de/.3),ce=Q.clone().lerp(G,1-Math.pow(1-ne,2)),pe=z(Math.PI/2);if(y.carregado={pos:ce.clone().sub(P.clone().applyQuaternion(pe)),quat:pe},ne>=1)return ue(),!1})}),y.pos.copy(G).setY(F.y);let j=y.acts.levantando,ae=z(Math.PI/2),be=G.clone().sub(P.clone().applyQuaternion(ae)),fe=new rt().setFromAxisAngle(new R(0,1,0),y.yaw),X=y.pos.clone();j&&(j.timeScale=0,j.time=0,Ct("levantando",.3)),await new Promise(ue=>{let de=0;Qe(ee=>{de+=ee;let ne=Pi(Math.min(1,de/.3));if(y.carregado={pos:be.clone().lerp(X,ne),quat:ae.clone().slerp(fe,ne)},ne>=1)return ue(),!1})}),y.carregado=null}if(l(0,.3),y.acts.levantando){y.acts.levantando.timeScale=2.3,y.mixer&&y.acts.levantando.getEffectiveWeight()<.9&&Ct("levantando",.25);let D=y.acts.levantando.getClip().duration/2.3;setTimeout(()=>{y.caminhao&&hf()},900);let z=y.acts.levantando,P=z.getClip().duration;await new Promise(V=>{let H=0;Qe(U=>{if(H+=U,z.time>=P-.3||H>D*3)return V(),!1})})}else hf();qe.remove(r||new Ot),y.caminhao&&(y.caminhao.patrao=null),y.yaw=Math.atan2(n.x,n.z),Ct("bravo",.4)}var GS=new R;function WS(){if(!y.ossosChao||!y.obj.visible)return;let i=y.chaoY!=null?y.chaoY:y.pos.y;if(y.obj.position.y>i+3)return;y.obj.updateMatrixWorld(!0);let e=0;for(let t of y.ossosChao){let n=t.o.getWorldPosition(GS).y;e=Math.max(e,i+t.f-n)}e>.002&&(y.obj.position.y+=e,y.obj.updateMatrixWorld(!0))}var gi=null;function Yg(){let i=new Tt,e=ks(sc);i.add(e),e.traverse(o=>{o.isMesh&&(o.frustumCulled=!1,o.castShadow=!1)});let t=new ys(e),n=t.clipAction(Uo[2]||Uo[0]);n.timeScale=2.1,n.play();let s=Uo[0]?t.clipAction(Uo[0]):null,r={};return e.traverse(o=>{o.isBone&&(r[o.name.replace(/_\d+$/,"").replace("Quadruped_Skeleton_","")]=o)}),i.userData={mixer:t,corre:n,parado:s,pescoco:[r.Spine5,r.Spine6,r.Chest1].filter(Boolean),lombo:r.Spine2||r.Spine1,chifrada:0},qe.add(i),i}function XS(i){let e=Un[(qS(i.nome||"")>>>0)%Un.length],t=vf(e),n=new Tt;n.add(t.inner),qe.add(n);let s=t.acts.sentar,r=0;if(s){s.play();let f=1e9,p=null;t.inner.traverse(x=>{!p&&x.isBone&&/Pelvis|Hips|bip[_\s]?\d*_?\d*$/i.test(x.name)&&(p=x)});for(let x=0;x<s.getClip().duration;x+=.2){s.time=x,t.mixer.update(0),t.inner.updateMatrixWorld(!0);let m=p?p.getWorldPosition(new R).y:0;m<f&&(f=m,r=x)}s.time=r,s.paused=!0,t.acts.andar.stop()}t.mixer.update(0),t.inner.updateMatrixWorld(!0);let o={};t.inner.traverse(f=>{let p=f.isBone&&/bip[_\s]?([LR])[_\s]?(Thigh|Calf)/i.exec(f.name);p&&!o[p[1]+p[2]]&&(o[p[1]+p[2]]=f)});let a=null;t.inner.traverse(f=>{!a&&f.isBone&&/Pelvis/i.test(f.name)&&(a=f)});let l=o.LThigh?o.LThigh.getWorldPosition(new R).y:e.alt*.45,c=null;t.inner.traverse(f=>{!c&&/^bip[_\s]?Head\d*_\d+$/i.test(f.name)&&(c=f)}),c||t.inner.traverse(f=>{!c&&f.isBone&&/head/i.test(f.name)&&!/nub|top|end/i.test(f.name)&&(c=f)}),c&&c.scale.setScalar(.001);let u=i0(i.foto,i.nome);qe.add(u);let h=document.createElement("div");h.className="morador";let d=document.createElement("span");return d.textContent="@"+String(i.nome||i.arroba||"").slice(0,18),h.append(d),{holder:n,pe:t,ossos:r0(t.inner),pernas:o,osCab:c,cab:u,rot:h,yQ:l,alt:e.alt,tchau:0}}function qS(i){let e=0;for(let t of String(i))e=e*31+t.charCodeAt(0)|0;return e}function Tu(i,e,t=1){let n=new Ei(new li({map:ii(),color:11901558,transparent:!0,opacity:.6*t,depthWrite:!1}));n.position.copy(e),n.position.y+=.3+Math.random()*.5,n.position.x+=(Math.random()-.5)*1.2,n.position.z+=(Math.random()-.5)*1.2;let s=1+Math.random();n.scale.setScalar(s),qe.add(n),i.poeiras.push({m:n,t:0,s0:s,vida:2+Math.random()*1.2})}function YS(i){let e=new Tt;e.position.copy(i);let t=new Se(new fs(1.9,9,32,1,!0),new Mt({color:16773572,transparent:!0,opacity:0,blending:Ti,depthWrite:!1,side:en}));t.position.y=4.5,e.add(t);let n=new Se(new wi(2,32),new Mt({color:16773572,transparent:!0,opacity:0,blending:Ti,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.2,e.add(n),qe.add(e);let s=1,r=0;return Qe(o=>{if(r+=(s-r)*Math.min(1,o*6),t.material.opacity=.22*r,n.material.opacity=.35*r,s===0&&r<.02)return qe.remove(e),!1}),{some:()=>{s=0}}}function Zg(){let i=gi;if(i){gi=null,y.musicaCena=null;for(let e of i.poeiras)qe.remove(e.m);for(let e of i.nuvens||[])qe.remove(e);i.touro&&qe.remove(i.touro),i.mont&&(qe.remove(i.mont.holder),qe.remove(i.mont.cab),i.mont.rot.remove()),y.carregado=null,y.cenaLivre=!1,y.obj.visible=!0}}async function ZS(i){let e=fe=>new Promise(X=>{let ue=0;Qe(de=>{if(ue+=de,ue>fe)return X(),!1})}),{r:t}=yf(),n=new R(Math.sin(y.yaw),0,Math.cos(y.yaw)),s=new R(-t.z,0,t.x);n.dot(s)<0&&s.negate();let r=s;y.estado="evento",y.cenaLivre=!0,Ct("bravo",.4);let o=y.pos.clone(),a=gi={poeiras:[],nuvens:[],lento:1};y.planoEvento={cam:o.clone().addScaledVector(r,5.2).addScaledVector(t,.9).setY(o.y+1.9),olha:o.clone().addScaledVector(r,-6).setY(o.y+1.1),corte:!0};let l=a.touro=Yg(),c=l.userData,u=o.clone().addScaledVector(r,-34);u.y=o.y-.16,l.position.copy(u),l.rotation.y=Math.atan2(r.x,r.z),l.visible=!1;let h=a.mont=XS(i);Qe(fe=>{if(gi!==a)return!1;if(c.pescocoBase&&c.pescoco.forEach((ce,pe)=>ce.quaternion.copy(c.pescocoBase[pe])),c.mixer.update(fe*a.lento),h.pe.mixer.timeScale=a.lento,c.pescoco.length){c.pescocoBase=c.pescoco.map(pe=>pe.quaternion.clone());let ce=c.chifrada;for(let pe of c.pescoco)pe.rotateX(ce*.5)}l.updateMatrixWorld(!0);let X=c.lombo?c.lombo.getWorldPosition(new R):l.position.clone().setY(1.3);h.holder.position.set(X.x,X.y+.32-h.yQ,X.z),h.holder.rotation.y=l.rotation.y,h.holder.visible=l.visible,h.cab.visible=l.visible,h.pe.mixer.update(fe),h.holder.updateMatrixWorld(!0);let ue=new R(Math.sin(l.rotation.y),0,Math.cos(l.rotation.y)),de=new R(-ue.z,0,ue.x);for(let[ce,pe]of[["L",-1],["R",1]]){let we=h.pernas[ce+"Thigh"],Xe=h.pernas[ce+"Calf"];if(!we||!Xe)continue;let Ye=we.getWorldPosition(new R),Ee=Xe.getWorldPosition(new R),Re=Ee.clone().sub(Ye),Le=de.clone().multiplyScalar(pe*Math.sign(de.dot(Ye.clone().sub(h.holder.position))||pe));oc(we,Re,Re.clone().normalize().addScaledVector(Le,.8).normalize())}if(h.ossos){let ce=performance.now()/1e3,pe=Math.abs(Math.sin(ce*7))*.05,we=h.ossos.Lupperarm.getWorldPosition(new R),Xe=h.ossos.Rupperarm.getWorldPosition(new R),Ye=we.clone().add(Xe).multiplyScalar(.5),Ee=we.clone().sub(Ye).setY(0).normalize(),Re=Xe.clone().sub(Ye).setY(0).normalize(),Le=Ye.clone().addScaledVector(ue,.32);if(Le.y-=.28-pe,Qa([h.ossos.Lupperarm,h.ossos.Lforearm,h.ossos.Lhand],Le.clone().addScaledVector(Ee,.1),Ee),h.tchau>0){let et=Xe.clone().addScaledVector(Re,.3+Math.sin(ce*9)*.12);et.y+=.42,Qa([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],et,Re)}else Qa([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],Le.clone().addScaledVector(Re,.1),Re)}h.osCab&&(h.osCab.getWorldPosition(h.cab.position),h.cab.position.y+=.1*h.alt/1.75);let ee=h.cab.position.clone();ee.y+=.3,ee.project(nn);let ne=l.visible&&ee.z<1&&Math.abs(ee.x)<1.1&&Math.abs(ee.y)<1.1;h.rot.style.display=ne?"flex":"none",ne&&(h.rot.style.transform=`translate(${Math.round((ee.x*.5+.5)*En)}px, ${Math.round((-ee.y*.5+.5)*On)}px) translate(-50%, -100%)`);for(let ce=a.poeiras.length-1;ce>=0;ce--){let pe=a.poeiras[ce];pe.t+=fe*a.lento;let we=pe.t/pe.vida;pe.m.scale.setScalar(pe.s0*(1+we*3)),pe.m.material.opacity=.6*(1-we),pe.m.position.y+=fe*.4,we>=1&&(qe.remove(pe.m),a.poeiras.splice(ce,1))}});let d=(fe,X,ue,de)=>new Promise(ee=>{let ne=fe.distanceTo(X),ce=X.clone().sub(fe).normalize();l.rotation.y=Math.atan2(ce.x,ce.z);let pe=0,we=0;Qe(Xe=>{if(gi!==a||(pe=Math.min(ne,pe+ue*Xe*a.lento),l.position.copy(fe).addScaledVector(ce,pe),we+=Xe,we>.06&&(we=0,Tu(a,l.position,1)),de&&de(pe/ne),pe>=ne))return ee(),!1})});y.musicaCena="tensao",Zt("passos",.5),Zt("passos",.5);let f=y.yaw,p=Math.atan2(-r.x+t.x*.6,-r.z+t.z*.6);Qe(fe=>{if(gi!==a||(y.yaw=Ys(y.yaw,p,Math.min(1,fe*4)),Math.abs(y.yaw-p)<.02))return!1});let x=!0;(async()=>{for(;x&&gi===a;){for(let fe=0;fe<3;fe++)Tu(a,u,1.3);await e(.12)}})(),await e(2.6),Zt("passos",.7),await $n(i.resposta,i.audio),l.visible=!0,y.musicaCena="acao",Zt("touroBravo",1),Zt("passos",1);let m=o.clone().addScaledVector(r,-1.9);m.y=u.y;let g=u.clone().addScaledVector(r,5.5);setTimeout(()=>{x=!1},900);let v=y.planoEvento,T={cam:new R,olha:new R,corte:!0},S=!0;Qe(()=>{if(!S||gi!==a)return!1;T.cam.copy(l.position).addScaledVector(r,4.2).addScaledVector(t,1.6),T.cam.y=l.position.y+1.9,T.olha.copy(h.cab.position),T.olha.y-=.35,T.corte=!0,y.planoEvento=T}),await d(u,g,7),c.parado&&(c.parado.reset().play(),c.parado.crossFadeFrom(c.corre,.3,!1));let C=YS(l.position);Zt("mugido",.9),await e(3),C.some(),S=!1,v.corte=!0,y.planoEvento=v;{let fe=Math.atan2(r.x,r.z);Qe(X=>{if(gi!==a||(y.yaw=Ys(y.yaw,fe,Math.min(1,X*6)),Math.abs(y.yaw-fe)<.02))return!1})}c.parado&&(c.corre.reset().play(),c.corre.crossFadeFrom(c.parado,.2,!1)),Zt("touroBravo",1),Zt("passos",1),setTimeout(()=>Zt("passos",1),1400),await d(g,m,11,fe=>{c.chifrada=fe>.9?-(fe-.9)*10:0}),Zt("mugido",.8),Do();let A=performance.now(),_=Zt("grito",1.1);Zt("subindo",.9);let E=0;Qe(fe=>{if(E+=fe,c.chifrada=E<.18?-1+E/.18*2.2:Math.max(0,1.2-(E-.18)*3),E>.8)return c.chifrada=0,!1}),Ct(y.acts.debatendo?"debatendo":"flutuar",.1);let w=new R(0,.95,0),N=o.clone();N.y=o.y+.95,await new Promise(fe=>{let X=0;Qe(ue=>{X+=ue;let de=N.clone().addScaledVector(r,X*2.2);de.y+=X*13-X*X*1.5;let ee=new rt().setFromAxisAngle(new R(0,1,0),y.yaw).multiply(new rt().setFromAxisAngle(new R(1,0,0),-X*5));if(y.carregado={pos:de.sub(w.clone().applyQuaternion(ee)),quat:ee},X>1.3)return fe(),!1})}),c.corre.timeScale=.9;let F=o.clone();F.y=380;let D=F.clone().addScaledVector(r,4.6).addScaledVector(t,.6);D.y-=.4,y.planoEvento={cam:D,olha:F.clone().setY(F.y+1.7),corte:!0};let z=new li({map:ii(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1});for(let fe=0;fe<14;fe++){let X=new Ei(z);X.position.copy(F).addScaledVector(r,-18-Math.random()*14).addScaledVector(t,(Math.random()-.5)*40),X.position.y+=(Math.random()-.3)*30,X.scale.set(9+Math.random()*8,4+Math.random()*3,1),qe.add(X),a.nuvens.push(X)}let P=!0,V=0;Qe(fe=>{if(!P||gi!==a)return!1;V+=fe;for(let de of a.nuvens)de.position.y-=fe*7,de.position.y<F.y-20&&(de.position.y+=45);let X=new rt().setFromAxisAngle(new R(0,1,0),Math.atan2(-r.x,-r.z)+Math.sin(V*1.3)*.5).multiply(new rt().setFromAxisAngle(new R(0,0,1),Math.sin(V*2.1)*.35)),ue=F.clone();ue.y+=1+Math.sin(V*2.5)*.15,y.carregado={pos:ue.sub(w.clone().applyQuaternion(X)),quat:X}}),await Promise.race([_,e(3.2)]),await e(.15),await $n(i.resposta2||"Pra que fazer isso?! Eu n\xE3o posso pegar atestado, sou pai de fam\xEDlia!",i.audio2),P=!1,Zt("caindo",1),await new Promise(fe=>{let X=0;Qe(ue=>{X+=ue;for(let ne of a.nuvens)ne.position.y+=ue*(8+X*14);let de=new rt().setFromAxisAngle(new R(0,1,0),Math.atan2(-r.x,-r.z)).multiply(new rt().setFromAxisAngle(new R(1,0,0),Math.PI/2*Math.min(1,X))),ee=F.clone();if(ee.y+=1-X*X*3,y.carregado={pos:ee.sub(w.clone().applyQuaternion(de)),quat:de},X>1.3)return fe(),!1})});for(let fe of a.nuvens)qe.remove(fe);a.nuvens=[],y.planoEvento={cam:o.clone().addScaledVector(r,5.6).addScaledVector(t,.9).setY(o.y+2.1),olha:o.clone().addScaledVector(r,-2).setY(o.y+.7),corte:!0};let H=o.clone().addScaledVector(r,-7).addScaledVector(t,-2.6);H.y=u.y;let U=o.clone().addScaledVector(r,30).addScaledVector(t,-2.6);U.y=u.y,c.corre.timeScale=2.1,l.position.copy(H),h.tchau=1,Zt("bizarro",.8),d(H,U,6.5).then(()=>{gi===a&&(l.visible=!1)});let Q=o.clone().addScaledVector(r,.6);Q.y=o.y+.2;let G=Math.atan2(r.x,r.z),j=new rt().setFromAxisAngle(new R(0,1,0),G).multiply(new rt().setFromAxisAngle(new R(1,0,0),Math.PI/2));Ct("flutuar",.1),await new Promise(fe=>{let X=0;Qe(ue=>{X+=ue;let de=Math.min(1,X/.9),ee=Q.clone();if(ee.y+=(1-de*de)*14,y.carregado={pos:ee.sub(w.clone().applyQuaternion(j)),quat:j},de>=1)return fe(),!1})}),Lr("caindo",.1),Zt("impacto",1.2);for(let fe=0;fe<14;fe++)Tu(a,Q,.9);y.yaw=G,y.pos.copy(Q).setY(o.y);let ae={pos:Q.clone().sub(w.clone().applyQuaternion(j)),quat:j.clone()};y.carregado=ae;let be=y.acts.flutuar;be&&(be.time=.35,be.timeScale=0),await e(.8),i.audio3&&(zg(i.audio3),await e(2.2)),await e(.4);{let fe=y.acts.levantando,X=new rt().setFromAxisAngle(new R(0,1,0),G),ue=y.pos.clone();fe&&(fe.timeScale=0,fe.time=0,Ct("levantando",.5)),await new Promise(de=>{let ee=0;Qe(ne=>{ee+=ne;let ce=Pi(Math.min(1,ee/.5));if(y.carregado={pos:ae.pos.clone().lerp(ue,ce),quat:ae.quat.clone().slerp(X,ce)},ce>=1)return de(),!1})}),y.carregado=null,be&&(be.timeScale=1)}if(y.acts.levantando){y.acts.levantando.timeScale=.75;let fe=y.acts.levantando,X=fe.getClip().duration;await new Promise(ue=>{let de=0;Qe(ee=>{if(de+=ee,fe.time>=X-.3||de>16)return ue(),!1})})}else await e(2);Ct("bravo",.3),await e(.4),i.resposta3&&(Ni.textContent="",await $n(i.resposta3,i.audio4)),await e(.8),Zg(),y.planoEvento=null,Vu()}var Zs=50,_g=[16726876,16760878,3654655,8118346,11824127,16742959,16740039,3073732,16773194,4881407],Kg=new Sn(1,20,14),KS=(()=>{let i=new fs(.16,.22,8);return i.rotateX(Math.PI),i.translate(0,-1.06,0),Er([Kg.toNonIndexed(),i.toNonIndexed()])})(),Ge={lista:[],malha:null,linhas:null,voo:!1,alvoN:0,nuvens:[]};Ge.malha=new Nn(KS||Kg,new mt({roughness:.22,metalness:.05,transparent:!0,opacity:.9,emissive:16777215,emissiveIntensity:.06}),Zs);Ge.malha.instanceMatrix.setUsage(Ua);Ge.malha.count=0;Ge.malha.frustumCulled=!1;Ge.malha.renderOrder=2;for(let i=0;i<Zs;i++)Ge.malha.setColorAt(i,new De(16777215));qe.add(Ge.malha);{let i=new qt;i.setAttribute("position",new $t(new Float32Array(Zs*2*3+6),3)),Ge.linhas=new hr(i,new Os({color:16052714,transparent:!0,opacity:.75})),Ge.linhas.frustumCulled=!1,qe.add(Ge.linhas)}var wf=()=>nc||jt.modoTeste,Jg=i=>Math.max(.062,Math.min(.15,.15*Math.pow(8/(8+i),.35))),Kd=new Map;function JS(i){if(Kd.has(i))return Kd.get(i);let e=Math.PI*(3-Math.sqrt(5)),t=[];for(let n=0;n<i;n++){let s=(n+.5)/i,r=1-2*s,o=Math.sqrt(Math.max(0,1-r*r)),a=n*e,l=Math.cbrt(n*.618034%1*.85+.15);t.push(new R(Math.cos(a)*o*l,r*l*1.05,Math.sin(a)*o*l))}return Kd.set(i,t),t}function lf(i=!0){let e=new De(_g[(Ge.lista.length*7+Math.floor(Math.random()*3))%_g.length]),t={cor:e,s:i?0:1,fase:Math.random()*6.28,rel:null,vel:new R,pos:new R};return Ge.malha.setColorAt(Ge.lista.length,e),Ge.malha.instanceColor.needsUpdate=!0,Ge.lista.push(t),i&&wf()&&tb(),t}function rc(i=!1){let e=Ge.lista.pop();e&&(i&&(eb(e.pos,e.cor,Jg(Ge.lista.length+1)),wf()&&nb()),Ge.malha.count=Ge.lista.length)}var Au=null;function Tf(i,e){i=Math.max(0,Math.min(Zs,i|0)),Ge.alvoN=i;try{jt.modoTeste||(localStorage.setItem("tioBaloes",String(i)),localStorage.setItem("tioBaloesT",String(Date.now())))}catch{}if(Ge.voo){qa(i);return}if(clearTimeout(Au),!e){for(;Ge.lista.length>i;)rc();for(;Ge.lista.length<i;)lf(!1);qa(i);return}for(;Ge.lista.length>i;)rc();qa(Ge.lista.length);let t=()=>{if(!(Ge.voo||Ge.lista.length>=Ge.alvoN)){if(!$S()){Au=setTimeout(t,200);return}lf(!0),qa(Ge.lista.length),Au=setTimeout(t,Ge.alvoN-Ge.lista.length>20?90:180)}};t()}var $S=()=>!Ge.voo&&y.estado!=="evento"&&An.style.display!=="block",$g=()=>!Ge.voo&&Ge.lista.length<Ge.alvoN;async function jS(){let i=performance.now();for(;$g()&&performance.now()-i<6e3;)await new Promise(e=>setTimeout(e,100))}function qa(i){let e=document.getElementById("cont-baloes");e&&(e.textContent=`\u{1F388} ${i}/${Zs}`);let t=document.getElementById("barra-baloes");t&&(t.style.width=100*i/Zs+"%")}var Ws=new R,yg=new R,Co=new R,Rr=new R,xu=new R,Io=new R,vg=new R,Mg=new Je,Sg=new rt,bg=new R,Eg=new kn,Jd=!1;function QS(i){let e=Ge.lista.length,t=e>0&&y.obj&&y.obj.visible&&(Ge.voo||y.estado!=="evento");if(Ge.malha.visible=t,Ge.linhas.visible=t,!t){for(let l of Ge.lista)l.rel=null;Jd=!1;return}Rr.set(0,0,1).applyQuaternion(y.obj.quaternion),Rr.y=0,Rr.lengthSq()<1e-4&&Rr.set(0,0,1),Rr.normalize(),(y.peito||y.obj).getWorldPosition(Ws),Ws.addScaledVector(Rr,-.17),Jd&&i>0?(Co.subVectors(Ws,yg).divideScalar(i),Co.y=0,Co.length()>6&&Co.setLength(6)):Co.set(0,0,0),yg.copy(Ws),Jd=!0,xu.set(-1,0,0).applyQuaternion(nn.quaternion),xu.y=0,xu.normalize();let n=Jg(e),s=n*1.2*Math.cbrt(e)+n,r=Ge.voo?0:.15+s*.2,o=performance.now()/1e3,a=Ge.linhas.geometry.attributes.position.array;for(let l=0;l<e;l++){let c=Ge.lista[l],u=JS(e)[l];c.s<1&&(c.s=Math.min(1,c.s+i*3.2));let h=c.s<1?1-Math.pow(1-c.s,3)*(1-.25*Math.sin(c.s*9)):1;Io.set(u.x*s,.75+s*1.05+u.y*s,u.z*s).addScaledVector(Rr,-.18).addScaledVector(xu,r).addScaledVector(Co,-.06),Io.x+=Math.sin(o*.9+c.fase)*n*.25,Io.y+=Math.sin(o*1.3+c.fase*1.7)*n*.2,Io.z+=Math.cos(o*.8+c.fase)*n*.25,c.rel||(c.rel=c.s<1?new R(0,0,0):Io.clone()),vg.copy(Io).sub(c.rel).multiplyScalar(18*i),c.vel.add(vg),c.vel.multiplyScalar(Math.exp(-i*5)),c.rel.addScaledVector(c.vel,i*3),c.pos.copy(Ws).add(c.rel),Eg.set(0,0,Math.sin(o+c.fase)*.1),Sg.setFromEuler(Eg),bg.set(n*h,n*1.18*h,n*h),Mg.compose(c.pos,Sg,bg),Ge.malha.setMatrixAt(l,Mg);let d=l*6;a[d]=Ws.x,a[d+1]=Ws.y,a[d+2]=Ws.z,a[d+3]=c.pos.x,a[d+4]=c.pos.y-n*1.25*h,a[d+5]=c.pos.z}Ge.malha.count=e,Ge.malha.instanceMatrix.needsUpdate=!0,Ge.linhas.geometry.setDrawRange(0,e*2),Ge.linhas.geometry.attributes.position.needsUpdate=!0}function eb(i,e,t){let n=new Mt({color:e,transparent:!0,opacity:1,side:en}),s=[],r=new mn(t*.35,t*.22);for(let a=0;a<7;a++){let l=new Se(r,n);l.position.copy(i),qe.add(l),s.push({m:l,v:new R((Math.random()-.5)*5,Math.random()*3,(Math.random()-.5)*5),w:Math.random()*12})}let o=0;Qe(a=>{o+=a;for(let l of s)l.v.y-=9*a,l.m.position.addScaledVector(l.v,a),l.m.rotation.x+=l.w*a,l.m.rotation.y+=l.w*.7*a;if(n.opacity=Math.max(0,1-o/.6),o>.6){for(let l of s)qe.remove(l.m);return r.dispose(),n.dispose(),!1}})}function Af(){if(Ue=Ue||new(window.AudioContext||window.webkitAudioContext),Ue.state!=="running")try{Ue.resume()}catch{}return Ue.state==="running"?Ue:null}var wg=0;function tb(){let i=Af();if(!i)return;let e=Math.max(i.currentTime,wg);wg=e+.05;try{let n=i.createBuffer(1,i.sampleRate*.42,i.sampleRate),s=n.getChannelData(0),r=0;for(let m=0;m<s.length;m++)r=r*.6+(Math.random()*2-1)*.4,s[m]=r;let o=i.createBufferSource();o.buffer=n;let a=i.createBiquadFilter();a.type="bandpass",a.Q.value=2.2;let l=380+Math.random()*120;a.frequency.setValueAtTime(l,e),a.frequency.exponentialRampToValueAtTime(l*3.6,e+.42);let c=i.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(.55,e+.08),c.gain.setValueAtTime(.55,e+.42*.7),c.gain.exponentialRampToValueAtTime(1e-4,e+.42),o.connect(a),a.connect(c),c.connect(ri()),o.start(e);let u=i.createOscillator();u.type="triangle";let h=e+.42*.78,d=700+Math.random()*300;u.frequency.setValueAtTime(d,h),u.frequency.linearRampToValueAtTime(d*1.5,h+.09);let f=i.createOscillator();f.frequency.value=38;let p=i.createGain();p.gain.value=60,f.connect(p),p.connect(u.frequency);let x=i.createGain();x.gain.setValueAtTime(1e-4,h),x.gain.exponentialRampToValueAtTime(.16,h+.02),x.gain.exponentialRampToValueAtTime(1e-4,h+.11),u.connect(x),x.connect(ri()),u.start(h),f.start(h),u.stop(h+.13),f.stop(h+.13)}catch{}}function nb(i=1){let e=Af();if(!e)return;let t=e.currentTime;try{let s=e.createBuffer(1,e.sampleRate*.09,e.sampleRate),r=s.getChannelData(0);for(let h=0;h<r.length;h++)r[h]=(Math.random()*2-1)*Math.pow(1-h/r.length,6);let o=e.createBufferSource();o.buffer=s,o.playbackRate.value=.85+Math.random()*.4;let a=e.createBiquadFilter();a.type="highpass",a.frequency.value=700;let l=e.createGain();l.gain.value=1.3*i,o.connect(a),a.connect(l),l.connect(ri()),o.start(t);let c=e.createOscillator();c.type="sine",c.frequency.setValueAtTime(260+Math.random()*80,t),c.frequency.exponentialRampToValueAtTime(70,t+.07);let u=e.createGain();u.gain.setValueAtTime(.9*i,t),u.gain.exponentialRampToValueAtTime(.001,t+.09),c.connect(u),u.connect(ri()),c.start(t),c.stop(t+.1)}catch{}}var Kt={el:null,v:0,alvo:0,vel:1};function Ya(i,e=.8){Kt.el||(Kt.el=new Audio("sons/vento.mp3"),Kt.el.loop=!0,Kt.el.volume=0),Kt.alvo=wf()?i:0,Kt.vel=1/Math.max(.1,e),Kt.alvo>0&&Kt.el.paused&&Kt.el.play().catch(()=>{})}setInterval(()=>{if(!Kt.el)return;let i=Kt.alvo-Kt.v,e=.05*Kt.vel;Kt.v+=Math.abs(i)<e?i:Math.sign(i)*e,Kt.el.volume=Math.max(0,Math.min(1,Kt.v)),Kt.v<=.001&&Kt.alvo===0&&!Kt.el.paused&&Kt.el.pause()},50);async function ib(i){let e=H=>new Promise(U=>{let Q=0;Qe(G=>{if(Q+=G,Q>H)return U(),!1})});for(Ge.voo=!0,clearTimeout(Au);Ge.lista.length<Zs;)lf(!1);y.estado="evento",y.cenaLivre=!0,y.balaoCanto=!0,Ct("bravo",.3);let t=y.pos.clone(),n=new R(Math.sin(y.yaw),0,Math.cos(y.yaw)),s=new R(-n.z,0,n.x),r=new R(0,.95,0),o=(H,U=0,Q=0)=>new rt().setFromAxisAngle(new R(0,1,0),H).multiply(new rt().setFromEuler(new kn(U,0,Q))),a=y.yaw;y.planoEvento={cam:t.clone().addScaledVector(n,6).addScaledVector(s,1.2).setY(t.y+1.4),olha:t.clone().setY(t.y+2.4),corte:!0,ceu:!0},y.musicaCena="voo",Ya(.7,1),await new Promise(H=>{let U=0;Qe(Q=>{U+=Q;let G=U>1.6?Math.max(0,Math.sin((U-1.6)*5))*Math.min(.18,(U-1.6)*.08):0,j=o(a,0,Math.sin(U*6)*.04*Math.min(1,U));if(y.carregado={pos:t.clone().add(r).setY(t.y+r.y+G).sub(r.clone().applyQuaternion(j)),quat:j},U>4)return H(),!1})}),Ct(y.acts.debatendo?"debatendo":"flutuar",.25),Zt("subindo",.9),Ya(.35,2);let l=t.clone().add(r),c=yf(),u=t.clone().addScaledVector(n.dot(c.f)>=0?c.f:c.f.clone().negate(),7.5).addScaledVector(c.r,-1.8);Iu(u);let h=new li({map:ii(),color:16777215,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}),d=Ge.nuvens=[],f=l.clone().addScaledVector(n,2).setY(l.y+25);for(let H=0;H<16;H++){let U=new Ei(h);U.position.copy(f).addScaledVector(n,(Math.random()-.3)*60).addScaledVector(s,(Math.random()-.5)*60),U.position.y+=6+Math.random()*14,U.scale.set(9+Math.random()*8,4+Math.random()*3,1),qe.add(U),d.push(U)}let p=l.clone(),x=a;await new Promise(H=>{let U=0;Qe(Q=>{U+=Q;let G=Math.min(1,U/3.8);p=l.clone(),p.y+=G*G*25,p.addScaledVector(n,G*G*2);let j=o(x,0,Math.sin(U*4)*.12);if(y.carregado={pos:p.clone().sub(r.clone().applyQuaternion(j)),quat:j},y.planoEvento={cam:u.clone().setY(t.y+1.4+G*G*21),olha:p.clone().setY(p.y+1.2),corte:!0},G>=1)return H(),!1})});let m=p.clone(),g=!0,v=0,T=p.clone(),S=null,C=H=>{let U=m.clone().addScaledVector(n,H*2.4).addScaledVector(s,Math.sin(H*.45)*7);return U.y+=Math.min(1,H/4)*4+Math.sin(H*.9)*.8,U};Qe(H=>{if(!g)return!1;v+=H;let U=C(v),Q=C(v+.2),G=Q.clone().sub(U);G.y=0,G.normalize(),T.copy(U);let j=s.clone().multiplyScalar(Math.cos(v*.45)>=0?-1:1),ae=U.clone().addScaledVector(G,4.8).addScaledVector(j,1.4);ae.y+=.55,S=S?S.lerp(ae,Math.min(1,H*3)):ae.clone();let be=S.clone().sub(U);x=Ys(x,Math.atan2(be.x,be.z),Math.min(1,H*4));let fe=o(x,Math.sin(v*2.2)*.1,Math.sin(v*3.1)*.18);y.carregado={pos:U.clone().sub(r.clone().applyQuaternion(fe)),quat:fe},y.planoEvento={cam:S.clone(),olha:U.clone().setY(U.y+.75),corte:!0,ceu:!0}}),await e(.6),await $n(i.resposta||"Me desce daqui, pessoal! Pra que tanto bal\xE3o?!",i.audio),await e(.4);let A=.2;for(;Ge.lista.length>1;)rc(!0),await e(A),A=Math.max(.035,A*.93);await e(.35),g=!1;let _=T.clone(),E=o(x);y.carregado={pos:_.clone().sub(r.clone().applyQuaternion(E)),quat:E};let w=new R(Math.sin(x),0,Math.cos(x));y.planoEvento={cam:_.clone().addScaledVector(w,2.4).setY(_.y+.75),olha:_.clone().setY(_.y+.65),corte:!0,ceu:!0},await e(.5),rc(!0),y.musicaCena="silencio",Ya(.08,.3),Ct(y.acts.flutuar?"flutuar":"bravo",.25);let N=!0;Qe(H=>{if(!N)return!1;let U=performance.now()/1e3,Q=_.clone();Q.y+=Math.sin(U*2.2)*.06;let G=o(x,0,Math.sin(U*1.7)*.05);y.carregado={pos:Q.sub(r.clone().applyQuaternion(G)),quat:G}}),await e(1),await $n(i.ultimas||"Ferrou.",i.audioUltimas),await e(.35),N=!1,Ya(0,.2),Zt("grito",1.1),Zt("caindo",1),Ct(y.acts.debatendo?"debatendo":"flutuar",.1),await new Promise(H=>{let U=0;Qe(Q=>{U+=Q;for(let ae of d)ae.position.y+=Q*(8+U*16);let G=o(x,Math.PI/2*Math.min(1,U*1.2)),j=_.clone();if(j.y-=U*U*7,y.carregado={pos:j.sub(r.clone().applyQuaternion(G)),quat:G},y.planoEvento={cam:_.clone().addScaledVector(w,2.6).setY(_.y+1.2),olha:_.clone().setY(_.y-U*U*6),corte:!0,ceu:!0},U>1.1)return H(),!1})});for(let H of d)qe.remove(H);h.dispose();let F=t.clone().addScaledVector(n,.6);F.y=t.y+.2;let D=Math.atan2(n.x,n.z),z=o(D,Math.PI/2);y.planoEvento={cam:t.clone().addScaledVector(n,5.6).addScaledVector(s,.9).setY(t.y+2.1),olha:t.clone().addScaledVector(n,-2).setY(t.y+.7),corte:!0,ceu:!0},Ct("flutuar",.1),await new Promise(H=>{let U=0;Qe(Q=>{U+=Q;let G=Math.min(1,U/.8),j=F.clone();if(j.y+=(1-G*G)*14,y.carregado={pos:j.sub(r.clone().applyQuaternion(z)),quat:z},G>=1)return H(),!1})}),Lr("caindo",.1),Zt("impacto",1.2),qg(F.clone().setY(t.y),22),y.yaw=D,y.pos.copy(F).setY(t.y);let P={pos:F.clone().sub(r.clone().applyQuaternion(z)),quat:z.clone()};y.carregado=P;let V=y.acts.flutuar;V&&(V.time=.35,V.timeScale=0),await e(.9),i.audio3&&(zg(i.audio3),await e(2.2)),await e(.3);{let H=y.acts.levantando,U=o(D),Q=y.pos.clone();H&&(H.timeScale=0,H.time=0,Ct("levantando",.5)),await new Promise(G=>{let j=0;Qe(ae=>{j+=ae;let be=Pi(Math.min(1,j/.5));if(y.carregado={pos:P.pos.clone().lerp(Q,be),quat:P.quat.clone().slerp(U,be)},be>=1)return G(),!1})}),y.carregado=null,V&&(V.timeScale=1)}if(y.acts.levantando){y.acts.levantando.timeScale=.8;let H=y.acts.levantando,U=H.getClip().duration;await new Promise(Q=>{let G=0;Qe(j=>{if(G+=j,H.time>=U-.3||G>14)return Q(),!1})})}else await e(2);Ct("bravo",.3),y.balaoCanto=!1,await e(.4),i.resposta2&&(Ni.textContent="",await $n(i.resposta2,i.audio2)),await e(.6),Rf()}function Rf(){for(Ya(0,.3),(y.musicaCena==="voo"||y.musicaCena==="silencio")&&(y.musicaCena=null);Ge.lista.length;)rc();for(let e of Ge.nuvens||[])qe.remove(e);Ge.nuvens=[],Ge.voo=!1,Ge.alvoN=0,qa(0);try{jt.modoTeste||localStorage.setItem("tioBaloes","0")}catch{}y.carregado=null,y.cenaLivre=!1,y.balaoCanto=!1,y.obj.visible=!0;let i=y.acts.flutuar;i&&(i.timeScale=1),window.__sock&&window.__sock.connected&&window.__sock.emit("vooFim"),Vu()}var Fn=null,ja=!1;function jg(i,e){y.obj.updateMatrixWorld(!0);let t=new R(0,0,1).transformDirection(y.obj.matrixWorld);t.y=0,t.normalize();let n=new R(-t.z,0,t.x),s=e-i.y,r=Math.max(.1,s*.5),o=new mt({color:16110187,roughness:.65}),a=[],l=(c,u,h)=>{let d=new Se(new Sn(c,18,14),o);return d.position.copy(u),h&&d.scale.copy(h),d.lookAt(u.clone().add(t)),qe.add(d),a.push(d),d};l(r*1.02,new R(i.x,e-r*.45,i.z).addScaledVector(t,-r*.8),new R(1.2,.9,1)),l(r*1,new R(i.x,i.y-r*.3,i.z).addScaledVector(t,-r*1.25),new R(1.25,1.8,.6));for(let c of[-1,1])l(r*.42,new R(i.x,i.y-r*.05,i.z).addScaledVector(n,c*r*1.2).addScaledVector(t,-r*.6),new R(1,2,1));l(r*.42,new R(i.x,e+r*.02,i.z).addScaledVector(t,r*.1),new R(1.7,.45,.6));for(let c of a)y.cabeca.attach(c);return a}function sb(){if(!Fn)return;let i=Fn.pecas.filter(n=>n.userData.peruca);for(let n of i)n.parent&&n.parent.remove(n),n.geometry.dispose();y.obj.updateMatrixWorld(!0);let e=y.cabeca.getWorldPosition(new R),t=jg(e,e.y+Fn.alturaCabeca);for(let n of t)n.userData.peruca=!0,n.visible=!1;Fn.pecas=Fn.pecas.filter(n=>!n.userData.peruca).concat(t)}function Cf(){if(Fn)return Fn;let i=y.malhas[0];if(!i||!i.material.map)return null;let e=i.material.map.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let g=0;g<r.length;g+=4){let v=r[g],T=r[g+1],S=r[g+2];if(S>v+18&&S>=T+6){let C=Math.min(1.25,Math.max(.35,(v+T+S)/3/70));r[g]=Math.min(255,245*C),r[g+1]=Math.min(255,75*C),r[g+2]=Math.min(255,165*C)}}n.putImageData(s,0,0);let o=new Gn(t);o.colorSpace=i.material.map.colorSpace,o.flipY=i.material.map.flipY,o.needsUpdate=!0,y.obj.updateMatrixWorld(!0);let a=null;y.obj.traverse(g=>{!a&&g.isBone&&/Hips$/.test(g.name)&&(a=g)});let l=y.cabeca.getWorldPosition(new R),c=a.getWorldPosition(new R),u=new R,h=l.y+.2,d=.2;for(let g of y.malhas){let v=g.geometry.attributes.position;for(let T=0;T<v.count;T+=3){u.fromBufferAttribute(v,T),g.applyBoneTransform(T,u),u.applyMatrix4(g.matrixWorld),Math.hypot(u.x-l.x,u.z-l.z)<.13&&u.y>l.y&&(h=Math.max(h,u.y));let C=Math.hypot(u.x-c.x,u.z-c.z);Math.abs(u.y-(c.y+.02))<.05&&C<.3&&(d=Math.max(d,C))}}let f=jg(l,h),p={rt:d*1.08,rb:d*1.9,h:.58,rad:28,seg:6},x=new Se(new Tn(p.rt,p.rb,p.h,p.rad,p.seg,!0),new mt({color:16732067,roughness:.45,metalness:.15,side:en}));x.position.copy(c),x.position.y-=.22,qe.add(x),a.attach(x),x.userData.sr=p;let m=g=>{let v=null;return y.obj.traverse(T=>{!v&&T.isBone&&g.test(T.name)&&(v=T)}),v};x.userData.pernas=[m(/LeftLeg$/),m(/LeftFoot$/),m(/RightLeg$/),m(/RightFoot$/)].filter(Boolean),Qe(()=>{x.visible&&ob(x)});for(let g of f)g.userData.peruca=!0;Fn={rosa:o,azul:i.material.map,pecas:[...f,x],alturaCabeca:h-l.y};for(let g of Fn.pecas)g.visible=!1;return Fn}var rb=new R;function ob(i){let{rt:e,rb:t,h:n,rad:s,seg:r}=i.userData.sr,o=i.geometry.attributes.position;i.updateMatrixWorld(!0);let a=i.userData.pernas.map(u=>i.worldToLocal(u.getWorldPosition(rb.clone()))),l=Math.hypot(n,t-e),c=Math.atan2(t-e,n);for(let u=0;u<=s;u++){let h=u/s*Math.PI*2,d=Math.sin(h),f=Math.cos(h),p=c;for(let x of a){let m=Math.hypot(x.x,x.z);if(m<1e-4)continue;let g=(x.x*d+x.z*f)/m,v=Math.min(1,Math.max(0,(g-.55)/.35));if(v<=0)continue;let T=m-e,S=n/2-x.y;if(S<-.05||Math.hypot(T,S)>l*1.35)continue;let C=Math.atan2(T,Math.max(S,.01))+.22;C>c&&(p=Math.max(p,c+(Math.min(C,2.2)-c)*v))}for(let x=0;x<=r;x++){let m=x/r,g=x*(s+1)+u,v=e+Math.sin(p)*l*m;o.setXYZ(g,v*d,n/2-Math.cos(p)*l*m,v*f)}}o.needsUpdate=!0,i.geometry.computeVertexNormals()}var _u=null;function Uu(i,e){if(!_u){let t=new Tt,n=new Se(new Tn(.18,1.25,7,32,1,!0),new Mt({color:16774084,transparent:!0,opacity:0,blending:Ti,depthWrite:!1,side:en,fog:!1}));n.position.y=3.5,t.add(n);let s=new Se(new wi(1.25,32),new Mt({color:16774084,transparent:!0,opacity:0,blending:Ti,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.03,t.add(s);let r=new mr(16773580,0,12,.32,.45,1);r.position.set(0,7,0),t.add(r),t.add(r.target),qe.add(t),_u={g:t,cone:n,chao:s,luz:r,k:0,alvo:0},Qe(o=>{let a=_u;a.k+=(a.alvo-a.k)*Math.min(1,o*6),a.cone.material.opacity=.28*a.k,a.chao.material.opacity=.35*a.k,a.luz.intensity=60*a.k,a.g.visible=a.k>.01,Bn.toneMappingExposure=1.12-.5*a.k,y.obj&&a.g.position.set(y.pos.x,y.pos.y-.16,y.pos.z)})}_u.alvo=i?1:0}function uf(i){let e=Cf();if(e){for(let t of y.malhas)t.material.map=i?e.rosa:e.azul,t.material.needsUpdate=!0;for(let t of e.pecas)t.visible=i}}function ab(){ja=!1;try{uf(!1),Uu(!1)}catch{}Lr("survive",.3),Lr("surviveIntro",.3)}async function cb(i){let e=m=>new Promise(g=>{let v=0;Qe(T=>{if(v+=T,v>m)return g(),!1})}),t=(m,g,v)=>new Promise(T=>{let S=0;Qe(C=>{S+=C;let A=Math.min(1,S/v);if(y.yaw=m+(g-m)*Pi(A),A>=1)return T(),!1})});y.estado="evento",y.cenaLivre=!0,Ct("bravo",.3);let n=y.yaw,s=new R(Math.sin(n),0,Math.cos(n)),r=y.pos.clone();y.planoEvento={cam:r.clone().addScaledVector(s,4.3).setY(r.y+1.6),olha:r.clone().setY(r.y+1.15),corte:!0},Cf(),Ct("bravo",.01),y.mixer.update(.5),sb(),ja=!0;let o=performance.now(),a=Zt("survive",1.1);for(await t(n,n+Math.PI,.6),uf(!0);performance.now()-o<5100;)await e(.05);Uu(!0,r),await t(n+Math.PI,n+Math.PI*2,.6),y.yaw=n;let l=["cancan","silly","salsa","maraschino","salsa2"].filter(m=>y.acts[m]);for(let m=l.length-1;m>0;m--){let g=Math.floor(Math.random()*(m+1));[l[m],l[g]]=[l[g],l[m]]}l.length||l.push("danca1","danca2");let c=m=>{let g=Pu.survive;g&&g.g.gain.setTargetAtTime(g.base/1.1*m,Ue.currentTime,.15)};c(.85);let u=o+24e3,h=0,d=()=>{Ct(l[h++%l.length],.35)};d();let f=performance.now()+4200,p=!0;Qe(()=>{if(!ja||!p)return!1;performance.now()>f&&(d(),f=performance.now()+4200)}),await e(.5),c(.45),await $n(i.resposta,i.audio),c(.85),await e(1.2),i.resposta2&&(Ni.textContent="",c(.45),await $n(i.resposta2,i.audio2),c(.85)),c(1.1);let x=Math.max(u+4e3,performance.now()+6e3);for(;performance.now()<x;)await e(.1);p=!1,await e(.3),Ct("bravo",.3),await t(n,n+Math.PI,.5),uf(!1),Uu(!1),await t(n+Math.PI,n+Math.PI*2,.5),y.yaw=n,Lr("survive",1),ja=!1,Ct("bravo",.3),i.resposta3&&(Ni.textContent="",await e(.6),await $n(i.resposta3,i.audio4)),y.cenaLivre=!1,y.planoEvento=null,Vu()}var $d=["sons/trilha2.mp3","sons/trilha1.mp3"],jd=Math.max(0,Math.min(1,parseFloat(Li.get("musica")??"0.35"))),Vt={el:null,i:Math.random()<.5?0:1,vol:0,tocando:!1};function Qg(){Vt.el||(Vt.el=new Audio,Vt.el.preload="auto",Vt.el.onended=()=>{Vt.i=(Vt.i+1)%$d.length,Vt.el.src=$d[Vt.i],Vt.el.play().catch(()=>{Vt.tocando=!1})},Vt.el.src=$d[Vt.i],Vt.el.volume=0),Vt.el.play().then(()=>{Vt.tocando=!0}).catch(()=>{Vt.tocando=!1})}setInterval(()=>{if(jd<=0)return;let i=ac&&nc;if(i&&!Vt.tocando&&Qg(),!Vt.el)return;let e=!i||ja||y.musicaCena?0:y.falando?jd*.4:jd;Vt.vol+=(e-Vt.vol)*.25,Vt.el.volume=Math.max(0,Math.min(1,Vt.vol)),y.musicaCena&&y.estado!=="evento"?(Vt.foraCena=(Vt.foraCena||0)+1)>30&&(y.musicaCena=null,Vt.foraCena=0):Vt.foraCena=0;for(let t of e0){let n=i&&y.musicaCena===t.nome;if(n&&!t.ligada&&(t.ligada=!0,t.el||(t.el=new Audio(t.url),t.el.loop=!0,t.el.volume=0),t.doComeco&&(t.el.currentTime=0),t.el.play().catch(()=>{})),!n&&t.ligada&&(t.ligada=!1),!t.el)continue;let s=n?y.falando?t.vol*t.naFala:t.vol:0;t.v+=(s-t.v)*.2,t.el.volume=Math.max(0,Math.min(1,t.v)),!n&&t.v<.01&&!t.el.paused&&t.el.pause()}},100);var e0=[{nome:"patrao",url:"sons/patrao_musica.mp3",vol:.85,naFala:.65,doComeco:!1,v:0},{nome:"tensao",url:"sons/tensao.mp3",vol:.55,naFala:.7,doComeco:!0,v:0},{nome:"acao",url:"sons/acao_touro.mp3",vol:.3,naFala:.6,doComeco:!0,v:0},{nome:"voo",url:"sons/balao_magico.mp3",vol:.55,naFala:.5,doComeco:!0,v:0}];setTimeout(()=>{let i=e0.find(e=>e.nome==="voo");i.el||(i.el=new Audio(i.url),i.el.preload="auto",i.el.loop=!0,i.el.volume=0,i.el.load()),Kt.el||(Kt.el=new Audio("sons/vento.mp3"),Kt.el.loop=!0,Kt.el.volume=0,Kt.el.preload="auto",Kt.el.load())},8e3);document.addEventListener("pointerdown",()=>{!Vt.tocando&&Vt.el&&Qg()});function hf(){let i=y.caminhao;if(!i)return;y.caminhao=null;let{cam:e,f:t}=i,n=0,s=0;Qe(r=>{n+=r,s=Math.min(12,s+r*4.5),e.position.addScaledVector(t,s*r);for(let o of e.userData.rodas)o.rotation.x+=s*r/.48;if(n>7){qe.remove(e);for(let[o,a,l,c]of zu)ws.set(o,a,l,c);return ws.commit(),!1}})}var lb=null,kt=[],Pr=[],Xa=null;function ub(){(!Xa||Math.hypot(y.pos.x-Xa.x,y.pos.z-Xa.z)>.25)&&(Xa={x:y.pos.x,z:y.pos.z},Pr.unshift(Xa),Pr.length>160&&Pr.pop())}function t0(i){let e=Math.hypot(y.pos.x-(Pr[0]?.x??y.pos.x),y.pos.z-(Pr[0]?.z??y.pos.z)),t={x:y.pos.x,z:y.pos.z};for(let s=0;s<Pr.length;s++){let r=Pr[s],o=Math.hypot(r.x-t.x,r.z-t.z);if(e+o>=i&&o>0){let a=(i-e)/o;return{x:t.x+(r.x-t.x)*a,z:t.z+(r.z-t.z)*a,dx:(t.x-r.x)/o,dz:(t.z-r.z)/o}}e+=o,t=r}let n=y.yaw;return{x:y.pos.x-Math.sin(n)*i,z:y.pos.z-Math.cos(n)*i,dx:Math.sin(n),dz:Math.cos(n)}}function hb(i){let e=0;for(let t of i)e=e*31+t.charCodeAt(0)>>>0;return e}function n0(i){if(!Un||!Un.length)return null;let e=hb(i.nome),t=new Set(kt.map(m=>m.k)),n=(e+(i.troca||0))%Un.length;for(let m=0;m<Un.length&&t.has(n);m++)n=(n+1)%Un.length;let s=Un[n],r=vf(s),o=new Tt;o.add(r.inner);let a=new Se(new wi(.42,16),new Mt({map:ii(),color:0,transparent:!0,opacity:.35,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.18,o.add(a);let l=mf(.44*s.alt/1.75);l.position.set(0,.22*s.alt/1.75,-.12),l.visible=!1,o.add(l),qe.add(o);let c=document.createElement("div");c.className="morador";let u=document.createElement("img");u.alt="",u.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>");let h=document.createElement("span");h.textContent="@"+(i.arroba||i.nome).slice(0,18),u.onerror=()=>{u.onerror=null,u.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>")},c.append(h),document.getElementById("palco").appendChild(c);let d=i0(i.foto,i.nome);qe.add(d);let f=null;r.inner.traverse(m=>{!f&&/^bip[_\s]?Head\d*_\d+$/i.test(m.name)&&(f=m)}),f||r.inner.traverse(m=>{!f&&m.isBone&&/head/i.test(m.name)&&!/nub|top|end/i.test(m.name)&&(f=m)}),f&&f.scale.setScalar(.001);let p=document.createElement("div");p.className="fala-morador",document.getElementById("palco").appendChild(p);let x=t0(8+kt.length*1.2);return{nome:i.nome,foto:i.foto||"",arroba:i.arroba||"",troca:i.troca||0,ossos:r0(r.inner),palma:0,k:n,obj:o,mixer:r.mixer,acts:r.acts,act:r.acts.andar,vel:(y.passo||1.5)*s.alt/1.78,pos:new R(x.x,.16,x.z),yaw:Math.atan2(x.dx,x.dz),rotulo:c,cab:d,osCab:f,fala:p,caixote:l,alt:s.alt,estado:"andar",resto:0}}function If(i,e){let t=kt.find(o=>o.nome===i);if(!t||t.estado==="acao")return;let n=e==="danca"?"danca1":e,s=t.acts[n],r=Hu[e];if(!(!s||!r)){t.estado="acao",t.resto=r.dur,t.acaoAtual=e;for(let[o,a]of Object.entries(t.acts))o!==n&&a.isRunning()&&a.fadeOut(.35);s.reset().setEffectiveWeight(1).fadeIn(.35).play(),s.timeScale=1,t.caixote.visible=e==="sentar"}}function Fu(i,e){let t=kt.find(n=>n.nome===i);!t||!e||(t.fala.textContent=e.length>70?e.slice(0,68)+"\u2026":e,t.fala.classList.add("mostra"),t.falaAte=performance.now()+Math.max(5e3,e.length*90))}function Gu(i,e){let t=kt.findIndex(r=>r.nome===i);if(t<0||!Un)return;let n=kt[t],s=n0({nome:i,foto:n.foto,arroba:n.arroba,troca:e??n.troca+1});s&&(s.pos.copy(n.pos),s.yaw=n.yaw,n.falaAte&&(s.fala.textContent=n.fala.textContent,s.falaAte=n.falaAte),kt[t]=s,s0(n))}function i0(i,e){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=new Gn(t);s.colorSpace=Pt;let r=a=>{if(n.clearRect(0,0,256,256),n.fillStyle="#1b1b1b",n.beginPath(),n.arc(128,128,127,0,Math.PI*2),n.fill(),n.fillStyle="#f97316",n.beginPath(),n.arc(128,128,120,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(128,128,106,0,Math.PI*2),n.clip(),a){let l=Math.min(a.width,a.height);n.drawImage(a,(a.width-l)/2,(a.height-l)/2,l,l,22,22,212,212)}else n.fillStyle="#0f5132",n.fillRect(0,0,256,256),n.fillStyle="#fff",n.font="bold 120px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((e||"?")[0].toUpperCase(),128,136);n.restore(),s.needsUpdate=!0};if(r(null),i){let a=new Image;a.crossOrigin="anonymous",a.onload=()=>r(a),a.src=/^https?:/.test(i)?"foto?u="+encodeURIComponent(i):i}let o=new Ei(new li({map:s,alphaTest:.5,depthTest:!0,depthWrite:!0}));return o.scale.set(.44,.44,1),o.renderOrder=1,o}function s0(i){qe.remove(i.obj),i.rotulo.classList.add("sai"),setTimeout(()=>i.rotulo.remove(),600),i.fala.remove(),qe.remove(i.cab),i.cab.material.map.dispose(),i.cab.material.dispose(),i.obj.traverse(e=>{e.isMesh&&(e.material.map?.dispose(),e.material.dispose())})}var Ru=null;function Ho(i){if(!Un){Ru=i;return}let e=new Set(i.map(t=>t.nome));for(let t=kt.length-1;t>=0;t--)e.has(kt[t].nome)||(s0(kt[t]),kt.splice(t,1));for(let t of i){let n=kt.find(s=>s.nome===t.nome);n&&(t.troca||0)!==n.troca&&Gu(t.nome,t.troca||0)}for(let t of i)if(!kt.some(n=>n.nome===t.nome)){let n=n0(t);n&&kt.push(n)}kt.sort((t,n)=>i.findIndex(s=>s.nome===t.nome)-i.findIndex(s=>s.nome===n.nome))}var Ii=new R,Ou=!1;function db(i,e){let t=[-.85,.85,-1.7,1.7,0],n=[-.425,.425,-1.275,1.275];return i<5?[2.1,t[i]]:i<9?[3.15,n[i-5]]:[4.2,0]}function r0(i){let e={};return i.traverse(t=>{let n=t.isBone&&/bip_?([LR])_?(UpperArm|Forearm|Hand)/i.exec(t.name);n&&!e[n[1].toUpperCase()+n[2].toLowerCase()]&&(e[n[1].toUpperCase()+n[2].toLowerCase()]=t)}),e.Lupperarm&&e.Lforearm&&e.Lhand&&e.Rupperarm&&e.Rforearm&&e.Rhand?e:null}var $e={S:new R,E:new R,H:new R,T:new R,E2:new R,C:new R,q:new rt,qw:new rt,qp:new rt,a:new R,b:new R,d:new R,p:new R};function oc(i,e,t){$e.a.copy(e).normalize(),$e.b.copy(t).normalize(),$e.q.setFromUnitVectors($e.a,$e.b),i.getWorldQuaternion($e.qw),$e.qw.premultiply($e.q),i.parent.getWorldQuaternion($e.qp),i.quaternion.copy($e.qp.invert().multiply($e.qw)),i.updateMatrixWorld(!0)}function Qa([i,e,t],n,s){if(!i||!e||!t)return;let r=i.getWorldPosition(new R),o=e.getWorldPosition(new R),a=t.getWorldPosition(new R),l=r.distanceTo(o),c=o.distanceTo(a),u=n.clone().sub(r),h=Math.min(u.length(),(l+c)*.995);u.normalize();let d=(l*l-c*c+h*h)/(2*h),f=Math.sqrt(Math.max(0,l*l-d*d)),p=new R(0,-1,0).addScaledVector(s,.7);p.addScaledVector(u,-p.dot(u)).normalize();let x=r.clone().addScaledVector(u,d).addScaledVector(p,f);oc(i,o.clone().sub(r),x.clone().sub(r)),e.getWorldPosition(o),t.getWorldPosition(a),oc(e,a.clone().sub(o),r.clone().addScaledVector(u,h).sub(o))}function fb(i,e,t){let n=i.ossos,s=i.alt/1.75,r=new R(Math.sin(i.yaw),0,Math.cos(i.yaw)),o=n.Lupperarm.getWorldPosition(new R),a=n.Rupperarm.getWorldPosition(new R);$e.C.copy(o).add(a).multiplyScalar(.5);let l=.5+.5*Math.sin(t*Math.PI*2*2.3);for(let c of["L","R"]){let u=n[c+"upperarm"],h=n[c+"forearm"],d=n[c+"hand"];u.getWorldPosition($e.S),h.getWorldPosition($e.E),d.getWorldPosition($e.H);let f=$e.S.distanceTo($e.E),p=$e.E.distanceTo($e.H),x=$e.d.copy($e.S).sub($e.C);x.y=0,x.normalize(),$e.T.copy($e.C).addScaledVector(r,.3*s).addScaledVector(x,(.035+.13*l)*s),$e.T.y-=.1*s,$e.T.lerpVectors($e.H,$e.T,e);let m=$e.a.copy($e.T).sub($e.S),g=Math.min(m.length(),(f+p)*.995);m.normalize();let v=(f*f-p*p+g*g)/(2*g),T=Math.sqrt(Math.max(0,f*f-v*v));$e.p.set(0,-1,0).addScaledVector(x,.6),$e.p.addScaledVector(m,-$e.p.dot(m)).normalize(),$e.E2.copy($e.S).addScaledVector(m,v).addScaledVector($e.p,T),$e.E2.lerpVectors($e.E,$e.E2,e),oc(u,$e.b.copy($e.E).sub($e.S),$e.d.copy($e.E2).sub($e.S)),h.getWorldPosition($e.E),d.getWorldPosition($e.H),oc(h,$e.b.copy($e.H).sub($e.E),$e.d.copy($e.T).sub($e.E))}}var Po=null;function pb(i){if(y.obj){let l=y.pos.clone();l.y+=.1,l.project(nn);let c=y.pos.clone();c.y+=1.95,c.project(nn);let u=y.pos.distanceTo(nn.position),h=.42/Math.max(.5,u)/Math.tan(nn.fov*Math.PI/360)*On/2,d=(l.x*.5+.5)*En;Po={x0:d-h,x1:d+h,y0:(-c.y*.5+.5)*On,y1:(-l.y*.5+.5)*On}}if(Ru&&Un){let l=Ru;Ru=null,Ho(l)}let e=kt.length;if(!e)return;let t=y.estado!=="andar";for(let l=0;l<e;l++){let c=kt[e-1-l],[u,h]=db(l,e),d=t0(u),f=d.dz,p=-d.dx,x=d.x+f*h,m=d.z+p*h,g=x-c.pos.x,v=m-c.pos.z,T=Math.hypot(g,v),S=t&&T<.6?0:Math.min(c.vel*(T>2?1.6:1),T/Math.max(i,.001)*.9);if(c.estado==="acao"&&(S=0,(c.resto-=i)<=0)){c.estado="andar";let w=c.acts[c.acaoAtual==="danca"?"danca1":c.acaoAtual];w&&w.fadeOut(.45),c.act.reset().setEffectiveWeight(1).fadeIn(.45).play(),setTimeout(()=>{c.caixote.visible=!1},450)}T>.02&&(c.pos.x+=g/T*S*i,c.pos.z+=v/T*S*i);let C=c.estado==="acao"?c.yaw:S>.15?Math.atan2(g,v):Math.atan2(y.pos.x-c.pos.x,y.pos.z-c.pos.z);c.yaw=Ys(c.yaw,C,Math.min(1,i*5)),c.estado==="andar"&&(c.act.timeScale=Math.min(1.6,S/c.vel)),c.mixer.update(i),c.obj.position.copy(c.pos),c.obj.rotation.y=c.yaw;let A=(Ou||y.estado==="acao")&&c.estado!=="acao"&&S<.2;c.palma=Math.max(0,Math.min(1,c.palma+(A?i*3:-i*4))),c.palma>0&&c.ossos&&(c.obj.updateMatrixWorld(!0),fb(c,c.palma,performance.now()/1e3+c.k*.37));let _=Math.hypot(c.pos.x-nn.position.x,c.pos.z-nn.position.z)<1.6;c.obj.visible=!_,c.osCab?(c.obj.updateMatrixWorld(!0),c.osCab.getWorldPosition(Ii),Ii.y+=.1*c.alt/1.75):(Ii.copy(c.pos),Ii.y+=c.alt-.1);let E=Ii.distanceTo(nn.position);if(Ii.project(nn),c._vis=!_&&Ii.z<1&&Math.abs(Ii.x)<1.15&&Math.abs(Ii.y)<1.15,c._vis){c._dc=E,c._esc=Math.max(.55,Math.min(1,6/E)),c._hx=(Ii.x*.5+.5)*En,c._hy=(-Ii.y*.5+.5)*On;let w=En*.105*c._esc;c._x=c._hx,c._y=c._hy-w/2-3;let N=y.pos.distanceTo(nn.position);c._atras=Po&&E>N&&c._hx>Po.x0&&c._hx<Po.x1&&c._hy>Po.y0&&c._hy<Po.y1}}for(let l of kt)l.osCab?(l.osCab.getWorldPosition(l.cab.position),l.cab.position.y+=.1*l.alt/1.75):(l.cab.position.copy(l.pos),l.cab.position.y+=l.alt-.1),l.cab.visible=l.obj.visible!==!1;let n=kt.filter(l=>l._vis).sort((l,c)=>l._dc-c._dc),s=[],r=null;if(n.length&&An.style.display==="block"){let l=vu.getBoundingClientRect(),c=An.getBoundingClientRect();r={x0:c.left-l.left-4,x1:c.right-l.left+4,y0:c.top-l.top-4,y1:c.bottom-l.top+4}}let o=(l,c,u,h)=>r&&l+u/2>r.x0&&l-u/2<r.x1&&c>r.y0&&c-h<r.y1,a=(l,c,u,h)=>{if(!o(l,c,u,h))return[l,c];let d=r.x0-u/2,f=r.x1+u/2,p=d>=u/2+2,x=f<=En-u/2-2;return p&&(!x||l-d<f-l)?[d,c]:x?[f,c]:[l,r.y1+h+2]};for(let l of kt)l._vis||(l.rotulo.style.display="none",l.fala.style.display="none");for(let l of n){l.rotulo.style.display!=="flex"&&(l.rotulo.style.display="flex",l.rotW=l.rotulo.offsetWidth,l.rotH=l.rotulo.offsetHeight);let c=Math.max(.75,l._esc),u=l.rotW*c,h=l.rotH*c,d=Math.max(u/2+2,Math.min(En-u/2-2,l._x)),f=l._y;for(let p=0;p<12;p++){[d,f]=a(d,f,u,h);let x=s.find(m=>Math.abs(m.x-d)<(m.w+u)/2+3&&Math.abs(m.y-m.h/2-(f-h/2))<(m.h+h)/2+2);if(!x)break;f=x.y-x.h-3}if(s.push({x:d,y:f,w:u,h}),l.rotulo.style.zIndex=String(100-Math.round(l._dc)),l.rotulo.style.transform=`translate(${Math.round(d)}px, ${Math.round(f)}px) translate(-50%, -100%) scale(${c.toFixed(2)})`,l.falaAte&&performance.now()<l.falaAte){l.fala.style.display!=="block"&&(l.fala.style.display="block",l.falaW=l.fala.offsetWidth,l.falaH=l.fala.offsetHeight);let p=f-h-6,x=Math.max(l.falaW/2+4,Math.min(En-l.falaW/2-4,d)),m=Math.max(l.falaH+4,p);[x,m]=a(x,m,l.falaW,l.falaH),x=Math.max(l.falaW/2+4,Math.min(En-l.falaW/2-4,x)),l.fala.style.zIndex=String(200-Math.round(l._dc)),l.fala.style.transform=`translate(${Math.round(x-l.falaW/2)}px, ${Math.round(m-l.falaH)}px)`}else l.fala.style.display!=="none"&&(l.fala.style.display="none",l.falaAte=0)}}var df=!1;function mb(){if(!(df||!ac||!Un||!Lu||!ku||!sc)){df=!0;try{let i=performance.now();Uu(!1);try{Cf()}catch(n){an("roupa diva: "+n.message)}let e=new Tt;if(Fn)for(let n of Fn.pecas)n.visible=!0;let t=n=>{n&&(n.parent&&n.parent.remove(n),e.add(n))};if(t(kg()),t(bf()),t(Mf()),sc){let n=Yg();t(n)}for(let n of Un)t(vf(n).inner);if(Ts=Ts||Sf(),t(new Se(new mn(.3,.36),new Mt({map:Ts,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}))),t(new Se(new Sn(.05,8,6),new Mt({color:16250607}))),t(new Se(new wi(.42,16),new Mt({map:ii(),color:0,transparent:!0,opacity:.35,depthWrite:!1}))),t(mf(.44)),t(new Ei(new li({map:ii(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}))),t(new Ei(new li({map:ii(),color:11901558,transparent:!0,opacity:.6,depthWrite:!1}))),e.position.copy(nn.position),qe.add(e),e.updateMatrixWorld(!0),Bn.compile(e,nn,qe),e.traverse(n=>{let s=n.material?Array.isArray(n.material)?n.material:[n.material]:[];for(let r of s)r.map&&Bn.initTexture(r.map)}),qe.remove(e),Fn){Bn.compile(qe,nn);for(let n of Fn.pecas)n.visible=!1;Fn.rosa&&Bn.initTexture(Fn.rosa)}console.log("eventos pr\xE9-carregados em",Math.round(performance.now()-i),"ms")}catch(i){an("pr\xE9-carga falhou: "+i.message)}}}var gb=setInterval(()=>{mb(),df&&clearInterval(gb)},1500);window.__criaPatrao=()=>Mf();window.__turma=Ho;window.__mAcao=If;window.__mFala=Fu;window.__mTroca=Gu;window.__touro=()=>bs({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"});window.__diva=()=>bs({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",resposta3:"Joao, nunca mais me faz passar uma humilha\xE7\xE3o dessas, viu?",tipo:"presente",evento:"diva"});window.__palmas=i=>{Ou=i};window.__suja=i=>{for(let e=0;e<i;e++)Du()};window.__manchas=$i;window.__cabOk=()=>kt.map(i=>[i.k,i.osCab?i.osCab.name:null]);window.__naEsquina=()=>Xg();window.__offs=()=>{let i=t=>{let n=((t-zt(0))%xt+xt)%xt;return Math.abs(n<xt/2?n:n-xt)},e=t=>{let n=i(t.x),s=i(t.z);return+(n<9&&(s>=9||n<s)?n:s).toFixed(2)};return{tio:e(y.pos),turma:kt.map(t=>e(t.pos))}};window.__evento=(i,e=1)=>_f({qtd:e,nome:"teste",foto:"",pergunta:"",presenteImg:{garca:"img/coracao.png",patrao:"img/dino.png",touro:"img/capivara.png",diva:"img/caracol.png"}[i]||"img/coracao.png",resposta:i==="patrao"?"N\xE3o acredito que voc\xEA chamou meu patr\xE3o!":"Ah, como voc\xEA faz uma coisa dessas?",resposta2:i==="patrao"?"Me solta! Me solta! Eu n\xE3o quero trabalhar!":null,resposta3:i==="patrao"?"Olha meu olho roxo! Hoje \xE9 minha folga!":null,briga:i==="patrao"?"Toma essa pra aprender que hoje \xE9 meu dia de folga!":null,tipo:"presente",evento:i});var xb=new Ea,Cr={n:0,t:0},P1=performance.now()+9e4;function o0(){requestAnimationFrame(o0);let i=Math.min(xb.getDelta(),.05),e=performance.now();if(ac){if(y.estado==="andar"&&At)At.mover(i);else if(y.estado==="andar"){let o=y.walker;for(;o.pts.length<4;)xi(o);let a=o.pts[0],l=a.x-y.pos.x,c=a.y-y.pos.z;Math.hypot(l,c)<.7&&o.pts.shift();let d=Math.atan2(l,c)-y.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),y.yaw+=Math.sign(d)*Math.min(Math.abs(d),2.2*i);let f=y.passo||1.5,p=f*(1-Math.min(.5,Math.abs(d)/2));y.pos.x+=Math.sin(y.yaw)*p*i,y.pos.z+=Math.cos(y.yaw)*p*i,y.acts.andar.timeScale=p/f}else y.estado==="acao"&&(y.restoAcao-=i)<=0&&(y.estado="andar",Ct("andar",y.acaoAtual==="sentar"?.7:.5),Es&&Es.visible&&setTimeout(()=>{(y.estado!=="acao"||y.acaoAtual!=="sentar")&&(Es.visible=!1)},650));y.carregado?(y.obj.position.copy(y.carregado.pos),y.obj.quaternion.copy(y.carregado.quat)):(y.obj.position.copy(y.pos),y.obj.rotation.set(0,y.yaw,0)),y.cabeca&&y.cabBase&&y.cabeca.quaternion.copy(y.cabBase),y.mixer.update(i),WS(),y.cabeca&&((y.cabBase=y.cabBase||new rt).copy(y.cabeca.quaternion),y.falando&&(y.cabeca.rotateX(Math.sin(e/160)*.05),y.cabeca.rotateY(Math.sin(e/410)*.06))),y.estado==="andar"&&ub(),LS(i),y.carregado&&(y.obj.position.copy(y.carregado.pos),y.obj.quaternion.copy(y.carregado.quat)),pb(i),QS(i),SS(i),ES(i),tf.atualizaSemaforos(e/1e3);for(let o=0;o<nf.length;o++){let a=nf[o],l=a.w;for(;l.pts.length<4;)xi(l);let c=l.pts[0],u=c.x-a.x,h=c.y-a.z;Math.hypot(u,h)<1.2&&l.pts.shift();let p=Math.atan2(u,h)-a.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),a.yaw+=Math.sign(p)*Math.min(Math.abs(p),1.6*i);let m=Math.hypot(y.pos.x-(a.x+Math.sin(a.yaw)*4),y.pos.z-(a.z+Math.cos(a.yaw)*4))<4.5;if(!m){let v=a.x+Math.sin(a.yaw)*4,T=a.z+Math.cos(a.yaw)*4;for(let S of ec)if(Math.abs(S.pos.x-v)<2.5&&Math.abs(S.pos.z-T)<2.5){m=!0;break}}let g=m?0:a.v*(1-Math.min(.6,Math.abs(p)));if(a.x+=Math.sin(a.yaw)*g*i,a.z+=Math.cos(a.yaw)*g*i,Math.hypot(a.x-y.pos.x,a.z-y.pos.z)>90){let[v,T]=Lg();a.w=Bu(1.25,v,T),a.w.d=pf[Math.floor(Oe()*4)],xi(a.w,!1),xi(a.w);let S=a.w.pts.shift();a.x=S.x,a.z=S.y}if((y.caminhao||y.cenaLivre)&&Math.hypot(a.x-y.pos.x,a.z-y.pos.z)<50){ws.set(Bo+o,999,999,0);continue}ws.set(Bo+o,a.x,a.z,a.yaw-Math.PI/2)}ws.commit();for(let o=0;o<cc;o++){let a=tf.steam[o/Dg|0],l=sf[o]+=i;l>4&&(l=sf[o]-=4);let c=l/4,u=.22*Math.sin(Math.PI*c);Su[o*3]=a.x+Math.sin(l*1.3)*.4*c,Su[o*3+1]=.3+c*3.2,Su[o*3+2]=a.z+Math.cos(l)*.3*c,bu[o*3]=u,bu[o*3+1]=u*.97,bu[o*3+2]=u*.94}tc.attributes.position.needsUpdate=!0,tc.attributes.color.needsUpdate=!0;let t="frente",[n,s]=Fg(t),r=1-Math.exp(-i*(At&&y.estado!=="evento"?5:1.8));(of||y.planoEvento&&y.planoEvento.corte)&&y.planoEvento&&(y.planoEvento.corte&&(y.planoEvento.corte=!1),of=!1,No.copy(n),Eu.copy(s)),No.lerp(n,r),y.planoEvento&&y.planoEvento.ceu||Iu(No),Eu.lerp(s,1-Math.exp(-i*4)),nn.position.copy(No),nn.lookAt(Eu),Za.position.copy(No),Za.position.y+=2.5,Za.target.position.copy(y.pos)}if(y.boca){let t=0;if(y.falando)if($a&&!mi.paused){$a.getByteTimeDomainData(mu);let n=0;for(let s=0;s<mu.length;s++){let r=(mu[s]-128)/128;n+=r*r}t=Math.min(1,Math.sqrt(n/mu.length)*5.5)}else t=Math.max(0,Math.sin(e/95)*.5+Math.sin(e/57)*.35+.25);y.bocaK=(y.bocaK||0)+(t-(y.bocaK||0))*Math.min(1,i*(t>(y.bocaK||0)?28:16)),y.boca.uni.uAbre.value=y.bocaK*.033}if(Bn.render(qe,nn),CS(),Cr.n++,Cr.t+=i,Cr.t>2){let t=Cr.n/Cr.t;Cr.n=0,Cr.t=0;let n=t<48?Math.max(.55,Xs-.1):t>58&&Xs<1?Math.min(1,Xs+.05):Xs;n!==Xs&&(Xs=n,Bn.setPixelRatio(Xs))}}o0();window.__info=()=>Bn.info.render;window.__dancar=_S;window.__acao=Fo;window.__tio=y;window.__cam=nn;window.__npcs=ec;var Lo=document.getElementById("seguiu"),Cu=[],ff=!1;function a0(i){Cu.length>=6&&Cu.pop(),Cu.push(i),ff||c0()}function c0(){let i=Cu.shift();if(!i){ff=!1;return}ff=!0;let e=(i.nome||"?")[0].toUpperCase();Lo.querySelector("img").src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#c2410c"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+e+"</text></svg>"),Lo.querySelector("span").textContent="@"+(i.nome||"").slice(0,22)+" seguiu o criador",Lo.classList.remove("mostra"),Lo.offsetWidth,Lo.classList.add("mostra");let t=document.getElementById("palco"),n=["#f43f5e","#22c55e","#3b82f6","#fbbf24","#a855f7","#fff"];for(let s=0;s<26;s++){let r=document.createElement("div");r.className="confete",r.style.left=30+Math.random()*40+"%",r.style.top="calc(var(--u) * "+(14+Math.random()*5).toFixed(1)+")",r.style.background=n[s%n.length],r.style.setProperty("--dx","calc(var(--u) * "+((Math.random()-.5)*30).toFixed(1)+")"),r.style.setProperty("--r",((Math.random()-.5)*900).toFixed(0)+"deg"),r.style.animationDelay=(Math.random()*.25).toFixed(2)+"s",t.appendChild(r),setTimeout(()=>r.remove(),2300)}setTimeout(()=>{Lo.classList.remove("mostra"),setTimeout(c0,300)},3800)}window.__seguiu=a0;var yu=document.getElementById("status");function qs(i,e){yu.textContent=i,yu.className=e?"ok":"",yu.style.opacity=1,clearTimeout(qs.t),e&&(qs.t=setTimeout(()=>yu.style.opacity=0,6e3))}var Tg=[["maria_lu","Oi tio Julius! De onde o senhor \xE9?","Oi Maria! Sou daqui do bairro mesmo, nascido e criado. Conhe\xE7o cada esquina dessas!"],["joaozinho77","Tio, o senhor t\xE1 indo pra onde?","T\xF4 indo pro trabalho, Jo\xE3o. Homem que \xE9 homem acorda cedo e n\xE3o reclama!"],["bia_santos","Que macac\xE3o bonito","Obrigado, Bia! Macac\xE3o de trabalhador, aguenta tudo e ainda fica elegante."],["carlos.ff","Dan\xE7a a\xED tio!","Dan\xE7ar? Carlos, aqui no bairro todo mundo sabe que eu sou o rei da pista!"],["ana_paula","Boa noite tio, tudo bem?","Boa noite, Ana Paula! Tudo \xF3timo, gra\xE7as a Deus. E por a\xED, tudo em paz?"]],_b=0;function Ag(){let[i,e,t]=Tg[_b++%Tg.length];_f({nome:i,pergunta:e,resposta:t,tipo:"comentario"})}var Qd=0;function yb(){if(document.getElementById("testes"))return;let i=document.createElement("div");i.id="testes";let e=(r,o)=>{let a=document.createElement("button");a.textContent=r,a.onclick=o,i.appendChild(a)},t=(r,o)=>()=>{if(!(window.__sock&&window.__sock.connected))return o();qs("Gerando a fala do teste\u2026",!0);let a=!1,l=setTimeout(()=>{a||(a=!0,o())},25e3);window.__sock.emit("testeEvento",r,c=>{if(!a){if(a=!0,clearTimeout(l),!c||c.erro){qs(c&&c.erro?"Teste: "+c.erro:"Teste falhou, usando vers\xE3o simples",!1),(!c||c.erro!=="espere uns segundos")&&o();return}if(r==="bairro"){let u=kt.map(h=>({nome:h.nome,foto:h.foto,arroba:h.arroba,troca:h.troca}));for(u.push({nome:c.nome,foto:"",arroba:c.nome});u.length>10;)u.shift();c.turma=u}bs(c)}})};e("\u{1F9A2} Gar\xE7a",t("garca",()=>bs({nome:"teste_garca",foto:"",pergunta:"",presenteImg:"img/coracao.png",resposta:"Ah, como voc\xEA faz uma coisa dessas? Agora vou gastar sab\xE3o pra limpar essa farda!",tipo:"presente",evento:"garca"}))),e("\u{1F69A} Patr\xE3o",t("patrao",()=>bs({nome:"teste_patrao",foto:"",pergunta:"",presenteImg:"img/dino.png",resposta:"N\xE3o acredito que voc\xEA chamou meu patr\xE3o! Eu n\xE3o tenho paz!",resposta2:"Hoje \xE9 minha folga! N\xE3o inventem de me colocar pra trabalhar!",tipo:"presente",evento:"patrao"}))),e("\u{1F40C} Peruca e vestido",t("diva",()=>bs({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",tipo:"presente",evento:"diva"}))),e("\u{1F402} Touro",t("touro",()=>bs({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"}))),e("\u{1F388} +10 bal\xF5es",()=>{let r=Math.min(Zs-1,Ge.lista.length+10);window.__sock&&window.__sock.connected?window.__sock.emit("testeBaloes",r):Tf(r,!0)}),e("\u{1F388} Voo (50)",t("voo",()=>bs({nome:"Pedro",foto:"",qtd:50,pergunta:"",presenteImg:"img/rosa.png",resposta:"Me desce daqui, pessoal! Pra que tanto bal\xE3o?! Eu tenho medo de altura!",resposta2:"Ai... chega de bal\xE3o, pessoal. Quem vai pagar meu t\xE1xi?",tipo:"presente",evento:"voo"}))),e("\u{1F439} Entrar no bairro",t("bairro",()=>{Qd++;let r=kt.map(o=>({nome:o.nome,foto:o.foto,arroba:o.arroba,troca:o.troca}));for(r.push({nome:"morador_"+Qd,foto:"",arroba:"morador_"+Qd});r.length>10;)r.shift();Ho(r)}));let n=()=>kt[kt.length-1]?.nome,s=(r,o)=>()=>{let a=n();a&&(Fu(a,r),o&&If(a,o))};e("\u{1F4AC} Morador fala",s("Oi tio, t\xF4 aqui andando com voc\xEA!")),e("\u{1F483} Morador dan\xE7a",s("dan\xE7a a\xED, eu tamb\xE9m vou dan\xE7ar!","danca")),e("\u{1F504} Morador @trocar",()=>{let r=n();r&&(Gu(r),Fu(r,"trocou de personagem \u{1F504}"))}),e("\u{1F44F} Tio agradece",()=>bs({nome:"teste_rosa",foto:"",qtd:3,pergunta:"",presenteImg:"img/coracao.png",resposta:"Muito obrigado pela rosa! Vou at\xE9 tomar um banho pra comemorar, reaproveitando a toalha!",tipo:"presente",acao:"danca"})),e("\u{1F9F9} Limpar turma",()=>Ho([])),jt.jogo&&(e("\u{1F4F0} Ajuda +1",()=>At&&At.ajuda(1)),e("\u{1F4F0} Ajuda +10",()=>At&&At.ajuda(10)),e("\u{1F635} Atrapalha",()=>At&&At.atrapalha()),e("\u{1F4AA} Torcida",()=>At&&At.torcida({nome:"teste"})),e("\u{1F916} Piloto",()=>At&&At.piloto(!At.estado.piloto)),e("\u{1F501} Zerar dias",()=>At&&At.zera())),document.getElementById("palco").appendChild(i)}function Pf(i){Object.assign(jt,i);try{localStorage.setItem("tioJulius",JSON.stringify({usuario:jt.usuario,voz:jt.voz}))}catch{}if(document.getElementById("inicio").style.display="none",(jt.modoTeste||!jt.usuario)&&yb(),jt.demo||typeof io>"u"){qs("Modo teste (sem servidor): coment\xE1rios de exemplo",!0),setTimeout(Ag,3e3),setInterval(Ag,16e3);return}let e=io();e.on("connect",()=>{e.emit("iniciar",{usuario:jt.usuario,voz:jt.voz,teste:jt.modoTeste,testeAuto:Li.get("testeauto")==="1",jogo:jt.jogo})}),e.on("jogoCtrl",n=>{At&&At.controleRemoto(n)}),e.on("torcida",n=>{At&&At.torcida(n)}),jt.jogo&&setInterval(()=>{if(At&&e.connected){let n=At.estado;e.emit("jogoEstado",{fase:"jornal",nivel:n.nivel,feitos:n.feitos,meta:n.meta,carregando:!!n.carregando,piloto:!!n.piloto})}},5e3),e.on("status",n=>qs(n.texto,n.ok)),e.on("fala",n=>{n.onDone=()=>e.emit("tocou",n.id),_f(n)}),e.on("seguiu",a0),e.on("papel",n=>{nc=!!n.voz,nc||qs("Esta tela est\xE1 sem voz (a voz sai s\xF3 na tela do OBS)",!0)}),e.on("turma",Ho);let t=null;e.on("recado",n=>{let s=document.getElementById("recado"),r=document.getElementById("recado-txt");!s||!r||!n||!n.texto||(r.textContent=n.texto,s.classList.add("mostra"),clearTimeout(t),t=setTimeout(()=>s.classList.remove("mostra"),Math.min(2e4,6e3+n.texto.length*90)))}),e.on("movimentoJa",n=>{y.estado!=="evento"&&Fo(n)}),e.on("baloes",n=>{if(n.teste&&!jt.modoTeste)return;let s=0;try{s=parseInt(localStorage.getItem("tioBaloes")||"0",10)||0}catch{}let r=0;try{r=parseInt(localStorage.getItem("tioBaloesT")||"0",10)||0}catch{}if(n.inicio&&!n.n&&s>0&&!jt.modoTeste&&Date.now()-r<30*6e4){e.emit("baloesTela",{n:s,t:r});return}Tf(n.n,!0)}),e.on("moradorAcao",n=>If(n.nome,n.acao)),e.on("moradorFala",n=>Fu(n.nome,n.texto)),e.on("moradorTroca",n=>Gu(n.nome,n.troca)),e.on("disconnect",()=>qs("Servidor desconectado, tentando de novo\u2026")),window.__sock=e}document.getElementById("in-user").value=jt.usuario;document.getElementById("in-voz").value=jt.voz;document.getElementById("btn-live").onclick=()=>Pf({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!1});document.getElementById("btn-teste").onclick=()=>Pf({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!0});if(jt.auto){let i=(Li.get("user")||"").replace(/^@/,""),e=Li.get("teste")==="1"||!i;Pf({usuario:i,modoTeste:e})}window.__careca=()=>Gg();window.__baloes=i=>Tf(i,!0);window.__tempoJogo=()=>{let i=0;Qe(e=>{i+=e,window.__tj=i})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
