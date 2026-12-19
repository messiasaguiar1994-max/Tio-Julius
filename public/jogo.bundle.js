(()=>{var wp=0,Th=1,Tp=2;var Ta=1,Ap=2,po=3,Xi=0,vn=1,Kt=2,_r=0,mo=1,Ci=2,Ah=3,Rh=4,Rp=5;var yr=100,Cp=101,Pp=102,Ip=103,Lp=104,Dp=200,Np=201,Up=202,Fp=203,Ch=204,Ph=205,Op=206,Bp=207,Hp=208,zp=209,Vp=210,kp=211,Gp=212,Wp=213,Xp=214,Wc=0,Xc=1,qc=2,Qr=3,Yc=4,jc=5,Zc=6,Kc=7,ml=0,qp=1,Yp=2,qi=0,Ih=1,Lh=2,Dh=3,Aa=4,Nh=5,Uh=6,Fh=7,gh="attached",jp="detached",Oh=300,vr=301,go=302,gl=303,xl=304,pi=1e3,di=1001,eo=1002,dn=1003,_l=1004;var Mr=1005;var xn=1006,xo=1007;var Jn=1008;var $n=1009,Bh=1010,Hh=1011,_o=1012,yl=1013,Pi=1014,ai=1015,Ii=1016,vl=1017,Ml=1018,Er=1020,zh=35902,Vh=35899,kh=1021,Gh=1022,mi=1023,us=1026,Ms=1027,El=1028,Sl=1029,ks=1030,bl=1031;var wl=1033,Ra=33776,Ca=33777,Pa=33778,Ia=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37488,Nl=37489,La=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,Hl=37811,zl=37812,Vl=37813,kl=37814,Gl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,jl=37820,Zl=37821,Kl=36492,Jl=36494,$l=36495,Ql=36283,eu=36284,Da=36285,tu=36286,Gs=2200,Zp=2201,Kp=2202,ar=2300,cr=2301,kc=2302,xh=2303,sr=2400,rr=2401,ra=2402,nu=2500,Jp=2501,Wh=0,Na=1,yo=2,$p=3200;var Ua=0,Qp=1,Es="",It="srgb",qn="srgb-linear",oa="linear",Ot="srgb";var Gc=7680;var em=519,tm=512,nm=513,im=514,Xh=515,sm=516,rm=517,qh=518,Yh=519,jh=35044,Fa=35048;var Zh="300 es",fi=2e3,to=2001;function m0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function g0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function om(){let i=no("canvas");return i.style.display="block",i}var Uf={},so=null;function aa(...i){let e="THREE."+i.shift();so?so("log",e,...i):console.log(e,...i)}function am(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=am(i);let e="THREE."+i.shift();if(so)so("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=am(i);let e="THREE."+i.shift();if(so)so("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function or(...i){let e=i.join(" ");e in Uf||(Uf[e]=!0,$e(...i))}function cm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lm={[Wc]:Wc,[qc]:Zc,[Yc]:Yc,[Qr]:jc,[Xc]:Xc,[Zc]:qc,[Kc]:Kc,[jc]:Qr},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ff=1234567,ia=Math.PI/180,lr=180/Math.PI;function Yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function x0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _0(i,e,t){return i!==e?(t-i)/(e-i):0}function sa(i,e,t){return(1-t)*i+t*e}function y0(i,e,t,n){return sa(i,e,1-Math.exp(-t*n))}function v0(i,e=1){return e-Math.abs(Kh(i,e*2)-e)}function M0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function E0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function S0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function b0(i,e){return i+Math.random()*(e-i)}function w0(i){return i*(.5-Math.random())}function T0(i){i!==void 0&&(Ff=i);let e=Ff+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function A0(i){return i*ia}function R0(i){return i*lr}function C0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function P0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*u,a*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function iu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $h(i,e){if(e.constructor===Float32Array)return i;let t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qh(i,e){if(e.constructor===Float32Array)return i;let t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var vo={DEG2RAD:ia,RAD2DEG:lr,generateUUID:Yi,clamp:At,euclideanModulo:Kh,mapLinear:x0,inverseLerp:_0,lerp:sa,damp:y0,pingpong:v0,smoothstep:M0,smootherstep:E0,randInt:S0,randFloat:b0,randFloatSpread:w0,seededRandom:T0,degToRad:A0,radToDeg:R0,isPowerOfTwo:C0,ceilPowerOfTwo:P0,floorPowerOfTwo:Jh,setQuaternionFromProperEuler:I0,normalize:Qh,denormalize:$h},Ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(h!==x||l!==d||c!==f||u!==m){let p=l*d+c*f+u*m+h*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let M=Math.acos(p),w=Math.sin(M);g=Math.sin(g*M)/w,a=Math.sin(a*M)/w,l=l*g+d*a,c=c*g+f*a,u=u*g+m*a,h=h*g+x*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+m*a,h=h*g+x*a;let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-a*f,e[t+2]=c*m+u*f+a*d-l*h,e[t+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xu.copy(this).projectOnVector(e),this.sub(Xu)}reflect(e){return this.sub(Xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xu=new b,Of=new ft,gt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],M=s[1],w=s[4],E=s[7],C=s[2],R=s[5],_=s[8];return r[0]=o*x+a*M+l*C,r[3]=o*p+a*w+l*R,r[6]=o*g+a*E+l*_,r[1]=c*x+u*M+h*C,r[4]=c*p+u*w+h*R,r[7]=c*g+u*E+h*_,r[2]=d*x+f*M+m*C,r[5]=d*p+f*w+m*R,r[8]=d*g+f*E+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qu.makeScale(e,t)),this}rotate(e){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qu=new gt,Bf=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){let i={enabled:!0,workingColorSpace:qn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qn]:{primaries:e,whitePoint:n,transfer:oa,toXYZ:Bf,fromXYZ:Hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Bf,fromXYZ:Hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}var bt=L0();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,Jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=no("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ls(t[n]/255)*255):t[n]=ls(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},D0=0,ro=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yu(s[o].image)):r.push(Yu(s[o]))}else r=Yu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var N0=0,ju=new b,_n=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,s=di,r=xn,o=Jn,a=mi,l=$n,c=i.DEFAULT_ANISOTROPY,u=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Yi(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ju).x}get height(){return this.source.getSize(ju).y}get depth(){return this.source.getSize(ju).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Oh;_n.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,E=(f+1)/2,C=(g+1)/2,R=(u+d)/4,_=(h+x)/4,T=(m+p)/4;return w>E&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=R/n,r=_/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=R/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=_/r,s=T/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-m)*(p-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$c=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends $c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ca=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qc=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,m,x,p)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ur.setFromMatrixColumn(e,0).length(),r=1/Ur.setFromMatrixColumn(e,1).length(),o=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U0,e,F0)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ps.crossVectors(n,ni),Ps.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ps.crossVectors(n,ni)),Ps.normalize(),pc.crossVectors(ni,Ps),s[0]=Ps.x,s[4]=pc.x,s[8]=ni.x,s[1]=Ps.y,s[5]=pc.y,s[9]=ni.y,s[2]=Ps.z,s[6]=pc.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],M=n[3],w=n[7],E=n[11],C=n[15],R=s[0],_=s[4],T=s[8],H=s[12],O=s[1],V=s[5],B=s[9],q=s[13],v=s[2],W=s[6],X=s[10],P=s[14],Z=s[3],N=s[7],I=s[11],K=s[15];return r[0]=o*R+a*O+l*v+c*Z,r[4]=o*_+a*V+l*W+c*N,r[8]=o*T+a*B+l*X+c*I,r[12]=o*H+a*q+l*P+c*K,r[1]=u*R+h*O+d*v+f*Z,r[5]=u*_+h*V+d*W+f*N,r[9]=u*T+h*B+d*X+f*I,r[13]=u*H+h*q+d*P+f*K,r[2]=m*R+x*O+p*v+g*Z,r[6]=m*_+x*V+p*W+g*N,r[10]=m*T+x*B+p*X+g*I,r[14]=m*H+x*q+p*P+g*K,r[3]=M*R+w*O+E*v+C*Z,r[7]=M*_+w*V+E*W+C*N,r[11]=M*T+w*B+E*X+C*I,r[15]=M*H+w*q+E*P+C*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],M=l*f-c*d,w=a*f-c*h,E=a*d-l*h,C=o*f-c*u,R=o*d-l*u,_=o*h-a*u;return t*(x*M-p*w+g*E)-n*(m*M-p*C+g*R)+s*(m*w-x*C+g*_)-r*(m*E-x*R+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],M=t*a-n*o,w=t*l-s*o,E=t*c-r*o,C=n*l-s*a,R=n*c-r*a,_=s*c-r*l,T=u*x-h*m,H=u*p-d*m,O=u*g-f*m,V=h*p-d*x,B=h*g-f*x,q=d*g-f*p,v=M*q-w*B+E*V+C*O-R*H+_*T;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/v;return e[0]=(a*q-l*B+c*V)*W,e[1]=(s*B-n*q-r*V)*W,e[2]=(x*_-p*R+g*C)*W,e[3]=(d*R-h*_-f*C)*W,e[4]=(l*O-o*q-c*H)*W,e[5]=(t*q-s*O+r*H)*W,e[6]=(p*E-m*_-g*w)*W,e[7]=(u*_-d*E+f*w)*W,e[8]=(o*B-a*O+c*T)*W,e[9]=(n*O-t*B-r*T)*W,e[10]=(m*R-x*E+g*M)*W,e[11]=(h*E-u*R-f*M)*W,e[12]=(a*H-o*V-l*T)*W,e[13]=(t*V-n*H+s*T)*W,e[14]=(x*w-m*C-p*M)*W,e[15]=(u*C-h*w+d*M)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,x=o*u,p=o*h,g=a*h,M=l*c,w=l*u,E=l*h,C=n.x,R=n.y,_=n.z;return s[0]=(1-(x+g))*C,s[1]=(f+E)*C,s[2]=(m-w)*C,s[3]=0,s[4]=(f-E)*R,s[5]=(1-(d+g))*R,s[6]=(p+M)*R,s[7]=0,s[8]=(m+w)*_,s[9]=(p-M)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ur.set(s[0],s[1],s[2]).length(),a=Ur.set(s[4],s[5],s[6]).length(),l=Ur.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,u=1/a,h=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,t.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=fi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===fi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===to)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===fi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===to)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ur=new b,Ei=new tt,U0=new b(0,0,0),F0=new b(1,1,1),Ps=new b,pc=new b,ni=new b,zf=new tt,Vf=new ft,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},O0=0,kf=new b,Fr=new ft,ns=new tt,mc=new b,Xo=new b,B0=new b,H0=new ft,Gf=new b(1,0,0),Wf=new b(0,1,0),Xf=new b(0,0,1),qf={type:"added"},z0={type:"removed"},Or={type:"childadded",child:null},Zu={type:"childremoved",child:null},zt=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new b,t=new In,n=new ft,s=new b(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new gt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(Gf,e)}rotateY(e){return this.rotateOnAxis(Wf,e)}rotateZ(e){return this.rotateOnAxis(Xf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gf,e)}translateY(e){return this.translateOnAxis(Wf,e)}translateZ(e){return this.translateOnAxis(Xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mc.copy(e):mc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Xo,mc,this.up):ns.lookAt(mc,Xo,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(ns),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qf),Or.child=e,this.dispatchEvent(Or),Or.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(z0),Zu.child=e,this.dispatchEvent(Zu),Zu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qf),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,B0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,H0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zt.DEFAULT_UP=new b(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _t=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},gc={h:0,s:0,l:0};function Ku(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Kh(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ku(o,r,e+1/3),this.g=Ku(o,r,e),this.b=Ku(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=um[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return bt.workingToColorSpace(Hn.copy(this),e),Math.round(At(Hn.r*255,0,255))*65536+Math.round(At(Hn.g*255,0,255))*256+Math.round(At(Hn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=It){bt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,s=Hn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(gc);let n=sa(Is.h,gc.h,t),s=sa(Is.s,gc.s,t),r=sa(Is.l,gc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new He;He.NAMES=um;var la=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ur=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new b,is=new b,Ju=new b,ss=new b,Br=new b,Hr=new b,Yf=new b,$u=new b,Qu=new b,eh=new b,th=new Ht,nh=new Ht,ih=new Ht,cs=class i{constructor(e=new b,t=new b,n=new b){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),is.subVectors(n,t),Ju.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(is),l=Si.dot(Ju),c=is.dot(is),u=is.dot(Ju),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),is.subVectors(e,t),Si.cross(is).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Si.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Br.subVectors(s,n),Hr.subVectors(r,n),$u.subVectors(e,n);let l=Br.dot($u),c=Hr.dot($u);if(l<=0&&c<=0)return t.copy(n);Qu.subVectors(e,s);let u=Br.dot(Qu),h=Hr.dot(Qu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Br,o);eh.subVectors(e,r);let f=Br.dot(eh),m=Hr.dot(eh);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Hr,a);let p=u*m-f*h;if(p<=0&&h-u>=0&&f-m>=0)return Yf.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(Yf,a);let g=1/(p+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Br,o).addScaledVector(Hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},un=class{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xc.copy(n.boundingBox)),xc.applyMatrix4(e.matrixWorld),this.union(xc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),_c.subVectors(this.max,qo),zr.subVectors(e.a,qo),Vr.subVectors(e.b,qo),kr.subVectors(e.c,qo),Ls.subVectors(Vr,zr),Ds.subVectors(kr,Vr),er.subVectors(zr,kr);let t=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-er.z,er.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,er.z,0,-er.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-er.y,er.x,0];return!sh(t,zr,Vr,kr,_c)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,zr,Vr,kr,_c))?!1:(yc.crossVectors(Ls,Ds),t=[yc.x,yc.y,yc.z],sh(t,zr,Vr,kr,_c))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new b,new b,new b,new b,new b,new b,new b,new b],bi=new b,xc=new un,zr=new b,Vr=new b,kr=new b,Ls=new b,Ds=new b,er=new b,qo=new b,_c=new b,yc=new b,tr=new b;function sh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){tr.fromArray(i,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),u=n.dot(tr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var pn=new b,vc=new Ke,k0=0,jt=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?iu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vc.fromBufferAttribute(this,t),vc.applyMatrix3(e),this.setXY(t,vc.x,vc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$h(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qh(e,this.array)}};var ua=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ha=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},G0=new un,Yo=new b,rh=new b,jn=class{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):G0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(rh)),this.expandByPoint(Yo.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},W0=0,hi=new tt,oh=new zt,Gr=new b,ii=new un,jo=new un,An=new b,Zt=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(m0(e)?ha:ua)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jo.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(ii.min,jo.min),ii.expandByPoint(An),An.addVectors(ii.max,jo.max),ii.expandByPoint(An)):(ii.expandByPoint(jo.min),ii.expandByPoint(jo.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)An.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(An));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)An.fromBufferAttribute(a,c),l&&(Gr.fromBufferAttribute(e,c),An.add(Gr)),s=Math.max(s,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)a[H]=new b,l[H]=new b;let u=new b,h=new b,d=new b,f=new Ke,m=new Ke,x=new Ke,p=new b,g=new b;function M(H,O,V){c[H]=c[O]=c[V]=1,u.fromBufferAttribute(n,H),h.fromBufferAttribute(n,O),d.fromBufferAttribute(n,V),f.fromBufferAttribute(r,H),m.fromBufferAttribute(r,O),x.fromBufferAttribute(r,V),h.sub(u),d.sub(u),m.sub(f),x.sub(f);let B=1/(m.x*x.y-x.x*m.y);isFinite(B)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(B),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(B),a[H].add(p),a[O].add(p),a[V].add(p),l[H].add(g),l[O].add(g),l[V].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let H=0,O=w.length;H<O;++H){let V=w[H],B=V.start,q=V.count;for(let v=B,W=B+q;v<W;v+=3)M(e.getX(v+0),e.getX(v+1),e.getX(v+2))}let E=new b,C=new b,R=new b,_=new b;function T(H){R.fromBufferAttribute(s,H),_.copy(R);let O=a[H];E.copy(O),E.sub(R.multiplyScalar(R.dot(O))).normalize(),C.crossVectors(_,O);let B=C.dot(l[H])<0?-1:1;o.setXYZW(H,E.x,E.y,E.z,B)}for(let H=0,O=n.count;H<O;++H)c[H]&&T(H);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new b,r=new b,o=new b,a=new b,l=new b,c=new b,u=new b,h=new b;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)d[m++]=c[f++]}return new jt(d,u,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jh,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Xn=new b,Fs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?iu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$h(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qh(e,this.data.array)}},ah=new b,X0=new b,q0=new gt,wi=class{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ah.subVectors(n,t).cross(X0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||q0.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Y0=0,zn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=mo,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ph,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=em,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gc,this.stencilZFail=Gc,this.stencilZPass=Gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zn=class extends zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wr,Zo=new b,Xr=new b,qr=new b,Yr=new Ke,Ko=new Ke,hm=new tt,Mc=new b,Jo=new b,Ec=new b,Zf=new Ke,ch=new Ke,Kf=new Ke,ri=class extends zt{constructor(e=new Zn){if(super(),this.isSprite=!0,this.type="Sprite",Wr===void 0){Wr=new Zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hr(t,5);Wr.setIndex([0,1,2,0,2,3]),Wr.setAttribute("position",new Fs(n,3,0,!1)),Wr.setAttribute("uv",new Fs(n,2,3,!1))}this.geometry=Wr,this.material=e,this.center=new Ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),hm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-qr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Sc(Mc.set(-.5,-.5,0),qr,o,Xr,s,r),Sc(Jo.set(.5,-.5,0),qr,o,Xr,s,r),Sc(Ec.set(.5,.5,0),qr,o,Xr,s,r),Zf.set(0,0),ch.set(1,0),Kf.set(1,1);let a=e.ray.intersectTriangle(Mc,Jo,Ec,!1,Zo);if(a===null&&(Sc(Jo.set(-.5,.5,0),qr,o,Xr,s,r),ch.set(0,1),a=e.ray.intersectTriangle(Mc,Ec,Jo,!1,Zo),a===null))return;let l=e.ray.origin.distanceTo(Zo);l<e.near||l>e.far||t.push({distance:l,point:Zo.clone(),uv:cs.getInterpolation(Zo,Mc,Jo,Ec,Zf,ch,Kf,new Ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Sc(i,e,t,n,s,r){Yr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ko.x=r*Yr.x-s*Yr.y,Ko.y=s*Yr.x+r*Yr.y):Ko.copy(Yr),i.copy(e),i.x+=Ko.x,i.y+=Ko.y,i.applyMatrix4(hm)}var os=new b,lh=new b,bc=new b,wc=new b,Os=class{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lh.copy(e).add(t).multiplyScalar(.5),bc.copy(t).sub(e).normalize(),wc.copy(this.origin).sub(lh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(bc),a=wc.dot(this.direction),l=-wc.dot(bc),c=wc.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lh).addScaledVector(bc,d),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=n.x-o.x,M=n.y-o.y,w=n.z-o.z,E=Math.abs(l),C=Math.abs(c),R=Math.abs(u),_,T,H,O,V,B,q,v,W,X,P,Z;if(E>=C&&E>=R?(H=l,B=h,W=m,Z=g,l>=0?(_=c,T=u,O=d,V=f,q=x,v=p,X=M,P=w):(_=u,T=c,O=f,V=d,q=p,v=x,X=w,P=M)):C>=R?(H=c,B=d,W=x,Z=M,c>=0?(_=u,T=l,O=f,V=h,q=p,v=m,X=w,P=g):(_=l,T=u,O=h,V=f,q=m,v=p,X=g,P=w)):(H=u,B=f,W=p,Z=w,u>=0?(_=l,T=c,O=h,V=d,q=m,v=x,X=g,P=M):(_=c,T=l,O=d,V=h,q=x,v=m,X=M,P=g)),H===0)return null;let N=_/H,I=T/H,K=1/H,ue=O-N*B,he=V-I*B,j=q-N*W,de=v-I*W,_e=X-N*Z,oe=P-I*Z,pe=_e*de-oe*j,me=ue*oe-he*_e,ve=j*he-de*ue;if(s){if(pe<0||me<0||ve<0)return null}else if((pe<0||me<0||ve<0)&&(pe>0||me>0||ve>0))return null;let be=pe+me+ve;if(be===0)return null;let Qe=K*(pe*B+me*W+ve*Z);return(be>0?Qe<0:Qe>0)?null:this.at(Qe/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jf=new tt,nr=new Os,Tc=new jn,$f=new b,Ac=new b,Rc=new b,Cc=new b,uh=new b,Pc=new b,Qf=new b,Ic=new b,xe=class extends zt{constructor(e=new Zt,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Pc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(uh.fromBufferAttribute(h,e),o?Pc.addScaledVector(uh,u):Pc.addScaledVector(uh.sub(t),u))}t.add(Pc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(r),nr.copy(e.ray).recast(e.near),!(Tc.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Tc,$f)===null||nr.origin.distanceToSquared($f)>(e.far-e.near)**2))&&(Jf.copy(r).invert(),nr.copy(e.ray).applyMatrix4(Jf),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],M=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let E=M,C=w;E<C;E+=3){let R=a.getX(E),_=a.getX(E+1),T=a.getX(E+2);s=Lc(this,g,e,n,c,u,h,R,_,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let M=a.getX(p),w=a.getX(p+1),E=a.getX(p+2);s=Lc(this,o,e,n,c,u,h,M,w,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],M=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let E=M,C=w;E<C;E+=3){let R=E,_=E+1,T=E+2;s=Lc(this,g,e,n,c,u,h,R,_,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let M=p,w=p+1,E=p+2;s=Lc(this,o,e,n,c,u,h,M,w,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function j0(i,e,t,n,s,r,o,a){let l;if(e.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Xi,a),l===null)return null;Ic.copy(a),Ic.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ic);return c<t.near||c>t.far?null:{distance:c,point:Ic.clone(),object:i}}function Lc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ac),i.getVertexPosition(l,Rc),i.getVertexPosition(c,Cc);let u=j0(i,e,t,n,Ac,Rc,Cc,Qf);if(u){let h=new b;cs.getBarycoord(Qf,Ac,Rc,Cc,h),s&&(u.uv=cs.getInterpolatedAttribute(s,a,l,c,h,new Ke)),r&&(u.uv1=cs.getInterpolatedAttribute(r,a,l,c,h,new Ke)),o&&(u.normal=cs.getInterpolatedAttribute(o,a,l,c,h,new b),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new b,materialIndex:0};cs.getNormal(Ac,Rc,Cc,d.normal),u.face=d,u.barycoord=h}return u}var $o=new Ht,ep=new Ht,tp=new Ht,Z0=new Ht,np=new tt,Dc=new b,hh=new jn,ip=new tt,dh=new Os,da=class extends xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gh,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Dc),this.boundingBox.expandByPoint(Dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Dc),this.boundingSphere.expandByPoint(Dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hh.copy(this.boundingSphere),hh.applyMatrix4(s),e.ray.intersectsSphere(hh)!==!1&&(ip.copy(s).invert(),dh.copy(e.ray).applyMatrix4(ip),!(this.boundingBox!==null&&dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,dh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ep.fromBufferAttribute(s.attributes.skinIndex,e),tp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($o.copy(t),t.set(0,0,0,0)):($o.set(t.x,t.y,t.z,1),t.set(0,0,0)),$o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=tp.getComponent(r);if(o!==0){let a=ep.getComponent(r);np.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Z0.copy($o).applyMatrix4(np),o)}}return t.isVector4&&(t.w=$o.w),t.applyMatrix4(this.bindMatrixInverse)}},co=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},lo=class extends _n{constructor(e=null,t=1,n=1,s,r,o,a,l,c=dn,u=dn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sp=new tt,K0=new tt,fa=class i{constructor(e=[],t=[]){this.uuid=Yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:K0;sp.multiplyMatrices(a,t[r]),sp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new lo(t,e,e,mi,ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&($e("Skeleton: No bone found with UUID:",r),o=new co),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},hs=class extends jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jr=new tt,rp=new tt,Nc=[],op=new un,J0=new tt,Qo=new xe,ea=new jn,Rn=class extends xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jr),op.copy(e.boundingBox).applyMatrix4(jr),this.boundingBox.union(op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jr),ea.copy(e.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),rp.multiplyMatrices(n,jr),Qo.matrixWorld=rp,Qo.raycast(e,Nc);for(let o=0,a=Nc.length;o<a;o++){let l=Nc[o];l.instanceId=r,l.object=this,t.push(l)}Nc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lo(new Float32Array(s*this.count),s,this.count,El,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ir=new jn,$0=new Ke(.5,.5),Uc=new b,Bs=class{constructor(e=new wi,t=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],M=r[12],w=r[13],E=r[14],C=r[15];if(s[0].setComponents(c-o,f-u,g-m,C-M).normalize(),s[1].setComponents(c+o,f+u,g+m,C+M).normalize(),s[2].setComponents(c+a,f+h,g+x,C+w).normalize(),s[3].setComponents(c-a,f-h,g-x,C-w).normalize(),n)s[4].setComponents(l,d,p,E).normalize(),s[5].setComponents(c-l,f-d,g-p,C-E).normalize();else if(s[4].setComponents(c-l,f-d,g-p,C-E).normalize(),t===fi)s[5].setComponents(c+l,f+d,g+p,C+E).normalize();else if(t===to)s[5].setComponents(l,d,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=$0.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Uc.x=s.normal.x>0?e.max.x:e.min.x,Uc.y=s.normal.y>0?e.max.y:e.min.y,Uc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ap=new tt,el=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ap.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(ap,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hs=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new b,nl=new b,cp=new tt,ta=new Os,Fc=new jn,fh=new b,lp=new b,dr=class extends zt{constructor(e=new Zt,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)tl.fromBufferAttribute(t,s-1),nl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=tl.distanceTo(nl);e.setAttribute("lineDistance",new Bt(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fc.copy(n.boundingSphere),Fc.applyMatrix4(s),Fc.radius+=r,e.ray.intersectsSphere(Fc)===!1)return;cp.copy(s).invert(),ta.copy(e.ray).applyMatrix4(cp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=c){let g=u.getX(x),M=u.getX(x+1),w=Oc(this,e,ta,l,g,M,x);w&&t.push(w)}if(this.isLineLoop){let x=u.getX(m-1),p=u.getX(f),g=Oc(this,e,ta,l,x,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=c){let g=Oc(this,e,ta,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Oc(this,e,ta,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(tl.fromBufferAttribute(a,s),nl.fromBufferAttribute(a,r),t.distanceSqToSegment(tl,nl,fh,lp)>n)return;fh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fh);if(!(c<e.near||c>e.far))return{distance:c,point:lp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var up=new b,hp=new b,fr=class extends dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)up.fromBufferAttribute(t,s),hp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+up.distanceTo(hp);e.setAttribute("lineDistance",new Bt(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pa=class extends dr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vi=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dp=new tt,_h=new Os,Bc=new jn,Hc=new b,ds=class extends zt{constructor(e=new Zt,t=new Vi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(s),Bc.radius+=r,e.ray.intersectsSphere(Bc)===!1)return;dp.copy(s).invert(),_h.copy(e.ray).applyMatrix4(dp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let p=c.getX(m);Hc.fromBufferAttribute(h,p),fp(Hc,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Hc.fromBufferAttribute(h,m),fp(Hc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fp(i,e,t,n,s,r,o){let a=_h.distanceSqToPoint(i);if(a<t){let l=new b;_h.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ma=class extends _n{constructor(e=[],t=vr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yn=class extends _n{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends _n{constructor(e,t,n=Pi,s,r,o,a=dn,l=dn,c,u=us,h=1){if(u!==us&&u!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends fs{constructor(e,t=Pi,n=vr,s,r,o=dn,a=dn,l,c=us){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ct=class i extends Zt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2));function m(x,p,g,M,w,E,C,R,_,T,H){let O=E/_,V=C/T,B=E/2,q=C/2,v=R/2,W=_+1,X=T+1,P=0,Z=0,N=new b;for(let I=0;I<X;I++){let K=I*V-q;for(let ue=0;ue<W;ue++){let he=ue*O-B;N[x]=he*M,N[p]=K*w,N[g]=v,c.push(N.x,N.y,N.z),N[x]=0,N[p]=0,N[g]=R>0?1:-1,u.push(N.x,N.y,N.z),h.push(ue/_),h.push(1-I/T),P+=1}}for(let I=0;I<T;I++)for(let K=0;K<_;K++){let ue=d+K+W*I,he=d+K+W*(I+1),j=d+(K+1)+W*(I+1),de=d+(K+1)+W*I;l.push(ue,he,de),l.push(he,j,de),Z+=6}a.addGroup(f,Z,H),f+=Z,d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ai=class i extends Zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new b,u=new Ke;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class i extends Zt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],p=n/2,g=0;M(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function M(){let E=new b,C=new b,R=0,_=(t-e)/n;for(let T=0;T<=r;T++){let H=[],O=T/r,V=O*(t-e)+e;for(let B=0;B<=s;B++){let q=B/s,v=q*l+a,W=Math.sin(v),X=Math.cos(v);C.x=V*W,C.y=-O*n+p,C.z=V*X,h.push(C.x,C.y,C.z),E.set(W,_,X).normalize(),d.push(E.x,E.y,E.z),f.push(q,1-O),H.push(m++)}x.push(H)}for(let T=0;T<s;T++)for(let H=0;H<r;H++){let O=x[H][T],V=x[H+1][T],B=x[H+1][T+1],q=x[H][T+1];(e>0||H!==0)&&(u.push(O,V,q),R+=3),(t>0||H!==r-1)&&(u.push(V,B,q),R+=3)}c.addGroup(g,R,0),g+=R}function w(E){let C=m,R=new Ke,_=new b,T=0,H=E===!0?e:t,O=E===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,p*O,0),d.push(0,O,0),f.push(.5,.5),m++;let V=m;for(let B=0;B<=s;B++){let v=B/s*l+a,W=Math.cos(v),X=Math.sin(v);_.x=H*X,_.y=p*O,_.z=H*W,h.push(_.x,_.y,_.z),d.push(0,O,0),R.x=W*.5+.5,R.y=X*.5*O+.5,f.push(R.x,R.y),m++}for(let B=0;B<s;B++){let q=C+B,v=V+B;E===!0?u.push(v,v+1,q):u.push(v+1,v,q),T+=3}c.addGroup(g,T,E===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oi=class i extends $t{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gt=class i extends Zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<u;g++){let M=g*d-o;for(let w=0;w<c;w++){let E=w*h-r;m.push(E,-M,0),x.push(0,0,1),p.push(w/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let w=M+c*g,E=M+c*(g+1),C=M+1+c*(g+1),R=M+1+c*g;f.push(w,E,R),f.push(E,C,R)}this.setIndex(f),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var sn=class i extends Zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new b,d=new b,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let M=[],w=g/n,E=o+w*a,C=e*Math.cos(E),R=Math.sqrt(e*e-C*C),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let H=T/t,O=s+H*r;h.x=-R*Math.cos(O),h.y=C,h.z=R*Math.sin(O),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(H+_,1-w),M.push(c++)}u.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let w=u[g][M+1],E=u[g][M],C=u[g+1][M],R=u[g+1][M+1];(g!==0||o>0)&&f.push(w,E,R),(g!==n-1||l<Math.PI)&&f.push(E,C,R)}this.setIndex(f),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ri=class i extends Zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new b,f=new b,m=new b;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let g=0;g<=s;g++){let M=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(M),f.y=(e+t*Math.cos(p))*Math.sin(M),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,M=(s+1)*(x-1)+p-1,w=(s+1)*(x-1)+p,E=(s+1)*x+p;l.push(g,M,E),l.push(M,w,E)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pp(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let s in n)e[s]=n[s]}return e}function pp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Q0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ed(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var dm={clone:Sr,merge:Vn},ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ki=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ex,this.fragmentShader=tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=Q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new b().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},il=class extends ki{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},it=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yn=class extends zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sl=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function nx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function mp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function ix(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sr,endingEnd:sr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rr:r=e,a=2*t-n;break;case ra:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rr:o=e,l=2*n-t;break;case ra:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,M=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,w=(-1-f)*p+(1.5+f)*x+.5*m,E=f*p-f*x;for(let C=0;C!==a;++C)r[C]=g*o[u+C]+M*o[c+C]+w*o[l+C]+E*o[h+C];return r}},_a=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},al=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cl=class extends Gi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),x=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=f*d+m*2,M=h[g],w=h[g+1],E=e*d+m*2,C=u[E],R=u[E+1],_=rx(n,t,M,C,s);r[m]=fm(_,x,w,R,p)}return r}};function fm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=fm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=sx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Us(t,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Us(e.times,Array),values:Us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),na(e.settings)&&(n.settings={inTangents:Us(e.settings.inTangents,Array),outTangents:Us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case cr:t=this.InterpolantFactoryMethodLinear;break;case kc:t=this.InterpolantFactoryMethodSmooth;break;case xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return cr;case this.InterpolantFactoryMethodSmooth:return kc;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;na(this.settings)&&(gp(this.settings.inTangents,e),gp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;na(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){dt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&g0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function xp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=cr;var ps=class extends Kn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ar;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="color";var ms=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};ms.prototype.ValueTypeName="number";var ll=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)ft.slerpFlat(r,0,o,c-a,o,c,l);return r}},gs=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}};gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Kn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ar;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};zs.prototype.ValueTypeName="vector";var pr=class{constructor(e="",t=-1,n=[],s=nu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ax(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=nx(l);l=mp(l,1,u),c=mp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ms(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ox(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ms;case"vector":case"vector2":case"vector3":case"vector4":return zs;case"color":return ya;case"quaternion":return gs;case"bool":case"boolean":return ps;case"string":return xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ax(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ox(i.type);if(i.times===void 0){let n=[],s=[];ix(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),na(i.settings)&&(t.settings={inTangents:Us(i.settings.inTangents,Float32Array),outTangents:Us(i.settings.outTangents,Float32Array)}),t}var zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(_p(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!_p(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function _p(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ul=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pm=new ul,Wi=class{constructor(e){this.manager=e!==void 0?e:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var as={},yh=class extends Error{constructor(e,t){super(e),this.response=t}},uo=class extends Wi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:n,onError:s});return}as[e]=[],as[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=as[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,p=new ReadableStream({start(g){M();function M(){h.read().then(({done:w,value:E})=>{if(w)g.close();else{x+=E.byteLength;let C=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let R=0,_=u.length;R<_;R++){let T=u[R];T.onProgress&&T.onProgress(C)}g.enqueue(E),M()}},w=>{g.error(w)})}}});return new Response(p)}else throw new yh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{zi.add(`file:${e}`,c);let u=as[e];delete as[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=as[e];if(u===void 0)throw this.manager.itemError(e),c;delete as[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zr=new WeakMap,hl=class extends Wi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Zr.get(o);h===void 0&&(h=[],Zr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=no("img");function l(){u(),t&&t(this);let h=Zr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Zr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),zi.remove(`image:${e}`);let d=Zr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Zr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),zi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var va=class extends Wi{constructor(e){super(e)}load(e,t,n,s){let r=new _n,o=new hl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},mr=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ma=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ph=new tt,yp=new b,vp=new b,ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(yp),vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ph,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===to||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zc=new b,Vc=new ft,Hi=new b,Ea=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zc,Vc,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,Vc,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(zc,Vc,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,Vc,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ns=new b,Mp=new Ke,Ep=new Ke,gn=class extends Ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,Mp,Ep),t.subVectors(Ep,Mp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vh=class extends ho{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=lr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},gr=class extends mr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Mh=class extends ho{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},_s=class extends mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xr=class extends Ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eh=class extends ho{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ys=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var mh=new WeakMap,Sa=class extends Wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{mh.has(o)===!0?(s&&s(mh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return zi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),mh.set(l,c),zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Kr=-90,Jr=1,fo=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Kr,Jr,e,t);s.layers=this.layers,this.add(s);let r=new gn(Kr,Jr,e,t);r.layers=this.layers,this.add(r);let o=new gn(Kr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new gn(Kr,Jr,e,t);a.layers=this.layers,this.add(a);let l=new gn(Kr,Jr,e,t);l.layers=this.layers,this.add(l);let c=new gn(Kr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===to)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},dl=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){ft.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;ft.multiplyQuaternionsFlat(e,o,e,t,e,n),ft.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},td="\\[\\]\\.:\\/",cx=new RegExp("["+td+"]","g"),nd="[^"+td+"]",lx="[^"+td.replace("\\.","")+"]",ux=/((?:WC+[\/:])*)/.source.replace("WC",nd),hx=/(WCOD+)?/.source.replace("WCOD",lx),dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nd),fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nd),px=new RegExp("^"+ux+hx+dx+fx+"$"),mx=["material","materials","bones","map"],Sh=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cx,"")}static parseTrackName(e){let t=px.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Sh;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:sr,endingEnd:sr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Zp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Jp:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case nu:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Kp;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Gs){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=rr,s.endingEnd=rr):(e?s.endingStart=this.zeroSlopeAtStart?rr:sr:s.endingStart=ra,t?s.endingEnd=this.zeroSlopeAtEnd?rr:sr:s.endingEnd=ra)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},gx=new Float32Array(1),vs=class extends Ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,m=u[f];if(m!==void 0)++m.referenceCount,o[h]=m;else{if(m=o[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;m=new fl(kt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),o[h]=m}a[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new _a(new Float32Array(2),new Float32Array(2),1,gx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?pr.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=nu),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new pl(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?pr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Sp=new tt,ba=class{constructor(e,t,n=0,s=1/0){this.ray=new Os(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sp),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(bp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,n,t);return n.sort(bp),n}};function bp(i,e){return i.distance-e.distance}function bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)bh(r[o],e,t,!0)}}var wa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,$e("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var wh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function id(i,e,t,n){let s=xx(n);switch(t){case kh:return i*e;case El:return i*e/s.components*s.byteLength;case Sl:return i*e/s.components*s.byteLength;case ks:return i*e*2/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case Gh:return i*e*3/s.components*s.byteLength;case mi:return i*e*4/s.components*s.byteLength;case wl:return i*e*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(e,8)/4;case Tl:case Rl:return Math.max(i,8)*Math.max(e,8)/2;case Pl:case Il:case Dl:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:case La:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kl:case Jl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ql:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Da:case tu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(i){switch(i){case $n:case Bh:return{byteLength:1,components:1};case _o:case Hh:case Ii:return{byteLength:2,components:1};case vl:case Ml:return{byteLength:2,components:4};case Pi:case yl:case ai:return{byteLength:4,components:1};case zh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Fm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mx=`#ifdef USE_ALPHAHASH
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
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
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
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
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
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o_=`#ifdef USE_GRADIENTMAP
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
}`,a_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h_=`#ifdef USE_ENVMAP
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
#endif`,d_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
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
#endif`,x_=`uniform sampler2D dfgLUT;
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
}`,__=`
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C_=`#if defined( USE_POINTS_UV )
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
#endif`,I_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D_=`#if defined( USE_MORPHCOLORS )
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
#endif`,N_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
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
#endif`,F_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k_=`#ifdef USE_NORMALMAP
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
#endif`,G_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sy=`float getShadowMask() {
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
}`,ry=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vy=`uniform sampler2D t2D;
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
}`,My=`varying vec3 vWorldDirection;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,Ay=`#define DISTANCE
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
}`,Ry=`#define DISTANCE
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
}`,Cy=`varying vec3 vWorldDirection;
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
}`,Iy=`uniform float scale;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Uy=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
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
}`,Oy=`#define MATCAP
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
}`,By=`#define MATCAP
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
}`,Hy=`#define NORMAL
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
}`,zy=`#define NORMAL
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
}`,Vy=`#define PHONG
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
}`,ky=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define TOON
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
}`,qy=`#define TOON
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
}`,Yy=`uniform float size;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,Ky=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,$y=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:vx,alphahash_pars_fragment:Mx,alphamap_fragment:Ex,alphamap_pars_fragment:Sx,alphatest_fragment:bx,alphatest_pars_fragment:wx,aomap_fragment:Tx,aomap_pars_fragment:Ax,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Px,beginnormal_vertex:Ix,bsdfs:Lx,iridescence_fragment:Dx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Ox,clipping_planes_vertex:Bx,color_fragment:Hx,color_pars_fragment:zx,color_pars_vertex:Vx,color_vertex:kx,common:Gx,defaultnormal_vertex:Wx,displacementmap_pars_vertex:Xx,displacementmap_vertex:qx,emissivemap_fragment:Yx,emissivemap_pars_fragment:jx,colorspace_fragment:Zx,colorspace_pars_fragment:Kx,envmap_fragment:Jx,envmap_common_pars_fragment:$x,envmap_pars_fragment:Qx,envmap_pars_vertex:e_,envmap_physical_pars_fragment:h_,envmap_vertex:t_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:r_,gradientmap_pars_fragment:o_,lightmap_pars_fragment:a_,lights_lambert_fragment:c_,lights_lambert_pars_fragment:l_,lights_pars_begin:u_,lights_toon_fragment:d_,lights_toon_pars_fragment:f_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:x_,lights_fragment_begin:__,lights_fragment_maps:y_,lights_fragment_end:v_,lightprobes_pars_fragment:M_,logdepthbuf_fragment:E_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:b_,logdepthbuf_vertex:w_,map_fragment:T_,map_pars_fragment:A_,map_particle_fragment:R_,map_particle_pars_fragment:C_,metalnessmap_fragment:P_,metalnessmap_pars_fragment:I_,morphinstance_vertex:L_,morphcolor_vertex:D_,morphnormal_vertex:N_,morphtarget_pars_vertex:U_,morphtarget_vertex:F_,normal_fragment_begin:O_,normal_fragment_maps:B_,normal_pars_fragment:H_,normal_pars_vertex:z_,normal_vertex:V_,normalmap_pars_fragment:k_,clearcoat_normal_fragment_begin:G_,clearcoat_normal_fragment_maps:W_,clearcoat_pars_fragment:X_,iridescence_pars_fragment:q_,opaque_fragment:Y_,packing:j_,premultiplied_alpha_fragment:Z_,project_vertex:K_,dithering_fragment:J_,dithering_pars_fragment:$_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:ey,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ny,shadowmap_vertex:iy,shadowmask_pars_fragment:sy,skinbase_vertex:ry,skinning_pars_vertex:oy,skinning_vertex:ay,skinnormal_vertex:cy,specularmap_fragment:ly,specularmap_pars_fragment:uy,tonemapping_fragment:hy,tonemapping_pars_fragment:dy,transmission_fragment:fy,transmission_pars_fragment:py,uv_pars_fragment:my,uv_pars_vertex:gy,uv_vertex:xy,worldpos_vertex:_y,background_vert:yy,background_frag:vy,backgroundCube_vert:My,backgroundCube_frag:Ey,cube_vert:Sy,cube_frag:by,depth_vert:wy,depth_frag:Ty,distance_vert:Ay,distance_frag:Ry,equirect_vert:Cy,equirect_frag:Py,linedashed_vert:Iy,linedashed_frag:Ly,meshbasic_vert:Dy,meshbasic_frag:Ny,meshlambert_vert:Uy,meshlambert_frag:Fy,meshmatcap_vert:Oy,meshmatcap_frag:By,meshnormal_vert:Hy,meshnormal_frag:zy,meshphong_vert:Vy,meshphong_frag:ky,meshphysical_vert:Gy,meshphysical_frag:Wy,meshtoon_vert:Xy,meshtoon_frag:qy,points_vert:Yy,points_frag:jy,shadow_vert:Zy,shadow_frag:Ky,sprite_vert:Jy,sprite_frag:$y},Be={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Zi={basic:{uniforms:Vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Vn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Vn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new He(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Vn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Vn([Be.points,Be.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Vn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Vn([Be.common,Be.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Vn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Vn([Be.sprite,Be.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Vn([Be.common,Be.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Vn([Be.lights,Be.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Zi.physical={uniforms:Vn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var su={r:0,b:0,g:0},Qy=new tt,Om=new gt;Om.set(-1,0,0,0,1,0,0,0,1);function ev(i,e,t,n,s,r){let o=new He(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let E=M.backgroundBlurriness>0;w=e.get(w,E)}return w}function m(M){let w=!1,E=f(M);E===null?p(o,a):E&&E.isColor&&(p(E,1),w=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,w){let E=f(w);E&&E.isCubeTexture?(c===void 0&&(c=new xe(new ct(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:Sr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,R,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(w.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Om),c.material.toneMapped=bt.getTransfer(E.colorSpace)!==Ot,(u!==E||h!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new xe(new Gt(2,2),new ki({name:"BackgroundMaterial",uniforms:Sr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=bt.getTransfer(E.colorSpace)!==Ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,w){M.getRGB(su,ed(i)),t.buffers.color.setClear(su.r,su.g,su.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,w=1){o.set(M),a=w,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,p(o,a)},render:m,addToRenderList:x,dispose:g}}function tv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(V,B,q,v,W){let X=!1,P=h(V,v,q,B);r!==P&&(r=P,c(r.object)),X=f(V,v,q,W),X&&m(V,v,q,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,E(V,B,q,v),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(V){return i.bindVertexArray(V)}function u(V){return i.deleteVertexArray(V)}function h(V,B,q,v){let W=v.wireframe===!0,X=n[B.id];X===void 0&&(X={},n[B.id]=X);let P=V.isInstancedMesh===!0?V.id:0,Z=X[P];Z===void 0&&(Z={},X[P]=Z);let N=Z[q.id];N===void 0&&(N={},Z[q.id]=N);let I=N[W];return I===void 0&&(I=d(l()),N[W]=I),I}function d(V){let B=[],q=[],v=[];for(let W=0;W<t;W++)B[W]=0,q[W]=0,v[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:q,attributeDivisors:v,object:V,attributes:{},index:null}}function f(V,B,q,v){let W=r.attributes,X=B.attributes,P=0,Z=q.getAttributes();for(let N in Z)if(Z[N].location>=0){let K=W[N],ue=X[N];if(ue===void 0&&(N==="instanceMatrix"&&V.instanceMatrix&&(ue=V.instanceMatrix),N==="instanceColor"&&V.instanceColor&&(ue=V.instanceColor)),K===void 0||K.attribute!==ue||ue&&K.data!==ue.data)return!0;P++}return r.attributesNum!==P||r.index!==v}function m(V,B,q,v){let W={},X=B.attributes,P=0,Z=q.getAttributes();for(let N in Z)if(Z[N].location>=0){let K=X[N];K===void 0&&(N==="instanceMatrix"&&V.instanceMatrix&&(K=V.instanceMatrix),N==="instanceColor"&&V.instanceColor&&(K=V.instanceColor));let ue={};ue.attribute=K,K&&K.data&&(ue.data=K.data),W[N]=ue,P++}r.attributes=W,r.attributesNum=P,r.index=v}function x(){let V=r.newAttributes;for(let B=0,q=V.length;B<q;B++)V[B]=0}function p(V){g(V,0)}function g(V,B){let q=r.newAttributes,v=r.enabledAttributes,W=r.attributeDivisors;q[V]=1,v[V]===0&&(i.enableVertexAttribArray(V),v[V]=1),W[V]!==B&&(i.vertexAttribDivisor(V,B),W[V]=B)}function M(){let V=r.newAttributes,B=r.enabledAttributes;for(let q=0,v=B.length;q<v;q++)B[q]!==V[q]&&(i.disableVertexAttribArray(q),B[q]=0)}function w(V,B,q,v,W,X,P){P===!0?i.vertexAttribIPointer(V,B,q,W,X):i.vertexAttribPointer(V,B,q,v,W,X)}function E(V,B,q,v){x();let W=v.attributes,X=q.getAttributes(),P=B.defaultAttributeValues;for(let Z in X){let N=X[Z];if(N.location>=0){let I=W[Z];if(I===void 0&&(Z==="instanceMatrix"&&V.instanceMatrix&&(I=V.instanceMatrix),Z==="instanceColor"&&V.instanceColor&&(I=V.instanceColor)),I!==void 0){let K=I.normalized,ue=I.itemSize,he=e.get(I);if(he===void 0)continue;let j=he.buffer,de=he.type,_e=he.bytesPerElement,oe=de===i.INT||de===i.UNSIGNED_INT||I.gpuType===yl;if(I.isInterleavedBufferAttribute){let pe=I.data,me=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,ve=I.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let be=0;be<N.locationSize;be++)g(N.location+be,pe.meshPerAttribute);V.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let be=0;be<N.locationSize;be++)p(N.location+be);i.bindBuffer(i.ARRAY_BUFFER,j);for(let be=0;be<N.locationSize;be++)w(N.location+be,ue/N.locationSize,de,K,me*_e,(ve+ue/N.locationSize*be)*_e,oe)}else{if(I.isInstancedBufferAttribute){for(let pe=0;pe<N.locationSize;pe++)g(N.location+pe,I.meshPerAttribute);V.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let pe=0;pe<N.locationSize;pe++)p(N.location+pe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let pe=0;pe<N.locationSize;pe++)w(N.location+pe,ue/N.locationSize,de,K,ue*_e,ue/N.locationSize*pe*_e,oe)}}else if(P!==void 0){let K=P[Z];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(N.location,K);break;case 3:i.vertexAttrib3fv(N.location,K);break;case 4:i.vertexAttrib4fv(N.location,K);break;default:i.vertexAttrib1fv(N.location,K)}}}}M()}function C(){H();for(let V in n){let B=n[V];for(let q in B){let v=B[q];for(let W in v){let X=v[W];for(let P in X)u(X[P].object),delete X[P];delete v[W]}}delete n[V]}}function R(V){if(n[V.id]===void 0)return;let B=n[V.id];for(let q in B){let v=B[q];for(let W in v){let X=v[W];for(let P in X)u(X[P].object),delete X[P];delete v[W]}}delete n[V.id]}function _(V){for(let B in n){let q=n[B];for(let v in q){let W=q[v];if(W[V.id]===void 0)continue;let X=W[V.id];for(let P in X)u(X[P].object),delete X[P];delete W[V.id]}}}function T(V){for(let B in n){let q=n[B],v=V.isInstancedMesh===!0?V.id:0,W=q[v];if(W!==void 0){for(let X in W){let P=W[X];for(let Z in P)u(P[Z].object),delete P[Z];delete W[X]}delete q[v],Object.keys(q).length===0&&delete n[B]}}}function H(){O(),o=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:O,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function nv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function iv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==mi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==$n&&_!==ai&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&($e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:E,maxSamples:C,samples:R}}function sv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new wi,a=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let M=r?0:n,w=M*4,E=g.clippingState||null;l.value=E,E=u(m,d,w,f);for(let C=0;C!==w;++C)E[C]=t[C];g.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,E=f;w!==x;++w,E+=4)o.copy(h[w]).applyMatrix4(M,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Ha=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ct(5,5,5),r=new ki({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:_r});r.uniforms.tEquirect.value=t;let o=new xe(s,r),a=t.minFilter;return t.minFilter===Jn&&(t.minFilter=xn),new fo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},mm=256,rv=3,ov=20,Bm=256,Hm=16,av=3,cv=new b,lv=new He,Eo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fo(1,10,null),this._boxMesh=new xe(new ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=cv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(lv));let p=new fo(n,s,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mm,Jh(e))}_fromTexture(e,t){e.mapping===vr||e.mapping===go?this._setSize(e.image.length===0?mm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gm(e,!1,!1),n=Math.log2(e)-rv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===vr||e.mapping===go?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uv(),this._integrationMaterial=hv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-av)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Bm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function gm(i,e,t){return new Ha(i,{minFilter:Jn,generateMipmaps:e,type:Ii,colorSpace:qn,depthBuffer:t})}function za(i,e,t){return new ki({name:i,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:vn,blending:_r,depthTest:!1,depthWrite:!1})}function uv(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bm}u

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
	`)}function hv(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hm}},`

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
	`)}function dv(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ov}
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
	`)}function xm(){return za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _m(){return za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===gl||f===xl)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Ha(m.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===gl||f===xl,x=f===vr||f===go;if(m||x){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Eo(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let M=d.image;return m&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Eo(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function a(d,f){return f===gl?d.mapping=vr:f===xl&&(d.mapping=go),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function pv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&or("WebGLRenderer: "+n+" extension not supported."),s}}}function mv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function h(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let M=x!==null?x.array.length:p.array.length/3-1,w=p.count>=65535?ha:ua,E=new w(Math.ceil(M/3)*6,1),C=E.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,H=0;T<M;T+=3){let O=_[T+0],V=_[T+1],B=_[T+2];C[H++]=O,C[H++]=V,C[H++]=V,C[H++]=B,C[H++]=B,C[H++]=O}}else{g=p.version;for(let _=0,T=0;_<M;_+=3){let H=_+0,O=_+1,V=_+2;C[T++]=H,C[T++]=O,C[T++]=O,C[T++]=V,C[T++]=V,C[T++]=H}}E.version=g;let R=r.get(m);R&&e.remove(R),r.set(m,E)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function gv(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function xv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _v(i,e,t){let n=new WeakMap,s=new Ht;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let H=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",H)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let E=a.attributes.position.count*w,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let R=new Float32Array(E*C*4*h),_=new ca(R,E,C,h);_.type=ai,_.needsUpdate=!0;let T=w*4;for(let O=0;O<h;O++){let V=p[O],B=g[O],q=M[O],v=E*C*4*O;for(let W=0;W<V.count;W++){let X=W*T;f===!0&&(s.fromBufferAttribute(V,W),R[v+X+0]=s.x,R[v+X+1]=s.y,R[v+X+2]=s.z,R[v+X+3]=0),m===!0&&(s.fromBufferAttribute(B,W),R[v+X+4]=s.x,R[v+X+5]=s.y,R[v+X+6]=s.z,R[v+X+7]=0),x===!0&&(s.fromBufferAttribute(q,W),R[v+X+8]=s.x,R[v+X+9]=s.y,R[v+X+10]=s.z,R[v+X+11]=q.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new Ke(E,C)},n.set(a,d),a.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function yv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var vv={[Ih]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Aa]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[Fh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function Mv(i,e,t,n,s,r){let o=new si(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Zt;u.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let h=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xe(u,h),f=new xr(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,M=null,w=[],E=!1;this.setSize=function(C,R){o.setSize(C,R),a!==null&&a.setSize(C,R),l!==null&&l.setSize(C,R);for(let _=0;_<w.length;_++){let T=w[_];T.setSize&&T.setSize(C,R)}},this.setEffects=function(C){w=C,E=w.length>0&&w[0].isRenderPass===!0;let R=o.width,_=o.height;w.length>0&&a===null&&(a=new si(R,_,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new si(R,_,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&w.some(H=>H.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new fs(R,_),r===!0&&(c.format=Ms,c.type=Er)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let H=0;H<w.length;H++){let O=w[H];O.setSize&&O.setSize(R,_),T&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(C,R){if(p||C.toneMapping===qi&&w.length===0)return!1;if(M=R,R!==null){let _=R.width,T=R.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return E===!1&&C.setRenderTarget(o),g=C.toneMapping,C.toneMapping=qi,!0},this.hasRenderPass=function(){return E},this.end=function(C,R){C.toneMapping=g,p=!0;let _=o,T=a;for(let H=0;H<w.length;H++){let O=w[H];O.enabled!==!1&&(O.render(C,T,_,R),O.needsSwap!==!1&&(_=T,T=T===a?l:a))}if(m!==C.outputColorSpace||x!==C.toneMapping){m=C.outputColorSpace,x=C.toneMapping,h.defines={},bt.getTransfer(m)===Ot&&(h.defines.SRGB_TRANSFER="");let H=vv[x];H&&(h.defines[H]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,C.setRenderTarget(M),C.render(d,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var zm=new _n,Vm=new fs(1,1),km=new ga(1),Gm=new ca,Wm=new Qc,Xm=new ma,ym=[],vm=[],Mm=new Float32Array(16),Em=new Float32Array(9),Sm=new Float32Array(4);function So(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ym[s];if(r===void 0&&(r=new Float32Array(s),ym[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function au(i,e){let t=vm[e];t===void 0&&(t=new Int32Array(e),vm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function Tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,n))return;Sm.set(n),i.uniformMatrix2fv(this.addr,!1,Sm),En(t,n)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,n))return;Em.set(n),i.uniformMatrix3fv(this.addr,!1,Em),En(t,n)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,n))return;Mm.set(n),i.uniformMatrix4fv(this.addr,!1,Mm),En(t,n)}}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function Dv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function cu(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cu(Vm):r=zm,t.setTexture2D(e||r,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wm,s)}function Hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cu(km):r=Xm,t.setTextureCube(e||r,s)}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gm,s)}function Vv(i){switch(i){case 5126:return Ev;case 35664:return Sv;case 35665:return bv;case 35666:return wv;case 35674:return Tv;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Pv;case 35668:case 35672:return Iv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return zv}}function kv(i,e){i.uniform1fv(this.addr,e)}function Gv(i,e){let t=So(e,this.size,2);i.uniform2fv(this.addr,t)}function Wv(i,e){let t=So(e,this.size,3);i.uniform3fv(this.addr,t)}function Xv(i,e){let t=So(e,this.size,4);i.uniform4fv(this.addr,t)}function qv(i,e){let t=So(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yv(i,e){let t=So(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jv(i,e){let t=So(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zv(i,e){i.uniform1iv(this.addr,e)}function Kv(i,e){i.uniform2iv(this.addr,e)}function Jv(i,e){i.uniform3iv(this.addr,e)}function $v(i,e){i.uniform4iv(this.addr,e)}function Qv(i,e){i.uniform1uiv(this.addr,e)}function eM(i,e){i.uniform2uiv(this.addr,e)}function tM(i,e){i.uniform3uiv(this.addr,e)}function nM(i,e){i.uniform4uiv(this.addr,e)}function iM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cu(Vm):o=zm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function sM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wm,r[o])}function rM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cu(km):o=Xm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function oM(i,e,t){let n=this.cache,s=e.length,r=au(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gm,r[o])}function aM(i){switch(i){case 5126:return kv;case 35664:return Gv;case 35665:return Wv;case 35666:return Xv;case 35674:return qv;case 35675:return Yv;case 35676:return jv;case 5124:case 35670:return Zv;case 35667:case 35671:return Kv;case 35668:case 35672:return Jv;case 35669:case 35673:return $v;case 5125:return Qv;case 36294:return eM;case 36295:return tM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return sM;case 35680:case 36300:case 36308:case 36293:return rM;case 36289:case 36303:case 36311:case 36292:return oM}}var od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vv(t.type)}},ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aM(t.type)}},cd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},sd=/(\w+)(\])?(\[|\.)?/g;function bm(i,e){i.seq.push(e),i.map[e.id]=e}function cM(i,e,t){let n=i.name,s=n.length;for(sd.lastIndex=0;;){let r=sd.exec(n),o=sd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bm(t,c===void 0?new od(a,i,e):new ad(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new cd(a),bm(t,h)),t=h}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);cM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function wm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var lM=37297,uM=0;function hM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Tm=new gt;function dM(i){bt._getMatrix(Tm,bt.workingColorSpace,i);let e=`mat3( ${Tm.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case oa:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Am(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+hM(i.getShaderSource(e),a)}else return r}function fM(i,e){let t=dM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pM={[Ih]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[Aa]:"ACESFilmic",[Uh]:"AgX",[Fh]:"Neutral",[Nh]:"Custom"};function mM(i,e){let t=pM[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new b;function gM(){bt.getLuminanceCoefficients(ru);let i=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function _M(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ba(i){return i!==""}function Rm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(i){return i.replace(vM,MM)}function MM(i,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ld(t)}var EM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(i){return i.replace(EM,SM)}function SM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Im(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var bM={[Ta]:"SHADOWMAP_TYPE_PCF",[po]:"SHADOWMAP_TYPE_VSM"};function wM(i){return bM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TM={[go]:"ENVMAP_MODE_REFRACTION"};function AM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":TM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var RM={[ml]:"ENVMAP_BLENDING_MULTIPLY",[qp]:"ENVMAP_BLENDING_MIX",[Yp]:"ENVMAP_BLENDING_ADD"};function CM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":RM[i.combine]||"ENVMAP_BLENDING_NONE"}function PM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=wM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=AM(t),h=CM(t),d=xM(t),f=_M(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ba).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ba).join(`
`),p.length>0&&(p+=`
`)):(x=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),p=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?St.tonemapping_pars_fragment:"",t.toneMapping!==qi?mM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,fM("linearToOutputTexel",t.outputColorSpace),gM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ba).join(`
`)),o=ld(o),o=Rm(o,t),o=Cm(o,t),a=ld(a),a=Rm(a,t),a=Cm(a,t),o=Pm(o),a=Pm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=g+x+o,w=g+p+a,E=wm(s,s.VERTEX_SHADER,M),C=wm(s,s.FRAGMENT_SHADER,w);s.attachShader(m,E),s.attachShader(m,C),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function R(O){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(E)||"",q=s.getShaderInfoLog(C)||"",v=V.trim(),W=B.trim(),X=q.trim(),P=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,C);else{let N=Am(s,E,"vertex"),I=Am(s,C,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+v+`
`+N+`
`+I)}else v!==""?$e("WebGLProgram: Program Info Log:",v):(W===""||X==="")&&(Z=!1);Z&&(O.diagnostics={runnable:P,programLog:v,vertexShader:{log:W,prefix:x},fragmentShader:{log:X,prefix:p}})}s.deleteShader(E),s.deleteShader(C),_=new Mo(s,m),T=yM(s,m)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(m,lM)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=C,this}var IM=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hd(e),t.set(e,n)),n}},hd=class{constructor(e){this.id=IM++,this.code=e,this.usedTimes=0}};function LM(i){return i===ks||i===La||i===Da}function DM(i,e,t,n,s,r){let o=new oo,a=new ud,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,T,H,O,V,B){let q=O.fog,v=V.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?O.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,P=e.get(_.envMap||W,X),Z=d[_.type],N=n.precision;_.precision!==null&&(N=n.getMaxPrecision(_.precision),N!==_.precision&&$e("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));let I=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,K=I!==void 0?I.length:0,ue=0;v.morphAttributes.position!==void 0&&(ue=1),v.morphAttributes.normal!==void 0&&(ue=2),v.morphAttributes.color!==void 0&&(ue=3);let he,j,de,_e;if(Z){let ae=Zi[Z];he=ae.vertexShader,j=ae.fragmentShader}else{he=_.vertexShader,j=_.fragmentShader;let ae=a.getVertexShaderStage(_),Ie=a.getFragmentShaderStage(_);a.update(_,ae,Ie),de=ae.id,_e=Ie.id}let oe=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),me=V.isInstancedMesh===!0,ve=V.isBatchedMesh===!0,be=!!_.map,Qe=!!_.matcap,Ye=!!P,De=Ye&&P.isPMREMTexture===!0,Ne=!!_.aoMap,ze=!!_.lightMap,ut=!!_.bumpMap&&_.wireframe===!1,fe=!!_.normalMap,vt=!!_.displacementMap,ht=!!_.emissiveMap,Ct=!!_.metalnessMap,Ft=!!_.roughnessMap,Dt=_.anisotropy>0,k=_.clearcoat>0,at=_.diffuseRoughness>0,yt=_.dispersion>0,st=_.retroreflectivity>0,Te=_.iridescence>0,Pt=_.sheen>0,je=_.transmission>0,Ze=Dt&&!!_.anisotropyMap,L=k&&!!_.clearcoatMap,S=k&&!!_.clearcoatNormalMap,J=k&&!!_.clearcoatRoughnessMap,Me=at&&!!_.diffuseRoughnessMap,ge=Te&&!!_.iridescenceMap,Pe=Te&&!!_.iridescenceThicknessMap,ye=Pt&&!!_.sheenColorMap,ee=Pt&&!!_.sheenRoughnessMap,se=!!_.specularMap,Ee=!!_.specularColorMap,U=!!_.specularIntensityMap,ce=je&&!!_.transmissionMap,ie=je&&!!_.thicknessMap,Se=!!_.gradientMap,Re=!!_.alphaMap,we=_.alphaTest>0,F=!!_.alphaHash,te=!!_.extensions,z=qi;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(z=i.toneMapping);let le=De?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ae={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:he,fragmentShader:j,defines:_.defines,customVertexShaderID:de,customFragmentShaderID:_e,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:ve,batchingColor:ve&&V._colorsTexture!==null,instancing:me,instancingColor:me&&V.instanceColor!==null,instancingMorph:me&&V.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:be,matcap:Qe,envMap:Ye,envMapMode:Ye&&P.mapping,envMapPMREM:De,envMapMaxLod:De?le.length-1:null,envMapSize:De?le[0].width:null,aoMap:Ne,lightMap:ze,bumpMap:ut,normalMap:fe,displacementMap:vt,emissiveMap:ht,normalMapObjectSpace:fe&&_.normalMapType===Qp,normalMapTangentSpace:fe&&_.normalMapType===Ua,packedNormalMap:fe&&_.normalMapType===Ua&&LM(_.normalMap.format),metalnessMap:Ct,roughnessMap:Ft,anisotropy:Dt,anisotropyMap:Ze,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:J,diffuseRoughness:at,diffuseRoughnessMap:Me,dispersion:yt,retroreflection:st,iridescence:Te,iridescenceMap:ge,iridescenceThicknessMap:Pe,sheen:Pt,sheenColorMap:ye,sheenRoughnessMap:ee,specularMap:se,specularColorMap:Ee,specularIntensityMap:U,transmission:je,transmissionMap:ce,thicknessMap:ie,gradientMap:Se,opaque:_.transparent===!1&&_.blending===mo&&_.alphaToCoverage===!1,alphaMap:Re,alphaTest:we,alphaHash:F,combine:_.combine,mapUv:be&&f(_.map.channel),aoMapUv:Ne&&f(_.aoMap.channel),lightMapUv:ze&&f(_.lightMap.channel),bumpMapUv:ut&&f(_.bumpMap.channel),normalMapUv:fe&&f(_.normalMap.channel),displacementMapUv:vt&&f(_.displacementMap.channel),emissiveMapUv:ht&&f(_.emissiveMap.channel),metalnessMapUv:Ct&&f(_.metalnessMap.channel),roughnessMapUv:Ft&&f(_.roughnessMap.channel),anisotropyMapUv:Ze&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(_.sheenRoughnessMap.channel),specularMapUv:se&&f(_.specularMap.channel),specularColorMapUv:Ee&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:ce&&f(_.transmissionMap.channel),thicknessMapUv:ie&&f(_.thicknessMap.channel),alphaMapUv:Re&&f(_.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(fe||Dt),vertexNormals:!!v.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!v.attributes.uv&&(be||Re),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||v.attributes.normal===void 0&&fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ue,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:B.filter(ae=>ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:z,decodeVideoTexture:be&&_.map.isVideoTexture===!0&&bt.getTransfer(_.map.colorSpace)===Ot,decodeVideoTextureEmissive:ht&&_.emissiveMap.isVideoTexture===!0&&bt.getTransfer(_.emissiveMap.colorSpace)===Ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kt,flipSided:_.side===vn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&_.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let H in _.defines)T.push(H),T.push(_.defines[H]);return _.isRawShaderMaterial===!1&&(p(T,_),g(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let T=d[_.type],H;if(T){let O=Zi[T];H=dm.clone(O.uniforms)}else H=_.uniforms;return H}function w(_,T){let H=u.get(T);return H!==void 0?++H.usedTimes:(H=new PM(i,T,_,s),c.push(H),u.set(T,H)),H}function E(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function C(_){a.remove(_)}function R(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:R}}function NM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function UM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Lm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,x,p,g){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=m,M.materialVariant=o(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=p,M.group=g),e++,M}function l(d,f,m,x,p,g,M){M.reversedDepth===!0&&(p=-p);let w=a(d,f,m,x,p,g);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(d,f,m,x,p,g){let M=a(d,f,m,x,p,g);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function u(d,f){t.length>1&&t.sort(d||UM),n.length>1&&n.sort(f||Lm),s.length>1&&s.sort(f||Lm)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function FM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Dm,i.set(n,[o])):s>=r.length?(o=new Dm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function OM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new b,color:new He};break;case"SpotLight":t={position:new b,direction:new b,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new b,halfWidth:new b,halfHeight:new b};break}return i[e.id]=t,t}}}function BM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var HM=0;function zM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function VM(i){let e=new OM,t=BM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new b);let s=new b,r=new tt,o=new tt;function a(c){let u=0,h=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,M=0,w=0,E=0,C=0,R=0,_=0,T=0,H=0,O=0;c.sort(zM);for(let B=0,q=c.length;B<q;B++){let v=c[B],W=v.color,X=v.intensity,P=v.distance,Z=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===ks?Z=v.shadow.map.texture:Z=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)u+=W.r*X,h+=W.g*X,d+=W.b*X;else if(v.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(v.sh.coefficients[N],X);O++}else if(v.isSunLight){let N=e.get(v);if(N.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let I=v.shadow,K=t.get(v);K.shadowIntensity=I.intensity,K.shadowBias=I.bias,K.shadowNormalBias=I.normalBias,K.shadowRadius=I.radius,K.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=Z;let ue=I.getViewportCount();for(let he=0;he<ue;he++)n.sunShadowMatrix[x+he]=I.getMatrix(he),n.sunShadowCascade[x+he]=I._cascadeData[he];x+=ue,m++}n.sun[f]=N,f++}else if(v.isDirectionalLight){let N=e.get(v);if(N.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let I=v.shadow,K=t.get(v);K.shadowIntensity=I.intensity,K.shadowBias=I.bias,K.shadowNormalBias=I.normalBias,K.shadowRadius=I.radius,K.shadowMapSize=I.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=v.shadow.matrix,C++}n.directional[p]=N,p++}else if(v.isSpotLight){let N=e.get(v);N.position.setFromMatrixPosition(v.matrixWorld),N.color.copy(W).multiplyScalar(X),N.distance=P,N.coneCos=Math.cos(v.angle),N.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),N.decay=v.decay,n.spot[M]=N;let I=v.shadow;if(v.map&&(n.spotLightMap[T]=v.map,T++,I.updateMatrices(v),v.castShadow&&H++),n.spotLightMatrix[M]=I.matrix,v.castShadow){let K=t.get(v);K.shadowIntensity=I.intensity,K.shadowBias=I.bias,K.shadowNormalBias=I.normalBias,K.shadowRadius=I.radius,K.shadowMapSize=I.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=Z,_++}M++}else if(v.isRectAreaLight){let N=e.get(v);N.color.copy(W).multiplyScalar(X),N.halfWidth.set(v.width*.5,0,0),N.halfHeight.set(0,v.height*.5,0),n.rectArea[w]=N,w++}else if(v.isPointLight){let N=e.get(v);if(N.color.copy(v.color).multiplyScalar(v.intensity),N.distance=v.distance,N.decay=v.decay,v.castShadow){let I=v.shadow,K=t.get(v);K.shadowIntensity=I.intensity,K.shadowBias=I.bias,K.shadowNormalBias=I.normalBias,K.shadowRadius=I.radius,K.shadowMapSize=I.mapSize,K.shadowCameraNear=I.camera.near,K.shadowCameraFar=I.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=v.shadow.matrix,R++}n.point[g]=N,g++}else if(v.isHemisphereLight){let N=e.get(v);N.skyColor.copy(v.color).multiplyScalar(X),N.groundColor.copy(v.groundColor).multiplyScalar(X),n.hemi[E]=N,E++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let V=n.hash;(V.sunLength!==f||V.directionalLength!==p||V.pointLength!==g||V.spotLength!==M||V.rectAreaLength!==w||V.hemiLength!==E||V.numSunShadows!==m||V.numDirectionalShadows!==C||V.numPointShadows!==R||V.numSpotShadows!==_||V.numSpotMaps!==T||V.numLightProbes!==O)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=w,n.point.length=g,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-H,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=H,n.numLightProbes=O,V.sunLength=f,V.directionalLength=p,V.pointLength=g,V.spotLength=M,V.rectAreaLength=w,V.hemiLength=E,V.numSunShadows=m,V.numDirectionalShadows=C,V.numPointShadows=R,V.numSpotShadows=_,V.numSpotMaps=T,V.numLightProbes=O,n.version=HM++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,p=0,g=u.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let E=c[M];if(E.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),h++}else if(E.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(E.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(E.isRectAreaLight){let C=n.rectArea[x];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Nm(i){let e=new VM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function kM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Nm(i),e.set(s,[a])):r>=o.length?(a=new Nm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var GM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WM=`uniform sampler2D shadow_pass;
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
}`,XM=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],qM=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],Um=new tt,Oa=new b,rd=new b;function YM(i,e,t){let n=new Bs,s=new Ke,r=new Ke,o=new Ht,a=new sl,l=new rl,c={},u=t.maxTextureSize,h={[Xi]:vn,[vn]:Xi,[Kt]:Kt},d=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:GM,fragmentShader:WM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Zt;m.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xe(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let g=this.type;this.render=function(R,_,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;this.type===Ap&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ta);let H=i.getRenderTarget(),O=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),B=i.state;B.setBlending(_r),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let q=g!==this.type;q&&_.traverse(function(v){v.material&&(Array.isArray(v.material)?v.material.forEach(W=>W.needsUpdate=!0):v.material.needsUpdate=!0)});for(let v=0,W=R.length;v<W;v++){let X=R[v],P=X.shadow;if(P===void 0){$e("WebGLShadowMap:",X,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let Z=P.getFrameExtents();s.multiply(Z),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,P.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=N,P.map===null||q===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===po){if(X.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new si(s.x,s.y,{format:ks,type:Ii,minFilter:xn,magFilter:xn,generateMipmaps:!1}),P.map.texture.name=X.name+".shadowMap",P.map.depthTexture=new fs(s.x,s.y,ai),P.map.depthTexture.name=X.name+".shadowMapDepth",P.map.depthTexture.format=us,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=dn,P.map.depthTexture.magFilter=dn}else X.isPointLight?(P.map=new Ha(s.x),P.map.depthTexture=new ga(s.x,Pi)):(P.map=new si(s.x,s.y),P.map.depthTexture=new fs(s.x,s.y,Pi)),P.map.depthTexture.name=X.name+".shadowMap",P.map.depthTexture.format=us,this.type===Ta?(P.map.depthTexture.compareFunction=N?qh:Xh,P.map.depthTexture.minFilter=xn,P.map.depthTexture.magFilter=xn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=dn,P.map.depthTexture.magFilter=dn);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let I=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();X.isPointLight!==!0&&P.updateMatrices(X,T);let K=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:T.layers;for(let ue=0;ue<I;ue++){let he=P.getCamera(ue);if(X.isPointLight){let j=P.camera,de=P.matrix,_e=X.distance||j.far;_e!==j.far&&(j.far=_e,j.updateProjectionMatrix()),Oa.setFromMatrixPosition(X.matrixWorld),j.position.copy(Oa),rd.copy(j.position),rd.add(XM[ue]),j.up.copy(qM[ue]),j.lookAt(rd),j.updateMatrixWorld(),de.makeTranslation(-Oa.x,-Oa.y,-Oa.z),Um.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Um,j.coordinateSystem,j.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(P.map),i.clear());let j=P.getViewport(ue);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(o)}n=P.getFrustum(ue),E(_,T,he,X,K,this.type)}P.isPointLightShadow!==!0&&this.type===po&&M(P,T),P.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(H,O,V)};function M(R,_){let T=e.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new si(s.x,s.y,{format:ks,type:Ii}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(_,null,T,d,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(_,null,T,f,x,null)}function w(R,_,T,H){let O=null,V=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(V!==void 0)O=V;else if(O=T.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=O.uuid,q=_.uuid,v=c[B];v===void 0&&(v={},c[B]=v);let W=v[q];W===void 0&&(W=O.clone(),v[q]=W,_.addEventListener("dispose",C)),O=W}if(O.visible=_.visible,O.wireframe=_.wireframe,H===po?O.side=_.shadowSide!==null?_.shadowSide:_.side:O.side=_.shadowSide!==null?_.shadowSide:h[_.side],O.alphaMap=_.alphaMap,O.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,O.map=_.map,O.clipShadows=_.clipShadows,O.clippingPlanes=_.clippingPlanes,O.clipIntersection=_.clipIntersection,O.displacementMap=_.displacementMap,O.displacementScale=_.displacementScale,O.displacementBias=_.displacementBias,O.wireframeLinewidth=_.wireframeLinewidth,O.linewidth=_.linewidth,T.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let B=i.properties.get(O);B.light=T}return O}function E(R,_,T,H,O,V){if(R.visible===!1)return;if(R.layers.test(O)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&V===po)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);let v=e.update(R),W=R.material;if(Array.isArray(W)){let X=v.groups;for(let P=0,Z=X.length;P<Z;P++){let N=X[P],I=W[N.materialIndex];if(I&&I.visible){let K=w(R,I,H,V);R.onBeforeShadow(i,R,_,T,v,K,N),i.renderBufferDirect(T,null,v,K,R,N),R.onAfterShadow(i,R,_,T,v,K,N)}}}else if(W.visible){let X=w(R,W,H,V);R.onBeforeShadow(i,R,_,T,v,X,null),i.renderBufferDirect(T,null,v,X,R,null),R.onAfterShadow(i,R,_,T,v,X,null)}}let q=R.children;for(let v=0,W=q.length;v<W;v++)E(q[v],_,T,H,O,V)}function C(R){R.target.removeEventListener("dispose",C);for(let T in c){let H=c[T],O=R.target.uuid;O in H&&(H[O].dispose(),delete H[O])}}}function jM(i,e){function t(){let U=!1,ce=new Ht,ie=null,Se=new Ht(0,0,0,0);return{setMask:function(Re){ie!==Re&&!U&&(i.colorMask(Re,Re,Re,Re),ie=Re)},setLocked:function(Re){U=Re},setClear:function(Re,we,F,te,z){z===!0&&(Re*=te,we*=te,F*=te),ce.set(Re,we,F,te),Se.equals(ce)===!1&&(i.clearColor(Re,we,F,te),Se.copy(ce))},reset:function(){U=!1,ie=null,Se.set(-1,0,0,0)}}}function n(){let U=!1,ce=!1,ie=null,Se=null,Re=null;return{setReversed:function(we){if(ce!==we){let F=e.get("EXT_clip_control");we?F.clipControlEXT(F.LOWER_LEFT_EXT,F.ZERO_TO_ONE_EXT):F.clipControlEXT(F.LOWER_LEFT_EXT,F.NEGATIVE_ONE_TO_ONE_EXT),ce=we;let te=Re;Re=null,this.setClear(te)}},getReversed:function(){return ce},setTest:function(we){we?pe(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(we){ie!==we&&!U&&(i.depthMask(we),ie=we)},setFunc:function(we){if(ce&&(we=lm[we]),Se!==we){switch(we){case Wc:i.depthFunc(i.NEVER);break;case Xc:i.depthFunc(i.ALWAYS);break;case qc:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case Yc:i.depthFunc(i.EQUAL);break;case jc:i.depthFunc(i.GEQUAL);break;case Zc:i.depthFunc(i.GREATER);break;case Kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=we}},setLocked:function(we){U=we},setClear:function(we){Re!==we&&(Re=we,ce&&(we=1-we),i.clearDepth(we))},reset:function(){U=!1,ie=null,Se=null,Re=null,ce=!1}}}function s(){let U=!1,ce=null,ie=null,Se=null,Re=null,we=null,F=null,te=null,z=null;return{setTest:function(le){U||(le?pe(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(le){ce!==le&&!U&&(i.stencilMask(le),ce=le)},setFunc:function(le,Ae,ae){(ie!==le||Se!==Ae||Re!==ae)&&(i.stencilFunc(le,Ae,ae),ie=le,Se=Ae,Re=ae)},setOp:function(le,Ae,ae){(we!==le||F!==Ae||te!==ae)&&(i.stencilOp(le,Ae,ae),we=le,F=Ae,te=ae)},setLocked:function(le){U=le},setClear:function(le){z!==le&&(i.clearStencil(le),z=le)},reset:function(){U=!1,ce=null,ie=null,Se=null,Re=null,we=null,F=null,te=null,z=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,M=null,w=null,E=null,C=null,R=null,_=null,T=new He(0,0,0),H=0,O=!1,V=null,B=null,q=null,v=null,W=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,Z=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(N)[1]),P=Z>=1):N.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),P=Z>=2);let I=null,K={},ue=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),j=new Ht().fromArray(ue),de=new Ht().fromArray(he);function _e(U,ce,ie,Se){let Re=new Uint8Array(4),we=i.createTexture();i.bindTexture(U,we),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let F=0;F<ie;F++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(ce+F,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return we}let oe={};oe[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(i.DEPTH_TEST),o.setFunc(Qr),ut(!1),fe(Th),pe(i.CULL_FACE),Ne(_r);function pe(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function me(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function ve(U,ce){return d[U]!==ce?(i.bindFramebuffer(U,ce),d[U]=ce,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ce),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function be(U,ce){let ie=m,Se=!1;if(U){ie=f.get(ce),ie===void 0&&(ie=[],f.set(ce,ie));let Re=U.textures;if(ie.length!==Re.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let we=0,F=Re.length;we<F;we++)ie[we]=i.COLOR_ATTACHMENT0+we;ie.length=Re.length,Se=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ie)}function Qe(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let Ye={[yr]:i.FUNC_ADD,[Cp]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};Ye[Ip]=i.MIN,Ye[Lp]=i.MAX;let De={[Dp]:i.ZERO,[Np]:i.ONE,[Up]:i.SRC_COLOR,[Ch]:i.SRC_ALPHA,[Vp]:i.SRC_ALPHA_SATURATE,[Hp]:i.DST_COLOR,[Op]:i.DST_ALPHA,[Fp]:i.ONE_MINUS_SRC_COLOR,[Ph]:i.ONE_MINUS_SRC_ALPHA,[zp]:i.ONE_MINUS_DST_COLOR,[Bp]:i.ONE_MINUS_DST_ALPHA,[kp]:i.CONSTANT_COLOR,[Gp]:i.ONE_MINUS_CONSTANT_COLOR,[Wp]:i.CONSTANT_ALPHA,[Xp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(U,ce,ie,Se,Re,we,F,te,z,le){if(U===_r){p===!0&&(me(i.BLEND),p=!1);return}if(p===!1&&(pe(i.BLEND),p=!0),U!==Rp){if(U!==g||le!==O){if((M!==yr||C!==yr)&&(i.blendEquation(i.FUNC_ADD),M=yr,C=yr),le)switch(U){case mo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",U);break}else switch(U){case mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",U);break}w=null,E=null,R=null,_=null,T.set(0,0,0),H=0,g=U,O=le}return}Re=Re||ce,we=we||ie,F=F||Se,(ce!==M||Re!==C)&&(i.blendEquationSeparate(Ye[ce],Ye[Re]),M=ce,C=Re),(ie!==w||Se!==E||we!==R||F!==_)&&(i.blendFuncSeparate(De[ie],De[Se],De[we],De[F]),w=ie,E=Se,R=we,_=F),(te.equals(T)===!1||z!==H)&&(i.blendColor(te.r,te.g,te.b,z),T.copy(te),H=z),g=U,O=!1}function ze(U,ce){U.side===Kt?me(i.CULL_FACE):pe(i.CULL_FACE);let ie=U.side===vn;ce&&(ie=!ie),ut(ie),U.blending===mo&&U.transparent===!1?Ne(_r):Ne(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Se=U.stencilWrite;a.setTest(Se),Se&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ht(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(U){V!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),V=U)}function fe(U){U!==wp?(pe(i.CULL_FACE),U!==B&&(U===Th?i.cullFace(i.BACK):U===Tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),B=U}function vt(U){U!==q&&(P&&i.lineWidth(U),q=U)}function ht(U,ce,ie){U?(pe(i.POLYGON_OFFSET_FILL),(v!==ce||W!==ie)&&(v=ce,W=ie,o.getReversed()&&(ce=-ce,ie=-ie),i.polygonOffset(ce,ie))):me(i.POLYGON_OFFSET_FILL)}function Ct(U){U?pe(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function Ft(U){U===void 0&&(U=i.TEXTURE0+X-1),I!==U&&(i.activeTexture(U),I=U)}function Dt(U,ce,ie){ie===void 0&&(I===null?ie=i.TEXTURE0+X-1:ie=I);let Se=K[ie];Se===void 0&&(Se={type:void 0,texture:void 0},K[ie]=Se),(Se.type!==U||Se.texture!==ce)&&(I!==ie&&(i.activeTexture(ie),I=ie),i.bindTexture(U,ce||oe[U]),Se.type=U,Se.texture=ce)}function k(){let U=K[I];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function st(){try{i.texSubImage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function Te(){try{i.texSubImage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function Ze(){try{i.texStorage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function L(){try{i.texStorage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function S(){try{i.texImage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function J(){try{i.texImage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function Me(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function ge(U,ce){h[U]!==ce&&(i.pixelStorei(U,ce),h[U]=ce)}function Pe(U){j.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function ye(U){de.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),de.copy(U))}function ee(U,ce){let ie=c.get(ce);ie===void 0&&(ie=new WeakMap,c.set(ce,ie));let Se=ie.get(U);Se===void 0&&(Se=i.getUniformBlockIndex(ce,U.name),i.uniformBlockBinding(ce,Se,Se),ie.set(U,Se))}function se(U,ce,ie){let Re=c.get(ce).get(U);l[Re]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Re,ie),l[Re]=ie)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},I=null,K={},d={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,M=null,w=null,E=null,C=null,R=null,_=null,T=new He(0,0,0),H=0,O=!1,V=null,B=null,q=null,v=null,W=null,j.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:me,bindFramebuffer:ve,drawBuffers:be,useProgram:Qe,setBlending:Ne,setMaterial:ze,setFlipSided:ut,setCullFace:fe,setLineWidth:vt,setPolygonOffset:ht,setScissorTest:Ct,activeTexture:Ft,bindTexture:Dt,unbindTexture:k,compressedTexImage2D:at,compressedTexImage3D:yt,texImage2D:S,texImage3D:J,pixelStorei:ge,getParameter:Me,updateUBOMapping:ee,uniformBlockBinding:se,texStorage2D:Ze,texStorage3D:L,texSubImage2D:st,texSubImage3D:Te,compressedTexSubImage2D:Pt,compressedTexSubImage3D:je,scissor:Pe,viewport:ye,reset:Ee}}function ZM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(L=>m.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return p?new OffscreenCanvas(L,S):no("canvas")}function M(L,S,J){let Me=1,ge=Ze(L);if((ge.width>J||ge.height>J)&&(Me=J/Math.max(ge.width,ge.height)),Me<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Pe=Math.floor(Me*ge.width),ye=Math.floor(Me*ge.height);d===void 0&&(d=g(Pe,ye));let ee=S?g(Pe,ye):d;return ee.width=Pe,ee.height=ye,ee.getContext("2d").drawImage(L,0,0,Pe,ye),$e("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Pe+"x"+ye+")."),ee}else return"data"in L&&$e("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),L;return L}function w(L){return L.generateMipmaps}function E(L){i.generateMipmap(L)}function C(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(L,S,J,Me,ge,Pe=!1){if(L!==null){if(i[L]!==void 0)return i[L];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ye;Me&&(ye=e.get("EXT_texture_norm16"),ye||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=S;if(S===i.RED&&(J===i.FLOAT&&(ee=i.R32F),J===i.HALF_FLOAT&&(ee=i.R16F),J===i.UNSIGNED_BYTE&&(ee=i.R8),J===i.UNSIGNED_SHORT&&ye&&(ee=ye.R16_EXT),J===i.SHORT&&ye&&(ee=ye.R16_SNORM_EXT)),S===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ee=i.R8UI),J===i.UNSIGNED_SHORT&&(ee=i.R16UI),J===i.UNSIGNED_INT&&(ee=i.R32UI),J===i.BYTE&&(ee=i.R8I),J===i.SHORT&&(ee=i.R16I),J===i.INT&&(ee=i.R32I)),S===i.RG&&(J===i.FLOAT&&(ee=i.RG32F),J===i.HALF_FLOAT&&(ee=i.RG16F),J===i.UNSIGNED_BYTE&&(ee=i.RG8),J===i.UNSIGNED_SHORT&&ye&&(ee=ye.RG16_EXT),J===i.SHORT&&ye&&(ee=ye.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ee=i.RG8UI),J===i.UNSIGNED_SHORT&&(ee=i.RG16UI),J===i.UNSIGNED_INT&&(ee=i.RG32UI),J===i.BYTE&&(ee=i.RG8I),J===i.SHORT&&(ee=i.RG16I),J===i.INT&&(ee=i.RG32I)),S===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),J===i.UNSIGNED_INT&&(ee=i.RGB32UI),J===i.BYTE&&(ee=i.RGB8I),J===i.SHORT&&(ee=i.RGB16I),J===i.INT&&(ee=i.RGB32I)),S===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),J===i.UNSIGNED_INT&&(ee=i.RGBA32UI),J===i.BYTE&&(ee=i.RGBA8I),J===i.SHORT&&(ee=i.RGBA16I),J===i.INT&&(ee=i.RGBA32I)),S===i.RGB&&(J===i.UNSIGNED_SHORT&&ye&&(ee=ye.RGB16_EXT),J===i.SHORT&&ye&&(ee=ye.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),S===i.RGBA){let se=Pe?oa:bt.getTransfer(ge);J===i.FLOAT&&(ee=i.RGBA32F),J===i.HALF_FLOAT&&(ee=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ee=se===Ot?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&ye&&(ee=ye.RGBA16_EXT),J===i.SHORT&&ye&&(ee=ye.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(L,S){let J;return L?S===null||S===Pi||S===Er?J=i.DEPTH24_STENCIL8:S===ai?J=i.DEPTH32F_STENCIL8:S===_o&&(J=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Pi||S===Er?J=i.DEPTH_COMPONENT24:S===ai?J=i.DEPTH_COMPONENT32F:S===_o&&(J=i.DEPTH_COMPONENT16),J}function T(L,S){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==dn&&L.minFilter!==xn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function H(L){let S=new WeakRef(L);n.get(L).__ref=S,m.add(S),x.register(L,S,S)}function O(L){let S=n.get(L).__ref;S!==void 0&&(m.delete(S),x.unregister(S))}function V(L){q(L.target)}function B(L){v(L.target)}function q(L){L.removeEventListener("dispose",V),O(L),X(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function v(L){L.removeEventListener("dispose",B),O(L),Z(L)}function W(){for(let L of m){let S=L.deref();S!==void 0&&(S.isRenderTarget===!0?v(S):q(S))}m.clear(),h.clear()}function X(L){let S=n.get(L);if(S.__webglInit===void 0)return;let J=L.source,Me=f.get(J);if(Me){let ge=Me[S.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&P(L),Object.keys(Me).length===0&&f.delete(J)}n.remove(L)}function P(L){let S=n.get(L);i.deleteTexture(S.__webglTexture);let J=L.source,Me=f.get(J);delete Me[S.__cacheKey],o.memory.textures--}function Z(L){let S=n.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();let J=L.depthTexture;if(J&&J.renderTarget===L&&q(J),L.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(S.__webglFramebuffer[ge]))for(let Pe=0;Pe<S.__webglFramebuffer[ge].length;Pe++)i.deleteFramebuffer(S.__webglFramebuffer[ge][Pe]);else i.deleteFramebuffer(S.__webglFramebuffer[ge]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ge])}else{if(Array.isArray(S.__webglFramebuffer))for(let ge=0;ge<S.__webglFramebuffer.length;ge++)i.deleteFramebuffer(S.__webglFramebuffer[ge]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ge=0;ge<S.__webglColorRenderbuffer.length;ge++)S.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ge]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Me=L.textures;for(let ge=0,Pe=Me.length;ge<Pe;ge++){let ye=n.get(Me[ge]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),o.memory.textures--),n.remove(Me[ge])}n.remove(L)}let N=0;function I(){N=0}function K(){return N}function ue(L){N=L}function he(){let L=N;return L>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,L}function j(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function de(L,S){let J=n.get(L);if(L.isVideoTexture&&Pt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let Me=L.image;if(Me===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(J,L,S);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+S)}function _e(L,S){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){ze(J,L,S);return}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+S)}function oe(L,S){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){ze(J,L,S);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+S)}function pe(L,S){let J=n.get(L);if(L.version>0&&J.__version!==L.version){ut(J,L,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+S)}let me={[pi]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},ve={[dn]:i.NEAREST,[_l]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},be={[tm]:i.NEVER,[Yh]:i.ALWAYS,[nm]:i.LESS,[Xh]:i.LEQUAL,[im]:i.EQUAL,[qh]:i.GEQUAL,[sm]:i.GREATER,[rm]:i.NOTEQUAL};function Qe(L,S){if(S.type===ai&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===xn||S.magFilter===xo||S.magFilter===Mr||S.magFilter===Jn||S.minFilter===xn||S.minFilter===xo||S.minFilter===Mr||S.minFilter===Jn)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,me[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,me[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,me[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ve[S.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ve[S.minFilter]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===dn||S.minFilter!==Mr&&S.minFilter!==Jn||S.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ye(L,S){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",V),H(S));let Me=S.source,ge=f.get(Me);ge===void 0&&(ge={},f.set(Me,ge));let Pe=j(S);if(Pe!==L.__cacheKey){ge[Pe]===void 0&&(ge[Pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ge[Pe].usedTimes++;let ye=ge[L.__cacheKey];ye!==void 0&&(ge[L.__cacheKey].usedTimes--,ye.usedTimes===0&&P(S)),L.__cacheKey=Pe,L.__webglTexture=ge[Pe].texture}return J}function De(L,S,J){return Math.floor(Math.floor(L/J)/S)}function Ne(L,S,J,Me){let Pe=L.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,J,Me,S.data);else{Pe.sort((U,ce)=>U.start-ce.start);let ye=0;for(let U=1;U<Pe.length;U++){let ce=Pe[ye],ie=Pe[U],Se=ce.start+ce.count,Re=De(ie.start,S.width,4),we=De(ce.start,S.width,4);ie.start<=Se+1&&Re===we&&De(ie.start+ie.count-1,S.width,4)===Re?ce.count=Math.max(ce.count,ie.start+ie.count-ce.start):(++ye,Pe[ye]=ie)}Pe.length=ye+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let U=0,ce=Pe.length;U<ce;U++){let ie=Pe[U],Se=Math.floor(ie.start/4),Re=Math.ceil(ie.count/4),we=Se%S.width,F=Math.floor(Se/S.width),te=Re,z=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,we,F,te,z,J,Me,S.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function ze(L,S,J){let Me=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Me=i.TEXTURE_3D);let ge=Ye(L,S),Pe=S.source;t.bindTexture(Me,L.__webglTexture,i.TEXTURE0+J);let ye=n.get(Pe);if(Pe.version!==ye.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let z=bt.getPrimaries(bt.workingColorSpace),le=S.colorSpace===Es?null:bt.getPrimaries(S.colorSpace),Ae=S.colorSpace===Es||z===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let se=M(S.image,!1,s.maxTextureSize);se=je(S,se);let Ee=r.convert(S.format,S.colorSpace),U=r.convert(S.type),ce=R(S.internalFormat,Ee,U,S.normalized,S.colorSpace,S.isVideoTexture);Qe(Me,S);let ie,Se=S.mipmaps,Re=S.isVideoTexture!==!0,we=ye.__version===void 0||ge===!0,F=Pe.dataReady,te=T(S,se);if(S.isDepthTexture)ce=_(S.format===Ms,S.type),we&&(Re?t.texStorage2D(i.TEXTURE_2D,1,ce,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ce,se.width,se.height,0,Ee,U,null));else if(S.isDataTexture)if(Se.length>0){Re&&we&&t.texStorage2D(i.TEXTURE_2D,te,ce,Se[0].width,Se[0].height);for(let z=0,le=Se.length;z<le;z++)ie=Se[z],Re?F&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,ie.width,ie.height,Ee,U,ie.data):t.texImage2D(i.TEXTURE_2D,z,ce,ie.width,ie.height,0,Ee,U,ie.data);S.generateMipmaps=!1}else Re?(we&&t.texStorage2D(i.TEXTURE_2D,te,ce,se.width,se.height),F&&Ne(S,se,Ee,U)):t.texImage2D(i.TEXTURE_2D,0,ce,se.width,se.height,0,Ee,U,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Re&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,ce,Se[0].width,Se[0].height,se.depth);for(let z=0,le=Se.length;z<le;z++)if(ie=Se[z],S.format!==mi)if(Ee!==null)if(Re){if(F)if(S.layerUpdates.size>0){let Ae=id(ie.width,ie.height,S.format,S.type);for(let ae of S.layerUpdates){let Ie=ie.data.subarray(ae*Ae/ie.data.BYTES_PER_ELEMENT,(ae+1)*Ae/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,ae,ie.width,ie.height,1,Ee,Ie)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,ie.width,ie.height,se.depth,Ee,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,ce,ie.width,ie.height,se.depth,0,ie.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,ie.width,ie.height,se.depth,Ee,U,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,z,ce,ie.width,ie.height,se.depth,0,Ee,U,ie.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Re&&we&&t.texStorage2D(i.TEXTURE_2D,te,ce,Se[0].width,Se[0].height);for(let z=0,le=Se.length;z<le;z++)ie=Se[z],S.format!==mi?Ee!==null?Re?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,ie.width,ie.height,Ee,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,z,ce,ie.width,ie.height,0,ie.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?F&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,ie.width,ie.height,Ee,U,ie.data):t.texImage2D(i.TEXTURE_2D,z,ce,ie.width,ie.height,0,Ee,U,ie.data)}else if(S.isDataArrayTexture)if(Re){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,ce,se.width,se.height,se.depth),F)if(S.layerUpdates.size>0){let z=id(se.width,se.height,S.format,S.type);for(let le of S.layerUpdates){let Ae=se.data.subarray(le*z/se.data.BYTES_PER_ELEMENT,(le+1)*z/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,se.width,se.height,1,Ee,U,Ae)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ee,U,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,se.width,se.height,se.depth,0,Ee,U,se.data);else if(S.isData3DTexture)Re?(we&&t.texStorage3D(i.TEXTURE_3D,te,ce,se.width,se.height,se.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ee,U,se.data)):t.texImage3D(i.TEXTURE_3D,0,ce,se.width,se.height,se.depth,0,Ee,U,se.data);else if(S.isFramebufferTexture){if(we)if(Re)t.texStorage2D(i.TEXTURE_2D,te,ce,se.width,se.height);else{let z=se.width,le=se.height;for(let Ae=0;Ae<te;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,ce,z,le,0,Ee,U,null),z>>=1,le>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let z=i.canvas;if(z.hasAttribute("layoutsubtree")||z.setAttribute("layoutsubtree","true"),se.parentNode!==z){z.appendChild(se),h.add(S),z.onpaint=le=>{let Ae=le.changedElements;for(let ae of h)Ae.includes(ae.image)&&(ae.needsUpdate=!0)},z.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let Ae=i.RGBA,ae=i.RGBA,Ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ae,ae,Ie,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Re&&we){let z=Ze(Se[0]);t.texStorage2D(i.TEXTURE_2D,te,ce,z.width,z.height)}for(let z=0,le=Se.length;z<le;z++)ie=Se[z],Re?F&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,Ee,U,ie):t.texImage2D(i.TEXTURE_2D,z,ce,Ee,U,ie);S.generateMipmaps=!1}else if(Re){if(we){let z=Ze(se);t.texStorage2D(i.TEXTURE_2D,te,ce,z.width,z.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,U,se)}else t.texImage2D(i.TEXTURE_2D,0,ce,Ee,U,se);w(S)&&S.mipmapsAutoUpdate===!0&&E(Me),ye.__version=Pe.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ut(L,S,J){if(S.image.length!==6)return;let Me=Ye(L,S),ge=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+J);let Pe=n.get(ge);if(ge.version!==Pe.__version||Me===!0){t.activeTexture(i.TEXTURE0+J);let ye=bt.getPrimaries(bt.workingColorSpace),ee=S.colorSpace===Es?null:bt.getPrimaries(S.colorSpace),se=S.colorSpace===Es||ye===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ee=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,ce=[];for(let ae=0;ae<6;ae++)!Ee&&!U?ce[ae]=M(S.image[ae],!0,s.maxCubemapSize):ce[ae]=U?S.image[ae].image:S.image[ae],ce[ae]=je(S,ce[ae]);let ie=ce[0],Se=r.convert(S.format,S.colorSpace),Re=r.convert(S.type),we=R(S.internalFormat,Se,Re,S.normalized,S.colorSpace),F=S.isVideoTexture!==!0,te=Pe.__version===void 0||Me===!0,z=ge.dataReady,le=T(S,ie);Qe(i.TEXTURE_CUBE_MAP,S);let Ae;if(S.isDepthTexture){if(we=_(S.format===Ms,S.type),te)if(F)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,ie.width,ie.height);else for(let ae=0;ae<6;ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,we,ie.width,ie.height,0,Se,Re,null)}else if(Ee){F&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,we,ie.width,ie.height);for(let ae=0;ae<6;ae++){Ae=ce[ae].mipmaps;for(let Ie=0;Ie<Ae.length;Ie++){let xt=Ae[Ie];S.format!==mi?Se!==null?F?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,0,0,xt.width,xt.height,Se,xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,we,xt.width,xt.height,0,xt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,0,0,xt.width,xt.height,Se,Re,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,we,xt.width,xt.height,0,Se,Re,xt.data)}}}else{if(Ae=S.mipmaps,F&&te){Ae.length>0&&le++;let ae=Ze(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,we,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(U){F?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ce[ae].width,ce[ae].height,Se,Re,ce[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,we,ce[ae].width,ce[ae].height,0,Se,Re,ce[ae].data);for(let Ie=0;Ie<Ae.length;Ie++){let mn=Ae[Ie].image[ae].image;F?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,0,0,mn.width,mn.height,Se,Re,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,we,mn.width,mn.height,0,Se,Re,mn.data)}}else{F?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Se,Re,ce[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,we,Se,Re,ce[ae]);for(let Ie=0;Ie<Ae.length;Ie++){let xt=Ae[Ie];F?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,0,0,Se,Re,xt.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,we,Se,Re,xt.image[ae])}}}w(S)&&S.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Pe.__version=ge.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function fe(L,S,J,Me,ge,Pe){let ye=r.convert(J.format,J.colorSpace),ee=r.convert(J.type),se=R(J.internalFormat,ye,ee,J.normalized,J.colorSpace),Ee=n.get(S),U=n.get(J);if(U.__renderTarget=S,!Ee.__hasExternalTextures){let ce=Math.max(1,S.width>>Pe),ie=Math.max(1,S.height>>Pe);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,Pe,se,ce,ie,S.depth,0,ye,ee,null):t.texImage2D(ge,Pe,se,ce,ie,0,ye,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ge,U.__webglTexture,0,st(S)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,ge,U.__webglTexture,Pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(L,S,J){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){let Me=S.depthTexture,ge=Me&&Me.isDepthTexture?Me.type:null,Pe=_(S.stencilBuffer,ge),ye=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(S),Pe,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(S),Pe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,L)}else{let Me=S.textures;for(let ge=0;ge<Me.length;ge++){let Pe=Me[ge],ye=r.convert(Pe.format,Pe.colorSpace),ee=r.convert(Pe.type),se=R(Pe.internalFormat,ye,ee,Pe.normalized,Pe.colorSpace);Te(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(S),se,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(S),se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,se,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(L,S,J){let Me=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(S.depthTexture);ge.__renderTarget=S;let Pe=Me?S.depthTexture.image[0]:S.depthTexture.image;(!ge.__webglTexture||Pe.width!==S.width||Pe.height!==S.height)&&(Pe.width=S.width,Pe.height=S.height,S.depthTexture.needsUpdate=!0),Me?pe(S.depthTexture,0):de(S.depthTexture,0);let ye=ge.__webglTexture,ee=st(S),se=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Ee=S.depthTexture.format===Ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===us)Te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,se,ye,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,se,ye,0);else if(S.depthTexture.format===Ms)Te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,se,ye,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,se,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(L){let S=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let Me=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Me){let ge=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Me.removeEventListener("dispose",ge)};Me.addEventListener("dispose",ge),S.__depthDisposeCallback=ge}S.__boundDepthTexture=Me}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(J)for(let Me=0;Me<6;Me++)ht(S.__webglFramebuffer[Me],L,Me);else L.texture.mipmaps.length>0?ht(S.__webglFramebuffer[0],L,0):ht(S.__webglFramebuffer,L,0);else if(J){S.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Me]),S.__webglDepthbuffer[Me]===void 0)S.__webglDepthbuffer[Me]=i.createRenderbuffer(),vt(S.__webglDepthbuffer[Me],L,!1);else{let ge=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=S.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Pe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),vt(S.__webglDepthbuffer,L,!1);else{let ge=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(L,S,J){let Me=n.get(L);S!==void 0&&fe(Me.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ct(L)}function Dt(L){let S=L.texture,J=n.get(L),Me=n.get(S);L.addEventListener("dispose",B),H(L);let ge=L.textures,Pe=L.isWebGLCubeRenderTarget===!0,ye=ge.length>1;if(ye||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=S.version,o.memory.textures++),Pe){J.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0){J.__webglFramebuffer[ee]=[];for(let se=0;se<S.mipmaps.length;se++)J.__webglFramebuffer[ee][se]=i.createFramebuffer()}else J.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(S.mipmaps.length>0){J.__webglFramebuffer=[];for(let ee=0;ee<S.mipmaps.length;ee++)J.__webglFramebuffer[ee]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(ye)for(let ee=0,se=ge.length;ee<se;ee++){let Ee=n.get(ge[ee]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Te(L)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ee=0;ee<ge.length;ee++){let se=ge[ee];J.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ee]);let Ee=r.convert(se.format,se.colorSpace),U=r.convert(se.type),ce=R(se.internalFormat,Ee,U,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),ie=st(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ce,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,J.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,S);for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)fe(J.__webglFramebuffer[ee][se],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,se);else fe(J.__webglFramebuffer[ee],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);w(S)?E(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ee=0,se=ge.length;ee<se;ee++){let Ee=ge[ee],U=n.get(Ee),ce=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,U.__webglTexture),Qe(ce,Ee),fe(J.__webglFramebuffer,L,Ee,i.COLOR_ATTACHMENT0+ee,ce,0),w(Ee)&&E(ce)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,Me.__webglTexture),Qe(ee,S),S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)fe(J.__webglFramebuffer[se],L,S,i.COLOR_ATTACHMENT0,ee,se);else fe(J.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,ee,0);w(S)?E(ee):S.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ct(L)}function k(L){let S=L.textures;for(let J=0,Me=S.length;J<Me;J++){let ge=S[J];if(w(ge)&&ge.mipmapsAutoUpdate===!0){let Pe=C(L),ye=n.get(ge).__webglTexture;t.bindTexture(Pe,ye),E(Pe),t.unbindTexture()}}}let at=[];function yt(L){if(L.samples>0){if(Te(L)===!1){let S=L.textures,J=L.width,Me=L.height,ge=i.COLOR_BUFFER_BIT,Pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(L),ee=S.length>1;if(ee)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ee]);let U=n.get(S[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,J,Me,0,0,J,Me,ge,i.NEAREST),l===!0&&(at.length=0,at.push(i.COLOR_ATTACHMENT0+Ee),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&at.push(Pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ee]);let U=n.get(S[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function st(L){return Math.min(s.maxSamples,L.samples)}function Te(L){let S=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pt(L){let S=o.render.frame;u.get(L)!==S&&(u.set(L,S),L.update())}function je(L,S){let J=L.colorSpace,Me=L.format,ge=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==qn&&J!==Es&&(bt.getTransfer(J)===Ot?(Me!==mi||ge!==$n)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",J)),S}function Ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=I,this.getTextureUnits=K,this.setTextureUnits=ue,this.setTexture2D=de,this.setTexture2DArray=_e,this.setTexture3D=oe,this.setTextureCube=pe,this.rebindTextures=Ft,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Te,this.dispose=W}function KM(i,e){function t(n,s=Es){let r,o=bt.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===Hh)return i.SHORT;if(n===_o)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===mi)return i.RGBA;if(n===us)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===ks)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Ra||n===Ca||n===Pa||n===Ia)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===La||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===La)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===Hl||n===zl||n===Vl||n===kl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===jl||n===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===Jl||n===$l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===eu||n===Da||n===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var JM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$M=`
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

}`,dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ki({vertexShader:JM,fragmentShader:$M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fd=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new dd,g={},M=t.getContextAttributes(),w=null,E=null,C=[],R=[],_=new Ke,T=null,H=null,O=new gn;O.viewport=new Ht;let V=new gn;V.viewport=new Ht;let B=[O,V],q=new dl,v=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let de=C[j];return de===void 0&&(de=new ao,C[j]=de),de.getTargetRaySpace()},this.getControllerGrip=function(j){let de=C[j];return de===void 0&&(de=new ao,C[j]=de),de.getGripSpace()},this.getHand=function(j){let de=C[j];return de===void 0&&(de=new ao,C[j]=de),de.getHandSpace()};function X(j){let de=R.indexOf(j.inputSource);if(de===-1)return;let _e=C[de];_e!==void 0&&(_e.update(j.inputSource,j.frame,c||o),_e.dispatchEvent({type:j.type,data:j.inputSource}))}function P(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<C.length;j++){let de=R[j];de!==null&&(R[j]=null,C[j].disconnect(de))}v=null,W=null,p.reset();for(let j in g)delete g[j];if(e.setRenderTarget(w),f=null,d=null,h=null,s=null,E=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),H!==null){let j=H.camera;j.fov=H.fov,j.zoom=H.zoom,j.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",P),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,oe=null,pe=null;M.depth&&(pe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?Ms:us,oe=M.stencil?Er:Pi);let me={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(me),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new si(d.textureWidth,d.textureHeight,{format:mi,type:$n,depthTexture:new fs(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new si(f.framebufferWidth,f.framebufferHeight,{format:mi,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(j){for(let de=0;de<j.removed.length;de++){let _e=j.removed[de],oe=R.indexOf(_e);oe>=0&&(R[oe]=null,C[oe].disconnect(_e))}for(let de=0;de<j.added.length;de++){let _e=j.added[de],oe=R.indexOf(_e);if(oe===-1){for(let me=0;me<C.length;me++)if(me>=R.length){R.push(_e),oe=me;break}else if(R[me]===null){R[me]=_e,oe=me;break}if(oe===-1)break}let pe=C[oe];pe&&pe.connect(_e)}}function N(j,de){de===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(de.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let de=j.near,_e=j.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(_e=p.depthFar)),q.near=V.near=O.near=de,q.far=V.far=O.far=_e,(v!==q.near||W!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),v=q.near,W=q.far),q.layers.mask=j.layers.mask|6,O.layers.mask=q.layers.mask&-5,V.layers.mask=q.layers.mask&-3;let oe=j.parent,pe=q.cameras;N(q,oe);for(let me=0;me<pe.length;me++)N(pe[me],oe);q.projectionMatrix.copy(O.projectionMatrix),q.projectionMatrixInverse.copy(O.projectionMatrixInverse),H===null&&j.isPerspectiveCamera&&(H={camera:j,fov:j.fov,zoom:j.zoom}),I(j,q,oe)};function I(j,de,_e){_e===null?j.matrix.copy(de.matrixWorld):(j.matrix.copy(_e.matrixWorld),j.matrix.invert(),j.matrix.multiply(de.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(de.projectionMatrix),j.projectionMatrixInverse.copy(de.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=lr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(j){return g[j]};let K=null;function ue(j,de){if(u=de.getViewerPose(c||o),m=de,u!==null){let _e=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let oe=!1;_e.length!==q.cameras.length&&(q.cameras.length=0,oe=!0);for(let be=0;be<_e.length;be++){let Qe=_e[be],Ye=null;if(f!==null)Ye=f.getViewport(Qe);else{let Ne=h.getViewSubImage(d,Qe);Ye=Ne.viewport,be===0&&(e.setRenderTargetTextures(E,Ne.colorTexture,Ne.depthStencilTexture),e.setRenderTarget(E))}let De=B[be];De===void 0&&(De=new gn,De.layers.enable(be),De.viewport=new Ht,B[be]=De),De.matrix.fromArray(Qe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Qe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),be===0&&(q.matrix.copy(De.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),oe===!0&&q.cameras.push(De)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let be=h.getDepthInformation(_e[0]);be&&be.isValid&&be.texture&&p.init(be,s.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let be=0;be<_e.length;be++){let Qe=_e[be].camera;if(Qe){let Ye=g[Qe];Ye||(Ye=new xa,g[Qe]=Ye);let De=h.getCameraImage(Qe);Ye.sourceTexture=De}}}}for(let _e=0;_e<C.length;_e++){let oe=R[_e],pe=C[_e];oe!==null&&pe!==void 0&&pe.update(oe,de,c||o)}K&&K(j,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),m=null}let he=new Fm;he.setAnimationLoop(ue),this.setAnimationLoop=function(j){K=j},this.dispose=function(){}}},QM=new tt,qm=new gt;qm.set(-1,0,0,0,1,0,0,0,1);function eE(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,ed(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,w,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,E)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,M,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===vn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===vn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=e.get(g),w=M.envMap,E=M.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(QM.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(qm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=w*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,M){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let M=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tE(i,e,t,n){let s={},r={};function o(M,w){let E=w.program;n.uniformBlockBinding(M,E,s[M.id])}function a(M,w){let E=s[M.id];E===void 0&&(m(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",p));let C=w.program;n.updateUBOMapping(M,C);let R=e.render.frame;r[M.id]!==R&&(c(M),r[M.id]=R)}function l(M){let w=i.createBuffer(),E=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],E=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,_=E.length;R<_;R++){let T=E[R];if(Array.isArray(T))for(let H=0,O=T.length;H<O;H++)u(T[H],R,H,C);else u(T,R,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,w,E,C){if(d(M,w,E,C)===!0){let R=M.__offset,_=M.value;if(Array.isArray(_)){let T=0;for(let H=0;H<_.length;H++){let O=_[H],V=x(O,!0);h(O,M.__data,T),T+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,M.__data)}}function h(M,w,E){typeof M=="number"||typeof M=="boolean"?w[E]=M:M.isMatrix3?(w[E]=M.elements[0],w[E+1]=M.elements[1],w[E+2]=M.elements[2],w[E+3]=0,w[E+4]=M.elements[3],w[E+5]=M.elements[4],w[E+6]=M.elements[5],w[E+7]=0,w[E+8]=M.elements[6],w[E+9]=M.elements[7],w[E+10]=M.elements[8],w[E+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-E),E):M.toArray(w,E)}function d(M,w,E,C){let R=M.value,_=w+"_"+E;if(Array.isArray(R)){C[_]===void 0&&(C[_]=[]);let T=C[_],H=!1;for(let O=0;O<R.length;O++)f(R[O],T,O)===!0&&(H=!0);return H}return f(R,C,_)}function f(M,w,E){if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:ArrayBuffer.isView(M)?w[E]=M.slice():w[E]=M.clone(),!0;{let C=w[E];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return w[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function m(M){let w=M.uniforms,E=0,C=16;for(let _=0,T=w.length;_<T;_++){let H=Array.isArray(w[_])?w[_]:[w[_]];for(let O=0,V=H.length;O<V;O++){let B=H[O],q=Array.isArray(B.value)?B.value:[B.value],v=Array.isArray(w[_])||Array.isArray(B.value),W=E;for(let P=0,Z=q.length;P<Z;P++){let N=q[P],I=x(N,v),K=E%C,ue=K%I.boundary,he=K+ue;E+=ue,he!==0&&C-he<I.storage&&(E+=C-he),P===0&&(W=E),E+=I.storage}let X=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new X((E-W)/Float32Array.BYTES_PER_ELEMENT),B.__offset=W}}let R=E%C;return R>0&&(E+=C-R),M.__size=E,M.__cache={},this}function x(M,w){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(M){let w=M.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var nE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function iE(){return ji===null&&(ji=new lo(nE,16,16,ks,Ii),ji.name="DFG_LUT",ji.minFilter=xn,ji.magFilter=xn,ji.wrapS=di,ji.wrapT=di,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var ou=class{constructor(e={}){let{canvas:t=om(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=$n}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=f,p=new Set([wl,bl,Sl]),g=new Set([$n,Pi,_o,Er,vl,Ml]),M=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},C=null,R=null,_=[],T=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,V=!1,B=null,q=null,v=null,W=null;this._outputColorSpace=It;let X=0,P=0,Z=null,N=-1,I=null,K=new Ht,ue=new Ht,he=null,j=new He(0),de=0,_e=t.width,oe=t.height,pe=1,me=null,ve=null,be=new Ht(0,0,_e,oe),Qe=new Ht(0,0,_e,oe),Ye=!1,De=new Bs,Ne=new el,ze=!1,ut=!1,fe=new tt,vt=new b,ht=new Ht,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function Dt(){return Z===null?pe:1}let k=n;function at(A,G){return t.getContext(A,G)}let yt,st,Te,Pt,je,Ze,L,S,J,Me,ge,Pe,ye,ee,se,Ee,U,ce,ie,Se,Re,we,F;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ae,!1),k===null){let G="webgl2";if(k=at(G,A),k===null)throw at(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(A){throw t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),dt("WebGLRenderer: "+A.message),A}function te(){yt=new pv(k),yt.init(),Re=new KM(k,yt),st=new iv(k,yt,e,Re),Te=new jM(k,yt),st.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),q=k.createFramebuffer(),v=k.createFramebuffer(),W=k.createFramebuffer(),Pt=new xv(k),je=new NM,Ze=new ZM(k,yt,Te,je,st,Re,Pt),L=new fv(O),S=new yx(k),we=new tv(k,S),J=new mv(k,S,Pt,we),Me=new yv(k,J,S,we,Pt),ce=new _v(k,st,Ze),se=new sv(je),ge=new DM(O,L,yt,st,we,se),Pe=new eE(O,je),ye=new FM,ee=new kM(yt),U=new ev(O,L,Te,Me,m,l),Ee=new YM(O,Me,st),F=new tE(k,Pt,st,Te),ie=new nv(k,yt,Pt),Se=new gv(k,yt,Pt),Pt.programs=ge.programs,O.capabilities=st,O.extensions=yt,O.properties=je,O.renderLists=ye,O.shadowMap=Ee,O.state=Te,O.info=Pt}x!==$n&&(H=new Mv(x,t.width,t.height,a,s,r));let z=new fd(O,k);this.xr=z,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=yt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=yt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A!==void 0&&(pe=A,this.setSize(_e,oe,!1))},this.getSize=function(A){return A.set(_e,oe)},this.setSize=function(A,G,re=!0){if(z.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=A,oe=G,t.width=Math.floor(A*pe),t.height=Math.floor(G*pe),re===!0&&(t.style.width=A+"px",t.style.height=G+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(_e*pe,oe*pe).floor()},this.setDrawingBufferSize=function(A,G,re){_e=A,oe=G,pe=re,t.width=Math.floor(A*re),t.height=Math.floor(G*re),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(x===$n){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(K)},this.getViewport=function(A){return A.copy(be)},this.setViewport=function(A,G,re,$){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,G,re,$),Te.viewport(K.copy(be).multiplyScalar(Dt()).round())},this.getScissor=function(A){return A.copy(Qe)},this.setScissor=function(A,G,re,$){A.isVector4?Qe.set(A.x,A.y,A.z,A.w):Qe.set(A,G,re,$),Te.scissor(ue.copy(Qe).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(A){Te.setScissorTest(Ye=A)},this.setOpaqueSort=function(A){me=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,re=!0){let $=0;if(A){let ne=!1;if(Z!==null){let Ue=Z.texture.format;ne=p.has(Ue)}if(ne){let Ue=Z.texture.type,Ve=g.has(Ue),Le=U.getClearColor(),Oe=U.getClearAlpha(),We=Le.r,pt=Le.g,Mt=Le.b;Ve?(M[0]=We,M[1]=pt,M[2]=Mt,M[3]=Oe,k.clearBufferuiv(k.COLOR,0,M)):(w[0]=We,w[1]=pt,w[2]=Mt,w[3]=Oe,k.clearBufferiv(k.COLOR,0,w))}else $|=k.COLOR_BUFFER_BIT}G&&($|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),U.dispose(),ye.dispose(),ee.dispose(),Ze.dispose(),je.dispose(),L.dispose(),Me.dispose(),J.dispose(),we.dispose(),F.dispose(),ge.dispose(),z.dispose(),z.removeEventListener("sessionstart",Un),z.removeEventListener("sessionend",cc),Oi.stop()};function le(A){A.preventDefault(),aa("WebGLRenderer: Context Lost."),V=!0}function Ae(){aa("WebGLRenderer: Context Restored."),V=!1;let A=Pt.autoReset,G=Ee.enabled,re=Ee.autoUpdate,$=Ee.needsUpdate,ne=Ee.type;te(),Pt.autoReset=A,Ee.enabled=G,Ee.autoUpdate=re,Ee.needsUpdate=$,Ee.type=ne}function ae(A){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ie(A){let G=A.target;G.removeEventListener("dispose",Ie),xt(G)}function xt(A){mn(A),je.remove(A)}function mn(A){let G=je.get(A).programs;G!==void 0&&(G.forEach(function(re){ge.releaseProgram(re)}),A.isShaderMaterial&&ge.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,re,$,ne,Ue){G===null&&(G=Ct);let Ve=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Le=Wu(A,G,re,$,ne);Te.setMaterial($,Ve);let Oe=re.index,We=1;if($.wireframe===!0){if(Oe=J.getWireframeAttribute(re),Oe===void 0)return;We=2}let pt=re.drawRange,Mt=re.attributes.position,Ge=pt.start*We,Tt=(pt.start+pt.count)*We;Ue!==null&&(Ge=Math.max(Ge,Ue.start*We),Tt=Math.min(Tt,(Ue.start+Ue.count)*We)),Oe!==null?(Ge=Math.max(Ge,0),Tt=Math.min(Tt,Oe.count)):Mt!=null&&(Ge=Math.max(Ge,0),Tt=Math.min(Tt,Mt.count));let cn=Tt-Ge;if(cn<0||cn===1/0)return;we.setup(ne,$,Le,re,Oe);let Yt,D=ie;if(Oe!==null&&(Yt=S.get(Oe),D=Se,D.setIndex(Yt)),ne.isMesh)$.wireframe===!0?(Te.setLineWidth($.wireframeLinewidth*Dt()),D.setMode(k.LINES)):D.setMode(k.TRIANGLES);else if(ne.isLine){let Q=$.linewidth;Q===void 0&&(Q=1),Te.setLineWidth(Q*Dt()),ne.isLineSegments?D.setMode(k.LINES):ne.isLineLoop?D.setMode(k.LINE_LOOP):D.setMode(k.LINE_STRIP)}else ne.isPoints?D.setMode(k.POINTS):ne.isSprite&&D.setMode(k.TRIANGLES);if(ne.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))D.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Q=ne._multiDrawStarts,Y=ne._multiDrawCounts,Ce=ne._multiDrawCount,Fe=Oe?S.get(Oe).bytesPerElement:1,Je=je.get($).currentProgram.getUniforms();for(let nt=0;nt<Ce;nt++)Je.setValue(k,"_gl_DrawID",nt),D.render(Q[nt]/Fe,Y[nt])}else if(ne.isInstancedMesh)D.renderInstances(Ge,cn,ne.count);else if(re.isInstancedBufferGeometry){let Q=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Y=Math.min(re.instanceCount,Q);D.renderInstances(Ge,cn,Y)}else D.render(Ge,cn)};function Wn(A,G,re,$){B!==null&&A.isNodeMaterial&&B.setObject($,A),ze===!0&&se.setState(A,re,!1),A.transparent===!0&&A.side===Kt&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,Bi(A,G,$),A.side=Xi,A.needsUpdate=!0,Bi(A,G,$),A.side=Kt):Bi(A,G,$)}this.compile=function(A,G,re=null){re===null&&(re=A),B!==null&&B.renderStart(A,G,re),R=ee.get(re),R.init(G),T.push(R),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(G.layers)&&(R.pushLight(ne),ne.castShadow&&R.pushShadow(ne))}),A!==re&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(G.layers)&&(R.pushLight(ne),ne.castShadow&&R.pushShadow(ne))}),R.setupLights(),B!==null&&B.updateLights(R.state.lightsArray),ut=this.localClippingEnabled,ze=se.init(this.clippingPlanes,ut),ze===!0&&se.setGlobalState(this.clippingPlanes,G),B!==null&&Ee.render(R.state.shadowsArray,re,G);let $=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Ue=ne.material;if(Ue)if(Array.isArray(Ue))for(let Ve=0;Ve<Ue.length;Ve++){let Le=Ue[Ve];Wn(Le,re,G,ne),$.add(Le)}else Wn(Ue,re,G,ne),$.add(Ue)}),R=T.pop(),B!==null&&B.renderEnd(),$},this.compileAsync=function(A,G,re=null){let $=this.compile(A,G,re);return new Promise(ne=>{function Ue(){if($.forEach(function(Ve){let Oe=je.get(Ve).currentProgram;(Oe===void 0||Oe.isReady())&&$.delete(Ve)}),$.size===0){ne(A);return}setTimeout(Ue,10)}yt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Cs=null;function ac(A){Cs&&Cs(A)}function Un(){Oi.stop()}function cc(){Oi.start()}let Oi=new Fm;Oi.setAnimationLoop(ac),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(A){Cs=A,z.setAnimationLoop(A),A===null?Oi.stop():Oi.start()},z.addEventListener("sessionstart",Un),z.addEventListener("sessionend",cc),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;B!==null&&B.renderStart(A,G);let re=z.enabled===!0&&z.isPresenting===!0,$=H!==null&&(Z===null||re)&&H.begin(O,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(G),G=z.getCamera()),A.isScene===!0&&A.onBeforeRender(O,A,G,Z),R=ee.get(A,T.length),R.init(G),R.state.textureUnits=Ze.getTextureUnits(),T.push(R),fe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Ne.setFromArrayCamera(G):De.setFromProjectionMatrix(fe,fi,G.reversedDepth),ut=this.localClippingEnabled,ze=se.init(this.clippingPlanes,ut),C=ye.get(A,_.length),C.init(),_.push(C),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let Ve=O.xr.getDepthSensingMesh();Ve!==null&&Dr(Ve,G,-1/0,O.sortObjects)}Dr(A,G,0,O.sortObjects),C.finish(),B!==null&&B.updateLights(R.state.lightsArray),O.sortObjects===!0&&C.sort(me,ve),Ft=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,Ft&&U.addToRenderList(C,A),this.info.autoReset===!0&&this.info.reset(),ze===!0&&se.beginShadows();let ne=R.state.shadowsArray;if(Ee.render(ne,A,G),ze===!0&&se.endShadows(),($&&H.hasRenderPass())===!1){let Ve=C.opaque,Le=C.transmissive;if(R.setupLights(),G.isArrayCamera){let Oe=G.cameras;if(Le.length>0)for(let We=0,pt=Oe.length;We<pt;We++){let Mt=Oe[We];Go(Ve,Le,A,Mt)}Ft&&U.render(A);for(let We=0,pt=Oe.length;We<pt;We++){let Mt=Oe[We];lc(C,A,Mt,Mt.viewport)}}else Le.length>0&&Go(Ve,Le,A,G),Ft&&U.render(A),lc(C,A,G)}Z!==null&&P===0&&(Ze.updateMultisampleRenderTarget(Z),Ze.updateRenderTargetMipmap(Z)),$&&H.end(O),A.isScene===!0&&A.onAfterRender(O,A,G),we.resetDefaultState(),N=-1,I=null,T.pop(),T.length>0?(R=T[T.length-1],Ze.setTextureUnits(R.state.textureUnits),ze===!0&&se.setGlobalState(O.clippingPlanes,R.state.camera)):R=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,B!==null&&B.renderEnd()};function Dr(A,G,re,$){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){let Ve=G.isArrayCamera?Ne:De;if(!A.frustumCulled||A.intersectsFrustum(Ve)){$&&ht.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);let Le=Me.update(A),Oe=A.material;Oe.visible&&C.push(A,Le,Oe,re,ht.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Ve=G.isArrayCamera?Ne:De;if(!A.frustumCulled||A.intersectsFrustum(Ve)){let Le=Me.update(A),Oe=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ht.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ht.copy(Le.boundingSphere.center)),ht.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(Oe)){let We=Le.groups;for(let pt=0,Mt=We.length;pt<Mt;pt++){let Ge=We[pt],Tt=Oe[Ge.materialIndex];Tt&&Tt.visible&&C.push(A,Le,Tt,re,ht.z,Ge,G)}}else Oe.visible&&C.push(A,Le,Oe,re,ht.z,null,G)}}}let Ue=A.children;for(let Ve=0,Le=Ue.length;Ve<Le;Ve++)Dr(Ue[Ve],G,re,$)}function lc(A,G,re,$){let{opaque:ne,transmissive:Ue,transparent:Ve}=A;R.setupLightsView(re),ze===!0&&se.setGlobalState(O.clippingPlanes,re),$&&Te.viewport(K.copy($)),ne.length>0&&Js(ne,G,re),Ue.length>0&&Js(Ue,G,re),Ve.length>0&&Js(Ve,G,re),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Go(A,G,re,$){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[$.id]===void 0){let Ge=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[$.id]=new si(1,1,{generateMipmaps:!0,type:Ge?Ii:$n,minFilter:Jn,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ue=R.state.transmissionRenderTarget[$.id],Ve=$.viewport||K;Ue.setSize(Ve.z*O.transmissionResolutionScale,Ve.w*O.transmissionResolutionScale);let Le=O.getRenderTarget(),Oe=O.getActiveCubeFace(),We=O.getActiveMipmapLevel();O.setRenderTarget(Ue),O.getClearColor(j),de=O.getClearAlpha(),de<1&&O.setClearColor(16777215,.5),O.clear(),Ft&&U.render(re);let pt=O.toneMapping;O.toneMapping=qi;let Mt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),R.setupLightsView($),ze===!0&&se.setGlobalState(O.clippingPlanes,$),Js(A,re,$),Ze.updateMultisampleRenderTarget(Ue),Ze.updateRenderTargetMipmap(Ue),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Tt=0,cn=G.length;Tt<cn;Tt++){let Yt=G[Tt],{object:D,geometry:Q,material:Y,group:Ce}=Yt;if(Y.side===Kt&&D.layers.test($.layers)){let Fe=Y.side;Y.side=vn,Y.needsUpdate=!0,uc(D,re,$,Q,Y,Ce),Y.side=Fe,Y.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ze.updateMultisampleRenderTarget(Ue),Ze.updateRenderTargetMipmap(Ue))}O.setRenderTarget(Le,Oe,We),O.setClearColor(j,de),Mt!==void 0&&($.viewport=Mt),O.toneMapping=pt}function Js(A,G,re){let $=G.isScene===!0?G.overrideMaterial:null;for(let ne=0,Ue=A.length;ne<Ue;ne++){let Ve=A[ne],{object:Le,geometry:Oe,group:We}=Ve,pt=Ve.material;pt.allowOverride===!0&&$!==null&&(pt=$),Le.layers.test(re.layers)&&uc(Le,G,re,Oe,pt,We)}}function uc(A,G,re,$,ne,Ue){B!==null&&ne.isNodeMaterial&&B.setObject(A,ne),A.onBeforeRender(O,G,re,$,ne,Ue),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(O,G,re,$,A,Ue),ne.transparent===!0&&ne.side===Kt&&ne.forceSinglePass===!1?(ne.side=vn,ne.needsUpdate=!0,O.renderBufferDirect(re,G,$,ne,A,Ue),ne.side=Xi,ne.needsUpdate=!0,O.renderBufferDirect(re,G,$,ne,A,Ue),ne.side=Kt):O.renderBufferDirect(re,G,$,ne,A,Ue),A.onAfterRender(O,G,re,$,ne,Ue)}function hc(A){let G=0;for(let re of A)re.texture!==null&&G++;return G}function Bi(A,G,re){G.isScene!==!0&&(G=Ct);let $=je.get(A),ne=R.state.lights,Ue=R.state.shadowsArray,Ve=ne.state.version,Le=ge.getParameters(A,ne.state,Ue,G,re,R.state.lightProbeGridArray),Oe=ge.getProgramCacheKey(Le),We=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let pt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=L.get(A.envMap||$.environment,pt),$.envMapRotation=$.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",Ie),We=new Map,$.programs=We,$.programVariants=new Map);let Mt=We.get(Oe);if(Mt!==void 0){if($.currentProgram===Mt&&$.lightsStateVersion===Ve)return Qs(A,Le),Mt}else Le.uniforms=ge.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,re,Le),A.onBeforeCompile(Le,O),Mt=ge.acquireProgram(Le,Oe),We.set(Oe,Mt),$.uniforms=Le.uniforms;let Ge=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=se.uniform),Qs(A,Le),$.needsLights=Df(A),$.lightsStateVersion=Ve,$.needsLights&&(Ge.ambientLightColor.value=ne.state.ambient,Ge.lightProbe.value=ne.state.probe,Ge.sunLights.value=ne.state.sun,Ge.sunLightShadows.value=ne.state.sunShadow,Ge.directionalLights.value=ne.state.directional,Ge.directionalLightShadows.value=ne.state.directionalShadow,Ge.spotLights.value=ne.state.spot,Ge.spotLightShadows.value=ne.state.spotShadow,Ge.rectAreaLights.value=ne.state.rectArea,Ge.ltc_1.value=ne.state.rectAreaLTC1,Ge.ltc_2.value=ne.state.rectAreaLTC2,Ge.pointLights.value=ne.state.point,Ge.pointLightShadows.value=ne.state.pointShadow,Ge.hemisphereLights.value=ne.state.hemi,Ge.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ge.sunShadowCascade.value=ne.state.sunShadowCascade,Ge.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ge.spotLightMatrix.value=ne.state.spotLightMatrix,Ge.spotLightMap.value=ne.state.spotLightMap,Ge.pointShadowMatrix.value=ne.state.pointShadowMatrix),$.numLightProbeGrids=hc(R.state.lightProbeGridArray),$.currentProgram=Mt,$.uniformsList=null,Mt}function dc(A,G,re,$,ne){let Ue=je.get(A),Ve=Ue.currentProgram.id+","+$+","+ne,Le=Ue.programVariants.get(Ve);return Le===void 0?(Le=Bi(A,G,re),Ue.programVariants.set(Ve,Le)):(Ue.currentProgram=Le,Ue.uniformsList=null,Ue.outputColorSpace=$,Ue.toneMapping=ne),Le}function $s(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Mo.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Qs(A,G){let re=je.get(A);re.outputColorSpace=G.outputColorSpace,re.batching=G.batching,re.batchingColor=G.batchingColor,re.instancing=G.instancing,re.instancingColor=G.instancingColor,re.instancingMorph=G.instancingMorph,re.skinning=G.skinning,re.morphTargets=G.morphTargets,re.morphNormals=G.morphNormals,re.morphColors=G.morphColors,re.morphTargetsCount=G.morphTargetsCount,re.numClippingPlanes=G.numClippingPlanes,re.numIntersection=G.numClipIntersection,re.vertexAlphas=G.vertexAlphas,re.vertexTangents=G.vertexTangents,re.toneMapping=G.toneMapping}function Wu(A,G,re,$,ne){G.isScene!==!0&&(G=Ct),Ze.resetTextureUnits();let Ue=G.fog,Ve=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Le=Z===null?O.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:bt.workingColorSpace,Oe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,We=L.get($.envMap||Ve,Oe),pt=$.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Mt=!!re.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!re.morphAttributes.position,Tt=!!re.morphAttributes.normal,cn=!!re.morphAttributes.color,Yt=qi;$.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Yt=O.toneMapping);let D=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Q=D!==void 0?D.length:0,Y=je.get($),Ce=R.state.lights;if(ze===!0&&(ut===!0||A!==I)){let nn=A===I&&$.id===N;se.setState($,A,nn)}let Fe=!1,Je=!1;$.version===Y.__version?Y.needsLights&&Y.lightsStateVersion!==Ce.state.version||ne.isBatchedMesh&&Y.batching===!1||!ne.isBatchedMesh&&Y.batching===!0||ne.isBatchedMesh&&Y.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Y.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Y.instancing===!1||!ne.isInstancedMesh&&Y.instancing===!0||ne.isSkinnedMesh&&Y.skinning===!1||!ne.isSkinnedMesh&&Y.skinning===!0||ne.isInstancedMesh&&Y.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Y.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Y.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Y.instancingMorph===!1&&ne.morphTexture!==null||Y.envMap!==We||$.fog===!0&&Y.fog!==Ue||Y.numClippingPlanes!==void 0&&(Y.numClippingPlanes!==se.numPlanes||Y.numIntersection!==se.numIntersection)||Y.vertexAlphas!==pt||Y.vertexTangents!==Mt||Y.morphTargets!==Ge||Y.morphNormals!==Tt||Y.morphColors!==cn||Y.morphTargetsCount!==Q||Y.numLightProbeGrids!==hc(R.state.lightProbeGridArray)?Fe=!0:(Y.outputColorSpace!==Le||Y.toneMapping!==Yt)&&(Je=!0):(Fe=!0,Y.__version=$.version);let nt=Y.currentProgram;(Fe===!0||Je===!0)&&(nt=Je===!0?dc($,G,ne,Le,Yt):Bi($,G,ne),B&&$.isNodeMaterial&&B.onUpdateProgram($,nt,Y));let Lt=!1,tn=!1,Fn=!1,mt=nt.getUniforms(),ln=Y.uniforms;if(Te.useProgram(nt.program)&&(Lt=!0,tn=!0,Fn=!0),$.id!==N&&(N=$.id,tn=!0),Lt||I!==A){Te.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),mt.setValue(k,"projectionMatrix",A.projectionMatrix),mt.setValue(k,"viewMatrix",A.matrixWorldInverse);let Tn=mt.map.cameraPosition;Tn!==void 0&&Tn.setValue(k,vt.setFromMatrixPosition(A.matrixWorld)),st.logarithmicDepthBuffer&&mt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&mt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),I!==A&&(I=A,tn=!0,Fn=!0)}if(Y.needsLights&&(Ce.state.sunShadowMap.length>0&&mt.setValue(k,"sunShadowMap",Ce.state.sunShadowMap,Ze),Ce.state.directionalShadowMap.length>0&&mt.setValue(k,"directionalShadowMap",Ce.state.directionalShadowMap,Ze),Ce.state.spotShadowMap.length>0&&mt.setValue(k,"spotShadowMap",Ce.state.spotShadowMap,Ze),Ce.state.pointShadowMap.length>0&&mt.setValue(k,"pointShadowMap",Ce.state.pointShadowMap,Ze)),ne.isSkinnedMesh){mt.setOptional(k,ne,"bindMatrix"),mt.setOptional(k,ne,"bindMatrixInverse");let nn=ne.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),mt.setValue(k,"boneTexture",nn.boneTexture,Ze))}ne.isBatchedMesh&&(mt.setOptional(k,ne,"batchingTexture"),mt.setValue(k,"batchingTexture",ne._matricesTexture,Ze),mt.setOptional(k,ne,"batchingIdTexture"),mt.setValue(k,"batchingIdTexture",ne._indirectTexture,Ze),mt.setOptional(k,ne,"batchingColorTexture"),ne._colorsTexture!==null&&mt.setValue(k,"batchingColorTexture",ne._colorsTexture,Ze));let On=re.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&ce.update(ne,re,nt),(tn||Y.receiveShadow!==ne.receiveShadow)&&(Y.receiveShadow=ne.receiveShadow,mt.setValue(k,"receiveShadow",ne.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(ln.envMapIntensity.value=G.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=iE()),tn){if(mt.setValue(k,"toneMappingExposure",O.toneMappingExposure),Y.needsLights&&Wo(ln,Fn),Ue&&$.fog===!0&&Pe.refreshFogUniforms(ln,Ue),Pe.refreshMaterialUniforms(ln,$,pe,oe,R.state.transmissionRenderTarget[A.id]),Y.needsLights&&Y.numLightProbeGrids>0){let nn=E,Tn=0;for(let ts of R.state.lightProbeGridArray)ts.texture!==null&&(nn.textures[Tn]=ts.texture,nn.min[Tn]=ts.boundingBox.min,nn.max[Tn]=ts.boundingBox.max,nn.resolution[Tn]=ts.resolution,Tn++);for(let ts in nn)nn[ts].length=Tn;ln.probesSH.value=nn.textures,ln.probesMin.value=nn.min,ln.probesMax.value=nn.max,ln.probesResolution.value=nn.resolution}Mo.upload(k,$s(Y),ln,Ze)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Mo.upload(k,$s(Y),ln,Ze),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&mt.setValue(k,"center",ne.center),mt.setValue(k,"modelViewMatrix",ne.modelViewMatrix),mt.setValue(k,"normalMatrix",ne.normalMatrix),mt.setValue(k,"modelMatrix",ne.matrixWorld),$.uniformsGroups!==void 0){let nn=$.uniformsGroups;for(let Tn=0,ts=nn.length;Tn<ts;Tn++){let Nf=nn[Tn];F.update(Nf,nt),F.bind(Nf,nt)}}return nt}function Wo(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Df(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,G,re){let $=je.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),je.get(A.texture).__webglTexture=G,je.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:re,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let re=je.get(A);re.__webglFramebuffer=G,re.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,re=0){Z=A,X=G,P=re;let $=null,ne=!1,Ue=!1;if(A){let Le=je.get(A);if(Le.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(k.FRAMEBUFFER,Le.__webglFramebuffer),K.copy(A.viewport),ue.copy(A.scissor),he=A.scissorTest,Te.viewport(K),Te.scissor(ue),Te.setScissorTest(he),N=-1;return}else if(Le.__webglFramebuffer===void 0)Ze.setupRenderTarget(A);else if(Le.__hasExternalTextures)Ze.rebindTextures(A,je.get(A.texture).__webglTexture,je.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let pt=A.depthTexture;if(Le.__boundDepthTexture!==pt){if(pt!==null&&je.has(pt)&&(A.width!==pt.image.width||A.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(A)}}let Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ue=!0);let We=je.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[G])?$=We[G][re]:$=We[G],ne=!0):A.samples>0&&Ze.useMultisampledRTT(A)===!1?$=je.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?$=We[re]:$=We,K.copy(A.viewport),ue.copy(A.scissor),he=A.scissorTest}else K.copy(be).multiplyScalar(pe).floor(),ue.copy(Qe).multiplyScalar(pe).floor(),he=Ye;if(re!==0&&($=q),Te.bindFramebuffer(k.FRAMEBUFFER,$)&&Te.drawBuffers(A,$),Te.viewport(K),Te.scissor(ue),Te.setScissorTest(he),ne){let Le=je.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,re)}else if(Ue){let Le=G;for(let Oe=0;Oe<A.textures.length;Oe++){let We=je.get(A.textures[Oe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Oe,We.__webglTexture,re,Le)}}else if(A!==null&&re!==0){let Le=je.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Le.__webglTexture,re)}N=-1};function fc(A){let G=je.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=st.textureFormatReadable(A.format),G.__typeReadable=st.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,re,$,ne,Ue,Ve,Le=0){if(!(A&&A.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Oe=Oe[Ve],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Te.bindFramebuffer(k.FRAMEBUFFER,Oe);try{let We=A.textures[Le],pt=We.format,Mt=We.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Le);let Ge=fc(We);if(Ge.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-$&&re>=0&&re<=A.height-ne&&k.readPixels(G,re,$,ne,Re.convert(pt),Re.convert(Mt),Ue)}finally{let We=Z!==null?je.get(Z).__webglFramebuffer:null;Te.bindFramebuffer(k.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,G,re,$,ne,Ue,Ve,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Oe=Oe[Ve],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(G>=0&&G<=A.width-$&&re>=0&&re<=A.height-ne){Te.bindFramebuffer(k.FRAMEBUFFER,Oe);let We=A.textures[Le],pt=We.format,Mt=We.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Le);let Ge=fc(We);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Tt),k.bufferData(k.PIXEL_PACK_BUFFER,Ue.byteLength,k.STREAM_READ),k.readPixels(G,re,$,ne,Re.convert(pt),Re.convert(Mt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let cn=Z!==null?je.get(Z).__webglFramebuffer:null;Te.bindFramebuffer(k.FRAMEBUFFER,cn);let Yt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await cm(k,Yt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Tt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ue),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Tt),k.deleteSync(Yt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,re=0){let $=Math.pow(2,-re),ne=Math.floor(A.image.width*$),Ue=Math.floor(A.image.height*$),Ve=G!==null?G.x:0,Le=G!==null?G.y:0;Ze.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,re,0,0,Ve,Le,ne,Ue),Te.unbindTexture()},this.copyTextureToTexture=function(A,G,re=null,$=null,ne=0,Ue=0){let Ve,Le,Oe,We,pt,Mt,Ge,Tt,cn,Yt=A.isCompressedTexture?A.mipmaps[Ue]:A.image;if(re!==null)Ve=re.max.x-re.min.x,Le=re.max.y-re.min.y,Oe=re.isBox3?re.max.z-re.min.z:1,We=re.min.x,pt=re.min.y,Mt=re.isBox3?re.min.z:0;else{let mt=Math.pow(2,-ne);Ve=Math.floor(Yt.width*mt),Le=Math.floor(Yt.height*mt),A.isDataArrayTexture?Oe=Yt.depth:A.isData3DTexture?Oe=Math.floor(Yt.depth*mt):Oe=1,We=0,pt=0,Mt=0}$!==null?(Ge=$.x,Tt=$.y,cn=$.z):(Ge=0,Tt=0,cn=0);let D=Re.convert(G.format),Q=Re.convert(G.type),Y;G.isData3DTexture?(Ze.setTexture3D(G,0),Y=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ze.setTexture2DArray(G,0),Y=k.TEXTURE_2D_ARRAY):(Ze.setTexture2D(G,0),Y=k.TEXTURE_2D),Te.activeTexture(k.TEXTURE0),Te.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),Te.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Te.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);let Ce=Te.getParameter(k.UNPACK_ROW_LENGTH),Fe=Te.getParameter(k.UNPACK_IMAGE_HEIGHT),Je=Te.getParameter(k.UNPACK_SKIP_PIXELS),nt=Te.getParameter(k.UNPACK_SKIP_ROWS),Lt=Te.getParameter(k.UNPACK_SKIP_IMAGES);Te.pixelStorei(k.UNPACK_ROW_LENGTH,Yt.width),Te.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Yt.height),Te.pixelStorei(k.UNPACK_SKIP_PIXELS,We),Te.pixelStorei(k.UNPACK_SKIP_ROWS,pt),Te.pixelStorei(k.UNPACK_SKIP_IMAGES,Mt);let tn=A.isDataArrayTexture||A.isData3DTexture,Fn=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let mt=je.get(A),ln=je.get(G),On=je.get(mt.__renderTarget),nn=je.get(ln.__renderTarget);Te.bindFramebuffer(k.READ_FRAMEBUFFER,On.__webglFramebuffer),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let Tn=0;Tn<Oe;Tn++)tn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.get(A).__webglTexture,ne,Mt+Tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.get(G).__webglTexture,Ue,cn+Tn)),k.blitFramebuffer(We,pt,We+Ve,pt+Le,Ge,Tt,Ge+Ve,Tt+Le,k.DEPTH_BUFFER_BIT,k.NEAREST);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||je.has(A)){let mt=je.get(A),ln=je.get(G);Te.bindFramebuffer(k.READ_FRAMEBUFFER,v),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,W);for(let On=0;On<Oe;On++)tn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mt.__webglTexture,ne,Mt+On):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mt.__webglTexture,ne),Fn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ln.__webglTexture,Ue,cn+On):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ln.__webglTexture,Ue),ne!==0?k.blitFramebuffer(We,pt,We+Ve,pt+Le,Ge,Tt,Ge+Ve,Tt+Le,k.COLOR_BUFFER_BIT,k.NEAREST):Fn?k.copyTexSubImage3D(Y,Ue,Ge,Tt,cn+On,We,pt,Ve,Le):k.copyTexSubImage2D(Y,Ue,Ge,Tt,We,pt,Ve,Le);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Fn?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Y,Ue,Ge,Tt,cn,Ve,Le,Oe,D,Q,Yt.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(Y,Ue,Ge,Tt,cn,Ve,Le,Oe,D,Yt.data):k.texSubImage3D(Y,Ue,Ge,Tt,cn,Ve,Le,Oe,D,Q,Yt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ue,Ge,Tt,Ve,Le,D,Q,Yt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ue,Ge,Tt,Yt.width,Yt.height,D,Yt.data):k.texSubImage2D(k.TEXTURE_2D,Ue,Ge,Tt,Ve,Le,D,Q,Yt);Te.pixelStorei(k.UNPACK_ROW_LENGTH,Ce),Te.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Fe),Te.pixelStorei(k.UNPACK_SKIP_PIXELS,Je),Te.pixelStorei(k.UNPACK_SKIP_ROWS,nt),Te.pixelStorei(k.UNPACK_SKIP_IMAGES,Lt),Ue===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&k.generateMipmap(Y),Te.unbindTexture()},this.initRenderTarget=function(A){je.get(A).__webglFramebuffer===void 0&&Ze.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ze.setTextureCube(A,0):A.isData3DTexture?Ze.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ze.setTexture2DArray(A,0):Ze.setTexture2D(A,0),Te.unbindTexture()},this.resetState=function(){X=0,P=0,Z=null,Te.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};function Ss(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Zt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Ym(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let m=Ym(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Ym(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new jt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function pd(i,e){if(e===Wh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===yo||e===Na){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===yo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Ws(i){let e=new Map,t=new Map,n=i.clone();return jm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function jm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)jm(i.children[n],e.children[n],t)}var Li=class extends Wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Md(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new lu(t,wt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lu(t,wt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ud(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ys.extractUrlBase(e);o=ys.resolveURL(c,this.path)}else o=ys.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new uo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Qm){try{o[wt.KHR_BINARY_GLTF]=new Fd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[wt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Gd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case wt.KHR_MATERIALS_UNLIT:o[h]=new yd;break;case wt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Od(r,this.dracoLoader);break;case wt.KHR_TEXTURE_TRANSFORM:o[h]=new Bd;break;case wt.KHR_MESH_QUANTIZATION:o[h]=new Hd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function sE(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function rn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_d=class{constructor(e){this.parser=e,this.name=wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new He(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],qn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Vs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new _s(u),c.distance=h;break;case"spot":c=new gr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},yd=class{constructor(){this.name=wt.KHR_MATERIALS_UNLIT}getMaterialType(){return Et}extendParams(e,t,n){let s=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}},vd=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Md=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(r,r)}return Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},bd=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],qn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(r[0],r[1],r[2],qn),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Cd=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(r[0],r[1],r[2],qn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=wt.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=wt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Dd=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Nd=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},lu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Ud=class{constructor(e){this.name=wt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==gi.TRIANGLES&&c.mode!==gi.TRIANGLE_STRIP&&c.mode!==gi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let m of h){let x=new tt,p=new b,g=new ft,M=new b(1,1,1),w=new Rn(m.geometry,m.material,d);for(let C=0;C<d;C++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,C),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,C),l.SCALE&&M.fromBufferAttribute(l.SCALE,C),w.setMatrixAt(C,x.compose(p,g,M));let E=null;for(let C in l)if(C==="_COLOR_0"){let R=l[C];w.instanceColor=new hs(R.array,R.itemSize,R.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(E===null){let _=w.geometry;E=new Zt,E.name=_.name;for(let T in _.attributes)E.setAttribute(T,_.attributes[T]);for(let T in _.morphAttributes)E.morphAttributes[T]=_.morphAttributes[T];_.index!==null&&E.setIndex(_.index),E.morphTargetsRelative=_.morphTargetsRelative;for(let T of _.groups)E.addGroup(T.start,T.count,T.materialIndex);_.boundingBox!==null&&(E.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(E.boundingSphere=_.boundingSphere.clone()),E.drawRange.start=_.drawRange.start,E.drawRange.count=_.drawRange.count,E.userData=Object.assign({},_.userData),w.geometry=E}let R=l[C];E.setAttribute(C,new hs(R.array,R.itemSize,R.normalized))}zt.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),f.push(w)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Qm="glTF",Va=12,Zm={JSON:1313821514,BIN:5130562},Fd=class{constructor(e){this.name=wt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Va,r=new DataView(e,Va),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Zm.JSON){let c=new Uint8Array(e,Va+o,a);this.content=n.decode(c)}else if(l===Zm.BIN){let c=Va+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Od=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=wt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Vd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Vd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=bo[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let x=f.attributes[m],p=l[m];p!==void 0&&(x.normalized=p)}h(f)},a,c,qn,d)})})}},Bd=class{constructor(){this.name=wt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hd=class{constructor(){this.name=wt.KHR_MESH_QUANTIZATION}},uu=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*c,x=m-c,p=-2*f+3*d,g=f-d,M=1-p,w=g-d+h;for(let E=0;E!==a;E++){let C=o[x+E+a],R=o[x+E+l]*u,_=o[m+E+a],T=o[m+E]*u;r[E]=M*C+w*R+p*_+g*T}return r}},rE=new ft,zd=class extends uu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return rE.fromArray(r).normalize().toArray(r),r}},gi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},bo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Km={9728:dn,9729:xn,9984:_l,9985:xo,9986:Mr,9987:Jn},Jm={33071:di,33648:eo,10497:pi},md={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oE={CUBICSPLINE:void 0,LINEAR:cr,STEP:ar},gd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aE(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new it({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xi})),i.DefaultMaterial}function wr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cE(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function lE(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uE(i){let e,t=i.extensions&&i.extensions[wt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xd(t.attributes):e=i.indices+":"+xd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+xd(i.targets[n]);return e}function xd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function kd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var dE=new tt,Gd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new va(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new uo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return wr(r,a,s),Ki(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[wt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ys.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=md[s.type],a=bo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new jt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=md[s.type],c=bo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(f&&f!==h){let g=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,w=t.cache.get(M);w||(x=new c(a,g*f,s.count*f/u),w=new hr(x,f/u),t.cache.add(M,w)),p=new Fs(w,l,d%f/u,m)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),p=new jt(x,l,m);if(s.sparse!==void 0){let g=md.SCALAR,M=bo[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,C=new M(o[1],w,s.sparse.count*g),R=new c(o[2],E,s.sparse.count*l);a!==null&&(p=new jt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,T=C.length;_<T;_++){let H=C[_];if(p.setX(H,R[_*l]),l>=2&&p.setY(H,R[_*l+1]),l>=3&&p.setZ(H,R[_*l+2]),l>=4&&p.setW(H,R[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Km[d.magFilter]||xn,u.minFilter=Km[d.minFilter]||Jn,u.wrapS=Jm[d.wrapS]||pi,u.wrapT=Jm[d.wrapT]||pi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==dn&&u.minFilter!==xn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let x=f;t.isImageBitmapLoader===!0&&(x=function(p){let g=new _n(p);g.needsUpdate=!0,f(g)}),t.load(ys.resolveURL(d,r.path),x,void 0,m)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),Ki(d,o),d.userData.mimeType=o.mimeType||hE(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[wt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[wt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[wt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Vi,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Hs,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return it}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[wt.KHR_MATERIALS_UNLIT]){let h=s[wt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,It)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Kt);let u=r.alphaMode||gd.OPAQUE;if(u===gd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===gd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Et&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Et&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Et){let h=r.emissiveFactor;a.emissive=new He().setRGB(h[0],h[1],h[2],qn)}return r.emissiveTexture!==void 0&&o!==Et&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ki(h,r),t.associations.set(h,{materials:e}),r.extensions&&wr(s,h,r),h})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return $m(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=uE(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[wt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=$m(new Zt,c,t),c.mode===gi.TRIANGLE_STRIP?d=d.then(f=>pd(f,Na)):c.mode===gi.TRIANGLE_FAN&&(d=d.then(f=>pd(f,yo))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?aE(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let x=u[f],p=o[f],g,M=c[f];if(p.mode===gi.TRIANGLES||p.mode===gi.TRIANGLE_STRIP||p.mode===gi.TRIANGLE_FAN||p.mode===void 0){let w=r.isSkinnedMesh===!0,E=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");w&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=w&&E?new da(x,M):new xe(x,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===gi.LINES)g=new fr(x,M);else if(p.mode===gi.LINE_STRIP)g=new dr(x,M);else if(p.mode===gi.LINE_LOOP)g=new pa(x,M);else if(p.mode===gi.POINTS)g=new ds(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&lE(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ki(g,r),p.extensions&&wr(s,g,p),t.assignFinalMaterial(g),h.push(g)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&wr(s,h[0],r),h[0];let d=new _t;r.extensions&&wr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new gn(vo.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new xr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new tt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new fa(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],m=s.samplers[f.sampler],x=f.target,p=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,M=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],x=h[3],p=h[4],g=[];for(let w=0,E=d.length;w<E;w++){let C=d[w],R=f[w],_=m[w],T=x[w],H=p[w];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let O=n._createAnimationTracks(C,R,_,T,H);if(O)for(let V=0;V<O.length;V++)g.push(O[V])}let M=new pr(r,void 0,g);return Ki(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,dE)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,m=h[0];u.pivot=new b().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new co:c.length>1?u=new _t:c.length===1?u=c[0]:u=new zt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ki(u,r),r.extensions&&wr(n,u,r),r.matrix!==void 0){let h=new tt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new _t;n.name&&(r.name=s.createUniqueName(n.name)),Ki(r,n),n.extensions&&wr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(Ws(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof zn||d instanceof _n)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Xs[r.path]===Xs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Xs[r.path]){case Xs.weights:u=ms;break;case Xs.rotation:u=gs;break;case Xs.translation:case Xs.scale:u=zs;break;default:n.itemSize===1?u=ms:u=zs;break}let h=s.interpolation!==void 0?oE[s.interpolation]:cr,d=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){let x=new u(l[f]+"."+Xs[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=kd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gs?zd:uu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fE(i,e,t){let n=e.attributes,s=new un;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new b(l[0],l[1],l[2]),new b(c[0],c[1],c[2])),a.normalized){let u=kd(bo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new b,l=new b;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=kd(bo[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function $m(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Vd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return bt.workingColorSpace!==qn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),Ki(i,e),fE(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?cE(i,e.targets,t):i})}function eg(i,e){let t=i.geometry,n=t.attributes.position,s=i.skeleton,r=B=>s.bones.findIndex(q=>B.test(q.name)),o=B=>new b().setFromMatrixPosition(s.boneInverses[B].clone().invert()),a=r(/Head$/),l=r(/Neck$/),c=r(/LeftShoulder$/),u=r(/RightShoulder$/),h=r(/LeftFoot$/),d=r(/LeftToeBase$/);if([a,l,c,u].some(B=>B<0))return null;let f=o(a),m=o(l),x=new b(0,1,0),p=o(c).sub(o(u));p.addScaledVector(x,-p.dot(x)).normalize();let g=new b().crossVectors(p,x).normalize();h>=0&&d>=0&&o(d).sub(o(h)).dot(g)<0&&g.negate();let M=r(/HeadTop_End$/),w=M>=0?o(M).distanceTo(f):1.4*f.distanceTo(m),E=new b,C=new Float32Array(n.count),R=new Float32Array(n.count),_=.2225*w,T=B=>(B=Math.max(0,Math.min(1,B)),B*B*(3-2*B));for(let B=0;B<n.count;B++){E.fromBufferAttribute(n,B).sub(f);let q=E.dot(x)/w,v=E.dot(g)/w,W=Math.abs(E.dot(p))/w;if(v<.05||q>.245||q<-.3)continue;let X=T((.2224-q)/.0018)*T((q+.28)/.18),P=1-T((W-.12)/.25),Z=T((v-.05)/.2);C[B]=X*P*Z}t.setAttribute("jawW",new jt(C,1)),t.setAttribute("gapW",new jt(R,1));let H=f.clone().addScaledVector(x,.2*w).addScaledVector(g,-.05*w),O={uAbre:{value:0},uPivo:{value:H},uEixo:{value:p.clone()},uSinal:{value:1},uH:{value:f.clone()},uUp:{value:x.clone()},uLat:{value:p.clone()},uFr:{value:g.clone()},uA:{value:w},uYL:{value:_}},V=B=>{B.onBeforeCompile=q=>{Object.assign(q.uniforms,O),q.vertexShader=`attribute float jawW;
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
#include <opaque_fragment>`)},B.customProgramCacheKey=()=>"boca-julius",B.needsUpdate=!0};return V(i.material),{uni:O,prep:V,n:C.filter(B=>B>0).length,ng:R.filter(B=>B>0).length}}var hu=class extends ur{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new ct;e.deleteAttribute("uv");let t=new it({side:vn}),n=new it,s=new _s(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new xe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Rn(e,n,6),a=new zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new xe(e,wo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new xe(e,wo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new xe(e,wo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new xe(e,wo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new xe(e,wo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new xe(e,wo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function wo(i){return new Yn({color:0,emissive:16777215,emissiveIntensity:i})}var pE=new b(430,0,0);function tg(i,e){let{scene:t,tio:n,ctxSom:s,saida:r,ikBraco:o}=i,{J:a,anim:l,pop:c,placar:u,ruido:h,guarda:d,fimEntregas:f}=e,m=pE,x=(F,te,z,le=new b)=>le.set(m.x+F,m.y+te,m.z+z),p={ativo:!1,peixe:null,postas:[],golpes:0,golpe:null,prox:0,voos:[],noBalde:0,piloto:0,chega:null},g=new _t;g.position.copy(m),g.visible=!1,t.add(g);let M=(F,te,z,le)=>(F.position.set(te,z,le),g.add(F),F);function w(F,te,z,le){let Ae=document.createElement("canvas");Ae.width=F,Ae.height=te,z(Ae.getContext("2d"),F,te);let ae=new yn(Ae);return ae.colorSpace=It,ae.anisotropy=4,le&&(ae.wrapS=ae.wrapT=pi,ae.repeat.set(le[0],le[1])),ae}let E=(F,te,z)=>w(256,256,(le,Ae)=>{le.fillStyle="#c9cfd3",le.fillRect(0,0,Ae,Ae);for(let ae=0;ae<4;ae++)for(let Ie=0;Ie<4;Ie++)le.fillStyle=(ae+Ie)%2?F:te,le.fillRect(ae*64+2,Ie*64+2,60,60);z&&(le.fillStyle=z,le.fillRect(0,120,Ae,16))},[1,1]),C=(F,te=.7,z=0,le={})=>new it({color:F,roughness:te,metalness:z,...le});{let F=w(256,256,(z,le)=>{z.fillStyle="#7d8790",z.fillRect(0,0,le,le);for(let Ae=0;Ae<4;Ae++)for(let ae=0;ae<4;ae++)z.fillStyle=(Ae+ae)%2?"#9aa3ab":"#8a939b",z.fillRect(Ae*64+2,ae*64+2,60,60)},[10,8]),te=new xe(new Gt(10,9),new it({map:F,roughness:.55,metalness:.05}));te.rotation.x=-Math.PI/2,te.receiveShadow=!0,M(te,0,.005,-.3)}{let F=E("#e9f4fb","#cfe6f5","#2f7fbf");F.repeat.set(8,3);let te=new xe(new Gt(10,4.6),new it({map:F,roughness:.4}));M(te,0,2.3,-3.2);for(let le of[-1,1]){let Ae=F.clone();Ae.repeat.set(7,3),Ae.needsUpdate=!0;let ae=new xe(new Gt(9,4.6),new it({map:Ae,roughness:.4}));ae.rotation.y=-le*Math.PI/2,M(ae,le*5,2.3,1.2)}let z=new xe(new Gt(10,9),C(5981750,.9));z.rotation.x=Math.PI/2,M(z,0,4.6,1.2);for(let le=-4;le<=4;le+=2){let Ae=new xe(new ct(.18,.22,9),C(4140836,.9));M(Ae,le,4.45,1.2)}}{let F=w(1024,220,(z,le,Ae)=>{z.fillStyle="#0b4f8a",z.beginPath(),z.roundRect(8,8,le-16,Ae-16,34),z.fill(),z.strokeStyle="#ffd23f",z.lineWidth=12,z.stroke(),z.fillStyle="#fff",z.font="900 92px Arial Black, Arial",z.textAlign="center",z.textBaseline="middle",z.fillText("\u{1F41F} PEIXARIA DO TIO \u{1F41F}",le/2,Ae/2+4,le-70)});M(new xe(new Gt(3.9,.84),new it({map:F,roughness:.5,emissive:1118481})),0,3.55,-3.17);let te=w(512,600,(z,le,Ae)=>{z.fillStyle="#1d2b22",z.fillRect(0,0,le,Ae),z.strokeStyle="#a0713f",z.lineWidth=26,z.strokeRect(0,0,le,Ae),z.fillStyle="#fff",z.font="900 52px Arial",z.textAlign="center",z.fillText("PRE\xC7OS",le/2,82),z.font="bold 40px Arial",z.textAlign="left",[["SARDINHA","9,99"],["TIL\xC1PIA","19,90"],["CABE\xC7A","GR\xC1TIS*"],["FIADO","AMANH\xC3"],["DESCONTO","N\xC3O TEM"]].forEach(([ae,Ie],xt)=>{z.fillStyle="#fff",z.fillText(ae,40,170+xt*80),z.fillStyle="#fde047",z.textAlign="right",z.fillText(Ie,le-40,170+xt*80),z.textAlign="left"}),z.fillStyle="#9ca3af",z.font="italic 26px Arial",z.fillText("*levando 3 kg",40,575)});M(new xe(new Gt(1.15,1.35),new it({map:te,roughness:.8})),-2.75,2.25,-3.17)}{let F=w(512,64,(z,le,Ae)=>{for(let ae=0;ae<16;ae++)z.fillStyle=ae%2?"#ffffff":"#1f7ad1",z.fillRect(ae*32,0,32,Ae)},[3,1]),te=new xe(new Gt(6,1.3),new it({map:F,roughness:.8,side:Kt}));te.rotation.x=-Math.PI/2+.45,M(te,0,3.6,-.2)}let R=[];for(let F of[-1.6,0,1.6]){let te=new xe(new $t(.008,.008,1.3),C(1118481));M(te,F,3.95,.1);let z=new xe(new oi(.22,.18,16,1,!0),C(2829099,.5,.3,{side:Kt}));M(z,F,3.25,.1);let le=new xe(new sn(.07,12,8),new Et({color:16774084}));M(le,F,3.17,.1)}let _=new _s(16773328,14,12,1.6);_.visible=!1,x(0,3,1.2,_.position),t.add(_),R.push(_);{let F=E("#ffffff","#eef2f5","#2f7fbf");F.repeat.set(5,1.5);let te=new xe(new ct(3.4,.95,.8),[C(14673386),C(14673386),C(14673386),C(14673386),new it({map:F,roughness:.4}),C(14673386)]);M(te,0,.475,.7),M(new xe(new ct(3.5,.05,.88),C(12568784,.28,.75)),0,.975,.7),M(new xe(new ct(.62,.045,.4),C(10251068,.85)),.05,1.02,.5),M(new xe(new ct(3.6,.88,.62),C(14147042,.5)),-.6,.44,-2.35),M(new xe(new ct(3.7,.04,.7),C(12568784,.28,.75)),-.6,.9,-2.35);for(let z of[-2,-1.25,-.5,.25])M(new xe(new ct(.55,.035,.36),C(10251068,.85)),z,.935,-2.28)}{let F=new _t,te=C(7041664,.35,.7),z=new xe(new $t(.22,.2,.07,24),C(12131356,.55));z.position.y=.8,F.add(z);for(let Ae=0;Ae<4;Ae++){let ae=Ae*Math.PI/2+.4,Ie=new xe(new $t(.018,.022,.8,8),te);Ie.position.set(Math.cos(ae)*.15,.4,Math.sin(ae)*.15),Ie.rotation.set(Math.sin(ae)*.1,0,-Math.cos(ae)*.1),F.add(Ie)}let le=new xe(new Ri(.17,.012,6,20),te);le.rotation.x=Math.PI/2,le.position.y=.32,F.add(le),M(F,0,0,-.3)}let T=(F,te,z,le)=>{let Ae=new _t,ae=new xe(new ct(F,te,z),C(le,.6));ae.position.y=te/2,Ae.add(ae);let Ie=new xe(new ct(F*.92,.04,z*.92),C(15989759,.25,0,{emissive:2241348}));return Ie.position.y=te-.02,Ae.add(Ie),Ae},H=T(.42,.22,.42,2060241);M(H,-.55,1,.62);let O=T(.9,.42,.7,2060241);M(O,-2.85,0,-1.25);let V=(()=>{let F=new sn(1,16,10);F.scale(.2,.065,.085);let te=new oi(.08,.14,4);te.rotateZ(-Math.PI/2),te.scale(1,1,.28),te.translate(-.245,0,0);let z=new oi(.04,.07,3);z.scale(1,1,.25),z.translate(.02,.08,0);let le=Ss([F.toNonIndexed(),te.toNonIndexed(),z.toNonIndexed()]),Ae=le.attributes.position,ae=new Float32Array(Ae.count*3),Ie=new He;for(let xt=0;xt<Ae.count;xt++){let mn=Ae.getY(xt),Wn=Ae.getX(xt),Cs=vo.clamp((mn+.05)/.1,0,1);Ie.setRGB(.95,.93,.86).lerp(new He(.12,.34,.55),Math.pow(Cs,.8)),Wn<-.17&&Ie.setRGB(.2,.4,.6),Math.abs(mn)<.012&&Wn>-.15&&Ie.lerp(new He(.95,.62,.25),.55),ae.set([Ie.r,Ie.g,Ie.b],xt*3)}return le.setAttribute("color",new jt(ae,3)),le.computeVertexNormals(),le})(),B=new it({vertexColors:!0,roughness:.32,metalness:.35}),q=new sn(.016,8,6),v=new Et({color:1118481});function W(){let F=new _t;F.add(new xe(V,B));for(let te of[-1,1]){let z=new xe(q,v);z.position.set(.15,.018,te*.055),F.add(z)}return F.scale.setScalar(.92+Math.random()*.25),t.add(F),F}let X=new $t(.06,.06,.05,14);X.rotateZ(Math.PI/2);let P=[new it({color:9149095,roughness:.4,metalness:.3}),new it({color:15910580,roughness:.6}),new it({color:15910580,roughness:.6})];function Z(){let F=new xe(X,P);return F.scale.set(1,.75,1),t.add(F),F}for(let[F,te]of[[H,2],[O,6]])for(let z=0;z<te;z++){let le=new _t;le.add(new xe(V,B)),le.rotation.set(Math.PI/2*(z%2?1:-1)*.15,z*1.3%3,Math.PI/2*0),le.rotation.x=0,le.rotation.z=0;let Ae=F===H?.26:.42;le.position.set((z%3-1)*.2,Ae+.04+(z>2?.05:0),(z%2-.5)*.18),le.rotation.y=(z%2?.3:-.2)+z*.4,F===H&&(le.scale.setScalar(.75),le.position.x*=.5,le.position.z*=.6),F.add(le)}let N={x:.82,z:.6,y:1,r:.42,h:.98},I=N.y+.03;{let F=new Ln({color:15267583,transparent:!0,opacity:.13,roughness:.05,metalness:0,side:Kt,depthWrite:!1,clearcoat:1,clearcoatRoughness:.05}),te=new xe(new $t(N.r,N.r*.9,N.h,48,1,!0),F);te.renderOrder=5,M(te,N.x,N.y+N.h/2,N.z);let z=new xe(new $t(N.r*.9,N.r*.9,.03,40),new it({color:13627135,transparent:!0,opacity:.55}));M(z,N.x,N.y+.015,N.z);let le=new xe(new Ri(N.r,.025,10,48),new it({color:16777215,transparent:!0,opacity:.9,roughness:.2}));le.rotation.x=Math.PI/2,M(le,N.x,N.y+N.h,N.z);let Ae=new xe(new Ri(N.r*.98,.015,8,40,Math.PI),new it({color:16777215,transparent:!0,opacity:.6}));Ae.rotation.y=Math.PI/2+.3,M(Ae,N.x,N.y+N.h,N.z);let ae=w(512,140,(Ie,xt,mn)=>{Ie.fillStyle="#0b4f8a",Ie.beginPath(),Ie.roundRect(4,4,xt-8,mn-8,26),Ie.fill(),Ie.fillStyle="#fff",Ie.font="900 64px Arial Black, Arial",Ie.textAlign="center",Ie.textBaseline="middle",Ie.fillText("BALDE DO TIO",xt/2,mn/2+4)});M(new xe(new Gt(.5,.14),new Et({map:ae})),N.x-.05,.82,1.105)}let K=new xe(new $t(N.r*.96,N.r*.88,1,40),new it({color:5223423,transparent:!0,opacity:.2,roughness:.1,depthWrite:!1}));K.renderOrder=4,K.scale.y=.001,M(K,N.x,I,N.z);let ue=500,he=new Rn(V,B,ue);he.count=0,he.frustumCulled=!1,g.add(he);let j=[16777215,16747084,16762967,16735581,10217471,16777215,16753604,11924106],de=new tt,_e=new ft,oe=new In,pe=new b,me=new b,ve=new He,be=13,Qe=.0235,Ye=F=>Math.min(N.h-.06,.03+Math.ceil(F/be)*Qe);function De(F){let te=Math.floor(F/be),z=F*2.39996+te*.9,le=Math.min(N.r*.55,.03+F*7%5*.055);me.set(N.x+Math.cos(z)*le,I+.03+te*Qe+F*13%5*.004,N.z+Math.sin(z)*le),oe.set((F%3-1)*.3,z*1.7,F%2?.25:-.25),_e.setFromEuler(oe),pe.setScalar(.42+F*31%10*.01),he.setMatrixAt(F,de.compose(me,_e,pe)),he.setColorAt(F,ve.setHex(j[F*5%j.length]))}function Ne(F){let te=Math.min(ue,Math.round(F*Math.min(1.2,ue*.92/Math.max(1,a.metaE))));for(;he.count<te;)De(he.count),he.count++;te<he.count&&(he.count=te),he.instanceMatrix.needsUpdate=!0,he.instanceColor&&(he.instanceColor.needsUpdate=!0),K.userData.alvo=he.count?Ye(he.count)+.02:.001}let ze=new sn(.018,6,4),ut=new Et({color:12577023,transparent:!0,opacity:.85}),fe=[];function vt(F){for(let te=0;te<9;te++){let z=new xe(ze,ut);z.position.copy(F);let le=Math.random()*Math.PI*2,Ae=.6+Math.random()*.9;fe.push({g:z,v:new b(Math.cos(le)*Ae*.6,1.2+Math.random()*1.1,Math.sin(le)*Ae*.6),t:0}),t.add(z)}}let ht=(F=new b)=>x(N.x,I+Ye(he.count+1)+.04,N.z,F),Ct=(()=>{let F=new _t,te=new xe(new $t(.02,.022,.12,10),C(4007700,.8));te.position.y=.02,F.add(te);let z=new xe(new ct(.13,.16,.008),C(14278371,.22,.9));return z.position.set(-.04,.15,0),F.add(z),F.visible=!1,t.add(F),F})(),Ft=[];function Dt(){let F=Ct.clone();return F.visible=!0,t.add(F),F}let k=new b,at=new b,yt=new b,st=new tt;function Te(F,te,z,le){te.getWorldPosition(me),z.getWorldPosition(at),at.subVectors(me,at).normalize(),yt.copy(le).addScaledVector(at,-le.dot(at)).normalize(),k.crossVectors(at,yt).normalize(),yt.crossVectors(k,at),st.makeBasis(k,at,yt),F.quaternion.setFromRotationMatrix(st),F.position.copy(me).addScaledVector(at,.05)}let Pt={};n.obj.traverse(F=>{if(!F.isBone)return;let te=F.name.replace(/^mixamorig:?/,"");Pt[te]||(Pt[te]=F)});let je=(F,te,z)=>o([Pt[F+"Arm"],Pt[F+"ForeArm"],Pt[F+"Hand"]],te,z),Ze=new b(-1,0,0),L=new b(1,0,0),S=()=>{h(.09,900,300,.55,1.6);let F=s();if(!F)return;let te=F.createOscillator(),z=F.createGain();te.type="square",te.frequency.setValueAtTime(180,F.currentTime),te.frequency.exponentialRampToValueAtTime(60,F.currentTime+.08),z.gain.setValueAtTime(.16,F.currentTime),z.gain.exponentialRampToValueAtTime(.001,F.currentTime+.1),te.connect(z),z.connect(r()),te.start(),te.stop(F.currentTime+.12)},J=()=>{h(.28,1600,300,.4,.9);let F=s();if(!F)return;let te=F.createOscillator(),z=F.createGain();te.type="sine",te.frequency.setValueAtTime(420,F.currentTime),te.frequency.exponentialRampToValueAtTime(140,F.currentTime+.18),z.gain.setValueAtTime(.14,F.currentTime),z.gain.exponentialRampToValueAtTime(.001,F.currentTime+.22),te.connect(z),z.connect(r()),te.start(),te.stop(F.currentTime+.25)},Me=()=>x(0,1.075,.5);function ge(){if(p.peixe||a.fim)return;let F=W();p.peixe=F,p.golpes=0,p.chega={t:0,de:x(-.55,1.28,.62),para:Me()},F.position.copy(p.chega.de),F.rotation.set(0,0,0)}function Pe(){!p.peixe||p.golpe||p.chega||a.fim||performance.now()<p.prox||a.tchauAte>performance.now()||(p.golpe={t:0,bateu:!1})}function ye(){let F=p.peixe;p.peixe=null;let te=[F,...p.postas];p.postas=[],te.forEach((z,le)=>p.voos.push({o:z,de:z.position.clone(),para:ht().add(me.set((Math.random()-.5)*.25,0,(Math.random()-.5)*.25)),t:-le*.05,dur:.5,h:.55,gira:!0,conta:le===0?1:0})),p.prox=performance.now()+120,setTimeout(ge,260)}function ee(F){F&&(a.entregas=Math.min(a.metaE,a.entregas+F),Ne(a.entregas),J(),u(),a.entregas%10===0&&d(),a.entregas>=a.metaE&&!a.fim&&f())}function se(){p.ativo=!0,g.visible=!0,_.visible=!0,Ct.visible=!0,n.pos.copy(x(0,0,-.22)),n.yaw=0,n.yawAlvo=0,l("pose_sentado_homem",.2),Ne(a.entregas);for(let F of p.voos)t.remove(F.o);p.voos=[],p.peixe&&(t.remove(p.peixe),p.peixe=null);for(let F of p.postas)t.remove(F);p.postas=[],p.golpe=null,p.chega=null,ge(),u()}function Ee(){p.ativo=!1,g.visible=!1,_.visible=!1,Ct.visible=!1,p.peixe&&(t.remove(p.peixe),p.peixe=null);for(let F of p.postas)t.remove(F);p.postas=[];for(let F of p.voos)t.remove(F.o);p.voos=[],p.golpe=null,p.chega=null}function U(F,te){n.pos.copy(x(0,0,-.22)),n.yaw=0,n.yawAlvo=0,!a.fim&&(n.falando&&!p.golpe?(p.gesto||(p.gesto=Math.random()<.5?"sentado_conversando":"sentado_conversando_2"),l(p.gesto,.35)):(p.gesto=null,l("pose_sentado_homem",.3)),te.acao&&Pe(),te.piloto&&!n.falando&&performance.now()>p.piloto&&(Pe(),p.piloto=performance.now()+330))}let ce=new b,ie=new b;i.anima(F=>{if(!p.ativo)return!0;let te=performance.now();if(p.chega&&p.peixe){p.chega.t+=F/.3;let ae=Math.min(1,p.chega.t);p.peixe.position.lerpVectors(p.chega.de,p.chega.para,ae),p.peixe.position.y+=Math.sin(ae*Math.PI)*.12,ae>=1&&(p.chega=null)}let z=null;if(p.golpe){let ae=p.golpe;ae.t+=F;let Ie=[-.13,-.02,.09][Math.min(2,p.golpes)],xt=x(Ie-.1,1.6,.32),mn=x(Ie,1.1,.5);if(ae.t<.09?z=xt.clone().lerp(x(-.25,1.25,.35),1-ae.t/.09):ae.t<.16?z=xt.clone().lerp(mn,(ae.t-.09)/.07):z=mn,ae.t>=.16&&!ae.bateu&&(ae.bateu=!0,S(),p.golpes++,p.peixe))if(p.golpes<3){let Wn=Z();Wn.position.copy(Me()).add(me.set(-.14+p.postas.length*.02,-.02,.13+p.postas.length*.02)),p.postas.push(Wn),p.peixe.scale.x*=.8,p.peixe.position.x+=.03}else ye();ae.t>.24&&(p.golpe=null)}if(Pt.Hips){n.obj.updateMatrixWorld(!0);let ae=Pt.Hips.getWorldPosition(me).y;n.obj.position.y+=m.y+.9-ae,n.obj.updateMatrixWorld(!0)}let le=a.tchauAte>te,Ae=n.falando&&!z&&!le;le?(Pt.RightArm.getWorldPosition(ie),ce.copy(ie).add(me.set(-.32+Math.sin(te/110)*.13,.45,.12)),je("Right",ce,Ze)):z?je("Right",z,Ze):Ae||je("Right",x(-.22,1.2,.42),Ze),Ae||(p.peixe&&!p.chega?je("Left",x(.2,1.1,.52),L):je("Left",x(.26,1.12,.4),L)),Pt.RightHand&&Pt.RightForeArm&&(Ct.visible=!le,Te(Ct,Pt.RightHand,Pt.RightForeArm,Ze));for(let ae=p.voos.length-1;ae>=0;ae--){let Ie=p.voos[ae];if(Ie.t+=F/Ie.dur,Ie.t<0)continue;let xt=Math.min(1,Ie.t);Ie.o.position.lerpVectors(Ie.de,Ie.para,xt),Ie.o.position.y+=Math.sin(xt*Math.PI)*Ie.h,Ie.gira&&(Ie.o.rotation.z+=F*9),xt>=1&&(t.remove(Ie.o),p.voos.splice(ae,1),Ie.conta&&(ee(Ie.conta),vt(Ie.para)),Ie.fim&&Ie.fim())}for(let ae=fe.length-1;ae>=0;ae--){let Ie=fe[ae];Ie.t+=F,Ie.v.y-=6*F,Ie.g.position.addScaledVector(Ie.v,F),Ie.t>.5&&(t.remove(Ie.g),fe.splice(ae,1))}{let ae=K.userData.alvo||.001;K.scale.y+=(ae-K.scale.y)*Math.min(1,F*4),K.position.y=I+K.scale.y/2}return!0});function Se(){return!1}function Re(F,te){return a.fim?(x(.25,2,3.3,F),x(.25,1.2,0,te),[F,te]):(x(.5,2,3.05,F),x(.5,1.3,-.4,te),[F,te])}return{M:p,pip(){},entra:se,sai:Ee,mover:U,camera:Re,presente:Se,rotaAjudante:{fase:"moto",chao:()=>m.y,inicio:F=>x(-4.4,0,-1.6-F%3*.35),pega:F=>x(-2.85+(F%3-1)*.3,0,-.6),yawPega:Math.PI,origem:()=>x(-2.85,.5,-1.25),objeto:()=>W(),corta:F=>({pos:x([-2,-1.25,-.5,.25][F%4],0,-1.6-Math.floor(F/4)%2*.5),yaw:Math.PI,tabua:x([-2,-1.25,-.5,.25][F%4],.99,-2.26)}),joga:F=>x(.75+F%3*.3,0,-.45-F%2*.3),yawJoga:0,alvo:()=>ht(),chegou:F=>{ee(F),vt(ht())},volta:F=>x(2.4,0,-1.9-F%3*.3),sai:F=>x(4.6,0,-1.6-F%3*.4),cutelo:()=>Dt(),tiraCutelo:F=>t.remove(F),restam:()=>Math.max(0,a.metaE-a.entregas-(a.voandoP||0)),reserva:F=>{a.voandoP=(a.voandoP||0)+F},libera:F=>{a.voandoP=Math.max(0,(a.voandoP||0)-F)},por:1,escalaRotulo:.62},seguraCutelo:Te,somTac:S,POR_CAIXA:1}}var mE=12;function ng(i){let{scene:e,J:t,RUA:n,PILHA:s,ENTREGA:r,CAMINHAO:o}=i,a=[],l=[],c=0,u=-1,h=0,d=P=>Math.abs(P-n)<3.65?.02:.16,f=new b,m=new b,x=new b,p=new b,g=new b,{pega:M,solta:w}=i.rotulos,E={fase:"jornal",chao:P=>d(P),inicio:()=>new b(n+6.3+Math.random()*2.3,0,s.z+7+Math.random()*2.5),pega:P=>new b(s.x-.35-P%3*.55,0,s.z-1.05-P%2*.45),yawPega:0,origem:()=>new b(s.x-.2,s.y+.9,s.z-.3),objeto:()=>i.novoPacote(),tira:P=>i.tiraPacote(P),joga:P=>new b(r.x+(P%5-2)*.5,0,r.z+.4+P%2*.5),yawJoga:Math.PI,alvo:()=>i.bocaMundo(new b).add(new b((Math.random()-.5)*.6,0,-.4)),chegou:P=>i.chegouNoCaminhao(P),volta:()=>new b(n+6.8+Math.random()*1.6,0,r.z+.6),sai:()=>new b(n+6.8+Math.random()*1.6,0,o.z-14),restam:()=>i.restam(),reserva:P=>{t.voando+=P},libera:P=>{t.voando=Math.max(0,t.voando-P)},por:i.PACOTE},C=P=>P==="jornal"?E:i.rotaPeixe&&i.rotaPeixe(),R=null,_=[];function T(P){let Z=i.turma();if(!Z||!Z.length)return!1;let N=C(P.fase);if(!N)return!1;let I=Math.floor(Math.random()*Z.length);I===u&&(I=(I+1)%Z.length),u=I;let K=Z[I],ue=i.clonaPessoa(K),he=new _t;he.add(ue.inner),e.add(he);let j=ue.acts;for(let be in j)be!=="andar"&&j[be].stop();let de=null;ue.inner.traverse(be=>{!de&&/^bip[_\s]?Head\d*_\d+$/i.test(be.name)&&(de=be)}),de||ue.inner.traverse(be=>{!de&&be.isBone&&/head/i.test(be.name)&&!/nub|top|end/i.test(be.name)&&(de=be)});let _e=M(P.nome,P.foto);N.escalaRotulo&&_e.scale.multiplyScalar(N.escalaRotulo),e.add(_e);let oe=c++,pe=(i.passo()||1.5)*K.alt/1.78,me=l.length>20?1.35:1,ve={R:N,g:he,mixer:ue.mixer,andar:j.andar,ossos:i.ossosBraco(ue.inner),osCab:de,sp:_e,alt:K.alt,estado:"entra",t:0,n:P.n,nome:P.nome,pos:N.inicio(oe),pega:N.pega(oe),corta:N.corta?N.corta(oe):null,joga:N.joga(oe),volta:N.volta(oe),sai:N.sai(oe),vel:pe,v:1.55*me,obj:null,obj0:null,yaw:Math.PI,braco:0,golpes:0,faca:null};return ve.pos.y=N.chao(ve.pos.x),ve.andar.play(),a.push(ve),!0}function H(P,Z,N){let I=Z.x-P.pos.x,K=Z.z-P.pos.z,ue=Math.hypot(I,K);if(ue<.12)return P.andar.timeScale=0,!0;let he=Math.min(ue,P.v*N);return P.pos.x+=I/ue*he,P.pos.z+=K/ue*he,P.andar.timeScale=Math.min(1.8,P.v/P.vel),O(P,Math.atan2(I,K),N),!1}function O(P,Z,N){let I=Z-P.yaw;I=Math.atan2(Math.sin(I),Math.cos(I)),P.yaw+=I*Math.min(1,N*8)}function V(P){P.obj&&(P.R.tira||(Z=>e.remove(Z)))(P.obj),P.faca&&P.R.tiraCutelo&&P.R.tiraCutelo(P.faca),w(P.nome,P.sp),e.remove(P.g),P.mixer.stopAllAction(),P.g.traverse(Z=>{Z.isMesh&&Z.material.dispose?.()})}function B(P,Z){let N=P.ossos;return N?(N.Lupperarm.getWorldPosition(f),N.Rupperarm.getWorldPosition(m),p.set(Math.sin(P.yaw),0,Math.cos(P.yaw)),Z.copy(f).add(m).multiplyScalar(.5).addScaledVector(p,.32*P.alt/1.75).setY((f.y+m.y)/2-.2*P.alt/1.75)):Z.copy(P.pos).setY(P.pos.y+P.alt*.62)}function q(P,Z,N){let I=P.ossos;if(!I)return;p.set(Math.sin(P.yaw),0,Math.cos(P.yaw)),g.set(p.z,0,-p.x);let K=.2*P.alt/1.75;i.ikBraco([I.Lupperarm,I.Lforearm,I.Lhand],Z.clone().addScaledVector(g,K),g.clone()),N||i.ikBraco([I.Rupperarm,I.Rforearm,I.Rhand],Z.clone().addScaledVector(g,-K),g.clone().negate())}function v(P){t.fase!==R&&((a.length||l.length||_.length)&&X(),R=t.fase);let Z=performance.now();if(a.length<mE&&l.length&&Z>h&&i.turma()){let N=l[0];T(N)?(l.shift(),h=Z+(l.length>20?260:420)):C(N.fase)||l.shift()}for(let N=a.length-1;N>=0;N--){let I=a[N],K=I.R;I.t+=P;let ue=!1,he=null;if(I.estado==="entra")H(I,I.pega,P)&&(I.estado="pega",I.t=0);else if(I.estado==="pega")O(I,K.yawPega,P),I.obj||(I.obj=K.objeto(),I.obj0=K.origem()),ue=!0,I.t>.55&&(I.estado=I.corta?"vaiCortar":"leva",I.t=0);else if(I.estado==="vaiCortar")ue=!0,H(I,I.corta.pos,P*.92)&&(I.estado="corta",I.t=0,I.golpes=0,!I.faca&&K.cutelo&&(I.faca=K.cutelo()));else if(I.estado==="corta"){O(I,I.corta.yaw,P);let j=(I.t-.3)/.42;if(I.t>.3){let de=j-Math.floor(j),_e=de<.55?de/.55:1-(de-.55)/.45;he=I.corta.tabua.clone().add(x.set(0,.06+_e*.38,0)),Math.floor(j)>I.golpes-1&&de>.9&&I.golpes<3&&(I.golpes++,i.somTac&&i.somTac())}I.t>.3+3*.42&&(I.estado="leva",I.t=0,I.faca&&K.tiraCutelo&&(K.tiraCutelo(I.faca),I.faca=null))}else if(I.estado==="leva")ue=!0,H(I,I.joga,P*.92)&&(I.estado="joga",I.t=0);else if(I.estado==="joga"){if(O(I,K.yawJoga,P),ue=I.t<.3,I.t>.3&&I.obj){let j=I.obj,de=I.n;I.obj=null,i.somJogar&&i.somJogar(),_.push({o:j,R:K,de:j.position.clone(),para:K.alvo(),t:0,dur:.6,h:1.1,n:de}),I.n=0}I.t>.8&&(I.estado="volta",I.t=0)}else if(I.estado==="volta")H(I,I.volta,P)&&(I.estado="sai");else if(I.estado==="sai"&&H(I,I.sai,P)){V(I),a.splice(N,1);continue}if(I.pos.y=K.chao(I.pos.x),I.g.position.copy(I.pos),I.g.rotation.y=I.yaw,I.mixer.update(P),I.g.updateMatrixWorld(!0),I.braco=Math.max(0,Math.min(1,I.braco+(ue||I.estado==="corta"?P*6:-P*4))),I.estado==="corta"&&I.obj)I.obj.position.lerp(I.corta.tabua.clone().add(x.set(0,.05,0)),Math.min(1,P*10)),I.obj.rotation.set(0,I.yaw+Math.PI/2,0),he&&I.ossos&&(i.ikBraco([I.ossos.Rupperarm,I.ossos.Rforearm,I.ossos.Rhand],he,g.set(-Math.cos(I.yaw),0,Math.sin(I.yaw))),I.faca&&i.seguraCutelo&&i.seguraCutelo(I.faca,I.ossos.Rhand,I.ossos.Rforearm,g)),q(I,I.corta.tabua.clone().add(x.set(0,.08,0)),!0);else if(I.obj||I.braco>.02){let j=B(I,new b);if(I.obj){if(I.estado==="pega"){let de=Math.min(1,I.t/.45);I.obj.position.lerpVectors(I.obj0,j,de),I.obj.position.y+=Math.sin(de*Math.PI)*.25}else I.obj.position.copy(j);I.obj.rotation.set(0,I.yaw+(K.fase==="jornal"?0:Math.PI/2),0)}if(I.braco>.02){let de=I.obj?I.obj.position:j;q(I,new b().copy(I.pos).setY(de.y-.35).lerp(de,I.braco))}}I.osCab?I.osCab.getWorldPosition(f):f.copy(I.pos).setY(I.pos.y+I.alt),I.sp.position.set(f.x,f.y+.4*I.alt/1.75,f.z)}for(let N=_.length-1;N>=0;N--){let I=_[N];I.t+=P/I.dur;let K=Math.min(1,I.t);I.o.position.lerpVectors(I.de,I.para,K),I.o.position.y+=Math.sin(K*Math.PI)*I.h,I.o.rotation.z+=P*8,K>=1&&(_.splice(N,1),(I.R.tira||(ue=>e.remove(ue)))(I.o),I.R.libera(I.n),I.R.chegou(I.n))}}function W(P,Z){let N=C(t.fase);if(!N)return 0;Z=Math.max(1,Math.min(400,Math.floor(Z)||1));let I=0;for(let K=0;K<Z;K++){let ue=N.restam();if(ue<=0)break;let he=Math.min(N.por,ue);N.reserva(he),I+=he,l.push({n:he,fase:t.fase,nome:(P.nome||"?").slice(0,24),foto:P.foto||""})}return I}function X(){for(let P of a)V(P),P.n&&P.R.libera(P.n);for(let P of l){let Z=C(P.fase);Z&&Z.libera(P.n)}for(let P of _)(P.R.tira||(Z=>e.remove(Z)))(P.o),P.R.libera(P.n);a.length=0,l.length=0,_.length=0}return{update:v,chegam:W,limpa:X,quantos:()=>a.length+l.length,dbg:()=>({fila:l.length,l:a.map(P=>[P.estado,+P.pos.x.toFixed(1),+P.pos.z.toFixed(1)])})}}function ig(i){let e=new Map;function t(s,r){let o=e.get(s);if(!o){let l=document.createElement("canvas");l.width=512,l.height=600;let c=l.getContext("2d");c.scale(2,2),c.imageSmoothingQuality="high";let u=new yn(l);u.colorSpace=It,u.anisotropy=4,u.generateMipmaps=!0,u.minFilter=Jn;let h=d=>{if(c.clearRect(0,0,256,300),c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.fillStyle="#1b1b1b",c.beginPath(),c.arc(128,104,100,0,Math.PI*2),c.fill(),c.fillStyle="#f97316",c.beginPath(),c.arc(128,104,94,0,Math.PI*2),c.fill(),c.save(),c.beginPath(),c.arc(128,104,82,0,Math.PI*2),c.clip(),d){let x=Math.min(d.width,d.height);c.drawImage(d,(d.width-x)/2,(d.height-x)/2,x,x,46,22,164,164)}else c.fillStyle="#0f5132",c.fillRect(0,0,256,300),c.fillStyle="#fff",c.font="bold 96px Arial",c.textAlign="center",c.textBaseline="middle",c.fillText((s||"?")[0].toUpperCase(),128,108);c.restore();let f=(s||"").slice(0,12);c.font="bold 46px Arial";let m=Math.min(254,c.measureText(f).width+28);c.fillStyle="rgba(17,24,39,.94)",c.beginPath(),c.roundRect(128-m/2,220,m,66,33),c.fill(),c.fillStyle="#fff",c.textAlign="center",c.textBaseline="middle",c.fillText(f,128,254,244),u.needsUpdate=!0};if(h(null),r){let d=new Image;d.crossOrigin="anonymous",d.onload=()=>h(d),d.src=/^https?:/.test(r)?"foto?u="+encodeURIComponent(r):r}o={tex:u,n:0},e.set(s,o)}o.n++;let a=new ri(new Zn({map:o.tex,transparent:!0,depthWrite:!1}));return a.scale.set(.55,.55*300/256,1),a}function n(s,r){i.remove(r),r.material.dispose();let o=e.get(s);o&&--o.n<=0&&(o.tex.dispose(),e.delete(s))}return{pega:t,solta:n}}var sg=["correndo","correndo_com_caixa","carregando_caixa","parado","pegando_objeto","arremessando","pulo","tropecando","comemorando","pose_sentado_homem","caindo_de_cara","levantando_do_chao","sentado_vitoria","sentado_parado","sentado_conversando","sentado_conversando_2"],gE=new Set(["pegando_objeto","arremessando","pulo","tropecando","comemorando","caindo_de_cara","levantando_do_chao","sentado_vitoria"]);function rg(i){let{scene:e,tio:t,trocar:n,nodePos:s,texturaJornal:r,criaCaminhao:o,batida:a,ctxSom:l,saida:c,relata:u,poeira:h,qs:d}=i,f=s(2),m=f-9,x=f+8.5,p=new b(f+3.6,0,s(2)-37.5),g=new b(p.x,0,p.z+3),M=new b(p.x+.3,.05,g.z+1.6),w=new b(f+9.35,.16,s(2)-21),E=new b(x-.05,.16,w.z),C=p.z-6.5,R=E.z+8,_=p.x-1.55,T=p.x+1.55,H=p.z-4.3,O=g.z+.35;function V(D){if(st&&st.visible&&Math.abs(st.position.z-p.z)<.5&&D.x>_&&D.x<T&&D.z>H&&D.z<O){let Q=[D.x-_,T-D.x,D.z-H,O-D.z],Y=Math.min(...Q);Y===Q[0]?D.x=_:Y===Q[1]?D.x=T:Y===Q[2]?D.z=H:D.z=O}}let B=f+4,q=(()=>{try{return JSON.parse(localStorage.getItem("tioTrabalho")||"{}")}catch{return{}}})(),v={nivel:Math.max(1,q.nivel|0)||1,feitos:Math.max(0,q.feitos|0),carregando:null,estado:"livre",t:0,chao:[],voos:[],fim:!1,piloto:0,boost:0,prontoAnim:!1},W=5,X=ig(e),P=()=>1e3,Z=()=>1e3,N=D=>D<=1?5:D<=5?10:D<=10?20:D<=30?30:Math.round(D),I=D=>{let Q=Math.max(1,Number(D.qtd)||1),Y=Number(D.moedas)||Math.max(1,Math.round((Number(D.valor)||Q)/Q));return N(Y)*Q};v.meta=P(v.nivel),v.feitos>=v.meta&&(v.feitos=0),v.voando=0,v.fase=q.fase==="moto"?"moto":"jornal",v.metaE=Z(v.nivel),v.entregas=Math.min(v.metaE-1,Math.max(0,q.entregas|0));let K=()=>{try{localStorage.setItem("tioTrabalho",JSON.stringify({nivel:v.nivel,feitos:v.feitos,fase:v.fase,entregas:v.entregas}))}catch{}},ue=null,he=.548/104.3,j=new ft().setFromAxisAngle(new b(1,0,0),-Math.PI/2),de=new ft;function _e(D){for(let Q of D.tracks){let Y=Q.values;if(/Hips\.position$/.test(Q.name)){for(let Ce=0;Ce<Y.length;Ce+=3){let Fe=Y[Ce],Je=Y[Ce+1],nt=Y[Ce+2];Y[Ce]=he*Fe,Y[Ce+1]=he*nt,Y[Ce+2]=-he*Je}for(let Ce=3;Ce<Y.length;Ce+=3)Y[Ce]=Y[0],Y[Ce+1]=Y[1]}else if(/Hips\.quaternion$/.test(Q.name))for(let Ce=0;Ce<Y.length;Ce+=4)de.fromArray(Y,Ce),de.premultiply(j),de.toArray(Y,Ce)}return D}let oe=new Li,pe=sg.length;for(let D of sg)oe.load("models/jogo/"+D+".glb",Q=>{let Y=_e(Q.animations[0]);Y.name=D;let Ce=t.mixer.clipAction(Y);t.acts[D]=Ce,gE.has(D)&&(Ce.setLoop(Gs,1),Ce.clampWhenFinished=!0),--pe===0&&(v.prontoAnim=!0,console.log("anima\xE7\xF5es do trabalho prontas"))},void 0,Q=>{u("anima\xE7\xE3o do trabalho falhou: "+D+" "+(Q&&Q.message)),--pe===0&&(v.prontoAnim=!0)});function me(D){let Q=document.createElement("canvas");Q.width=256,Q.height=128;let Y=Q.getContext("2d");if(D){Y.fillStyle="#efe9db",Y.fillRect(0,0,256,128),Y.fillStyle="#1f3b73",Y.fillRect(0,0,256,18),Y.fillStyle="#b3242a",Y.font="bold 30px Georgia, serif",Y.textAlign="center",Y.fillText("JORNAL",128,52),Y.fillStyle="#333";for(let Fe=0;Fe<6;Fe++)Y.fillRect(18,66+Fe*9,100,4),Y.fillRect(138,66+Fe*9,100,4)}else{Y.fillStyle="#e9e2d0",Y.fillRect(0,0,256,128);for(let Fe=0;Fe<128;Fe+=3)Y.fillStyle=Fe%6?"#d8cfb9":"#f6f1e4",Y.fillRect(0,Fe,256,1.5)}Y.fillStyle="#7a5a33",Y.fillRect(120,0,16,128),D&&Y.fillRect(0,56,256,14);let Ce=new yn(Q);return Ce.colorSpace=It,Ce}let ve=new ct(.5,.26,.38),be=new it({map:me(!1),roughness:.85}),Qe=new it({map:me(!0),roughness:.8}),Ye=[be,be,Qe,be,be,be],De=()=>{let D=new xe(ve,Ye);return D.castShadow=!1,e.add(D),D},Ne=D=>{D&&D.parent&&D.parent.remove(D)},ze=new _t;ze.position.copy(w),e.add(ze);{let D=new it({color:9069111,roughness:.9});for(let Je of[-.42,0,.42]){let nt=new xe(new ct(1.2,.05,.22),D);nt.position.set(0,.13,Je),ze.add(nt)}for(let Je of[-.5,0,.5]){let nt=new xe(new ct(.14,.11,1.06),D);nt.position.set(Je,.055,0),ze.add(nt)}let Q=document.createElement("canvas");Q.width=256,Q.height=96;let Y=Q.getContext("2d");Y.fillStyle="#1f3b73",Y.fillRect(0,0,256,96),Y.fillStyle="#fff",Y.font="bold 34px Arial",Y.textAlign="center",Y.fillText("JORNAL",128,44),Y.font="bold 22px Arial",Y.fillText("DO BAIRRO",128,78);let Ce=new yn(Q);Ce.colorSpace=It;let Fe=new xe(new Gt(.9,.34),new it({map:Ce,roughness:.6}));Fe.position.set(0,1.75,-.66),ze.add(Fe);for(let Je of[-1,1]){let nt=new xe(new ct(.05,1.6,.05),D);nt.position.set(Je*.4,.9,-.66),ze.add(nt)}}let ut=16,fe=new Rn(ve,Ye,ut);fe.position.copy(w),e.add(fe);let vt=new tt,ht=new b,Ct=new b(1,1,1),Ft=new ft,Dt=new In;function k(D){let Q=Math.floor(D/4),Y=D%4;return ht.set(Y%2?.27:-.27,.29+Q*.27,Y<2?-.2:.2)}let at=()=>Math.max(0,v.meta-v.feitos-(v.carregando?W:0)-v.chao.length*W-v.voando);function yt(){let D=Math.min(ut,Math.ceil(at()/W));for(let Q=0;Q<D;Q++)Dt.set(0,(Q*37%7-3)*.03,0),Ft.setFromEuler(Dt),vt.compose(k(Q),Ft,Ct),fe.setMatrixAt(Q,vt);fe.count=D,fe.instanceMatrix.needsUpdate=!0}let st=null,Te=null;function Pt(){let D=o(),Q=D.children[0],Y=Q.material.slice();Y[5]=new Et({visible:!1}),Q.material=Y;let Ce=new xe(new ct(2.18,2.28,4.1),new it({color:8020552,roughness:1,side:vn}));Ce.position.copy(Q.position),D.add(Ce);let Fe=[];for(let Je of[-1,1]){let nt=new _t;nt.position.set(Je*1.15,1.85,-3),D.add(nt);let Lt=new xe(new ct(1.12,2.3,.05),new it({color:15328211,roughness:.7}));Lt.position.set(-Je*.56,0,0),nt.add(Lt),nt.rotation.y=Je*1.95,Fe.push(nt)}D.userData.portas=Fe,Te=new Rn(ve,Ye,64),Te.count=0,D.add(Te),D.position.copy(p),D.rotation.y=Math.PI,e.add(D),st=D,Ze()}function je(D){let Q=Math.floor(D/16),Y=D%16,Ce=Math.floor(Y/4),Fe=Y%4;return ht.set(-.8+Fe*.53,.78+Q*.27,.95-Ce*.52)}function Ze(){if(!Te)return;let D=Math.min(64,Math.round(v.feitos/v.meta*64));for(let Q=0;Q<D;Q++)Dt.set(0,(Q*53%5-2)*.05,0),Ft.setFromEuler(Dt),vt.compose(je(Q),Ft,Ct),Te.setMatrixAt(Q,vt);Te.count=D,Te.instanceMatrix.needsUpdate=!0}let L=D=>D.set(p.x,1.55,g.z-.7);function S(D,Q,Y,Ce,Fe=1){let Je=l();if(!Je)return;let nt=Math.floor(Je.sampleRate*D),Lt=Je.createBuffer(1,nt,Je.sampleRate),tn=Lt.getChannelData(0);for(let On=0;On<nt;On++)tn[On]=(Math.random()*2-1)*Math.pow(1-On/nt,1.4);let Fn=Je.createBufferSource();Fn.buffer=Lt;let mt=Je.createBiquadFilter();mt.type="bandpass",mt.Q.value=Fe,mt.frequency.setValueAtTime(Q,Je.currentTime),mt.frequency.exponentialRampToValueAtTime(Y,Je.currentTime+D);let ln=Je.createGain();ln.gain.value=Ce,Fn.connect(mt),mt.connect(ln),ln.connect(c()),Fn.start()}let J=()=>S(.25,2400,1200,.5,.8),Me=()=>S(.35,500,2e3,.35,1.2);function ge(){let D=l();if(!D)return;let Q=D.currentTime;[523,659,784,1047].forEach((Y,Ce)=>{let Fe=D.createOscillator(),Je=D.createGain();Fe.type="triangle",Fe.frequency.value=Y,Je.gain.setValueAtTime(0,Q+Ce*.13),Je.gain.linearRampToValueAtTime(.22,Q+Ce*.13+.02),Je.gain.exponentialRampToValueAtTime(.001,Q+Ce*.13+(Ce===3?.9:.3)),Fe.connect(Je),Je.connect(c()),Fe.start(Q+Ce*.13),Fe.stop(Q+Ce*.13+1)})}let Pe=()=>{let D=l();if(!D)return;let Q=D.createOscillator(),Y=D.createGain();Q.type="square",Q.frequency.value=1150,Y.gain.setValueAtTime(.06,D.currentTime),Y.gain.setValueAtTime(0,D.currentTime+.22),Q.connect(Y),Y.connect(c()),Q.start(),Q.stop(D.currentTime+.25)},ye=()=>{let D=l();if(!D)return;let Q=D.createOscillator(),Y=D.createGain();Q.type="sine",Q.frequency.setValueAtTime(880,D.currentTime),Q.frequency.exponentialRampToValueAtTime(1320,D.currentTime+.08),Y.gain.setValueAtTime(.18,D.currentTime),Y.gain.exponentialRampToValueAtTime(.001,D.currentTime+.35),Q.connect(Y),Y.connect(c()),Q.start(),Q.stop(D.currentTime+.4)},ee=document.getElementById("placa"),se=document.getElementById("jogo-banner"),Ee=document.getElementById("jogo-pops");function U(){document.body.classList.toggle("fase-moto",v.fase==="moto"),ee&&(ee.innerHTML=v.fase==="moto"?`\u{1F41F} PEIXES <b>${v.entregas}/${v.metaE}</b>`:`\u{1F4F0} CAMINH\xC3O <b>${v.feitos}/${v.meta}</b>`)}let ce=document.getElementById("jogo-fade");function ie(D){if(!ce)return D();ce.classList.add("mostra"),setTimeout(()=>{try{D()}finally{setTimeout(()=>ce.classList.remove("mostra"),250)}},550)}function Se(D,Q){if(!Ee)return;let Y=document.createElement("div");Y.className="pop",Y.textContent=D,Q&&(Y.style.color=Q),Y.style.left=30+Math.random()*40+"%",Ee.appendChild(Y),setTimeout(()=>Y.remove(),2600)}function Re(){we(v.fase==="moto"?"\u{1F41F} COMANDOS<small>ESPA\xC7O d\xE1 uma facada (3 facadas = peixe no balde)<br>P piloto autom\xE1tico<br>1 fase do caminh\xE3o \xB7 2 fase da peixaria \xB7 0 zera o placar</small>":"\u{1F4F0} COMANDOS<small>W A S D anda \xB7 SHIFT corre \xB7 ESPA\xC7O pega na banca / joga no caminh\xE3o / pula<br>P piloto autom\xE1tico \xB7 1 fase do caminh\xE3o \xB7 2 fase da peixaria \xB7 0 zera o placar</small>",6e3)}function we(D,Q=4500){se&&(se.innerHTML=D,se.classList.add("mostra"),clearTimeout(we.t),we.t=setTimeout(()=>se.classList.remove("mostra"),Q))}let F={w:0,a:0,s:0,d:0,shift:0},te={w:0,a:0,s:0,d:0,shift:0},z=!1,le=0,Ae={w:"w",arrowup:"w",a:"a",arrowleft:"a",s:"s",arrowdown:"s",d:"d",arrowright:"d",shift:"shift"};addEventListener("keydown",D=>{let Q=D.key.toLowerCase();Ae[Q]?(F[Ae[Q]]=1,le=performance.now(),D.preventDefault()):Q===" "||Q==="spacebar"?(D.repeat||(z=!0),le=performance.now(),D.preventDefault()):Q==="p"&&!D.repeat?xt(!v.piloto):Q==="0"&&!D.repeat?Ie():Q==="t"&&!D.repeat?Re():Q==="1"&&!D.repeat?re("jornal"):Q==="2"&&!D.repeat&&re("moto")}),addEventListener("keyup",D=>{let Q=D.key.toLowerCase();Ae[Q]&&(F[Ae[Q]]=0)}),addEventListener("blur",()=>{F.w=F.a=F.s=F.d=0});function ae(D){D&&(D.k&&D.k in te&&(te[D.k]=D.v?1:0,le=performance.now(),D.v&&(te.t=performance.now())),D.acao&&(z=!0,le=performance.now()),"piloto"in D&&xt(!!D.piloto),(D.fase==="moto"||D.fase==="jornal")&&re(D.fase),D.zera&&Ie())}function Ie(){try{Ue.limpa()}catch{}v.nivel=1,v.feitos=0,v.meta=P(1),v.entregas=0,v.metaE=Z(1),v.voando=0,v.voandoP=0,v.fim=!1,v.carregando&&(Ne(v.carregando),v.carregando=null);for(let D of v.chao)Ne(D);v.chao=[],K(),Ze(),yt(),U(),v.fase!=="jornal"&&re("jornal"),we("\u{1F504} PLACAR ZERADO<small>dia 1 \xB7 caminh\xE3o e balde vazios</small>",3e3)}setInterval(()=>{te.t&&performance.now()-te.t>4e3&&(te.w||te.a||te.s||te.d)&&(te.w=te.a=te.s=te.d=0)},1e3);function xt(D){v.piloto=D?1/0:0;try{window.__sock&&window.__sock.emit("jogoPiloto",{on:!!D,ate:0})}catch{}console.log("piloto autom\xE1tico",D?"ligado":"desligado")}let mn=new b,Wn=new b,Cs=new b,ac="";function Un(D,Q=.18,Y=1){let Ce=t.acts[D];Ce&&((ac!==D||!Ce.isRunning())&&(n(D,Q),ac=D),Ce.timeScale=Y)}let cc=(D,Q)=>Math.hypot(t.pos.x-D.x,t.pos.z-D.z)<Q,Oi=()=>t.pos.x>E.x-1.6&&Math.abs(t.pos.z-E.z)<1.5,Dr=()=>cc(M,1.9);function lc(){if(!(v.estado!=="livre"||v.fim)){if(!v.carregando){let D=v.chao.find(Q=>Math.hypot(Q.position.x-t.pos.x,Q.position.z-t.pos.z)<1.3);return D?Js(D):Oi()&&at()>0?Js(null):hc()}if(Dr())return uc();Bi()}}function Go(D){t.yawAlvo=Math.atan2(D.x-t.pos.x,D.z-t.pos.z)}function Js(D){v.estado="pegar",v.t=0,v.doChao=D,Go(D?D.position:w),Un("pegando_objeto",.15,1.6)}function uc(){v.estado="jogar",v.t=0,Go(g),Un("arremessando",.15,1.35)}function hc(){v.estado="pular",v.t=0,Un("pulo",.1,1.05)}function Bi(){let D=v.carregando;D&&(v.carregando=null,v.voos.push({obj:D,de:D.position.clone(),para:new b(t.pos.x+Math.sin(t.yaw)*.5,.29,t.pos.z+Math.cos(t.yaw)*.5),t:0,dur:.35,h:.1,fim:Q=>{Q.rotation.set(0,t.yaw+.3,0),v.chao.push(Q)}}))}function dc(D){if(!v.fim){if(v.estado!=="livre"||!v.prontoAnim){v.carregando&&Bi();return}if(v.estado="tropeco",v.t=0,Un("tropecando",.12,1.15),v.carregando){let Q=v.carregando;v.carregando=null;let Y=mn.set(Math.sin(t.yaw),0,Math.cos(t.yaw));v.voos.push({obj:Q,de:Q.position.clone(),para:new b($s(t.pos.x+Y.x*1.6),.29,Qs(t.pos.z+Y.z*1.6)),t:0,dur:.6,h:.7,fim:Ce=>{Ce.rotation.set(0,Math.random()*3,0),v.chao.push(Ce),a()}})}D&&Se("\u{1F635} "+D,"#fca5a5")}}let $s=D=>Math.max(m,Math.min(x,D)),Qs=D=>Math.max(C,Math.min(R,D));function Wu(D=0,Q=W){let Y=De();Y.visible=!1,v.voando+=Q;let Ce=w.clone().add(Wn.set((Math.random()-.5)*.5,1.1,0)),Fe=L(new b).add(Wn.set((Math.random()-.5)*.8,0,-.5));v.voos.push({obj:Y,de:Ce,para:Fe,t:-D,dur:1.4,h:4.5,gira:!0,fim:Je=>{Ne(Je),v.voando-=Q,Wo(Q)}})}function Wo(D=W){v.feitos=Math.min(v.meta,v.feitos+D),a(),Ze(),U(),K(),v.feitos>=v.meta&&!v.fim&&fc()}function Df(D){if(v.feitos<=0||v.fim)return dc(D);v.feitos--,Ze(),U(),K();let Q=De(),Y=L(new b),Ce=w.clone().add(Wn.set(0,.6,0));v.voos.push({obj:Q,de:Y,para:Ce,t:0,dur:1.2,h:3,gira:!0,fim:Fe=>{Ne(Fe),yt()}}),Se("\u{1F4F0} \u22121 "+(D||""),"#fca5a5")}function fc(){v.fim=!0,K(),setTimeout(()=>{v.carregando&&Bi(),v.estado="comemora",v.t=0,Un("comemorando",.2,1),ge(),we(`\u{1F389} CAMINH\xC3O CHEIO!<small>${v.meta} jornais carregados</small>`,6e3)},600);let D=0,Q=st.userData.portas,Y=st.position.z;i.anima(Ce=>{D+=Ce;let Fe=Math.min(1,D/1.2);if(Q.forEach((Je,nt)=>{Je.rotation.y=(nt?1:-1)*1.95*(1-Fe)}),D>2.2){let Je=D-2.2;st.position.z=Y-2.4*Je*Je;for(let nt of st.userData.rodas)nt.rotation.x+=Ce*Je*6}if(D>8)return A(),!1})}function A(){ie(()=>{for(let D of v.chao)Ne(D);v.chao=[],v.fase="moto",v.entregas=0,v.metaE=Z(v.nivel),v.fim=!1,v.estado="livre",st.position.copy(p),st.visible=!0,ue.entra(),K(),U(),setTimeout(()=>we(`\u{1F41F} HORA DA PEIXARIA!<small>${v.metaE} peixes pra cortar</small>`,4e3),600)})}function G(){v.fim=!0,K(),Un("sentado_vitoria",.2,1),ge(),we(`\u{1F389} DIA ${v.nivel} CONCLU\xCDDO!<small>${v.metaE} peixes no balde</small>`,5500),setTimeout(()=>ie(()=>{ue.sai(),v.fase="jornal",t.pos.set((m+x)/2,.16,E.z-2),t.yaw=0,t.yawAlvo=0,v.estado="livre",$()}),4500)}function re(D){D===v.fase||!ue||ie(()=>{if(v.fim=!1,v.estado="livre",D==="moto"){v.carregando&&(Ne(v.carregando),v.carregando=null);for(let Q of v.chao)Ne(Q);v.chao=[],v.fase="moto",v.metaE=Z(v.nivel),v.entregas>=v.metaE&&(v.entregas=0),ue.entra()}else ue.sai(),v.fase="jornal",st.position.copy(p),st.userData.portas.forEach((Q,Y)=>{Q.rotation.y=(Y?1:-1)*1.95}),t.pos.set((m+x)/2,.16,E.z-2),t.yaw=0,t.yawAlvo=0,yt(),Ze();K(),U()})}function $(){v.nivel++,v.meta=P(v.nivel),v.feitos=0,v.fim=!1;for(let Ce of v.chao)Ne(Ce);v.chao=[],K(),U(),yt(),st.userData.portas.forEach((Ce,Fe)=>{Ce.rotation.y=(Fe?1:-1)*1.95}),Ze();let D=0,Q=0,Y=p.z-60;st.position.set(p.x,0,Y),i.anima(Ce=>{D+=Ce;let Fe=Math.min(1,D/6),Je=1-Math.pow(1-Fe,3);Fe<.95&&(Q-=Ce)<=0&&(Q=.55,Pe()),st.position.z=Y+(p.z-Y)*Je;for(let nt of st.userData.rodas)nt.rotation.x-=Ce*(1-Je)*10;if(Fe>=1)return we(`\u{1F4F0} DIA ${v.nivel}<small>${v.meta} jornais pra carregar</small>`,3500),!1})}function ne(D){if(!v.prontoAnim){Un("parado");return}if(v.fase==="moto"&&ue){ue.M.ativo||ue.entra();let Lt=performance.now();v.piloto&&Lt>v.piloto&&xt(!1);let tn=F.w||F.a||F.s||F.d||te.w||te.a||te.s||te.d,Fn={w:F.w||te.w,a:F.a||te.a,s:F.s||te.s,d:F.d||te.d,acao:z,piloto:!!v.piloto&&!tn&&Lt-le>1500};z=!1,v.fim?(t.pos.copy(ue.M.pos),ue.M.v=Math.max(0,ue.M.v-8*D)):ue.mover(D,Fn);return}if(v.t+=D,v.tchauAte>performance.now()&&!v.carregando&&v.estado==="livre"){Un("parado",.2),t.yawAlvo=0;return}(t.pos.x<m-.3||t.pos.x>x+.3||t.pos.z<C-.3||t.pos.z>R+.3)&&(t.pos.x=$s(t.pos.x),t.pos.z=Qs(t.pos.z),t.pos.y=.16);let Q=0,Y=0,Ce=performance.now();v.piloto&&Ce>v.piloto&&xt(!1);let Fe=F.w||F.a||F.s||F.d||te.w||te.a||te.s||te.d;if(v.piloto&&!Fe&&Ce-le>1500){let Lt=v.carregando?M:v.chao[0]?v.chao[0].position:E,tn=Lt.x-t.pos.x,Fn=Lt.z-t.pos.z,mt=Math.hypot(tn,Fn);v.estado==="livre"&&!v.fim&&((v.carregando?Dr():v.chao[0]?mt<1.1:Oi()&&mt<.9)&&at()+(v.chao.length?1:0)+(v.carregando?1:0)>0?z=!0:mt>.15&&(Q=tn/mt,Y=Fn/mt))}else Q=(F.d||te.d)-(F.a||te.a),Y=(F.s||te.s)-(F.w||te.w);z&&(z=!1,lc());let Je=Math.hypot(Q,Y);if((v.estado==="livre"||v.estado==="pular")&&Je>.01&&!v.fim){Q/=Je,Y/=Je;let Lt=F.shift||te.shift||v.piloto&&!Fe,tn=(v.carregando?Lt?2.7:1.7:Lt?3.6:1.9)*(Ce<v.boost?1.3:1);t.pos.x=$s(t.pos.x+Q*tn*D),t.pos.z=Qs(t.pos.z+Y*tn*D),V(t.pos),t.pos.y=Math.abs(t.pos.x-f)<3.65?.02:.16,t.yawAlvo=Math.atan2(Q,Y),v.estado==="livre"&&(v.carregando?Un("correndo_com_caixa",.2,tn/2.7):Lt?Un("correndo",.2,tn/2.9):Un("andar",.25,tn/(t.passo||1.5)))}else v.estado==="livre"&&Un(v.carregando?"carregando_caixa":"parado",.25,1);if(t.yawAlvo!=null){let Lt=t.yawAlvo-t.yaw;Lt=Math.atan2(Math.sin(Lt),Math.cos(Lt)),t.yaw+=Lt*Math.min(1,D*12)}if(v.estado==="pegar"){if(v.t>.62&&!v.carregando){if(v.doChao){let Lt=v.chao.indexOf(v.doChao);Lt>=0&&v.chao.splice(Lt,1),v.carregando=v.doChao}else v.carregando=De();J(),yt()}v.t>1.05&&(v.estado="livre",v.doChao=null)}else if(v.estado==="jogar"){if(v.t>.62&&v.carregando){let Lt=v.carregando;v.carregando=null,Me(),v.voando+=W,v.voos.push({obj:Lt,de:Lt.position.clone(),para:L(new b).add(Wn.set((Math.random()-.5)*.6,0,-.4)),t:0,dur:.6,h:1.2,gira:!0,fim:tn=>{Ne(tn),v.voando-=W,Wo(W),Se("\u{1F4F0} +"+W,"#fde68a")}})}v.t>1.15&&(v.estado="livre")}else v.estado==="pular"?v.t>.85&&(v.estado="livre"):v.estado==="tropeco"?(v.t<.9&&(t.pos.x=$s(t.pos.x+Math.sin(t.yaw)*1.2*D),t.pos.z=Qs(t.pos.z+Math.cos(t.yaw)*1.2*D)),v.t>2.3&&(v.estado="livre")):v.estado==="comemora"&&v.t>2.9&&(v.estado="livre")}let Ue=ng({rotaPeixe:()=>ue&&ue.rotaAjudante,seguraCutelo:(...D)=>ue&&ue.seguraCutelo&&ue.seguraCutelo(...D),somTac:()=>ue&&ue.somTac&&ue.somTac(),rotulos:X,scene:e,turma:()=>i.turma&&i.turma(),clonaPessoa:i.clonaPessoa,ossosBraco:i.ossosBraco,ikBraco:i.ikBraco,passo:()=>t.passo||1.5,J:v,RUA:f,PILHA:w,ENTREGA:M,CAMINHAO:p,novoPacote:De,tiraPacote:Ne,bocaMundo:L,chegouNoCaminhao:Wo,somJogar:Me,restam:at,PACOTE:W}),Ve={};t.obj.traverse(D=>{D.isBone&&/LeftHand$/.test(D.name)&&(Ve.e=D),D.isBone&&/RightHand$/.test(D.name)&&(Ve.d=D)});let Le={};t.obj.traverse(D=>{if(D.isBone){let Q=D.name.replace(/^mixamorig:?/,"");Le[Q]||(Le[Q]=D)}});let Oe=new b,We=new b,pt=new b;i.anima(D=>{try{Ue.update(D)}catch(Q){u("ajudantes: "+Q.message)}if(v.fase==="jornal"&&v.tchauAte>performance.now()&&!v.carregando&&Le.RightArm&&i.ikBraco){let Q=performance.now();Le.RightArm.getWorldPosition(We),pt.set(-Math.cos(t.yaw),0,Math.sin(t.yaw)),Oe.copy(We).addScaledVector(pt,.3+Math.sin(Q/110)*.13).add(We.set(Math.sin(t.yaw)*.12,.45,Math.cos(t.yaw)*.12)),i.ikBraco([Le.RightArm,Le.RightForeArm,Le.RightHand],Oe,pt)}if(v.carregando&&t.estado!=="andar"&&Bi(),st&&(st.visible=!t.caminhao),v.carregando&&Ve.e&&Ve.d){Ve.e.getWorldPosition(Wn),Ve.d.getWorldPosition(Cs);let Q=v.carregando;Q.position.copy(Wn).add(Cs).multiplyScalar(.5),Q.position.x+=Math.sin(t.yaw)*.06,Q.position.z+=Math.cos(t.yaw)*.06,Q.position.y+=.02,Q.rotation.set(0,t.yaw,0)}for(let Q=v.voos.length-1;Q>=0;Q--){let Y=v.voos[Q];if(Y.t+=D,Y.t<0)continue;Y.obj.visible=!0;let Ce=Math.min(1,Y.t/Y.dur);Y.obj.position.lerpVectors(Y.de,Y.para,Ce),Y.obj.position.y+=Math.sin(Math.PI*Ce)*Y.h,Y.gira&&(Y.obj.rotation.x+=D*7,Y.obj.rotation.y+=D*3),Ce>=1&&(v.voos.splice(Q,1),Y.fim&&Y.fim(Y.obj))}return!0});function Mt(D){if(!D||D.tipo!=="presente")return;let Q=I(D);setTimeout(()=>{if(D.evento||v.fim)return;if(v.fase==="moto"){let Je=Math.max(1,(Number(D.moedas)||1)*(Number(D.qtd)||1)),nt=Ue.chegam(D,Je);if(nt<=0)return;ye(),Se("\u{1F64B} "+(D.nome||"").slice(0,16)+(nt>1?" trouxe "+nt+" ajudantes":" trouxe um ajudante")+" +"+nt+" \u{1F41F}","#fda4af");return}if(v.fase==="jornal"){let Je=Math.max(1,(Number(D.moedas)||1)*(Number(D.qtd)||1)),nt=Ue.chegam(D,Je);if(nt<=0)return;let Lt=Math.ceil(nt/W);ye(),Se("\u{1F64B} "+(D.nome||"").slice(0,16)+(Lt>1?" trouxe "+Lt+" ajudantes":" trouxe um ajudante")+" +"+nt+" \u{1F4F0}","#fda4af");return}let Y=Math.min(Q,at());if(Y<=0)return;let Ce=Math.min(8,Math.ceil(Y/W)),Fe=Y;for(let Je=0;Je<Ce;Je++){let nt=Je===Ce-1?Fe:Math.floor(Y/Ce);Fe-=nt,Wu(Je*.2,nt)}ye(),Se("\u{1F381} "+(D.nome||"").slice(0,16)+" +"+Y+" \u{1F4F0}","#fde68a")},250)}function Ge(D){v.boost=performance.now()+4500,Se("\u{1F4AA} "+(D&&D.nome||"").slice(0,16),"#86efac")}function Tt(D,Q){if(v.fase==="moto"&&ue&&ue.M.ativo)return ue.camera(D,Q);let Y=B+(t.pos.x-B)*.75;return D.set(Y,t.pos.y+4.1,t.pos.z+6.4),Q.set(Y-.3,1,t.pos.z-3),[D,Q]}let cn=(D,Q)=>v.fase==="jornal"&&D>f-10.5&&D<f+10.5&&Q>C-8&&Q<R+4;return Pt(),yt(),U(),ue=tg(i,{rotulos:X,J:v,anim:Un,pop:Se,aviso:we,placar:U,ruido:S,guarda:K,fimEntregas:()=>G()}),t.pos.set((m+x)/2,.16,E.z-2),t.yaw=0,t.yawAlvo=0,setTimeout(()=>we(`\u{1F4F0} DIA ${v.nivel}<small>carregar o caminh\xE3o do jornal</small>`,4e3),1500),d.get("piloto")==="1"&&setTimeout(()=>xt(!0),2500),{depoisRender:D=>{ue&&ue.pip(D)},mover:ne,camera:Tt,presente:Mt,torcida:Ge,controleRemoto:ae,piloto:xt,naArea:cn,estado:v,RUA:f,AZ0:C,AZ1:R,AX0:m,AX1:x,irPara:re,moto:()=>ue,tchau:()=>{v.tchauAte=performance.now()+3600},ajudantes:()=>Ue.quantos(),ajudDbg:()=>Ue.dbg(),tropecar:()=>dc("teste"),ajuda:D=>Mt({tipo:"presente",nome:"teste",valor:D,gift:"Rose"}),atrapalha:()=>Mt({tipo:"presente",nome:"teste",gift:"GG"}),zera:()=>{v.nivel=1,v.feitos=0,v.meta=P(1),K(),Ze(),yt(),U()}}}var fn=36,_i=20,Rt=fn+_i,hn=4,Tr=4,$i=_i/2,xi=$i-Tr,Wt=i=>(i-hn/2)*Rt,Wd=1984;function Xe(){return Wd=Wd*16807%2147483647,(Wd-1)/2147483646}var Qn=i=>i[Math.floor(Xe()*i.length)],Vt=(i,e)=>i+Xe()*(e-i);function Qi(i,e,t,n=!0){let s=i*e<=65536?2:1,r=document.createElement("canvas");r.width=i*s,r.height=e*s;let o=r.getContext("2d");o.scale(s,s),t(o,i,e);let a=new yn(r);return a.colorSpace=It,n&&(a.wrapS=a.wrapT=pi),a.anisotropy=8,a}function To(i,e,t,n,s=900){for(let r=0;r<s;r++)i.fillStyle=`rgba(${Xe()<.5?"0,0,0":"255,255,255"},${Xe()*n})`,i.fillRect(Xe()*e,Xe()*t,Vt(1,3),Vt(1,3))}function cg(i,e,t,n,s){i.fillStyle=s,i.fillRect(0,0,e,t);let r=6,o=16;for(let a=0,l=0;a<t;a+=r,l++)for(let c=l%2*-o/2;c<e;c+=o){let u=Vt(-14,14);i.fillStyle=Yd(n,u),i.fillRect(c+1,a+1,o-1.5,r-1.5)}}function Yd(i,e){let t=new He(i);return t.offsetHSL(0,0,e/255),"#"+t.getHexString()}var qd=["#8a3b2a","#7a4a36","#9b5a3c","#6b3a2e","#a0705a","#5e4a42","#8c6046"];function og(i,e,t){return Qi(128,128,(n,s,r)=>{cg(n,s,r,i,"#5a5048");let o=34,a=26,l=60,c=74;n.fillStyle=e,n.fillRect(o-6,a-8,l+12,8),n.fillStyle=Yd(e,-30),n.fillRect(o-5,a+c,l+10,7),n.fillStyle="#e9e2cf",n.fillRect(o,a,l,c);let u=t?"#f2c66b":Qn(["#24303f","#2c3a4a","#1f2833","#34404d"]);n.fillStyle=u,n.fillRect(o+4,a+4,l-8,c/2-6),n.fillRect(o+4,a+c/2+2,l-8,c/2-6),!t&&Xe()<.5&&(n.fillStyle=Qn(["#c9b48a","#a9c2c9","#d8a07a","#9c8f7a"]),n.fillRect(o+4,a+4,l-8,Vt(10,30))),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(o+8,a+8,8,c/2-14),To(n,s,r,.12,500)})}var xE=[["DELI","#c0392b"],["PIZZA","#1e7a3a"],["BARBER","#2054a8"],["LAUNDRY","#6a3d9a"],["RECORDS","#d35400"],["BODEGA","#b8860b"],["SHOES","#7f1d1d"],["DINER","#0f766e"],["GROCERY","#9a3412"],["ARCADE","#7c3aed"],["VIDEO","#be185d"],["DONUTS","#c2410c"]];function _E(i,e){return Qi(256,128,(t,n,s)=>{cg(t,n,s,Qn(qd),"#4e463f"),t.fillStyle="#1b1b1b",t.fillRect(10,30,236,98),t.fillStyle=e,t.fillRect(6,4,244,28),t.fillStyle="#fff6d8",t.font="bold 22px Impact, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,128,19);for(let r=0;r<16;r++)t.fillStyle=r%2?"#f5f0e6":e,t.fillRect(8+r*15,32,15,12);t.fillStyle=Xe()<.5?"#3a4a55":"#4b4030",t.fillRect(16,50,150,72),t.fillStyle="rgba(255,220,150,.55)",t.fillRect(16,50,150,72),t.fillStyle="#d9d0b8",t.fillRect(16,84,150,3);for(let r=0;r<6;r++)t.fillStyle=Qn(["#e74c3c","#f1c40f","#2ecc71","#3498db","#ecf0f1"]),t.fillRect(Vt(22,150),Vt(92,112),10,12);t.fillStyle="#2b2018",t.fillRect(180,50,52,78),t.fillStyle="#41505c",t.fillRect(186,56,40,34),To(t,n,s,.1,600)})}function yE(){return Qi(128,128,(i,e,t)=>{i.fillStyle="#8b8f94",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=6)i.fillStyle="#6f7378",i.fillRect(0,n,e,2);To(i,e,t,.2,700)})}var vE=["FRESH","DEF","BX84","KING","BOOM","JULIUS","CREW","RAD","WILD","BEAT","DOPE","TIO","FUNK","JAM","SUPER"];function ME(){return Qi(256,128,(i,e,t)=>{i.clearRect(0,0,e,t);let n=Qn(vE),s=Qn(["#ff3b6b","#22d3ee","#facc15","#a3e635","#fb923c","#c084fc","#f472b6"]),r=Qn(["#ffffff","#fde047","#38bdf8","#f97316"]);i.save(),i.translate(128,66),i.rotate(Vt(-.12,.12)),i.font=`bold ${n.length>5?50:64}px Impact, Arial Black, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=16,i.strokeStyle="#111",i.strokeText(n,4,5),i.lineWidth=9,i.strokeStyle=r,i.strokeText(n,0,0);let o=i.createLinearGradient(0,-30,0,30);o.addColorStop(0,s),o.addColorStop(1,Yd(s,-60)),i.fillStyle=o,i.fillText(n,0,0),i.restore();for(let a=0;a<7;a++)i.fillStyle=s,i.fillRect(Vt(40,210),Vt(80,96),3,Vt(8,30));for(let a=0;a<4;a++)i.fillStyle="#fff",i.beginPath(),i.arc(Vt(30,230),Vt(20,110),3,0,7),i.fill()},!1)}function EE(){return Qi(256,256,(i,e,t)=>{i.fillStyle="#3a3a3d",i.fillRect(0,0,e,t),To(i,e,t,.18,4e3);for(let n=0;n<6;n++){i.strokeStyle="rgba(20,20,20,.5)",i.lineWidth=1,i.beginPath();let s=Xe()*e,r=Xe()*t;i.moveTo(s,r);for(let o=0;o<6;o++)s+=Vt(-20,20),r+=Vt(-20,20),i.lineTo(s,r);i.stroke()}for(let n=0;n<5;n++)i.fillStyle="rgba(25,25,28,.6)",i.beginPath(),i.ellipse(Xe()*e,Xe()*t,Vt(8,30),Vt(5,15),Xe(),0,7),i.fill()})}function SE(){return Qi(128,128,(i,e,t)=>{i.fillStyle="#9d9a92",i.fillRect(0,0,e,t),To(i,e,t,.12,1500),i.strokeStyle="#7b7870",i.lineWidth=2,i.strokeRect(1,1,e-2,t-2),i.fillStyle="rgba(60,55,50,.25)",i.beginPath(),i.arc(Vt(20,100),Vt(20,100),Vt(3,9),0,7),i.fill()})}function ag(){return Qi(64,64,(i,e,t)=>{i.clearRect(0,0,e,t),i.strokeStyle="#b9bec4",i.lineWidth=2,i.beginPath(),i.moveTo(0,0),i.lineTo(e,t),i.moveTo(e,0),i.lineTo(0,t),i.stroke()})}function bE(){return Qi(512,512,(i,e,t)=>{i.fillStyle="#4b5a4f",i.fillRect(0,0,e,t),To(i,e,t,.15,3e3),i.strokeStyle="#e8e2c8",i.lineWidth=5,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t/2),i.lineTo(e-30,t/2),i.stroke(),i.beginPath(),i.arc(e/2,t/2,50,0,7),i.stroke();for(let n of[30,t-30])i.strokeRect(e/2-60,n===30?30:t-170,120,140),i.beginPath(),i.arc(e/2,n===30?170:t-170,60,0,7),i.stroke()},!1)}function ci(){return Qi(64,64,(i,e,t)=>{let n=i.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function Xd(i,e,t,n,s,r,o,a,l=0){let c=new ct(i,e,t),u=c.attributes.uv,h=c.attributes.normal;for(let d=0;d<u.count;d++){let f=Math.abs(h.getX(d)),m=Math.abs(h.getY(d)),x=1,p=1;m>.5?(x=i/n,p=t/n):f>.5?(x=t/n,p=e/s):(x=i/n,p=e/s),u.setXY(d,u.getX(d)*x,u.getY(d)*p)}return l&&c.rotateY(l),c.translate(r,o,a),c}function Nt(i,e,t,n,s,r,o=0){let a=new ct(i,e,t);return o&&a.rotateY(o),a.translate(n,s,r),a}function Ji(i,e,t,n,s,r,o=8){let a=new $t(i,e,t,o);return a.translate(n,s,r),a}function wE(i){return i.map(e=>{let t=e.index?e.toNonIndexed():e;for(let n of Object.keys(t.attributes))["position","normal","uv"].includes(n)||t.deleteAttribute(n);return t})}function Cn(i,e,t){if(!i.length)return null;let n=new xe(Ss(wE(i)),e);return n.matrixAutoUpdate=!1,n.updateMatrix(),t.add(n),n}function lg(i){let e={steam:[],lampHeads:[],semaforos:[]},t=oe=>new Yn(oe),n=Qi(4,512,(oe,pe,me)=>{let ve=oe.createLinearGradient(0,0,0,me);ve.addColorStop(0,"#3a4f9a"),ve.addColorStop(.45,"#9a78b8"),ve.addColorStop(.72,"#f6a473"),ve.addColorStop(.86,"#ffd08f"),ve.addColorStop(1,"#ffe3b5"),oe.fillStyle=ve,oe.fillRect(0,0,pe,me)},!1);i.background=n,i.fog=new la(15776658,32,120);let s=EE();s.repeat.set(60,60);let r=new xe(new Gt(500,500),t({map:s}));r.rotation.x=-Math.PI/2,i.add(r);let o=[];for(let oe=0;oe<9;oe++)o.push(t({map:og(Qn(qd),Qn(["#d8cfb8","#c9c2b0","#e6dcc6","#8d8577"]),!1)}));let a=[];for(let oe=0;oe<3;oe++)a.push(t({map:og(Qn(qd),"#d8cfb8",!0),emissive:new He(5583633)}));let l=xE.map(([oe,pe])=>t({map:_E(oe,pe)}));l.forEach(oe=>oe.userData.geos=[]),o.concat(a).forEach(oe=>{oe.userData.geos=[]});let c=t({map:yE()});c.userData.geos=[];let u=[],h=[],d=[],f=[],m=[],x=[],p=[],g=[],M=[],w=[],E=[],C=[],R=[],_=[],T=[],H=[],O=SE();O.repeat.set(1,1);let V=[];for(let oe=0;oe<10;oe++)V.push(new Yn({map:ME(),transparent:!0,alphaTest:.05,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));let B=V.map(()=>[]),q=[1,2],v=[];for(let oe=-2;oe<=hn+1;oe++)v.push(oe);for(let oe of v)for(let pe of v){let me=Wt(oe)+_i/2,ve=Wt(pe)+_i/2,be=me+fn,Qe=ve+fn,Ye=(me+be)/2,De=(ve+Qe)/2;x.push(Xd(fn+2*xi,.16,fn+2*xi,3*(fn+2*xi)/(fn+6),3*(fn+2*xi)/(fn+6),Ye,.08,De)),p.push(Nt(fn+2*xi+.2,.17,.25,Ye,.085,ve-xi-.05),Nt(fn+2*xi+.2,.17,.25,Ye,.085,Qe+xi+.05),Nt(.25,.17,fn+2*xi+.2,me-xi-.05,.085,De),Nt(.25,.17,fn+2*xi+.2,be+xi+.05,.085,De));let Ne=oe===q[0]&&pe===q[1],ze=oe<0||pe<0||oe>=hn||pe>=hn,ut=[{ax:"x",from:me,to:be,fixed:ve,out:-1},{ax:"x",from:me,to:be,fixed:Qe,out:1},{ax:"z",from:ve+12,to:Qe-12,fixed:me,out:-1},{ax:"z",from:ve+12,to:Qe-12,fixed:be,out:1}];for(let fe of ut){if(Ne&&fe.out===-1)continue;let vt=fe.from;for(;vt<fe.to-3;){let ht=Math.min(Vt(6,10),fe.to-vt);fe.to-vt-ht<4&&(ht=fe.to-vt);let Ct=Math.floor(Vt(3,6)),Ft=3.2,Dt=Ct*Ft+(Xe()<.3?1.5:0),k=12,at=vt+ht/2,yt=fe.ax==="x"?0:Math.PI/2,st=fe.ax==="x"?at:fe.fixed-fe.out*k/2,Te=fe.ax==="x"?fe.fixed-fe.out*k/2:at,Pt=ye=>fe.ax==="x"?ye:fe.fixed+fe.out*0,je=Xe()<.12,Ze=Qn(je?a:o),L=Xe()<.42,S=L?Dt-4:Dt,J=L?4+S/2:Dt/2,Me=fe.ax==="x"?ht:k,ge=fe.ax==="x"?k:ht;Ze.userData.geos.push(Xd(Me,S,ge,3,Ft,st,J,Te));let Pe=ye=>fe.ax==="x"?[at,fe.fixed+fe.out*ye]:[fe.fixed+fe.out*ye,at];if(L){let ye=Xe()<.18?c:Qn(l),ee=new ct(ht,4,k),se=ee.attributes.uv,Ee=ee.attributes.normal;for(let ie=0;ie<se.count;ie++)(fe.ax==="x"?Math.abs(Ee.getZ(ie)):Math.abs(Ee.getX(ie)))>.5?ye===c&&se.setXY(ie,se.getX(ie)*ht/3,se.getY(ie)*1.3):se.setXY(ie,se.getX(ie)*.05,.5+se.getY(ie)*.05);ee.rotateY(yt),ee.translate(st,2,Te),ye.userData.geos.push(ee);let[U,ce]=Pe(.6);u.push(Nt(fe.ax==="x"?ht:1.2,.15,fe.ax==="x"?1.2:ht,U,3.8,ce))}else if(!ze&&Xe()<.8){let ee=Vt(-ht/4,ht/4);for(let U=0;U<5;U++){let ce=1.15-U*.21,ie=.25*(U+1),Se=fe.ax==="x"?[at+ee,fe.fixed+fe.out*ce/2]:[fe.fixed+fe.out*ce/2,at+ee];f.push(Nt(fe.ax==="x"?1.8:ce,ie,fe.ax==="x"?ce:1.8,Se[0],ie/2,Se[1]))}let se=fe.ax==="x"?[at+ee-1.8/2,fe.fixed+fe.out*.58]:[fe.fixed+fe.out*.58,at+ee-1.8/2],Ee=fe.ax==="x"?[at+ee+1.8/2,fe.fixed+fe.out*.58]:[fe.fixed+fe.out*.58,at+ee+1.8/2];for(let U of[se,Ee])d.push(Nt(fe.ax==="x"?.05:1.15,.05,fe.ax==="x"?1.15:.05,U[0],1.6,U[1]),Nt(.05,1,.05,U[0],1.1,U[1]))}if(h.push(Nt(Me+.5,.5,ge+.5,st,Dt+.25,Te)),u.push(Nt(Me-.2,.1,ge-.2,st,Dt+.52,Te)),!ze&&Xe()<.22){let ye=st+Vt(-2,2),ee=Te+Vt(-2,2),se=Dt+.5;m.push(Ji(1.3,1.3,2.4,ye,se+2.6,ee,10));let Ee=new oi(1.45,1,10);Ee.translate(ye,se+4.3,ee),m.push(Ee);for(let[U,ce]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.push(Nt(.12,1.4,.12,ye+U*.9,se+.7,ee+ce*.9))}if(!ze&&Ct>=3&&Xe()<.45){let ye=Math.min(ht-1.5,4),ee=at+Vt(-(ht-ye)/2+.3,(ht-ye)/2-.3);for(let se=1;se<Ct;se++){let Ee=se*Ft+(L?1:0)+.1,U=fe.ax==="x"?[ee,fe.fixed+fe.out*.6]:[fe.fixed+fe.out*.6,ee];d.push(Nt(fe.ax==="x"?ye:1.2,.07,fe.ax==="x"?1.2:ye,U[0],Ee,U[1]));let ce=fe.ax==="x"?[ee,fe.fixed+fe.out*1.18]:[fe.fixed+fe.out*1.18,ee];d.push(Nt(fe.ax==="x"?ye:.04,.04,fe.ax==="x"?.04:ye,ce[0],Ee+.9,ce[1]));for(let we=-1;we<=1;we++){let F=fe.ax==="x"?[ee+we*ye/2,ce[1]]:[ce[0],ee+we*ye/2];d.push(Nt(.04,.9,.04,F[0],Ee+.45,F[1]))}new ct(.5,.06,3.6).rotateX(Math.atan2(Ft,ye-.6)*0);let Se=new ct(ye*.85,.06,.5);Se.rotateZ((se%2?1:-1)*Math.atan2(Ft,ye*.85)),fe.ax==="z"&&Se.rotateY(Math.PI/2);let Re=fe.ax==="x"?[ee,fe.fixed+fe.out*.85]:[fe.fixed+fe.out*.85,ee];Se.translate(Re[0],Ee-Ft/2,Re[1]),se>1&&d.push(Se)}}if(!ze&&!L&&Xe()<.35){let ye=Math.floor(Xe()*V.length),ee=new Gt(Math.min(ht-1,5),2.5),se=fe.ax==="x"?fe.out>0?0:Math.PI:fe.out>0?Math.PI/2:-Math.PI/2;ee.rotateY(se);let Ee=fe.ax==="x"?[at+Vt(-ht/5,ht/5),fe.fixed+fe.out*.03]:[fe.fixed+fe.out*.03,at+Vt(-ht/5,ht/5)];ee.translate(Ee[0],1.7,Ee[1]),B[ye].push(ee)}vt+=ht}}if(Ne){let fe=new xe(new Gt(fn-2,fn/2+6),t({map:bE()}));fe.rotation.x=-Math.PI/2,fe.position.set(Ye,.17,ve+(fn/2+6)/2+.5),i.add(fe);let vt=ag();vt.repeat.set(30,4);let ht=new Yn({map:vt,transparent:!0,alphaTest:.3,side:Kt}),Ct=fn-1,Ft=4;for(let[k,at,yt,st]of[[Ct,Ye,ve+.5,0],[Ct/2+6,me+.5,ve+(Ct/2+6)/2,Math.PI/2],[Ct/2+6,be-.5,ve+(Ct/2+6)/2,Math.PI/2]]){let Te=new Gt(k,Ft);Te.rotateY(st),Te.translate(at,Ft/2+.16,yt),T.push(Te)}for(let k=0;k<=12;k++)H.push(Ji(.05,.05,4.2,me+.5+k*(Ct/12),2.1,ve+.5));for(let k of[ve+3,ve+fn/2+4]){H.push(Ji(.1,.1,3.6,Ye,1.8,k+(k===ve+3?-1:1))),E.push(Nt(1.8,1.1,.08,Ye,3.6,k));let at=new Ri(.25,.025,6,14);at.rotateX(Math.PI/2),at.translate(Ye,3.15,k+(k===ve+3?.35:-.35)),w.push(at)}let Dt=Xd(fn-4,4.5,.4,3,3.2,Ye,2.25,ve+fn/2+7);o[0].userData.geos.push(Dt);for(let k=0;k<4;k++){let at=new Gt(6.5,3.2);at.rotateY(Math.PI),at.translate(me+5+k*8.5,2.2,ve+fn/2+6.78),B[k*3%B.length].push(at)}}}let W=Wt(-2)-Rt/2,X=Wt(hn+2)+Rt/2;for(let oe=-2;oe<=hn+2;oe++){let pe=Wt(oe);for(let me=W;me<X;me+=5)v.concat([hn+2]).some(be=>Math.abs(me+1.5-Wt(be))<_i/2+1)||(g.push(Nt(.14,.02,3,pe-.12,.015,me+1.5),Nt(.14,.02,3,pe+.12,.015,me+1.5)),g.push(Nt(3,.02,.14,me+1.5,.015,pe-.12),Nt(3,.02,.14,me+1.5,.015,pe+.12)))}for(let oe=0;oe<=hn;oe++)for(let pe=0;pe<=hn;pe++){let me=Wt(oe),ve=Wt(pe);for(let Ne=-3;Ne<=3;Ne++){let ze=$i-1.8;M.push(Nt(.5,.02,2,me+Ne*1.05,.016,ve-ze),Nt(.5,.02,2,me+Ne*1.05,.016,ve+ze)),M.push(Nt(2,.02,.5,me-ze,.016,ve+Ne*1.05),Nt(2,.02,.5,me+ze,.016,ve+Ne*1.05))}for(let[Ne,ze]of[[1,1],[-1,-1]]){let ut=me+Ne*(Tr+.3),fe=ve+ze*(_i/2+1.2);R.push(Ji(.09,.12,6.5,ut,3.25,fe,6),Nt(1.6,.08,.08,ut-Ne*.8,6.4,fe));let vt=Nt(.6,.2,.35,ut-Ne*1.5,6.3,fe);_.push(vt),e.lampHeads.push(new b(ut-Ne*1.5,6.15,fe))}for(let[Ne,ze,ut]of[[-1,-1,0],[1,1,1]]){let fe=me+Ne*(Tr+.3),vt=ve+ze*(Tr+.3);R.push(Ji(.07,.07,3.4,fe,1.7,vt,6)),R.push(Nt(.38,1.05,.32,fe,3.6,vt)),e.semaforos.push({x:fe,z:vt,axis:ut,face:ut?[0,-ze]:[-Ne,0]})}let be=me+(Tr+.3),Qe=ve-_i/2-6;w.push(Ji(.17,.2,.7,be,.5,Qe,8),Ji(.12,.12,.2,be,.95,Qe,8),Nt(.5,.1,.1,be,.65,Qe));let Ye=me-($i-.5),De=ve+_i/2+7;E.push(Ji(.32,.28,.95,Ye,.64,De,10),Ji(.35,.35,.08,Ye,1.14,De,10)),(oe+pe)%2===0&&C.push(Nt(.55,1.1,.5,me+($i-.45),.7,ve+_i/2+4),Ji(.28,.28,.55,me+($i-.45),1.25,ve+_i/2+4)),e.steam.push(new b(me+Vt(-2,2),.1,ve+Vt(-2,2)))}Cn(x,t({map:O}),i),Cn(p,t({color:8815484}),i),Cn(g,t({color:14266938}),i),Cn(M,t({color:14276300}),i);for(let oe of o.concat(a,l,[c]))Cn(oe.userData.geos,oe,i);if(Cn(h,t({color:5983298}),i),Cn(u,t({color:3880757}),i),Cn(d,t({color:1907999}),i),Cn(f,t({color:7230534}),i),Cn(m,t({color:7031603}),i),Cn(w,t({color:11740702}),i),Cn(E,t({color:8159622}),i),Cn(C,t({color:2051724}),i),Cn(R,t({color:3095091}),i),Cn(_,new Et({color:16765834}),i),Cn(H,t({color:5922659}),i),T.length){let oe=ag();oe.repeat.set(24,4),Cn(T,new Yn({map:oe,transparent:!0,alphaTest:.3,side:Kt}),i)}V.forEach((oe,pe)=>Cn(B[pe],oe,i));let P=ci(),Z=new Zt().setFromPoints(e.lampHeads),N=new ds(Z,new Vi({map:P,color:16760944,size:3,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:Ci,opacity:.55,fog:!0}));N.matrixAutoUpdate=!1,i.add(N);let I=new sn(.1,8,6),K=e.semaforos.length*3,ue=new Rn(I,new Et({color:16777215}),K),he=new tt;e.semaforos.forEach((oe,pe)=>{for(let me=0;me<3;me++)he.makeTranslation(oe.x+(oe.axis,0),3.95-me*.33,oe.z),ue.setMatrixAt(pe*3+me,he.multiply(new tt().makeScale(2.1,1,2.1)))}),i.add(ue);let j=[new He(3805200),new He(3813392),new He(1063448)],de=[new He(16724e3),new He(16760864),new He(3211104)],_e=-1;return e.atualizaSemaforos=oe=>{let pe=oe%20,me=pe<8?0:pe<10?1:pe<18?2:3;me!==_e&&(_e=me,e.semaforos.forEach((ve,be)=>{let Qe=ve.axis===0&&me===0||ve.axis===1&&me===2,Ye=ve.axis===0&&me===1||ve.axis===1&&me===3,De=Qe?2:Ye?1:0;for(let Ne=0;Ne<3;Ne++)ue.setColorAt(be*3+Ne,Ne===De?de[Ne]:j[Ne])}),ue.instanceColor.needsUpdate=!0)},e.atualizaSemaforos(0),e}function ug(i,e){let t=[],n=new ct(4.6,.7,1.9);n.translate(0,.65,0);let s=new ct(2.5,.6,1.75);s.translate(-.25,1.3,0);let r=new ct(2.3,.45,1.8);r.translate(-.25,1.3,0);let o=Ss([Nt(.15,.25,1.95,2.33,.45,0),Nt(.15,.25,1.95,-2.33,.45,0)]),a=new $t(.36,.36,.28,10);a.rotateX(Math.PI/2);let l=Ss([[1.45,.9],[1.45,-.9],[-1.45,.9],[-1.45,-.9]].map(([M,w])=>a.clone().translate(M,.36,w))),c=Ss([Nt(.06,.16,.4,2.31,.75,.65),Nt(.06,.16,.4,2.31,.75,-.65)]),u=(M,w)=>{let E=new Rn(M,w,e);return E.instanceMatrix.setUsage(Fa),i.add(E),t.push(E),E},h=u(n,new Yn({color:16777215}));u(s,new Yn({color:16777215})),u(r,new Yn({color:1845043})),u(o,new Yn({color:13225168})),u(l,new Yn({color:1381653})),u(c,new Et({color:16773568}));let d=[8007199,9071931,3100495,5972787,14207909,3955322,7356948,10234410,2973246,11570519,4605514,2046559];for(let M=0;M<e;M++){let w=new He(Qn(d));t[0].setColorAt(M,w),t[1].setColorAt(M,M%3===0?new He(15262416):w)}t[0].instanceColor.needsUpdate=!0,t[1].instanceColor.needsUpdate=!0;let f=new tt,m=new ft,x=new b(1,1,1),p=new b(0,1,0),g=new b;return{set(M,w,E,C){m.setFromAxisAngle(p,C),f.compose(g.set(w,0,E),m,x);for(let R of t)R.setMatrixAt(M,f)},commit(){for(let M of t)M.instanceMatrix.needsUpdate=!0}}}var Ui=new URLSearchParams(location.search),tf={};try{tf=JSON.parse(localStorage.getItem("tioJulius")||"{}")}catch{}var Jt={usuario:(Ui.get("user")||tf.usuario||"").replace(/^@/,""),voz:Ui.get("voz")||tf.voz||"",auto:Ui.get("auto")==="1",demo:Ui.get("demo")==="1",jogo:Ui.get("jogo")==="1"},lt=null;Jt.jogo&&document.documentElement.classList.add("modo-jogo");var Nn=new ou({antialias:!0,powerPreference:"high-performance"}),Ys=1;Nn.setPixelRatio(Ys);var _u=document.getElementById("palco"),wn=0,Gn=0;function Ug(){Gn=innerHeight,wn=Math.round(Gn*9/16),wn>innerWidth&&(wn=innerWidth,Gn=Math.round(wn*16/9)),_u.style.width=wn+"px",_u.style.height=Gn+"px",_u.style.setProperty("--u",wn/100+"px")}Ug();Nn.setSize(wn,Gn);Nn.outputColorSpace=It;Nn.toneMapping=Aa;Nn.toneMappingExposure=1.12;document.getElementById("cena").appendChild(Nn.domElement);var et=new ur,on=new gn(58,9/16,.1,130);addEventListener("resize",()=>{Ug(),Nn.setSize(wn,Gn),bn=0});et.add(new Ma(16770760,6247778,1.75));var Fg=new Vs(16761482,2.6);Fg.position.set(-60,45,-30);et.add(Fg);var Za=new Vs(16773600,1);et.add(Za);et.add(Za.target);{let i=new Eo(Nn);et.environment=i.fromScene(new hu,.04).texture,et.environmentIntensity=.3,i.dispose()}var nf=lg(et),Og=6.6,ka=4.9,gf=[[1,0],[-1,0],[0,1],[0,-1]];function Fu(i,e,t){return{i:e,j:t,d:[1,0],pts:[],off:i}}function Mi(i,e=!0){let t=gf.filter(([x,p])=>{let g=i.i+x,M=i.j+p;return!(g<0||M<0||g>hn||M>hn||e&&x===-i.d[0]&&p===-i.d[1])}),n=t.find(x=>x[0]===i.d[0]&&x[1]===i.d[1]);(!n||Xe()<.45)&&(n=t[Math.floor(Xe()*t.length)]);let s=i.d,r=i.off,o=Math.abs(r),a=new Ke(Wt(i.i),Wt(i.j)),l=new Ke(n[0],n[1]),c=new Ke(-l.y,l.x),u=new Ke(-s[1],s[0]),h=new Ke(s[0],s[1]),d=s[0]===-n[1]&&s[1]===n[0],f=n[0]===-s[1]&&n[1]===s[0];i.pts.length&&(r>0&&d||r<0&&f)&&i.pts.push(a.clone().addScaledVector(u,r).addScaledVector(h,o)),i.pts.push(a.clone().addScaledVector(c,r).addScaledVector(l,o)),i.i+=n[0],i.j+=n[1],i.d=n;let m=new Ke(Wt(i.i),Wt(i.j));i.pts.push(m.clone().addScaledVector(c,r).addScaledVector(l,-o))}var y={obj:null,mixer:null,acts:{},pos:new b,yaw:0,speed:0,walker:Fu(Og,1,1),estado:"andar",fimDanca:0,cabeca:null,falando:!1,topo:1.9},rc=!1;new Li().load(window.MODELO||"models/tio.glb",i=>{let e=i.scene;y.malhas=[],e.traverse(h=>{h.isMesh&&(h.frustumCulled=!1,y.malhas.push(h),h.material&&(h.material.metalness=0,h.material.roughness=.72)),h.isBone&&/Head$/.test(h.name)&&(y.cabeca=h),h.isBone&&/Spine2$/.test(h.name)&&(y.peito=h),h.isBone&&/(Spine2|Spine1|Spine|Hips|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg|LeftArm|RightArm)$/.test(h.name)&&(y.ossosMancha=y.ossosMancha||[]).push(h)});try{let h=y.malhas.find(d=>d.isSkinnedMesh);y.boca=h&&eg(h)}catch(h){console.warn("boca: "+h.message)}e.updateMatrixWorld(!0);let t=new un().setFromObject(e,!0),s=1.78/(t.max.y-t.min.y),r=new _t;e.scale.multiplyScalar(s),e.position.y=-t.min.y*s,r.add(e),et.add(r),y.obj=r,y.mixer=new vs(e);let o=1;e.traverse(h=>{h.name==="Armature"&&(o=h.scale.x)});for(let h of i.animations){if(/^(andar|virar|cambalhota|saltando|levantando|cancan|silly|salsa|maraschino)/.test(h.name)){for(let f of h.tracks)if(/Hips\.position$/.test(f.name)){let m=f.values,x=m.length;h.name==="andar"&&(y.passo=Math.abs(m[x-2]-m[1])*o*s/h.duration);for(let p=0;p<x;p+=3)m[p]=m[0],m[p+1]=m[1]}}if(h.name==="debatendo"){let f=i.animations.find(m=>m.name==="bravo")?.tracks.find(m=>/Hips\.position$/.test(m.name));for(let m of h.tracks)if(/Hips\.position$/.test(m.name)){let x=m.values,p=f?f.values:x;for(let g=0;g<x.length;g+=3)x[g]=p[0],x[g+1]=p[1],x[g+2]=p[2]}}let d=y.mixer.clipAction(h);y.acts[h.name]=d,(Ou[h.name]?.once||/^(saltando|levantando)$/.test(h.name))&&(d.setLoop(Gs,1),d.clampWhenFinished=!0)}y.clips=i.animations;let a=null;e.traverse(h=>{h.isBone&&/Hips$/.test(h.name)&&(a=h)});{let h=[[/(Left|Right)ToeBase$/,0],[/(Left|Right)Foot$/,0],[/(Left|Right)Leg$/,.06],[/(Left|Right)Hand$/,.03],[/Head$/,.13],[/Spine2$/,.11],[/Hips$/,.1]];y.ossosChao=[],e.traverse(x=>{if(!x.isBone)return;let p=h.find(([g])=>g.test(x.name));p&&y.ossosChao.push({o:x,f:p[1],pe:p[1]===0})});let d=y.acts.bravo||y.acts.andar;d&&(d.reset().play(),y.mixer.update(.1),r.updateMatrixWorld(!0));let f=new b,m=9;for(let x of y.ossosChao)x.pe&&(m=Math.min(m,r.worldToLocal(x.o.getWorldPosition(f)).y));y.peChao=m<9?m:0,d&&(d.stop(),y.mixer.update(0));for(let x of y.ossosChao)x.pe&&(x.f=y.peChao-.01)}if(y.acts.sentar&&a){y.acts.sentar.reset().play(),y.mixer.update(1.2),r.updateMatrixWorld(!0);let h=r.worldToLocal(a.getWorldPosition(new b));y.acts.sentar.stop(),y.mixer.update(0);let d=Math.max(.25,h.y-.13);Ts=xf(d),Ts.position.set(h.x,d/2,h.z-.06),Ts.visible=!1,r.add(Ts),console.log("altura do caixote",d.toFixed(2))}{r.updateMatrixWorld(!0);let h=new b,d=-9,f=9;for(let x of y.malhas){let p=x.geometry.attributes.position;for(let g=0;g<p.count;g+=3)h.fromBufferAttribute(p,g),x.boneTransform?x.boneTransform(g,h):x.applyBoneTransform&&x.applyBoneTransform(g,h),h.applyMatrix4(x.matrixWorld),r.worldToLocal(h),h.y>1.22&&h.y<1.42&&Math.abs(h.x)<.12&&(d=Math.max(d,h.z),f=Math.min(f,h.z))}y.peitoZ=d>-9?d:.18,console.log("frente do peito",d.toFixed(3),"costas",f.toFixed(3));let m=new Map;for(let x of y.malhas){let p=x.geometry.attributes.position;for(let g=0;g<p.count;g+=2){if(h.fromBufferAttribute(p,g),x.boneTransform?x.boneTransform(g,h):x.applyBoneTransform&&x.applyBoneTransform(g,h),h.applyMatrix4(x.matrixWorld),r.worldToLocal(h),h.y<.5||h.y>1.47||Math.abs(h.x)>.3)continue;let M=Math.round(h.y/.05)+":"+Math.round(h.x/.04);(!m.has(M)||m.get(M)<h.z)&&m.set(M,h.z)}}if(y.frenteCorpo=m,y.cabeca){let x=null;for(let p of y.malhas){let g=p.geometry.attributes.position;for(let M=0;M<g.count;M+=3)h.fromBufferAttribute(g,M),p.boneTransform?p.boneTransform(M,h):p.applyBoneTransform&&p.applyBoneTransform(M,h),h.applyMatrix4(p.matrixWorld),(!x||h.y>x.y)&&(x=h.clone())}x&&(y.topoCabeca=y.cabeca.worldToLocal(x.clone()))}}console.log("velocidade dos p\xE9s",y.passo),y.acts.andar.play();let l=new xe(new Ai(.55,20),new Et({map:ci(),color:0,transparent:!0,opacity:.45,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.18,r.add(l),Mi(y.walker,!1),Mi(y.walker);let c=y.walker.pts.shift();y.pos.set(c.x,.16,c.y);let u=y.walker.pts[0];if(y.yaw=Math.atan2(u.x-c.x,u.y-c.y),rc=!0,Jt.jogo)try{lt=rg({turma:()=>Dn,clonaPessoa:ku,ossosBraco:If,ikBraco:Bo,grito:TS,scene:et,tio:y,trocar:Ut,nodePos:Wt,texturaJornal:Jg,criaCaminhao:Sf,batida:Do,ctxSom:Af,saida:()=>ui(),relata:an,poeira:bu,qs:Ui,anima:ot}),window.__jogo=lt;for(let[h,d,f]of Bu)Math.abs(d-lt.RUA)<6&&f>lt.AZ0-10&&f<lt.AZ1+14&&As.set(h,999,999,0)}catch(h){an("modo jogo falhou: "+h.message)}{let[h,d]=Gg("frente");Lo.copy(h),Eu.copy(d)}document.getElementById("carregando").style.display="none"});var Ou={danca:{dur:9},capoeira:{dur:6.9},flutuar:{dur:7.2},cambalhota:{dur:3.4,once:!0},alongar:{dur:8.6,once:!0},sentar:{dur:8.2,once:!0},bravo:{dur:7.8,once:!0}},Ts=null;function xf(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#9a6b3f",t.fillRect(0,0,128,128);for(let s=0;s<4;s++)t.fillStyle=s%2?"#a87648":"#8f6038",t.fillRect(4,6+s*30,120,24);t.strokeStyle="rgba(60,35,15,.55)",t.lineWidth=3;for(let s=0;s<40;s++){t.beginPath();let r=Math.random()*128;t.moveTo(Math.random()*128,r),t.lineTo(Math.random()*128,r+Math.random()*3),t.stroke()}t.strokeStyle="#5a3a1e",t.lineWidth=8,t.strokeRect(4,4,120,120);let n=new yn(e);return n.colorSpace=It,new xe(new ct(.5,i,.44),new it({map:n,roughness:.9}))}function Uo(i){let e=Ou[i];if(!rc||!e||y.estado==="evento")return;let t=i==="danca"?["danca1","danca2","robo"][Math.floor(Xe()*3)]:i;y.acts[t]&&(y.estado="acao",y.acaoAtual=i,y.restoAcao=e.dur,Ut(t,i==="sentar"?.6:.4),Ts&&(Ts.visible=i==="sentar"))}function TE(){Uo("danca")}function Ut(i,e=.4){let t=y.acts[i];if(t){for(let[n,s]of Object.entries(y.acts))n!==i&&(s.isRunning()?s.fadeOut(e):s.getEffectiveWeight()>0&&s.stop());t.reset().setEffectiveWeight(1).fadeIn(e).play()}}setInterval(()=>{if(!(!y.acts||y.estado!=="andar"||y.falando||Jt.jogo))for(let[i,e]of Object.entries(y.acts))i==="andar"||i==="andar2"||(!e.isRunning()&&e.getEffectiveWeight()>0&&e.stop(),e.isRunning()&&e.getEffectiveWeight()<.01&&e.stop())},2e3);var ec=[],Bg=14,hg=[14039599,8362554,10251070,11053224,6988e3,11546720,14725184,3815994,4170651,15260864,11563200,14711338],dg=[[1,1,1],[1.25,1.18,1.1],[1.55,1.42,1.3],[1.8,1.62,1.45],[.85,.85,.85]];function AE(i,e,t){let n=document.createElement("canvas");n.width=i.width,n.height=i.height;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,n.width,n.height),o=r.data,a=new He(e),l=a.r*255,c=a.g*255,u=a.b*255,h=0,d=0;for(let x=0;x<o.length;x+=16){let p=o[x],g=o[x+1],M=o[x+2];M>p+12&&M>g&&(h+=(p+g+M)/3,d++)}let f=d?h/d:60;for(let x=0;x<o.length;x+=4){let p=o[x],g=o[x+1],M=o[x+2];if(M>p+12&&M>g){let w=Math.min(1.6,(p+g+M)/3/f)*1.15;o[x]=Math.min(255,l*w),o[x+1]=Math.min(255,c*w),o[x+2]=Math.min(255,u*w)}else p>M+18&&p>=g&&(o[x]=Math.min(255,p*t[0]),o[x+1]=Math.min(255,g*t[1]),o[x+2]=Math.min(255,M*t[2]))}s.putImageData(r,0,0);let m=new yn(n);return m.colorSpace=It,m.flipY=!1,m}function RE(i){let e=Ws(i);e.updateMatrixWorld(!0);let t=null;if(e.traverse(d=>{d.isBone&&/Head$/.test(d.name)&&(t=d)}),!t)return null;let n=t.getWorldPosition(new b),s=new b,r=-1e9,o=1e9,a=-1e9,l=[];if(e.traverse(d=>{if(!d.isSkinnedMesh)return;let f=d.geometry.attributes.position;for(let m=0;m<f.count;m+=2)s.fromBufferAttribute(f,m),d.applyBoneTransform(m,s),s.applyMatrix4(d.matrixWorld),s.y>n.y&&Math.abs(s.x-n.x)<n.y*.12&&(l.push(s.clone()),r=Math.max(r,s.y),o=Math.min(o,s.x),a=Math.max(a,s.x))}),!l.length)return null;let c=r-n.y,u=-1e9,h=1e9;for(let d of l)d.y>n.y+c*.3&&d.y<n.y+c*.75&&(u=Math.max(u,d.z),h=Math.min(h,d.z));return{head:t,neck:n.y,top:r,H:c,cx:(o+a)/2,w:a-o,front:u,back:h,cz:(u+h)/2,d:u-h,hx:n.x}}var fg=[2759184,4861466,1118481,9071162,13214298,10132122,6957588];function CE(i,e,t){let n=e.w/2,s=(R,_=.8)=>new it({color:R,roughness:_,metalness:0}),r=new _t,o=R=>Math.floor(Xe()*R),a=fg[o(fg.length)],l=e.top,c=e.cx,u=e.cz,h=e.front,d=t%6,f=["cabelo","bone","chapeu","cabelo","black","careca"][d];if(f==="cabelo"||f==="black"){let R=n*(f==="black"?1.35:1.06),_=new xe(new sn(R,14,10,0,Math.PI*2,0,Math.PI*(f==="black"?.62:.5)),s(a,.95));_.position.set(c,l-R*(f==="black"?.55:.62),u-e.d*.06),_.scale.set(1,f==="black"?1:.8,e.d/e.w*1.05),r.add(_)}else if(f==="bone"){let R=[12597547,2899536,2600544,15844367,16777215][o(5)],_=new xe(new sn(n*1.08,14,8,0,Math.PI*2,0,Math.PI*.5),s(R));_.position.set(c,l-n*.7,u),_.scale.set(1,.75,e.d/e.w*1.08),r.add(_);let T=new xe(new $t(n*.75,n*.75,n*.08,16,1,!1,-Math.PI/2,Math.PI),s(R));T.position.set(c,l-n*.68,h-n*.15),T.scale.set(1,1,1.1),r.add(T)}else if(f==="chapeu"){let R=[3877402,2236962,12098138,5921370][o(4)],_=new xe(new $t(n*1.75,n*1.75,n*.07,20),s(R));_.position.set(c,l-n*.3,u),r.add(_);let T=new xe(new $t(n*.9,n*1.02,n*.85,18),s(R));T.position.set(c,l+n*.08,u),r.add(T);let H=new xe(new $t(n*1.03,n*1.03,n*.16,18),s(1118481));H.position.set(c,l-n*.2,u),r.add(H)}let m=[!0,!1,!0,!1,!1,!0][d]||Xe()<.25,x=["bigode","barba","","barba","bigode","cavanhaque"][d],p=e.neck+e.H*.55,g=e.neck+e.H*.36;if(m){let R=s(1118481,.4),_=n*.24;for(let H of[-1,1]){let O=new xe(new Ri(_,_*.18,6,16),R);O.position.set(c+H*n*.38,p,h+n*.02),r.add(O)}let T=new xe(new ct(n*.25,_*.25,_*.25),R);T.position.set(c,p,h+n*.03),r.add(T);for(let H of[-1,1]){let O=new xe(new ct(_*.2,_*.2,e.d*.55),R);O.position.set(c+H*n*.78,p,h-e.d*.27),r.add(O)}}let M=Xe()<.3?10132122:a;if(x==="bigode"||x==="barba"){let R=new xe(new ct(n*.7,n*.13,n*.12),s(M,.95));R.position.set(c,g-n*.05,h-n*.04),r.add(R)}if(x==="barba"){let R=new xe(new sn(n*.74,12,8,0,Math.PI*2,Math.PI*.55,Math.PI*.45),s(M,.95));R.position.set(c,g-n*.15,u+e.d*.1),R.scale.set(1.05,1.15,e.d/e.w*1.08),r.add(R)}if(x==="cavanhaque"){let R=new xe(new ct(n*.32,n*.42,n*.16),s(M,.95));R.position.set(c,g-n*.62,h-n*.1),r.add(R)}let w=null;i.traverse(R=>{R.isBone&&/Head$/.test(R.name)&&(w=R)});let E=i.scale.clone(),C=i.position.y;i.scale.set(1,1,1),i.position.y=0,i.updateMatrixWorld(!0),i.add(r),i.updateMatrixWorld(!0);for(let R of[...r.children])w&&w.attach(R);i.remove(r),i.scale.copy(E),i.position.y=C}function Hg(){let i=y.walker,e=Math.max(0,Math.min(hn,i.i+Math.floor(Xe()*5)-2)),t=Math.max(0,Math.min(hn,i.j+Math.floor(Xe()*5)-2));return[e,t]}function yu(i){let e=y.walker,t=Xe(),n,s,r,o;t<.7&&e.d?(n=e.i,s=e.j,r=[-e.d[0],-e.d[1]],o=Xe()<.5?-ka:ka,qt.length>=3&&(o=ka)):([n,s]=Hg(),r=gf[Math.floor(Xe()*4)],o=Xe()<.5?-ka:ka),i.walker=Fu(o,n,s),i.walker.d=r;let a=new Ke(Wt(n),Wt(s)),l=new Ke(r[0],r[1]),c=new Ke(-l.y,l.x),u=Math.abs(o),h=n+r[0],d=s+r[1];h<0||d<0||h>hn||d>hn?(Mi(i.walker,!1),Mi(i.walker)):(i.walker.pts.push(a.clone().addScaledVector(c,o).addScaledVector(l,u)),i.walker.i=h,i.walker.j=d,i.walker.pts.push(new Ke(Wt(h),Wt(d)).addScaledVector(c,o).addScaledVector(l,-u)),Mi(i.walker));let f=i.walker.pts.shift();i.pos.set(f.x,.16,f.y);let m=i.walker.pts[0],x=Xe()*.7;i.pos.x+=(m.x-f.x)*x,i.pos.z+=(m.y-f.y)*x,i.yaw=Math.atan2(m.x-f.x,m.y-f.y)}new Li().load(window.MODELO_NPC||"models/npc.glb",i=>{let e=i.scene;e.updateMatrixWorld(!0);let t=new un().setFromObject(e,!0),n=t.max.y-t.min.y,s=1;e.traverse(f=>{f.name==="Armature"&&(s=f.scale.x)});let r=i.animations[0],o=1.5;for(let f of r.tracks)if(/Hips\.position$/.test(f.name)){let m=f.values,x=m.length;o=Math.abs(m[x-2]-m[1])*s/n/r.duration;for(let p=0;p<x;p+=3)m[p]=m[0],m[p+1]=m[1]}let a=null;e.traverse(f=>{f.isMesh&&(a=f.material)});let l=a.map.image,c=[];for(let f=0;f<10;f++)c.push(AE(l,hg[f*5%hg.length],dg[f%dg.length]));Ig={base:e,clip:r,srcMat:a,img:l,box:t,h0:n,passo:o,texs:c};let u=new Et({map:ci(),color:0,transparent:!0,opacity:.35,depthWrite:!1}),h=new Ai(.45,16),d=RE(e);Ig.cab=d;for(let f=0;f<Bg;f++){let m=Ws(e),x=1.6+Xe()*.3,p=x/n,g=.9+Xe()*.25,M=a.clone();if(M.map=c[f%c.length],M.metalness=0,M.roughness=.9,m.traverse(H=>{H.isMesh&&(H.material=M,H.frustumCulled=!1)}),m.scale.set(p*g,p,p*g),m.position.y=-t.min.y*p,d)try{CE(m,d,f)}catch(H){an("enfeite falhou: "+H.message)}let w=new _t;w.add(m);let E=new xe(h,u);E.rotation.x=-Math.PI/2,E.position.y=.18,w.add(E),et.add(w);let C=new vs(m),R=C.clipAction(r);R.play(),R.time=Xe()*r.duration;let _=o*x*(.92+Xe()*.1),T={obj:w,mixer:C,act:R,vel:_,pos:new b,yaw:0,walker:null};yu(T),ec.push(T)}});function PE(i){let e=Math.max(4,Bg-qt.length);for(let t=0;t<ec.length;t++){let n=ec[t];if(t>=e){n.obj.visible=!1;continue}let s=n.walker;for(;s.pts.length<4;)Mi(s);let r=s.pts[0],o=r.x-n.pos.x,a=r.y-n.pos.z;Math.hypot(o,a)<.6&&s.pts.shift();let l=Math.atan2(o,a)-n.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),n.yaw+=Math.sign(l)*Math.min(Math.abs(l),2.4*i);let c=n.vel*(1-Math.min(.5,Math.abs(l)/2)),u=n.pos.x+Math.sin(n.yaw)*.9,h=n.pos.z+Math.cos(n.yaw)*.9;Math.hypot(u-y.pos.x,h-y.pos.z)<.75&&(c*=.2),n.pos.x+=Math.sin(n.yaw)*c*i,n.pos.z+=Math.cos(n.yaw)*c*i,n.act.timeScale=c/n.vel;let d=Math.hypot(n.pos.x-y.pos.x,n.pos.z-y.pos.z);d>55&&(yu(n),Math.hypot(n.pos.x-on.position.x,n.pos.z-on.position.z)<12&&yu(n));let f=d<60;(y.caminhao||y.cenaLivre)&&d<45||lt&&lt.naArea(n.pos.x,n.pos.z)?(f=!1,n.sumiu=!0):n.sumiu&&(n.sumiu=!1,yu(n)),f&&Math.hypot(n.pos.x-on.position.x,n.pos.z-on.position.z)<1.8&&(f=!1),n.obj.visible=f,f&&(n.mixer.update(i),n.obj.position.copy(n.pos),n.obj.rotation.y=n.yaw)}}var _f=9,yf=new Zt;yf.setAttribute("position",new Bt([0,0,.12,-.45,.12,-.05,0,0,-.18,0,0,.12,0,0,-.18,.45,.12,-.05],3));yf.computeVertexNormals();var Ka=new Rn(yf,new Et({color:2762288,side:Kt}),_f);Ka.frustumCulled=!1;et.add(Ka);var Sn={t:99,dur:14,o:new b,d:new b,offs:[]};for(let i=0;i<_f;i++)Sn.offs.push([(Xe()-.5)*6,(Xe()-.5)*2,(Xe()-.5)*6,Xe()*6]);var pg=new tt,mg=new ft,gg=new b,Ga=new b,IE=new b(0,1,0);function LE(i){if(Sn.t+=i,Sn.t>Sn.dur+10){Sn.t=0;let t=Xe()*Math.PI*2;Sn.d.set(Math.cos(t),0,Math.sin(t)),Sn.o.copy(y.pos).addScaledVector(Sn.d,-60),Sn.o.y=14+Xe()*8}let e=Math.atan2(Sn.d.x,Sn.d.z);for(let t=0;t<_f;t++){let n=Sn.offs[t];Ga.copy(Sn.o).addScaledVector(Sn.d,Sn.t*9),Ga.x+=n[0],Ga.y+=n[1]+Math.sin(Sn.t*1.5+n[3])*.5,Ga.z+=n[2];let s=Math.sin(Sn.t*14+n[3]);mg.setFromAxisAngle(IE,e),gg.set(1,s,1),pg.compose(Ga,mg,gg),Ka.setMatrixAt(t,pg)}Ka.instanceMatrix.needsUpdate=!0,Ka.visible=Sn.t<Sn.dur}var Ho=30,zg=12,As=ug(et,Ho+zg),Pr=0,Bu=[];for(let i=0;i<=hn&&Pr<Ho;i++)for(let e=0;e<=hn&&Pr<Ho;e++){if(Xe()<.4)continue;let t=Xe()<.5,n=Xe()<.5?1:-1,s=(Xe()-.5)*(Rt-_i-14),r=Wt(i)+(t?Rt/2+s:n*3.15),o=Wt(e)+(t?n*3.15:Rt/2+s);Math.abs(r)>Wt(hn)||Math.abs(o)>Wt(hn)||(Bu.push([Pr,r,o,t?0:Math.PI/2]),As.set(Pr++,r,o,t?0:Math.PI/2))}for(;Pr<Ho;Pr++)As.set(Pr,999,999,0);var sf=[];for(let i=0;i<zg;i++){let e=Fu(1.25,Math.floor(Xe()*(hn+1)),Math.floor(Xe()*(hn+1)));Mi(e,!1),Mi(e);let t=e.pts.shift();sf.push({w:e,x:t.x,z:t.y,yaw:0,v:7+Xe()*3})}var Vg=3,oc=nf.steam.length*Vg,vu=new Float32Array(oc*3),Mu=new Float32Array(oc*3),rf=new Float32Array(oc);for(let i=0;i<oc;i++)rf[i]=Xe()*4;var tc=new Zt;tc.setAttribute("position",new jt(vu,3));tc.setAttribute("color",new jt(Mu,3));var kg=new ds(tc,new Vi({map:ci(),size:2.6,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ci,fog:!0}));kg.frustumCulled=!1;et.add(kg);var DE=0,xg=null,Lo=new b(0,5,10),Eu=new b,Wa=new b,_g=new b,Gw=new b,ei=new b,bs=new b,NE={atras:[-4.2,-1.2,2.4,2,1.6],lado:[1.2,-4.8,1.7,0,1.4],frente:[3.6,-.9,1.75,0,1.5],alto:[-7,-6,11,3,0],danca:[3.2,-2.2,1.5,0,1.1]};function Ru(i){let e=((i.x-Wt(0))%Rt+Rt)%Rt,t=((i.z-Wt(0))%Rt+Rt)%Rt,n=Math.min(e,Rt-e),s=Math.min(t,Rt-t),r=$i-.7;return n>r&&s>r&&(n-r<s-r?i.x+=(e<Rt/2?-1:1)*(n-r):i.z+=(t<Rt/2?-1:1)*(s-r)),i}function Gg(i){if(lt&&y.estado!=="evento")return lt.camera(ei,bs);let e=y.planoEvento;if(e&&e.cam&&y.estado==="evento")return ei.copy(e.cam),bs.copy(e.olha),[ei,bs];if(e&&y.estado==="evento")return ei.copy(e.base).addScaledVector(e.f,7.2).addScaledVector(e.r,.7),ei.y+=2.3,bs.copy(e.base).addScaledVector(e.r,-1.3).addScaledVector(e.f,-.4),bs.y+=1.3,Ru(ei),[ei,bs];let t=NE[i],n=y.camYaw??y.yaw;Wa.set(Math.sin(n),0,Math.cos(n)),_g.set(-Wa.z,0,Wa.x),ei.copy(y.pos).addScaledVector(Wa,t[0]).addScaledVector(_g,t[1]),ei.y+=t[2],bs.copy(y.pos).addScaledVector(Wa,t[3]),bs.y+=t[4],Ru(ei);let s=Math.hypot(ei.x-y.pos.x,ei.z-y.pos.z);return s<3.2&&i!=="frente"&&(ei.y+=(3.2-s)*1.2),[ei,bs]}var Pn=document.getElementById("balao"),UE=document.getElementById("b-foto"),FE=document.getElementById("b-nome"),Ar=document.getElementById("b-perg"),Fi=document.getElementById("b-resp"),Xa=new b,bn=0,Ao=0,yg=-1,vg=-1;function of(){if(!y.obj||Pn.style.display==="none")return;Xa.copy(y.pos),Xa.y+=2,Xa.project(on);let i=(Xa.x*.5+.5)*wn,e=(-Xa.y*.5+.5)*Gn-18;bn||(bn=Pn.offsetWidth,Ao=Pn.offsetHeight),i=Math.max(bn/2+8,Math.min(wn-bn/2-8,i)),e=Math.max(Ao+Gn*.07,Math.min(Gn*.6,e));let t=document.getElementById("cardapio");if(t&&t.offsetParent){let s=t.offsetTop+t.offsetHeight+8,r=t.offsetLeft-8;i+bn/2>r&&e-Ao<s&&(r-bn>=8?i=r-bn/2:e=Math.min(Gn*.6,s+Ao))}let n=null;if(Jt.jogo){let s=i;i=Math.max(bn/2+8,Math.min(wn-bn/2-6,s+bn*.34)),n=Math.round(Math.max(bn*.1,Math.min(bn*.9,s-(i-bn/2))))}(vi||y.balaoCanto)&&(i=bn/2+6,e=Ao+Gn*.095),i=Math.round(i-bn/2),e=Math.round(e-Ao),(i!==yg||e!==vg)&&(yg=i,vg=e,Pn.style.transform=`translate(${i}px, ${e}px)`),n!==null&&n!==of.c&&(of.c=n,Pn.style.setProperty("--cauda",n+"px"))}var li=[],Ja=!1,yi=new Audio,ke=null;yi.crossOrigin="anonymous";var Wg=Math.max(.2,Math.min(5,parseFloat(Ui.get("volume")||"2.8"))),du=null;function ui(){if(du&&du.context===ke)return du;let i=ke.createDynamicsCompressor();return i.threshold.value=-3,i.knee.value=2,i.ratio.value=20,i.attack.value=.001,i.release.value=.12,i.connect(ke.destination),du=i}var OE=-19;function Xg(i){if(i.__g)return i.__g;let e=i.getChannelData(0),t=Math.max(1,Math.floor(i.sampleRate*.4)),n=0,s=0;for(let o=0;o+t<=e.length;o+=t){let a=0;for(let l=o;l<o+t;l+=4)a+=e[l]*e[l];a/=t/4,a>3e-5&&(n+=a,s++)}let r=s?10*Math.log10(n/s):-20;return i.__g=Math.min(4,Math.pow(10,(OE-r)/20))}var Mg=!1,$a=null,fu=new Uint8Array(512);async function BE(){if(!Mg)try{if(ke=ke||new(window.AudioContext||window.webkitAudioContext),ke.state!=="running")try{await Promise.race([ke.resume(),new Promise(n=>setTimeout(n,300))])}catch{}if(ke.state!=="running")return;Mg=!0;let i=ke.createMediaElementSource(yi);$a=ke.createAnalyser(),$a.fftSize=512,i.connect($a);let e=ke.createGain();e.gain.value=Wg;let t=ke.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=6,t.ratio.value=5,t.attack.value=.003,t.release.value=.2,i.connect(e),e.connect(t),t.connect(ui())}catch(i){an("amplificador falhou: "+i.message)}}var af={garca:"sons/garca.mp3",peido:"sons/peido.mp3",freio:"sons/freio.mp3",patrao:"sons/patrao.mp3",passos:"sons/touro_passos.mp3",touroBravo:"sons/touro_bravo.mp3",mugido:"sons/touro_mugido.mp3",bizarro:"sons/touro_bizarro.mp3",grito:"sons/touro_grito.mp3",subindo:"sons/touro_subindo.mp3",caindo:"sons/touro_caindo.mp3",impacto:"sons/touro_impacto.mp3",survive:"sons/survive.mp3",briga:"sons/briga.mp3",surviveIntro:"sons/survive_intro.mp3"},jd={},qg={};for(let[i,e]of Object.entries(af))qg[i]=fetch(e).then(t=>t.arrayBuffer()).catch(()=>null);var zo=!0,ko=!0,Cu={};function Lr(i,e=.15){let t=Cu[i];if(t){try{t.g.gain.setTargetAtTime(0,ke.currentTime,e/3),t.src.stop(ke.currentTime+e)}catch{}delete Cu[i]}}async function Qt(i,e=1){if(ko){try{if(ke=ke||new(window.AudioContext||window.webkitAudioContext),ke.state!=="running")try{await Promise.race([ke.resume(),new Promise(t=>setTimeout(t,300))])}catch{}if(ke.state==="running"){if(!jd[i]){let o=await qg[i];jd[i]=ke.decodeAudioData(o?o.slice(0):await(await fetch(af[i])).arrayBuffer())}let t=ke.createBufferSource();t.buffer=await jd[i];let n=Xg(t.buffer)*e,s=ke.createGain();s.gain.value=n,t.connect(s),s.connect(ui());let r=new Promise(o=>{t.onended=o,setTimeout(o,(t.buffer.duration+.5)*1e3)});return Cu[i]={src:t,g:s,base:n},t.start(),r}}catch(t){an("efeito "+i+" falhou: "+t.message)}try{let t=new Audio(af[i]);return t.volume=Math.min(1,e),await t.play(),new Promise(n=>{t.onended=n,t.onerror=n,setTimeout(n,8e3)})}catch{}}}function Do(){if(ko)try{ke=ke||new(window.AudioContext||window.webkitAudioContext);let i=ke.currentTime,e=ke.createBuffer(1,ke.sampleRate*.35,ke.sampleRate),t=e.getChannelData(0);for(let l=0;l<t.length;l++)t[l]=(Math.random()*2-1)*Math.pow(1-l/t.length,3);let n=ke.createBufferSource();n.buffer=e;let s=ke.createBiquadFilter();s.type="lowpass",s.frequency.value=700;let r=ke.createGain();r.gain.value=1.1,n.connect(s),s.connect(r),r.connect(ui()),n.start(i);let o=ke.createOscillator();o.type="sine",o.frequency.setValueAtTime(110,i),o.frequency.exponentialRampToValueAtTime(40,i+.3);let a=ke.createGain();a.gain.setValueAtTime(1.1,i),a.gain.exponentialRampToValueAtTime(.001,i+.35),o.connect(a),a.connect(ui()),o.start(i),o.stop(i+.4)}catch{}}function Yg(i){!i||!ko||(async()=>{try{if(ke=ke||new(window.AudioContext||window.webkitAudioContext),ke.state!=="running")try{await Promise.race([ke.resume(),new Promise(e=>setTimeout(e,300))])}catch{}if(ke.state==="running"){let e=await ke.decodeAudioData(await(await fetch(i)).arrayBuffer()),t=ke.createBufferSource();t.buffer=e;let n=ke.createGain();n.gain.value=Xg(e)*1.15,t.connect(n),n.connect(ui()),t.start();return}}catch{}try{let e=new Audio(i);e.volume=1,e.play().catch(()=>{})}catch{}})()}function an(i){console.warn(i);try{window.__sock&&window.__sock.emit("log",i)}catch{}}async function ti(i,e){let t=Math.max(2.5,i.length/14),n,s=new Promise(d=>n=d),r=!1,o=!ko;if(o&&(e=null),e){try{yi.src=e,yi.volume=1,await BE(),await yi.play(),r=!0,yi.onended=()=>n(),yi.onerror=()=>n(),await new Promise(d=>{isFinite(yi.duration)?d():yi.onloadedmetadata=d,setTimeout(d,800)}),isFinite(yi.duration)&&(t=yi.duration)}catch(d){an("\xE1udio 1 falhou: "+(d&&d.name+" "+d.message))}if(!r)try{if(ke=ke||new(window.AudioContext||window.webkitAudioContext),ke.state!=="running")try{await Promise.race([ke.resume(),new Promise(p=>setTimeout(p,400))])}catch{}if(ke.state!=="running")throw new Error("som bloqueado: clique na tela");let d=await(await fetch(e)).arrayBuffer(),f=await ke.decodeAudioData(d),m=ke.createBufferSource();m.buffer=f;let x=ke.createGain();x.gain.value=Wg,m.connect(x),x.connect(ui()),m.onended=()=>n(),m.start(),r=!0,t=f.duration,an("\xE1udio tocado pelo 2\xBA jeito (Web Audio), estado: "+ke.state)}catch(d){an("\xE1udio 2 falhou: "+(d&&d.name+" "+d.message))}}if(!r&&!e&&!o&&"speechSynthesis"in window){let d=new SpeechSynthesisUtterance(i);d.lang="pt-BR",d.rate=1.02,d.pitch=.8;let f=speechSynthesis.getVoices().find(m=>/pt[-_]BR/i.test(m.lang)&&/\bmale|antonio|daniel|ricardo|homem|masculin/i.test(m.name)&&!/female|feminin|maria|francisca|luciana|helo/i.test(m.name));f?(d.voice=f,d.onend=()=>n(),d.onerror=()=>n(),speechSynthesis.speak(d),r=!0):an("sem \xE1udio para esta fala (e sem voz masculina no navegador): s\xF3 o texto")}let a=performance.now(),l=-1,c=()=>{let d=Math.min(1,(performance.now()-a)/(t*1e3*.92)),f=Math.ceil(i.length*d);f!==l&&(l=f,Fi.textContent=i.slice(0,f),bn=0),d<1&&y.falando&&requestAnimationFrame(c)};c();let u=new Promise(d=>setTimeout(d,(t+6)*1e3));r||setTimeout(()=>n(),t*1e3);let h=new Promise(d=>setTimeout(d,Math.max(2500,i.length/15*1e3)));await Promise.race([Promise.all([s,h]),u]),Fi.textContent=i}var pu=new Set;function Hu(i){if(i.id){if(pu.has(i.id))return;pu.add(i.id),pu.size>300&&pu.clear()}if(i.urgente){let e=li.findIndex(t=>!t.urgente&&!t.evento);e>=0?li.splice(e,0,i):li.push(i),Fo();return}if(i.evento||i.prioridade){let e=li.findIndex(t=>!t.evento);if(e>=0){li.splice(e,0,i),Fo();return}}li.push(i),Fo()}function ws(i){i.forcaSom=!0,li.unshift(i),Fo()}var jg=0;setInterval(()=>{if(Ja&&performance.now()-jg>15e4){if(an("fala travada por 150 s: destravando a fila"+(qe.voo?" (estava no voo dos bal\xF5es)":"")),qe.voo)try{Rf()}catch{}Ja=!1,y.falando=!1,Fo()}},5e3);async function Fo(){if(Ja||!li.length)return;Ja=!0,jg=performance.now(),s0()&&!(li[0]&&li[0].evento==="voo")&&await rS();let i=li.shift();if(UE.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#f59e0b"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>"),FE.textContent=i.nome?"@"+i.nome:"",i.presenteImg){Ar.textContent="";let n=document.createElement("img");if(n.className="presente-img",n.src=i.presenteImg,n.alt="",n.onerror=()=>{n.src="img/coracao.png"},Ar.appendChild(n),(i.qtd||1)>1){let s=document.createElement("span");s.className="presente-qtd",s.textContent=i.qtd+"x",Ar.appendChild(s)}Ar.style.display="block"}else Ar.textContent=i.pergunta||(i.tipo==="chegada"?"chegou na live \u{1F44B}":""),Ar.style.display=Ar.textContent?"block":"none";Fi.textContent="",Jt.jogo||(i.acao?Uo(i.acao):i.danca&&Uo("danca"));let e=i.tipo!=="monologo"&&i.tipo!=="operador";if(Pn.classList.toggle("vip",!!i.vip),e&&(Pn.style.display="block",bn=0,Pn.classList.remove("sai"),Pn.offsetWidth,Pn.classList.add("entra")),y.falando=!0,xg=y.estado==="acao"?null:"frente",ko=zo||!!i.forcaSom,Uu=i.tipo==="presente",lt&&i.tipo==="presente"&&!i.jornaisJa)try{lt.presente(i)}catch(n){an("presente no jogo: "+n.message)}i.turma&&Vo(i.turma);try{if(i.evento==="garca"){Pn.style.display="none";let n=i.garcaLugares||[],s=Math.max(1,Math.min(3,n.length||i.qtd||1));for(let r=0;r<s;r++)await uf(r,n[r]);Uo("bravo"),Pn.style.display="block",bn=0,await zE(.3)}else i.evento==="patrao"&&(y.musicaCena="patrao",await qE(),await Qt("patrao"))}catch(n){an("evento falhou: "+n.message)}if(i.evento==="diva")try{await mS(i)}catch(n){an("diva falhou: "+n.message),pS()}else if(i.evento==="voo")try{await uS(i)}catch(n){an("voo falhou: "+n.message),Rf()}else if(i.evento==="touro"&&nc&&Dn)try{await tS(i)}catch(n){an("touro falhou: "+n.message),t0()}else await ti(i.resposta,i.audio);if(i.evento==="patrao"&&y.caminhao){try{await ZE(i),y.caminhao&&ff(),i.resposta3?(Fi.textContent="",await ti(i.resposta3,i.audio4)):i.resposta2&&!i.resposta3&&!y.protestou&&(Fi.textContent="",await ti(i.resposta2,i.audio2))}catch(n){an("caminh\xE3o falhou: "+n.message)}bf(),zu(),y.musicaCena=null}let t=i.rapida&&li[0]&&li[0].rapida;await new Promise(n=>setTimeout(n,i.rapida?250:1400)),e&&!t&&(Pn.classList.remove("entra"),Pn.classList.add("sai"),await new Promise(n=>setTimeout(n,i.rapida?200:350)),Pn.style.display="none"),y.falando=!1,Uu=!1,xg=null,DE=performance.now()+4e3,i.onDone&&i.onDone(),Ja=!1,setTimeout(Fo,t?60:i.rapida?200:500)}var Su=[];function ot(i){Su.push(i)}function HE(i){for(let e=Su.length-1;e>=0;e--)Su[e](i)===!1&&Su.splice(e,1)}var zE=i=>new Promise(e=>setTimeout(e,i*1e3)),Zs=(i,e,t)=>{let n=e-i;return n=Math.atan2(Math.sin(n),Math.cos(n)),i+n*t},Ni=i=>i*i*(3-2*i);function vf(){let i=u=>{let h=((u-Wt(0))%Rt+Rt)%Rt;return h<Rt/2?h:h-Rt},e=i(y.pos.x),t=i(y.pos.z),n=Tr-1.5,s=$i+1.5,r=Math.abs(e)>n&&Math.abs(e)<s,o=Math.abs(t)>n&&Math.abs(t)<s,a;r&&!o?a=!0:o&&!r?a=!1:a=Math.abs(Math.cos(y.yaw))>=Math.abs(Math.sin(y.yaw));let l=a?new b(0,0,-Math.sign(e||1)):new b(Math.sign(t||1),0,0),c=new b(-l.z,0,l.x);return{f:l,r:c}}var cf=!1;function VE(){y.estado="evento",y.camYaw=y.yaw,cf=!0}function zu(){bf(),y.balaoCanto=!1,y.estado="andar",y.camYaw=null,y.planoEvento=null,y.obj.visible=!0,Ut("andar",.5)}var kE=["rig_CharRoot","rig_CharRoot003","rig_CharRoot004","rig_CharRoot001","rig_CharRoot006","rig_CharRoot002","rig_CharRoot007","rig_CharRoot005"],GE=[1.68,1.78,1.8,1.7,1.25,1.82,1.72,1.66],Dn=null,Pu=null,lf=[],Vu=null;new Li().load("models/turma.glb",i=>{i.scene.updateMatrixWorld(!0),Dn=kE.map((e,t)=>{let n=i.scene.getObjectByName(e);if(!n)return null;let s=i.animations.filter(r=>r.name.startsWith("c"+t+"_")).map(r=>{let o=r.clone();return o.name=r.name.slice(r.name.indexOf("_")+1),o});return{rig:n,clips:s,k:t,alt:GE[t]}}).filter(e=>e&&e.alt>=1.4),console.log("turma carregada",Dn.length)},void 0,i=>an("turma.glb falhou: "+i.message));new Li().load("models/patrao.glb",i=>{Pu=i.scene,lf=i.animations;let e=i.animations.find(n=>n.name.startsWith("bravo"))?.tracks.find(n=>/Hips\.position$/.test(n.name)),t=i.animations.find(n=>n.name.startsWith("carregando"));if(e&&t){for(let n of t.tracks)if(/Hips\.position$/.test(n.name)){let s=n.values;for(let r=0;r<s.length;r+=3)s[r]=e.values[0],s[r+1]=e.values[1],s[r+2]=e.values[2]}}},void 0,i=>an("patrao.glb falhou: "+i.message));var nc=null,No=[];new Li().load("models/touro.glb",i=>{let e=new un().setFromObject(i.scene),t=2.7/(e.max.z-e.min.z);i.scene.scale.setScalar(t),i.scene.position.y=-e.min.y*t,nc=i.scene,No=i.animations,console.log("touro carregado",No.map(n=>n.name+" "+n.duration.toFixed(1)).join(", "))},void 0,i=>an("touro n\xE3o carregou: "+(i.message||i)));new Li().load("models/gaivota.glb",i=>{i.scene.updateMatrixWorld(!0);let e=new _t,t=new un;i.scene.traverse(r=>{if(r.isMesh){let o=new xe(r.geometry.clone().applyMatrix4(r.matrixWorld),r.material.clone());o.material.metalness=0,o.material.roughness=.8,e.add(o),t.expandByObject(o)}});let n=t.getCenter(new b),s=t.max.x-t.min.x;for(let r of e.children)r.geometry.translate(-n.x,-n.y,-n.z),r.geometry.scale(1/s,1/s,1/s);Vu=e},void 0,i=>an("gaivota.glb falhou: "+i.message));function ku(i){let e=Ws(i.rig);i.rig.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.position.set(0,0,0);let t=new _t;t.add(e),e.traverse(c=>{c.isMesh&&(c.frustumCulled=!1,c.material=c.material.clone(),c.material.metalness=0,c.material.roughness=.85)});let n=new vs(e),s={};for(let c of i.clips){let u=n.clipAction(c);s[c.name]=u,Ou[c.name]?.once&&(u.setLoop(Gs,1),u.clampWhenFinished=!0)}s.andar.play(),n.update(0),t.updateMatrixWorld(!0);let r=new un().setFromObject(t,!0),o=r.max.y-r.min.y,a=i.alt/o;e.scale.multiplyScalar(a),t.updateMatrixWorld(!0);let l=new un().setFromObject(t,!0);return e.position.set(-(l.min.x+l.max.x)/2,-l.min.y,-(l.min.z+l.max.z)/2),{inner:t,mixer:n,acts:s}}function Mf(){if(!Pu)return null;let i=Ws(Pu);i.traverse(u=>{u.isMesh&&(u.frustumCulled=!1,u.material&&(u.material.metalness=0))});let e=new _t;e.add(i);let t=new vs(i),n=lf.find(u=>u.name.startsWith("bravo"));n&&(t.clipAction(n).play(),t.update(0)),e.updateMatrixWorld(!0);let s=new un().setFromObject(i,!0),r=1.72/(s.max.y-s.min.y);i.scale.multiplyScalar(r),e.updateMatrixWorld(!0);let o=new un().setFromObject(i,!0);i.position.set(-(o.min.x+o.max.x)/2,-o.min.y,-(o.min.z+o.max.z)/2);let a=t,l={};for(let u of lf)l[u.name.split(".")[0]]=a.clipAction(u);l.bravo&&l.bravo.play();let c=u=>{let h=null;return i.traverse(d=>{!h&&d.isBone&&d.name.replace(/[^a-z]/gi,"").toLowerCase().endsWith(u.toLowerCase())&&(h=d)}),h};return e.userData.bracos={R:[c("mixamorigRightArm"),c("mixamorigRightForeArm"),c("mixamorigRightHand")],L:[c("mixamorigLeftArm"),c("mixamorigLeftForeArm"),c("mixamorigLeftHand")]},e.userData.mixer=a,e.userData.acts=l,e.userData.ik=null,et.add(e),ot(u=>{if(!e.parent)return!1;a.update(u),e.userData.ik&&(e.updateMatrixWorld(!0),e.userData.ik())}),e}function WE(){let i=new _t,e={value:0};for(let t of Vu.children){let n=t.material.clone();n.onBeforeCompile=s=>{s.uniforms.uFlap=e,s.vertexShader=`uniform float uFlap;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        { float sx = sign(transformed.x); float ax = abs(transformed.x);
          float w = smoothstep(.06, .5, ax); float ang = uFlap * w;
          vec2 p = vec2(ax - .06, transformed.y); float c = cos(ang), s = sin(ang);
          transformed.x = sx * (.06 + p.x * c - p.y * s); transformed.y = p.x * s + p.y * c; }`)},n.customProgramCacheKey=()=>"gaivota",i.add(new xe(t.geometry,n))}return i.userData.asas=[],i.userData.flap=e,i.scale.setScalar(1.7),i}function Zg(){if(Vu)return WE();let i=new _t,e=new it({color:16052714,roughness:.8}),t=new it({color:10133670,roughness:.8}),n=new it({color:15905076,roughness:.6}),s=new Et({color:1118481}),r=new xe(new sn(.22,14,10),e);r.scale.set(1,.9,2.1),i.add(r);let o=new xe(new $t(.045,.06,.55,8),e);o.position.set(0,.2,.45),o.rotation.x=.9,i.add(o);let a=new xe(new sn(.08,10,8),e);a.position.set(0,.38,.66),i.add(a);let l=new xe(new sn(.016,6,6),s);l.position.set(.06,.4,.7),i.add(l);let c=l.clone();c.position.x=-.06,i.add(c);let u=new xe(new oi(.03,.32,8),n);u.rotation.x=Math.PI/2,u.position.set(0,.36,.88),i.add(u);for(let d of[-1,1]){let f=new xe(new $t(.012,.012,.6,5),s);f.rotation.x=Math.PI/2-.2,f.position.set(d*.06,-.12,-.6),i.add(f)}let h=[];for(let d of[-1,1]){let f=new _t;f.position.set(d*.12,.08,.05),i.add(f);let m=new Zt;m.setAttribute("position",new Bt([0,0,.28,d*.95,.02,.05,0,0,-.32,d*.95,.02,.05,d*.8,0,-.25,0,0,-.32],3)),m.computeVertexNormals(),f.add(new xe(m,new it({color:16052714,roughness:.8,side:Kt})));let x=new xe(new Gt(.22,.3),new it({color:2829099,side:Kt}));x.rotation.x=-Math.PI/2,x.position.set(d*.88,.025,-.08),f.add(x),h.push([f,d])}return i.userData.asas=h,i.scale.setScalar(.95),i}function Ef(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#f7f6ef";let t=(s,r,o)=>{e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()};t(64,46,30),t(44,56,18),t(86,54,16),t(62,28,14);for(let[s,r,o]of[[42,46,7],[64,70,9],[88,40,6],[76,56,5]])e.fillRect(s-o/2,50,o,r),t(s,50+r,o*.75);e.fillStyle="rgba(120,130,90,.55)",t(60,44,9),t(70,50,6),e.fillStyle="rgba(40,40,40,.5)",t(56,40,4);let n=new yn(i);return n.colorSpace=It,n}var Rs=null,es=[],Ww=new ba,Iu=null,Oo=null;function XE(){if(!y.cabeca)return null;if(y.obj.updateMatrixWorld(!0),y.topoCabeca)return y.cabeca.localToWorld(y.topoCabeca.clone());let i=y.cabeca.getWorldPosition(new b);return i.y+=.2,i}function Kg(){if(Rs=Rs||Ef(),Oo=Oo||new Et({map:Rs,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),!y.cabeca||!y.topoCabeca)return Lu();let i=y.topoCabeca.clone().normalize(),e=.1,t=new xe(new sn(e,20,10,0,Math.PI*2,0,Math.PI*.3),Oo),n=1/y.cabeca.getWorldScale(new b).x;t.scale.setScalar(n),t.position.copy(y.topoCabeca).addScaledVector(i,(-e+.004)*n),t.quaternion.setFromUnitVectors(new b(0,1,0),i),t.rotateY(Xe()*6.28),y.cabeca.add(t),es.push(t),clearTimeout(Iu),Iu=setTimeout(()=>{for(let s of es)s.parent&&s.parent.remove(s),s.geometry.dispose();es.length=0},9e4)}function Lu(){Rs=Rs||Ef(),Oo=Oo||new Et({map:Rs,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});let i=es.length,e=Math.min(1,i/10),t=0,n=1.3,s=y.peitoZ||.18;for(let d=0;d<12;d++){let f=(Xe()-.5)*2*(.08+.17*e),m=1.24+Xe()*.14-e*Xe()*.7+e*Xe()*.06,x=y.frenteCorpo&&y.frenteCorpo.get(Math.round(m/.05)+":"+Math.round(f/.04));if(x!==void 0||!y.frenteCorpo){t=f,n=m,s=x??s;break}}let r=.26+Xe()*.1+e*.06,o=new xe(new Gt(r*.85,r),Oo),a=y.obj.localToWorld(new b(t,n,s+.02)),l=new b(Math.sin(y.yaw),0,Math.cos(y.yaw));o.position.copy(a),o.lookAt(a.clone().add(l)),o.rotateZ((Xe()-.5)*1.6),et.add(o);let c=y.peito||y.obj,u=1e9,h=new b;for(let d of y.ossosMancha||[]){d.getWorldPosition(h);let f=h.distanceToSquared(a);f<u&&(u=f,c=d)}for(c.attach(o),es.push(o);es.length>40;){let d=es.shift();d.parent&&d.parent.remove(d),d.geometry.dispose()}clearTimeout(Iu),Iu=setTimeout(()=>{for(let d of es)d.parent&&d.parent.remove(d),d.geometry.dispose();es.length=0},9e4)}var Eg=-1;function uf(i=0,e){let t=(e?e==="careca":Xe()<.35)&&!!y.topoCabeca;return new Promise(n=>{let s=Zg();et.add(s),Qt("garca"),s.traverse(x=>{if(x.isMesh){for(let p of[].concat(x.material))p.transparent=!0;x.renderOrder=20,x.onBeforeRender=p=>{let g=p.info.render.frame;Eg!==g&&(Eg=g,p.clearDepth())}}});let r=document.getElementById("cardapio");r&&(r.style.transition="opacity .3s",r.style.opacity=".25");let o=()=>{r&&(r.style.opacity="")},{f:a}={f:new b(Math.sin(y.yaw),0,Math.cos(y.yaw))},l=new b(a.z,0,-a.x),c=i?(i%2?-1:1)*(uf.lado||1):uf.lado=Xe()<.5?1:-1,u=5.2,h=0,d=!1,f=null,m=0;ot(x=>{h+=x;let p=h/u,g;p<.35?g=-12+11.7*Ni(p/.35):p<.6?g=-.3+.6*((p-.35)/.25):g=.3+14*Math.pow((p-.6)/.4,2);let M=Math.sin(p*Math.PI)*.25,w=new b(Math.sin(y.camYaw??y.yaw),0,Math.cos(y.camYaw??y.yaw)),E=new b(w.z,0,-w.x);s.position.copy(y.pos).addScaledVector(w,-1.4).addScaledVector(E,g*c*.8),s.position.y=y.pos.y+2.5+M,s.lookAt(s.position.clone().addScaledVector(E,c).add(new b(0,p>.6?.15:0,0)));let C=p>.35&&p<.6?Math.sin(h*22)*.45:Math.sin(h*11)*.7;for(let[R,_]of s.userData.asas)R.rotation.z=_*C;if(s.userData.flap&&(s.userData.flap.value=C),!d&&p>.45&&(d=!0,f=new xe(new sn(.05,8,6),new Et({color:16250607,transparent:!0})),f.renderOrder=21,f.position.copy(s.position),f.position.y-=.15,et.add(f)),f){m+=x;let R=t?XE()||y.pos.clone().setY(y.pos.y+1.75):y.pos.clone().addScaledVector(w,.18).setY(y.pos.y+1.4);f.position.lerp(R,Math.min(1,x*7+m*.12)),(f.position.distanceTo(R)<.08||m>.7)&&(et.remove(f),f=null,t?Kg():Lu(),Qt("peido"),n())}if(h>u)return et.remove(s),o(),d||(Lu(),Qt("peido"),n()),!1})})}var Zd=null;function Jg(){if(Zd)return Zd;let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d");e.fillStyle="#f3eee2",e.fillRect(0,0,512,256),e.fillStyle="#1f3b73",e.fillRect(0,0,512,46),e.fillRect(0,210,512,46),e.fillStyle="#c0262d",e.font="bold 64px Georgia, serif",e.textAlign="center",e.fillText("JORNAL",256,112),e.fillStyle="#1b1b1b",e.font="bold 34px Georgia, serif",e.fillText("DO BAIRRO",256,156),e.font="italic 22px Georgia, serif",e.fillText("entregas desde 1962",256,192),e.fillStyle="#ffffff",e.font="bold 22px Arial",e.fillText("DAILY NEWS \u2022 DAILY NEWS \u2022 DAILY NEWS",256,31);let t=new yn(i);return t.colorSpace=It,Zd=t}function Sf(){let i=new _t,e=new it({color:2046835,roughness:.5}),t=new it({color:15986402,roughness:.7}),n=new it({map:Jg(),roughness:.7}),s=new it({color:2240576,roughness:.2,metalness:.3}),r=new it({color:1381653,roughness:.9}),o=new it({color:13620182,roughness:.3,metalness:.6}),a=new xe(new ct(2.3,2.4,4.2),[n,n,t,t,n,t]);a.position.set(0,1.85,-.9),i.add(a),a.geometry.groups.forEach((C,R)=>C.materialIndex=R);let l=new xe(new ct(2.2,1.7,1.8),e);l.position.set(0,1.4,2.15),i.add(l);let c=new xe(new ct(2.1,.8,.8),e);c.position.set(0,.95,3.35),i.add(c);let u=new xe(new ct(2.05,.7,.05),s);u.position.set(0,1.8,3.06),u.rotation.x=-.15,i.add(u);for(let C of[-1,1]){let R=new xe(new ct(.05,.6,.9),s);R.position.set(C*1.11,1.75,2.25),i.add(R)}let h=new _t;h.position.set(-1.12,1.25,2.2+.475),i.add(h);let d=new xe(new ct(.04,1.25,.95),new it({color:2772111,roughness:.5}));d.position.set(0,0,-.475),h.add(d);let f=new xe(new ct(.05,.45,.7),s);f.position.set(-.01,.3,-.45),h.add(f),i.userData.portaGeo=d,i.userData.dobra=h;let m=new xe(new Gt(.68,.68),new Et({color:328965}));m.rotation.x=-Math.PI/2,m.position.set(-.55,3.056,-.9),i.add(m);let x=new _t;x.position.set(-.55+.38,3.06,-.9),i.add(x);let p=new xe(new ct(.76,.05,.76),new it({color:9080726,roughness:.45,metalness:.5}));p.position.set(-.38,.025,0),x.add(p);let g=new xe(new ct(.06,.04,.22),o);g.position.set(-.66,.065,0),x.add(g),i.userData.alcapao=x;let M=new xe(new ct(1.4,.5,.05),o);M.position.set(0,.95,3.76),i.add(M);for(let C of[-1,1]){let R=new xe(new Ai(.15,12),new Et({color:16774084}));R.position.set(C*.78,1,3.77),i.add(R)}let w=new xe(new ct(2,.3,6.6),new it({color:2236962}));w.position.set(0,.55,.35),i.add(w);let E=[];for(let C of[2.6,-.7,-2.1])for(let R of[-1,1]){let _=new xe(new $t(.48,.48,.35,16),r);_.rotation.z=Math.PI/2,_.position.set(R*1.02,.48,C),i.add(_),E.push(_)}return i.userData.rodas=E,i}function $g(){let i=t=>{let n=((t-Wt(0))%Rt+Rt)%Rt;return Math.abs(n<Rt/2?n:n-Rt)},e=$i+1.5;return i(y.pos.x)<e&&i(y.pos.z)<e}async function qE(){if($g()){let i=a=>{let l=((a-Wt(0))%Rt+Rt)%Rt;return l<Rt/2?l:l-Rt},e=i(y.pos.x),t=i(y.pos.z),n=$i+2.5,s=Math.abs(Math.sin(y.yaw))>=Math.abs(Math.cos(y.yaw)),r=s?new b(Math.sign(e)||1,0,0):new b(0,0,Math.sign(t)||1),o=n-Math.abs(s?e:t);if(o>0){let a=y.pos.clone(),l=a.clone().addScaledVector(r,o),c=o/1.5;y.estado="evento",Ut("andar",.25);let u=y.yaw,h=Math.atan2(r.x,r.z);await new Promise(d=>{let f=0;ot(m=>{f+=m;let x=Math.min(1,f/c);if(y.yaw=Zs(u,h,Math.min(1,x*4)),y.pos.lerpVectors(a,l,x),x>=1)return d(),!1})})}}return new Promise(i=>{VE(),Ut("bravo",.5);let{f:e,r:t}=vf(),n=Sf();et.add(n);let s=y.pos.clone().addScaledVector(t,-(Og-3.05)).addScaledVector(e,-1.6);s.y=0,y.planoEvento={base:y.pos.clone(),f:e,r:t};for(let[c,u,h]of Bu){let d=u-s.x,f=h-s.z,m=d*e.x+f*e.z;Math.abs(d*t.x+f*t.z)<3&&m>-40&&m<8&&As.set(c,999,999,0)}let r=s.clone().addScaledVector(e,-34);n.position.copy(r),n.rotation.set(0,Math.atan2(e.x,e.z),0,"YXZ");let o=2.6,a=0,l=!1;ot(c=>{a+=c,!l&&a>o-1.6&&(l=!0,Qt("freio"));let u=Math.min(1,a/o),h=1-Math.pow(1-u,3),d=n.position.clone();n.position.lerpVectors(r,s,h);let f=n.position.distanceTo(d)/Math.max(c,.001);for(let m of n.userData.rodas)m.rotation.x+=f*c/.48;if(n.rotation.x=u>.92&&u<1?Math.sin(a*30)*.01:0,u>=1){let m=Mf();if(m){let x=n.position.clone().addScaledVector(t,1.6).addScaledVector(e,2.2);m.position.set(x.x,y.pos.y,x.z),m.rotation.y=Math.atan2(y.pos.x-x.x,y.pos.z-x.z),y.caminhao.patrao=m}return i({cam:n,f:e,r:t}),!1}}),y.caminhao={cam:n,f:e,r:t}})}function YE(){if(bf(),!y.cabeca)return;y.obj.updateMatrixWorld(!0);let i=y.cabeca.getWorldPosition(new b),e=new b(0,0,1).transformDirection(y.obj.matrixWorld);e.y=0,e.normalize();let t=new b(-e.z,0,e.x),n=y.altCabeca||.26,s=new xe(new sn(n*.13,16,12),new it({color:4857180,roughness:.55,emissive:2230828}));s.scale.set(1.15,.85,.3),s.position.copy(i).addScaledVector(new b(0,1,0),n*(y.olhoY??.52)).addScaledVector(e,n*(y.olhoF??.4)).addScaledVector(t,n*(y.olhoL??.24)),s.lookAt(s.position.clone().add(e)),et.add(s),y.cabeca.attach(s),y.olhoRoxo=s}function bf(){let i=y.olhoRoxo;i&&(i.parent&&i.parent.remove(i),i.geometry.dispose(),y.olhoRoxo=null)}function jE(i=1){if(ko)try{ke=ke||new(window.AudioContext||window.webkitAudioContext);let e=ke.currentTime,t=ke.createBuffer(1,ke.sampleRate*.12,ke.sampleRate),n=t.getChannelData(0);for(let u=0;u<n.length;u++)n[u]=(Math.random()*2-1)*Math.pow(1-u/n.length,5);let s=ke.createBufferSource();s.buffer=t;let r=ke.createBiquadFilter();r.type="bandpass",r.frequency.value=900+Math.random()*900,r.Q.value=.8;let o=ke.createGain();o.gain.value=1.6*i,s.connect(r),r.connect(o),o.connect(ui()),s.start(e);let a=ke.createOscillator();a.type="sine";let l=130+Math.random()*60;a.frequency.setValueAtTime(l,e),a.frequency.exponentialRampToValueAtTime(45,e+.18);let c=ke.createGain();c.gain.setValueAtTime(1.2*i,e),c.gain.exponentialRampToValueAtTime(.001,e+.22),a.connect(c),c.connect(ui()),a.start(e),a.stop(e+.25)}catch{}}function Qg(i,e=16){let t=[];for(let s=0;s<e;s++){let r=new ri(new Zn({map:ci(),color:11901558,transparent:!0,opacity:.7,depthWrite:!1}));r.position.copy(i),r.position.y+=.15+Math.random()*.4,r.position.x+=(Math.random()-.5)*1.4,r.position.z+=(Math.random()-.5)*1.4;let o=.6+Math.random()*.8;r.scale.setScalar(o),et.add(r),t.push({m:r,s0:o,v:new b((Math.random()-.5)*1.5,.4+Math.random()*.6,(Math.random()-.5)*1.5),vida:1.6+Math.random()})}let n=0;ot(s=>{n+=s;let r=0;for(let o of t){let a=n/o.vida;if(a>=1){o.m.parent&&et.remove(o.m);continue}r++,o.m.position.addScaledVector(o.v,s*(1-a)),o.m.scale.setScalar(o.s0*(1+a*2.2)),o.m.material.opacity=.7*(1-a)}if(!r)return!1})}async function ZE(i){let e=i.audio3;y.protestou=!1;let{cam:t,f:n,r:s}=y.caminhao,r=y.caminhao.patrao,o=t.position.clone().addScaledVector(s,1.35).addScaledVector(n,2.2);o.y=y.pos.y;let a=t.userData.dobra,l=(B,q)=>new Promise(v=>{if(!a)return v();let W=a.rotation.y,X=0;ot(P=>{X+=P;let Z=Math.min(1,X/q);if(a.rotation.y=W+(B-W)*Ni(Z),Z>=1)return v(),!1})}),c=B=>new Promise(q=>{let v=0;ot(W=>{if(v+=W,v>B)return q(),!1})}),u=(B,q)=>new Promise(v=>{let W=0;ot(X=>{W+=X;let P=B*(1-W/q);if(t.rotation.z=Math.sin(W*22)*.04*P,t.position.y=Math.abs(Math.sin(W*13))*.08*P,W>q)return t.rotation.z=0,t.position.y=0,v(),!1})}),h=t.localToWorld(new b(0,1.3,2.15));if(r){let B=r.userData.acts,q=(De,Ne=.25)=>{let ze=B[De];if(ze){for(let[ut,fe]of Object.entries(B))if(ut!==De&&fe.isRunning()){ze.reset().play(),ze.crossFadeFrom(fe,Ne,!1);return}ze.reset().play()}},v=(De,Ne,ze)=>new Promise(ut=>{let fe=r.position.clone(),vt=r.rotation.y,ht=Math.atan2(Ne.x,Ne.z),Ct=0;ot(Ft=>{Ct+=Ft;let Dt=Math.min(1,Ct/ze);if(r.rotation.y=Zs(vt,ht,Math.min(1,Dt*2.5)),r.position.lerpVectors(fe,De,Ni(Dt)),Dt>=1)return ut(),!1})}),W=s.clone().negate(),X=t.position.clone().addScaledVector(s,1.75).addScaledVector(n,1.55);X.y=r.position.y,q("andar"),await v(X,W,.55),B.abrir_porta&&(B.abrir_porta.timeScale=1.7,B.abrir_porta.setLoop(Gs,1),B.abrir_porta.clampWhenFinished=!0,q("abrir_porta",.2)),await c(.45),await l(1.25,.4),await c(.15),y.yaw=Math.atan2(W.x,W.z);let P=y.pos.clone().addScaledVector(s,.75);P.y=r.position.y,q("andar"),await v(P,W,.8),q("bravo");let Z=null,N=null,I=[],K=new b;y.obj.traverse(De=>{De.isBone&&/Neck$/.test(De.name)&&(Z=De),De.isBone&&/Hips$/.test(De.name)&&(N=De),De.isBone&&/(Head|Neck|Spine2|Hips|Arm|ForeArm|Hand|UpLeg|Leg|Foot)$/.test(De.name)&&I.push(De)});let ue=0,he=()=>{let De=new b(Math.sin(r.rotation.y),0,Math.cos(r.rotation.y)),Ne=new b(-De.z,0,De.x),ze=new ft().setFromAxisAngle(new b(0,1,0),r.rotation.y),ut=r.position.clone().addScaledVector(De,.55);return ut.y=.12+.25*ue,y.carregado={pos:ut,quat:ze},{bF:De,bR:Ne}};r.userData.ik=()=>{let{bF:De,bR:Ne}=he();if(!Z||!N)return;y.obj.position.copy(y.carregado.pos),y.obj.quaternion.copy(y.carregado.quat),y.obj.updateMatrixWorld(!0);let ze=1e9;for(let vt of I)vt.getWorldPosition(K),ze=Math.min(ze,K.sub(r.position).dot(De));ze<.35&&(y.carregado.pos.addScaledVector(De,.35-ze),y.obj.position.copy(y.carregado.pos),y.obj.updateMatrixWorld(!0));let ut=Z.getWorldPosition(new b).addScaledVector(De,-.1);ut.y+=.04;let fe=N.getWorldPosition(new b).addScaledVector(De,-.14);Bo(r.userData.bracos.R,ut,Ne),Bo(r.userData.bracos.L,fe,Ne.clone().negate())},Ut(y.acts.debatendo?"debatendo":"flutuar",.2);let j=Promise.resolve();i.resposta2&&i.resposta3&&(Fi.textContent="",y.protestou=!0,j=ti(i.resposta2,i.audio2)),await new Promise(De=>{let Ne=0;ot(ze=>{if(Ne+=ze,ue=Math.min(1,Ne/.35),Ne>.7)return De(),!1})});let de=o.clone().addScaledVector(s,1.3);de.y=r.position.y,q("andar"),B.andar&&(B.andar.timeScale=1.6),await v(de,W,1),q("bravo"),await Promise.race([j,c(3.5)]);let _e=y.carregado.pos.clone(),oe=y.carregado.quat.clone();r.userData.ik=null,await new Promise(De=>{let Ne=0;ot(ze=>{Ne+=ze;let ut=Math.min(1,Ne/.5),fe=_e.clone().lerp(h.clone().setY(.4),ut);fe.y+=Math.sin(ut*Math.PI)*1;let vt=oe.clone().multiply(new ft().setFromAxisAngle(new b(1,0,0),ut*Math.PI*1.5));if(y.carregado={pos:fe,quat:vt},ut>=1)return De(),!1})}),y.carregado=null,y.obj.visible=!1,y.pos.copy(o),r.visible=!1,Do();let pe=u(1.4,.5);await c(.15),await l(0,.2),Do(),await pe,await c(.15);let me=Qt("briga",1.1),ve=(async()=>{await c(.3),i.briga&&(Fi.textContent="",await ti(i.briga,i.audioBriga)),await c(.3)})(),be=!1,Qe=!1,Ye=!0;me.then(()=>{be=!0}),ve.then(()=>{Qe=!0,Ye=!1,Lr("briga",.3)}),setTimeout(()=>{Ye=!1,Lr("briga",.3)},6e3),await new Promise(De=>{let Ne=0,ze=null;ot(ut=>{Ne+=ut,!Ye&&ze===null&&(ze=Ne);let fe=Ye?1:Math.max(0,1-(Ne-ze)*3);if(t.rotation.z=(Math.sin(Ne*19)*.05+Math.sin(Ne*31)*.025)*fe,t.position.y=Math.abs(Math.sin(Ne*11))*.1*fe,!Ye&&fe<=0)return t.rotation.z=0,t.position.y=0,De(),!1})}),await c(.15)}else Ut("andar",.3),y.acts.andar.timeScale=1,await new Promise(B=>{let q=y.pos.clone(),v=y.yaw,W=Math.atan2(o.x-q.x,o.z-q.z),X=0;ot(P=>{X+=P;let Z=Math.min(1,X/1.4);if(y.yaw=Zs(v,W,Math.min(1,Z*3)),y.pos.lerpVectors(q,o,Ni(Z)),Z>=1)return B(),!1})}),y.obj.visible=!1,await u(1,1.5);let d=Math.atan2(s.x,s.z),f=new ft().setFromAxisAngle(new b(0,1,0),d),m=t.localToWorld(new b(0,3.05,-.9)).addScaledVector(s,.55),x=y.pos.y;Ut("bravo",.01),y.yaw=d,y.carregado={pos:m.clone().setY(m.y-3),quat:f.clone()},y.obj.visible=!0,y.obj.position.copy(y.carregado.pos),y.obj.quaternion.copy(f),y.mixer.update(.05),y.obj.updateMatrixWorld(!0);let p=y.cabeca?y.cabeca.getWorldPosition(new b).y-y.obj.position.y:1.6,g=m.clone().setY(m.y-p+.04),M=g.clone().setY(g.y-.45);y.carregado={pos:M.clone(),quat:f.clone()};let w=y.planoEvento,E=t.userData.alcapao;E&&(Do(),await new Promise(B=>{let q=0;ot(v=>{q+=v;let W=Math.min(1,q/.22);if(E.rotation.z=-1.95*(1-Math.pow(1-W,3)),W>=1)return B(),!1})})),await c(.1),YE();let C=m.clone().setY(m.y+.22);y.balaoCanto=!0,y.planoEvento={cam:C.clone().addScaledVector(s,1.05).addScaledVector(n,.15).setY(C.y+.12),olha:C.clone().setY(C.y-.03),corte:!0},await new Promise(B=>{let q=0;ot(v=>{q+=v;let W=Ni(Math.min(1,q/.35));if(y.carregado={pos:M.clone().lerp(g,W),quat:f.clone()},W>=1)return B(),!1})}),await c(1.5);let R=o.clone().addScaledVector(s,2.1).addScaledVector(n,.8);R.y=x;let _=m.clone().lerp(R,.5);y.planoEvento={cam:_.clone().addScaledVector(n,9.5).addScaledVector(s,3.2).setY(x+3.1),olha:_.clone().addScaledVector(s,.3).setY(x+2.3),corte:!0};let T=m.clone();y.acts.saltando&&Ut("saltando",.15),await new Promise(B=>{let q=0;ot(v=>{q+=v;let W=Math.min(1,q/.5),X=g.clone().lerp(T,Ni(W));if(X.y+=Math.sin(W*Math.PI)*.35,y.carregado={pos:X,quat:f.clone()},W>=1)return B(),!1})}),Ut("bravo",.25);let H=(B,q)=>new Promise(v=>{let W=y.yaw,X=0;ot(P=>{X+=P;let Z=Ni(Math.min(1,X/q));if(y.yaw=Zs(W,B,Z),y.carregado={pos:T.clone(),quat:new ft().setFromAxisAngle(new b(0,1,0),y.yaw)},Z>=1)return v(),!1})});await c(.1),await H(d+1,.3),await c(.25),await H(d-1,.4),await c(.25),await H(d,.2),await c(.1);let O=o,V=O.clone().addScaledVector(s,.3);V.y=x;{Ut("flutuar",.1),y.yaw=Math.atan2(s.x*1.7+n.x*.8,s.z*1.7+n.z*.8);let B=new ft().setFromAxisAngle(new b(0,1,0),y.yaw),q=de=>B.clone().multiply(new ft().setFromAxisAngle(new b(1,0,0),de)),v=new b(0,.95,0),W=T.clone();W.y=T.y+.95;let X=O.clone().addScaledVector(s,2.1).addScaledVector(n,.8);X.y=x+.2;let P=.8;await new Promise(de=>{let _e=0;ot(oe=>{_e+=oe;let pe=Math.min(1,_e/P),me=W.clone().lerp(X,pe);me.y=W.y+(X.y-W.y)*pe*pe+Math.sin(pe*Math.PI)*.7;let ve=q(Math.min(Math.PI/2,.3+pe*1.6));if(y.carregado={pos:me.clone().sub(v.clone().applyQuaternion(ve)),quat:ve},pe>=1)return de(),!1})}),Qg(X.clone().setY(x),18),jE(1.4),y.balaoCanto=!1,Do();let Z=X.clone(),N=X.clone().addScaledVector(s,.45).addScaledVector(n,.2);await new Promise(de=>{let _e=0;ot(oe=>{_e+=oe;let pe=Math.min(1,_e/.3),me=Z.clone().lerp(N,1-Math.pow(1-pe,2)),ve=q(Math.PI/2);if(y.carregado={pos:me.clone().sub(v.clone().applyQuaternion(ve)),quat:ve},pe>=1)return de(),!1})}),y.pos.copy(N).setY(V.y);let I=y.acts.levantando,K=q(Math.PI/2),ue=N.clone().sub(v.clone().applyQuaternion(K)),he=new ft().setFromAxisAngle(new b(0,1,0),y.yaw),j=y.pos.clone();I&&(I.timeScale=0,I.time=0,Ut("levantando",.3)),await new Promise(de=>{let _e=0;ot(oe=>{_e+=oe;let pe=Ni(Math.min(1,_e/.3));if(y.carregado={pos:ue.clone().lerp(j,pe),quat:K.clone().slerp(he,pe)},pe>=1)return de(),!1})}),y.carregado=null}if(l(0,.3),y.acts.levantando){y.acts.levantando.timeScale=2.3,y.mixer&&y.acts.levantando.getEffectiveWeight()<.9&&Ut("levantando",.25);let B=y.acts.levantando.getClip().duration/2.3;setTimeout(()=>{y.caminhao&&ff()},900);let q=y.acts.levantando,v=q.getClip().duration;await new Promise(W=>{let X=0;ot(P=>{if(X+=P,q.time>=v-.3||X>B*3)return W(),!1})})}else ff();et.remove(r||new zt),y.caminhao&&(y.caminhao.patrao=null),y.yaw=Math.atan2(n.x,n.z),Ut("bravo",.4)}var KE=new b;function JE(){if(!y.ossosChao||!y.obj.visible)return;let i=y.chaoY!=null?y.chaoY:y.pos.y;if(y.obj.position.y>i+3)return;y.obj.updateMatrixWorld(!0);let e=0;for(let t of y.ossosChao){let n=t.o.getWorldPosition(KE).y;e=Math.max(e,i+t.f-n)}e>.002&&(y.obj.position.y+=e,y.obj.updateMatrixWorld(!0))}var vi=null;function e0(){let i=new _t,e=Ws(nc);i.add(e),e.traverse(o=>{o.isMesh&&(o.frustumCulled=!1,o.castShadow=!1)});let t=new vs(e),n=t.clipAction(No[2]||No[0]);n.timeScale=2.1,n.play();let s=No[0]?t.clipAction(No[0]):null,r={};return e.traverse(o=>{o.isBone&&(r[o.name.replace(/_\d+$/,"").replace("Quadruped_Skeleton_","")]=o)}),i.userData={mixer:t,corre:n,parado:s,pescoco:[r.Spine5,r.Spine6,r.Chest1].filter(Boolean),lombo:r.Spine2||r.Spine1,chifrada:0},et.add(i),i}function $E(i){let e=Dn[(QE(i.nome||"")>>>0)%Dn.length],t=ku(e),n=new _t;n.add(t.inner),et.add(n);let s=t.acts.sentar,r=0;if(s){s.play();let f=1e9,m=null;t.inner.traverse(x=>{!m&&x.isBone&&/Pelvis|Hips|bip[_\s]?\d*_?\d*$/i.test(x.name)&&(m=x)});for(let x=0;x<s.getClip().duration;x+=.2){s.time=x,t.mixer.update(0),t.inner.updateMatrixWorld(!0);let p=m?m.getWorldPosition(new b).y:0;p<f&&(f=p,r=x)}s.time=r,s.paused=!0,t.acts.andar.stop()}t.mixer.update(0),t.inner.updateMatrixWorld(!0);let o={};t.inner.traverse(f=>{let m=f.isBone&&/bip[_\s]?([LR])[_\s]?(Thigh|Calf)/i.exec(f.name);m&&!o[m[1]+m[2]]&&(o[m[1]+m[2]]=f)});let a=null;t.inner.traverse(f=>{!a&&f.isBone&&/Pelvis/i.test(f.name)&&(a=f)});let l=o.LThigh?o.LThigh.getWorldPosition(new b).y:e.alt*.45,c=null;t.inner.traverse(f=>{!c&&/^bip[_\s]?Head\d*_\d+$/i.test(f.name)&&(c=f)}),c||t.inner.traverse(f=>{!c&&f.isBone&&/head/i.test(f.name)&&!/nub|top|end/i.test(f.name)&&(c=f)}),c&&c.scale.setScalar(.001);let u=u0(i.foto,i.nome);et.add(u);let h=document.createElement("div");h.className="morador";let d=document.createElement("span");return d.textContent="@"+String(i.nome||i.arroba||"").slice(0,18),h.append(d),{holder:n,pe:t,ossos:If(t.inner),pernas:o,osCab:c,cab:u,rot:h,yQ:l,alt:e.alt,tchau:0}}function QE(i){let e=0;for(let t of String(i))e=e*31+t.charCodeAt(0)|0;return e}function bu(i,e,t=1){let n=new ri(new Zn({map:ci(),color:11901558,transparent:!0,opacity:.6*t,depthWrite:!1}));n.position.copy(e),n.position.y+=.3+Math.random()*.5,n.position.x+=(Math.random()-.5)*1.2,n.position.z+=(Math.random()-.5)*1.2;let s=1+Math.random();n.scale.setScalar(s),et.add(n),i.poeiras.push({m:n,t:0,s0:s,vida:2+Math.random()*1.2})}function eS(i){let e=new _t;e.position.copy(i);let t=new xe(new oi(1.9,9,32,1,!0),new Et({color:16773572,transparent:!0,opacity:0,blending:Ci,depthWrite:!1,side:Kt}));t.position.y=4.5,e.add(t);let n=new xe(new Ai(2,32),new Et({color:16773572,transparent:!0,opacity:0,blending:Ci,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.2,e.add(n),et.add(e);let s=1,r=0;return ot(o=>{if(r+=(s-r)*Math.min(1,o*6),t.material.opacity=.22*r,n.material.opacity=.35*r,s===0&&r<.02)return et.remove(e),!1}),{some:()=>{s=0}}}function t0(){let i=vi;if(i){vi=null,y.musicaCena=null;for(let e of i.poeiras)et.remove(e.m);for(let e of i.nuvens||[])et.remove(e);i.touro&&et.remove(i.touro),i.mont&&(et.remove(i.mont.holder),et.remove(i.mont.cab),i.mont.rot.remove()),y.carregado=null,y.cenaLivre=!1,y.obj.visible=!0}}async function tS(i){let e=he=>new Promise(j=>{let de=0;ot(_e=>{if(de+=_e,de>he)return j(),!1})}),{r:t}=vf(),n=new b(Math.sin(y.yaw),0,Math.cos(y.yaw)),s=new b(-t.z,0,t.x);n.dot(s)<0&&s.negate();let r=s;y.estado="evento",y.cenaLivre=!0,Ut("bravo",.4);let o=y.pos.clone(),a=vi={poeiras:[],nuvens:[],lento:1};y.planoEvento={cam:o.clone().addScaledVector(r,5.2).addScaledVector(t,.9).setY(o.y+1.9),olha:o.clone().addScaledVector(r,-6).setY(o.y+1.1),corte:!0};let l=a.touro=e0(),c=l.userData,u=o.clone().addScaledVector(r,-34);u.y=o.y-.16,l.position.copy(u),l.rotation.y=Math.atan2(r.x,r.z),l.visible=!1;let h=a.mont=$E(i);ot(he=>{if(vi!==a)return!1;if(c.pescocoBase&&c.pescoco.forEach((me,ve)=>me.quaternion.copy(c.pescocoBase[ve])),c.mixer.update(he*a.lento),h.pe.mixer.timeScale=a.lento,c.pescoco.length){c.pescocoBase=c.pescoco.map(ve=>ve.quaternion.clone());let me=c.chifrada;for(let ve of c.pescoco)ve.rotateX(me*.5)}l.updateMatrixWorld(!0);let j=c.lombo?c.lombo.getWorldPosition(new b):l.position.clone().setY(1.3);h.holder.position.set(j.x,j.y+.32-h.yQ,j.z),h.holder.rotation.y=l.rotation.y,h.holder.visible=l.visible,h.cab.visible=l.visible,h.pe.mixer.update(he),h.holder.updateMatrixWorld(!0);let de=new b(Math.sin(l.rotation.y),0,Math.cos(l.rotation.y)),_e=new b(-de.z,0,de.x);for(let[me,ve]of[["L",-1],["R",1]]){let be=h.pernas[me+"Thigh"],Qe=h.pernas[me+"Calf"];if(!be||!Qe)continue;let Ye=be.getWorldPosition(new b),De=Qe.getWorldPosition(new b),Ne=De.clone().sub(Ye),ze=_e.clone().multiplyScalar(ve*Math.sign(_e.dot(Ye.clone().sub(h.holder.position))||ve));sc(be,Ne,Ne.clone().normalize().addScaledVector(ze,.8).normalize())}if(h.ossos){let me=performance.now()/1e3,ve=Math.abs(Math.sin(me*7))*.05,be=h.ossos.Lupperarm.getWorldPosition(new b),Qe=h.ossos.Rupperarm.getWorldPosition(new b),Ye=be.clone().add(Qe).multiplyScalar(.5),De=be.clone().sub(Ye).setY(0).normalize(),Ne=Qe.clone().sub(Ye).setY(0).normalize(),ze=Ye.clone().addScaledVector(de,.32);if(ze.y-=.28-ve,Bo([h.ossos.Lupperarm,h.ossos.Lforearm,h.ossos.Lhand],ze.clone().addScaledVector(De,.1),De),h.tchau>0){let ut=Qe.clone().addScaledVector(Ne,.3+Math.sin(me*9)*.12);ut.y+=.42,Bo([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],ut,Ne)}else Bo([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],ze.clone().addScaledVector(Ne,.1),Ne)}h.osCab&&(h.osCab.getWorldPosition(h.cab.position),h.cab.position.y+=.1*h.alt/1.75);let oe=h.cab.position.clone();oe.y+=.3,oe.project(on);let pe=l.visible&&oe.z<1&&Math.abs(oe.x)<1.1&&Math.abs(oe.y)<1.1;h.rot.style.display=pe?"flex":"none",pe&&(h.rot.style.transform=`translate(${Math.round((oe.x*.5+.5)*wn)}px, ${Math.round((-oe.y*.5+.5)*Gn)}px) translate(-50%, -100%)`);for(let me=a.poeiras.length-1;me>=0;me--){let ve=a.poeiras[me];ve.t+=he*a.lento;let be=ve.t/ve.vida;ve.m.scale.setScalar(ve.s0*(1+be*3)),ve.m.material.opacity=.6*(1-be),ve.m.position.y+=he*.4,be>=1&&(et.remove(ve.m),a.poeiras.splice(me,1))}});let d=(he,j,de,_e)=>new Promise(oe=>{let pe=he.distanceTo(j),me=j.clone().sub(he).normalize();l.rotation.y=Math.atan2(me.x,me.z);let ve=0,be=0;ot(Qe=>{if(vi!==a||(ve=Math.min(pe,ve+de*Qe*a.lento),l.position.copy(he).addScaledVector(me,ve),be+=Qe,be>.06&&(be=0,bu(a,l.position,1)),_e&&_e(ve/pe),ve>=pe))return oe(),!1})});y.musicaCena="tensao",Qt("passos",.5),Qt("passos",.5);let f=y.yaw,m=Math.atan2(-r.x+t.x*.6,-r.z+t.z*.6);ot(he=>{if(vi!==a||(y.yaw=Zs(y.yaw,m,Math.min(1,he*4)),Math.abs(y.yaw-m)<.02))return!1});let x=!0;(async()=>{for(;x&&vi===a;){for(let he=0;he<3;he++)bu(a,u,1.3);await e(.12)}})(),await e(2.6),Qt("passos",.7),await ti(i.resposta,i.audio),l.visible=!0,y.musicaCena="acao",Qt("touroBravo",1),Qt("passos",1);let p=o.clone().addScaledVector(r,-1.9);p.y=u.y;let g=u.clone().addScaledVector(r,5.5);setTimeout(()=>{x=!1},900);let M=y.planoEvento,w={cam:new b,olha:new b,corte:!0},E=!0;ot(()=>{if(!E||vi!==a)return!1;w.cam.copy(l.position).addScaledVector(r,4.2).addScaledVector(t,1.6),w.cam.y=l.position.y+1.9,w.olha.copy(h.cab.position),w.olha.y-=.35,w.corte=!0,y.planoEvento=w}),await d(u,g,7),c.parado&&(c.parado.reset().play(),c.parado.crossFadeFrom(c.corre,.3,!1));let C=eS(l.position);Qt("mugido",.9),await e(3),C.some(),E=!1,M.corte=!0,y.planoEvento=M;{let he=Math.atan2(r.x,r.z);ot(j=>{if(vi!==a||(y.yaw=Zs(y.yaw,he,Math.min(1,j*6)),Math.abs(y.yaw-he)<.02))return!1})}c.parado&&(c.corre.reset().play(),c.corre.crossFadeFrom(c.parado,.2,!1)),Qt("touroBravo",1),Qt("passos",1),setTimeout(()=>Qt("passos",1),1400),await d(g,p,11,he=>{c.chifrada=he>.9?-(he-.9)*10:0}),Qt("mugido",.8),Do();let R=performance.now(),_=Qt("grito",1.1);Qt("subindo",.9);let T=0;ot(he=>{if(T+=he,c.chifrada=T<.18?-1+T/.18*2.2:Math.max(0,1.2-(T-.18)*3),T>.8)return c.chifrada=0,!1}),Ut(y.acts.debatendo?"debatendo":"flutuar",.1);let H=new b(0,.95,0),O=o.clone();O.y=o.y+.95,await new Promise(he=>{let j=0;ot(de=>{j+=de;let _e=O.clone().addScaledVector(r,j*2.2);_e.y+=j*13-j*j*1.5;let oe=new ft().setFromAxisAngle(new b(0,1,0),y.yaw).multiply(new ft().setFromAxisAngle(new b(1,0,0),-j*5));if(y.carregado={pos:_e.sub(H.clone().applyQuaternion(oe)),quat:oe},j>1.3)return he(),!1})}),c.corre.timeScale=.9;let V=o.clone();V.y=380;let B=V.clone().addScaledVector(r,4.6).addScaledVector(t,.6);B.y-=.4,y.planoEvento={cam:B,olha:V.clone().setY(V.y+1.7),corte:!0};let q=new Zn({map:ci(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1});for(let he=0;he<14;he++){let j=new ri(q);j.position.copy(V).addScaledVector(r,-18-Math.random()*14).addScaledVector(t,(Math.random()-.5)*40),j.position.y+=(Math.random()-.3)*30,j.scale.set(9+Math.random()*8,4+Math.random()*3,1),et.add(j),a.nuvens.push(j)}let v=!0,W=0;ot(he=>{if(!v||vi!==a)return!1;W+=he;for(let _e of a.nuvens)_e.position.y-=he*7,_e.position.y<V.y-20&&(_e.position.y+=45);let j=new ft().setFromAxisAngle(new b(0,1,0),Math.atan2(-r.x,-r.z)+Math.sin(W*1.3)*.5).multiply(new ft().setFromAxisAngle(new b(0,0,1),Math.sin(W*2.1)*.35)),de=V.clone();de.y+=1+Math.sin(W*2.5)*.15,y.carregado={pos:de.sub(H.clone().applyQuaternion(j)),quat:j}}),await Promise.race([_,e(3.2)]),await e(.15),await ti(i.resposta2||"Pra que fazer isso?! Eu n\xE3o posso pegar atestado, sou pai de fam\xEDlia!",i.audio2),v=!1,Qt("caindo",1),await new Promise(he=>{let j=0;ot(de=>{j+=de;for(let pe of a.nuvens)pe.position.y+=de*(8+j*14);let _e=new ft().setFromAxisAngle(new b(0,1,0),Math.atan2(-r.x,-r.z)).multiply(new ft().setFromAxisAngle(new b(1,0,0),Math.PI/2*Math.min(1,j))),oe=V.clone();if(oe.y+=1-j*j*3,y.carregado={pos:oe.sub(H.clone().applyQuaternion(_e)),quat:_e},j>1.3)return he(),!1})});for(let he of a.nuvens)et.remove(he);a.nuvens=[],y.planoEvento={cam:o.clone().addScaledVector(r,5.6).addScaledVector(t,.9).setY(o.y+2.1),olha:o.clone().addScaledVector(r,-2).setY(o.y+.7),corte:!0};let X=o.clone().addScaledVector(r,-7).addScaledVector(t,-2.6);X.y=u.y;let P=o.clone().addScaledVector(r,30).addScaledVector(t,-2.6);P.y=u.y,c.corre.timeScale=2.1,l.position.copy(X),h.tchau=1,Qt("bizarro",.8),d(X,P,6.5).then(()=>{vi===a&&(l.visible=!1)});let Z=o.clone().addScaledVector(r,.6);Z.y=o.y+.2;let N=Math.atan2(r.x,r.z),I=new ft().setFromAxisAngle(new b(0,1,0),N).multiply(new ft().setFromAxisAngle(new b(1,0,0),Math.PI/2));Ut("flutuar",.1),await new Promise(he=>{let j=0;ot(de=>{j+=de;let _e=Math.min(1,j/.9),oe=Z.clone();if(oe.y+=(1-_e*_e)*14,y.carregado={pos:oe.sub(H.clone().applyQuaternion(I)),quat:I},_e>=1)return he(),!1})}),Lr("caindo",.1),Qt("impacto",1.2);for(let he=0;he<14;he++)bu(a,Z,.9);y.yaw=N,y.pos.copy(Z).setY(o.y);let K={pos:Z.clone().sub(H.clone().applyQuaternion(I)),quat:I.clone()};y.carregado=K;let ue=y.acts.flutuar;ue&&(ue.time=.35,ue.timeScale=0),await e(.8),i.audio3&&(Yg(i.audio3),await e(2.2)),await e(.4);{let he=y.acts.levantando,j=new ft().setFromAxisAngle(new b(0,1,0),N),de=y.pos.clone();he&&(he.timeScale=0,he.time=0,Ut("levantando",.5)),await new Promise(_e=>{let oe=0;ot(pe=>{oe+=pe;let me=Ni(Math.min(1,oe/.5));if(y.carregado={pos:K.pos.clone().lerp(de,me),quat:K.quat.clone().slerp(j,me)},me>=1)return _e(),!1})}),y.carregado=null,ue&&(ue.timeScale=1)}if(y.acts.levantando){y.acts.levantando.timeScale=.75;let he=y.acts.levantando,j=he.getClip().duration;await new Promise(de=>{let _e=0;ot(oe=>{if(_e+=oe,he.time>=j-.3||_e>16)return de(),!1})})}else await e(2);Ut("bravo",.3),await e(.4),i.resposta3&&(Fi.textContent="",await ti(i.resposta3,i.audio4)),await e(.8),t0(),y.planoEvento=null,zu()}var Ks=50,Sg=[16726876,16760878,3654655,8118346,11824127,16742959,16740039,3073732,16773194,4881407],n0=new sn(1,20,14),nS=(()=>{let i=new oi(.16,.22,8);return i.rotateX(Math.PI),i.translate(0,-1.06,0),Ss([n0.toNonIndexed(),i.toNonIndexed()])})(),qe={lista:[],malha:null,linhas:null,voo:!1,alvoN:0,nuvens:[]};qe.malha=new Rn(nS||n0,new it({roughness:.22,metalness:.05,transparent:!0,opacity:.9,emissive:16777215,emissiveIntensity:.06}),Ks);qe.malha.instanceMatrix.setUsage(Fa);qe.malha.count=0;qe.malha.frustumCulled=!1;qe.malha.renderOrder=2;for(let i=0;i<Ks;i++)qe.malha.setColorAt(i,new He(16777215));et.add(qe.malha);{let i=new Zt;i.setAttribute("position",new jt(new Float32Array(Ks*2*3+6),3)),qe.linhas=new fr(i,new Hs({color:16052714,transparent:!0,opacity:.75})),qe.linhas.frustumCulled=!1,et.add(qe.linhas)}var wf=()=>zo||Jt.modoTeste,i0=i=>Math.max(.062,Math.min(.15,.15*Math.pow(8/(8+i),.35))),Kd=new Map;function iS(i){if(Kd.has(i))return Kd.get(i);let e=Math.PI*(3-Math.sqrt(5)),t=[];for(let n=0;n<i;n++){let s=(n+.5)/i,r=1-2*s,o=Math.sqrt(Math.max(0,1-r*r)),a=n*e,l=Math.cbrt(n*.618034%1*.85+.15);t.push(new b(Math.cos(a)*o*l,r*l*1.05,Math.sin(a)*o*l))}return Kd.set(i,t),t}function hf(i=!0){let e=new He(Sg[(qe.lista.length*7+Math.floor(Math.random()*3))%Sg.length]),t={cor:e,s:i?0:1,fase:Math.random()*6.28,rel:null,vel:new b,pos:new b};return qe.malha.setColorAt(qe.lista.length,e),qe.malha.instanceColor.needsUpdate=!0,qe.lista.push(t),i&&wf()&&cS(),t}function ic(i=!1){let e=qe.lista.pop();e&&(i&&(aS(e.pos,e.cor,i0(qe.lista.length+1)),wf()&&lS()),qe.malha.count=qe.lista.length)}var wu=null;function Tf(i,e){i=Math.max(0,Math.min(Ks,i|0)),qe.alvoN=i;try{Jt.modoTeste||(localStorage.setItem("tioBaloes",String(i)),localStorage.setItem("tioBaloesT",String(Date.now())))}catch{}if(qe.voo){Ya(i);return}if(clearTimeout(wu),!e){for(;qe.lista.length>i;)ic();for(;qe.lista.length<i;)hf(!1);Ya(i);return}for(;qe.lista.length>i;)ic();Ya(qe.lista.length);let t=()=>{if(!(qe.voo||qe.lista.length>=qe.alvoN)){if(!sS()){wu=setTimeout(t,200);return}hf(!0),Ya(qe.lista.length),wu=setTimeout(t,qe.alvoN-qe.lista.length>20?90:180)}};t()}var sS=()=>!qe.voo&&y.estado!=="evento"&&Pn.style.display!=="block",s0=()=>!qe.voo&&qe.lista.length<qe.alvoN;async function rS(){let i=performance.now();for(;s0()&&performance.now()-i<6e3;)await new Promise(e=>setTimeout(e,100))}function Ya(i){let e=document.getElementById("cont-baloes");e&&(e.textContent=`\u{1F388} ${i}/${Ks}`);let t=document.getElementById("barra-baloes");t&&(t.style.width=100*i/Ks+"%")}var qs=new b,bg=new b,Ro=new b,Rr=new b,mu=new b,Co=new b,wg=new b,Tg=new tt,Ag=new ft,Rg=new b,Cg=new In,Jd=!1;function oS(i){if(Jt.jogo){qe.malha&&(qe.malha.visible=!1),qe.linhas&&(qe.linhas.visible=!1);return}let e=qe.lista.length,t=e>0&&y.obj&&y.obj.visible&&(qe.voo||y.estado!=="evento");if(qe.malha.visible=t,qe.linhas.visible=t,!t){for(let l of qe.lista)l.rel=null;Jd=!1;return}Rr.set(0,0,1).applyQuaternion(y.obj.quaternion),Rr.y=0,Rr.lengthSq()<1e-4&&Rr.set(0,0,1),Rr.normalize(),(y.peito||y.obj).getWorldPosition(qs),qs.addScaledVector(Rr,-.17),Jd&&i>0?(Ro.subVectors(qs,bg).divideScalar(i),Ro.y=0,Ro.length()>6&&Ro.setLength(6)):Ro.set(0,0,0),bg.copy(qs),Jd=!0,mu.set(-1,0,0).applyQuaternion(on.quaternion),mu.y=0,mu.normalize();let n=i0(e),s=n*1.2*Math.cbrt(e)+n,r=qe.voo?0:.15+s*.2,o=performance.now()/1e3,a=qe.linhas.geometry.attributes.position.array;for(let l=0;l<e;l++){let c=qe.lista[l],u=iS(e)[l];c.s<1&&(c.s=Math.min(1,c.s+i*3.2));let h=c.s<1?1-Math.pow(1-c.s,3)*(1-.25*Math.sin(c.s*9)):1;Co.set(u.x*s,.75+s*1.05+u.y*s,u.z*s).addScaledVector(Rr,-.18).addScaledVector(mu,r).addScaledVector(Ro,-.06),Co.x+=Math.sin(o*.9+c.fase)*n*.25,Co.y+=Math.sin(o*1.3+c.fase*1.7)*n*.2,Co.z+=Math.cos(o*.8+c.fase)*n*.25,c.rel||(c.rel=c.s<1?new b(0,0,0):Co.clone()),wg.copy(Co).sub(c.rel).multiplyScalar(18*i),c.vel.add(wg),c.vel.multiplyScalar(Math.exp(-i*5)),c.rel.addScaledVector(c.vel,i*3),c.pos.copy(qs).add(c.rel),Cg.set(0,0,Math.sin(o+c.fase)*.1),Ag.setFromEuler(Cg),Rg.set(n*h,n*1.18*h,n*h),Tg.compose(c.pos,Ag,Rg),qe.malha.setMatrixAt(l,Tg);let d=l*6;a[d]=qs.x,a[d+1]=qs.y,a[d+2]=qs.z,a[d+3]=c.pos.x,a[d+4]=c.pos.y-n*1.25*h,a[d+5]=c.pos.z}qe.malha.count=e,qe.malha.instanceMatrix.needsUpdate=!0,qe.linhas.geometry.setDrawRange(0,e*2),qe.linhas.geometry.attributes.position.needsUpdate=!0}function aS(i,e,t){let n=new Et({color:e,transparent:!0,opacity:1,side:Kt}),s=[],r=new Gt(t*.35,t*.22);for(let a=0;a<7;a++){let l=new xe(r,n);l.position.copy(i),et.add(l),s.push({m:l,v:new b((Math.random()-.5)*5,Math.random()*3,(Math.random()-.5)*5),w:Math.random()*12})}let o=0;ot(a=>{o+=a;for(let l of s)l.v.y-=9*a,l.m.position.addScaledVector(l.v,a),l.m.rotation.x+=l.w*a,l.m.rotation.y+=l.w*.7*a;if(n.opacity=Math.max(0,1-o/.6),o>.6){for(let l of s)et.remove(l.m);return r.dispose(),n.dispose(),!1}})}function Af(){if(ke=ke||new(window.AudioContext||window.webkitAudioContext),ke.state!=="running")try{ke.resume()}catch{}return ke.state==="running"?ke:null}var Pg=0;function cS(){let i=Af();if(!i)return;let e=Math.max(i.currentTime,Pg);Pg=e+.05;try{let n=i.createBuffer(1,i.sampleRate*.42,i.sampleRate),s=n.getChannelData(0),r=0;for(let p=0;p<s.length;p++)r=r*.6+(Math.random()*2-1)*.4,s[p]=r;let o=i.createBufferSource();o.buffer=n;let a=i.createBiquadFilter();a.type="bandpass",a.Q.value=2.2;let l=380+Math.random()*120;a.frequency.setValueAtTime(l,e),a.frequency.exponentialRampToValueAtTime(l*3.6,e+.42);let c=i.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(.55,e+.08),c.gain.setValueAtTime(.55,e+.42*.7),c.gain.exponentialRampToValueAtTime(1e-4,e+.42),o.connect(a),a.connect(c),c.connect(ui()),o.start(e);let u=i.createOscillator();u.type="triangle";let h=e+.42*.78,d=700+Math.random()*300;u.frequency.setValueAtTime(d,h),u.frequency.linearRampToValueAtTime(d*1.5,h+.09);let f=i.createOscillator();f.frequency.value=38;let m=i.createGain();m.gain.value=60,f.connect(m),m.connect(u.frequency);let x=i.createGain();x.gain.setValueAtTime(1e-4,h),x.gain.exponentialRampToValueAtTime(.16,h+.02),x.gain.exponentialRampToValueAtTime(1e-4,h+.11),u.connect(x),x.connect(ui()),u.start(h),f.start(h),u.stop(h+.13),f.stop(h+.13)}catch{}}function lS(i=1){let e=Af();if(!e)return;let t=e.currentTime;try{let s=e.createBuffer(1,e.sampleRate*.09,e.sampleRate),r=s.getChannelData(0);for(let h=0;h<r.length;h++)r[h]=(Math.random()*2-1)*Math.pow(1-h/r.length,6);let o=e.createBufferSource();o.buffer=s,o.playbackRate.value=.85+Math.random()*.4;let a=e.createBiquadFilter();a.type="highpass",a.frequency.value=700;let l=e.createGain();l.gain.value=1.3*i,o.connect(a),a.connect(l),l.connect(ui()),o.start(t);let c=e.createOscillator();c.type="sine",c.frequency.setValueAtTime(260+Math.random()*80,t),c.frequency.exponentialRampToValueAtTime(70,t+.07);let u=e.createGain();u.gain.setValueAtTime(.9*i,t),u.gain.exponentialRampToValueAtTime(.001,t+.09),c.connect(u),u.connect(ui()),c.start(t),c.stop(t+.1)}catch{}}var en={el:null,v:0,alvo:0,vel:1};function ja(i,e=.8){en.el||(en.el=new Audio("sons/vento.mp3"),en.el.loop=!0,en.el.volume=0),en.alvo=wf()?i:0,en.vel=1/Math.max(.1,e),en.alvo>0&&en.el.paused&&en.el.play().catch(()=>{})}setInterval(()=>{if(!en.el)return;let i=en.alvo-en.v,e=.05*en.vel;en.v+=Math.abs(i)<e?i:Math.sign(i)*e,en.el.volume=Math.max(0,Math.min(1,en.v)),en.v<=.001&&en.alvo===0&&!en.el.paused&&en.el.pause()},50);async function uS(i){let e=X=>new Promise(P=>{let Z=0;ot(N=>{if(Z+=N,Z>X)return P(),!1})});for(qe.voo=!0,clearTimeout(wu);qe.lista.length<Ks;)hf(!1);y.estado="evento",y.cenaLivre=!0,y.balaoCanto=!0,Ut("bravo",.3);let t=y.pos.clone(),n=new b(Math.sin(y.yaw),0,Math.cos(y.yaw)),s=new b(-n.z,0,n.x),r=new b(0,.95,0),o=(X,P=0,Z=0)=>new ft().setFromAxisAngle(new b(0,1,0),X).multiply(new ft().setFromEuler(new In(P,0,Z))),a=y.yaw;y.planoEvento={cam:t.clone().addScaledVector(n,6).addScaledVector(s,1.2).setY(t.y+1.4),olha:t.clone().setY(t.y+2.4),corte:!0,ceu:!0},y.musicaCena="voo",ja(.7,1),await new Promise(X=>{let P=0;ot(Z=>{P+=Z;let N=P>1.6?Math.max(0,Math.sin((P-1.6)*5))*Math.min(.18,(P-1.6)*.08):0,I=o(a,0,Math.sin(P*6)*.04*Math.min(1,P));if(y.carregado={pos:t.clone().add(r).setY(t.y+r.y+N).sub(r.clone().applyQuaternion(I)),quat:I},P>4)return X(),!1})}),Ut(y.acts.debatendo?"debatendo":"flutuar",.25),Qt("subindo",.9),ja(.35,2);let l=t.clone().add(r),c=vf(),u=t.clone().addScaledVector(n.dot(c.f)>=0?c.f:c.f.clone().negate(),7.5).addScaledVector(c.r,-1.8);Ru(u);let h=new Zn({map:ci(),color:16777215,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}),d=qe.nuvens=[],f=l.clone().addScaledVector(n,2).setY(l.y+25);for(let X=0;X<16;X++){let P=new ri(h);P.position.copy(f).addScaledVector(n,(Math.random()-.3)*60).addScaledVector(s,(Math.random()-.5)*60),P.position.y+=6+Math.random()*14,P.scale.set(9+Math.random()*8,4+Math.random()*3,1),et.add(P),d.push(P)}let m=l.clone(),x=a;await new Promise(X=>{let P=0;ot(Z=>{P+=Z;let N=Math.min(1,P/3.8);m=l.clone(),m.y+=N*N*25,m.addScaledVector(n,N*N*2);let I=o(x,0,Math.sin(P*4)*.12);if(y.carregado={pos:m.clone().sub(r.clone().applyQuaternion(I)),quat:I},y.planoEvento={cam:u.clone().setY(t.y+1.4+N*N*21),olha:m.clone().setY(m.y+1.2),corte:!0},N>=1)return X(),!1})});let p=m.clone(),g=!0,M=0,w=m.clone(),E=null,C=X=>{let P=p.clone().addScaledVector(n,X*2.4).addScaledVector(s,Math.sin(X*.45)*7);return P.y+=Math.min(1,X/4)*4+Math.sin(X*.9)*.8,P};ot(X=>{if(!g)return!1;M+=X;let P=C(M),Z=C(M+.2),N=Z.clone().sub(P);N.y=0,N.normalize(),w.copy(P);let I=s.clone().multiplyScalar(Math.cos(M*.45)>=0?-1:1),K=P.clone().addScaledVector(N,4.8).addScaledVector(I,1.4);K.y+=.55,E=E?E.lerp(K,Math.min(1,X*3)):K.clone();let ue=E.clone().sub(P);x=Zs(x,Math.atan2(ue.x,ue.z),Math.min(1,X*4));let he=o(x,Math.sin(M*2.2)*.1,Math.sin(M*3.1)*.18);y.carregado={pos:P.clone().sub(r.clone().applyQuaternion(he)),quat:he},y.planoEvento={cam:E.clone(),olha:P.clone().setY(P.y+.75),corte:!0,ceu:!0}}),await e(.6),await ti(i.resposta||"Me desce daqui, pessoal! Pra que tanto bal\xE3o?!",i.audio),await e(.4);let R=.2;for(;qe.lista.length>1;)ic(!0),await e(R),R=Math.max(.035,R*.93);await e(.35),g=!1;let _=w.clone(),T=o(x);y.carregado={pos:_.clone().sub(r.clone().applyQuaternion(T)),quat:T};let H=new b(Math.sin(x),0,Math.cos(x));y.planoEvento={cam:_.clone().addScaledVector(H,2.4).setY(_.y+.75),olha:_.clone().setY(_.y+.65),corte:!0,ceu:!0},await e(.5),ic(!0),y.musicaCena="silencio",ja(.08,.3),Ut(y.acts.flutuar?"flutuar":"bravo",.25);let O=!0;ot(X=>{if(!O)return!1;let P=performance.now()/1e3,Z=_.clone();Z.y+=Math.sin(P*2.2)*.06;let N=o(x,0,Math.sin(P*1.7)*.05);y.carregado={pos:Z.sub(r.clone().applyQuaternion(N)),quat:N}}),await e(1),await ti(i.ultimas||"Ferrou.",i.audioUltimas),await e(.35),O=!1,ja(0,.2),Qt("grito",1.1),Qt("caindo",1),Ut(y.acts.debatendo?"debatendo":"flutuar",.1),await new Promise(X=>{let P=0;ot(Z=>{P+=Z;for(let K of d)K.position.y+=Z*(8+P*16);let N=o(x,Math.PI/2*Math.min(1,P*1.2)),I=_.clone();if(I.y-=P*P*7,y.carregado={pos:I.sub(r.clone().applyQuaternion(N)),quat:N},y.planoEvento={cam:_.clone().addScaledVector(H,2.6).setY(_.y+1.2),olha:_.clone().setY(_.y-P*P*6),corte:!0,ceu:!0},P>1.1)return X(),!1})});for(let X of d)et.remove(X);h.dispose();let V=t.clone().addScaledVector(n,.6);V.y=t.y+.2;let B=Math.atan2(n.x,n.z),q=o(B,Math.PI/2);y.planoEvento={cam:t.clone().addScaledVector(n,5.6).addScaledVector(s,.9).setY(t.y+2.1),olha:t.clone().addScaledVector(n,-2).setY(t.y+.7),corte:!0,ceu:!0},Ut("flutuar",.1),await new Promise(X=>{let P=0;ot(Z=>{P+=Z;let N=Math.min(1,P/.8),I=V.clone();if(I.y+=(1-N*N)*14,y.carregado={pos:I.sub(r.clone().applyQuaternion(q)),quat:q},N>=1)return X(),!1})}),Lr("caindo",.1),Qt("impacto",1.2),Qg(V.clone().setY(t.y),22),y.yaw=B,y.pos.copy(V).setY(t.y);let v={pos:V.clone().sub(r.clone().applyQuaternion(q)),quat:q.clone()};y.carregado=v;let W=y.acts.flutuar;W&&(W.time=.35,W.timeScale=0),await e(.9),i.audio3&&(Yg(i.audio3),await e(2.2)),await e(.3);{let X=y.acts.levantando,P=o(B),Z=y.pos.clone();X&&(X.timeScale=0,X.time=0,Ut("levantando",.5)),await new Promise(N=>{let I=0;ot(K=>{I+=K;let ue=Ni(Math.min(1,I/.5));if(y.carregado={pos:v.pos.clone().lerp(Z,ue),quat:v.quat.clone().slerp(P,ue)},ue>=1)return N(),!1})}),y.carregado=null,W&&(W.timeScale=1)}if(y.acts.levantando){y.acts.levantando.timeScale=.8;let X=y.acts.levantando,P=X.getClip().duration;await new Promise(Z=>{let N=0;ot(I=>{if(N+=I,X.time>=P-.3||N>14)return Z(),!1})})}else await e(2);Ut("bravo",.3),y.balaoCanto=!1,await e(.4),i.resposta2&&(Fi.textContent="",await ti(i.resposta2,i.audio2)),await e(.6),Rf()}function Rf(){for(ja(0,.3),(y.musicaCena==="voo"||y.musicaCena==="silencio")&&(y.musicaCena=null);qe.lista.length;)ic();for(let e of qe.nuvens||[])et.remove(e);qe.nuvens=[],qe.voo=!1,qe.alvoN=0,Ya(0);try{Jt.modoTeste||localStorage.setItem("tioBaloes","0")}catch{}y.carregado=null,y.cenaLivre=!1,y.balaoCanto=!1,y.obj.visible=!0;let i=y.acts.flutuar;i&&(i.timeScale=1),window.__sock&&window.__sock.connected&&window.__sock.emit("vooFim"),zu()}var kn=null,Qa=!1;function r0(i,e){y.obj.updateMatrixWorld(!0);let t=new b(0,0,1).transformDirection(y.obj.matrixWorld);t.y=0,t.normalize();let n=new b(-t.z,0,t.x),s=e-i.y,r=Math.max(.1,s*.5),o=new it({color:16110187,roughness:.65}),a=[],l=(c,u,h)=>{let d=new xe(new sn(c,18,14),o);return d.position.copy(u),h&&d.scale.copy(h),d.lookAt(u.clone().add(t)),et.add(d),a.push(d),d};l(r*1.02,new b(i.x,e-r*.45,i.z).addScaledVector(t,-r*.8),new b(1.2,.9,1)),l(r*1,new b(i.x,i.y-r*.3,i.z).addScaledVector(t,-r*1.25),new b(1.25,1.8,.6));for(let c of[-1,1])l(r*.42,new b(i.x,i.y-r*.05,i.z).addScaledVector(n,c*r*1.2).addScaledVector(t,-r*.6),new b(1,2,1));l(r*.42,new b(i.x,e+r*.02,i.z).addScaledVector(t,r*.1),new b(1.7,.45,.6));for(let c of a)y.cabeca.attach(c);return a}function hS(){if(!kn)return;let i=kn.pecas.filter(n=>n.userData.peruca);for(let n of i)n.parent&&n.parent.remove(n),n.geometry.dispose();y.obj.updateMatrixWorld(!0);let e=y.cabeca.getWorldPosition(new b),t=r0(e,e.y+kn.alturaCabeca);for(let n of t)n.userData.peruca=!0,n.visible=!1;kn.pecas=kn.pecas.filter(n=>!n.userData.peruca).concat(t)}function Cf(){if(kn)return kn;let i=y.malhas[0];if(!i||!i.material.map)return null;let e=i.material.map.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let g=0;g<r.length;g+=4){let M=r[g],w=r[g+1],E=r[g+2];if(E>M+18&&E>=w+6){let C=Math.min(1.25,Math.max(.35,(M+w+E)/3/70));r[g]=Math.min(255,245*C),r[g+1]=Math.min(255,75*C),r[g+2]=Math.min(255,165*C)}}n.putImageData(s,0,0);let o=new yn(t);o.colorSpace=i.material.map.colorSpace,o.flipY=i.material.map.flipY,o.needsUpdate=!0,y.obj.updateMatrixWorld(!0);let a=null;y.obj.traverse(g=>{!a&&g.isBone&&/Hips$/.test(g.name)&&(a=g)});let l=y.cabeca.getWorldPosition(new b),c=a.getWorldPosition(new b),u=new b,h=l.y+.2,d=.2;for(let g of y.malhas){let M=g.geometry.attributes.position;for(let w=0;w<M.count;w+=3){u.fromBufferAttribute(M,w),g.applyBoneTransform(w,u),u.applyMatrix4(g.matrixWorld),Math.hypot(u.x-l.x,u.z-l.z)<.13&&u.y>l.y&&(h=Math.max(h,u.y));let C=Math.hypot(u.x-c.x,u.z-c.z);Math.abs(u.y-(c.y+.02))<.05&&C<.3&&(d=Math.max(d,C))}}let f=r0(l,h),m={rt:d*1.08,rb:d*1.9,h:.58,rad:28,seg:6},x=new xe(new $t(m.rt,m.rb,m.h,m.rad,m.seg,!0),new it({color:16732067,roughness:.45,metalness:.15,side:Kt}));x.position.copy(c),x.position.y-=.22,et.add(x),a.attach(x),x.userData.sr=m;let p=g=>{let M=null;return y.obj.traverse(w=>{!M&&w.isBone&&g.test(w.name)&&(M=w)}),M};x.userData.pernas=[p(/LeftLeg$/),p(/LeftFoot$/),p(/RightLeg$/),p(/RightFoot$/)].filter(Boolean),ot(()=>{x.visible&&fS(x)});for(let g of f)g.userData.peruca=!0;kn={rosa:o,azul:i.material.map,pecas:[...f,x],alturaCabeca:h-l.y};for(let g of kn.pecas)g.visible=!1;return kn}var dS=new b;function fS(i){let{rt:e,rb:t,h:n,rad:s,seg:r}=i.userData.sr,o=i.geometry.attributes.position;i.updateMatrixWorld(!0);let a=i.userData.pernas.map(u=>i.worldToLocal(u.getWorldPosition(dS.clone()))),l=Math.hypot(n,t-e),c=Math.atan2(t-e,n);for(let u=0;u<=s;u++){let h=u/s*Math.PI*2,d=Math.sin(h),f=Math.cos(h),m=c;for(let x of a){let p=Math.hypot(x.x,x.z);if(p<1e-4)continue;let g=(x.x*d+x.z*f)/p,M=Math.min(1,Math.max(0,(g-.55)/.35));if(M<=0)continue;let w=p-e,E=n/2-x.y;if(E<-.05||Math.hypot(w,E)>l*1.35)continue;let C=Math.atan2(w,Math.max(E,.01))+.22;C>c&&(m=Math.max(m,c+(Math.min(C,2.2)-c)*M))}for(let x=0;x<=r;x++){let p=x/r,g=x*(s+1)+u,M=e+Math.sin(m)*l*p;o.setXYZ(g,M*d,n/2-Math.cos(m)*l*p,M*f)}}o.needsUpdate=!0,i.geometry.computeVertexNormals()}var gu=null;function Du(i,e){if(!gu){let t=new _t,n=new xe(new $t(.18,1.25,7,32,1,!0),new Et({color:16774084,transparent:!0,opacity:0,blending:Ci,depthWrite:!1,side:Kt,fog:!1}));n.position.y=3.5,t.add(n);let s=new xe(new Ai(1.25,32),new Et({color:16774084,transparent:!0,opacity:0,blending:Ci,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.03,t.add(s);let r=new gr(16773580,0,12,.32,.45,1);r.position.set(0,7,0),t.add(r),t.add(r.target),et.add(t),gu={g:t,cone:n,chao:s,luz:r,k:0,alvo:0},ot(o=>{let a=gu;a.k+=(a.alvo-a.k)*Math.min(1,o*6),a.cone.material.opacity=.28*a.k,a.chao.material.opacity=.35*a.k,a.luz.intensity=60*a.k,a.g.visible=a.k>.01,Nn.toneMappingExposure=1.12-.5*a.k,y.obj&&a.g.position.set(y.pos.x,y.pos.y-.16,y.pos.z)})}gu.alvo=i?1:0}function df(i){let e=Cf();if(e){for(let t of y.malhas)t.material.map=i?e.rosa:e.azul,t.material.needsUpdate=!0;for(let t of e.pecas)t.visible=i}}function pS(){Qa=!1;try{df(!1),Du(!1)}catch{}Lr("survive",.3),Lr("surviveIntro",.3)}async function mS(i){let e=p=>new Promise(g=>{let M=0;ot(w=>{if(M+=w,M>p)return g(),!1})}),t=(p,g,M)=>new Promise(w=>{let E=0;ot(C=>{E+=C;let R=Math.min(1,E/M);if(y.yaw=p+(g-p)*Ni(R),R>=1)return w(),!1})});y.estado="evento",y.cenaLivre=!0,Ut("bravo",.3);let n=y.yaw,s=new b(Math.sin(n),0,Math.cos(n)),r=y.pos.clone();y.planoEvento={cam:r.clone().addScaledVector(s,4.3).setY(r.y+1.6),olha:r.clone().setY(r.y+1.15),corte:!0},Cf(),Ut("bravo",.01),y.mixer.update(.5),hS(),Qa=!0;let o=performance.now(),a=Qt("survive",1.1);for(await t(n,n+Math.PI,.6),df(!0);performance.now()-o<5100;)await e(.05);Du(!0,r),await t(n+Math.PI,n+Math.PI*2,.6),y.yaw=n;let l=["cancan","silly","salsa","maraschino","salsa2"].filter(p=>y.acts[p]);for(let p=l.length-1;p>0;p--){let g=Math.floor(Math.random()*(p+1));[l[p],l[g]]=[l[g],l[p]]}l.length||l.push("danca1","danca2");let c=p=>{let g=Cu.survive;g&&g.g.gain.setTargetAtTime(g.base/1.1*p,ke.currentTime,.15)};c(.85);let u=o+24e3,h=0,d=()=>{Ut(l[h++%l.length],.35)};d();let f=performance.now()+4200,m=!0;ot(()=>{if(!Qa||!m)return!1;performance.now()>f&&(d(),f=performance.now()+4200)}),await e(.5),c(.45),await ti(i.resposta,i.audio),c(.85),await e(1.2),i.resposta2&&(Fi.textContent="",c(.45),await ti(i.resposta2,i.audio2),c(.85)),c(1.1);let x=Math.max(u+4e3,performance.now()+6e3);for(;performance.now()<x;)await e(.1);m=!1,await e(.3),Ut("bravo",.3),await t(n,n+Math.PI,.5),df(!1),Du(!1),await t(n+Math.PI,n+Math.PI*2,.5),y.yaw=n,Lr("survive",1),Qa=!1,Ut("bravo",.3),i.resposta3&&(Fi.textContent="",await e(.6),await ti(i.resposta3,i.audio4)),y.cenaLivre=!1,y.planoEvento=null,zu()}var $d=["sons/trilha2.mp3","sons/trilha1.mp3"],Qd=Math.max(0,Math.min(1,parseFloat(Ui.get("musica")??"0.35"))),Xt={el:null,i:Math.random()<.5?0:1,vol:0,tocando:!1};function o0(){Xt.el||(Xt.el=new Audio,Xt.el.preload="auto",Xt.el.onended=()=>{Xt.i=(Xt.i+1)%$d.length,Xt.el.src=$d[Xt.i],Xt.el.play().catch(()=>{Xt.tocando=!1})},Xt.el.src=$d[Xt.i],Xt.el.volume=0),Xt.el.play().then(()=>{Xt.tocando=!0}).catch(()=>{Xt.tocando=!1})}setInterval(()=>{if(Qd<=0)return;let i=rc&&zo;if(i&&!Xt.tocando&&o0(),!Xt.el)return;let e=!i||Qa||y.musicaCena?0:y.falando||window.__gritando>performance.now()?Qd*(Jt.jogo?.2:.4):Qd;Xt.vol+=(e-Xt.vol)*.25,Xt.el.volume=Math.max(0,Math.min(1,Xt.vol)),y.musicaCena&&y.estado!=="evento"?(Xt.foraCena=(Xt.foraCena||0)+1)>30&&(y.musicaCena=null,Xt.foraCena=0):Xt.foraCena=0;for(let t of a0){let n=i&&y.musicaCena===t.nome;if(n&&!t.ligada&&(t.ligada=!0,t.el||(t.el=new Audio(t.url),t.el.loop=!0,t.el.volume=0),t.doComeco&&(t.el.currentTime=0),t.el.play().catch(()=>{})),!n&&t.ligada&&(t.ligada=!1),!t.el)continue;let s=n?y.falando?t.vol*t.naFala:t.vol:0;t.v+=(s-t.v)*.2,t.el.volume=Math.max(0,Math.min(1,t.v)),!n&&t.v<.01&&!t.el.paused&&t.el.pause()}},100);var a0=[{nome:"patrao",url:"sons/patrao_musica.mp3",vol:.85,naFala:.65,doComeco:!1,v:0},{nome:"tensao",url:"sons/tensao.mp3",vol:.55,naFala:.7,doComeco:!0,v:0},{nome:"acao",url:"sons/acao_touro.mp3",vol:.3,naFala:.6,doComeco:!0,v:0},{nome:"voo",url:"sons/balao_magico.mp3",vol:.55,naFala:.5,doComeco:!0,v:0}];setTimeout(()=>{let i=a0.find(e=>e.nome==="voo");i.el||(i.el=new Audio(i.url),i.el.preload="auto",i.el.loop=!0,i.el.volume=0,i.el.load()),en.el||(en.el=new Audio("sons/vento.mp3"),en.el.loop=!0,en.el.volume=0,en.el.preload="auto",en.el.load())},8e3);document.addEventListener("pointerdown",()=>{!Xt.tocando&&Xt.el&&o0()});function ff(){let i=y.caminhao;if(!i)return;y.caminhao=null;let{cam:e,f:t}=i,n=0,s=0;ot(r=>{n+=r,s=Math.min(12,s+r*4.5),e.position.addScaledVector(t,s*r);for(let o of e.userData.rodas)o.rotation.x+=s*r/.48;if(n>7){et.remove(e);for(let[o,a,l,c]of Bu)As.set(o,a,l,c);return As.commit(),!1}})}var Ig=null,qt=[],Ir=[],qa=null;function gS(){(!qa||Math.hypot(y.pos.x-qa.x,y.pos.z-qa.z)>.25)&&(qa={x:y.pos.x,z:y.pos.z},Ir.unshift(qa),Ir.length>160&&Ir.pop())}function c0(i){let e=Math.hypot(y.pos.x-(Ir[0]?.x??y.pos.x),y.pos.z-(Ir[0]?.z??y.pos.z)),t={x:y.pos.x,z:y.pos.z};for(let s=0;s<Ir.length;s++){let r=Ir[s],o=Math.hypot(r.x-t.x,r.z-t.z);if(e+o>=i&&o>0){let a=(i-e)/o;return{x:t.x+(r.x-t.x)*a,z:t.z+(r.z-t.z)*a,dx:(t.x-r.x)/o,dz:(t.z-r.z)/o}}e+=o,t=r}let n=y.yaw;return{x:y.pos.x-Math.sin(n)*i,z:y.pos.z-Math.cos(n)*i,dx:Math.sin(n),dz:Math.cos(n)}}function xS(i){let e=0;for(let t of i)e=e*31+t.charCodeAt(0)>>>0;return e}function l0(i){if(!Dn||!Dn.length)return null;let e=xS(i.nome),t=new Set(qt.map(p=>p.k)),n=(e+(i.troca||0))%Dn.length;for(let p=0;p<Dn.length&&t.has(n);p++)n=(n+1)%Dn.length;let s=Dn[n],r=ku(s),o=new _t;o.add(r.inner);let a=new xe(new Ai(.42,16),new Et({map:ci(),color:0,transparent:!0,opacity:.35,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.18,o.add(a);let l=xf(.44*s.alt/1.75);l.position.set(0,.22*s.alt/1.75,-.12),l.visible=!1,o.add(l),et.add(o);let c=document.createElement("div");c.className="morador";let u=document.createElement("img");u.alt="",u.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>");let h=document.createElement("span");h.textContent="@"+(i.arroba||i.nome).slice(0,18),u.onerror=()=>{u.onerror=null,u.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>")},c.append(h),document.getElementById("palco").appendChild(c);let d=u0(i.foto,i.nome);et.add(d);let f=null;r.inner.traverse(p=>{!f&&/^bip[_\s]?Head\d*_\d+$/i.test(p.name)&&(f=p)}),f||r.inner.traverse(p=>{!f&&p.isBone&&/head/i.test(p.name)&&!/nub|top|end/i.test(p.name)&&(f=p)}),f&&f.scale.setScalar(.001);let m=document.createElement("div");m.className="fala-morador",document.getElementById("palco").appendChild(m);let x=c0(8+qt.length*1.2);return{nome:i.nome,foto:i.foto||"",arroba:i.arroba||"",troca:i.troca||0,ossos:If(r.inner),palma:0,k:n,obj:o,mixer:r.mixer,acts:r.acts,act:r.acts.andar,vel:(y.passo||1.5)*s.alt/1.78,pos:new b(x.x,.16,x.z),yaw:Math.atan2(x.dx,x.dz),rotulo:c,cab:d,osCab:f,fala:m,caixote:l,alt:s.alt,estado:"andar",resto:0}}function Pf(i,e){let t=qt.find(o=>o.nome===i);if(!t||t.estado==="acao")return;let n=e==="danca"?"danca1":e,s=t.acts[n],r=Ou[e];if(!(!s||!r)){t.estado="acao",t.resto=r.dur,t.acaoAtual=e;for(let[o,a]of Object.entries(t.acts))o!==n&&a.isRunning()&&a.fadeOut(.35);s.reset().setEffectiveWeight(1).fadeIn(.35).play(),s.timeScale=1,t.caixote.visible=e==="sentar"}}function Nu(i,e){let t=qt.find(n=>n.nome===i);!t||!e||(t.fala.textContent=e.length>70?e.slice(0,68)+"\u2026":e,t.fala.classList.add("mostra"),t.falaAte=performance.now()+Math.max(5e3,e.length*90))}function Gu(i,e){let t=qt.findIndex(r=>r.nome===i);if(t<0||!Dn)return;let n=qt[t],s=l0({nome:i,foto:n.foto,arroba:n.arroba,troca:e??n.troca+1});s&&(s.pos.copy(n.pos),s.yaw=n.yaw,n.falaAte&&(s.fala.textContent=n.fala.textContent,s.falaAte=n.falaAte),qt[t]=s,h0(n))}function u0(i,e){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=new yn(t);s.colorSpace=It;let r=a=>{if(n.clearRect(0,0,256,256),n.fillStyle="#1b1b1b",n.beginPath(),n.arc(128,128,127,0,Math.PI*2),n.fill(),n.fillStyle="#f97316",n.beginPath(),n.arc(128,128,120,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(128,128,106,0,Math.PI*2),n.clip(),a){let l=Math.min(a.width,a.height);n.drawImage(a,(a.width-l)/2,(a.height-l)/2,l,l,22,22,212,212)}else n.fillStyle="#0f5132",n.fillRect(0,0,256,256),n.fillStyle="#fff",n.font="bold 120px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((e||"?")[0].toUpperCase(),128,136);n.restore(),s.needsUpdate=!0};if(r(null),i){let a=new Image;a.crossOrigin="anonymous",a.onload=()=>r(a),a.src=/^https?:/.test(i)?"foto?u="+encodeURIComponent(i):i}let o=new ri(new Zn({map:s,alphaTest:.5,depthTest:!0,depthWrite:!0}));return o.scale.set(.44,.44,1),o.renderOrder=1,o}function h0(i){et.remove(i.obj),i.rotulo.classList.add("sai"),setTimeout(()=>i.rotulo.remove(),600),i.fala.remove(),et.remove(i.cab),i.cab.material.map.dispose(),i.cab.material.dispose(),i.obj.traverse(e=>{e.isMesh&&(e.material.map?.dispose(),e.material.dispose())})}var Tu=null;function Vo(i){if(!Dn){Tu=i;return}let e=new Set(i.map(t=>t.nome));for(let t=qt.length-1;t>=0;t--)e.has(qt[t].nome)||(h0(qt[t]),qt.splice(t,1));for(let t of i){let n=qt.find(s=>s.nome===t.nome);n&&(t.troca||0)!==n.troca&&Gu(t.nome,t.troca||0)}for(let t of i)if(!qt.some(n=>n.nome===t.nome)){let n=l0(t);n&&qt.push(n)}qt.sort((t,n)=>i.findIndex(s=>s.nome===t.nome)-i.findIndex(s=>s.nome===n.nome))}var Di=new b,Uu=!1;function _S(i,e){let t=[-.85,.85,-1.7,1.7,0],n=[-.425,.425,-1.275,1.275];return i<5?[2.1,t[i]]:i<9?[3.15,n[i-5]]:[4.2,0]}function If(i){let e={};return i.traverse(t=>{let n=t.isBone&&/bip_?([LR])_?(UpperArm|Forearm|Hand)/i.exec(t.name);n&&!e[n[1].toUpperCase()+n[2].toLowerCase()]&&(e[n[1].toUpperCase()+n[2].toLowerCase()]=t)}),e.Lupperarm&&e.Lforearm&&e.Lhand&&e.Rupperarm&&e.Rforearm&&e.Rhand?e:null}var rt={S:new b,E:new b,H:new b,T:new b,E2:new b,C:new b,q:new ft,qw:new ft,qp:new ft,a:new b,b:new b,d:new b,p:new b};function sc(i,e,t){rt.a.copy(e).normalize(),rt.b.copy(t).normalize(),rt.q.setFromUnitVectors(rt.a,rt.b),i.getWorldQuaternion(rt.qw),rt.qw.premultiply(rt.q),i.parent.getWorldQuaternion(rt.qp),i.quaternion.copy(rt.qp.invert().multiply(rt.qw)),i.updateMatrixWorld(!0)}function Bo([i,e,t],n,s){if(!i||!e||!t)return;let r=i.getWorldPosition(new b),o=e.getWorldPosition(new b),a=t.getWorldPosition(new b),l=r.distanceTo(o),c=o.distanceTo(a),u=n.clone().sub(r),h=Math.min(u.length(),(l+c)*.995);u.normalize();let d=(l*l-c*c+h*h)/(2*h),f=Math.sqrt(Math.max(0,l*l-d*d)),m=new b(0,-1,0).addScaledVector(s,.7);m.addScaledVector(u,-m.dot(u)).normalize();let x=r.clone().addScaledVector(u,d).addScaledVector(m,f);sc(i,o.clone().sub(r),x.clone().sub(r)),e.getWorldPosition(o),t.getWorldPosition(a),sc(e,a.clone().sub(o),r.clone().addScaledVector(u,h).sub(o))}function yS(i,e,t){let n=i.ossos,s=i.alt/1.75,r=new b(Math.sin(i.yaw),0,Math.cos(i.yaw)),o=n.Lupperarm.getWorldPosition(new b),a=n.Rupperarm.getWorldPosition(new b);rt.C.copy(o).add(a).multiplyScalar(.5);let l=.5+.5*Math.sin(t*Math.PI*2*2.3);for(let c of["L","R"]){let u=n[c+"upperarm"],h=n[c+"forearm"],d=n[c+"hand"];u.getWorldPosition(rt.S),h.getWorldPosition(rt.E),d.getWorldPosition(rt.H);let f=rt.S.distanceTo(rt.E),m=rt.E.distanceTo(rt.H),x=rt.d.copy(rt.S).sub(rt.C);x.y=0,x.normalize(),rt.T.copy(rt.C).addScaledVector(r,.3*s).addScaledVector(x,(.035+.13*l)*s),rt.T.y-=.1*s,rt.T.lerpVectors(rt.H,rt.T,e);let p=rt.a.copy(rt.T).sub(rt.S),g=Math.min(p.length(),(f+m)*.995);p.normalize();let M=(f*f-m*m+g*g)/(2*g),w=Math.sqrt(Math.max(0,f*f-M*M));rt.p.set(0,-1,0).addScaledVector(x,.6),rt.p.addScaledVector(p,-rt.p.dot(p)).normalize(),rt.E2.copy(rt.S).addScaledVector(p,M).addScaledVector(rt.p,w),rt.E2.lerpVectors(rt.E,rt.E2,e),sc(u,rt.b.copy(rt.E).sub(rt.S),rt.d.copy(rt.E2).sub(rt.S)),h.getWorldPosition(rt.E),d.getWorldPosition(rt.H),sc(h,rt.b.copy(rt.H).sub(rt.E),rt.d.copy(rt.T).sub(rt.E))}}var Po=null;function vS(i){if(y.obj){let l=y.pos.clone();l.y+=.1,l.project(on);let c=y.pos.clone();c.y+=1.95,c.project(on);let u=y.pos.distanceTo(on.position),h=.42/Math.max(.5,u)/Math.tan(on.fov*Math.PI/360)*Gn/2,d=(l.x*.5+.5)*wn;Po={x0:d-h,x1:d+h,y0:(-c.y*.5+.5)*Gn,y1:(-l.y*.5+.5)*Gn}}if(Tu&&Dn){let l=Tu;Tu=null,Vo(l)}let e=qt.length;if(!e)return;let t=y.estado!=="andar";for(let l=0;l<e;l++){let c=qt[e-1-l],[u,h]=_S(l,e),d=c0(u),f=d.dz,m=-d.dx,x=d.x+f*h,p=d.z+m*h,g=x-c.pos.x,M=p-c.pos.z,w=Math.hypot(g,M),E=t&&w<.6||lt&&lt.estado.fase==="moto"?0:Math.min(c.vel*(w>2?1.6:1),w/Math.max(i,.001)*.9);if(c.estado==="acao"&&(E=0,(c.resto-=i)<=0)){c.estado="andar";let H=c.acts[c.acaoAtual==="danca"?"danca1":c.acaoAtual];H&&H.fadeOut(.45),c.act.reset().setEffectiveWeight(1).fadeIn(.45).play(),setTimeout(()=>{c.caixote.visible=!1},450)}w>.02&&(c.pos.x+=g/w*E*i,c.pos.z+=M/w*E*i);let C=c.estado==="acao"?c.yaw:E>.15?Math.atan2(g,M):Math.atan2(y.pos.x-c.pos.x,y.pos.z-c.pos.z);c.yaw=Zs(c.yaw,C,Math.min(1,i*5)),c.estado==="andar"&&(c.act.timeScale=Math.min(1.6,E/c.vel)),c.mixer.update(i),c.obj.position.copy(c.pos),c.obj.rotation.y=c.yaw;let R=(Uu||y.estado==="acao")&&c.estado!=="acao"&&E<.2;c.palma=Math.max(0,Math.min(1,c.palma+(R?i*3:-i*4))),c.palma>0&&c.ossos&&(c.obj.updateMatrixWorld(!0),yS(c,c.palma,performance.now()/1e3+c.k*.37));let _=Math.hypot(c.pos.x-on.position.x,c.pos.z-on.position.z)<1.6;c.obj.visible=!_,c.osCab?(c.obj.updateMatrixWorld(!0),c.osCab.getWorldPosition(Di),Di.y+=.1*c.alt/1.75):(Di.copy(c.pos),Di.y+=c.alt-.1);let T=Di.distanceTo(on.position);if(Di.project(on),c._vis=!_&&Di.z<1&&Math.abs(Di.x)<1.15&&Math.abs(Di.y)<1.15,c._vis){c._dc=T,c._esc=Math.max(.55,Math.min(1,6/T)),c._hx=(Di.x*.5+.5)*wn,c._hy=(-Di.y*.5+.5)*Gn;let H=wn*.105*c._esc;c._x=c._hx,c._y=c._hy-H/2-3;let O=y.pos.distanceTo(on.position);c._atras=Po&&T>O&&c._hx>Po.x0&&c._hx<Po.x1&&c._hy>Po.y0&&c._hy<Po.y1}}for(let l of qt)l.osCab?(l.osCab.getWorldPosition(l.cab.position),l.cab.position.y+=.1*l.alt/1.75):(l.cab.position.copy(l.pos),l.cab.position.y+=l.alt-.1),l.cab.visible=l.obj.visible!==!1;let n=qt.filter(l=>l._vis).sort((l,c)=>l._dc-c._dc),s=[],r=null;if(n.length&&Pn.style.display==="block"){let l=_u.getBoundingClientRect(),c=Pn.getBoundingClientRect();r={x0:c.left-l.left-4,x1:c.right-l.left+4,y0:c.top-l.top-4,y1:c.bottom-l.top+4}}let o=(l,c,u,h)=>r&&l+u/2>r.x0&&l-u/2<r.x1&&c>r.y0&&c-h<r.y1,a=(l,c,u,h)=>{if(!o(l,c,u,h))return[l,c];let d=r.x0-u/2,f=r.x1+u/2,m=d>=u/2+2,x=f<=wn-u/2-2;return m&&(!x||l-d<f-l)?[d,c]:x?[f,c]:[l,r.y1+h+2]};for(let l of qt)l._vis||(l.rotulo.style.display="none",l.fala.style.display="none");for(let l of n){l.rotulo.style.display!=="flex"&&(l.rotulo.style.display="flex",l.rotW=l.rotulo.offsetWidth,l.rotH=l.rotulo.offsetHeight);let c=Math.max(.75,l._esc),u=l.rotW*c,h=l.rotH*c,d=Math.max(u/2+2,Math.min(wn-u/2-2,l._x)),f=l._y;for(let m=0;m<12;m++){[d,f]=a(d,f,u,h);let x=s.find(p=>Math.abs(p.x-d)<(p.w+u)/2+3&&Math.abs(p.y-p.h/2-(f-h/2))<(p.h+h)/2+2);if(!x)break;f=x.y-x.h-3}if(s.push({x:d,y:f,w:u,h}),l.rotulo.style.zIndex=String(100-Math.round(l._dc)),l.rotulo.style.transform=`translate(${Math.round(d)}px, ${Math.round(f)}px) translate(-50%, -100%) scale(${c.toFixed(2)})`,l.falaAte&&performance.now()<l.falaAte){l.fala.style.display!=="block"&&(l.fala.style.display="block",l.falaW=l.fala.offsetWidth,l.falaH=l.fala.offsetHeight);let m=f-h-6,x=Math.max(l.falaW/2+4,Math.min(wn-l.falaW/2-4,d)),p=Math.max(l.falaH+4,m);[x,p]=a(x,p,l.falaW,l.falaH),x=Math.max(l.falaW/2+4,Math.min(wn-l.falaW/2-4,x)),l.fala.style.zIndex=String(200-Math.round(l._dc)),l.fala.style.transform=`translate(${Math.round(x-l.falaW/2)}px, ${Math.round(p-l.falaH)}px)`}else l.fala.style.display!=="none"&&(l.fala.style.display="none",l.falaAte=0)}}var pf=!1;function MS(){if(!(pf||!rc||!Dn||!Pu||!Vu||!nc)){pf=!0;try{let i=performance.now();Du(!1);try{Cf()}catch(n){an("roupa diva: "+n.message)}let e=new _t;if(kn)for(let n of kn.pecas)n.visible=!0;let t=n=>{n&&(n.parent&&n.parent.remove(n),e.add(n))};if(t(Zg()),t(Sf()),t(Mf()),nc){let n=e0();t(n)}for(let n of Dn)t(ku(n).inner);if(Rs=Rs||Ef(),t(new xe(new Gt(.3,.36),new Et({map:Rs,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}))),t(new xe(new sn(.05,8,6),new Et({color:16250607}))),t(new xe(new Ai(.42,16),new Et({map:ci(),color:0,transparent:!0,opacity:.35,depthWrite:!1}))),t(xf(.44)),t(new ri(new Zn({map:ci(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}))),t(new ri(new Zn({map:ci(),color:11901558,transparent:!0,opacity:.6,depthWrite:!1}))),e.position.copy(on.position),et.add(e),e.updateMatrixWorld(!0),Nn.compile(e,on,et),e.traverse(n=>{let s=n.material?Array.isArray(n.material)?n.material:[n.material]:[];for(let r of s)r.map&&Nn.initTexture(r.map)}),et.remove(e),kn){Nn.compile(et,on);for(let n of kn.pecas)n.visible=!1;kn.rosa&&Nn.initTexture(kn.rosa)}console.log("eventos pr\xE9-carregados em",Math.round(performance.now()-i),"ms")}catch(i){an("pr\xE9-carga falhou: "+i.message)}}}var ES=setInterval(()=>{MS(),pf&&clearInterval(ES)},1500);window.__criaPatrao=()=>Mf();window.__turma=Vo;window.__mAcao=Pf;window.__mFala=Nu;window.__mTroca=Gu;window.__touro=()=>ws({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"});window.__diva=()=>ws({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",resposta3:"Joao, nunca mais me faz passar uma humilha\xE7\xE3o dessas, viu?",tipo:"presente",evento:"diva"});window.__palmas=i=>{Uu=i};window.__suja=i=>{for(let e=0;e<i;e++)Lu()};window.__manchas=es;window.__cabOk=()=>qt.map(i=>[i.k,i.osCab?i.osCab.name:null]);window.__naEsquina=()=>$g();window.__offs=()=>{let i=t=>{let n=((t-Wt(0))%Rt+Rt)%Rt;return Math.abs(n<Rt/2?n:n-Rt)},e=t=>{let n=i(t.x),s=i(t.z);return+(n<9&&(s>=9||n<s)?n:s).toFixed(2)};return{tio:e(y.pos),turma:qt.map(t=>e(t.pos))}};window.__evento=(i,e=1)=>Hu({qtd:e,nome:"teste",foto:"",pergunta:"",presenteImg:{garca:"img/coracao.png",patrao:"img/dino.png",touro:"img/capivara.png",diva:"img/caracol.png"}[i]||"img/coracao.png",resposta:i==="patrao"?"N\xE3o acredito que voc\xEA chamou meu patr\xE3o!":"Ah, como voc\xEA faz uma coisa dessas?",resposta2:i==="patrao"?"Me solta! Me solta! Eu n\xE3o quero trabalhar!":null,resposta3:i==="patrao"?"Olha meu olho roxo! Hoje \xE9 minha folga!":null,briga:i==="patrao"?"Toma essa pra aprender que hoje \xE9 meu dia de folga!":null,tipo:"presente",evento:i});var SS=new wa,Cr={n:0,t:0},Xw=performance.now()+9e4;function d0(){requestAnimationFrame(d0);let i=Math.min(SS.getDelta(),.05),e=performance.now();if(rc){if(y.estado==="andar"&&lt)lt.mover(i);else if(y.estado==="andar"){let o=y.walker;for(;o.pts.length<4;)Mi(o);let a=o.pts[0],l=a.x-y.pos.x,c=a.y-y.pos.z;Math.hypot(l,c)<.7&&o.pts.shift();let d=Math.atan2(l,c)-y.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),y.yaw+=Math.sign(d)*Math.min(Math.abs(d),2.2*i);let f=y.passo||1.5,m=f*(1-Math.min(.5,Math.abs(d)/2));y.pos.x+=Math.sin(y.yaw)*m*i,y.pos.z+=Math.cos(y.yaw)*m*i,y.acts.andar.timeScale=m/f}else y.estado==="acao"&&(y.restoAcao-=i)<=0&&(y.estado="andar",Ut("andar",y.acaoAtual==="sentar"?.7:.5),Ts&&Ts.visible&&setTimeout(()=>{(y.estado!=="acao"||y.acaoAtual!=="sentar")&&(Ts.visible=!1)},650));y.carregado?(y.obj.position.copy(y.carregado.pos),y.obj.quaternion.copy(y.carregado.quat)):(y.obj.position.copy(y.pos),y.obj.rotation.set(0,y.yaw,0)),y.cabeca&&y.cabBase&&y.cabeca.quaternion.copy(y.cabBase),y.mixer.update(i),JE(),y.cabeca&&((y.cabBase=y.cabBase||new ft).copy(y.cabeca.quaternion),y.falando&&(y.cabeca.rotateX(Math.sin(e/160)*.05),y.cabeca.rotateY(Math.sin(e/410)*.06))),y.estado==="andar"&&gS(),HE(i),y.carregado&&(y.obj.position.copy(y.carregado.pos),y.obj.quaternion.copy(y.carregado.quat)),vS(i),oS(i),PE(i),LE(i),nf.atualizaSemaforos(e/1e3);for(let o=0;o<sf.length;o++){let a=sf[o],l=a.w;for(;l.pts.length<4;)Mi(l);let c=l.pts[0],u=c.x-a.x,h=c.y-a.z;Math.hypot(u,h)<1.2&&l.pts.shift();let m=Math.atan2(u,h)-a.yaw;m=Math.atan2(Math.sin(m),Math.cos(m)),a.yaw+=Math.sign(m)*Math.min(Math.abs(m),1.6*i);let p=Math.hypot(y.pos.x-(a.x+Math.sin(a.yaw)*4),y.pos.z-(a.z+Math.cos(a.yaw)*4))<4.5;if(!p){let M=a.x+Math.sin(a.yaw)*4,w=a.z+Math.cos(a.yaw)*4;for(let E of ec)if(Math.abs(E.pos.x-M)<2.5&&Math.abs(E.pos.z-w)<2.5){p=!0;break}}let g=p?0:a.v*(1-Math.min(.6,Math.abs(m)));if(a.x+=Math.sin(a.yaw)*g*i,a.z+=Math.cos(a.yaw)*g*i,Math.hypot(a.x-y.pos.x,a.z-y.pos.z)>90){let[M,w]=Hg();a.w=Fu(1.25,M,w),a.w.d=gf[Math.floor(Xe()*4)],Mi(a.w,!1),Mi(a.w);let E=a.w.pts.shift();a.x=E.x,a.z=E.y}if((y.caminhao||y.cenaLivre)&&Math.hypot(a.x-y.pos.x,a.z-y.pos.z)<50){As.set(Ho+o,999,999,0);continue}As.set(Ho+o,a.x,a.z,a.yaw-Math.PI/2)}As.commit();for(let o=0;o<oc;o++){let a=nf.steam[o/Vg|0],l=rf[o]+=i;l>4&&(l=rf[o]-=4);let c=l/4,u=.22*Math.sin(Math.PI*c);vu[o*3]=a.x+Math.sin(l*1.3)*.4*c,vu[o*3+1]=.3+c*3.2,vu[o*3+2]=a.z+Math.cos(l)*.3*c,Mu[o*3]=u,Mu[o*3+1]=u*.97,Mu[o*3+2]=u*.94}tc.attributes.position.needsUpdate=!0,tc.attributes.color.needsUpdate=!0;let t="frente",[n,s]=Gg(t),r=1-Math.exp(-i*(lt&&y.estado!=="evento"?5:1.8));(cf||y.planoEvento&&y.planoEvento.corte)&&y.planoEvento&&(y.planoEvento.corte&&(y.planoEvento.corte=!1),cf=!1,Lo.copy(n),Eu.copy(s)),Lo.lerp(n,r),y.planoEvento&&y.planoEvento.ceu||Ru(Lo),Eu.lerp(s,1-Math.exp(-i*4)),on.position.copy(Lo),on.lookAt(Eu),Za.position.copy(Lo),Za.position.y+=2.5,Za.target.position.copy(y.pos)}if(y.boca){let t=0;if(y.falando)if($a&&!yi.paused){$a.getByteTimeDomainData(fu);let n=0;for(let s=0;s<fu.length;s++){let r=(fu[s]-128)/128;n+=r*r}t=Math.min(1,Math.sqrt(n/fu.length)*5.5)}else t=Math.max(0,Math.sin(e/95)*.5+Math.sin(e/57)*.35+.25);y.bocaK=(y.bocaK||0)+(t-(y.bocaK||0))*Math.min(1,i*(t>(y.bocaK||0)?28:16)),y.boca.uni.uAbre.value=y.bocaK*.033}if(Nn.render(et,on),lt&&lt.depoisRender(Nn),of(),Cr.n++,Cr.t+=i,Cr.t>2){let t=Cr.n/Cr.t;Cr.n=0,Cr.t=0;let n=t<48?Math.max(.55,Ys-.1):t>58&&Ys<1?Math.min(1,Ys+.05):Ys;n!==Ys&&(Ys=n,Nn.setPixelRatio(Ys))}}d0();window.__info=()=>Nn.info.render;window.__dancar=TE;window.__acao=Uo;window.__tio=y;window.__cam=on;window.__npcs=ec;var Io=document.getElementById("seguiu"),Au=[],mf=!1;function f0(i){Au.length>=6&&Au.pop(),Au.push(i),mf||p0()}function p0(){let i=Au.shift();if(!i){mf=!1;return}mf=!0;let e=(i.nome||"?")[0].toUpperCase();Io.querySelector("img").src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#c2410c"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+e+"</text></svg>"),Io.querySelector("span").textContent="@"+(i.nome||"").slice(0,22)+" seguiu o criador",Io.classList.remove("mostra"),Io.offsetWidth,Io.classList.add("mostra");let t=document.getElementById("palco"),n=["#f43f5e","#22c55e","#3b82f6","#fbbf24","#a855f7","#fff"];for(let s=0;s<26;s++){let r=document.createElement("div");r.className="confete",r.style.left=30+Math.random()*40+"%",r.style.top="calc(var(--u) * "+(14+Math.random()*5).toFixed(1)+")",r.style.background=n[s%n.length],r.style.setProperty("--dx","calc(var(--u) * "+((Math.random()-.5)*30).toFixed(1)+")"),r.style.setProperty("--r",((Math.random()-.5)*900).toFixed(0)+"deg"),r.style.animationDelay=(Math.random()*.25).toFixed(2)+"s",t.appendChild(r),setTimeout(()=>r.remove(),2300)}setTimeout(()=>{Io.classList.remove("mostra"),setTimeout(p0,300)},3800)}window.__seguiu=f0;var xu=document.getElementById("status");function js(i,e){xu.textContent=i,xu.className=e?"ok":"",xu.style.opacity=1,clearTimeout(js.t),e&&(js.t=setTimeout(()=>xu.style.opacity=0,6e3))}var Lg=[["maria_lu","Oi tio Julius! De onde o senhor \xE9?","Oi Maria! Sou daqui do bairro mesmo, nascido e criado. Conhe\xE7o cada esquina dessas!"],["joaozinho77","Tio, o senhor t\xE1 indo pra onde?","T\xF4 indo pro trabalho, Jo\xE3o. Homem que \xE9 homem acorda cedo e n\xE3o reclama!"],["bia_santos","Que macac\xE3o bonito","Obrigado, Bia! Macac\xE3o de trabalhador, aguenta tudo e ainda fica elegante."],["carlos.ff","Dan\xE7a a\xED tio!","Dan\xE7ar? Carlos, aqui no bairro todo mundo sabe que eu sou o rei da pista!"],["ana_paula","Boa noite tio, tudo bem?","Boa noite, Ana Paula! Tudo \xF3timo, gra\xE7as a Deus. E por a\xED, tudo em paz?"]],bS=0;function Dg(){let[i,e,t]=Lg[bS++%Lg.length];Hu({nome:i,pergunta:e,resposta:t,tipo:"comentario"})}var ef=0;function wS(){if(document.getElementById("testes"))return;let i=document.createElement("div");i.id="testes";let e=(r,o)=>{let a=document.createElement("button");a.textContent=r,a.onclick=o,i.appendChild(a)},t=(r,o)=>()=>{if(!(window.__sock&&window.__sock.connected))return o();js("Gerando a fala do teste\u2026",!0);let a=!1,l=setTimeout(()=>{a||(a=!0,o())},25e3);window.__sock.emit("testeEvento",r,c=>{if(!a){if(a=!0,clearTimeout(l),!c||c.erro){js(c&&c.erro?"Teste: "+c.erro:"Teste falhou, usando vers\xE3o simples",!1),(!c||c.erro!=="espere uns segundos")&&o();return}if(r==="bairro"){let u=qt.map(h=>({nome:h.nome,foto:h.foto,arroba:h.arroba,troca:h.troca}));for(u.push({nome:c.nome,foto:"",arroba:c.nome});u.length>10;)u.shift();c.turma=u}ws(c)}})};e("\u{1F9A2} Gar\xE7a",t("garca",()=>ws({nome:"teste_garca",foto:"",pergunta:"",presenteImg:"img/coracao.png",resposta:"Ah, como voc\xEA faz uma coisa dessas? Agora vou gastar sab\xE3o pra limpar essa farda!",tipo:"presente",evento:"garca"}))),e("\u{1F69A} Patr\xE3o",t("patrao",()=>ws({nome:"teste_patrao",foto:"",pergunta:"",presenteImg:"img/dino.png",resposta:"N\xE3o acredito que voc\xEA chamou meu patr\xE3o! Eu n\xE3o tenho paz!",resposta2:"Hoje \xE9 minha folga! N\xE3o inventem de me colocar pra trabalhar!",tipo:"presente",evento:"patrao"}))),e("\u{1F40C} Peruca e vestido",t("diva",()=>ws({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",tipo:"presente",evento:"diva"}))),e("\u{1F402} Touro",t("touro",()=>ws({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"}))),e("\u{1F388} +10 bal\xF5es",()=>{let r=Math.min(Ks-1,qe.lista.length+10);window.__sock&&window.__sock.connected?window.__sock.emit("testeBaloes",r):Tf(r,!0)}),e("\u{1F388} Voo (50)",t("voo",()=>ws({nome:"Pedro",foto:"",qtd:50,pergunta:"",presenteImg:"img/rosa.png",resposta:"Me desce daqui, pessoal! Pra que tanto bal\xE3o?! Eu tenho medo de altura!",resposta2:"Ai... chega de bal\xE3o, pessoal. Quem vai pagar meu t\xE1xi?",tipo:"presente",evento:"voo"}))),e("\u{1F439} Entrar no bairro",t("bairro",()=>{ef++;let r=qt.map(o=>({nome:o.nome,foto:o.foto,arroba:o.arroba,troca:o.troca}));for(r.push({nome:"morador_"+ef,foto:"",arroba:"morador_"+ef});r.length>10;)r.shift();Vo(r)}));let n=()=>qt[qt.length-1]?.nome,s=(r,o)=>()=>{let a=n();a&&(Nu(a,r),o&&Pf(a,o))};e("\u{1F4AC} Morador fala",s("Oi tio, t\xF4 aqui andando com voc\xEA!")),e("\u{1F483} Morador dan\xE7a",s("dan\xE7a a\xED, eu tamb\xE9m vou dan\xE7ar!","danca")),e("\u{1F504} Morador @trocar",()=>{let r=n();r&&(Gu(r),Nu(r,"trocou de personagem \u{1F504}"))}),e("\u{1F44F} Tio agradece",()=>ws({nome:"teste_rosa",foto:"",qtd:3,pergunta:"",presenteImg:"img/coracao.png",resposta:"Muito obrigado pela rosa! Vou at\xE9 tomar um banho pra comemorar, reaproveitando a toalha!",tipo:"presente",acao:"danca"})),e("\u{1F9F9} Limpar turma",()=>Vo([])),Jt.jogo&&(e("\u{1F4F0} Ajuda +1",()=>lt&&lt.ajuda(1)),e("\u{1F4F0} Ajuda +10",()=>lt&&lt.ajuda(10)),e("\u{1F635} Atrapalha",()=>lt&&lt.atrapalha()),e("\u{1F4AA} Torcida",()=>lt&&lt.torcida({nome:"teste"})),e("\u{1F916} Piloto",()=>lt&&lt.piloto(!lt.estado.piloto)),e("\u{1F501} Zerar dias",()=>lt&&lt.zera()),e("\u{1F41F} Fase peixaria",()=>lt&&lt.irPara("moto")),e("\u{1F44B} Tchau",()=>lt&&lt.tchau()),e("\u{1F4F0} Fase jornal",()=>lt&&lt.irPara("jornal")),e("\u{1F339} x10 ajudantes",()=>lt&&lt.presente({tipo:"presente",nome:"teste",gift:"Rose",qtd:10,moedas:1}))),document.getElementById("palco").appendChild(i)}function Lf(i){Object.assign(Jt,i);try{localStorage.setItem("tioJulius",JSON.stringify({usuario:Jt.usuario,voz:Jt.voz}))}catch{}if(document.getElementById("inicio").style.display="none",(Jt.modoTeste||!Jt.usuario)&&wS(),Jt.demo||typeof io>"u"){js("Modo teste (sem servidor): coment\xE1rios de exemplo",!0),setTimeout(Dg,3e3),setInterval(Dg,16e3);return}let e=io();e.on("connect",()=>{e.emit("iniciar",{usuario:Jt.usuario,voz:Jt.voz,teste:Jt.modoTeste,testeAuto:Ui.get("testeauto")==="1",jogo:Jt.jogo})}),e.on("jogoCtrl",n=>{lt&&lt.controleRemoto(n)}),e.on("torcida",n=>{lt&&lt.torcida(n)}),e.on("jogoPresente",n=>{if(lt)try{lt.presente(n)}catch(s){an("presente no jogo: "+s.message)}}),Jt.jogo&&setInterval(()=>{if(lt&&e.connected){let n=lt.estado;e.emit("jogoEstado",{fase:n.fase,nivel:n.nivel,feitos:n.feitos,meta:n.meta,entregas:n.entregas,metaE:n.metaE,carregando:!!n.carregando,piloto:!!n.piloto,ajudantes:lt.ajudantes?lt.ajudantes():0,caes:0})}},5e3),e.on("status",n=>js(n.texto,n.ok)),e.on("fala",n=>{n.onDone=()=>e.emit("tocou",n.id),Hu(n)}),e.on("seguiu",f0),e.on("papel",n=>{zo=!!n.voz,zo||js("Esta tela est\xE1 sem voz (a voz sai s\xF3 na tela do OBS)",!0)}),e.on("turma",Vo);let t=null;e.on("recado",n=>{let s=document.getElementById("recado"),r=document.getElementById("recado-txt");!s||!r||!n||!n.texto||(r.textContent=n.texto,s.classList.add("mostra"),clearTimeout(t),t=setTimeout(()=>s.classList.remove("mostra"),Math.min(2e4,6e3+n.texto.length*90)))}),e.on("movimentoJa",n=>{if(n==="tchau"){lt&&lt.tchau&&lt.tchau();return}y.estado!=="evento"&&Uo(n)}),e.on("baloes",n=>{if(n.teste&&!Jt.modoTeste)return;let s=0;try{s=parseInt(localStorage.getItem("tioBaloes")||"0",10)||0}catch{}let r=0;try{r=parseInt(localStorage.getItem("tioBaloesT")||"0",10)||0}catch{}if(n.inicio&&!n.n&&s>0&&!Jt.modoTeste&&Date.now()-r<30*6e4){e.emit("baloesTela",{n:s,t:r});return}Tf(n.n,!0)}),e.on("moradorAcao",n=>Pf(n.nome,n.acao)),e.on("moradorFala",n=>Nu(n.nome,n.texto)),e.on("moradorTroca",n=>Gu(n.nome,n.troca)),e.on("disconnect",()=>js("Servidor desconectado, tentando de novo\u2026")),window.__sock=e}document.getElementById("in-user").value=Jt.usuario;document.getElementById("in-voz").value=Jt.voz;document.getElementById("btn-live").onclick=()=>Lf({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!1});document.getElementById("btn-teste").onclick=()=>Lf({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!0});if(Jt.auto){let i=(Ui.get("user")||"").replace(/^@/,""),e=Ui.get("teste")==="1"||!i;Lf({usuario:i,modoTeste:e})}window.__careca=()=>Kg();window.__baloes=i=>Tf(i,!0);window.__tempoJogo=()=>{let i=0;ot(e=>{i+=e,window.__tj=i})};window.__receberFala=i=>Hu(i);var Ng=0;function TS(i){!zo||y.falando||performance.now()<Ng||!window.__sock||(Ng=performance.now()+4e3,window.__sock.emit("jogoGrito",i,e=>{if(e&&e.url&&!y.falando){let t=new Audio(e.url);t.volume=1,window.__gritando=performance.now()+2500,t.onplaying=()=>{window.__gritando=performance.now()+Math.max(1500,(t.duration||2)*1e3+300)},t.play().catch(()=>{})}}))}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
