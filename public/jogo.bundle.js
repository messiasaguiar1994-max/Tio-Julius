(()=>{var bp=0,Th=1,wp=2;var Ia=1,Tp=2,Eo=3,Ki=0,Mn=1,tn=2,Tr=0,bo=1,Ni=2,Ah=3,Rh=4,Ap=5;var Ar=100,Rp=101,Cp=102,Ip=103,Pp=104,Lp=200,Dp=201,Np=202,Up=203,Ch=204,Ih=205,Fp=206,Op=207,Bp=208,Hp=209,zp=210,Vp=211,kp=212,Gp=213,Wp=214,qc=0,Yc=1,Zc=2,lo=3,Kc=4,Jc=5,jc=6,$c=7,xl=0,Xp=1,qp=2,Ji=0,Ph=1,Lh=2,Dh=3,Pa=4,Nh=5,Uh=6,Fh=7,gh="attached",Yp="detached",Oh=300,Rr=301,wo=302,_l=303,yl=304,Wi=1e3,fi=1001,uo=1002,dn=1003,vl=1004;var Cr=1005;var _n=1006,To=1007;var gi=1008;var ei=1009,Bh=1010,Hh=1011,Ao=1012,Ml=1013,Ui=1014,ai=1015,Fi=1016,Sl=1017,El=1018,Ir=1020,zh=35902,Vh=35899,kh=1021,Gh=1022,xi=1023,vs=1026,Is=1027,bl=1028,wl=1029,Js=1030,Tl=1031;var Al=1033,La=33776,Da=33777,Na=33778,Ua=33779,Rl=35840,Cl=35841,Il=35842,Pl=35843,Ll=36196,Dl=37492,Nl=37496,Ul=37488,Fl=37489,Fa=37490,Ol=37491,Bl=37808,Hl=37809,zl=37810,Vl=37811,kl=37812,Gl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,Kl=37819,Jl=37820,jl=37821,$l=36492,Ql=36494,eu=36495,tu=36283,nu=36284,Oa=36285,iu=36286,js=2200,Zp=2201,Kp=2202,pr=2300,mr=2301,Wc=2302,xh=2303,hr=2400,dr=2401,ca=2402,su=2500,Jp=2501,Wh=0,Ba=1,Ro=2,jp=3200;var Ha=0,$p=1,Ps="",It="srgb",qn="srgb-linear",la="linear",Ht="srgb";var Xc=7680;var Qp=519,em=512,tm=513,nm=514,Xh=515,im=516,sm=517,qh=518,Yh=519,Zh=35044,za=35048;var Kh="300 es",pi=2e3,ho=2001;function h0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function d0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rm(){let i=fo("canvas");return i.style.display="block",i}var Nf={},po=null;function ua(...i){let e="THREE."+i.shift();po?po("log",e,...i):console.log(e,...i)}function om(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=om(i);let e="THREE."+i.shift();if(po)po("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=om(i);let e="THREE."+i.shift();if(po)po("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fr(...i){let e=i.join(" ");e in Nf||(Nf[e]=!0,je(...i))}function am(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cm={[qc]:qc,[Zc]:jc,[Kc]:Kc,[lo]:Jc,[Yc]:Yc,[jc]:Zc,[$c]:$c,[Jc]:lo},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uf=1234567,oa=Math.PI/180,gr=180/Math.PI;function ji(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function bt(i,e,t){return Math.max(e,Math.min(t,i))}function Jh(i,e){return(i%e+e)%e}function f0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function p0(i,e,t){return i!==e?(t-i)/(e-i):0}function aa(i,e,t){return(1-t)*i+t*e}function m0(i,e,t,n){return aa(i,e,1-Math.exp(-t*n))}function g0(i,e=1){return e-Math.abs(Jh(i,e*2)-e)}function x0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function y0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function v0(i,e){return i+Math.random()*(e-i)}function M0(i){return i*(.5-Math.random())}function S0(i){i!==void 0&&(Uf=i);let e=Uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E0(i){return i*oa}function b0(i){return i*gr}function w0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function T0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function A0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*u,a*l);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ru(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $h(i,e){if(e.constructor===Float32Array)return i;let t=ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qh(i,e){if(e.constructor===Float32Array)return i;let t=ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ou={DEG2RAD:oa,RAD2DEG:gr,generateUUID:ji,clamp:bt,euclideanModulo:Jh,mapLinear:f0,inverseLerp:p0,lerp:aa,damp:m0,pingpong:g0,smoothstep:x0,smootherstep:_0,randInt:y0,randFloat:v0,randFloatSpread:M0,seededRandom:S0,degToRad:E0,radToDeg:b0,isPowerOfTwo:w0,ceilPowerOfTwo:T0,floorPowerOfTwo:jh,setQuaternionFromProperEuler:A0,normalize:Qh,denormalize:$h},Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(h!==_||c!==d||l!==f||u!==m){let g=c*d+l*f+u*m+h*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let x=1-a;if(g<.9995){let M=Math.acos(g),R=Math.sin(M);x=Math.sin(x*M)/R,a=Math.sin(a*M)/R,c=c*x+d*a,l=l*x+f*a,u=u*x+m*a,h=h*x+_*a}else{c=c*x+d*a,l=l*x+f*a,u=u*x+m*a,h=h*x+_*a;let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-a*f,e[t+2]=l*m+u*f+a*d-c*h,e[t+3]=u*m-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xu.copy(this).projectOnVector(e),this.sub(Xu)}reflect(e){return this.sub(Xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xu=new T,Ff=new at,dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],x=s[6],M=s[1],R=s[4],E=s[7],I=s[2],A=s[5],p=s[8];return r[0]=o*_+a*M+c*I,r[3]=o*g+a*R+c*A,r[6]=o*x+a*E+c*p,r[1]=l*_+u*M+h*I,r[4]=l*g+u*R+h*A,r[7]=l*x+u*E+h*p,r[2]=d*_+f*M+m*I,r[5]=d*g+f*R+m*A,r[8]=d*x+f*E+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=h*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qu.makeScale(e,t)),this}rotate(e){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qu=new dt,Of=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bf=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R0(){let i={enabled:!0,workingColorSpace:qn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ht&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ht&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?la:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qn]:{primaries:e,whitePoint:n,transfer:la,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}var Mt=R0();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,Qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gr===void 0&&(Gr=fo("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ys(t[n]/255)*255):t[n]=ys(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},C0=0,mo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yu(s[o].image)):r.push(Yu(s[o]))}else r=Yu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var I0=0,Zu=new T,yn=class i extends Ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=_n,o=gi,a=xi,c=ei,l=i.DEFAULT_ANISOTROPY,u=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=ji(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Oh;yn.DEFAULT_ANISOTROPY=1;var zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],x=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,E=(f+1)/2,I=(x+1)/2,A=(u+d)/4,p=(h+_)/4,w=(m+g)/4;return R>E&&R>I?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=A/n,r=p/n):E>I?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=w/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=p/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(h-_)/M,this.z=(d-u)/M,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends el{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var it=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,m,_,g)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,m,_,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=h,x[14]=d,x[3]=f,x[7]=m,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),o=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,_=l*h;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,_=l*h;t[0]=d-_*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,_=a*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=_-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(P0,e,L0)}lookAt(e,t,n){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Bs.crossVectors(n,si),Bs.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Bs.crossVectors(n,si)),Bs.normalize(),gc.crossVectors(si,Bs),s[0]=Bs.x,s[4]=gc.x,s[8]=si.x,s[1]=Bs.y,s[5]=gc.y,s[9]=si.y,s[2]=Bs.z,s[6]=gc.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],x=n[14],M=n[3],R=n[7],E=n[11],I=n[15],A=s[0],p=s[4],w=s[8],S=s[12],F=s[1],z=s[5],O=s[9],H=s[13],D=s[2],X=s[6],W=s[10],B=s[14],$=s[3],Y=s[7],Q=s[11],he=s[15];return r[0]=o*A+a*F+c*D+l*$,r[4]=o*p+a*z+c*X+l*Y,r[8]=o*w+a*O+c*W+l*Q,r[12]=o*S+a*H+c*B+l*he,r[1]=u*A+h*F+d*D+f*$,r[5]=u*p+h*z+d*X+f*Y,r[9]=u*w+h*O+d*W+f*Q,r[13]=u*S+h*H+d*B+f*he,r[2]=m*A+_*F+g*D+x*$,r[6]=m*p+_*z+g*X+x*Y,r[10]=m*w+_*O+g*W+x*Q,r[14]=m*S+_*H+g*B+x*he,r[3]=M*A+R*F+E*D+I*$,r[7]=M*p+R*z+E*X+I*Y,r[11]=M*w+R*O+E*W+I*Q,r[15]=M*S+R*H+E*B+I*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],x=e[15],M=c*f-l*d,R=a*f-l*h,E=a*d-c*h,I=o*f-l*u,A=o*d-c*u,p=o*h-a*u;return t*(_*M-g*R+x*E)-n*(m*M-g*I+x*A)+s*(m*R-_*I+x*p)-r*(m*E-_*A+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],x=e[15],M=t*a-n*o,R=t*c-s*o,E=t*l-r*o,I=n*c-s*a,A=n*l-r*a,p=s*l-r*c,w=u*_-h*m,S=u*g-d*m,F=u*x-f*m,z=h*g-d*_,O=h*x-f*_,H=d*x-f*g,D=M*H-R*O+E*z+I*F-A*S+p*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/D;return e[0]=(a*H-c*O+l*z)*X,e[1]=(s*O-n*H-r*z)*X,e[2]=(_*p-g*A+x*I)*X,e[3]=(d*A-h*p-f*I)*X,e[4]=(c*F-o*H-l*S)*X,e[5]=(t*H-s*F+r*S)*X,e[6]=(g*E-m*p-x*R)*X,e[7]=(u*p-d*E+f*R)*X,e[8]=(o*O-a*F+l*w)*X,e[9]=(n*F-t*O-r*w)*X,e[10]=(m*A-_*E+x*M)*X,e[11]=(h*E-u*A-f*M)*X,e[12]=(a*S-o*z-c*w)*X,e[13]=(t*z-n*S+s*w)*X,e[14]=(_*R-m*I-g*M)*X,e[15]=(u*I-h*R+d*M)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,m=r*h,_=o*u,g=o*h,x=a*h,M=c*l,R=c*u,E=c*h,I=n.x,A=n.y,p=n.z;return s[0]=(1-(_+x))*I,s[1]=(f+E)*I,s[2]=(m-R)*I,s[3]=0,s[4]=(f-E)*A,s[5]=(1-(d+x))*A,s[6]=(g+M)*A,s[7]=0,s[8]=(m+R)*p,s[9]=(g-M)*p,s[10]=(1-(d+_))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Wr.set(s[0],s[1],s[2]).length(),a=Wr.set(s[4],s[5],s[6]).length(),c=Wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ti.copy(this);let l=1/o,u=1/a,h=1/c;return Ti.elements[0]*=l,Ti.elements[1]*=l,Ti.elements[2]*=l,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,t.setFromRotationMatrix(Ti),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=pi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===pi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ho)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=pi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===pi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===ho)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wr=new T,Ti=new it,P0=new T(0,0,0),L0=new T(1,1,1),Bs=new T,gc=new T,si=new T,Hf=new it,zf=new at,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zf.setFromEuler(this),this.setFromQuaternion(zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D0=0,Vf=new T,Xr=new at,ds=new it,xc=new T,Zo=new T,N0=new T,U0=new at,kf=new T(1,0,0),Gf=new T(0,1,0),Wf=new T(0,0,1),Xf={type:"added"},F0={type:"removed"},qr={type:"childadded",child:null},Ku={type:"childremoved",child:null},Vt=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new T,t=new Yn,n=new at,s=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new dt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(kf,e)}rotateY(e){return this.rotateOnAxis(Gf,e)}rotateZ(e){return this.rotateOnAxis(Wf,e)}translateOnAxis(e,t){return Vf.copy(e).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kf,e)}translateY(e){return this.translateOnAxis(Gf,e)}translateZ(e){return this.translateOnAxis(Wf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xc.copy(e):xc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Zo,xc,this.up):ds.lookAt(xc,Zo,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(ds),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xf),qr.child=e,this.dispatchEvent(qr),qr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F0),Ku.child=e,this.dispatchEvent(Ku),Ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xf),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,e,N0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,U0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vt.DEFAULT_UP=new T(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},O0={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),x=this._getHandJoint(l,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hs={h:0,s:0,l:0},_c={h:0,s:0,l:0};function Ju(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=Jh(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ju(o,r,e+1/3),this.g=Ju(o,r,e),this.b=Ju(o,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=lm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return Mt.workingToColorSpace(Fn.copy(this),e),Math.round(bt(Fn.r*255,0,255))*65536+Math.round(bt(Fn.g*255,0,255))*256+Math.round(bt(Fn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=It){Mt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hs),this.setHSL(Hs.h+e,Hs.s+t,Hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hs),e.getHSL(_c);let n=aa(Hs.h,_c.h,t),s=aa(Hs.s,_c.s,t),r=aa(Hs.l,_c.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new He;He.NAMES=lm;var da=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xr=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new T,fs=new T,ju=new T,ps=new T,Yr=new T,Zr=new T,qf=new T,$u=new T,Qu=new T,eh=new T,th=new zt,nh=new zt,ih=new zt,_s=class i{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ai.subVectors(e,t),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ai.subVectors(s,t),fs.subVectors(n,t),ju.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(fs),c=Ai.dot(ju),l=fs.dot(fs),u=fs.dot(ju),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,m=(o*u-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ps.x),c.addScaledVector(o,ps.y),c.addScaledVector(a,ps.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(e,t,n,s){return Ai.subVectors(n,t),fs.subVectors(e,t),Ai.cross(fs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Ai.cross(fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,n),Zr.subVectors(r,n),$u.subVectors(e,n);let c=Yr.dot($u),l=Zr.dot($u);if(c<=0&&l<=0)return t.copy(n);Qu.subVectors(e,s);let u=Yr.dot(Qu),h=Zr.dot(Qu);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Yr,o);eh.subVectors(e,r);let f=Yr.dot(eh),m=Zr.dot(eh);if(m>=0&&f<=m)return t.copy(r);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Zr,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return qf.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(qf,a);let x=1/(g+_+d);return o=_*x,a=d*x,t.copy(n).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sn=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yc.copy(n.boundingBox)),yc.applyMatrix4(e.matrixWorld),this.union(yc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ko),vc.subVectors(this.max,Ko),Kr.subVectors(e.a,Ko),Jr.subVectors(e.b,Ko),jr.subVectors(e.c,Ko),zs.subVectors(Jr,Kr),Vs.subVectors(jr,Jr),ar.subVectors(Kr,jr);let t=[0,-zs.z,zs.y,0,-Vs.z,Vs.y,0,-ar.z,ar.y,zs.z,0,-zs.x,Vs.z,0,-Vs.x,ar.z,0,-ar.x,-zs.y,zs.x,0,-Vs.y,Vs.x,0,-ar.y,ar.x,0];return!sh(t,Kr,Jr,jr,vc)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,Kr,Jr,jr,vc))?!1:(Mc.crossVectors(zs,Vs),t=[Mc.x,Mc.y,Mc.z],sh(t,Kr,Jr,jr,vc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new T,new T,new T,new T,new T,new T,new T,new T],Ri=new T,yc=new sn,Kr=new T,Jr=new T,jr=new T,zs=new T,Vs=new T,ar=new T,Ko=new T,vc=new T,Mc=new T,cr=new T;function sh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cr.fromArray(i,r);let a=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),c=e.dot(cr),l=t.dot(cr),u=n.dot(cr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var gn=new T,Sc=new Ye,B0=0,en=class extends Ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zh,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?ru(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sc.fromBufferAttribute(this,t),Sc.applyMatrix3(e),this.setXY(t,Sc.x,Sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$h(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qh(e,this.array)}};var fa=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pa=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},H0=new sn,Jo=new T,rh=new T,jn=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):H0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jo.subVectors(e,this.center);let t=Jo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jo.copy(e.center).add(rh)),this.expandByPoint(Jo.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},z0=0,di=new it,oh=new Vt,$r=new T,ri=new sn,jo=new sn,Tn=new T,Xt=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(h0(e)?pa:fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jo.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(ri.min,jo.min),ri.expandByPoint(Tn),Tn.addVectors(ri.max,jo.max),ri.expandByPoint(Tn)):(ri.expandByPoint(jo.min),ri.expandByPoint(jo.max))}ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Tn.fromBufferAttribute(a,l),c&&($r.fromBufferAttribute(e,l),Tn.add($r)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)a[S]=new T,c[S]=new T;let u=new T,h=new T,d=new T,f=new Ye,m=new Ye,_=new Ye,g=new T,x=new T;function M(S,F,z){l[S]=l[F]=l[z]=1,u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,F),d.fromBufferAttribute(n,z),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,F),_.fromBufferAttribute(r,z),h.sub(u),d.sub(u),m.sub(f),_.sub(f);let O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(O),x.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(O),a[S].add(g),a[F].add(g),a[z].add(g),c[S].add(x),c[F].add(x),c[z].add(x))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let S=0,F=R.length;S<F;++S){let z=R[S],O=z.start,H=z.count;for(let D=O,X=O+H;D<X;D+=3)M(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let E=new T,I=new T,A=new T,p=new T;function w(S){A.fromBufferAttribute(s,S),p.copy(A);let F=a[S];E.copy(F),E.sub(A.multiplyScalar(A.dot(F))).normalize(),I.crossVectors(p,F);let O=I.dot(c[S])<0?-1:1;o.setXYZW(S,E.x,E.y,E.z,O)}for(let S=0,F=n.count;S<F;++S)l[S]&&w(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new T,r=new T,o=new T,a=new T,c=new T,l=new T,u=new T,h=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let x=0;x<u;x++)d[m++]=l[f++]}return new en(d,u,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Xn=new T,Ws=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ru(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$h(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qh(e,this.data.array)}},ah=new T,V0=new T,k0=new dt,Ci=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ah.subVectors(n,t).cross(V0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||k0.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},G0=0,On=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=bo,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ih,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xc,this.stencilZFail=Xc,this.stencilZPass=Xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mi=class extends On{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr,$o=new T,eo=new T,to=new T,no=new Ye,Qo=new Ye,um=new it,Ec=new T,ea=new T,bc=new T,Zf=new Ye,ch=new Ye,Kf=new Ye,Pi=class extends Vt{constructor(e=new mi){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new Xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _r(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new Ws(n,3,0,!1)),Qr.setAttribute("uv",new Ws(n,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new Ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),um.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-to.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;wc(Ec.set(-.5,-.5,0),to,o,eo,s,r),wc(ea.set(.5,-.5,0),to,o,eo,s,r),wc(bc.set(.5,.5,0),to,o,eo,s,r),Zf.set(0,0),ch.set(1,0),Kf.set(1,1);let a=e.ray.intersectTriangle(Ec,ea,bc,!1,$o);if(a===null&&(wc(ea.set(-.5,.5,0),to,o,eo,s,r),ch.set(0,1),a=e.ray.intersectTriangle(Ec,bc,ea,!1,$o),a===null))return;let c=e.ray.origin.distanceTo($o);c<e.near||c>e.far||t.push({distance:c,point:$o.clone(),uv:_s.getInterpolation($o,Ec,ea,bc,Zf,ch,Kf,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function wc(i,e,t,n,s,r){no.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qo.x=r*no.x-s*no.y,Qo.y=s*no.x+r*no.y):Qo.copy(no),i.copy(e),i.x+=Qo.x,i.y+=Qo.y,i.applyMatrix4(um)}var gs=new T,lh=new T,Tc=new T,Ac=new T,Xs=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lh.copy(e).add(t).multiplyScalar(.5),Tc.copy(t).sub(e).normalize(),Ac.copy(this.origin).sub(lh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Tc),a=Ac.dot(this.direction),c=-Ac.dot(Tc),l=Ac.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*c-a,d=o*a-c,m=r*u,h>=0)if(d>=-m)if(d<=m){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lh).addScaledVector(Tc,d),f}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),s=gs.dot(gs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,x=n.x-o.x,M=n.y-o.y,R=n.z-o.z,E=Math.abs(c),I=Math.abs(l),A=Math.abs(u),p,w,S,F,z,O,H,D,X,W,B,$;if(E>=I&&E>=A?(S=c,O=h,X=m,$=x,c>=0?(p=l,w=u,F=d,z=f,H=_,D=g,W=M,B=R):(p=u,w=l,F=f,z=d,H=g,D=_,W=R,B=M)):I>=A?(S=l,O=d,X=_,$=M,l>=0?(p=u,w=c,F=f,z=h,H=g,D=m,W=R,B=x):(p=c,w=u,F=h,z=f,H=m,D=g,W=x,B=R)):(S=u,O=f,X=g,$=R,u>=0?(p=c,w=l,F=h,z=d,H=m,D=_,W=x,B=M):(p=l,w=c,F=d,z=h,H=_,D=m,W=M,B=x)),S===0)return null;let Y=p/S,Q=w/S,he=1/S,Ce=F-Y*O,xe=z-Q*O,Z=H-Y*X,de=D-Q*X,fe=W-Y*$,ee=B-Q*$,oe=fe*de-ee*Z,ue=Ce*ee-xe*fe,_e=Z*xe-de*Ce;if(s){if(oe<0||ue<0||_e<0)return null}else if((oe<0||ue<0||_e<0)&&(oe>0||ue>0||_e>0))return null;let Pe=oe+ue+_e;if(Pe===0)return null;let $e=he*(oe*O+ue*X+_e*$);return(Pe>0?$e<0:$e>0)?null:this.at($e/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jf=new it,lr=new Xs,Rc=new jn,jf=new T,Cc=new T,Ic=new T,Pc=new T,uh=new T,Lc=new T,$f=new T,Dc=new T,pe=class extends Vt{constructor(e=new Xt,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Lc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(uh.fromBufferAttribute(h,e),o?Lc.addScaledVector(uh,u):Lc.addScaledVector(uh.sub(t),u))}t.add(Lc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rc.copy(n.boundingSphere),Rc.applyMatrix4(r),lr.copy(e.ray).recast(e.near),!(Rc.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Rc,jf)===null||lr.origin.distanceToSquared(jf)>(e.far-e.near)**2))&&(Jf.copy(r).invert(),lr.copy(e.ray).applyMatrix4(Jf),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],x=o[g.materialIndex],M=Math.max(g.start,f.start),R=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let E=M,I=R;E<I;E+=3){let A=a.getX(E),p=a.getX(E+1),w=a.getX(E+2);s=Nc(this,x,e,n,l,u,h,A,p,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,x=_;g<x;g+=3){let M=a.getX(g),R=a.getX(g+1),E=a.getX(g+2);s=Nc(this,o,e,n,l,u,h,M,R,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],x=o[g.materialIndex],M=Math.max(g.start,f.start),R=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let E=M,I=R;E<I;E+=3){let A=E,p=E+1,w=E+2;s=Nc(this,x,e,n,l,u,h,A,p,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,x=_;g<x;g+=3){let M=g,R=g+1,E=g+2;s=Nc(this,o,e,n,l,u,h,M,R,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function W0(i,e,t,n,s,r,o,a){let c;if(e.side===Mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ki,a),c===null)return null;Dc.copy(a),Dc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Dc);return l<t.near||l>t.far?null:{distance:l,point:Dc.clone(),object:i}}function Nc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Cc),i.getVertexPosition(c,Ic),i.getVertexPosition(l,Pc);let u=W0(i,e,t,n,Cc,Ic,Pc,$f);if(u){let h=new T;_s.getBarycoord($f,Cc,Ic,Pc,h),s&&(u.uv=_s.getInterpolatedAttribute(s,a,c,l,h,new Ye)),r&&(u.uv1=_s.getInterpolatedAttribute(r,a,c,l,h,new Ye)),o&&(u.normal=_s.getInterpolatedAttribute(o,a,c,l,h,new T),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new T,materialIndex:0};_s.getNormal(Cc,Ic,Pc,d.normal),u.face=d,u.barycoord=h}return u}var ta=new zt,Qf=new zt,ep=new zt,X0=new zt,tp=new it,Uc=new T,hh=new jn,np=new it,dh=new Xs,ma=class extends pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gh,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uc),this.boundingBox.expandByPoint(Uc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uc),this.boundingSphere.expandByPoint(Uc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hh.copy(this.boundingSphere),hh.applyMatrix4(s),e.ray.intersectsSphere(hh)!==!1&&(np.copy(s).invert(),dh.copy(e.ray).applyMatrix4(np),!(this.boundingBox!==null&&dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,dh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new zt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yp?this.bindMatrixInverse.copy(this.bindMatrix).invert():je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Qf.fromBufferAttribute(s.attributes.skinIndex,e),ep.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ta.copy(t),t.set(0,0,0,0)):(ta.set(t.x,t.y,t.z,1),t.set(0,0,0)),ta.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ep.getComponent(r);if(o!==0){let a=Qf.getComponent(r);tp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(X0.copy(ta).applyMatrix4(tp),o)}}return t.isVector4&&(t.w=ta.w),t.applyMatrix4(this.bindMatrixInverse)}},_o=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},yo=class extends yn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=dn,u=dn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ip=new it,q0=new it,ga=class i{constructor(e=[],t=[]){this.uuid=ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:q0;ip.multiplyMatrices(a,t[r]),ip.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yo(t,e,e,xi,ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(je("Skeleton: No bone found with UUID:",r),o=new _o),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ms=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},so=new it,sp=new it,Fc=[],rp=new sn,Y0=new it,na=new pe,ia=new jn,Bn=class extends pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),rp.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(rp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),ia.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,so),sp.multiplyMatrices(n,so),na.matrixWorld=sp,na.raycast(e,Fc);for(let o=0,a=Fc.length;o<a;o++){let c=Fc[o];c.instanceId=r,c.object=this,t.push(c)}Fc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yo(new Float32Array(s*this.count),s,this.count,bl,ai));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ur=new jn,Z0=new Ye(.5,.5),Oc=new T,qs=class{constructor(e=new Ci,t=new Ci,n=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],x=r[11],M=r[12],R=r[13],E=r[14],I=r[15];if(s[0].setComponents(l-o,f-u,x-m,I-M).normalize(),s[1].setComponents(l+o,f+u,x+m,I+M).normalize(),s[2].setComponents(l+a,f+h,x+_,I+R).normalize(),s[3].setComponents(l-a,f-h,x-_,I-R).normalize(),n)s[4].setComponents(c,d,g,E).normalize(),s[5].setComponents(l-c,f-d,x-g,I-E).normalize();else if(s[4].setComponents(l-c,f-d,x-g,I-E).normalize(),t===pi)s[5].setComponents(l+c,f+d,x+g,I+E).normalize();else if(t===ho)s[5].setComponents(c,d,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=Z0.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Oc.x=s.normal.x>0?e.max.x:e.min.x,Oc.y=s.normal.y>0?e.max.y:e.min.y,Oc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},op=new it,nl=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qs),n[s].setFromProjectionMatrix(op,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ys=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},il=new T,sl=new T,ap=new it,sa=new Xs,Bc=new jn,fh=new T,cp=new T,yr=class extends Vt{constructor(e=new Xt,t=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)il.fromBufferAttribute(t,s-1),sl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=il.distanceTo(sl);e.setAttribute("lineDistance",new Pt(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(s),Bc.radius+=r,e.ray.intersectsSphere(Bc)===!1)return;ap.copy(s).invert(),sa.copy(e.ray).applyMatrix4(ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let x=u.getX(_),M=u.getX(_+1),R=Hc(this,e,sa,c,x,M,_);R&&t.push(R)}if(this.isLineLoop){let _=u.getX(m-1),g=u.getX(f),x=Hc(this,e,sa,c,_,g,m-1);x&&t.push(x)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let x=Hc(this,e,sa,c,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=Hc(this,e,sa,c,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(il.fromBufferAttribute(a,s),sl.fromBufferAttribute(a,r),t.distanceSqToSegment(il,sl,fh,cp)>n)return;fh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fh);if(!(l<e.near||l>e.far))return{distance:l,point:cp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var lp=new T,up=new T,vr=class extends yr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)lp.fromBufferAttribute(t,s),up.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lp.distanceTo(up);e.setAttribute("lineDistance",new Pt(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xa=class extends yr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xi=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hp=new it,_h=new Xs,zc=new jn,Vc=new T,Ss=class extends Vt{constructor(e=new Xt,t=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(s),zc.radius+=r,e.ray.intersectsSphere(zc)===!1)return;hp.copy(s).invert(),_h.copy(e.ray).applyMatrix4(hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=l.getX(m);Vc.fromBufferAttribute(h,g),dp(Vc,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Vc.fromBufferAttribute(h,m),dp(Vc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dp(i,e,t,n,s,r,o){let a=_h.distanceSqToPoint(i);if(a<t){let c=new T;_h.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _a=class extends yn{constructor(e=[],t=Rr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},In=class extends yn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class extends yn{constructor(e,t,n=Ui,s,r,o,a=dn,c=dn,l,u=vs,h=1){if(u!==vs&&u!==Is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ya=class extends Es{constructor(e,t=Ui,n=Rr,s,r,o=dn,a=dn,c,l=vs){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},va=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ht=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(h,2));function m(_,g,x,M,R,E,I,A,p,w,S){let F=E/p,z=I/w,O=E/2,H=I/2,D=A/2,X=p+1,W=w+1,B=0,$=0,Y=new T;for(let Q=0;Q<W;Q++){let he=Q*z-H;for(let Ce=0;Ce<X;Ce++){let xe=Ce*F-O;Y[_]=xe*M,Y[g]=he*R,Y[x]=D,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[g]=0,Y[x]=A>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(Ce/p),h.push(1-Q/w),B+=1}}for(let Q=0;Q<w;Q++)for(let he=0;he<p;he++){let Ce=d+he+X*Q,xe=d+he+X*(Q+1),Z=d+(he+1)+X*(Q+1),de=d+(he+1)+X*Q;c.push(Ce,xe,de),c.push(xe,Z,de),$+=6}a.addGroup(f,$,S),f+=$,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $n=class i extends Xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new T,u=new Ye;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(a,3)),this.setAttribute("uv",new Pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rn=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,_=[],g=n/2,x=0;M(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(f,2));function M(){let E=new T,I=new T,A=0,p=(t-e)/n;for(let w=0;w<=r;w++){let S=[],F=w/r,z=F*(t-e)+e;for(let O=0;O<=s;O++){let H=O/s,D=H*c+a,X=Math.sin(D),W=Math.cos(D);I.x=z*X,I.y=-F*n+g,I.z=z*W,h.push(I.x,I.y,I.z),E.set(X,p,W).normalize(),d.push(E.x,E.y,E.z),f.push(H,1-F),S.push(m++)}_.push(S)}for(let w=0;w<s;w++)for(let S=0;S<r;S++){let F=_[S][w],z=_[S+1][w],O=_[S+1][w+1],H=_[S][w+1];(e>0||S!==0)&&(u.push(F,z,H),A+=3),(t>0||S!==r-1)&&(u.push(z,O,H),A+=3)}l.addGroup(x,A,0),x+=A}function R(E){let I=m,A=new Ye,p=new T,w=0,S=E===!0?e:t,F=E===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,g*F,0),d.push(0,F,0),f.push(.5,.5),m++;let z=m;for(let O=0;O<=s;O++){let D=O/s*c+a,X=Math.cos(D),W=Math.sin(D);p.x=S*W,p.y=g*F,p.z=S*X,h.push(p.x,p.y,p.z),d.push(0,F,0),A.x=X*.5+.5,A.y=W*.5*F+.5,f.push(A.x,A.y),m++}for(let O=0;O<s;O++){let H=I+O,D=z+O;E===!0?u.push(D,D+1,H):u.push(D+1,D,H),w+=3}l.addGroup(x,w,E===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Li=class i extends rn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vn=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],m=[],_=[],g=[];for(let x=0;x<u;x++){let M=x*d-o;for(let R=0;R<l;R++){let E=R*h-r;m.push(E,-M,0),_.push(0,0,1),g.push(R/a),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let M=0;M<a;M++){let R=M+l*x,E=M+l*(x+1),I=M+1+l*(x+1),A=M+1+l*x;f.push(R,E,A),f.push(E,I,A)}this.setIndex(f),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(_,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ma=class i extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/s,f=new T,m=new Ye;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let x=r+g/n*o;f.x=h*Math.cos(x),f.y=h*Math.sin(x),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let x=0;x<n;x++){let M=x+g,R=M,E=M+n+1,I=M+n+2,A=M+1;a.push(R,E,A),a.push(E,I,A)}}this.setIndex(a),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var fn=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new T,d=new T,f=[],m=[],_=[],g=[];for(let x=0;x<=n;x++){let M=[],R=x/n,E=o+R*a,I=e*Math.cos(E),A=Math.sqrt(e*e-I*I),p=0;x===0&&o===0?p=.5/t:x===n&&c===Math.PI&&(p=-.5/t);for(let w=0;w<=t;w++){let S=w/t,F=s+S*r;h.x=-A*Math.cos(F),h.y=I,h.z=A*Math.sin(F),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(S+p,1-R),M.push(l++)}u.push(M)}for(let x=0;x<n;x++)for(let M=0;M<t;M++){let R=u[x][M+1],E=u[x][M],I=u[x+1][M],A=u[x+1][M+1];(x!==0||o>0)&&f.push(R,E,A),(x!==n-1||c<Math.PI)&&f.push(E,I,A)}this.setIndex(f),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(_,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bs=class i extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new T,f=new T,m=new T;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let x=0;x<=s;x++){let M=x/s*r;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),h.push(x/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let x=(s+1)*_+g-1,M=(s+1)*(_-1)+g-1,R=(s+1)*(_-1)+g,E=(s+1)*_+g;c.push(x,M,E),c.push(M,R,E)}this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(fp(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(fp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=Pr(i[t]);for(let s in n)e[s]=n[s]}return e}function fp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function K0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ed(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var hm={clone:Pr,merge:Hn},J0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qi=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J0,this.fragmentShader=j0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=K0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new T().fromArray(s.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rl=class extends qi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pt=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Kn=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ol=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ra(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function $0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function pp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Q0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hr,endingEnd:hr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dr:r=e,a=2*t-n;break;case ca:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dr:o=e,c=2*n-t;break;case ca:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,x=-d*g+2*d*_-d*m,M=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,R=(-1-f)*g+(1.5+f)*_+.5*m,E=f*g-f*_;for(let I=0;I!==a;++I)r[I]=x*o[u+I]+M*o[l+I]+R*o[c+I]+E*o[h+I];return r}},Sa=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},ll=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends Yi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),_=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*_+o[c+g]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let _=o[l+m],g=o[c+m],x=f*d+m*2,M=h[x],R=h[x+1],E=e*d+m*2,I=u[E],A=u[E+1],p=tx(n,t,M,I,s);r[m]=dm(p,_,R,A,g)}return r}};function dm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ex(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function tx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=dm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=ex(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ra(e.settings)&&(n.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case Wc:t=this.InterpolantFactoryMethodSmooth;break;case xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return Wc;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ra(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ra(this.settings)&&(gp(this.settings.inTangents,e),gp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ct("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ct("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&d0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ct("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let _=t[h+m];if(_!==t[d+m]||_!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ra(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=mr;var ws=class extends Qn{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=pr;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Ea.prototype.ValueTypeName="color";var Ts=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Ts.prototype.ValueTypeName="number";var hl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)at.slerpFlat(r,0,o,l-a,o,l,c);return r}},As=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Qn{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=pr;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Zs.prototype.ValueTypeName="vector";var Mr=class{constructor(e="",t=-1,n=[],s=su){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ji(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ix(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=$0(c);c=pp(c,1,u),l=pp(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ts(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function nx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ts;case"vector":case"vector2":case"vector3":case"vector4":return Zs;case"color":return Ea;case"quaternion":return As;case"bool":case"boolean":return ws;case"string":return Rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ix(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=nx(i.type);if(i.times===void 0){let n=[],s=[];Q0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ra(i.settings)&&(t.settings={inTangents:Gs(i.settings.inTangents,Float32Array),outTangents:Gs(i.settings.outTangents,Float32Array)}),t}var Gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(xp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!xp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var dl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fm=new dl,Zi=class{constructor(e){this.manager=e!==void 0?e:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs={},yh=class extends Error{constructor(e,t){super(e),this.response=t}},vo=class extends Zi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(xs[e]!==void 0){xs[e].push({onLoad:t,onProgress:n,onError:s});return}xs[e]=[],xs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=xs[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,g=new ReadableStream({start(x){M();function M(){h.read().then(({done:R,value:E})=>{if(R)x.close();else{_+=E.byteLength;let I=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let A=0,p=u.length;A<p;A++){let w=u[A];w.onProgress&&w.onProgress(I)}x.enqueue(E),M()}},R=>{x.error(R)})}}});return new Response(g)}else throw new yh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Gi.add(`file:${e}`,l);let u=xs[e];delete xs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=xs[e];if(u===void 0)throw this.manager.itemError(e),l;delete xs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ro=new WeakMap,fl=class extends Zi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=ro.get(o);h===void 0&&(h=[],ro.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=fo("img");function c(){u(),t&&t(this);let h=ro.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}ro.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Gi.remove(`image:${e}`);let d=ro.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}ro.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Gi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ba=class extends Zi{constructor(e){super(e)}load(e,t,n,s){let r=new yn,o=new fl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Sr=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wa=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ph=new it,_p=new T,yp=new T,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_p.setFromMatrixPosition(e.matrixWorld),t.position.copy(_p),yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ph,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ho||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kc=new T,Gc=new at,ki=new T,Ta=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kc,Gc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Gc,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(kc,Gc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Gc,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ks=new T,vp=new Ye,Mp=new Ye,xn=class extends Ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,t){return this.getViewBounds(e,vp,Mp),t.subVectors(Mp,vp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vh=class extends Mo{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Er=class extends Sr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Mh=class extends Mo{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},br=class extends Sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wr=class extends Ta{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sh=class extends Mo{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var mh=new WeakMap,Aa=class extends Zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{mh.has(o)===!0?(s&&s(mh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Gi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),mh.set(c,l),Gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oo=-90,ao=1,So=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(oo,ao,e,t);s.layers=this.layers,this.add(s);let r=new xn(oo,ao,e,t);r.layers=this.layers,this.add(r);let o=new xn(oo,ao,e,t);o.layers=this.layers,this.add(o);let a=new xn(oo,ao,e,t);a.layers=this.layers,this.add(a);let c=new xn(oo,ao,e,t);c.layers=this.layers,this.add(c);let l=new xn(oo,ao,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pl=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ml=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){at.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;at.multiplyQuaternionsFlat(e,o,e,t,e,n),at.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},td="\\[\\]\\.:\\/",sx=new RegExp("["+td+"]","g"),nd="[^"+td+"]",rx="[^"+td.replace("\\.","")+"]",ox=/((?:WC+[\/:])*)/.source.replace("WC",nd),ax=/(WCOD+)?/.source.replace("WCOD",rx),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nd),lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nd),ux=new RegExp("^"+ox+ax+cx+lx+"$"),hx=["material","materials","bones","map"],Eh=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(e){let t=ux.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Eh;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:hr,endingEnd:hr};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Zp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Jp:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case su:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Kp;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===js){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=dr,s.endingEnd=dr):(e?s.endingStart=this.zeroSlopeAtStart?dr:hr:s.endingStart=ca,t?s.endingEnd=this.zeroSlopeAtEnd?dr:hr:s.endingEnd=ca)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},dx=new Float32Array(1),Di=class extends Ii{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,m=u[f];if(m!==void 0)++m.referenceCount,o[h]=m;else{if(m=o[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}let _=t&&t._propertyBindings[h].binding.parsedPath;m=new ml(Wt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),o[h]=m}a[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Sa(new Float32Array(2),new Float32Array(2),1,dx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Mr.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=su),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new gl(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Mr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Sp=new it,Ra=class{constructor(e,t,n=0,s=1/0){this.ray=new Xs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sp),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(Ep),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,n,t);return n.sort(Ep),n}};function Ep(i,e){return i.distance-e.distance}function bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)bh(r[o],e,t,!0)}}var Ca=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,je("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var wh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function id(i,e,t,n){let s=fx(n);switch(t){case kh:return i*e;case bl:return i*e/s.components*s.byteLength;case wl:return i*e/s.components*s.byteLength;case Js:return i*e*2/s.components*s.byteLength;case Tl:return i*e*2/s.components*s.byteLength;case Gh:return i*e*3/s.components*s.byteLength;case xi:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case La:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Pl:return Math.max(i,16)*Math.max(e,8)/4;case Rl:case Il:return Math.max(i,8)*Math.max(e,8)/2;case Ll:case Dl:case Ul:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nl:case Fa:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case Ql:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tu:case nu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Oa:case iu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fx(i){switch(i){case ei:case Bh:return{byteLength:1,components:1};case Ao:case Hh:case Fi:return{byteLength:2,components:1};case Sl:case El:return{byteLength:2,components:4};case Ui:case Ml:case ai:return{byteLength:4,components:1};case zh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Um(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mx(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let _=h[f];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xx=`#ifdef USE_ALPHAHASH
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
#endif`,_x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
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
#endif`,Ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bx=`#ifdef USE_BATCHING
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
#endif`,wx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ix=`#ifdef USE_BUMPMAP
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hx=`#define PI 3.141592653589793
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
} // validated`,zx=`vec3 transformedNormal = objectNormal;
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
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n_=`#ifdef USE_GRADIENTMAP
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
}`,i_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a_=`#ifdef USE_ENVMAP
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
#endif`,c_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d_=`PhysicalMaterial material;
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
#endif`,f_=`uniform sampler2D dfgLUT;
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
}`,p_=`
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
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
#endif`,g_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,__=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w_=`#if defined( USE_POINTS_UV )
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
#endif`,T_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C_=`#if defined( USE_MORPHCOLORS )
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
#endif`,I_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`#ifdef USE_MORPHTARGETS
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
#endif`,L_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B_=`#ifdef USE_NORMALMAP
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
#endif`,H_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ey=`float getShadowMask() {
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
}`,ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,my=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gy=`uniform sampler2D t2D;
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform float backgroundBlurriness;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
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
}`,Sy=`#if DEPTH_PACKING == 3200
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
}`,Ey=`#define DISTANCE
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
}`,by=`#define DISTANCE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Py=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define MATCAP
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
}`,Ny=`#define MATCAP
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
}`,Uy=`#define NORMAL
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
}`,Fy=`#define NORMAL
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
}`,Oy=`#define PHONG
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
}`,By=`#define PHONG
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
}`,Hy=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,Vy=`#define TOON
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
}`,ky=`#define TOON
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
}`,Gy=`uniform float size;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 color;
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
}`,Yy=`uniform float rotation;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:gx,alphahash_pars_fragment:xx,alphamap_fragment:_x,alphamap_pars_fragment:yx,alphatest_fragment:vx,alphatest_pars_fragment:Mx,aomap_fragment:Sx,aomap_pars_fragment:Ex,batching_pars_vertex:bx,batching_vertex:wx,begin_vertex:Tx,beginnormal_vertex:Ax,bsdfs:Rx,iridescence_fragment:Cx,bumpmap_pars_fragment:Ix,clipping_planes_fragment:Px,clipping_planes_pars_fragment:Lx,clipping_planes_pars_vertex:Dx,clipping_planes_vertex:Nx,color_fragment:Ux,color_pars_fragment:Fx,color_pars_vertex:Ox,color_vertex:Bx,common:Hx,defaultnormal_vertex:zx,displacementmap_pars_vertex:Vx,displacementmap_vertex:kx,emissivemap_fragment:Gx,emissivemap_pars_fragment:Wx,colorspace_fragment:Xx,colorspace_pars_fragment:qx,envmap_fragment:Yx,envmap_common_pars_fragment:Zx,envmap_pars_fragment:Kx,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:a_,envmap_vertex:jx,fog_vertex:$x,fog_pars_vertex:Qx,fog_fragment:e_,fog_pars_fragment:t_,gradientmap_pars_fragment:n_,lightmap_pars_fragment:i_,lights_lambert_fragment:s_,lights_lambert_pars_fragment:r_,lights_pars_begin:o_,lights_toon_fragment:c_,lights_toon_pars_fragment:l_,lights_phong_fragment:u_,lights_phong_pars_fragment:h_,lights_physical_fragment:d_,lights_physical_pars_fragment:f_,lights_fragment_begin:p_,lights_fragment_maps:m_,lights_fragment_end:g_,lightprobes_pars_fragment:x_,logdepthbuf_fragment:__,logdepthbuf_pars_fragment:y_,logdepthbuf_pars_vertex:v_,logdepthbuf_vertex:M_,map_fragment:S_,map_pars_fragment:E_,map_particle_fragment:b_,map_particle_pars_fragment:w_,metalnessmap_fragment:T_,metalnessmap_pars_fragment:A_,morphinstance_vertex:R_,morphcolor_vertex:C_,morphnormal_vertex:I_,morphtarget_pars_vertex:P_,morphtarget_vertex:L_,normal_fragment_begin:D_,normal_fragment_maps:N_,normal_pars_fragment:U_,normal_pars_vertex:F_,normal_vertex:O_,normalmap_pars_fragment:B_,clearcoat_normal_fragment_begin:H_,clearcoat_normal_fragment_maps:z_,clearcoat_pars_fragment:V_,iridescence_pars_fragment:k_,opaque_fragment:G_,packing:W_,premultiplied_alpha_fragment:X_,project_vertex:q_,dithering_fragment:Y_,dithering_pars_fragment:Z_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:J_,shadowmap_pars_fragment:j_,shadowmap_pars_vertex:$_,shadowmap_vertex:Q_,shadowmask_pars_fragment:ey,skinbase_vertex:ty,skinning_pars_vertex:ny,skinning_vertex:iy,skinnormal_vertex:sy,specularmap_fragment:ry,specularmap_pars_fragment:oy,tonemapping_fragment:ay,tonemapping_pars_fragment:cy,transmission_fragment:ly,transmission_pars_fragment:uy,uv_pars_fragment:hy,uv_pars_vertex:dy,uv_vertex:fy,worldpos_vertex:py,background_vert:my,background_frag:gy,backgroundCube_vert:xy,backgroundCube_frag:_y,cube_vert:yy,cube_frag:vy,depth_vert:My,depth_frag:Sy,distance_vert:Ey,distance_frag:by,equirect_vert:wy,equirect_frag:Ty,linedashed_vert:Ay,linedashed_frag:Ry,meshbasic_vert:Cy,meshbasic_frag:Iy,meshlambert_vert:Py,meshlambert_frag:Ly,meshmatcap_vert:Dy,meshmatcap_frag:Ny,meshnormal_vert:Uy,meshnormal_frag:Fy,meshphong_vert:Oy,meshphong_frag:By,meshphysical_vert:Hy,meshphysical_frag:zy,meshtoon_vert:Vy,meshtoon_frag:ky,points_vert:Gy,points_frag:Wy,shadow_vert:Xy,shadow_frag:qy,sprite_vert:Yy,sprite_frag:Zy},Ue={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Qi={basic:{uniforms:Hn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Hn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Hn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Hn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Hn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new He(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Hn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Hn([Ue.points,Ue.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Hn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Hn([Ue.common,Ue.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Hn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Hn([Ue.sprite,Ue.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Hn([Ue.common,Ue.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Hn([Ue.lights,Ue.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Qi.physical={uniforms:Hn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var au={r:0,b:0,g:0},Ky=new it,Fm=new dt;Fm.set(-1,0,0,0,1,0,0,0,1);function Jy(i,e,t,n,s,r){let o=new He(0),a=s===!0?0:1,c,l,u=null,h=0,d=null;function f(M){let R=M.isScene===!0?M.background:null;if(R&&R.isTexture){let E=M.backgroundBlurriness>0;R=e.get(R,E)}return R}function m(M){let R=!1,E=f(M);E===null?g(o,a):E&&E.isColor&&(g(E,1),R=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,R){let E=f(R);E&&E.isCubeTexture?(l===void 0&&(l=new pe(new ht(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:Pr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,A,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(R.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fm),l.material.toneMapped=Mt.getTransfer(E.colorSpace)!==Ht,(u!==E||h!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new pe(new vn(2,2),new qi({name:"BackgroundMaterial",uniforms:Pr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(E.colorSpace)!==Ht,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,R){M.getRGB(au,ed(i)),t.buffers.color.setClear(au.r,au.g,au.b,R,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,R=1){o.set(M),a=R,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,g(o,a)},render:m,addToRenderList:_,dispose:x}}function jy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(z,O,H,D,X){let W=!1,B=h(z,D,H,O);r!==B&&(r=B,l(r.object)),W=f(z,D,H,X),W&&m(z,D,H,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,E(z,O,H,D),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(z){return i.bindVertexArray(z)}function u(z){return i.deleteVertexArray(z)}function h(z,O,H,D){let X=D.wireframe===!0,W=n[O.id];W===void 0&&(W={},n[O.id]=W);let B=z.isInstancedMesh===!0?z.id:0,$=W[B];$===void 0&&($={},W[B]=$);let Y=$[H.id];Y===void 0&&(Y={},$[H.id]=Y);let Q=Y[X];return Q===void 0&&(Q=d(c()),Y[X]=Q),Q}function d(z){let O=[],H=[],D=[];for(let X=0;X<t;X++)O[X]=0,H[X]=0,D[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:D,object:z,attributes:{},index:null}}function f(z,O,H,D){let X=r.attributes,W=O.attributes,B=0,$=H.getAttributes();for(let Y in $)if($[Y].location>=0){let he=X[Y],Ce=W[Y];if(Ce===void 0&&(Y==="instanceMatrix"&&z.instanceMatrix&&(Ce=z.instanceMatrix),Y==="instanceColor"&&z.instanceColor&&(Ce=z.instanceColor)),he===void 0||he.attribute!==Ce||Ce&&he.data!==Ce.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function m(z,O,H,D){let X={},W=O.attributes,B=0,$=H.getAttributes();for(let Y in $)if($[Y].location>=0){let he=W[Y];he===void 0&&(Y==="instanceMatrix"&&z.instanceMatrix&&(he=z.instanceMatrix),Y==="instanceColor"&&z.instanceColor&&(he=z.instanceColor));let Ce={};Ce.attribute=he,he&&he.data&&(Ce.data=he.data),X[Y]=Ce,B++}r.attributes=X,r.attributesNum=B,r.index=D}function _(){let z=r.newAttributes;for(let O=0,H=z.length;O<H;O++)z[O]=0}function g(z){x(z,0)}function x(z,O){let H=r.newAttributes,D=r.enabledAttributes,X=r.attributeDivisors;H[z]=1,D[z]===0&&(i.enableVertexAttribArray(z),D[z]=1),X[z]!==O&&(i.vertexAttribDivisor(z,O),X[z]=O)}function M(){let z=r.newAttributes,O=r.enabledAttributes;for(let H=0,D=O.length;H<D;H++)O[H]!==z[H]&&(i.disableVertexAttribArray(H),O[H]=0)}function R(z,O,H,D,X,W,B){B===!0?i.vertexAttribIPointer(z,O,H,X,W):i.vertexAttribPointer(z,O,H,D,X,W)}function E(z,O,H,D){_();let X=D.attributes,W=H.getAttributes(),B=O.defaultAttributeValues;for(let $ in W){let Y=W[$];if(Y.location>=0){let Q=X[$];if(Q===void 0&&($==="instanceMatrix"&&z.instanceMatrix&&(Q=z.instanceMatrix),$==="instanceColor"&&z.instanceColor&&(Q=z.instanceColor)),Q!==void 0){let he=Q.normalized,Ce=Q.itemSize,xe=e.get(Q);if(xe===void 0)continue;let Z=xe.buffer,de=xe.type,fe=xe.bytesPerElement,ee=de===i.INT||de===i.UNSIGNED_INT||Q.gpuType===Ml;if(Q.isInterleavedBufferAttribute){let oe=Q.data,ue=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,_e=Q.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Pe=0;Pe<Y.locationSize;Pe++)x(Y.location+Pe,oe.meshPerAttribute);z.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Pe=0;Pe<Y.locationSize;Pe++)g(Y.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Pe=0;Pe<Y.locationSize;Pe++)R(Y.location+Pe,Ce/Y.locationSize,de,he,ue*fe,(_e+Ce/Y.locationSize*Pe)*fe,ee)}else{if(Q.isInstancedBufferAttribute){for(let oe=0;oe<Y.locationSize;oe++)x(Y.location+oe,Q.meshPerAttribute);z.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let oe=0;oe<Y.locationSize;oe++)g(Y.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let oe=0;oe<Y.locationSize;oe++)R(Y.location+oe,Ce/Y.locationSize,de,he,Ce*fe,Ce/Y.locationSize*oe*fe,ee)}}else if(B!==void 0){let he=B[$];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(Y.location,he);break;case 3:i.vertexAttrib3fv(Y.location,he);break;case 4:i.vertexAttrib4fv(Y.location,he);break;default:i.vertexAttrib1fv(Y.location,he)}}}}M()}function I(){S();for(let z in n){let O=n[z];for(let H in O){let D=O[H];for(let X in D){let W=D[X];for(let B in W)u(W[B].object),delete W[B];delete D[X]}}delete n[z]}}function A(z){if(n[z.id]===void 0)return;let O=n[z.id];for(let H in O){let D=O[H];for(let X in D){let W=D[X];for(let B in W)u(W[B].object),delete W[B];delete D[X]}}delete n[z.id]}function p(z){for(let O in n){let H=n[O];for(let D in H){let X=H[D];if(X[z.id]===void 0)continue;let W=X[z.id];for(let B in W)u(W[B].object),delete W[B];delete X[z.id]}}}function w(z){for(let O in n){let H=n[O],D=z.isInstancedMesh===!0?z.id:0,X=H[D];if(X!==void 0){for(let W in X){let B=X[W];for(let $ in B)u(B[$].object),delete B[$];delete X[W]}delete H[D],Object.keys(H).length===0&&delete n[O]}}}function S(){F(),o=!0,r!==s&&(r=s,l(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:F,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function $y(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==xi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let w=p===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ei&&p!==ai&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:E,maxSamples:I,samples:A}}function ev(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ci,a=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,x=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let M=r?0:n,R=M*4,E=x.clippingState||null;c.value=E,E=u(m,d,R,f);for(let I=0;I!==R;++I)E[I]=t[I];x.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let x=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<x)&&(g=new Float32Array(x));for(let R=0,E=f;R!==_;++R,E+=4)o.copy(h[R]).applyMatrix4(M,a),o.normal.toArray(g,E),g[E+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Ga=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ht(5,5,5),r=new qi({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Tr});r.uniforms.tEquirect.value=t;let o=new pe(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=_n),new So(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},pm=256,tv=3,nv=20,Om=256,Bm=16,iv=3,sv=new T,rv=new He,Io=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new So(1,10,null),this._boxMesh=new pe(new ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=sv}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(rv));let g=new So(n,s,u);return g.position.copy(a),g.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pm,jh(e))}_fromTexture(e,t){e.mapping===Rr||e.mapping===wo?this._setSize(e.image.length===0?pm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mm(e,!1,!1),n=Math.log2(e)-tv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rr||e.mapping===wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ov(),this._integrationMaterial=av());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-iv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Om*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function mm(i,e,t){return new Ga(i,{minFilter:gi,generateMipmaps:e,type:Fi,colorSpace:qn,depthBuffer:t})}function Wa(i,e,t){return new qi({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:Mn,blending:Tr,depthTest:!1,depthWrite:!1})}function ov(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Om}u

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
	`)}function av(){return Wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bm}},`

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
	`)}function cv(){return Wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nv}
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
	`)}function gm(){return Wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xm(){return Wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===_l||f===yl)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new Ga(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===_l||f===yl,_=f===Rr||f===wo;if(m||_){let g=t.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Io(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let M=d.image;return m&&M&&M.height>0||_&&M&&c(M)?(n===null&&(n=new Io(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,f){return f===_l?d.mapping=Rr:f===yl&&(d.mapping=wo),d}function c(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function uv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fr("WebGLRenderer: "+n+" extension not supported."),s}}}function hv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function h(m){let _=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let M=_!==null?_.array.length:g.array.length/3-1,R=g.count>=65535?pa:fa,E=new R(Math.ceil(M/3)*6,1),I=E.array;if(_!==null){let p=_.array;x=_.version;for(let w=0,S=0;w<M;w+=3){let F=p[w+0],z=p[w+1],O=p[w+2];I[S++]=F,I[S++]=z,I[S++]=z,I[S++]=O,I[S++]=O,I[S++]=F}}else{x=g.version;for(let p=0,w=0;p<M;p+=3){let S=p+0,F=p+1,z=p+2;I[w++]=S,I[w++]=F,I[w++]=F,I[w++]=z,I[w++]=z,I[w++]=S}}E.version=x;let A=r.get(m);A&&e.remove(A),r.set(m,E)}function d(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function dv(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function fv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function pv(i,e,t){let n=new WeakMap,s=new zt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let S=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],R=0;f===!0&&(R=1),m===!0&&(R=2),_===!0&&(R=3);let E=a.attributes.position.count*R,I=1;E>e.maxTextureSize&&(I=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let A=new Float32Array(E*I*4*h),p=new ha(A,E,I,h);p.type=ai,p.needsUpdate=!0;let w=R*4;for(let F=0;F<h;F++){let z=g[F],O=x[F],H=M[F],D=E*I*4*F;for(let X=0;X<z.count;X++){let W=X*w;f===!0&&(s.fromBufferAttribute(z,X),A[D+W+0]=s.x,A[D+W+1]=s.y,A[D+W+2]=s.z,A[D+W+3]=0),m===!0&&(s.fromBufferAttribute(O,X),A[D+W+4]=s.x,A[D+W+5]=s.y,A[D+W+6]=s.z,A[D+W+7]=0),_===!0&&(s.fromBufferAttribute(H,X),A[D+W+8]=s.x,A[D+W+9]=s.y,A[D+W+10]=s.z,A[D+W+11]=H.itemSize===4?s.w:1)}}d={count:h,texture:p,size:new Ye(E,I)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mv(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var gv={[Ph]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Pa]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[Fh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function xv(i,e,t,n,s,r){let o=new oi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Xt;u.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let h=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new pe(u,h),f=new wr(-1,1,1,-1,0,1),m=null,_=null,g=!1,x,M=null,R=[],E=!1;this.setSize=function(I,A){o.setSize(I,A),a!==null&&a.setSize(I,A),c!==null&&c.setSize(I,A);for(let p=0;p<R.length;p++){let w=R[p];w.setSize&&w.setSize(I,A)}},this.setEffects=function(I){R=I,E=R.length>0&&R[0].isRenderPass===!0;let A=o.width,p=o.height;R.length>0&&a===null&&(a=new oi(A,p,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),c=new oi(A,p,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&R.some(S=>S.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new Es(A,p),r===!0&&(l.format=Is,l.type=Ir)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let S=0;S<R.length;S++){let F=R[S];F.setSize&&F.setSize(A,p),w&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(I,A){if(g||I.toneMapping===Ji&&R.length===0)return!1;if(M=A,A!==null){let p=A.width,w=A.height;(o.width!==p||o.height!==w)&&this.setSize(p,w)}return E===!1&&I.setRenderTarget(o),x=I.toneMapping,I.toneMapping=Ji,!0},this.hasRenderPass=function(){return E},this.end=function(I,A){I.toneMapping=x,g=!0;let p=o,w=a;for(let S=0;S<R.length;S++){let F=R[S];F.enabled!==!1&&(F.render(I,w,p,A),F.needsSwap!==!1&&(p=w,w=w===a?c:a))}if(m!==I.outputColorSpace||_!==I.toneMapping){m=I.outputColorSpace,_=I.toneMapping,h.defines={},Mt.getTransfer(m)===Ht&&(h.defines.SRGB_TRANSFER="");let S=gv[_];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=p.texture,I.setRenderTarget(M),I.render(d,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Hm=new yn,zm=new Es(1,1),Vm=new ya(1),km=new ha,Gm=new tl,Wm=new _a,_m=[],ym=[],vm=new Float32Array(16),Mm=new Float32Array(9),Sm=new Float32Array(4);function Po(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_m[s];if(r===void 0&&(r=new Float32Array(s),_m[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uu(i,e){let t=ym[e];t===void 0&&(t=new Int32Array(e),ym[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function Sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,n))return;Sm.set(n),i.uniformMatrix2fv(this.addr,!1,Sm),En(t,n)}}function Ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,n))return;Mm.set(n),i.uniformMatrix3fv(this.addr,!1,Mm),En(t,n)}}function bv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,n))return;vm.set(n),i.uniformMatrix4fv(this.addr,!1,vm),En(t,n)}}function wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function hu(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function Dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hu(zm):r=Hm,t.setTexture2D(e||r,s)}function Nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gm,s)}function Uv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hu(Vm):r=Wm,t.setTextureCube(e||r,s)}function Fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||km,s)}function Ov(i){switch(i){case 5126:return _v;case 35664:return yv;case 35665:return vv;case 35666:return Mv;case 35674:return Sv;case 35675:return Ev;case 35676:return bv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Iv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Fv}}function Bv(i,e){i.uniform1fv(this.addr,e)}function Hv(i,e){let t=Po(e,this.size,2);i.uniform2fv(this.addr,t)}function zv(i,e){let t=Po(e,this.size,3);i.uniform3fv(this.addr,t)}function Vv(i,e){let t=Po(e,this.size,4);i.uniform4fv(this.addr,t)}function kv(i,e){let t=Po(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gv(i,e){let t=Po(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wv(i,e){let t=Po(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xv(i,e){i.uniform1iv(this.addr,e)}function qv(i,e){i.uniform2iv(this.addr,e)}function Yv(i,e){i.uniform3iv(this.addr,e)}function Zv(i,e){i.uniform4iv(this.addr,e)}function Kv(i,e){i.uniform1uiv(this.addr,e)}function Jv(i,e){i.uniform2uiv(this.addr,e)}function jv(i,e){i.uniform3uiv(this.addr,e)}function $v(i,e){i.uniform4uiv(this.addr,e)}function Qv(i,e,t){let n=this.cache,s=e.length,r=uu(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=hu(zm):o=Hm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function eM(i,e,t){let n=this.cache,s=e.length,r=uu(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gm,r[o])}function tM(i,e,t){let n=this.cache,s=e.length,r=uu(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hu(Vm):o=Wm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function nM(i,e,t){let n=this.cache,s=e.length,r=uu(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||km,r[o])}function iM(i){switch(i){case 5126:return Bv;case 35664:return Hv;case 35665:return zv;case 35666:return Vv;case 35674:return kv;case 35675:return Gv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return Kv;case 36294:return Jv;case 36295:return jv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return nM}}var od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ov(t.type)}},ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iM(t.type)}},cd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},sd=/(\w+)(\])?(\[|\.)?/g;function Em(i,e){i.seq.push(e),i.map[e.id]=e}function sM(i,e,t){let n=i.name,s=n.length;for(sd.lastIndex=0;;){let r=sd.exec(n),o=sd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Em(t,l===void 0?new od(a,i,e):new ad(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new cd(a),Em(t,h)),t=h}}}var Co=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);sM(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function bm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rM=37297,oM=0;function aM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var wm=new dt;function cM(i){Mt._getMatrix(wm,Mt.workingColorSpace,i);let e=`mat3( ${wm.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case la:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+aM(i.getShaderSource(e),a)}else return r}function lM(i,e){let t=cM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uM={[Ph]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[Pa]:"ACESFilmic",[Uh]:"AgX",[Fh]:"Neutral",[Nh]:"Custom"};function hM(i,e){let t=uM[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cu=new T;function dM(){Mt.getLuminanceCoefficients(cu);let i=cu.x.toFixed(4),e=cu.y.toFixed(4),t=cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function pM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ka(i){return i!==""}function Am(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(i){return i.replace(gM,xM)}function xM(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ld(t)}var _M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cm(i){return i.replace(_M,yM)}function yM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Im(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var vM={[Ia]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"};function MM(i){return vM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SM={[wo]:"ENVMAP_MODE_REFRACTION"};function EM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":SM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bM={[xl]:"ENVMAP_BLENDING_MULTIPLY",[Xp]:"ENVMAP_BLENDING_MIX",[qp]:"ENVMAP_BLENDING_ADD"};function wM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bM[i.combine]||"ENVMAP_BLENDING_NONE"}function TM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=MM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=EM(t),h=wM(t),d=fM(t),f=pM(r),m=s.createProgram(),_,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ka).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ka).join(`
`),g.length>0&&(g+=`
`)):(_=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),g=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?vt.tonemapping_pars_fragment:"",t.toneMapping!==Ji?hM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,lM("linearToOutputTexel",t.outputColorSpace),dM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ka).join(`
`)),o=ld(o),o=Am(o,t),o=Rm(o,t),a=ld(a),a=Am(a,t),a=Rm(a,t),o=Cm(o),a=Cm(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=x+_+o,R=x+g+a,E=bm(s,s.VERTEX_SHADER,M),I=bm(s,s.FRAGMENT_SHADER,R);s.attachShader(m,E),s.attachShader(m,I),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(F){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(E)||"",H=s.getShaderInfoLog(I)||"",D=z.trim(),X=O.trim(),W=H.trim(),B=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,I);else{let Y=Tm(s,E,"vertex"),Q=Tm(s,I,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+Y+`
`+Q)}else D!==""?je("WebGLProgram: Program Info Log:",D):(X===""||W==="")&&($=!1);$&&(F.diagnostics={runnable:B,programLog:D,vertexShader:{log:X,prefix:_},fragmentShader:{log:W,prefix:g}})}s.deleteShader(E),s.deleteShader(I),p=new Co(s,m),w=mM(s,m)}let p;this.getUniforms=function(){return p===void 0&&A(this),p};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,rM)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=I,this}var AM=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hd(e),t.set(e,n)),n}},hd=class{constructor(e){this.id=AM++,this.code=e,this.usedTimes=0}};function RM(i){return i===Js||i===Fa||i===Oa}function CM(i,e,t,n,s,r){let o=new go,a=new ud,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return c.add(p),p===0?"uv":`uv${p}`}function m(p,w,S,F,z,O){let H=F.fog,D=z.geometry,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?F.environment:null,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=e.get(p.envMap||X,W),$=d[p.type],Y=n.precision;p.precision!==null&&(Y=n.getMaxPrecision(p.precision),Y!==p.precision&&je("WebGLProgram.getParameters:",p.precision,"not supported, using",Y,"instead."));let Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,he=Q!==void 0?Q.length:0,Ce=0;D.morphAttributes.position!==void 0&&(Ce=1),D.morphAttributes.normal!==void 0&&(Ce=2),D.morphAttributes.color!==void 0&&(Ce=3);let xe,Z,de,fe;if($){let De=Qi[$];xe=De.vertexShader,Z=De.fragmentShader}else{xe=p.vertexShader,Z=p.fragmentShader;let De=a.getVertexShaderStage(p),At=a.getFragmentShaderStage(p);a.update(p,De,At),de=De.id,fe=At.id}let ee=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),ue=z.isInstancedMesh===!0,_e=z.isBatchedMesh===!0,Pe=!!p.map,$e=!!p.matcap,Xe=!!B,Ie=Xe&&B.isPMREMTexture===!0,Ne=!!p.aoMap,Fe=!!p.lightMap,tt=!!p.bumpMap&&p.wireframe===!1,ne=!!p.normalMap,ft=!!p.displacementMap,lt=!!p.emissiveMap,Ft=!!p.metalnessMap,Rt=!!p.roughnessMap,Ot=p.anisotropy>0,V=p.clearcoat>0,mt=p.diffuseRoughness>0,Lt=p.dispersion>0,Et=p.retroreflectivity>0,Re=p.iridescence>0,Jt=p.sheen>0,Ze=p.transmission>0,nt=Ot&&!!p.anisotropyMap,P=V&&!!p.clearcoatMap,b=V&&!!p.clearcoatNormalMap,K=V&&!!p.clearcoatRoughnessMap,ye=mt&&!!p.diffuseRoughnessMap,le=Re&&!!p.iridescenceMap,Ee=Re&&!!p.iridescenceThicknessMap,ie=Jt&&!!p.sheenColorMap,q=Jt&&!!p.sheenRoughnessMap,J=!!p.specularMap,me=!!p.specularColorMap,N=!!p.specularIntensityMap,se=Ze&&!!p.transmissionMap,j=Ze&&!!p.thicknessMap,Se=!!p.gradientMap,Me=!!p.alphaMap,Ae=p.alphaTest>0,ke=!!p.alphaHash,rt=!!p.extensions,we=Ji;p.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(we=i.toneMapping);let qe=Ie?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ut={shaderID:$,shaderType:p.type,shaderName:p.name,vertexShader:xe,fragmentShader:Z,defines:p.defines,customVertexShaderID:de,customFragmentShaderID:fe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Y,batching:_e,batchingColor:_e&&z._colorsTexture!==null,instancing:ue,instancingColor:ue&&z.instanceColor!==null,instancingMorph:ue&&z.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Pe,matcap:$e,envMap:Xe,envMapMode:Xe&&B.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?qe.length-1:null,envMapSize:Ie?qe[0].width:null,aoMap:Ne,lightMap:Fe,bumpMap:tt,normalMap:ne,displacementMap:ft,emissiveMap:lt,normalMapObjectSpace:ne&&p.normalMapType===$p,normalMapTangentSpace:ne&&p.normalMapType===Ha,packedNormalMap:ne&&p.normalMapType===Ha&&RM(p.normalMap.format),metalnessMap:Ft,roughnessMap:Rt,anisotropy:Ot,anisotropyMap:nt,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:K,diffuseRoughness:mt,diffuseRoughnessMap:ye,dispersion:Lt,retroreflection:Et,iridescence:Re,iridescenceMap:le,iridescenceThicknessMap:Ee,sheen:Jt,sheenColorMap:ie,sheenRoughnessMap:q,specularMap:J,specularColorMap:me,specularIntensityMap:N,transmission:Ze,transmissionMap:se,thicknessMap:j,gradientMap:Se,opaque:p.transparent===!1&&p.blending===bo&&p.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ae,alphaHash:ke,combine:p.combine,mapUv:Pe&&f(p.map.channel),aoMapUv:Ne&&f(p.aoMap.channel),lightMapUv:Fe&&f(p.lightMap.channel),bumpMapUv:tt&&f(p.bumpMap.channel),normalMapUv:ne&&f(p.normalMap.channel),displacementMapUv:ft&&f(p.displacementMap.channel),emissiveMapUv:lt&&f(p.emissiveMap.channel),metalnessMapUv:Ft&&f(p.metalnessMap.channel),roughnessMapUv:Rt&&f(p.roughnessMap.channel),anisotropyMapUv:nt&&f(p.anisotropyMap.channel),clearcoatMapUv:P&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(p.sheenRoughnessMap.channel),specularMapUv:J&&f(p.specularMap.channel),specularColorMapUv:me&&f(p.specularColorMap.channel),specularIntensityMapUv:N&&f(p.specularIntensityMap.channel),transmissionMapUv:se&&f(p.transmissionMap.channel),thicknessMapUv:j&&f(p.thicknessMap.channel),alphaMapUv:Me&&f(p.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ne||Ot),vertexNormals:!!D.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!D.attributes.uv&&(Pe||Me),fog:!!H,useFog:p.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||D.attributes.normal===void 0&&ne===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ce,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:Pe&&p.map.isVideoTexture===!0&&Mt.getTransfer(p.map.colorSpace)===Ht,decodeVideoTextureEmissive:lt&&p.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(p.emissiveMap.colorSpace)===Ht,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===tn,flipSided:p.side===Mn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:rt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&p.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function _(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let S in p.defines)w.push(S),w.push(p.defines[S]);return p.isRawShaderMaterial===!1&&(g(w,p),x(w,p),w.push(i.outputColorSpace)),w.push(p.customProgramCacheKey),w.join()}function g(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbes),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function x(p,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function M(p){let w=d[p.type],S;if(w){let F=Qi[w];S=hm.clone(F.uniforms)}else S=p.uniforms;return S}function R(p,w){let S=u.get(w);return S!==void 0?++S.usedTimes:(S=new TM(i,w,p,s),l.push(S),u.set(w,S)),S}function E(p){if(--p.usedTimes===0){let w=l.indexOf(p);l[w]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function I(p){a.remove(p)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:M,acquireProgram:R,releaseProgram:E,releaseShaderCache:I,programs:l,dispose:A}}function IM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function PM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,g,x){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:x},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=m,M.materialVariant=o(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=g,M.group=x),e++,M}function c(d,f,m,_,g,x,M){M.reversedDepth===!0&&(g=-g);let R=a(d,f,m,_,g,x);m.transmission>0?n.push(R):m.transparent===!0?s.push(R):t.push(R)}function l(d,f,m,_,g,x){let M=a(d,f,m,_,g,x);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function u(d,f){t.length>1&&t.sort(d||PM),n.length>1&&n.sort(f||Pm),s.length>1&&s.sort(f||Pm)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function LM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Lm,i.set(n,[o])):s>=r.length?(o=new Lm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function DM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new T,color:new He};break;case"SpotLight":t={position:new T,direction:new T,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new T,halfWidth:new T,halfHeight:new T};break}return i[e.id]=t,t}}}function NM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var UM=0;function FM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function OM(i){let e=new DM,t=NM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);let s=new T,r=new it,o=new it;function a(l){let u=0,h=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,m=0,_=0,g=0,x=0,M=0,R=0,E=0,I=0,A=0,p=0,w=0,S=0,F=0;l.sort(FM);for(let O=0,H=l.length;O<H;O++){let D=l[O],X=D.color,W=D.intensity,B=D.distance,$=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Js?$=D.shadow.map.texture:$=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=X.r*W,h+=X.g*W,d+=X.b*W;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(D.sh.coefficients[Y],W);F++}else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Q=D.shadow,he=t.get(D);he.shadowIntensity=Q.intensity,he.shadowBias=Q.bias,he.shadowNormalBias=Q.normalBias,he.shadowRadius=Q.radius,he.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=he,n.sunShadowMap[m]=$;let Ce=Q.getViewportCount();for(let xe=0;xe<Ce;xe++)n.sunShadowMatrix[_+xe]=Q.getMatrix(xe),n.sunShadowCascade[_+xe]=Q._cascadeData[xe];_+=Ce,m++}n.sun[f]=Y,f++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Q=D.shadow,he=t.get(D);he.shadowIntensity=Q.intensity,he.shadowBias=Q.bias,he.shadowNormalBias=Q.normalBias,he.shadowRadius=Q.radius,he.shadowMapSize=Q.mapSize,n.directionalShadow[g]=he,n.directionalShadowMap[g]=$,n.directionalShadowMatrix[g]=D.shadow.matrix,I++}n.directional[g]=Y,g++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(X).multiplyScalar(W),Y.distance=B,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[M]=Y;let Q=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,Q.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[M]=Q.matrix,D.castShadow){let he=t.get(D);he.shadowIntensity=Q.intensity,he.shadowBias=Q.bias,he.shadowNormalBias=Q.normalBias,he.shadowRadius=Q.radius,he.shadowMapSize=Q.mapSize,n.spotShadow[M]=he,n.spotShadowMap[M]=$,p++}M++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(X).multiplyScalar(W),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[R]=Y,R++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let Q=D.shadow,he=t.get(D);he.shadowIntensity=Q.intensity,he.shadowBias=Q.bias,he.shadowNormalBias=Q.normalBias,he.shadowRadius=Q.radius,he.shadowMapSize=Q.mapSize,he.shadowCameraNear=Q.camera.near,he.shadowCameraFar=Q.camera.far,n.pointShadow[x]=he,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=D.shadow.matrix,A++}n.point[x]=Y,x++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(W),Y.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[E]=Y,E++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let z=n.hash;(z.sunLength!==f||z.directionalLength!==g||z.pointLength!==x||z.spotLength!==M||z.rectAreaLength!==R||z.hemiLength!==E||z.numSunShadows!==m||z.numDirectionalShadows!==I||z.numPointShadows!==A||z.numSpotShadows!==p||z.numSpotMaps!==w||z.numLightProbes!==F)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=R,n.point.length=x,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=F,z.sunLength=f,z.directionalLength=g,z.pointLength=x,z.spotLength=M,z.rectAreaLength=R,z.hemiLength=E,z.numSunShadows=m,z.numDirectionalShadows=I,z.numPointShadows=A,z.numSpotShadows=p,z.numSpotMaps=w,z.numLightProbes=F,n.version=UM++)}function c(l,u){let h=0,d=0,f=0,m=0,_=0,g=0,x=u.matrixWorldInverse;for(let M=0,R=l.length;M<R;M++){let E=l[M];if(E.isSunLight){let I=n.sun[h];I.direction.setFromMatrixPosition(E.matrixWorld),I.direction.transformDirection(x),h++}else if(E.isDirectionalLight){let I=n.directional[d];I.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(x),d++}else if(E.isSpotLight){let I=n.spot[m];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(x),I.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(x),m++}else if(E.isRectAreaLight){let I=n.rectArea[_];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(x),o.identity(),r.copy(E.matrixWorld),r.premultiply(x),o.extractRotation(r),I.halfWidth.set(E.width*.5,0,0),I.halfHeight.set(0,E.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let I=n.point[f];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(x),f++}else if(E.isHemisphereLight){let I=n.hemi[g];I.direction.setFromMatrixPosition(E.matrixWorld),I.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:n}}function Dm(i){let e=new OM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function BM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Dm(i),e.set(s,[a])):r>=o.length?(a=new Dm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var HM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zM=`uniform sampler2D shadow_pass;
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
}`,VM=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],kM=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],Nm=new it,Va=new T,rd=new T;function GM(i,e,t){let n=new qs,s=new Ye,r=new Ye,o=new zt,a=new ol,c=new al,l={},u=t.maxTextureSize,h={[Ki]:Mn,[Mn]:Ki,[tn]:tn},d=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:HM,fragmentShader:zM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Xt;m.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let x=this.type;this.render=function(A,p,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Tp&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ia);let S=i.getRenderTarget(),F=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Tr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=x!==this.type;H&&p.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(X=>X.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,X=A.length;D<X;D++){let W=A[D],B=W.shadow;if(B===void 0){je("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let $=B.getFrameExtents();s.multiply($),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,B.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||H===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Eo){if(W.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new oi(s.x,s.y,{format:Js,type:Fi,minFilter:_n,magFilter:_n,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new Es(s.x,s.y,ai),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=vs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=dn,B.map.depthTexture.magFilter=dn}else W.isPointLight?(B.map=new Ga(s.x),B.map.depthTexture=new ya(s.x,Ui)):(B.map=new oi(s.x,s.y),B.map.depthTexture=new Es(s.x,s.y,Ui)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=vs,this.type===Ia?(B.map.depthTexture.compareFunction=Y?qh:Xh,B.map.depthTexture.minFilter=_n,B.map.depthTexture.magFilter=_n):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=dn,B.map.depthTexture.magFilter=dn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,w);let he=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let Ce=0;Ce<Q;Ce++){let xe=B.getCamera(Ce);if(W.isPointLight){let Z=B.camera,de=B.matrix,fe=W.distance||Z.far;fe!==Z.far&&(Z.far=fe,Z.updateProjectionMatrix()),Va.setFromMatrixPosition(W.matrixWorld),Z.position.copy(Va),rd.copy(Z.position),rd.add(VM[Ce]),Z.up.copy(kM[Ce]),Z.lookAt(rd),Z.updateMatrixWorld(),de.makeTranslation(-Va.x,-Va.y,-Va.z),Nm.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Nm,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(Ce);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(o)}n=B.getFrustum(Ce),E(p,w,xe,W,he,this.type)}B.isPointLightShadow!==!0&&this.type===Eo&&M(B,w),B.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(S,F,z)};function M(A,p){let w=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new oi(s.x,s.y,{format:Js,type:Fi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(p,null,w,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(p,null,w,f,_,null)}function R(A,p,w,S){let F=null,z=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)F=z;else if(F=w.isPointLight===!0?c:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=F.uuid,H=p.uuid,D=l[O];D===void 0&&(D={},l[O]=D);let X=D[H];X===void 0&&(X=F.clone(),D[H]=X,p.addEventListener("dispose",I)),F=X}if(F.visible=p.visible,F.wireframe=p.wireframe,S===Eo?F.side=p.shadowSide!==null?p.shadowSide:p.side:F.side=p.shadowSide!==null?p.shadowSide:h[p.side],F.alphaMap=p.alphaMap,F.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,F.map=p.map,F.clipShadows=p.clipShadows,F.clippingPlanes=p.clippingPlanes,F.clipIntersection=p.clipIntersection,F.displacementMap=p.displacementMap,F.displacementScale=p.displacementScale,F.displacementBias=p.displacementBias,F.wireframeLinewidth=p.wireframeLinewidth,F.linewidth=p.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let O=i.properties.get(F);O.light=w}return F}function E(A,p,w,S,F,z){if(A.visible===!1)return;if(A.layers.test(F)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&z===Eo)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let D=e.update(A),X=A.material;if(Array.isArray(X)){let W=D.groups;for(let B=0,$=W.length;B<$;B++){let Y=W[B],Q=X[Y.materialIndex];if(Q&&Q.visible){let he=R(A,Q,S,z);A.onBeforeShadow(i,A,p,w,D,he,Y),i.renderBufferDirect(w,null,D,he,A,Y),A.onAfterShadow(i,A,p,w,D,he,Y)}}}else if(X.visible){let W=R(A,X,S,z);A.onBeforeShadow(i,A,p,w,D,W,null),i.renderBufferDirect(w,null,D,W,A,null),A.onAfterShadow(i,A,p,w,D,W,null)}}let H=A.children;for(let D=0,X=H.length;D<X;D++)E(H[D],p,w,S,F,z)}function I(A){A.target.removeEventListener("dispose",I);for(let w in l){let S=l[w],F=A.target.uuid;F in S&&(S[F].dispose(),delete S[F])}}}function WM(i,e){function t(){let N=!1,se=new zt,j=null,Se=new zt(0,0,0,0);return{setMask:function(Me){j!==Me&&!N&&(i.colorMask(Me,Me,Me,Me),j=Me)},setLocked:function(Me){N=Me},setClear:function(Me,Ae,ke,rt,we){we===!0&&(Me*=rt,Ae*=rt,ke*=rt),se.set(Me,Ae,ke,rt),Se.equals(se)===!1&&(i.clearColor(Me,Ae,ke,rt),Se.copy(se))},reset:function(){N=!1,j=null,Se.set(-1,0,0,0)}}}function n(){let N=!1,se=!1,j=null,Se=null,Me=null;return{setReversed:function(Ae){if(se!==Ae){let ke=e.get("EXT_clip_control");Ae?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),se=Ae;let rt=Me;Me=null,this.setClear(rt)}},getReversed:function(){return se},setTest:function(Ae){Ae?oe(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Ae){j!==Ae&&!N&&(i.depthMask(Ae),j=Ae)},setFunc:function(Ae){if(se&&(Ae=cm[Ae]),Se!==Ae){switch(Ae){case qc:i.depthFunc(i.NEVER);break;case Yc:i.depthFunc(i.ALWAYS);break;case Zc:i.depthFunc(i.LESS);break;case lo:i.depthFunc(i.LEQUAL);break;case Kc:i.depthFunc(i.EQUAL);break;case Jc:i.depthFunc(i.GEQUAL);break;case jc:i.depthFunc(i.GREATER);break;case $c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Ae}},setLocked:function(Ae){N=Ae},setClear:function(Ae){Me!==Ae&&(Me=Ae,se&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){N=!1,j=null,Se=null,Me=null,se=!1}}}function s(){let N=!1,se=null,j=null,Se=null,Me=null,Ae=null,ke=null,rt=null,we=null;return{setTest:function(qe){N||(qe?oe(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(qe){se!==qe&&!N&&(i.stencilMask(qe),se=qe)},setFunc:function(qe,ut,De){(j!==qe||Se!==ut||Me!==De)&&(i.stencilFunc(qe,ut,De),j=qe,Se=ut,Me=De)},setOp:function(qe,ut,De){(Ae!==qe||ke!==ut||rt!==De)&&(i.stencilOp(qe,ut,De),Ae=qe,ke=ut,rt=De)},setLocked:function(qe){N=qe},setClear:function(qe){we!==qe&&(i.clearStencil(qe),we=qe)},reset:function(){N=!1,se=null,j=null,Se=null,Me=null,Ae=null,ke=null,rt=null,we=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],_=null,g=!1,x=null,M=null,R=null,E=null,I=null,A=null,p=null,w=new He(0,0,0),S=0,F=!1,z=null,O=null,H=null,D=null,X=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=$>=2);let Q=null,he={},Ce=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),Z=new zt().fromArray(Ce),de=new zt().fromArray(xe);function fe(N,se,j,Se){let Me=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(N,Ae),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<j;ke++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(se+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Ae}let ee={};ee[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(lo),tt(!1),ne(Th),oe(i.CULL_FACE),Ne(Tr);function oe(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function ue(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function _e(N,se){return d[N]!==se?(i.bindFramebuffer(N,se),d[N]=se,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=se),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Pe(N,se){let j=m,Se=!1;if(N){j=f.get(se),j===void 0&&(j=[],f.set(se,j));let Me=N.textures;if(j.length!==Me.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,ke=Me.length;Ae<ke;Ae++)j[Ae]=i.COLOR_ATTACHMENT0+Ae;j.length=Me.length,Se=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,Se=!0);Se&&i.drawBuffers(j)}function $e(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let Xe={[Ar]:i.FUNC_ADD,[Rp]:i.FUNC_SUBTRACT,[Cp]:i.FUNC_REVERSE_SUBTRACT};Xe[Ip]=i.MIN,Xe[Pp]=i.MAX;let Ie={[Lp]:i.ZERO,[Dp]:i.ONE,[Np]:i.SRC_COLOR,[Ch]:i.SRC_ALPHA,[zp]:i.SRC_ALPHA_SATURATE,[Bp]:i.DST_COLOR,[Fp]:i.DST_ALPHA,[Up]:i.ONE_MINUS_SRC_COLOR,[Ih]:i.ONE_MINUS_SRC_ALPHA,[Hp]:i.ONE_MINUS_DST_COLOR,[Op]:i.ONE_MINUS_DST_ALPHA,[Vp]:i.CONSTANT_COLOR,[kp]:i.ONE_MINUS_CONSTANT_COLOR,[Gp]:i.CONSTANT_ALPHA,[Wp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(N,se,j,Se,Me,Ae,ke,rt,we,qe){if(N===Tr){g===!0&&(ue(i.BLEND),g=!1);return}if(g===!1&&(oe(i.BLEND),g=!0),N!==Ap){if(N!==x||qe!==F){if((M!==Ar||I!==Ar)&&(i.blendEquation(i.FUNC_ADD),M=Ar,I=Ar),qe)switch(N){case bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",N);break}else switch(N){case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",N);break}R=null,E=null,A=null,p=null,w.set(0,0,0),S=0,x=N,F=qe}return}Me=Me||se,Ae=Ae||j,ke=ke||Se,(se!==M||Me!==I)&&(i.blendEquationSeparate(Xe[se],Xe[Me]),M=se,I=Me),(j!==R||Se!==E||Ae!==A||ke!==p)&&(i.blendFuncSeparate(Ie[j],Ie[Se],Ie[Ae],Ie[ke]),R=j,E=Se,A=Ae,p=ke),(rt.equals(w)===!1||we!==S)&&(i.blendColor(rt.r,rt.g,rt.b,we),w.copy(rt),S=we),x=N,F=!1}function Fe(N,se){N.side===tn?ue(i.CULL_FACE):oe(i.CULL_FACE);let j=N.side===Mn;se&&(j=!j),tt(j),N.blending===bo&&N.transparent===!1?Ne(Tr):Ne(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Se=N.stencilWrite;a.setTest(Se),Se&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(N){z!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),z=N)}function ne(N){N!==bp?(oe(i.CULL_FACE),N!==O&&(N===Th?i.cullFace(i.BACK):N===wp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),O=N}function ft(N){N!==H&&(B&&i.lineWidth(N),H=N)}function lt(N,se,j){N?(oe(i.POLYGON_OFFSET_FILL),(D!==se||X!==j)&&(D=se,X=j,o.getReversed()&&(se=-se,j=-j),i.polygonOffset(se,j))):ue(i.POLYGON_OFFSET_FILL)}function Ft(N){N?oe(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function Rt(N){N===void 0&&(N=i.TEXTURE0+W-1),Q!==N&&(i.activeTexture(N),Q=N)}function Ot(N,se,j){j===void 0&&(Q===null?j=i.TEXTURE0+W-1:j=Q);let Se=he[j];Se===void 0&&(Se={type:void 0,texture:void 0},he[j]=Se),(Se.type!==N||Se.texture!==se)&&(Q!==j&&(i.activeTexture(j),Q=j),i.bindTexture(N,se||ee[N]),Se.type=N,Se.texture=se)}function V(){let N=he[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function Et(){try{i.texSubImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function Re(){try{i.texSubImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function nt(){try{i.texStorage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function P(){try{i.texStorage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function b(){try{i.texImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function K(){try{i.texImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function ye(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function le(N,se){h[N]!==se&&(i.pixelStorei(N,se),h[N]=se)}function Ee(N){Z.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function ie(N){de.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function q(N,se){let j=l.get(se);j===void 0&&(j=new WeakMap,l.set(se,j));let Se=j.get(N);Se===void 0&&(Se=i.getUniformBlockIndex(se,N.name),i.uniformBlockBinding(se,Se,Se),j.set(N,Se))}function J(N,se,j){let Me=l.get(se).get(N);c[Me]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,j),c[Me]=j)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,he={},d={},c={},f=new WeakMap,m=[],_=null,g=!1,x=null,M=null,R=null,E=null,I=null,A=null,p=null,w=new He(0,0,0),S=0,F=!1,z=null,O=null,H=null,D=null,X=null,Z.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:ue,bindFramebuffer:_e,drawBuffers:Pe,useProgram:$e,setBlending:Ne,setMaterial:Fe,setFlipSided:tt,setCullFace:ne,setLineWidth:ft,setPolygonOffset:lt,setScissorTest:Ft,activeTexture:Rt,bindTexture:Ot,unbindTexture:V,compressedTexImage2D:mt,compressedTexImage3D:Lt,texImage2D:b,texImage3D:K,pixelStorei:le,getParameter:ye,updateUBOMapping:q,uniformBlockBinding:J,texStorage2D:nt,texStorage3D:P,texSubImage2D:Et,texSubImage3D:Re,compressedTexSubImage2D:Jt,compressedTexSubImage3D:Ze,scissor:Ee,viewport:ie,reset:me}}function XM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,b){return g?new OffscreenCanvas(P,b):fo("canvas")}function M(P,b,K){let ye=1,le=nt(P);if((le.width>K||le.height>K)&&(ye=K/Math.max(le.width,le.height)),ye<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ee=Math.floor(ye*le.width),ie=Math.floor(ye*le.height);d===void 0&&(d=x(Ee,ie));let q=b?x(Ee,ie):d;return q.width=Ee,q.height=ie,q.getContext("2d").drawImage(P,0,0,Ee,ie),je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Ee+"x"+ie+")."),q}else return"data"in P&&je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function R(P){return P.generateMipmaps}function E(P){i.generateMipmap(P)}function I(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(P,b,K,ye,le,Ee=!1){if(P!==null){if(i[P]!==void 0)return i[P];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ie;ye&&(ie=e.get("EXT_texture_norm16"),ie||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=b;if(b===i.RED&&(K===i.FLOAT&&(q=i.R32F),K===i.HALF_FLOAT&&(q=i.R16F),K===i.UNSIGNED_BYTE&&(q=i.R8),K===i.UNSIGNED_SHORT&&ie&&(q=ie.R16_EXT),K===i.SHORT&&ie&&(q=ie.R16_SNORM_EXT)),b===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(q=i.R8UI),K===i.UNSIGNED_SHORT&&(q=i.R16UI),K===i.UNSIGNED_INT&&(q=i.R32UI),K===i.BYTE&&(q=i.R8I),K===i.SHORT&&(q=i.R16I),K===i.INT&&(q=i.R32I)),b===i.RG&&(K===i.FLOAT&&(q=i.RG32F),K===i.HALF_FLOAT&&(q=i.RG16F),K===i.UNSIGNED_BYTE&&(q=i.RG8),K===i.UNSIGNED_SHORT&&ie&&(q=ie.RG16_EXT),K===i.SHORT&&ie&&(q=ie.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(q=i.RG8UI),K===i.UNSIGNED_SHORT&&(q=i.RG16UI),K===i.UNSIGNED_INT&&(q=i.RG32UI),K===i.BYTE&&(q=i.RG8I),K===i.SHORT&&(q=i.RG16I),K===i.INT&&(q=i.RG32I)),b===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(q=i.RGB8UI),K===i.UNSIGNED_SHORT&&(q=i.RGB16UI),K===i.UNSIGNED_INT&&(q=i.RGB32UI),K===i.BYTE&&(q=i.RGB8I),K===i.SHORT&&(q=i.RGB16I),K===i.INT&&(q=i.RGB32I)),b===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),K===i.UNSIGNED_INT&&(q=i.RGBA32UI),K===i.BYTE&&(q=i.RGBA8I),K===i.SHORT&&(q=i.RGBA16I),K===i.INT&&(q=i.RGBA32I)),b===i.RGB&&(K===i.UNSIGNED_SHORT&&ie&&(q=ie.RGB16_EXT),K===i.SHORT&&ie&&(q=ie.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),b===i.RGBA){let J=Ee?la:Mt.getTransfer(le);K===i.FLOAT&&(q=i.RGBA32F),K===i.HALF_FLOAT&&(q=i.RGBA16F),K===i.UNSIGNED_BYTE&&(q=J===Ht?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&ie&&(q=ie.RGBA16_EXT),K===i.SHORT&&ie&&(q=ie.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function p(P,b){let K;return P?b===null||b===Ui||b===Ir?K=i.DEPTH24_STENCIL8:b===ai?K=i.DEPTH32F_STENCIL8:b===Ao&&(K=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ui||b===Ir?K=i.DEPTH_COMPONENT24:b===ai?K=i.DEPTH_COMPONENT32F:b===Ao&&(K=i.DEPTH_COMPONENT16),K}function w(P,b){return R(P)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function S(P){let b=new WeakRef(P);n.get(P).__ref=b,m.add(b),_.register(P,b,b)}function F(P){let b=n.get(P).__ref;b!==void 0&&(m.delete(b),_.unregister(b))}function z(P){H(P.target)}function O(P){D(P.target)}function H(P){P.removeEventListener("dispose",z),F(P),W(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function D(P){P.removeEventListener("dispose",O),F(P),$(P)}function X(){for(let P of m){let b=P.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):H(b))}m.clear(),h.clear()}function W(P){let b=n.get(P);if(b.__webglInit===void 0)return;let K=P.source,ye=f.get(K);if(ye){let le=ye[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&B(P),Object.keys(ye).length===0&&f.delete(K)}n.remove(P)}function B(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let K=P.source,ye=f.get(K);delete ye[b.__cacheKey],o.memory.textures--}function $(P){let b=n.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();let K=P.depthTexture;if(K&&K.renderTarget===P&&H(K),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let Ee=0;Ee<b.__webglFramebuffer[le].length;Ee++)i.deleteFramebuffer(b.__webglFramebuffer[le][Ee]);else i.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)i.deleteFramebuffer(b.__webglFramebuffer[le]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ye=P.textures;for(let le=0,Ee=ye.length;le<Ee;le++){let ie=n.get(ye[le]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(ye[le])}n.remove(P)}let Y=0;function Q(){Y=0}function he(){return Y}function Ce(P){Y=P}function xe(){let P=Y;return P>=s.maxTextures&&je("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,P}function Z(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function de(P,b){let K=n.get(P);if(P.isVideoTexture&&Jt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let ye=P.image;if(ye===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(K,P,b);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+b)}function fe(P,b){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){Fe(K,P,b);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+b)}function ee(P,b){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){Fe(K,P,b);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+b)}function oe(P,b){let K=n.get(P);if(P.version>0&&K.__version!==P.version){tt(K,P,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+b)}let ue={[Wi]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},_e={[dn]:i.NEAREST,[vl]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Pe={[em]:i.NEVER,[Yh]:i.ALWAYS,[tm]:i.LESS,[Xh]:i.LEQUAL,[nm]:i.EQUAL,[qh]:i.GEQUAL,[im]:i.GREATER,[sm]:i.NOTEQUAL};function $e(P,b){if(b.type===ai&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===To||b.magFilter===Cr||b.magFilter===gi||b.minFilter===_n||b.minFilter===To||b.minFilter===Cr||b.minFilter===gi)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ue[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ue[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ue[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,_e[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,_e[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dn||b.minFilter!==Cr&&b.minFilter!==gi||b.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Xe(P,b){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",z),S(b));let ye=b.source,le=f.get(ye);le===void 0&&(le={},f.set(ye,le));let Ee=Z(b);if(Ee!==P.__cacheKey){le[Ee]===void 0&&(le[Ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),le[Ee].usedTimes++;let ie=le[P.__cacheKey];ie!==void 0&&(le[P.__cacheKey].usedTimes--,ie.usedTimes===0&&B(b)),P.__cacheKey=Ee,P.__webglTexture=le[Ee].texture}return K}function Ie(P,b,K){return Math.floor(Math.floor(P/K)/b)}function Ne(P,b,K,ye){let Ee=P.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,K,ye,b.data);else{Ee.sort((N,se)=>N.start-se.start);let ie=0;for(let N=1;N<Ee.length;N++){let se=Ee[ie],j=Ee[N],Se=se.start+se.count,Me=Ie(j.start,b.width,4),Ae=Ie(se.start,b.width,4);j.start<=Se+1&&Me===Ae&&Ie(j.start+j.count-1,b.width,4)===Me?se.count=Math.max(se.count,j.start+j.count-se.start):(++ie,Ee[ie]=j)}Ee.length=ie+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let N=0,se=Ee.length;N<se;N++){let j=Ee[N],Se=Math.floor(j.start/4),Me=Math.ceil(j.count/4),Ae=Se%b.width,ke=Math.floor(Se/b.width),rt=Me,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,Ae,ke,rt,we,K,ye,b.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function Fe(P,b,K){let ye=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ye=i.TEXTURE_3D);let le=Xe(P,b),Ee=b.source;t.bindTexture(ye,P.__webglTexture,i.TEXTURE0+K);let ie=n.get(Ee);if(Ee.version!==ie.__version||le===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let we=Mt.getPrimaries(Mt.workingColorSpace),qe=b.colorSpace===Ps?null:Mt.getPrimaries(b.colorSpace),ut=b.colorSpace===Ps||we===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let J=M(b.image,!1,s.maxTextureSize);J=Ze(b,J);let me=r.convert(b.format,b.colorSpace),N=r.convert(b.type),se=A(b.internalFormat,me,N,b.normalized,b.colorSpace,b.isVideoTexture);$e(ye,b);let j,Se=b.mipmaps,Me=b.isVideoTexture!==!0,Ae=ie.__version===void 0||le===!0,ke=Ee.dataReady,rt=w(b,J);if(b.isDepthTexture)se=p(b.format===Is,b.type),Ae&&(Me?t.texStorage2D(i.TEXTURE_2D,1,se,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,se,J.width,J.height,0,me,N,null));else if(b.isDataTexture)if(Se.length>0){Me&&Ae&&t.texStorage2D(i.TEXTURE_2D,rt,se,Se[0].width,Se[0].height);for(let we=0,qe=Se.length;we<qe;we++)j=Se[we],Me?ke&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,j.width,j.height,me,N,j.data):t.texImage2D(i.TEXTURE_2D,we,se,j.width,j.height,0,me,N,j.data);b.generateMipmaps=!1}else Me?(Ae&&t.texStorage2D(i.TEXTURE_2D,rt,se,J.width,J.height),ke&&Ne(b,J,me,N)):t.texImage2D(i.TEXTURE_2D,0,se,J.width,J.height,0,me,N,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Me&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,se,Se[0].width,Se[0].height,J.depth);for(let we=0,qe=Se.length;we<qe;we++)if(j=Se[we],b.format!==xi)if(me!==null)if(Me){if(ke)if(b.layerUpdates.size>0){let ut=id(j.width,j.height,b.format,b.type);for(let De of b.layerUpdates){let At=j.data.subarray(De*ut/j.data.BYTES_PER_ELEMENT,(De+1)*ut/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,De,j.width,j.height,1,me,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,j.width,j.height,J.depth,me,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,se,j.width,j.height,J.depth,0,j.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,j.width,j.height,J.depth,me,N,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,se,j.width,j.height,J.depth,0,me,N,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Me&&Ae&&t.texStorage2D(i.TEXTURE_2D,rt,se,Se[0].width,Se[0].height);for(let we=0,qe=Se.length;we<qe;we++)j=Se[we],b.format!==xi?me!==null?Me?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,j.width,j.height,me,j.data):t.compressedTexImage2D(i.TEXTURE_2D,we,se,j.width,j.height,0,j.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?ke&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,j.width,j.height,me,N,j.data):t.texImage2D(i.TEXTURE_2D,we,se,j.width,j.height,0,me,N,j.data)}else if(b.isDataArrayTexture)if(Me){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,se,J.width,J.height,J.depth),ke)if(b.layerUpdates.size>0){let we=id(J.width,J.height,b.format,b.type);for(let qe of b.layerUpdates){let ut=J.data.subarray(qe*we/J.data.BYTES_PER_ELEMENT,(qe+1)*we/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,J.width,J.height,1,me,N,ut)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,me,N,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,J.width,J.height,J.depth,0,me,N,J.data);else if(b.isData3DTexture)Me?(Ae&&t.texStorage3D(i.TEXTURE_3D,rt,se,J.width,J.height,J.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,me,N,J.data)):t.texImage3D(i.TEXTURE_3D,0,se,J.width,J.height,J.depth,0,me,N,J.data);else if(b.isFramebufferTexture){if(Ae)if(Me)t.texStorage2D(i.TEXTURE_2D,rt,se,J.width,J.height);else{let we=J.width,qe=J.height;for(let ut=0;ut<rt;ut++)t.texImage2D(i.TEXTURE_2D,ut,se,we,qe,0,me,N,null),we>>=1,qe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let we=i.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),J.parentNode!==we){we.appendChild(J),h.add(b),we.onpaint=qe=>{let ut=qe.changedElements;for(let De of h)ut.includes(De.image)&&(De.needsUpdate=!0)},we.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let ut=i.RGBA,De=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,De,At,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Me&&Ae){let we=nt(Se[0]);t.texStorage2D(i.TEXTURE_2D,rt,se,we.width,we.height)}for(let we=0,qe=Se.length;we<qe;we++)j=Se[we],Me?ke&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,me,N,j):t.texImage2D(i.TEXTURE_2D,we,se,me,N,j);b.generateMipmaps=!1}else if(Me){if(Ae){let we=nt(J);t.texStorage2D(i.TEXTURE_2D,rt,se,we.width,we.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,N,J)}else t.texImage2D(i.TEXTURE_2D,0,se,me,N,J);R(b)&&b.mipmapsAutoUpdate===!0&&E(ye),ie.__version=Ee.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function tt(P,b,K){if(b.image.length!==6)return;let ye=Xe(P,b),le=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);let Ee=n.get(le);if(le.version!==Ee.__version||ye===!0){t.activeTexture(i.TEXTURE0+K);let ie=Mt.getPrimaries(Mt.workingColorSpace),q=b.colorSpace===Ps?null:Mt.getPrimaries(b.colorSpace),J=b.colorSpace===Ps||ie===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let me=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,se=[];for(let De=0;De<6;De++)!me&&!N?se[De]=M(b.image[De],!0,s.maxCubemapSize):se[De]=N?b.image[De].image:b.image[De],se[De]=Ze(b,se[De]);let j=se[0],Se=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),Ae=A(b.internalFormat,Se,Me,b.normalized,b.colorSpace),ke=b.isVideoTexture!==!0,rt=Ee.__version===void 0||ye===!0,we=le.dataReady,qe=w(b,j);$e(i.TEXTURE_CUBE_MAP,b);let ut;if(b.isDepthTexture){if(Ae=p(b.format===Is,b.type),rt)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,j.width,j.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,j.width,j.height,0,Se,Me,null)}else if(me){ke&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Ae,j.width,j.height);for(let De=0;De<6;De++){ut=se[De].mipmaps;for(let At=0;At<ut.length;At++){let nn=ut[At];b.format!==xi?Se!==null?ke?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At,0,0,nn.width,nn.height,Se,nn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At,Ae,nn.width,nn.height,0,nn.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At,0,0,nn.width,nn.height,Se,Me,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At,Ae,nn.width,nn.height,0,Se,Me,nn.data)}}}else{if(ut=b.mipmaps,ke&&rt){ut.length>0&&qe++;let De=nt(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Ae,De.width,De.height)}for(let De=0;De<6;De++)if(N){ke?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,se[De].width,se[De].height,Se,Me,se[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,se[De].width,se[De].height,0,Se,Me,se[De].data);for(let At=0;At<ut.length;At++){let Jn=ut[At].image[De].image;ke?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At+1,0,0,Jn.width,Jn.height,Se,Me,Jn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At+1,Ae,Jn.width,Jn.height,0,Se,Me,Jn.data)}}else{ke?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Se,Me,se[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,Se,Me,se[De]);for(let At=0;At<ut.length;At++){let nn=ut[At];ke?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At+1,0,0,Se,Me,nn.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At+1,Ae,Se,Me,nn.image[De])}}}R(b)&&b.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Ee.__version=le.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ne(P,b,K,ye,le,Ee){let ie=r.convert(K.format,K.colorSpace),q=r.convert(K.type),J=A(K.internalFormat,ie,q,K.normalized,K.colorSpace),me=n.get(b),N=n.get(K);if(N.__renderTarget=b,!me.__hasExternalTextures){let se=Math.max(1,b.width>>Ee),j=Math.max(1,b.height>>Ee);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Ee,J,se,j,b.depth,0,ie,q,null):t.texImage2D(le,Ee,J,se,j,0,ie,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Re(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,le,N.__webglTexture,0,Et(b)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,le,N.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(P,b,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){let ye=b.depthTexture,le=ye&&ye.isDepthTexture?ye.type:null,Ee=p(b.stencilBuffer,le),ie=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(b),Ee,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(b),Ee,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,P)}else{let ye=b.textures;for(let le=0;le<ye.length;le++){let Ee=ye[le],ie=r.convert(Ee.format,Ee.colorSpace),q=r.convert(Ee.type),J=A(Ee.internalFormat,ie,q,Ee.normalized,Ee.colorSpace);Re(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(b),J,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(b),J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(P,b,K){let ye=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(b.depthTexture);le.__renderTarget=b;let Ee=ye?b.depthTexture.image[0]:b.depthTexture.image;(!le.__webglTexture||Ee.width!==b.width||Ee.height!==b.height)&&(Ee.width=b.width,Ee.height=b.height,b.depthTexture.needsUpdate=!0),ye?oe(b.depthTexture,0):de(b.depthTexture,0);let ie=le.__webglTexture,q=Et(b),J=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,me=b.depthTexture.format===Is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===vs)Re(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,J,ie,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,me,J,ie,0);else if(b.depthTexture.format===Is)Re(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,J,ie,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,me,J,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(P){let b=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let ye=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ye){let le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ye.removeEventListener("dispose",le)};ye.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=ye}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(K)for(let ye=0;ye<6;ye++)lt(b.__webglFramebuffer[ye],P,ye);else P.texture.mipmaps.length>0?lt(b.__webglFramebuffer[0],P,0):lt(b.__webglFramebuffer,P,0);else if(K){b.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ye]),b.__webglDepthbuffer[ye]===void 0)b.__webglDepthbuffer[ye]=i.createRenderbuffer(),ft(b.__webglDepthbuffer[ye],P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=b.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Ee)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ft(b.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(P,b,K){let ye=n.get(P);b!==void 0&&ne(ye.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ft(P)}function Ot(P){let b=P.texture,K=n.get(P),ye=n.get(b);P.addEventListener("dispose",O),S(P);let le=P.textures,Ee=P.isWebGLCubeRenderTarget===!0,ie=le.length>1;if(ie||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=b.version,o.memory.textures++),Ee){K.__webglFramebuffer=[];for(let q=0;q<6;q++)if(b.mipmaps.length>0){K.__webglFramebuffer[q]=[];for(let J=0;J<b.mipmaps.length;J++)K.__webglFramebuffer[q][J]=i.createFramebuffer()}else K.__webglFramebuffer[q]=i.createFramebuffer()}else{if(b.mipmaps.length>0){K.__webglFramebuffer=[];for(let q=0;q<b.mipmaps.length;q++)K.__webglFramebuffer[q]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(ie)for(let q=0,J=le.length;q<J;q++){let me=n.get(le[q]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Re(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let q=0;q<le.length;q++){let J=le[q];K.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[q]);let me=r.convert(J.format,J.colorSpace),N=r.convert(J.type),se=A(J.internalFormat,me,N,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),j=Et(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,se,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,K.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),$e(i.TEXTURE_CUBE_MAP,b);for(let q=0;q<6;q++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)ne(K.__webglFramebuffer[q][J],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else ne(K.__webglFramebuffer[q],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);R(b)?E(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let q=0,J=le.length;q<J;q++){let me=le[q],N=n.get(me),se=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,N.__webglTexture),$e(se,me),ne(K.__webglFramebuffer,P,me,i.COLOR_ATTACHMENT0+q,se,0),R(me)&&E(se)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,ye.__webglTexture),$e(q,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)ne(K.__webglFramebuffer[J],P,b,i.COLOR_ATTACHMENT0,q,J);else ne(K.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,q,0);R(b)?E(q):b.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ft(P)}function V(P){let b=P.textures;for(let K=0,ye=b.length;K<ye;K++){let le=b[K];if(R(le)&&le.mipmapsAutoUpdate===!0){let Ee=I(P),ie=n.get(le).__webglTexture;t.bindTexture(Ee,ie),E(Ee),t.unbindTexture()}}}let mt=[];function Lt(P){if(P.samples>0){if(Re(P)===!1){let b=P.textures,K=P.width,ye=P.height,le=i.COLOR_BUFFER_BIT,Ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(P),q=b.length>1;if(q)for(let me=0;me<b.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let me=0;me<b.length;me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[me]);let N=n.get(b[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,K,ye,0,0,K,ye,le,i.NEAREST),c===!0&&(mt.length=0,mt.push(i.COLOR_ATTACHMENT0+me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&mt.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let me=0;me<b.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ie.__webglColorRenderbuffer[me]);let N=n.get(b[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Et(P){return Math.min(s.maxSamples,P.samples)}function Re(P){let b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Jt(P){let b=o.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function Ze(P,b){let K=P.colorSpace,ye=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==qn&&K!==Ps&&(Mt.getTransfer(K)===Ht?(ye!==xi||le!==ei)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",K)),b}function nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=xe,this.resetTextureUnits=Q,this.getTextureUnits=he,this.setTextureUnits=Ce,this.setTexture2D=de,this.setTexture2DArray=fe,this.setTexture3D=ee,this.setTextureCube=oe,this.rebindTextures=Rt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Re,this.dispose=X}function qM(i,e){function t(n,s=Ps){let r,o=Mt.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===Hh)return i.SHORT;if(n===Ao)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Fi)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===xi)return i.RGBA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===Js)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===La||n===Da||n===Na||n===Ua)if(o===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Cl||n===Il||n===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Fa||n===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return o===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ul)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fa)return r.COMPRESSED_RG11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===Hl||n===zl||n===Vl||n===kl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===Jl||n===jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Ql||n===eu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return o===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tu||n===nu||n===Oa||n===iu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===iu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var YM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZM=`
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

}`,dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qi({vertexShader:YM,fragmentShader:ZM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pe(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fd=class extends Ii{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new dd,x={},M=t.getContextAttributes(),R=null,E=null,I=[],A=[],p=new Ye,w=null,S=null,F=new xn;F.viewport=new zt;let z=new xn;z.viewport=new zt;let O=[F,z],H=new pl,D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let de=I[Z];return de===void 0&&(de=new xo,I[Z]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Z){let de=I[Z];return de===void 0&&(de=new xo,I[Z]=de),de.getGripSpace()},this.getHand=function(Z){let de=I[Z];return de===void 0&&(de=new xo,I[Z]=de),de.getHandSpace()};function W(Z){let de=A.indexOf(Z.inputSource);if(de===-1)return;let fe=I[de];fe!==void 0&&(fe.update(Z.inputSource,Z.frame,l||o),fe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<I.length;Z++){let de=A[Z];de!==null&&(A[Z]=null,I[Z].disconnect(de))}D=null,X=null,g.reset();for(let Z in x)delete x[Z];if(e.setRenderTarget(R),f=null,d=null,h=null,s=null,E=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(p.width,p.height,!1),S!==null){let Z=S.camera;Z.fov=S.fov,Z.zoom=S.zoom,Z.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ee=null,oe=null;M.depth&&(oe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=M.stencil?Is:vs,ee=M.stencil?Ir:Ui);let ue={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new oi(d.textureWidth,d.textureHeight,{format:xi,type:ei,depthTexture:new Es(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new oi(f.framebufferWidth,f.framebufferHeight,{format:xi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Z){for(let de=0;de<Z.removed.length;de++){let fe=Z.removed[de],ee=A.indexOf(fe);ee>=0&&(A[ee]=null,I[ee].disconnect(fe))}for(let de=0;de<Z.added.length;de++){let fe=Z.added[de],ee=A.indexOf(fe);if(ee===-1){for(let ue=0;ue<I.length;ue++)if(ue>=A.length){A.push(fe),ee=ue;break}else if(A[ue]===null){A[ue]=fe,ee=ue;break}if(ee===-1)break}let oe=I[ee];oe&&oe.connect(fe)}}function Y(Z,de){de===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(de.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let de=Z.near,fe=Z.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),H.near=z.near=F.near=de,H.far=z.far=F.far=fe,(D!==H.near||X!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,X=H.far),H.layers.mask=Z.layers.mask|6,F.layers.mask=H.layers.mask&-5,z.layers.mask=H.layers.mask&-3;let ee=Z.parent,oe=H.cameras;Y(H,ee);for(let ue=0;ue<oe.length;ue++)Y(oe[ue],ee);H.projectionMatrix.copy(F.projectionMatrix),H.projectionMatrixInverse.copy(F.projectionMatrixInverse),S===null&&Z.isPerspectiveCamera&&(S={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,H,ee)};function Q(Z,de,fe){fe===null?Z.matrix.copy(de.matrixWorld):(Z.matrix.copy(fe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(de.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(de.projectionMatrix),Z.projectionMatrixInverse.copy(de.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=gr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(Z){return x[Z]};let he=null;function Ce(Z,de){if(u=de.getViewerPose(l||o),m=de,u!==null){let fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let ee=!1;fe.length!==H.cameras.length&&(H.cameras.length=0,ee=!0);for(let Pe=0;Pe<fe.length;Pe++){let $e=fe[Pe],Xe=null;if(f!==null)Xe=f.getViewport($e);else{let Ne=h.getViewSubImage(d,$e);Xe=Ne.viewport,Pe===0&&(e.setRenderTargetTextures(E,Ne.colorTexture,Ne.depthStencilTexture),e.setRenderTarget(E))}let Ie=O[Pe];Ie===void 0&&(Ie=new xn,Ie.layers.enable(Pe),Ie.viewport=new zt,O[Pe]=Ie),Ie.matrix.fromArray($e.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray($e.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Pe===0&&(H.matrix.copy(Ie.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ee===!0&&H.cameras.push(Ie)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Pe=h.getDepthInformation(fe[0]);Pe&&Pe.isValid&&Pe.texture&&g.init(Pe,s.renderState)}if(oe&&oe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Pe=0;Pe<fe.length;Pe++){let $e=fe[Pe].camera;if($e){let Xe=x[$e];Xe||(Xe=new va,x[$e]=Xe);let Ie=h.getCameraImage($e);Xe.sourceTexture=Ie}}}}for(let fe=0;fe<I.length;fe++){let ee=A[fe],oe=I[fe];ee!==null&&oe!==void 0&&oe.update(ee,de,l||o)}he&&he(Z,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),m=null}let xe=new Um;xe.setAnimationLoop(Ce),this.setAnimationLoop=function(Z){he=Z},this.dispose=function(){}}},KM=new it,Xm=new dt;Xm.set(-1,0,0,0,1,0,0,0,1);function JM(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,ed(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,M,R,E){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,E)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?c(g,x,M,R):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Mn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Mn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let M=e.get(x),R=M.envMap,E=M.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(KM.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xm),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,M,R){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*M,g.scale.value=R*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,M){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Mn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let M=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jM(i,e,t,n){let s={},r={};function o(M,R){let E=R.program;n.uniformBlockBinding(M,E,s[M.id])}function a(M,R){let E=s[M.id];E===void 0&&(m(M),E=c(M),s[M.id]=E,M.addEventListener("dispose",g));let I=R.program;n.updateUBOMapping(M,I);let A=e.render.frame;r[M.id]!==A&&(l(M),r[M.id]=A)}function c(M){let R=i.createBuffer(),E=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,E,I),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(M){let R=s[M.id],E=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let A=0,p=E.length;A<p;A++){let w=E[A];if(Array.isArray(w))for(let S=0,F=w.length;S<F;S++)u(w[S],A,S,I);else u(w,A,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,R,E,I){if(d(M,R,E,I)===!0){let A=M.__offset,p=M.value;if(Array.isArray(p)){let w=0;for(let S=0;S<p.length;S++){let F=p[S],z=_(F,!0);h(F,M.__data,w),w+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,M.__data)}}function h(M,R,E){typeof M=="number"||typeof M=="boolean"?R[E]=M:M.isMatrix3?(R[E]=M.elements[0],R[E+1]=M.elements[1],R[E+2]=M.elements[2],R[E+3]=0,R[E+4]=M.elements[3],R[E+5]=M.elements[4],R[E+6]=M.elements[5],R[E+7]=0,R[E+8]=M.elements[6],R[E+9]=M.elements[7],R[E+10]=M.elements[8],R[E+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-E),E):M.toArray(R,E)}function d(M,R,E,I){let A=M.value,p=R+"_"+E;if(Array.isArray(A)){I[p]===void 0&&(I[p]=[]);let w=I[p],S=!1;for(let F=0;F<A.length;F++)f(A[F],w,F)===!0&&(S=!0);return S}return f(A,I,p)}function f(M,R,E){if(R[E]===void 0)return typeof M=="number"||typeof M=="boolean"?R[E]=M:ArrayBuffer.isView(M)?R[E]=M.slice():R[E]=M.clone(),!0;{let I=R[E];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return R[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function m(M){let R=M.uniforms,E=0,I=16;for(let p=0,w=R.length;p<w;p++){let S=Array.isArray(R[p])?R[p]:[R[p]];for(let F=0,z=S.length;F<z;F++){let O=S[F],H=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(R[p])||Array.isArray(O.value),X=E;for(let B=0,$=H.length;B<$;B++){let Y=H[B],Q=_(Y,D),he=E%I,Ce=he%Q.boundary,xe=he+Ce;E+=Ce,xe!==0&&I-xe<Q.storage&&(E+=I-xe),B===0&&(X=E),E+=Q.storage}let W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((E-X)/Float32Array.BYTES_PER_ELEMENT),O.__offset=X}}let A=E%I;return A>0&&(E+=I-A),M.__size=E,M.__cache={},this}function _(M,R){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):je("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(M){let R=M.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var $M=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function QM(){return $i===null&&($i=new yo($M,16,16,Js,Fi),$i.name="DFG_LUT",$i.minFilter=_n,$i.magFilter=_n,$i.wrapS=fi,$i.wrapT=fi,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var lu=class{constructor(e={}){let{canvas:t=rm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ei}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=f,g=new Set([Al,Tl,wl]),x=new Set([ei,Ui,Ao,Ir,Sl,El]),M=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},I=null,A=null,p=[],w=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,z=!1,O=null,H=null,D=null,X=null;this._outputColorSpace=It;let W=0,B=0,$=null,Y=-1,Q=null,he=new zt,Ce=new zt,xe=null,Z=new He(0),de=0,fe=t.width,ee=t.height,oe=1,ue=null,_e=null,Pe=new zt(0,0,fe,ee),$e=new zt(0,0,fe,ee),Xe=!1,Ie=new qs,Ne=new nl,Fe=!1,tt=!1,ne=new it,ft=new T,lt=new zt,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Ot(){return $===null?oe:1}let V=n;function mt(y,C){return t.getContext(y,C)}let Lt,Et,Re,Jt,Ze,nt,P,b,K,ye,le,Ee,ie,q,J,me,N,se,j,Se,Me,Ae,ke;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",De,!1),V===null){let C="webgl2";if(V=mt(C,y),V===null)throw mt(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(y){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ct("WebGLRenderer: "+y.message),y}function rt(){Lt=new uv(V),Lt.init(),Me=new qM(V,Lt),Et=new Qy(V,Lt,e,Me),Re=new WM(V,Lt),Et.reversedDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),H=V.createFramebuffer(),D=V.createFramebuffer(),X=V.createFramebuffer(),Jt=new fv(V),Ze=new IM,nt=new XM(V,Lt,Re,Ze,Et,Me,Jt),P=new lv(F),b=new mx(V),Ae=new jy(V,b),K=new hv(V,b,Jt,Ae),ye=new mv(V,K,b,Ae,Jt),se=new pv(V,Et,nt),J=new ev(Ze),le=new CM(F,P,Lt,Et,Ae,J),Ee=new JM(F,Ze),ie=new LM,q=new BM(Lt),N=new Jy(F,P,Re,ye,m,c),me=new GM(F,ye,Et),ke=new jM(V,Jt,Et,Re),j=new $y(V,Lt,Jt),Se=new dv(V,Lt,Jt),Jt.programs=le.programs,F.capabilities=Et,F.extensions=Lt,F.properties=Ze,F.renderLists=ie,F.shadowMap=me,F.state=Re,F.info=Jt}_!==ei&&(S=new xv(_,t.width,t.height,a,s,r));let we=new fd(F,V);this.xr=we,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let y=Lt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Lt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(y){y!==void 0&&(oe=y,this.setSize(fe,ee,!1))},this.getSize=function(y){return y.set(fe,ee)},this.setSize=function(y,C,L=!0){if(we.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=y,ee=C,t.width=Math.floor(y*oe),t.height=Math.floor(C*oe),L===!0&&(t.style.width=y+"px",t.style.height=C+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,y,C)},this.getDrawingBufferSize=function(y){return y.set(fe*oe,ee*oe).floor()},this.setDrawingBufferSize=function(y,C,L){fe=y,ee=C,oe=L,t.width=Math.floor(y*L),t.height=Math.floor(C*L),this.setViewport(0,0,y,C)},this.setEffects=function(y){if(_===ei){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let C=0;C<y.length;C++)if(y[C].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(he)},this.getViewport=function(y){return y.copy(Pe)},this.setViewport=function(y,C,L,U){y.isVector4?Pe.set(y.x,y.y,y.z,y.w):Pe.set(y,C,L,U),Re.viewport(he.copy(Pe).multiplyScalar(Ot()).round())},this.getScissor=function(y){return y.copy($e)},this.setScissor=function(y,C,L,U){y.isVector4?$e.set(y.x,y.y,y.z,y.w):$e.set(y,C,L,U),Re.scissor(Ce.copy($e).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(y){Re.setScissorTest(Xe=y)},this.setOpaqueSort=function(y){ue=y},this.setTransparentSort=function(y){_e=y},this.getClearColor=function(y){return y.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(y=!0,C=!0,L=!0){let U=0;if(y){let k=!1;if($!==null){let ce=$.texture.format;k=g.has(ce)}if(k){let ce=$.texture.type,be=x.has(ce),ge=N.getClearColor(),Le=N.getClearAlpha(),Be=ge.r,et=ge.g,gt=ge.b;be?(M[0]=Be,M[1]=et,M[2]=gt,M[3]=Le,V.clearBufferuiv(V.COLOR,0,M)):(R[0]=Be,R[1]=et,R[2]=gt,R[3]=Le,V.clearBufferiv(V.COLOR,0,R))}else U|=V.COLOR_BUFFER_BIT}C&&(U|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),L&&(U|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&V.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",De,!1),N.dispose(),ie.dispose(),q.dispose(),nt.dispose(),Ze.dispose(),P.dispose(),ye.dispose(),K.dispose(),Ae.dispose(),ke.dispose(),le.dispose(),we.dispose(),we.removeEventListener("sessionstart",as),we.removeEventListener("sessionend",cs),bi.stop()};function qe(y){y.preventDefault(),ua("WebGLRenderer: Context Lost."),z=!0}function ut(){ua("WebGLRenderer: Context Restored."),z=!1;let y=Jt.autoReset,C=me.enabled,L=me.autoUpdate,U=me.needsUpdate,k=me.type;rt(),Jt.autoReset=y,me.enabled=C,me.autoUpdate=L,me.needsUpdate=U,me.type=k}function De(y){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function At(y){let C=y.target;C.removeEventListener("dispose",At),nn(C)}function nn(y){Jn(y),Ze.remove(y)}function Jn(y){let C=Ze.get(y).programs;C!==void 0&&(C.forEach(function(L){le.releaseProgram(L)}),y.isShaderMaterial&&le.releaseShaderCache(y))}this.renderBufferDirect=function(y,C,L,U,k,ce){C===null&&(C=Ft);let be=k.isMesh&&k.matrixWorld.determinantAffine()<0,ge=Ke(y,C,L,U,k);Re.setMaterial(U,be);let Le=L.index,Be=1;if(U.wireframe===!0){if(Le=K.getWireframeAttribute(L),Le===void 0)return;Be=2}let et=L.drawRange,gt=L.attributes.position,ze=et.start*Be,Tt=(et.start+et.count)*Be;ce!==null&&(ze=Math.max(ze,ce.start*Be),Tt=Math.min(Tt,(ce.start+ce.count)*Be)),Le!==null?(ze=Math.max(ze,0),Tt=Math.min(Tt,Le.count)):gt!=null&&(ze=Math.max(ze,0),Tt=Math.min(Tt,gt.count));let mn=Tt-ze;if(mn<0||mn===1/0)return;Ae.setup(k,U,ge,L,Le);let jt,Kt=j;if(Le!==null&&(jt=b.get(Le),Kt=Se,Kt.setIndex(jt)),k.isMesh)U.wireframe===!0?(Re.setLineWidth(U.wireframeLinewidth*Ot()),Kt.setMode(V.LINES)):Kt.setMode(V.TRIANGLES);else if(k.isLine){let Dn=U.linewidth;Dn===void 0&&(Dn=1),Re.setLineWidth(Dn*Ot()),k.isLineSegments?Kt.setMode(V.LINES):k.isLineLoop?Kt.setMode(V.LINE_LOOP):Kt.setMode(V.LINE_STRIP)}else k.isPoints?Kt.setMode(V.POINTS):k.isSprite&&Kt.setMode(V.TRIANGLES);if(k.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))Kt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Dn=k._multiDrawStarts,We=k._multiDrawCounts,Wn=k._multiDrawCount,Bt=Le?b.get(Le).bytesPerElement:1,rr=Ze.get(U).currentProgram.getUniforms();for(let Nn=0;Nn<Wn;Nn++)rr.setValue(V,"_gl_DrawID",Nn),Kt.render(Dn[Nn]/Bt,We[Nn])}else if(k.isInstancedMesh)Kt.renderInstances(ze,mn,k.count);else if(L.isInstancedBufferGeometry){let Dn=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,We=Math.min(L.instanceCount,Dn);Kt.renderInstances(ze,mn,We)}else Kt.render(ze,mn)};function Vr(y,C,L,U){O!==null&&y.isNodeMaterial&&O.setObject(U,y),Fe===!0&&J.setState(y,L,!1),y.transparent===!0&&y.side===tn&&y.forceSinglePass===!1?(y.side=Mn,y.needsUpdate=!0,ae(y,C,U),y.side=Ki,y.needsUpdate=!0,ae(y,C,U),y.side=tn):ae(y,C,U)}this.compile=function(y,C,L=null){L===null&&(L=y),O!==null&&O.renderStart(y,C,L),A=q.get(L),A.init(C),w.push(A),L.traverseVisible(function(k){k.isLight&&k.layers.test(C.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),y!==L&&y.traverseVisible(function(k){k.isLight&&k.layers.test(C.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),tt=this.localClippingEnabled,Fe=J.init(this.clippingPlanes,tt),Fe===!0&&J.setGlobalState(this.clippingPlanes,C),O!==null&&me.render(A.state.shadowsArray,L,C);let U=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ce=k.material;if(ce)if(Array.isArray(ce))for(let be=0;be<ce.length;be++){let ge=ce[be];Vr(ge,L,C,k),U.add(ge)}else Vr(ce,L,C,k),U.add(ce)}),A=w.pop(),O!==null&&O.renderEnd(),U},this.compileAsync=function(y,C,L=null){let U=this.compile(y,C,L);return new Promise(k=>{function ce(){if(U.forEach(function(be){let Le=Ze.get(be).currentProgram;(Le===void 0||Le.isReady())&&U.delete(be)}),U.size===0){k(y);return}setTimeout(ce,10)}Lt.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Vi=null;function sr(y){Vi&&Vi(y)}function as(){bi.stop()}function cs(){bi.start()}let bi=new Um;bi.setAnimationLoop(sr),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(y){Vi=y,we.setAnimationLoop(y),y===null?bi.stop():bi.start()},we.addEventListener("sessionstart",as),we.addEventListener("sessionend",cs),this.render=function(y,C){if(C!==void 0&&C.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;O!==null&&O.renderStart(y,C);let L=we.enabled===!0&&we.isPresenting===!0,U=S!==null&&($===null||L)&&S.begin(F,$);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(C),C=we.getCamera()),y.isScene===!0&&y.onBeforeRender(F,y,C,$),A=q.get(y,w.length),A.init(C),A.state.textureUnits=nt.getTextureUnits(),w.push(A),ne.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?Ne.setFromArrayCamera(C):Ie.setFromProjectionMatrix(ne,pi,C.reversedDepth),tt=this.localClippingEnabled,Fe=J.init(this.clippingPlanes,tt),I=ie.get(y,p.length),I.init(),p.push(I),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let be=F.xr.getDepthSensingMesh();be!==null&&ls(be,C,-1/0,F.sortObjects)}ls(y,C,0,F.sortObjects),I.finish(),O!==null&&O.updateLights(A.state.lightsArray),F.sortObjects===!0&&I.sort(ue,_e),Rt=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Rt&&N.addToRenderList(I,y),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&J.beginShadows();let k=A.state.shadowsArray;if(me.render(k,y,C),Fe===!0&&J.endShadows(),(U&&S.hasRenderPass())===!1){let be=I.opaque,ge=I.transmissive;if(A.setupLights(),C.isArrayCamera){let Le=C.cameras;if(ge.length>0)for(let Be=0,et=Le.length;Be<et;Be++){let gt=Le[Be];kr(be,ge,y,gt)}Rt&&N.render(y);for(let Be=0,et=Le.length;Be<et;Be++){let gt=Le[Be];us(I,y,gt,gt.viewport)}}else ge.length>0&&kr(be,ge,y,C),Rt&&N.render(y),us(I,y,C)}$!==null&&B===0&&(nt.updateMultisampleRenderTarget($),nt.updateRenderTargetMipmap($)),U&&S.end(F),y.isScene===!0&&y.onAfterRender(F,y,C),Ae.resetDefaultState(),Y=-1,Q=null,w.pop(),w.length>0?(A=w[w.length-1],nt.setTextureUnits(A.state.textureUnits),Fe===!0&&J.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,p.pop(),p.length>0?I=p[p.length-1]:I=null,O!==null&&O.renderEnd()};function ls(y,C,L,U){if(y.visible===!1)return;if(y.layers.test(C.layers)){if(y.isGroup)L=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(C);else if(y.isLight)A.pushLight(y),y.castShadow&&A.pushShadow(y);else if(y.isSprite){let be=C.isArrayCamera?Ne:Ie;if(!y.frustumCulled||y.intersectsFrustum(be)){U&&lt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ne);let ge=ye.update(y),Le=y.material;Le.visible&&I.push(y,ge,Le,L,lt.z,null,C)}}else if(y.isMesh||y.isLine||y.isPoints){let be=C.isArrayCamera?Ne:Ie;if(!y.frustumCulled||y.intersectsFrustum(be)){let ge=ye.update(y),Le=y.material;if(U&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),lt.copy(y.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),lt.copy(ge.boundingSphere.center)),lt.applyMatrix4(y.matrixWorld).applyMatrix4(ne)),Array.isArray(Le)){let Be=ge.groups;for(let et=0,gt=Be.length;et<gt;et++){let ze=Be[et],Tt=Le[ze.materialIndex];Tt&&Tt.visible&&I.push(y,ge,Tt,L,lt.z,ze,C)}}else Le.visible&&I.push(y,ge,Le,L,lt.z,null,C)}}}let ce=y.children;for(let be=0,ge=ce.length;be<ge;be++)ls(ce[be],C,L,U)}function us(y,C,L,U){let{opaque:k,transmissive:ce,transparent:be}=y;A.setupLightsView(L),Fe===!0&&J.setGlobalState(F.clippingPlanes,L),U&&Re.viewport(he.copy(U)),k.length>0&&G(k,C,L),ce.length>0&&G(ce,C,L),be.length>0&&G(be,C,L),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function kr(y,C,L,U){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[U.id]===void 0){let ze=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[U.id]=new oi(1,1,{generateMipmaps:!0,type:ze?Fi:ei,minFilter:gi,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let ce=A.state.transmissionRenderTarget[U.id],be=U.viewport||he;ce.setSize(be.z*F.transmissionResolutionScale,be.w*F.transmissionResolutionScale);let ge=F.getRenderTarget(),Le=F.getActiveCubeFace(),Be=F.getActiveMipmapLevel();F.setRenderTarget(ce),F.getClearColor(Z),de=F.getClearAlpha(),de<1&&F.setClearColor(16777215,.5),F.clear(),Rt&&N.render(L);let et=F.toneMapping;F.toneMapping=Ji;let gt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),A.setupLightsView(U),Fe===!0&&J.setGlobalState(F.clippingPlanes,U),G(y,L,U),nt.updateMultisampleRenderTarget(ce),nt.updateRenderTargetMipmap(ce),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Tt=0,mn=C.length;Tt<mn;Tt++){let jt=C[Tt],{object:Kt,geometry:Dn,material:We,group:Wn}=jt;if(We.side===tn&&Kt.layers.test(U.layers)){let Bt=We.side;We.side=Mn,We.needsUpdate=!0,re(Kt,L,U,Dn,We,Wn),We.side=Bt,We.needsUpdate=!0,ze=!0}}ze===!0&&(nt.updateMultisampleRenderTarget(ce),nt.updateRenderTargetMipmap(ce))}F.setRenderTarget(ge,Le,Be),F.setClearColor(Z,de),gt!==void 0&&(U.viewport=gt),F.toneMapping=et}function G(y,C,L){let U=C.isScene===!0?C.overrideMaterial:null;for(let k=0,ce=y.length;k<ce;k++){let be=y[k],{object:ge,geometry:Le,group:Be}=be,et=be.material;et.allowOverride===!0&&U!==null&&(et=U),ge.layers.test(L.layers)&&re(ge,C,L,Le,et,Be)}}function re(y,C,L,U,k,ce){O!==null&&k.isNodeMaterial&&O.setObject(y,k),y.onBeforeRender(F,C,L,U,k,ce),y.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(F,C,L,U,y,ce),k.transparent===!0&&k.side===tn&&k.forceSinglePass===!1?(k.side=Mn,k.needsUpdate=!0,F.renderBufferDirect(L,C,U,k,y,ce),k.side=Ki,k.needsUpdate=!0,F.renderBufferDirect(L,C,U,k,y,ce),k.side=tn):F.renderBufferDirect(L,C,U,k,y,ce),y.onAfterRender(F,C,L,U,k,ce)}function ve(y){let C=0;for(let L of y)L.texture!==null&&C++;return C}function ae(y,C,L){C.isScene!==!0&&(C=Ft);let U=Ze.get(y),k=A.state.lights,ce=A.state.shadowsArray,be=k.state.version,ge=le.getParameters(y,k.state,ce,C,L,A.state.lightProbeGridArray),Le=le.getProgramCacheKey(ge),Be=U.programs;U.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,U.fog=C.fog;let et=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;U.envMap=P.get(y.envMap||U.environment,et),U.envMapRotation=U.environment!==null&&y.envMap===null?C.environmentRotation:y.envMapRotation,Be===void 0&&(y.addEventListener("dispose",At),Be=new Map,U.programs=Be,U.programVariants=new Map);let gt=Be.get(Le);if(gt!==void 0){if(U.currentProgram===gt&&U.lightsStateVersion===be)return Oe(y,ge),gt}else ge.uniforms=le.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,L,ge),y.onBeforeCompile(ge,F),gt=le.acquireProgram(ge,Le),Be.set(Le,gt),U.uniforms=ge.uniforms;let ze=U.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ze.clippingPlanes=J.uniform),Oe(y,ge),U.needsLights=Gt(y),U.lightsStateVersion=be,U.needsLights&&(ze.ambientLightColor.value=k.state.ambient,ze.lightProbe.value=k.state.probe,ze.sunLights.value=k.state.sun,ze.sunLightShadows.value=k.state.sunShadow,ze.directionalLights.value=k.state.directional,ze.directionalLightShadows.value=k.state.directionalShadow,ze.spotLights.value=k.state.spot,ze.spotLightShadows.value=k.state.spotShadow,ze.rectAreaLights.value=k.state.rectArea,ze.ltc_1.value=k.state.rectAreaLTC1,ze.ltc_2.value=k.state.rectAreaLTC2,ze.pointLights.value=k.state.point,ze.pointLightShadows.value=k.state.pointShadow,ze.hemisphereLights.value=k.state.hemi,ze.sunShadowMatrix.value=k.state.sunShadowMatrix,ze.sunShadowCascade.value=k.state.sunShadowCascade,ze.directionalShadowMatrix.value=k.state.directionalShadowMatrix,ze.spotLightMatrix.value=k.state.spotLightMatrix,ze.spotLightMap.value=k.state.spotLightMap,ze.pointShadowMatrix.value=k.state.pointShadowMatrix),U.numLightProbeGrids=ve(A.state.lightProbeGridArray),U.currentProgram=gt,U.uniformsList=null,gt}function te(y,C,L,U,k){let ce=Ze.get(y),be=ce.currentProgram.id+","+U+","+k,ge=ce.programVariants.get(be);return ge===void 0?(ge=ae(y,C,L),ce.programVariants.set(be,ge)):(ce.currentProgram=ge,ce.uniformsList=null,ce.outputColorSpace=U,ce.toneMapping=k),ge}function Te(y){if(y.uniformsList===null){let C=y.currentProgram.getUniforms();y.uniformsList=Co.seqWithValue(C.seq,y.uniforms)}return y.uniformsList}function Oe(y,C){let L=Ze.get(y);L.outputColorSpace=C.outputColorSpace,L.batching=C.batching,L.batchingColor=C.batchingColor,L.instancing=C.instancing,L.instancingColor=C.instancingColor,L.instancingMorph=C.instancingMorph,L.skinning=C.skinning,L.morphTargets=C.morphTargets,L.morphNormals=C.morphNormals,L.morphColors=C.morphColors,L.morphTargetsCount=C.morphTargetsCount,L.numClippingPlanes=C.numClippingPlanes,L.numIntersection=C.numClipIntersection,L.vertexAlphas=C.vertexAlphas,L.vertexTangents=C.vertexTangents,L.toneMapping=C.toneMapping}function Ke(y,C,L,U,k){C.isScene!==!0&&(C=Ft),nt.resetTextureUnits();let ce=C.fog,be=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?C.environment:null,ge=$===null?F.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Mt.workingColorSpace,Le=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Be=P.get(U.envMap||be,Le),et=U.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,gt=!!L.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),ze=!!L.morphAttributes.position,Tt=!!L.morphAttributes.normal,mn=!!L.morphAttributes.color,jt=Ji;U.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(jt=F.toneMapping);let Kt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Dn=Kt!==void 0?Kt.length:0,We=Ze.get(U),Wn=A.state.lights;if(Fe===!0&&(tt===!0||y!==Q)){let an=y===Q&&U.id===Y;J.setState(U,y,an)}let Bt=!1,rr=!1;U.version===We.__version?We.needsLights&&We.lightsStateVersion!==Wn.state.version||k.isBatchedMesh&&We.batching===!1||!k.isBatchedMesh&&We.batching===!0||k.isBatchedMesh&&We.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&We.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&We.instancing===!1||!k.isInstancedMesh&&We.instancing===!0||k.isSkinnedMesh&&We.skinning===!1||!k.isSkinnedMesh&&We.skinning===!0||k.isInstancedMesh&&We.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&We.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&We.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&We.instancingMorph===!1&&k.morphTexture!==null||We.envMap!==Be||U.fog===!0&&We.fog!==ce||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==J.numPlanes||We.numIntersection!==J.numIntersection)||We.vertexAlphas!==et||We.vertexTangents!==gt||We.morphTargets!==ze||We.morphNormals!==Tt||We.morphColors!==mn||We.morphTargetsCount!==Dn||We.numLightProbeGrids!==ve(A.state.lightProbeGridArray)?Bt=!0:(We.outputColorSpace!==ge||We.toneMapping!==jt)&&(rr=!0):(Bt=!0,We.__version=U.version);let Nn=We.currentProgram;(Bt===!0||rr===!0)&&(Nn=rr===!0?te(U,C,k,ge,jt):ae(U,C,k),O&&U.isNodeMaterial&&O.onUpdateProgram(U,Nn,We));let mc=!1,Os=!1,or=!1,Ct=Nn.getUniforms(),Cn=We.uniforms;if(Re.useProgram(Nn.program)&&(mc=!0,Os=!0,or=!0),U.id!==Y&&(Y=U.id,Os=!0),mc||Q!==y){Re.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Ct.setValue(V,"projectionMatrix",y.projectionMatrix),Ct.setValue(V,"viewMatrix",y.matrixWorldInverse);let wn=Ct.map.cameraPosition;wn!==void 0&&wn.setValue(V,ft.setFromMatrixPosition(y.matrixWorld)),Et.logarithmicDepthBuffer&&Ct.setValue(V,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Ct.setValue(V,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,Os=!0,or=!0)}if(We.needsLights&&(Wn.state.sunShadowMap.length>0&&Ct.setValue(V,"sunShadowMap",Wn.state.sunShadowMap,nt),Wn.state.directionalShadowMap.length>0&&Ct.setValue(V,"directionalShadowMap",Wn.state.directionalShadowMap,nt),Wn.state.spotShadowMap.length>0&&Ct.setValue(V,"spotShadowMap",Wn.state.spotShadowMap,nt),Wn.state.pointShadowMap.length>0&&Ct.setValue(V,"pointShadowMap",Wn.state.pointShadowMap,nt)),k.isSkinnedMesh){Ct.setOptional(V,k,"bindMatrix"),Ct.setOptional(V,k,"bindMatrixInverse");let an=k.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ct.setValue(V,"boneTexture",an.boneTexture,nt))}k.isBatchedMesh&&(Ct.setOptional(V,k,"batchingTexture"),Ct.setValue(V,"batchingTexture",k._matricesTexture,nt),Ct.setOptional(V,k,"batchingIdTexture"),Ct.setValue(V,"batchingIdTexture",k._indirectTexture,nt),Ct.setOptional(V,k,"batchingColorTexture"),k._colorsTexture!==null&&Ct.setValue(V,"batchingColorTexture",k._colorsTexture,nt));let wi=L.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&se.update(k,L,Nn),(Os||We.receiveShadow!==k.receiveShadow)&&(We.receiveShadow=k.receiveShadow,Ct.setValue(V,"receiveShadow",k.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&C.environment!==null&&(Cn.envMapIntensity.value=C.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=QM()),Os){if(Ct.setValue(V,"toneMappingExposure",F.toneMappingExposure),We.needsLights&&Dt(Cn,or),ce&&U.fog===!0&&Ee.refreshFogUniforms(Cn,ce),Ee.refreshMaterialUniforms(Cn,U,oe,ee,A.state.transmissionRenderTarget[y.id]),We.needsLights&&We.numLightProbeGrids>0){let an=E,wn=0;for(let hs of A.state.lightProbeGridArray)hs.texture!==null&&(an.textures[wn]=hs.texture,an.min[wn]=hs.boundingBox.min,an.max[wn]=hs.boundingBox.max,an.resolution[wn]=hs.resolution,wn++);for(let hs in an)an[hs].length=wn;Cn.probesSH.value=an.textures,Cn.probesMin.value=an.min,Cn.probesMax.value=an.max,Cn.probesResolution.value=an.resolution}Co.upload(V,Te(We),Cn,nt)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Co.upload(V,Te(We),Cn,nt),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Ct.setValue(V,"center",k.center),Ct.setValue(V,"modelViewMatrix",k.modelViewMatrix),Ct.setValue(V,"normalMatrix",k.normalMatrix),Ct.setValue(V,"modelMatrix",k.matrixWorld),U.uniformsGroups!==void 0){let an=U.uniformsGroups;for(let wn=0,hs=an.length;wn<hs;wn++){let Df=an[wn];ke.update(Df,Nn),ke.bind(Df,Nn)}}return Nn}function Dt(y,C){y.ambientLightColor.needsUpdate=C,y.lightProbe.needsUpdate=C,y.sunLights.needsUpdate=C,y.sunLightShadows.needsUpdate=C,y.directionalLights.needsUpdate=C,y.directionalLightShadows.needsUpdate=C,y.pointLights.needsUpdate=C,y.pointLightShadows.needsUpdate=C,y.spotLights.needsUpdate=C,y.spotLightShadows.needsUpdate=C,y.rectAreaLights.needsUpdate=C,y.hemisphereLights.needsUpdate=C}function Gt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(y,C,L){let U=Ze.get(y);U.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Ze.get(y.texture).__webglTexture=C,Ze.get(y.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:L,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,C){let L=Ze.get(y);L.__webglFramebuffer=C,L.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(y,C=0,L=0){$=y,W=C,B=L;let U=null,k=!1,ce=!1;if(y){let ge=Ze.get(y);if(ge.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(V.FRAMEBUFFER,ge.__webglFramebuffer),he.copy(y.viewport),Ce.copy(y.scissor),xe=y.scissorTest,Re.viewport(he),Re.scissor(Ce),Re.setScissorTest(xe),Y=-1;return}else if(ge.__webglFramebuffer===void 0)nt.setupRenderTarget(y);else if(ge.__hasExternalTextures)nt.rebindTextures(y,Ze.get(y.texture).__webglTexture,Ze.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let et=y.depthTexture;if(ge.__boundDepthTexture!==et){if(et!==null&&Ze.has(et)&&(y.width!==et.image.width||y.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(y)}}let Le=y.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ce=!0);let Be=Ze.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Be[C])?U=Be[C][L]:U=Be[C],k=!0):y.samples>0&&nt.useMultisampledRTT(y)===!1?U=Ze.get(y).__webglMultisampledFramebuffer:Array.isArray(Be)?U=Be[L]:U=Be,he.copy(y.viewport),Ce.copy(y.scissor),xe=y.scissorTest}else he.copy(Pe).multiplyScalar(oe).floor(),Ce.copy($e).multiplyScalar(oe).floor(),xe=Xe;if(L!==0&&(U=H),Re.bindFramebuffer(V.FRAMEBUFFER,U)&&Re.drawBuffers(y,U),Re.viewport(he),Re.scissor(Ce),Re.setScissorTest(xe),k){let ge=Ze.get(y.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+C,ge.__webglTexture,L)}else if(ce){let ge=C;for(let Le=0;Le<y.textures.length;Le++){let Be=Ze.get(y.textures[Le]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Le,Be.__webglTexture,L,ge)}}else if(y!==null&&L!==0){let ge=Ze.get(y.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ge.__webglTexture,L)}Y=-1};function Ln(y){let C=Ze.get(y);return(C.__readFormat!==y.format||C.__readType!==y.type)&&(C.__readFormat=y.format,C.__readType=y.type,C.__formatReadable=Et.textureFormatReadable(y.format),C.__typeReadable=Et.textureTypeReadable(y.type)),C}this.readRenderTargetPixels=function(y,C,L,U,k,ce,be,ge=0){if(!(y&&y.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ze.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&be!==void 0&&(Le=Le[be],Array.isArray(Le)&&(Le=Le[0])),Le){Re.bindFramebuffer(V.FRAMEBUFFER,Le);try{let Be=y.textures[ge],et=Be.format,gt=Be.type;y.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ge);let ze=Ln(Be);if(ze.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=y.width-U&&L>=0&&L<=y.height-k&&V.readPixels(C,L,U,k,Me.convert(et),Me.convert(gt),ce)}finally{let Be=$!==null?Ze.get($).__webglFramebuffer:null;Re.bindFramebuffer(V.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(y,C,L,U,k,ce,be,ge=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ze.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&be!==void 0&&(Le=Le[be],Array.isArray(Le)&&(Le=Le[0])),Le)if(C>=0&&C<=y.width-U&&L>=0&&L<=y.height-k){Re.bindFramebuffer(V.FRAMEBUFFER,Le);let Be=y.textures[ge],et=Be.format,gt=Be.type;y.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ge);let ze=Ln(Be);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Tt),V.bufferData(V.PIXEL_PACK_BUFFER,ce.byteLength,V.STREAM_READ),V.readPixels(C,L,U,k,Me.convert(et),Me.convert(gt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let mn=$!==null?Ze.get($).__webglFramebuffer:null;Re.bindFramebuffer(V.FRAMEBUFFER,mn);let jt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await am(V,jt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Tt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ce),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Tt),V.deleteSync(jt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,C=null,L=0){let U=Math.pow(2,-L),k=Math.floor(y.image.width*U),ce=Math.floor(y.image.height*U),be=C!==null?C.x:0,ge=C!==null?C.y:0;nt.setTexture2D(y,0),V.copyTexSubImage2D(V.TEXTURE_2D,L,0,0,be,ge,k,ce),Re.unbindTexture()},this.copyTextureToTexture=function(y,C,L=null,U=null,k=0,ce=0){let be,ge,Le,Be,et,gt,ze,Tt,mn,jt=y.isCompressedTexture?y.mipmaps[ce]:y.image;if(L!==null)be=L.max.x-L.min.x,ge=L.max.y-L.min.y,Le=L.isBox3?L.max.z-L.min.z:1,Be=L.min.x,et=L.min.y,gt=L.isBox3?L.min.z:0;else{let Ct=Math.pow(2,-k);be=Math.floor(jt.width*Ct),ge=Math.floor(jt.height*Ct),y.isDataArrayTexture?Le=jt.depth:y.isData3DTexture?Le=Math.floor(jt.depth*Ct):Le=1,Be=0,et=0,gt=0}U!==null?(ze=U.x,Tt=U.y,mn=U.z):(ze=0,Tt=0,mn=0);let Kt=Me.convert(C.format),Dn=Me.convert(C.type),We;C.isData3DTexture?(nt.setTexture3D(C,0),We=V.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(nt.setTexture2DArray(C,0),We=V.TEXTURE_2D_ARRAY):(nt.setTexture2D(C,0),We=V.TEXTURE_2D),Re.activeTexture(V.TEXTURE0),Re.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,C.flipY),Re.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),Re.pixelStorei(V.UNPACK_ALIGNMENT,C.unpackAlignment);let Wn=Re.getParameter(V.UNPACK_ROW_LENGTH),Bt=Re.getParameter(V.UNPACK_IMAGE_HEIGHT),rr=Re.getParameter(V.UNPACK_SKIP_PIXELS),Nn=Re.getParameter(V.UNPACK_SKIP_ROWS),mc=Re.getParameter(V.UNPACK_SKIP_IMAGES);Re.pixelStorei(V.UNPACK_ROW_LENGTH,jt.width),Re.pixelStorei(V.UNPACK_IMAGE_HEIGHT,jt.height),Re.pixelStorei(V.UNPACK_SKIP_PIXELS,Be),Re.pixelStorei(V.UNPACK_SKIP_ROWS,et),Re.pixelStorei(V.UNPACK_SKIP_IMAGES,gt);let Os=y.isDataArrayTexture||y.isData3DTexture,or=C.isDataArrayTexture||C.isData3DTexture;if(y.isDepthTexture){let Ct=Ze.get(y),Cn=Ze.get(C),wi=Ze.get(Ct.__renderTarget),an=Ze.get(Cn.__renderTarget);Re.bindFramebuffer(V.READ_FRAMEBUFFER,wi.__webglFramebuffer),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let wn=0;wn<Le;wn++)Os&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ze.get(y).__webglTexture,k,gt+wn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ze.get(C).__webglTexture,ce,mn+wn)),V.blitFramebuffer(Be,et,Be+be,et+ge,ze,Tt,ze+be,Tt+ge,V.DEPTH_BUFFER_BIT,V.NEAREST);Re.bindFramebuffer(V.READ_FRAMEBUFFER,null),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||Ze.has(y)){let Ct=Ze.get(y),Cn=Ze.get(C);Re.bindFramebuffer(V.READ_FRAMEBUFFER,D),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,X);for(let wi=0;wi<Le;wi++)Os?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ct.__webglTexture,k,gt+wi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ct.__webglTexture,k),or?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Cn.__webglTexture,ce,mn+wi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Cn.__webglTexture,ce),k!==0?V.blitFramebuffer(Be,et,Be+be,et+ge,ze,Tt,ze+be,Tt+ge,V.COLOR_BUFFER_BIT,V.NEAREST):or?V.copyTexSubImage3D(We,ce,ze,Tt,mn+wi,Be,et,be,ge):V.copyTexSubImage2D(We,ce,ze,Tt,Be,et,be,ge);Re.bindFramebuffer(V.READ_FRAMEBUFFER,null),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else or?y.isDataTexture||y.isData3DTexture?V.texSubImage3D(We,ce,ze,Tt,mn,be,ge,Le,Kt,Dn,jt.data):C.isCompressedArrayTexture?V.compressedTexSubImage3D(We,ce,ze,Tt,mn,be,ge,Le,Kt,jt.data):V.texSubImage3D(We,ce,ze,Tt,mn,be,ge,Le,Kt,Dn,jt):y.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ce,ze,Tt,be,ge,Kt,Dn,jt.data):y.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ce,ze,Tt,jt.width,jt.height,Kt,jt.data):V.texSubImage2D(V.TEXTURE_2D,ce,ze,Tt,be,ge,Kt,Dn,jt);Re.pixelStorei(V.UNPACK_ROW_LENGTH,Wn),Re.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Bt),Re.pixelStorei(V.UNPACK_SKIP_PIXELS,rr),Re.pixelStorei(V.UNPACK_SKIP_ROWS,Nn),Re.pixelStorei(V.UNPACK_SKIP_IMAGES,mc),ce===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&V.generateMipmap(We),Re.unbindTexture()},this.initRenderTarget=function(y){Ze.get(y).__webglFramebuffer===void 0&&nt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?nt.setTextureCube(y,0):y.isData3DTexture?nt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?nt.setTexture2DArray(y,0):nt.setTexture2D(y,0),Re.unbindTexture()},this.resetState=function(){W=0,B=0,$=null,Re.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};function Lr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Xt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=qm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);let m=qm(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function qm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new en(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let _=u.getComponent(d,m);a.setComponent(d+h,m,_)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function pd(i,e){if(e===Wh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ro||e===Ba){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ro)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function es(i){let e=new Map,t=new Map,n=i.clone();return Ym(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ym(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ym(i.children[n],e.children[n],t)}var ci=class extends Zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Md(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new du(t,St.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new du(t,St.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ud(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Cs.extractUrlBase(e);o=Cs.resolveURL(l,this.path)}else o=Cs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new vo(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===$m){try{o[St.KHR_BINARY_GLTF]=new Fd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[St.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Gd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case St.KHR_MATERIALS_UNLIT:o[h]=new yd;break;case St.KHR_DRACO_MESH_COMPRESSION:o[h]=new Od(r,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:o[h]=new Bd;break;case St.KHR_MESH_QUANTIZATION:o[h]=new Hd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function tS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function cn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_d=class{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new He(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],qn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ks(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new br(u),l.distance=h;break;case"spot":l=new Er(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ts(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},yd=class{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return xt}extendParams(e,t,n){let s=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}},vd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Md=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(r,r)}return Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},bd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],qn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(r[0],r[1],r[2],qn),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Cd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(r[0],r[1],r[2],qn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=cn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Dd=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Nd=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},du=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Ud=class{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==_i.TRIANGLES&&l.mode!==_i.TRIANGLE_STRIP&&l.mode!==_i.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let m of h){let _=new it,g=new T,x=new at,M=new T(1,1,1),R=new Bn(m.geometry,m.material,d);for(let I=0;I<d;I++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,I),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,I),c.SCALE&&M.fromBufferAttribute(c.SCALE,I),R.setMatrixAt(I,_.compose(g,x,M));let E=null;for(let I in c)if(I==="_COLOR_0"){let A=c[I];R.instanceColor=new Ms(A.array,A.itemSize,A.normalized)}else if(I!=="TRANSLATION"&&I!=="ROTATION"&&I!=="SCALE"){if(E===null){let p=R.geometry;E=new Xt,E.name=p.name;for(let w in p.attributes)E.setAttribute(w,p.attributes[w]);for(let w in p.morphAttributes)E.morphAttributes[w]=p.morphAttributes[w];p.index!==null&&E.setIndex(p.index),E.morphTargetsRelative=p.morphTargetsRelative;for(let w of p.groups)E.addGroup(w.start,w.count,w.materialIndex);p.boundingBox!==null&&(E.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(E.boundingSphere=p.boundingSphere.clone()),E.drawRange.start=p.drawRange.start,E.drawRange.count=p.drawRange.count,E.userData=Object.assign({},p.userData),R.geometry=E}let A=c[I];E.setAttribute(I,new Ms(A.array,A.itemSize,A.normalized))}Vt.prototype.copy.call(R,m),this.parser.assignFinalMaterial(R),f.push(R)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},$m="glTF",qa=12,Zm={JSON:1313821514,BIN:5130562},Fd=class{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$m)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-qa,r=new DataView(e,qa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Zm.JSON){let l=new Uint8Array(e,qa+o,a);this.content=n.decode(l)}else if(c===Zm.BIN){let l=qa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Od=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Vd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Vd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Lo[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let _=f.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}h(f)},a,l,qn,d)})})}},Bd=class{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hd=class{constructor(){this.name=St.KHR_MESH_QUANTIZATION}},fu=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*l,_=m-l,g=-2*f+3*d,x=f-d,M=1-g,R=x-d+h;for(let E=0;E!==a;E++){let I=o[_+E+a],A=o[_+E+c]*u,p=o[m+E+a],w=o[m+E]*u;r[E]=M*I+R*A+g*p+x*w}return r}},nS=new at,zd=class extends fu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return nS.fromArray(r).normalize().toArray(r),r}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Lo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Km={9728:dn,9729:_n,9984:vl,9985:To,9986:Cr,9987:gi},Jm={33071:fi,33648:uo,10497:Wi},md={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iS={CUBICSPLINE:void 0,LINEAR:mr,STEP:pr},gd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ki})),i.DefaultMaterial}function Dr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ts(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function oS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function aS(i){let e,t=i.extensions&&i.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xd(t.attributes):e=i.indices+":"+xd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+xd(i.targets[n]);return e}function xd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function kd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var lS=new it,Gd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ba(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Aa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Dr(r,a,s),ts(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Cs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=md[s.type],a=Lo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new en(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=md[s.type],l=Lo[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,g;if(f&&f!==h){let x=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,R=t.cache.get(M);R||(_=new l(a,x*f,s.count*f/u),R=new _r(_,f/u),t.cache.add(M,R)),g=new Ws(R,c,d%f/u,m)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),g=new en(_,c,m);if(s.sparse!==void 0){let x=md.SCALAR,M=Lo[s.sparse.indices.componentType],R=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,I=new M(o[1],R,s.sparse.count*x),A=new l(o[2],E,s.sparse.count*c);a!==null&&(g=new en(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let p=0,w=I.length;p<w;p++){let S=I[p];if(g.setX(S,A[p*c]),c>=2&&g.setY(S,A[p*c+1]),c>=3&&g.setZ(S,A[p*c+2]),c>=4&&g.setW(S,A[p*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Km[d.magFilter]||_n,u.minFilter=Km[d.minFilter]||gi,u.wrapS=Jm[d.wrapS]||Wi,u.wrapT=Jm[d.wrapT]||Wi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==dn&&u.minFilter!==_n,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(f,m){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let x=new yn(g);x.needsUpdate=!0,f(x)}),t.load(Cs.resolveURL(d,r.path),_,void 0,m)})})}let h=u.then(function(d){return l===!0&&a.revokeObjectURL(c),ts(d,o),d.userData.mimeType=o.mimeType||cS(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[St.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Xi,On.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ys,On.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return pt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[St.KHR_MATERIALS_UNLIT]){let h=s[St.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qn),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,It)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=tn);let u=r.alphaMode||gd.OPAQUE;if(u===gd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===gd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==xt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==xt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==xt){let h=r.emissiveFactor;a.emissive=new He().setRGB(h[0],h[1],h[2],qn)}return r.emissiveTexture!==void 0&&o!==xt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ts(h,r),t.associations.set(h,{materials:e}),r.extensions&&Dr(s,h,r),h})}createUniqueName(e){let t=Wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return jm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=aS(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[St.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=jm(new Xt,l,t),l.mode===_i.TRIANGLE_STRIP?d=d.then(f=>pd(f,Ba)):l.mode===_i.TRIANGLE_FAN&&(d=d.then(f=>pd(f,Ro))),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?sS(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let _=u[f],g=o[f],x,M=l[f];if(g.mode===_i.TRIANGLES||g.mode===_i.TRIANGLE_STRIP||g.mode===_i.TRIANGLE_FAN||g.mode===void 0){let R=r.isSkinnedMesh===!0,E=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");R&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=R&&E?new ma(_,M):new pe(_,M),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===_i.LINES)x=new vr(_,M);else if(g.mode===_i.LINE_STRIP)x=new yr(_,M);else if(g.mode===_i.LINE_LOOP)x=new xa(_,M);else if(g.mode===_i.POINTS)x=new Ss(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&oS(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),ts(x,r),g.extensions&&Dr(s,x,g),t.assignFinalMaterial(x),h.push(x)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Dr(s,h[0],r),h[0];let d=new yt;r.extensions&&Dr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xn(ou.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new wr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ts(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new it;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ga(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],m=s.samplers[f.sampler],_=f.target,g=_.node,x=s.parameters!==void 0?s.parameters[m.input]:m.input,M=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",M)),l.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],_=h[3],g=h[4],x=[];for(let R=0,E=d.length;R<E;R++){let I=d[R],A=f[R],p=m[R],w=_[R],S=g[R];if(I===void 0)continue;I.updateMatrix&&I.updateMatrix();let F=n._createAnimationTracks(I,A,p,w,S);if(F)for(let z=0;z<F.length;z++)x.push(F[z])}let M=new Mr(r,void 0,x);return ts(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,lS)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,m=h[0];u.pivot=new T().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new _o:l.length>1?u=new yt:l.length===1?u=l[0]:u=new Vt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ts(u,r),r.extensions&&Dr(n,u,r),r.matrix!==void 0){let h=new it;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new yt;n.name&&(r.name=s.createUniqueName(n.name)),ts(r,n),n.extensions&&Dr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(es(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof On||d instanceof yn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}$s[r.path]===$s.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch($s[r.path]){case $s.weights:u=Ts;break;case $s.rotation:u=As;break;case $s.translation:case $s.scale:u=Zs;break;default:n.itemSize===1?u=Ts:u=Zs;break}let h=s.interpolation!==void 0?iS[s.interpolation]:mr,d=this._getArrayFromAccessor(n);for(let f=0,m=c.length;f<m;f++){let _=new u(c[f]+"."+$s[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=kd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof As?zd:fu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function uS(i,e,t){let n=e.attributes,s=new sn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new T(c[0],c[1],c[2]),new T(l[0],l[1],l[2])),a.normalized){let u=kd(Lo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new T,c=new T;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=kd(Lo[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function jm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Vd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Mt.workingColorSpace!==qn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Mt.workingColorSpace}" not supported.`),ts(i,e),uS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?rS(i,e.targets,t):i})}function Qm(i,e){let t=i.geometry,n=t.attributes.position,s=i.skeleton,r=O=>s.bones.findIndex(H=>O.test(H.name)),o=O=>new T().setFromMatrixPosition(s.boneInverses[O].clone().invert()),a=r(/Head$/),c=r(/Neck$/),l=r(/LeftShoulder$/),u=r(/RightShoulder$/),h=r(/LeftFoot$/),d=r(/LeftToeBase$/);if([a,c,l,u].some(O=>O<0))return null;let f=o(a),m=o(c),_=new T(0,1,0),g=o(l).sub(o(u));g.addScaledVector(_,-g.dot(_)).normalize();let x=new T().crossVectors(g,_).normalize();h>=0&&d>=0&&o(d).sub(o(h)).dot(x)<0&&x.negate();let M=r(/HeadTop_End$/),R=M>=0?o(M).distanceTo(f):1.4*f.distanceTo(m),E=new T,I=new Float32Array(n.count),A=new Float32Array(n.count),p=.2225*R,w=O=>(O=Math.max(0,Math.min(1,O)),O*O*(3-2*O));for(let O=0;O<n.count;O++){E.fromBufferAttribute(n,O).sub(f);let H=E.dot(_)/R,D=E.dot(x)/R,X=Math.abs(E.dot(g))/R;if(D<.05||H>.245||H<-.3)continue;let W=w((.2224-H)/.0018)*w((H+.28)/.18),B=1-w((X-.12)/.25),$=w((D-.05)/.2);I[O]=W*B*$}t.setAttribute("jawW",new en(I,1)),t.setAttribute("gapW",new en(A,1));let S=f.clone().addScaledVector(_,.2*R).addScaledVector(x,-.05*R),F={uAbre:{value:0},uPivo:{value:S},uEixo:{value:g.clone()},uSinal:{value:1},uH:{value:f.clone()},uUp:{value:_.clone()},uLat:{value:g.clone()},uFr:{value:x.clone()},uA:{value:R},uYL:{value:p}},z=O=>{O.onBeforeCompile=H=>{Object.assign(H.uniforms,F),H.vertexShader=`attribute float jawW;
attribute float gapW;
varying float vGap;
varying vec3 vBind;
varying float vW;
uniform float uAbre;
uniform float uSinal;
uniform vec3 uPivo;
uniform vec3 uEixo;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vGap = gapW * uAbre; vBind = position; vW = jawW;
        { float a = uAbre * jawW * uSinal; vec3 r = transformed - uPivo; float c = cos(a), s = sin(a);
          transformed = uPivo + r * c + cross(uEixo, r) * s + uEixo * dot(uEixo, r) * (1.0 - c); }`),H.fragmentShader=`float bocaM = 0.0;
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
`+H.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        { vec3 d = vBind - uH; float u = dot(d, uUp) / uA, l = dot(d, uLat) / uA, f = dot(d, uFr) / uA;
          float ab = clamp(uAbre / .03, 0.0, 1.0);
          // o que foi esticado entre o l\xE1bio de cima (peso 0) e o de baixo (peso 1) vira o "buraco" da boca
          float tt = .12 + .3 * ab; float est = smoothstep(.0, .015, vW) * (1.0 - smoothstep(tt * .6, tt, vW));
          float zona = (1.0 - smoothstep(.12, .16, abs(l))) * smoothstep(.17, .2, u) * (1.0 - smoothstep(.27, .3, u)) * smoothstep(.42, .48, f);
          float e = pow(l / .085, 2.0) + pow((u - .2225) / (.003 + .005 * ab), 2.0);
          float elip = (1.0 - smoothstep(.6, 1.0, e)) * smoothstep(.42, .48, f);
          float m = max(smoothstep(.0, .45, est * zona), elip) * smoothstep(.0, .12, ab);
          bocaM = m; bocaD = 0.0; }`).replace("#include <opaque_fragment>",`outgoingLight = mix(outgoingLight, mix(vec3(.06, .02, .015), vec3(.62, .57, .5), bocaD), bocaM * .88);
#include <opaque_fragment>`)},O.customProgramCacheKey=()=>"boca-julius",O.needsUpdate=!0};return z(i.material),{uni:F,prep:z,n:I.filter(O=>O>0).length,ng:A.filter(O=>O>0).length}}var pu=class extends xr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new ht;e.deleteAttribute("uv");let t=new pt({side:Mn}),n=new pt,s=new br(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new pe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Bn(e,n,6),a=new Vt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new pe(e,Do(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new pe(e,Do(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new pe(e,Do(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new pe(e,Do(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new pe(e,Do(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new pe(e,Do(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Do(i){return new Kn({color:0,emissive:16777215,emissiveIntensity:i})}function eg(i,e){let{scene:t,tio:n,nodePos:s,ctxSom:r,saida:o,batida:a}=i,{J:c,anim:l,pop:u,aviso:h,placar:d,ruido:f,guarda:m}=e,_=s(3),g=s(0)+6,x=s(4)-6,M=2.1,R=4.9,E=9,I=12,A=G=>{for(let re=0;re<=4;re++)if(Math.abs(G-s(re))<13)return!0;return!1},p={ativo:!1,pos:new T(_+1.2,0,g+10),dir:1,v:0,x:0,inclina:0,estado:"anda",t:0,volta:0,alvos:[],obst:[],jornais:[],fumaca:[],ultObst:0,ultAlvo:0,cdJogo:0,joga:null,derrapa:0,cachorro:null,desceu:!1},w=new yt;w.visible=!1,t.add(w);let S=new yt;w.add(S);let F=(G,re=.5,ve=.1)=>new pt({color:G,roughness:re,metalness:ve}),z=F(11740202,.35,.2),O=F(1842204,.8),H=F(13224393,.25,.7),D=F(5913122,.7),X=F(4868682,.6,.3),W=F(10119996,.85),B=(G,re,ve,ae,te,Te,Oe)=>{let Ke=new pe(new ht(G,re,ve),ae);return Ke.position.set(te,Te,Oe),S.add(Ke),Ke},$=(G,re,ve,ae,te,Te,Oe=0,Ke=0)=>{let Dt=new pe(new rn(G,G,re,12),ve);return Dt.position.set(ae,te,Te),Dt.rotation.set(Oe,0,Ke),S.add(Dt),Dt},Y=[];for(let G of[.62,-.62]){let re=new yt;re.position.set(0,.3,G),S.add(re);let ve=new pe(new bs(.26,.05,8,22),O);ve.rotation.y=Math.PI/2,re.add(ve);for(let Te=0;Te<3;Te++){let Oe=new pe(new ht(.015,.48,.015),H);Oe.rotation.x=Te*Math.PI/3,re.add(Oe)}let ae=new pe(new rn(.05,.05,.12,10),H);ae.rotation.z=Math.PI/2,re.add(ae),Y.push(re);let te=new pe(new rn(.31,.31,.12,14,1,!0,0,Math.PI*.9),z);te.rotation.z=Math.PI/2,te.rotation.x=G>0?-.2:.5,te.position.set(0,.3,G),S.add(te)}B(.09,.09,1.05,z,0,.55,.05).rotation.x=-.18,B(.24,.22,.3,X,0,.36,.02),B(.22,.16,.36,z,0,.76,.3).rotation.x=-.12,B(.27,.09,.52,D,0,.73,-.17),$(.022,.66,H,.06,.66,.56,-.33),$(.022,.66,H,-.06,.66,.56,-.33),$(.02,.72,H,0,1,.5,0,Math.PI/2);for(let G of[-1,1])$(.03,.12,O,G*.36,1,.5,0,Math.PI/2);{let G=new pe(new fn(.085,12,8),H);G.position.set(0,.87,.66),S.add(G);let re=new pe(new $n(.07,12),new xt({color:16774084}));re.position.set(0,.87,.745),S.add(re)}$(.035,.75,H,.16,.3,-.25,Math.PI/2-.1),B(.5,.05,.42,X,0,.86,-.62),B(.46,.26,.4,W,0,1.02,-.62);let Q=new rn(.055,.055,.34,10),he=(()=>{let G=document.createElement("canvas");G.width=128,G.height=64;let re=G.getContext("2d");re.fillStyle="#ece6d6",re.fillRect(0,0,128,64),re.fillStyle="#555";for(let ae=6;ae<64;ae+=7)re.fillRect(0,ae,128,2);re.fillStyle="#c0392b",re.fillRect(58,0,10,64);let ve=new In(G);return ve.colorSpace=It,ve})(),Ce=new pt({map:he,roughness:.8}),xe=[];for(let G=0;G<6;G++){let re=new pe(Q,Ce);re.rotation.z=Math.PI/2,re.position.set(0,1.13+G%2*.02,-.78+G*.065),S.add(re),xe.push(re)}let Z=new T(.16,.2,-.62),de=[new T(-.34,1,.5),new T(.34,1,.5)],fe=new xt({color:2763306,transparent:!0,opacity:.5,depthWrite:!1}),ee=new fn(.12,8,6);for(let G=0;G<28;G++){let re=new pe(ee,fe.clone());re.visible=!1,t.add(re),p.fumaca.push({m:re,t:9})}let oe=0,ue=0,_e=new T;function Pe(G){let re=p.fumaca[oe++%p.fumaca.length];w.localToWorld(_e.copy(Z)),re.m.position.copy(_e),re.t=0,re.vida=G?1.6:1.1,re.m.visible=!0,re.m.scale.setScalar(G?1.3:.8),re.forte=G}let $e=new ht(.08,1,.08),Xe=new ht(.32,.26,.46),Ie=new ht(.03,.16,.1),Ne=F(3100543,.45,.4),Fe=F(14034984,.5),tt=F(7031339,.9),ne=new Ma(1.05,1.35,32);function ft(G,re){let ve=new yt;ve.position.set(_+re*R,.16,G),ve.scale.setScalar(1.35),t.add(ve);let ae=new pe($e,tt);ae.position.y=.5,ve.add(ae);let te=new pe(Xe,Ne);te.position.y=1.08,ve.add(te);let Te=new pe(Ie,Fe);Te.position.set(re*-.18,1.2,.1),ve.add(Te);let Oe=new pe(ne,new xt({color:16765503,transparent:!0,opacity:.8,side:tn,depthWrite:!1}));Oe.rotation.x=-Math.PI/2,Oe.position.y=.03,ve.add(Oe);let Ke=new pe(new Li(.32,.65,4),new xt({color:16765503}));Ke.rotation.x=Math.PI,Ke.position.y=2.3,ve.add(Ke);let Dt={g:ve,z:G,lado:re,x:_+re*R,anel:Oe,seta:Ke,band:Te,feito:!1,t:0};return p.alvos.push(Dt),Dt}function lt(G){t.remove(G.g),G.g.traverse(re=>{re.material&&re.material!==Ne&&re.material!==Fe&&re.material!==tt&&re.material.dispose&&re.material.dispose()})}let Ft=new $n(.75,20),Rt=new xt({color:1380879,transparent:!0,opacity:.92,depthWrite:!1}),Ot=new pt({color:5205903,roughness:.05,metalness:.4,transparent:!0,opacity:.75,depthWrite:!1}),V=new rn(.3,.27,.82,14),mt=F(9212826,.4,.6),Lt=new rn(.33,.33,.06,14);function Et(G,re,ve){let ae;if(G==="buraco")ae=new pe(Ft,Rt),ae.rotation.x=-Math.PI/2,ae.scale.set(1,1.35,1),ae.position.set(ve,.015,re);else if(G==="poca")ae=new pe(Ft,Ot),ae.rotation.x=-Math.PI/2,ae.scale.set(1.5,2.2,1),ae.position.set(ve,.012,re);else{ae=new yt;let Te=new pe(V,mt);Te.position.y=.41,ae.add(Te);let Oe=new pe(Lt,mt);Oe.position.y=.84,ae.add(Oe),ae.position.set(ve,0,re)}t.add(ae);let te={tipo:G,o:ae,x:ve,z:re,raio:G==="poca"?1.1:G==="buraco"?.75:.45,bateu:!1,voa:null};return p.obst.push(te),te}let Re=null,Jt=null;new ci().load("models/jogo/cachorro.glb",G=>{Re=G.scene,Jt=G.animations},void 0,()=>{});function Ze(){if(!Re||p.cachorro)return!1;let G=es(Re);G.traverse(Dt=>{Dt.isMesh&&(Dt.frustumCulled=!1)});let re=new sn().setFromObject(G),ve=re.max.y-re.min.y;G.scale.setScalar(.62/Math.max(.01,ve));let ae=new yt;ae.add(G),t.add(ae);let te=new Di(G),Te=Dt=>Jt.find(Gt=>Gt.name===Dt)||Jt[0],Oe=te.clipAction(Te("galopando"));Oe.play();let Ke=Math.random()<.5?-1:1;return ae.position.set(_+Ke*6.5,.16,p.pos.z+p.dir*16),p.cachorro={g:ae,mixer:te,corre:Oe,t:0,lado:Ke,latido:0,vai:!1},u("\u{1F415} au au!","#fcd34d"),!0}function nt(){let G=r();if(!G)return;let re=G.currentTime;for(let ve=0;ve<2;ve++){let ae=G.createOscillator(),te=G.createGain(),Te=G.createBiquadFilter();ae.type="sawtooth",Te.type="bandpass",Te.frequency.value=900,Te.Q.value=2,ae.frequency.setValueAtTime(520,re+ve*.18),ae.frequency.exponentialRampToValueAtTime(300,re+ve*.18+.1),te.gain.setValueAtTime(0,re+ve*.18),te.gain.linearRampToValueAtTime(.18,re+ve*.18+.01),te.gain.exponentialRampToValueAtTime(.001,re+ve*.18+.12),ae.connect(Te),Te.connect(te),te.connect(o()),ae.start(re+ve*.18),ae.stop(re+ve*.18+.14)}}let P=null;function b(){let G=r();if(!G||P)return;let re=G.createOscillator();re.type="sawtooth";let ve=G.createBiquadFilter();ve.type="lowpass",ve.frequency.value=520;let ae=G.createGain();ae.gain.value=.5;let te=G.createOscillator();te.type="square";let Te=G.createGain();Te.gain.value=.45,te.connect(Te),Te.connect(ae.gain);let Oe=G.createGain();Oe.gain.value=0,re.connect(ve),ve.connect(ae),ae.connect(Oe),Oe.connect(o()),re.start(),te.start(),P={o:re,lfo:te,vol:Oe,a:G}}function K(){if(P){try{P.vol.gain.setTargetAtTime(0,P.a.currentTime,.05);let G=P;setTimeout(()=>{try{G.o.stop(),G.lfo.stop()}catch{}},300)}catch{}P=null}}function ye(){if(!P)return;let G=P.a,re=p.v/E;P.o.frequency.setTargetAtTime(48+re*70,G.currentTime,.08),P.lfo.frequency.setTargetAtTime(7+re*14,G.currentTime,.08),P.vol.gain.setTargetAtTime(p.estado==="anda"||p.estado==="volta"?.045+re*.035:0,G.currentTime,.1)}function le(){f(.5,6e3,3e3,.45,.6);let G=r();if(G)for(let re=0;re<5;re++){let ve=G.createOscillator(),ae=G.createGain();ve.type="sine",ve.frequency.value=2500+Math.random()*3e3;let te=G.currentTime+re*.04+Math.random()*.05;ae.gain.setValueAtTime(.09,te),ae.gain.exponentialRampToValueAtTime(.001,te+.25),ve.connect(ae),ae.connect(o()),ve.start(te),ve.stop(te+.3)}}let Ee=()=>{let G=r();G&&[784,1175].forEach((re,ve)=>{let ae=G.createOscillator(),te=G.createGain();ae.type="triangle",ae.frequency.value=re;let Te=G.currentTime+ve*.09;te.gain.setValueAtTime(.18,Te),te.gain.exponentialRampToValueAtTime(.001,Te+.3),ae.connect(te),te.connect(o()),ae.start(Te),ae.stop(Te+.32)})},ie={},q=["Hips","LeftArm","LeftForeArm","LeftHand","RightArm","RightForeArm","RightHand"];n.obj.traverse(G=>{if(!G.isBone)return;let re=G.name.replace(/^mixamorig:?/,"");q.includes(re)&&!ie[re]&&(ie[re]=G)});let J=new T,me=new T,N=new T,se=new T,j=new T,Se=new at,Me=new at;function Ae(G,re,ve){G.getWorldPosition(J),re.getWorldPosition(me);let ae=me.sub(J).normalize(),te=N.copy(ve).sub(J).normalize();Se.setFromUnitVectors(ae,te),G.getWorldQuaternion(Me),Me.premultiply(Se),G.parent.getWorldQuaternion(Se),G.quaternion.copy(Se.invert().multiply(Me)),G.updateMatrixWorld(!0)}function ke(G,re,ve){let ae=ie[G+"Arm"],te=ie[G+"ForeArm"],Te=ie[G+"Hand"];if(!ae||!te||!Te)return;let Oe=ae.getWorldPosition(new T),Ke=te.getWorldPosition(new T),Dt=Te.getWorldPosition(new T),Gt=Oe.distanceTo(Ke),Ln=Ke.distanceTo(Dt),y=se.copy(re).sub(Oe),C=y.length();C=Math.min(C,(Gt+Ln)*.995),y.normalize();let L=(Gt*Gt-Ln*Ln+C*C)/(2*C),U=Math.sqrt(Math.max(0,Gt*Gt-L*L)),k=j.copy(ve).sub(Oe);k.addScaledVector(y,-k.dot(y)).normalize();let ce=Oe.clone().addScaledVector(y,L).addScaledVector(k,U);Ae(ae,te,ce),Ae(te,Te,re)}function rt(){p.ativo=!0,w.visible=!0,p.dir=1,p.v=0,p.x=1,p.pos.set(_+1,0,g+14),p.estado="anda",p.t=0,p.desceu=!1;for(let G of p.alvos)lt(G);p.alvos=[];for(let G of p.obst)t.remove(G.o);p.obst=[],p.ultObst=p.pos.z,p.ultAlvo=p.pos.z,n.pos.copy(p.pos),n.yaw=0,n.yawAlvo=0,l("pose_sentado_homem",.01,1),b(),d()}function we(){p.ativo=!1,w.visible=!1,K(),n.cenaLivre=!1;for(let G of p.alvos)lt(G);p.alvos=[];for(let G of p.obst)t.remove(G.o);p.obst=[];for(let G of p.jornais)t.remove(G.o);p.jornais=[],p.cachorro&&(t.remove(p.cachorro.g),p.cachorro=null),n.obj.rotation.z=0}let qe=9.8,ut=.78;function De(G,re){if(p.estado!=="anda"||!re&&p.cdJogo>0)return;p.cdJogo=.55;let ve=G||null;if(!ve){let L=1e9;for(let U of p.alvos){if(U.feito)continue;let k=(U.z-p.pos.z)*p.dir;k>-3&&k<22&&k<L&&(L=k,ve=U)}}let ae=ve?ve.lado:Math.random()<.5?1:-1,te=new T(p.pos.x+ae*.35,1.35,p.pos.z),Te=ve?ve.x:_+ae*9.85,Oe=ve?.3:1.9,Ke=ut,Dt=(Te-te.x)/Ke,Gt=re&&ve?(ve.z-te.z)/Ke:p.v*p.dir,Ln=(Oe-te.y+.5*qe*Ke*Ke)/Ke,y=new pe(Q,Ce);y.position.copy(te),t.add(y),p.jornais.push({o:y,v:new T(Dt,Ln,Gt),t:0,dur:Ke,alvo:ve,janela:!ve,lado:ae,auto:re}),p.joga={t:0,lado:ae},f(.25,600,1800,.3,1.2);let C=xe[(c.entregas+p.jornais.length)%xe.length];C&&(C.visible=!1,setTimeout(()=>{C.visible=!0},900))}function At(G){let re=G.o.position;if(G.janela){le(),u("\u{1F4A5} vidra\xE7a!","#fca5a5"),p.vidros=(p.vidros||0)+1,setTimeout(()=>t.remove(G.o),600);return}if(G.alvo&&(G.auto||G.quem!=null)){G.alvo.feito||nn(G.alvo,G.quem),t.remove(G.o);return}let ve=null;for(let ae of p.alvos)if(!ae.feito&&Math.abs(ae.z-re.z)<2.3&&Math.abs(ae.x-re.x)<1.8){ve=ae;break}ve?(nn(ve,G.quem),t.remove(G.o)):(u("\u{1F62C} errou","#e5e7eb"),setTimeout(()=>t.remove(G.o),2500))}function nn(G,re){G.feito=!0,G.t=0,G.band.rotation.x=Math.PI/2,G.band.position.y=1.1,c.entregas++,Ee(),d(),m(),u("\u{1F4F0} "+(re?"+1 "+re:"entregue!"),"#fde68a"),c.entregas>=c.metaE&&!c.fim&&e.fimEntregas()}function Jn(G){p.estado==="anda"&&(p.estado="queda",p.t=0,p.vQueda=Math.max(3,p.v),p.v=0,p.motoQueda=!0,a(),l("caindo_de_cara",.08,1.35),u(G==="cachorro"?"\u{1F415} mordeu!":G==="lata"?"\u{1F5D1}\uFE0F pou!":"\u{1F573}\uFE0F buraco!","#fca5a5"))}function Vr(){let G={acel:1,freia:0,lat:0,joga:null},re=0;for(let ae of p.obst){let te=(ae.z-p.pos.z)*p.dir;if(te>0&&te<14&&Math.abs(ae.x-p.pos.x)<ae.raio+.9&&ae.tipo!=="poca"){re=ae.x-_>0?-1.6:1.6;break}}let ve=_+re-p.pos.x;G.lat=Math.abs(ve)>.2?Math.sign(ve):0;for(let ae of p.alvos){if(ae.feito||ae.mirado)continue;let te=(ae.z-p.pos.z)*p.dir;if(te>0&&Math.abs(te-p.v*ut)<1.2){ae.mirado=!0,G.joga=ae;break}}return p.cachorro&&!p.cachorro.vai&&(G.acel=1),G}let Vi=new T;function sr(G,re){if(!p.ativo)return;p.t+=G,p.cdJogo-=G,n.cenaLivre=!0;let ve=performance.now();if(p.esperaCena&&(p.v=Math.max(0,p.v-12*G),p.v===0&&!p.desceu&&as()),p.desceu){l("parado",.25,1),!p.esperaCena&&p.t>1&&cs();return}let ae=0,te=0,Te=0;if(re.piloto){let Oe=Vr();ae=Oe.acel,Te=Oe.lat,Oe.joga&&De(Oe.joga,!0)}else ae=re.w,te=re.s,Te=re.a-re.d;if(re.acao&&De(null,!1),p.estado==="anda"){let Oe=ve<c.boost?I:E;te?p.v=Math.max(0,p.v-11*G):ae?p.v=Math.min(Oe,p.v+(ve<c.boost?8:4.5)*G):p.v=Math.max(0,p.v-2.2*G),p.v>Oe&&(p.v=Math.max(Oe,p.v-6*G)),p.derrapa>0&&(p.derrapa-=G,Te+=Math.sin(p.t*18)*.9),p.x=Math.max(-M,Math.min(M,p.x+Te*p.dir*3.6*G*Math.min(1,.35+p.v/6))),p.pos.z+=p.dir*p.v*G,p.pos.x=_+p.x,p.inclina+=(-Te*.28*Math.min(1,p.v/5)-p.inclina)*Math.min(1,G*6),(p.dir>0&&p.pos.z>x||p.dir<0&&p.pos.z<g)&&(p.estado="volta",p.t=0,p.yaw0=p.dir>0?0:Math.PI);for(let Ke of p.obst){if(Ke.bateu)continue;let Dt=Math.abs(Ke.z-p.pos.z),Gt=Math.abs(Ke.x-p.pos.x);Dt<Ke.raio+.55&&Gt<Ke.raio+.3&&(Ke.bateu=!0,Ke.tipo==="poca"?(p.derrapa=1.1,p.v*=.65,f(.4,900,400,.35,.7),u("\u{1F4A6} escorregou","#93c5fd")):Ke.tipo==="buraco"?p.v>3.5?Jn("buraco"):(p.v*=.4,a()):(Ke.voa={v:new T((Math.random()-.5)*3,4,p.dir*p.v*.8),r:0},p.v>2.5?Jn("lata"):a()))}(ue-=G)<=0&&(ue=ve<c.boost?.05:p.v>.5?.11:.35,Pe(ve<c.boost))}else if(p.estado==="volta"){let Oe=Math.min(1,p.t/1.4);p.v=0,n.yaw=p.yaw0+Math.PI*Oe,n.yawAlvo=n.yaw,Oe>=1&&(p.dir*=-1,p.estado="anda",p.t=0,p.pos.z=Math.max(g+.5,Math.min(x-.5,p.pos.z)))}else p.estado==="queda"&&(p.t<.7&&(p.pos.z+=p.dir*p.vQueda*.55*G),p.t>1.7&&p.passo!==2&&(p.passo=2,l("levantando_do_chao",.2,2.5)),p.t>5.1&&(p.estado="anda",p.passo=0,p.t=0,l("pose_sentado_homem",.25,1)));p.estado==="anda"&&(l("pose_sentado_homem",.25,1),n.yaw=p.dir>0?-p.inclina*.4:Math.PI-p.inclina*.4),n.pos.copy(p.pos),bi(),ye()}function as(){p.desceu=!0,p.t=0,K(),n.pos.set(_+(p.dir>0?-1:1)*4.6,.16,p.pos.z),n.yaw=p.dir>0?0:Math.PI}function cs(){p.desceu=!1,p.estado="anda",p.t=0,p.v=0,n.pos.copy(p.pos),b(),l("pose_sentado_homem",.2,1)}function bi(){let G=p.pos.z,re=p.dir,ve=te=>te>g+4&&te<x-4,ae=p.alvos.filter(te=>!te.feito&&(te.z-G)*re>-4).length;if(ae<3&&c.entregas+ae<c.metaE+2){let te=Math.max((p.ultAlvo-G)*re,8)+8+Math.random()*12;te=G+re*te;for(let Te=0;Te<6&&A(te);Te++)te+=re*6;ve(te)&&!A(te)?(ft(te,Math.random()<.5?-1:1),p.ultAlvo=te):ve(te)||(p.ultAlvo=G)}if((G-p.ultObst)*re>17+Math.random()*10){let te=G+re*(26+Math.random()*10);if(ve(te)){let Te=Math.random(),Oe=Te<.42?"buraco":Te<.72?"poca":"lata",Ke=_+(Math.random()*2-1)*(M-.3);Et(Oe,te,Ke),Math.random()<.12&&!p.cachorro&&Ze()}p.ultObst=G}for(let te=p.alvos.length-1;te>=0;te--){let Te=p.alvos[te];((Te.z-G)*re<-18||Te.feito&&Te.t>2.5)&&(lt(Te),p.alvos.splice(te,1))}for(let te=p.obst.length-1;te>=0;te--){let Te=p.obst[te];((Te.z-G)*re<-20||Math.abs(Te.z-G)>70)&&(t.remove(Te.o),p.obst.splice(te,1))}}i.anima(G=>{if(!p.ativo)return!0;let re=performance.now(),ve=n.estado==="andar"&&!p.desceu&&p.estado!=="queda";if(p.estado==="queda"){let te=Math.min(1,p.t/.45);w.rotation.set(0,p.dir>0?0:Math.PI,(p.dir>0?1:-1)*1.35*te),p.t<1.2&&(w.position.z+=p.dir*Math.max(0,1-p.t/1.2)*p.vQueda*.6*G),p.motoQueda&&(p.motoQueda=!1,w.position.set(p.pos.x,0,p.pos.z-p.dir*.2))}else p.desceu||n.estado!=="andar"?(w.position.set(p.pos.x,0,p.pos.z),w.rotation.set(0,p.dir>0?0:Math.PI,.12)):(w.position.set(p.pos.x,0,p.pos.z),w.rotation.set(0,n.yaw,p.inclina));for(let te of Y)te.rotation.x+=p.v*G/.3;if(ve){if(w.updateMatrixWorld(!0),n.obj.position.set(p.pos.x,0,p.pos.z).addScaledVector(Vi.set(Math.sin(n.yaw),0,Math.cos(n.yaw)),-.1),n.obj.rotation.set(0,n.yaw,0),n.obj.rotateZ(p.inclina*.9),n.obj.updateMatrixWorld(!0),ie.Hips){let Te=ie.Hips.getWorldPosition(J).y;n.obj.position.y+=.8-Te,n.obj.updateMatrixWorld(!0)}let te=N;for(let[Te,Oe]of[[0,"Right"],[1,"Left"]]){let Ke=w.localToWorld(de[Te].clone());if(p.joga&&p.joga.lado<0==(p.dir>0?Oe==="Right":Oe==="Left")){let Gt=p.joga.t,Ln=ie[Oe+"Arm"]?ie[Oe+"Arm"].getWorldPosition(new T):Ke,y=new T(p.joga.lado*.7,.15,.1*p.dir).add(Ln),C=new T(p.joga.lado*.25,.45,-.25*p.dir).add(Ln);Gt<.14?Ke.lerp(C,Gt/.14):Gt<.32?Ke.copy(C).lerp(y,(Gt-.14)/.18):Ke.copy(y).lerp(Ke,Math.min(1,(Gt-.32)/.3))}let Dt=w.localToWorld(new T(Te===0?-.7:.7,.5,-.3));ke(Oe,Ke,Dt)}p.joga&&(p.joga.t+=G)>.7&&(p.joga=null)}else p.estado==="queda"&&n.estado==="andar"&&(n.obj.position.set(n.pos.x,0,n.pos.z),n.obj.rotation.set(0,n.yaw,0));for(let te=p.jornais.length-1;te>=0;te--){let Te=p.jornais[te];if(Te.t+=G,Te.t>=Te.dur){p.jornais.splice(te,1),At(Te);continue}Te.o.position.addScaledVector(Te.v,G),Te.v.y-=qe*G,Te.o.rotation.x+=G*12,Te.o.rotation.y+=G*3}for(let te of p.alvos)te.t+=G,te.feito?(te.seta.visible=!1,te.anel.material.color.set(4906624),te.anel.material.opacity=Math.max(0,.8-te.t*.4)):(te.anel.material.opacity=.45+.4*Math.sin(te.t*6),te.seta.position.y=2.3+Math.sin(te.t*4)*.15,te.seta.rotation.y+=G*2);for(let te of p.obst)te.voa&&(te.o.position.addScaledVector(te.voa.v,G),te.voa.v.y-=qe*G,te.o.rotation.x+=G*8,te.o.position.y<0&&(te.o.position.y=0,te.voa.v.set(0,0,0),te.voa=null,te.o.rotation.set(Math.PI/2,0,0),te.o.position.y=.3));for(let te of p.fumaca){if(te.t>8)continue;te.t+=G;let Te=te.t/te.vida;if(Te>=1){te.m.visible=!1,te.t=9;continue}te.m.position.y+=G*.5,te.m.position.z-=p.dir*G*.4,te.m.scale.setScalar((te.forte?1.3:.8)+Te*2.2),te.m.material.opacity=(te.forte?.65:.45)*(1-Te)}let ae=p.cachorro;if(ae){ae.t+=G,ae.mixer.update(G);let te=ae.vai?me.set(_+ae.lado*9,0,ae.g.position.z+p.dir*4):me.set(p.pos.x+ae.lado*.5,0,p.pos.z-p.dir*.9),Te=te.x-ae.g.position.x,Oe=te.z-ae.g.position.z,Ke=Math.hypot(Te,Oe),Dt=ae.vai?7:Math.min(9.5,Math.max(6.5,p.v+1.5));Ke>.1&&(ae.g.position.x+=Te/Ke*Math.min(Ke,Dt*G),ae.g.position.z+=Oe/Ke*Math.min(Ke,Dt*G),ae.g.rotation.y=Math.atan2(Te,Oe)),(ae.latido-=G)<=0&&(ae.latido=.7+Math.random()*.6,ae.vai||nt()),!ae.vai&&Ke<1&&p.v<5&&p.estado==="anda"&&ve&&(Jn("cachorro"),ae.vai=!0,ae.t=0),!ae.vai&&ae.t>8&&(ae.vai=!0,ae.t=0,u("\u{1F415} desistiu","#e5e7eb")),ae.vai&&ae.t>3&&(t.remove(ae.g),p.cachorro=null)}return!0});function ls(G){if(!p.ativo)return!1;if(G.evento)return p.esperaCena=performance.now(),!0;let re=(G.nome||"").slice(0,16),ve=String(G.gift||"");if(/^gg$/i.test(ve.trim()))return Ze()||(Et("buraco",p.pos.z+p.dir*12,p.pos.x),u("\u{1F573}\uFE0F "+re,"#fca5a5")),!0;if(c.fim)return!0;let ae=Math.max(0,c.metaE-c.entregas);if(!ae)return!0;let te=Math.max(1,Math.min(ae,Number(G.valor)||Number(G.qtd)||1)),Te=0;for(let Oe=0;Oe<Math.min(te,6);Oe++)setTimeout(()=>{if(!p.ativo)return;let Ke=p.alvos.find(y=>!y.feito&&!y.mirado&&(y.z-p.pos.z)*p.dir>2);if(!Ke){let y=p.pos.z+p.dir*(10+Oe*3);A(y)&&(y+=p.dir*14),Ke=ft(y,Oe%2?1:-1)}Ke.mirado=!0;let Dt=new T(p.pos.x,1.4,p.pos.z),Gt=1.1,Ln=new pe(Q,Ce);Ln.position.copy(Dt),t.add(Ln),p.jornais.push({o:Ln,v:new T((Ke.x-Dt.x)/Gt,(.3-Dt.y+.5*qe*Gt*Gt)/Gt,(Ke.z-Dt.z)/Gt),t:0,dur:Gt,alvo:Ke,janela:!1,quem:re||""})},Oe*250),Te++;return te>Te&&setTimeout(()=>{for(let Oe=Te;Oe<te&&c.entregas<c.metaE;Oe++)c.entregas++;d(),m(),c.entregas>=c.metaE&&!c.fim&&e.fimEntregas()},Te*250+1300),!0}let us=!1;setInterval(()=>{if(!(!p.ativo||!p.esperaCena)){if(!us&&performance.now()-p.esperaCena>4e4){p.esperaCena=!1;return}n.estado==="evento"?us=!0:us&&n.estado==="andar"&&(us=!1,p.esperaCena=!1,p.t=0)}},300);function kr(G,re){let ve=p.dir,ae=p.estado==="volta"?0:1;return p.desceu?(G.set(n.pos.x-ve*1.5,2.4,n.pos.z+ve*5.5),re.set(n.pos.x,1.2,n.pos.z),[G,re]):p.estado==="queda"?(G.set(p.pos.x-ve*2.2,2.6,p.pos.z+ve*5.5),re.set(p.pos.x,.6,p.pos.z),[G,re]):(G.set(p.pos.x+ve*.8*ae,4.6,p.pos.z-ve*7.4),re.set(p.pos.x+ve*.2,.9,p.pos.z+ve*9),[G,re])}return{M:p,entra:rt,sai:we,mover:sr,camera:kr,presente:ls,soltaCachorro:Ze,jogaJornal:()=>De(null,!1),RX:_}}var tg=["correndo","correndo_com_caixa","carregando_caixa","parado","pegando_objeto","arremessando","pulo","tropecando","comemorando","pose_sentado_homem","caindo_de_cara","levantando_do_chao","sentado_vitoria"],hS=new Set(["pegando_objeto","arremessando","pulo","tropecando","comemorando","caindo_de_cara","levantando_do_chao","sentado_vitoria"]);function ng(i){let{scene:e,tio:t,trocar:n,nodePos:s,texturaJornal:r,criaCaminhao:o,batida:a,ctxSom:c,saida:l,relata:u,poeira:h,qs:d}=i,f=s(2),m=f+4.95,_=f+8.5,g=new T(f+3.6,0,s(2)-37.5),x=new T(g.x,0,g.z+3),M=new T(m+.2,.16,x.z+1.5),R=new T(f+9.35,.16,s(2)-21),E=new T(_-.05,.16,R.z),I=M.z-.6,A=E.z+1.6,p=f+7,w=(()=>{try{return JSON.parse(localStorage.getItem("tioTrabalho")||"{}")}catch{return{}}})(),S={nivel:Math.max(1,w.nivel|0)||1,feitos:Math.max(0,w.feitos|0),carregando:null,estado:"livre",t:0,chao:[],voos:[],fim:!1,piloto:0,boost:0,prontoAnim:!1},F=y=>Math.min(40,20+(y-1)*5),z=y=>Math.min(30,15+(y-1)*3);S.meta=F(S.nivel),S.feitos>=S.meta&&(S.feitos=0),S.fase=w.fase==="moto"?"moto":"jornal",S.metaE=z(S.nivel),S.entregas=Math.min(S.metaE-1,Math.max(0,w.entregas|0));let O=()=>{try{localStorage.setItem("tioTrabalho",JSON.stringify({nivel:S.nivel,feitos:S.feitos,fase:S.fase,entregas:S.entregas}))}catch{}},H=null,D=.548/104.3,X=new at().setFromAxisAngle(new T(1,0,0),-Math.PI/2),W=new at;function B(y){for(let C of y.tracks){let L=C.values;if(/Hips\.position$/.test(C.name)){for(let U=0;U<L.length;U+=3){let k=L[U],ce=L[U+1],be=L[U+2];L[U]=D*k,L[U+1]=D*be,L[U+2]=-D*ce}for(let U=3;U<L.length;U+=3)L[U]=L[0],L[U+1]=L[1]}else if(/Hips\.quaternion$/.test(C.name))for(let U=0;U<L.length;U+=4)W.fromArray(L,U),W.premultiply(X),W.toArray(L,U)}return y}let $=new ci,Y=tg.length;for(let y of tg)$.load("models/jogo/"+y+".glb",C=>{let L=B(C.animations[0]);L.name=y;let U=t.mixer.clipAction(L);t.acts[y]=U,hS.has(y)&&(U.setLoop(js,1),U.clampWhenFinished=!0),--Y===0&&(S.prontoAnim=!0,console.log("anima\xE7\xF5es do trabalho prontas"))},void 0,C=>{u("anima\xE7\xE3o do trabalho falhou: "+y+" "+(C&&C.message)),--Y===0&&(S.prontoAnim=!0)});function Q(y){let C=document.createElement("canvas");C.width=256,C.height=128;let L=C.getContext("2d");if(y){L.fillStyle="#efe9db",L.fillRect(0,0,256,128),L.fillStyle="#1f3b73",L.fillRect(0,0,256,18),L.fillStyle="#b3242a",L.font="bold 30px Georgia, serif",L.textAlign="center",L.fillText("JORNAL",128,52),L.fillStyle="#333";for(let k=0;k<6;k++)L.fillRect(18,66+k*9,100,4),L.fillRect(138,66+k*9,100,4)}else{L.fillStyle="#e9e2d0",L.fillRect(0,0,256,128);for(let k=0;k<128;k+=3)L.fillStyle=k%6?"#d8cfb9":"#f6f1e4",L.fillRect(0,k,256,1.5)}L.fillStyle="#7a5a33",L.fillRect(120,0,16,128),y&&L.fillRect(0,56,256,14);let U=new In(C);return U.colorSpace=It,U}let he=new ht(.5,.26,.38),Ce=new pt({map:Q(!1),roughness:.85}),xe=new pt({map:Q(!0),roughness:.8}),Z=[Ce,Ce,xe,Ce,Ce,Ce],de=()=>{let y=new pe(he,Z);return y.castShadow=!1,e.add(y),y},fe=y=>{y&&y.parent&&y.parent.remove(y)},ee=new yt;ee.position.copy(R),e.add(ee);{let y=new pt({color:9069111,roughness:.9});for(let ce of[-.42,0,.42]){let be=new pe(new ht(1.2,.05,.22),y);be.position.set(0,.13,ce),ee.add(be)}for(let ce of[-.5,0,.5]){let be=new pe(new ht(.14,.11,1.06),y);be.position.set(ce,.055,0),ee.add(be)}let C=document.createElement("canvas");C.width=256,C.height=96;let L=C.getContext("2d");L.fillStyle="#1f3b73",L.fillRect(0,0,256,96),L.fillStyle="#fff",L.font="bold 34px Arial",L.textAlign="center",L.fillText("JORNAL",128,44),L.font="bold 22px Arial",L.fillText("DO BAIRRO",128,78);let U=new In(C);U.colorSpace=It;let k=new pe(new vn(.9,.34),new pt({map:U,roughness:.6}));k.position.set(0,1.75,-.66),ee.add(k);for(let ce of[-1,1]){let be=new pe(new ht(.05,1.6,.05),y);be.position.set(ce*.4,.9,-.66),ee.add(be)}}let oe=16,ue=new Bn(he,Z,oe);ue.position.copy(R),e.add(ue);let _e=new it,Pe=new T,$e=new T(1,1,1),Xe=new at,Ie=new Yn;function Ne(y){let C=Math.floor(y/4),L=y%4;return Pe.set(L%2?.27:-.27,.29+C*.27,L<2?-.2:.2)}let Fe=()=>Math.max(0,S.meta-S.feitos-(S.carregando?1:0)-S.chao.length-S.voos.filter(y=>y.paraCaminhao).length);function tt(){let y=Math.min(oe,Fe());for(let C=0;C<y;C++)Ie.set(0,(C*37%7-3)*.03,0),Xe.setFromEuler(Ie),_e.compose(Ne(C),Xe,$e),ue.setMatrixAt(C,_e);ue.count=y,ue.instanceMatrix.needsUpdate=!0}let ne=null,ft=null;function lt(){let y=o(),C=y.children[0],L=C.material.slice();L[5]=new xt({visible:!1}),C.material=L;let U=new pe(new ht(2.18,2.28,4.1),new pt({color:8020552,roughness:1,side:Mn}));U.position.copy(C.position),y.add(U);let k=[];for(let ce of[-1,1]){let be=new yt;be.position.set(ce*1.15,1.85,-3),y.add(be);let ge=new pe(new ht(1.12,2.3,.05),new pt({color:15328211,roughness:.7}));ge.position.set(-ce*.56,0,0),be.add(ge),be.rotation.y=ce*1.95,k.push(be)}y.userData.portas=k,ft=new Bn(he,Z,64),ft.count=0,y.add(ft),y.position.copy(g),y.rotation.y=Math.PI,e.add(y),ne=y,Rt()}function Ft(y){let C=Math.floor(y/16),L=y%16,U=Math.floor(L/4),k=L%4;return Pe.set(-.8+k*.53,.78+C*.27,.95-U*.52)}function Rt(){if(!ft)return;let y=Math.min(64,S.feitos);for(let C=0;C<y;C++)Ie.set(0,(C*53%5-2)*.05,0),Xe.setFromEuler(Ie),_e.compose(Ft(C),Xe,$e),ft.setMatrixAt(C,_e);ft.count=y,ft.instanceMatrix.needsUpdate=!0}let Ot=y=>y.set(g.x,1.55,x.z-.7);function V(y,C,L,U,k=1){let ce=c();if(!ce)return;let be=Math.floor(ce.sampleRate*y),ge=ce.createBuffer(1,be,ce.sampleRate),Le=ge.getChannelData(0);for(let ze=0;ze<be;ze++)Le[ze]=(Math.random()*2-1)*Math.pow(1-ze/be,1.4);let Be=ce.createBufferSource();Be.buffer=ge;let et=ce.createBiquadFilter();et.type="bandpass",et.Q.value=k,et.frequency.setValueAtTime(C,ce.currentTime),et.frequency.exponentialRampToValueAtTime(L,ce.currentTime+y);let gt=ce.createGain();gt.gain.value=U,Be.connect(et),et.connect(gt),gt.connect(l()),Be.start()}let mt=()=>V(.25,2400,1200,.5,.8),Lt=()=>V(.35,500,2e3,.35,1.2);function Et(){let y=c();if(!y)return;let C=y.currentTime;[523,659,784,1047].forEach((L,U)=>{let k=y.createOscillator(),ce=y.createGain();k.type="triangle",k.frequency.value=L,ce.gain.setValueAtTime(0,C+U*.13),ce.gain.linearRampToValueAtTime(.22,C+U*.13+.02),ce.gain.exponentialRampToValueAtTime(.001,C+U*.13+(U===3?.9:.3)),k.connect(ce),ce.connect(l()),k.start(C+U*.13),k.stop(C+U*.13+1)})}let Re=()=>{let y=c();if(!y)return;let C=y.createOscillator(),L=y.createGain();C.type="square",C.frequency.value=1150,L.gain.setValueAtTime(.06,y.currentTime),L.gain.setValueAtTime(0,y.currentTime+.22),C.connect(L),L.connect(l()),C.start(),C.stop(y.currentTime+.25)},Jt=()=>{let y=c();if(!y)return;let C=y.createOscillator(),L=y.createGain();C.type="sine",C.frequency.setValueAtTime(880,y.currentTime),C.frequency.exponentialRampToValueAtTime(1320,y.currentTime+.08),L.gain.setValueAtTime(.18,y.currentTime),L.gain.exponentialRampToValueAtTime(.001,y.currentTime+.35),C.connect(L),L.connect(l()),C.start(),C.stop(y.currentTime+.4)},Ze=document.getElementById("placa"),nt=document.getElementById("jogo-banner"),P=document.getElementById("jogo-pops");function b(){Ze&&(Ze.innerHTML=S.fase==="moto"?`\u{1F6F5} DIA ${S.nivel} \xB7 ENTREGAS <b>${S.entregas}/${S.metaE}</b>`:`\u{1F4F0} DIA ${S.nivel} <b>${S.feitos}/${S.meta}</b>`)}let K=document.getElementById("jogo-fade");function ye(y){if(!K)return y();K.classList.add("mostra"),setTimeout(()=>{try{y()}finally{setTimeout(()=>K.classList.remove("mostra"),250)}},550)}function le(y,C){if(!P)return;let L=document.createElement("div");L.className="pop",L.textContent=y,C&&(L.style.color=C),L.style.left=30+Math.random()*40+"%",P.appendChild(L),setTimeout(()=>L.remove(),2600)}function Ee(y,C=4500){nt&&(nt.innerHTML=y,nt.classList.add("mostra"),clearTimeout(Ee.t),Ee.t=setTimeout(()=>nt.classList.remove("mostra"),C))}let ie={w:0,a:0,s:0,d:0},q={w:0,a:0,s:0,d:0},J=!1,me=0,N={w:"w",arrowup:"w",a:"a",arrowleft:"a",s:"s",arrowdown:"s",d:"d",arrowright:"d"};addEventListener("keydown",y=>{let C=y.key.toLowerCase();N[C]?(ie[N[C]]=1,me=performance.now(),y.preventDefault()):C===" "||C==="spacebar"?(y.repeat||(J=!0),me=performance.now(),y.preventDefault()):C==="p"&&!y.repeat&&j(!S.piloto)}),addEventListener("keyup",y=>{let C=y.key.toLowerCase();N[C]&&(ie[N[C]]=0)}),addEventListener("blur",()=>{ie.w=ie.a=ie.s=ie.d=0});function se(y){y&&(y.k&&y.k in q&&(q[y.k]=y.v?1:0,me=performance.now(),y.v&&(q.t=performance.now())),y.acao&&(J=!0,me=performance.now()),"piloto"in y&&j(!!y.piloto),(y.fase==="moto"||y.fase==="jornal")&&ve(y.fase))}setInterval(()=>{q.t&&performance.now()-q.t>4e3&&(q.w||q.a||q.s||q.d)&&(q.w=q.a=q.s=q.d=0)},1e3);function j(y){S.piloto=y?performance.now()+10*6e4:0;try{window.__sock&&window.__sock.emit("jogoPiloto",{on:!!y,ate:S.piloto?Date.now()+10*6e4:0})}catch{}console.log("piloto autom\xE1tico",y?"ligado (10 min)":"desligado")}let Se=new T,Me=new T,Ae=new T,ke="";function rt(y,C=.18,L=1){let U=t.acts[y];U&&((ke!==y||!U.isRunning())&&(n(y,C),ke=y),U.timeScale=L)}let we=(y,C)=>Math.hypot(t.pos.x-y.x,t.pos.z-y.z)<C,qe=()=>t.pos.x>E.x-1.6&&Math.abs(t.pos.z-E.z)<1.5,ut=()=>we(M,1.9);function De(){if(!(S.estado!=="livre"||S.fim)){if(!S.carregando){let y=S.chao.find(C=>Math.hypot(C.position.x-t.pos.x,C.position.z-t.pos.z)<1.3);return y?nn(y):qe()&&Fe()>0?nn(null):Vr()}if(ut())return Jn();Vi()}}function At(y){t.yawAlvo=Math.atan2(y.x-t.pos.x,y.z-t.pos.z)}function nn(y){S.estado="pegar",S.t=0,S.doChao=y,At(y?y.position:R),rt("pegando_objeto",.15,1.6)}function Jn(){S.estado="jogar",S.t=0,At(x),rt("arremessando",.15,1.35)}function Vr(){S.estado="pular",S.t=0,rt("pulo",.1,1.05)}function Vi(){let y=S.carregando;y&&(S.carregando=null,S.voos.push({obj:y,de:y.position.clone(),para:new T(t.pos.x+Math.sin(t.yaw)*.5,.29,t.pos.z+Math.cos(t.yaw)*.5),t:0,dur:.35,h:.1,fim:C=>{C.rotation.set(0,t.yaw+.3,0),S.chao.push(C)}}))}function sr(y){if(!S.fim){if(S.estado!=="livre"||!S.prontoAnim){S.carregando&&Vi();return}if(S.estado="tropeco",S.t=0,rt("tropecando",.12,1.15),S.carregando){let C=S.carregando;S.carregando=null;let L=Se.set(Math.sin(t.yaw),0,Math.cos(t.yaw));S.voos.push({obj:C,de:C.position.clone(),para:new T(as(t.pos.x+L.x*1.6),.29,cs(t.pos.z+L.z*1.6)),t:0,dur:.6,h:.7,fim:U=>{U.rotation.set(0,Math.random()*3,0),S.chao.push(U),a()}})}y&&le("\u{1F635} "+y,"#fca5a5")}}let as=y=>Math.max(m,Math.min(_,y)),cs=y=>Math.max(I,Math.min(A,y));function bi(y=0,C){let L=de();L.visible=!1;let U=R.clone().add(Me.set((Math.random()-.5)*.5,1.1,0)),k=Ot(new T).add(Me.set((Math.random()-.5)*.8,0,-.5));S.voos.push({obj:L,de:U,para:k,t:-y,dur:1.4,h:4.5,gira:!0,paraCaminhao:!0,fim:ce=>{fe(ce),ls(),C&&C()}})}function ls(){S.feitos++,a(),Rt(),b(),O(),S.feitos>=S.meta&&!S.fim&&kr()}function us(y){if(S.feitos<=0||S.fim)return sr(y);S.feitos--,Rt(),b(),O();let C=de(),L=Ot(new T),U=R.clone().add(Me.set(0,.6,0));S.voos.push({obj:C,de:L,para:U,t:0,dur:1.2,h:3,gira:!0,fim:k=>{fe(k),tt()}}),le("\u{1F4F0} \u22121 "+(y||""),"#fca5a5")}function kr(){S.fim=!0,O(),setTimeout(()=>{S.carregando&&Vi(),S.estado="comemora",S.t=0,rt("comemorando",.2,1),Et(),Ee(`\u{1F389} DIA ${S.nivel} CONCLU\xCDDO!<small>${S.meta} pacotes no caminh\xE3o</small>`,6e3)},600);let y=0,C=ne.userData.portas,L=ne.position.z;i.anima(U=>{y+=U;let k=Math.min(1,y/1.2);if(C.forEach((ce,be)=>{ce.rotation.y=(be?1:-1)*1.95*(1-k)}),y>2.2){let ce=y-2.2;ne.position.z=L-2.4*ce*ce;for(let be of ne.userData.rodas)be.rotation.x+=U*ce*6}if(y>8)return G(),!1})}function G(){ye(()=>{for(let y of S.chao)fe(y);S.chao=[],S.fase="moto",S.entregas=0,S.metaE=z(S.nivel),S.fim=!1,S.estado="livre",ne.position.copy(g),ne.visible=!0,H.entra(),O(),b(),setTimeout(()=>Ee(`\u{1F6F5} HORA DAS ENTREGAS!<small>meta: ${S.metaE} jornais nas caixas de correio</small>`,4e3),600)})}function re(){S.fim=!0,O(),rt("sentado_vitoria",.2,1),Et(),Ee(`\u{1F389} DIA ${S.nivel} CONCLU\xCDDO!<small>${S.metaE} jornais entregues</small>`,5500),setTimeout(()=>ye(()=>{H.sai(),S.fase="jornal",t.pos.set((m+_)/2,.16,E.z-2),t.yaw=0,t.yawAlvo=0,S.estado="livre",ae()}),4500)}function ve(y){y===S.fase||!H||ye(()=>{if(S.fim=!1,S.estado="livre",y==="moto"){S.carregando&&(fe(S.carregando),S.carregando=null);for(let C of S.chao)fe(C);S.chao=[],S.fase="moto",S.metaE=z(S.nivel),S.entregas>=S.metaE&&(S.entregas=0),H.entra()}else H.sai(),S.fase="jornal",ne.position.copy(g),ne.userData.portas.forEach((C,L)=>{C.rotation.y=(L?1:-1)*1.95}),t.pos.set((m+_)/2,.16,E.z-2),t.yaw=0,t.yawAlvo=0,tt(),Rt();O(),b()})}function ae(){S.nivel++,S.meta=F(S.nivel),S.feitos=0,S.fim=!1;for(let U of S.chao)fe(U);S.chao=[],O(),b(),tt(),ne.userData.portas.forEach((U,k)=>{U.rotation.y=(k?1:-1)*1.95}),Rt();let y=0,C=0,L=g.z-60;ne.position.set(g.x,0,L),i.anima(U=>{y+=U;let k=Math.min(1,y/6),ce=1-Math.pow(1-k,3);k<.95&&(C-=U)<=0&&(C=.55,Re()),ne.position.z=L+(g.z-L)*ce;for(let be of ne.userData.rodas)be.rotation.x-=U*(1-ce)*10;if(k>=1)return Ee(`\u{1F4F0} DIA ${S.nivel}<small>meta: ${S.meta} pacotes</small>`,3500),!1})}function te(y){if(!S.prontoAnim){rt("parado");return}if(S.fase==="moto"&&H){H.M.ativo||H.entra();let ge=performance.now();S.piloto&&ge>S.piloto&&j(!1);let Le=ie.w||ie.a||ie.s||ie.d||q.w||q.a||q.s||q.d,Be={w:ie.w||q.w,a:ie.a||q.a,s:ie.s||q.s,d:ie.d||q.d,acao:J,piloto:!!S.piloto&&!Le&&ge-me>1500};J=!1,S.fim?(t.pos.copy(H.M.pos),H.M.v=Math.max(0,H.M.v-8*y)):H.mover(y,Be);return}S.t+=y,(t.pos.x<m-.3||t.pos.x>_+.3||t.pos.z<I-.3||t.pos.z>A+.3)&&(t.pos.x=as(t.pos.x),t.pos.z=cs(t.pos.z),t.pos.y=.16);let C=0,L=0,U=performance.now();S.piloto&&U>S.piloto&&j(!1);let k=ie.w||ie.a||ie.s||ie.d||q.w||q.a||q.s||q.d;if(S.piloto&&!k&&U-me>1500){let ge=S.carregando?M:S.chao[0]?S.chao[0].position:E,Le=ge.x-t.pos.x,Be=ge.z-t.pos.z,et=Math.hypot(Le,Be);S.estado==="livre"&&!S.fim&&((S.carregando?ut():S.chao[0]?et<1.1:qe()&&et<.9)&&Fe()+(S.chao.length?1:0)+(S.carregando?1:0)>0?J=!0:et>.15&&(C=Le/et,L=Be/et))}else C=(ie.d||q.d)-(ie.a||q.a),L=(ie.s||q.s)-(ie.w||q.w);J&&(J=!1,De());let ce=Math.hypot(C,L);if((S.estado==="livre"||S.estado==="pular")&&ce>.01&&!S.fim){C/=ce,L/=ce;let ge=(S.carregando?2.5:3)*(U<S.boost?1.3:1);t.pos.x=as(t.pos.x+C*ge*y),t.pos.z=cs(t.pos.z+L*ge*y),t.yawAlvo=Math.atan2(C,L),S.estado==="livre"&&rt(S.carregando?"correndo_com_caixa":"correndo",.18,ge/2.7)}else S.estado==="livre"&&rt(S.carregando?"carregando_caixa":"parado",.25,1);if(t.yawAlvo!=null){let ge=t.yawAlvo-t.yaw;ge=Math.atan2(Math.sin(ge),Math.cos(ge)),t.yaw+=ge*Math.min(1,y*12)}if(S.estado==="pegar"){if(S.t>.62&&!S.carregando){if(S.doChao){let ge=S.chao.indexOf(S.doChao);ge>=0&&S.chao.splice(ge,1),S.carregando=S.doChao}else S.carregando=de();mt(),tt()}S.t>1.05&&(S.estado="livre",S.doChao=null)}else if(S.estado==="jogar"){if(S.t>.62&&S.carregando){let ge=S.carregando;S.carregando=null,Lt(),S.voos.push({obj:ge,de:ge.position.clone(),para:Ot(new T).add(Me.set((Math.random()-.5)*.6,0,-.4)),t:0,dur:.6,h:1.2,gira:!0,paraCaminhao:!0,fim:Le=>{fe(Le),ls()}})}S.t>1.15&&(S.estado="livre")}else S.estado==="pular"?S.t>.85&&(S.estado="livre"):S.estado==="tropeco"?(S.t<.9&&(t.pos.x=as(t.pos.x+Math.sin(t.yaw)*1.2*y),t.pos.z=cs(t.pos.z+Math.cos(t.yaw)*1.2*y)),S.t>2.3&&(S.estado="livre")):S.estado==="comemora"&&S.t>2.9&&(S.estado="livre")}let Te={};t.obj.traverse(y=>{y.isBone&&/LeftHand$/.test(y.name)&&(Te.e=y),y.isBone&&/RightHand$/.test(y.name)&&(Te.d=y)}),i.anima(y=>{if(S.carregando&&t.estado!=="andar"&&Vi(),ne&&(ne.visible=!t.caminhao),S.carregando&&Te.e&&Te.d){Te.e.getWorldPosition(Me),Te.d.getWorldPosition(Ae);let C=S.carregando;C.position.copy(Me).add(Ae).multiplyScalar(.5),C.position.x+=Math.sin(t.yaw)*.06,C.position.z+=Math.cos(t.yaw)*.06,C.position.y+=.02,C.rotation.set(0,t.yaw,0)}for(let C=S.voos.length-1;C>=0;C--){let L=S.voos[C];if(L.t+=y,L.t<0)continue;L.obj.visible=!0;let U=Math.min(1,L.t/L.dur);L.obj.position.lerpVectors(L.de,L.para,U),L.obj.position.y+=Math.sin(Math.PI*U)*L.h,L.gira&&(L.obj.rotation.x+=y*7,L.obj.rotation.y+=y*3),U>=1&&(S.voos.splice(C,1),L.fim&&L.fim(L.obj))}return!0});function Oe(y){if(!y||y.tipo!=="presente"||S.fase==="moto"&&H&&H.presente(y)||y.evento)return;let C=(y.nome||"").slice(0,16),L=String(y.gift||"");if(/^gg$/i.test(L.trim())){S.carregando||Math.random()<.5?sr(C):us(C);return}if(S.fim)return;let U=Math.max(1,Math.min(Fe(),Number(y.valor)||Number(y.qtd)||1));if(!Fe())return;let k=Math.min(U,8),ce=U-k;for(let be=0;be<k;be++)bi(be*.18,be===k-1&&ce>0?()=>{for(;ce>0;ce--)ls()}:null);Jt(),le("\u{1F4F0} +"+U+" "+C,"#fde68a")}function Ke(y){S.boost=performance.now()+4500,le("\u{1F4AA} "+(y&&y.nome||"").slice(0,16),"#86efac")}function Dt(y,C){if(S.fase==="moto"&&H&&H.M.ativo)return H.camera(y,C);let L=p+(t.pos.x-p)*.3;return y.set(L,t.pos.y+5.4,t.pos.z+8.6),C.set(L-.3,.9,t.pos.z-3.4),[y,C]}let Gt=(y,C)=>S.fase==="jornal"&&y>f+3&&y<f+10.5&&C>I-8&&C<A+4;return lt(),tt(),b(),H=eg(i,{J:S,anim:rt,pop:le,aviso:Ee,placar:b,ruido:V,guarda:O,fimEntregas:()=>re()}),t.pos.set((m+_)/2,.16,E.z-2),t.yaw=0,t.yawAlvo=0,setTimeout(()=>Ee(`\u{1F4F0} DIA ${S.nivel}<small>carregar o caminh\xE3o do jornal</small>`,4e3),1500),d.get("piloto")==="1"&&setTimeout(()=>j(!0),2500),{mover:te,camera:Dt,presente:Oe,torcida:Ke,controleRemoto:se,piloto:j,naArea:Gt,estado:S,RUA:f,AZ0:I,AZ1:A,AX0:m,AX1:_,irPara:ve,moto:()=>H,tropecar:()=>sr("teste"),ajuda:y=>Oe({tipo:"presente",nome:"teste",valor:y,gift:"Rose"}),atrapalha:()=>Oe({tipo:"presente",nome:"teste",gift:"GG"}),zera:()=>{S.nivel=1,S.feitos=0,S.meta=F(1),O(),Rt(),tt(),b()}}}var pn=36,vi=20,wt=pn+vi,un=4,Nr=4,is=vi/2,yi=is-Nr,qt=i=>(i-un/2)*wt,Wd=1984;function Ge(){return Wd=Wd*16807%2147483647,(Wd-1)/2147483646}var ti=i=>i[Math.floor(Ge()*i.length)],kt=(i,e)=>i+Ge()*(e-i);function ss(i,e,t,n=!0){let s=i*e<=65536?2:1,r=document.createElement("canvas");r.width=i*s,r.height=e*s;let o=r.getContext("2d");o.scale(s,s),t(o,i,e);let a=new In(r);return a.colorSpace=It,n&&(a.wrapS=a.wrapT=Wi),a.anisotropy=8,a}function No(i,e,t,n,s=900){for(let r=0;r<s;r++)i.fillStyle=`rgba(${Ge()<.5?"0,0,0":"255,255,255"},${Ge()*n})`,i.fillRect(Ge()*e,Ge()*t,kt(1,3),kt(1,3))}function rg(i,e,t,n,s){i.fillStyle=s,i.fillRect(0,0,e,t);let r=6,o=16;for(let a=0,c=0;a<t;a+=r,c++)for(let l=c%2*-o/2;l<e;l+=o){let u=kt(-14,14);i.fillStyle=Yd(n,u),i.fillRect(l+1,a+1,o-1.5,r-1.5)}}function Yd(i,e){let t=new He(i);return t.offsetHSL(0,0,e/255),"#"+t.getHexString()}var qd=["#8a3b2a","#7a4a36","#9b5a3c","#6b3a2e","#a0705a","#5e4a42","#8c6046"];function ig(i,e,t){return ss(128,128,(n,s,r)=>{rg(n,s,r,i,"#5a5048");let o=34,a=26,c=60,l=74;n.fillStyle=e,n.fillRect(o-6,a-8,c+12,8),n.fillStyle=Yd(e,-30),n.fillRect(o-5,a+l,c+10,7),n.fillStyle="#e9e2cf",n.fillRect(o,a,c,l);let u=t?"#f2c66b":ti(["#24303f","#2c3a4a","#1f2833","#34404d"]);n.fillStyle=u,n.fillRect(o+4,a+4,c-8,l/2-6),n.fillRect(o+4,a+l/2+2,c-8,l/2-6),!t&&Ge()<.5&&(n.fillStyle=ti(["#c9b48a","#a9c2c9","#d8a07a","#9c8f7a"]),n.fillRect(o+4,a+4,c-8,kt(10,30))),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(o+8,a+8,8,l/2-14),No(n,s,r,.12,500)})}var dS=[["DELI","#c0392b"],["PIZZA","#1e7a3a"],["BARBER","#2054a8"],["LAUNDRY","#6a3d9a"],["RECORDS","#d35400"],["BODEGA","#b8860b"],["SHOES","#7f1d1d"],["DINER","#0f766e"],["GROCERY","#9a3412"],["ARCADE","#7c3aed"],["VIDEO","#be185d"],["DONUTS","#c2410c"]];function fS(i,e){return ss(256,128,(t,n,s)=>{rg(t,n,s,ti(qd),"#4e463f"),t.fillStyle="#1b1b1b",t.fillRect(10,30,236,98),t.fillStyle=e,t.fillRect(6,4,244,28),t.fillStyle="#fff6d8",t.font="bold 22px Impact, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,128,19);for(let r=0;r<16;r++)t.fillStyle=r%2?"#f5f0e6":e,t.fillRect(8+r*15,32,15,12);t.fillStyle=Ge()<.5?"#3a4a55":"#4b4030",t.fillRect(16,50,150,72),t.fillStyle="rgba(255,220,150,.55)",t.fillRect(16,50,150,72),t.fillStyle="#d9d0b8",t.fillRect(16,84,150,3);for(let r=0;r<6;r++)t.fillStyle=ti(["#e74c3c","#f1c40f","#2ecc71","#3498db","#ecf0f1"]),t.fillRect(kt(22,150),kt(92,112),10,12);t.fillStyle="#2b2018",t.fillRect(180,50,52,78),t.fillStyle="#41505c",t.fillRect(186,56,40,34),No(t,n,s,.1,600)})}function pS(){return ss(128,128,(i,e,t)=>{i.fillStyle="#8b8f94",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=6)i.fillStyle="#6f7378",i.fillRect(0,n,e,2);No(i,e,t,.2,700)})}var mS=["FRESH","DEF","BX84","KING","BOOM","JULIUS","CREW","RAD","WILD","BEAT","DOPE","TIO","FUNK","JAM","SUPER"];function gS(){return ss(256,128,(i,e,t)=>{i.clearRect(0,0,e,t);let n=ti(mS),s=ti(["#ff3b6b","#22d3ee","#facc15","#a3e635","#fb923c","#c084fc","#f472b6"]),r=ti(["#ffffff","#fde047","#38bdf8","#f97316"]);i.save(),i.translate(128,66),i.rotate(kt(-.12,.12)),i.font=`bold ${n.length>5?50:64}px Impact, Arial Black, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=16,i.strokeStyle="#111",i.strokeText(n,4,5),i.lineWidth=9,i.strokeStyle=r,i.strokeText(n,0,0);let o=i.createLinearGradient(0,-30,0,30);o.addColorStop(0,s),o.addColorStop(1,Yd(s,-60)),i.fillStyle=o,i.fillText(n,0,0),i.restore();for(let a=0;a<7;a++)i.fillStyle=s,i.fillRect(kt(40,210),kt(80,96),3,kt(8,30));for(let a=0;a<4;a++)i.fillStyle="#fff",i.beginPath(),i.arc(kt(30,230),kt(20,110),3,0,7),i.fill()},!1)}function xS(){return ss(256,256,(i,e,t)=>{i.fillStyle="#3a3a3d",i.fillRect(0,0,e,t),No(i,e,t,.18,4e3);for(let n=0;n<6;n++){i.strokeStyle="rgba(20,20,20,.5)",i.lineWidth=1,i.beginPath();let s=Ge()*e,r=Ge()*t;i.moveTo(s,r);for(let o=0;o<6;o++)s+=kt(-20,20),r+=kt(-20,20),i.lineTo(s,r);i.stroke()}for(let n=0;n<5;n++)i.fillStyle="rgba(25,25,28,.6)",i.beginPath(),i.ellipse(Ge()*e,Ge()*t,kt(8,30),kt(5,15),Ge(),0,7),i.fill()})}function _S(){return ss(128,128,(i,e,t)=>{i.fillStyle="#9d9a92",i.fillRect(0,0,e,t),No(i,e,t,.12,1500),i.strokeStyle="#7b7870",i.lineWidth=2,i.strokeRect(1,1,e-2,t-2),i.fillStyle="rgba(60,55,50,.25)",i.beginPath(),i.arc(kt(20,100),kt(20,100),kt(3,9),0,7),i.fill()})}function sg(){return ss(64,64,(i,e,t)=>{i.clearRect(0,0,e,t),i.strokeStyle="#b9bec4",i.lineWidth=2,i.beginPath(),i.moveTo(0,0),i.lineTo(e,t),i.moveTo(e,0),i.lineTo(0,t),i.stroke()})}function yS(){return ss(512,512,(i,e,t)=>{i.fillStyle="#4b5a4f",i.fillRect(0,0,e,t),No(i,e,t,.15,3e3),i.strokeStyle="#e8e2c8",i.lineWidth=5,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t/2),i.lineTo(e-30,t/2),i.stroke(),i.beginPath(),i.arc(e/2,t/2,50,0,7),i.stroke();for(let n of[30,t-30])i.strokeRect(e/2-60,n===30?30:t-170,120,140),i.beginPath(),i.arc(e/2,n===30?170:t-170,60,0,7),i.stroke()},!1)}function li(){return ss(64,64,(i,e,t)=>{let n=i.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function Xd(i,e,t,n,s,r,o,a,c=0){let l=new ht(i,e,t),u=l.attributes.uv,h=l.attributes.normal;for(let d=0;d<u.count;d++){let f=Math.abs(h.getX(d)),m=Math.abs(h.getY(d)),_=1,g=1;m>.5?(_=i/n,g=t/n):f>.5?(_=t/n,g=e/s):(_=i/n,g=e/s),u.setXY(d,u.getX(d)*_,u.getY(d)*g)}return c&&l.rotateY(c),l.translate(r,o,a),l}function Nt(i,e,t,n,s,r,o=0){let a=new ht(i,e,t);return o&&a.rotateY(o),a.translate(n,s,r),a}function ns(i,e,t,n,s,r,o=8){let a=new rn(i,e,t,o);return a.translate(n,s,r),a}function vS(i){return i.map(e=>{let t=e.index?e.toNonIndexed():e;for(let n of Object.keys(t.attributes))["position","normal","uv"].includes(n)||t.deleteAttribute(n);return t})}function An(i,e,t){if(!i.length)return null;let n=new pe(Lr(vS(i)),e);return n.matrixAutoUpdate=!1,n.updateMatrix(),t.add(n),n}function og(i){let e={steam:[],lampHeads:[],semaforos:[]},t=ee=>new Kn(ee),n=ss(4,512,(ee,oe,ue)=>{let _e=ee.createLinearGradient(0,0,0,ue);_e.addColorStop(0,"#3a4f9a"),_e.addColorStop(.45,"#9a78b8"),_e.addColorStop(.72,"#f6a473"),_e.addColorStop(.86,"#ffd08f"),_e.addColorStop(1,"#ffe3b5"),ee.fillStyle=_e,ee.fillRect(0,0,oe,ue)},!1);i.background=n,i.fog=new da(15776658,32,120);let s=xS();s.repeat.set(60,60);let r=new pe(new vn(500,500),t({map:s}));r.rotation.x=-Math.PI/2,i.add(r);let o=[];for(let ee=0;ee<9;ee++)o.push(t({map:ig(ti(qd),ti(["#d8cfb8","#c9c2b0","#e6dcc6","#8d8577"]),!1)}));let a=[];for(let ee=0;ee<3;ee++)a.push(t({map:ig(ti(qd),"#d8cfb8",!0),emissive:new He(5583633)}));let c=dS.map(([ee,oe])=>t({map:fS(ee,oe)}));c.forEach(ee=>ee.userData.geos=[]),o.concat(a).forEach(ee=>{ee.userData.geos=[]});let l=t({map:pS()});l.userData.geos=[];let u=[],h=[],d=[],f=[],m=[],_=[],g=[],x=[],M=[],R=[],E=[],I=[],A=[],p=[],w=[],S=[],F=_S();F.repeat.set(1,1);let z=[];for(let ee=0;ee<10;ee++)z.push(new Kn({map:gS(),transparent:!0,alphaTest:.05,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));let O=z.map(()=>[]),H=[1,2],D=[];for(let ee=-2;ee<=un+1;ee++)D.push(ee);for(let ee of D)for(let oe of D){let ue=qt(ee)+vi/2,_e=qt(oe)+vi/2,Pe=ue+pn,$e=_e+pn,Xe=(ue+Pe)/2,Ie=(_e+$e)/2;_.push(Xd(pn+2*yi,.16,pn+2*yi,3*(pn+2*yi)/(pn+6),3*(pn+2*yi)/(pn+6),Xe,.08,Ie)),g.push(Nt(pn+2*yi+.2,.17,.25,Xe,.085,_e-yi-.05),Nt(pn+2*yi+.2,.17,.25,Xe,.085,$e+yi+.05),Nt(.25,.17,pn+2*yi+.2,ue-yi-.05,.085,Ie),Nt(.25,.17,pn+2*yi+.2,Pe+yi+.05,.085,Ie));let Ne=ee===H[0]&&oe===H[1],Fe=ee<0||oe<0||ee>=un||oe>=un,tt=[{ax:"x",from:ue,to:Pe,fixed:_e,out:-1},{ax:"x",from:ue,to:Pe,fixed:$e,out:1},{ax:"z",from:_e+12,to:$e-12,fixed:ue,out:-1},{ax:"z",from:_e+12,to:$e-12,fixed:Pe,out:1}];for(let ne of tt){if(Ne&&ne.out===-1)continue;let ft=ne.from;for(;ft<ne.to-3;){let lt=Math.min(kt(6,10),ne.to-ft);ne.to-ft-lt<4&&(lt=ne.to-ft);let Ft=Math.floor(kt(3,6)),Rt=3.2,Ot=Ft*Rt+(Ge()<.3?1.5:0),V=12,mt=ft+lt/2,Lt=ne.ax==="x"?0:Math.PI/2,Et=ne.ax==="x"?mt:ne.fixed-ne.out*V/2,Re=ne.ax==="x"?ne.fixed-ne.out*V/2:mt,Jt=ie=>ne.ax==="x"?ie:ne.fixed+ne.out*0,Ze=Ge()<.12,nt=ti(Ze?a:o),P=Ge()<.42,b=P?Ot-4:Ot,K=P?4+b/2:Ot/2,ye=ne.ax==="x"?lt:V,le=ne.ax==="x"?V:lt;nt.userData.geos.push(Xd(ye,b,le,3,Rt,Et,K,Re));let Ee=ie=>ne.ax==="x"?[mt,ne.fixed+ne.out*ie]:[ne.fixed+ne.out*ie,mt];if(P){let ie=Ge()<.18?l:ti(c),q=new ht(lt,4,V),J=q.attributes.uv,me=q.attributes.normal;for(let j=0;j<J.count;j++)(ne.ax==="x"?Math.abs(me.getZ(j)):Math.abs(me.getX(j)))>.5?ie===l&&J.setXY(j,J.getX(j)*lt/3,J.getY(j)*1.3):J.setXY(j,J.getX(j)*.05,.5+J.getY(j)*.05);q.rotateY(Lt),q.translate(Et,2,Re),ie.userData.geos.push(q);let[N,se]=Ee(.6);u.push(Nt(ne.ax==="x"?lt:1.2,.15,ne.ax==="x"?1.2:lt,N,3.8,se))}else if(!Fe&&Ge()<.8){let q=kt(-lt/4,lt/4);for(let N=0;N<5;N++){let se=1.15-N*.21,j=.25*(N+1),Se=ne.ax==="x"?[mt+q,ne.fixed+ne.out*se/2]:[ne.fixed+ne.out*se/2,mt+q];f.push(Nt(ne.ax==="x"?1.8:se,j,ne.ax==="x"?se:1.8,Se[0],j/2,Se[1]))}let J=ne.ax==="x"?[mt+q-1.8/2,ne.fixed+ne.out*.58]:[ne.fixed+ne.out*.58,mt+q-1.8/2],me=ne.ax==="x"?[mt+q+1.8/2,ne.fixed+ne.out*.58]:[ne.fixed+ne.out*.58,mt+q+1.8/2];for(let N of[J,me])d.push(Nt(ne.ax==="x"?.05:1.15,.05,ne.ax==="x"?1.15:.05,N[0],1.6,N[1]),Nt(.05,1,.05,N[0],1.1,N[1]))}if(h.push(Nt(ye+.5,.5,le+.5,Et,Ot+.25,Re)),u.push(Nt(ye-.2,.1,le-.2,Et,Ot+.52,Re)),!Fe&&Ge()<.22){let ie=Et+kt(-2,2),q=Re+kt(-2,2),J=Ot+.5;m.push(ns(1.3,1.3,2.4,ie,J+2.6,q,10));let me=new Li(1.45,1,10);me.translate(ie,J+4.3,q),m.push(me);for(let[N,se]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.push(Nt(.12,1.4,.12,ie+N*.9,J+.7,q+se*.9))}if(!Fe&&Ft>=3&&Ge()<.45){let ie=Math.min(lt-1.5,4),q=mt+kt(-(lt-ie)/2+.3,(lt-ie)/2-.3);for(let J=1;J<Ft;J++){let me=J*Rt+(P?1:0)+.1,N=ne.ax==="x"?[q,ne.fixed+ne.out*.6]:[ne.fixed+ne.out*.6,q];d.push(Nt(ne.ax==="x"?ie:1.2,.07,ne.ax==="x"?1.2:ie,N[0],me,N[1]));let se=ne.ax==="x"?[q,ne.fixed+ne.out*1.18]:[ne.fixed+ne.out*1.18,q];d.push(Nt(ne.ax==="x"?ie:.04,.04,ne.ax==="x"?.04:ie,se[0],me+.9,se[1]));for(let Ae=-1;Ae<=1;Ae++){let ke=ne.ax==="x"?[q+Ae*ie/2,se[1]]:[se[0],q+Ae*ie/2];d.push(Nt(.04,.9,.04,ke[0],me+.45,ke[1]))}new ht(.5,.06,3.6).rotateX(Math.atan2(Rt,ie-.6)*0);let Se=new ht(ie*.85,.06,.5);Se.rotateZ((J%2?1:-1)*Math.atan2(Rt,ie*.85)),ne.ax==="z"&&Se.rotateY(Math.PI/2);let Me=ne.ax==="x"?[q,ne.fixed+ne.out*.85]:[ne.fixed+ne.out*.85,q];Se.translate(Me[0],me-Rt/2,Me[1]),J>1&&d.push(Se)}}if(!Fe&&!P&&Ge()<.35){let ie=Math.floor(Ge()*z.length),q=new vn(Math.min(lt-1,5),2.5),J=ne.ax==="x"?ne.out>0?0:Math.PI:ne.out>0?Math.PI/2:-Math.PI/2;q.rotateY(J);let me=ne.ax==="x"?[mt+kt(-lt/5,lt/5),ne.fixed+ne.out*.03]:[ne.fixed+ne.out*.03,mt+kt(-lt/5,lt/5)];q.translate(me[0],1.7,me[1]),O[ie].push(q)}ft+=lt}}if(Ne){let ne=new pe(new vn(pn-2,pn/2+6),t({map:yS()}));ne.rotation.x=-Math.PI/2,ne.position.set(Xe,.17,_e+(pn/2+6)/2+.5),i.add(ne);let ft=sg();ft.repeat.set(30,4);let lt=new Kn({map:ft,transparent:!0,alphaTest:.3,side:tn}),Ft=pn-1,Rt=4;for(let[V,mt,Lt,Et]of[[Ft,Xe,_e+.5,0],[Ft/2+6,ue+.5,_e+(Ft/2+6)/2,Math.PI/2],[Ft/2+6,Pe-.5,_e+(Ft/2+6)/2,Math.PI/2]]){let Re=new vn(V,Rt);Re.rotateY(Et),Re.translate(mt,Rt/2+.16,Lt),w.push(Re)}for(let V=0;V<=12;V++)S.push(ns(.05,.05,4.2,ue+.5+V*(Ft/12),2.1,_e+.5));for(let V of[_e+3,_e+pn/2+4]){S.push(ns(.1,.1,3.6,Xe,1.8,V+(V===_e+3?-1:1))),E.push(Nt(1.8,1.1,.08,Xe,3.6,V));let mt=new bs(.25,.025,6,14);mt.rotateX(Math.PI/2),mt.translate(Xe,3.15,V+(V===_e+3?.35:-.35)),R.push(mt)}let Ot=Xd(pn-4,4.5,.4,3,3.2,Xe,2.25,_e+pn/2+7);o[0].userData.geos.push(Ot);for(let V=0;V<4;V++){let mt=new vn(6.5,3.2);mt.rotateY(Math.PI),mt.translate(ue+5+V*8.5,2.2,_e+pn/2+6.78),O[V*3%O.length].push(mt)}}}let X=qt(-2)-wt/2,W=qt(un+2)+wt/2;for(let ee=-2;ee<=un+2;ee++){let oe=qt(ee);for(let ue=X;ue<W;ue+=5)D.concat([un+2]).some(Pe=>Math.abs(ue+1.5-qt(Pe))<vi/2+1)||(x.push(Nt(.14,.02,3,oe-.12,.015,ue+1.5),Nt(.14,.02,3,oe+.12,.015,ue+1.5)),x.push(Nt(3,.02,.14,ue+1.5,.015,oe-.12),Nt(3,.02,.14,ue+1.5,.015,oe+.12)))}for(let ee=0;ee<=un;ee++)for(let oe=0;oe<=un;oe++){let ue=qt(ee),_e=qt(oe);for(let Ne=-3;Ne<=3;Ne++){let Fe=is-1.8;M.push(Nt(.5,.02,2,ue+Ne*1.05,.016,_e-Fe),Nt(.5,.02,2,ue+Ne*1.05,.016,_e+Fe)),M.push(Nt(2,.02,.5,ue-Fe,.016,_e+Ne*1.05),Nt(2,.02,.5,ue+Fe,.016,_e+Ne*1.05))}for(let[Ne,Fe]of[[1,1],[-1,-1]]){let tt=ue+Ne*(Nr+.3),ne=_e+Fe*(vi/2+1.2);A.push(ns(.09,.12,6.5,tt,3.25,ne,6),Nt(1.6,.08,.08,tt-Ne*.8,6.4,ne));let ft=Nt(.6,.2,.35,tt-Ne*1.5,6.3,ne);p.push(ft),e.lampHeads.push(new T(tt-Ne*1.5,6.15,ne))}for(let[Ne,Fe,tt]of[[-1,-1,0],[1,1,1]]){let ne=ue+Ne*(Nr+.3),ft=_e+Fe*(Nr+.3);A.push(ns(.07,.07,3.4,ne,1.7,ft,6)),A.push(Nt(.38,1.05,.32,ne,3.6,ft)),e.semaforos.push({x:ne,z:ft,axis:tt,face:tt?[0,-Fe]:[-Ne,0]})}let Pe=ue+(Nr+.3),$e=_e-vi/2-6;R.push(ns(.17,.2,.7,Pe,.5,$e,8),ns(.12,.12,.2,Pe,.95,$e,8),Nt(.5,.1,.1,Pe,.65,$e));let Xe=ue-(is-.5),Ie=_e+vi/2+7;E.push(ns(.32,.28,.95,Xe,.64,Ie,10),ns(.35,.35,.08,Xe,1.14,Ie,10)),(ee+oe)%2===0&&I.push(Nt(.55,1.1,.5,ue+(is-.45),.7,_e+vi/2+4),ns(.28,.28,.55,ue+(is-.45),1.25,_e+vi/2+4)),e.steam.push(new T(ue+kt(-2,2),.1,_e+kt(-2,2)))}An(_,t({map:F}),i),An(g,t({color:8815484}),i),An(x,t({color:14266938}),i),An(M,t({color:14276300}),i);for(let ee of o.concat(a,c,[l]))An(ee.userData.geos,ee,i);if(An(h,t({color:5983298}),i),An(u,t({color:3880757}),i),An(d,t({color:1907999}),i),An(f,t({color:7230534}),i),An(m,t({color:7031603}),i),An(R,t({color:11740702}),i),An(E,t({color:8159622}),i),An(I,t({color:2051724}),i),An(A,t({color:3095091}),i),An(p,new xt({color:16765834}),i),An(S,t({color:5922659}),i),w.length){let ee=sg();ee.repeat.set(24,4),An(w,new Kn({map:ee,transparent:!0,alphaTest:.3,side:tn}),i)}z.forEach((ee,oe)=>An(O[oe],ee,i));let B=li(),$=new Xt().setFromPoints(e.lampHeads),Y=new Ss($,new Xi({map:B,color:16760944,size:3,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:Ni,opacity:.55,fog:!0}));Y.matrixAutoUpdate=!1,i.add(Y);let Q=new fn(.1,8,6),he=e.semaforos.length*3,Ce=new Bn(Q,new xt({color:16777215}),he),xe=new it;e.semaforos.forEach((ee,oe)=>{for(let ue=0;ue<3;ue++)xe.makeTranslation(ee.x+(ee.axis,0),3.95-ue*.33,ee.z),Ce.setMatrixAt(oe*3+ue,xe.multiply(new it().makeScale(2.1,1,2.1)))}),i.add(Ce);let Z=[new He(3805200),new He(3813392),new He(1063448)],de=[new He(16724e3),new He(16760864),new He(3211104)],fe=-1;return e.atualizaSemaforos=ee=>{let oe=ee%20,ue=oe<8?0:oe<10?1:oe<18?2:3;ue!==fe&&(fe=ue,e.semaforos.forEach((_e,Pe)=>{let $e=_e.axis===0&&ue===0||_e.axis===1&&ue===2,Xe=_e.axis===0&&ue===1||_e.axis===1&&ue===3,Ie=$e?2:Xe?1:0;for(let Ne=0;Ne<3;Ne++)Ce.setColorAt(Pe*3+Ne,Ne===Ie?de[Ne]:Z[Ne])}),Ce.instanceColor.needsUpdate=!0)},e.atualizaSemaforos(0),e}function ag(i,e){let t=[],n=new ht(4.6,.7,1.9);n.translate(0,.65,0);let s=new ht(2.5,.6,1.75);s.translate(-.25,1.3,0);let r=new ht(2.3,.45,1.8);r.translate(-.25,1.3,0);let o=Lr([Nt(.15,.25,1.95,2.33,.45,0),Nt(.15,.25,1.95,-2.33,.45,0)]),a=new rn(.36,.36,.28,10);a.rotateX(Math.PI/2);let c=Lr([[1.45,.9],[1.45,-.9],[-1.45,.9],[-1.45,-.9]].map(([M,R])=>a.clone().translate(M,.36,R))),l=Lr([Nt(.06,.16,.4,2.31,.75,.65),Nt(.06,.16,.4,2.31,.75,-.65)]),u=(M,R)=>{let E=new Bn(M,R,e);return E.instanceMatrix.setUsage(za),i.add(E),t.push(E),E},h=u(n,new Kn({color:16777215}));u(s,new Kn({color:16777215})),u(r,new Kn({color:1845043})),u(o,new Kn({color:13225168})),u(c,new Kn({color:1381653})),u(l,new xt({color:16773568}));let d=[8007199,9071931,3100495,5972787,14207909,3955322,7356948,10234410,2973246,11570519,4605514,2046559];for(let M=0;M<e;M++){let R=new He(ti(d));t[0].setColorAt(M,R),t[1].setColorAt(M,M%3===0?new He(15262416):R)}t[0].instanceColor.needsUpdate=!0,t[1].instanceColor.needsUpdate=!0;let f=new it,m=new at,_=new T(1,1,1),g=new T(0,1,0),x=new T;return{set(M,R,E,I){m.setFromAxisAngle(g,I),f.compose(x.set(R,0,E),m,_);for(let A of t)A.setMatrixAt(M,f)},commit(){for(let M of t)M.instanceMatrix.needsUpdate=!0}}}var Hi=new URLSearchParams(location.search),tf={};try{tf=JSON.parse(localStorage.getItem("tioJulius")||"{}")}catch{}var on={usuario:(Hi.get("user")||tf.usuario||"").replace(/^@/,""),voz:Hi.get("voz")||tf.voz||"",auto:Hi.get("auto")==="1",demo:Hi.get("demo")==="1",jogo:Hi.get("jogo")==="1"},_t=null;on.jogo&&document.documentElement.classList.add("modo-jogo");var Gn=new lu({antialias:!0,powerPreference:"high-performance"}),er=1;Gn.setPixelRatio(er);var Mu=document.getElementById("palco"),Rn=0,kn=0;function Ig(){kn=innerHeight,Rn=Math.round(kn*9/16),Rn>innerWidth&&(Rn=innerWidth,kn=Math.round(Rn*16/9)),Mu.style.width=Rn+"px",Mu.style.height=kn+"px",Mu.style.setProperty("--u",Rn/100+"px")}Ig();Gn.setSize(Rn,kn);Gn.outputColorSpace=It;Gn.toneMapping=Pa;Gn.toneMappingExposure=1.12;document.getElementById("cena").appendChild(Gn.domElement);var Qe=new xr,ln=new xn(58,9/16,.1,130);addEventListener("resize",()=>{Ig(),Gn.setSize(Rn,kn),ui=0});Qe.add(new wa(16770760,6247778,1.75));var Pg=new Ks(16761482,2.6);Pg.position.set(-60,45,-30);Qe.add(Pg);var ec=new Ks(16773600,1);Qe.add(ec);Qe.add(ec.target);{let i=new Io(Gn);Qe.environment=i.fromScene(new pu,.04).texture,Qe.environmentIntensity=.3,i.dispose()}var nf=og(Qe),Lg=6.6,Ya=4.9,mf=[[1,0],[-1,0],[0,1],[0,-1]];function Hu(i,e,t){return{i:e,j:t,d:[1,0],pts:[],off:i}}function Ei(i,e=!0){let t=mf.filter(([_,g])=>{let x=i.i+_,M=i.j+g;return!(x<0||M<0||x>un||M>un||e&&_===-i.d[0]&&g===-i.d[1])}),n=t.find(_=>_[0]===i.d[0]&&_[1]===i.d[1]);(!n||Ge()<.45)&&(n=t[Math.floor(Ge()*t.length)]);let s=i.d,r=i.off,o=Math.abs(r),a=new Ye(qt(i.i),qt(i.j)),c=new Ye(n[0],n[1]),l=new Ye(-c.y,c.x),u=new Ye(-s[1],s[0]),h=new Ye(s[0],s[1]),d=s[0]===-n[1]&&s[1]===n[0],f=n[0]===-s[1]&&n[1]===s[0];i.pts.length&&(r>0&&d||r<0&&f)&&i.pts.push(a.clone().addScaledVector(u,r).addScaledVector(h,o)),i.pts.push(a.clone().addScaledVector(l,r).addScaledVector(c,o)),i.i+=n[0],i.j+=n[1],i.d=n;let m=new Ye(qt(i.i),qt(i.j));i.pts.push(m.clone().addScaledVector(l,r).addScaledVector(c,-o))}var v={obj:null,mixer:null,acts:{},pos:new T,yaw:0,speed:0,walker:Hu(Lg,1,1),estado:"andar",fimDanca:0,cabeca:null,falando:!1,topo:1.9},fc=!1;new ci().load(window.MODELO||"models/tio.glb",i=>{let e=i.scene;v.malhas=[],e.traverse(h=>{h.isMesh&&(h.frustumCulled=!1,v.malhas.push(h),h.material&&(h.material.metalness=0,h.material.roughness=.72)),h.isBone&&/Head$/.test(h.name)&&(v.cabeca=h),h.isBone&&/Spine2$/.test(h.name)&&(v.peito=h),h.isBone&&/(Spine2|Spine1|Spine|Hips|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg|LeftArm|RightArm)$/.test(h.name)&&(v.ossosMancha=v.ossosMancha||[]).push(h)});try{let h=v.malhas.find(d=>d.isSkinnedMesh);v.boca=h&&Qm(h)}catch(h){console.warn("boca: "+h.message)}e.updateMatrixWorld(!0);let t=new sn().setFromObject(e,!0),s=1.78/(t.max.y-t.min.y),r=new yt;e.scale.multiplyScalar(s),e.position.y=-t.min.y*s,r.add(e),Qe.add(r),v.obj=r,v.mixer=new Di(e);let o=1;e.traverse(h=>{h.name==="Armature"&&(o=h.scale.x)});for(let h of i.animations){if(/^(andar|virar|cambalhota|saltando|levantando|cancan|silly|salsa|maraschino)/.test(h.name)){for(let f of h.tracks)if(/Hips\.position$/.test(f.name)){let m=f.values,_=m.length;h.name==="andar"&&(v.passo=Math.abs(m[_-2]-m[1])*o*s/h.duration);for(let g=0;g<_;g+=3)m[g]=m[0],m[g+1]=m[1]}}if(h.name==="debatendo"){let f=i.animations.find(m=>m.name==="bravo")?.tracks.find(m=>/Hips\.position$/.test(m.name));for(let m of h.tracks)if(/Hips\.position$/.test(m.name)){let _=m.values,g=f?f.values:_;for(let x=0;x<_.length;x+=3)_[x]=g[0],_[x+1]=g[1],_[x+2]=g[2]}}let d=v.mixer.clipAction(h);v.acts[h.name]=d,(zu[h.name]?.once||/^(saltando|levantando)$/.test(h.name))&&(d.setLoop(js,1),d.clampWhenFinished=!0)}v.clips=i.animations;let a=null;e.traverse(h=>{h.isBone&&/Hips$/.test(h.name)&&(a=h)});{let h=[[/(Left|Right)ToeBase$/,0],[/(Left|Right)Foot$/,0],[/(Left|Right)Leg$/,.06],[/(Left|Right)Hand$/,.03],[/Head$/,.13],[/Spine2$/,.11],[/Hips$/,.1]];v.ossosChao=[],e.traverse(_=>{if(!_.isBone)return;let g=h.find(([x])=>x.test(_.name));g&&v.ossosChao.push({o:_,f:g[1],pe:g[1]===0})});let d=v.acts.bravo||v.acts.andar;d&&(d.reset().play(),v.mixer.update(.1),r.updateMatrixWorld(!0));let f=new T,m=9;for(let _ of v.ossosChao)_.pe&&(m=Math.min(m,r.worldToLocal(_.o.getWorldPosition(f)).y));v.peChao=m<9?m:0,d&&(d.stop(),v.mixer.update(0));for(let _ of v.ossosChao)_.pe&&(_.f=v.peChao-.01)}if(v.acts.sentar&&a){v.acts.sentar.reset().play(),v.mixer.update(1.2),r.updateMatrixWorld(!0);let h=r.worldToLocal(a.getWorldPosition(new T));v.acts.sentar.stop(),v.mixer.update(0);let d=Math.max(.25,h.y-.13);Ns=gf(d),Ns.position.set(h.x,d/2,h.z-.06),Ns.visible=!1,r.add(Ns),console.log("altura do caixote",d.toFixed(2))}{r.updateMatrixWorld(!0);let h=new T,d=-9,f=9;for(let _ of v.malhas){let g=_.geometry.attributes.position;for(let x=0;x<g.count;x+=3)h.fromBufferAttribute(g,x),_.boneTransform?_.boneTransform(x,h):_.applyBoneTransform&&_.applyBoneTransform(x,h),h.applyMatrix4(_.matrixWorld),r.worldToLocal(h),h.y>1.22&&h.y<1.42&&Math.abs(h.x)<.12&&(d=Math.max(d,h.z),f=Math.min(f,h.z))}v.peitoZ=d>-9?d:.18,console.log("frente do peito",d.toFixed(3),"costas",f.toFixed(3));let m=new Map;for(let _ of v.malhas){let g=_.geometry.attributes.position;for(let x=0;x<g.count;x+=2){if(h.fromBufferAttribute(g,x),_.boneTransform?_.boneTransform(x,h):_.applyBoneTransform&&_.applyBoneTransform(x,h),h.applyMatrix4(_.matrixWorld),r.worldToLocal(h),h.y<.5||h.y>1.47||Math.abs(h.x)>.3)continue;let M=Math.round(h.y/.05)+":"+Math.round(h.x/.04);(!m.has(M)||m.get(M)<h.z)&&m.set(M,h.z)}}if(v.frenteCorpo=m,v.cabeca){let _=null;for(let g of v.malhas){let x=g.geometry.attributes.position;for(let M=0;M<x.count;M+=3)h.fromBufferAttribute(x,M),g.boneTransform?g.boneTransform(M,h):g.applyBoneTransform&&g.applyBoneTransform(M,h),h.applyMatrix4(g.matrixWorld),(!_||h.y>_.y)&&(_=h.clone())}_&&(v.topoCabeca=v.cabeca.worldToLocal(_.clone()))}}console.log("velocidade dos p\xE9s",v.passo),v.acts.andar.play();let c=new pe(new $n(.55,20),new xt({map:li(),color:0,transparent:!0,opacity:.45,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.18,r.add(c),Ei(v.walker,!1),Ei(v.walker);let l=v.walker.pts.shift();v.pos.set(l.x,.16,l.y);let u=v.walker.pts[0];if(v.yaw=Math.atan2(u.x-l.x,u.y-l.y),fc=!0,on.jogo)try{_t=ng({scene:Qe,tio:v,trocar:Ut,nodePos:qt,texturaJornal:qg,criaCaminhao:bf,batida:Vo,ctxSom:Rf,saida:()=>hi(),relata:hn,poeira:Au,qs:Hi,anima:ot}),window.__jogo=_t;for(let[h,d,f]of Vu)Math.abs(d-_t.RUA)<6&&f>_t.AZ0-10&&f<_t.AZ1+14&&Us.set(h,999,999,0)}catch(h){hn("modo jogo falhou: "+h.message)}{let[h,d]=Bg("frente");zo.copy(h),wu.copy(d)}document.getElementById("carregando").style.display="none"});var zu={danca:{dur:9},capoeira:{dur:6.9},flutuar:{dur:7.2},cambalhota:{dur:3.4,once:!0},alongar:{dur:8.6,once:!0},sentar:{dur:8.2,once:!0},bravo:{dur:7.8,once:!0}},Ns=null;function gf(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#9a6b3f",t.fillRect(0,0,128,128);for(let s=0;s<4;s++)t.fillStyle=s%2?"#a87648":"#8f6038",t.fillRect(4,6+s*30,120,24);t.strokeStyle="rgba(60,35,15,.55)",t.lineWidth=3;for(let s=0;s<40;s++){t.beginPath();let r=Math.random()*128;t.moveTo(Math.random()*128,r),t.lineTo(Math.random()*128,r+Math.random()*3),t.stroke()}t.strokeStyle="#5a3a1e",t.lineWidth=8,t.strokeRect(4,4,120,120);let n=new In(e);return n.colorSpace=It,new pe(new ht(.5,i,.44),new pt({map:n,roughness:.9}))}function Go(i){let e=zu[i];if(!fc||!e||v.estado==="evento")return;let t=i==="danca"?["danca1","danca2","robo"][Math.floor(Ge()*3)]:i;v.acts[t]&&(v.estado="acao",v.acaoAtual=i,v.restoAcao=e.dur,Ut(t,i==="sentar"?.6:.4),Ns&&(Ns.visible=i==="sentar"))}function MS(){Go("danca")}function Ut(i,e=.4){let t=v.acts[i];if(t){for(let[n,s]of Object.entries(v.acts))n!==i&&(s.isRunning()?s.fadeOut(e):s.getEffectiveWeight()>0&&s.stop());t.reset().setEffectiveWeight(1).fadeIn(e).play()}}setInterval(()=>{if(!(!v.acts||v.estado!=="andar"||v.falando||on.jogo))for(let[i,e]of Object.entries(v.acts))i==="andar"||i==="andar2"||(!e.isRunning()&&e.getEffectiveWeight()>0&&e.stop(),e.isRunning()&&e.getEffectiveWeight()<.01&&e.stop())},2e3);var oc=[],Dg=14,cg=[14039599,8362554,10251070,11053224,6988e3,11546720,14725184,3815994,4170651,15260864,11563200,14711338],lg=[[1,1,1],[1.25,1.18,1.1],[1.55,1.42,1.3],[1.8,1.62,1.45],[.85,.85,.85]];function SS(i,e,t){let n=document.createElement("canvas");n.width=i.width,n.height=i.height;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,n.width,n.height),o=r.data,a=new He(e),c=a.r*255,l=a.g*255,u=a.b*255,h=0,d=0;for(let _=0;_<o.length;_+=16){let g=o[_],x=o[_+1],M=o[_+2];M>g+12&&M>x&&(h+=(g+x+M)/3,d++)}let f=d?h/d:60;for(let _=0;_<o.length;_+=4){let g=o[_],x=o[_+1],M=o[_+2];if(M>g+12&&M>x){let R=Math.min(1.6,(g+x+M)/3/f)*1.15;o[_]=Math.min(255,c*R),o[_+1]=Math.min(255,l*R),o[_+2]=Math.min(255,u*R)}else g>M+18&&g>=x&&(o[_]=Math.min(255,g*t[0]),o[_+1]=Math.min(255,x*t[1]),o[_+2]=Math.min(255,M*t[2]))}s.putImageData(r,0,0);let m=new In(n);return m.colorSpace=It,m.flipY=!1,m}function ES(i){let e=es(i);e.updateMatrixWorld(!0);let t=null;if(e.traverse(d=>{d.isBone&&/Head$/.test(d.name)&&(t=d)}),!t)return null;let n=t.getWorldPosition(new T),s=new T,r=-1e9,o=1e9,a=-1e9,c=[];if(e.traverse(d=>{if(!d.isSkinnedMesh)return;let f=d.geometry.attributes.position;for(let m=0;m<f.count;m+=2)s.fromBufferAttribute(f,m),d.applyBoneTransform(m,s),s.applyMatrix4(d.matrixWorld),s.y>n.y&&Math.abs(s.x-n.x)<n.y*.12&&(c.push(s.clone()),r=Math.max(r,s.y),o=Math.min(o,s.x),a=Math.max(a,s.x))}),!c.length)return null;let l=r-n.y,u=-1e9,h=1e9;for(let d of c)d.y>n.y+l*.3&&d.y<n.y+l*.75&&(u=Math.max(u,d.z),h=Math.min(h,d.z));return{head:t,neck:n.y,top:r,H:l,cx:(o+a)/2,w:a-o,front:u,back:h,cz:(u+h)/2,d:u-h,hx:n.x}}var ug=[2759184,4861466,1118481,9071162,13214298,10132122,6957588];function bS(i,e,t){let n=e.w/2,s=(A,p=.8)=>new pt({color:A,roughness:p,metalness:0}),r=new yt,o=A=>Math.floor(Ge()*A),a=ug[o(ug.length)],c=e.top,l=e.cx,u=e.cz,h=e.front,d=t%6,f=["cabelo","bone","chapeu","cabelo","black","careca"][d];if(f==="cabelo"||f==="black"){let A=n*(f==="black"?1.35:1.06),p=new pe(new fn(A,14,10,0,Math.PI*2,0,Math.PI*(f==="black"?.62:.5)),s(a,.95));p.position.set(l,c-A*(f==="black"?.55:.62),u-e.d*.06),p.scale.set(1,f==="black"?1:.8,e.d/e.w*1.05),r.add(p)}else if(f==="bone"){let A=[12597547,2899536,2600544,15844367,16777215][o(5)],p=new pe(new fn(n*1.08,14,8,0,Math.PI*2,0,Math.PI*.5),s(A));p.position.set(l,c-n*.7,u),p.scale.set(1,.75,e.d/e.w*1.08),r.add(p);let w=new pe(new rn(n*.75,n*.75,n*.08,16,1,!1,-Math.PI/2,Math.PI),s(A));w.position.set(l,c-n*.68,h-n*.15),w.scale.set(1,1,1.1),r.add(w)}else if(f==="chapeu"){let A=[3877402,2236962,12098138,5921370][o(4)],p=new pe(new rn(n*1.75,n*1.75,n*.07,20),s(A));p.position.set(l,c-n*.3,u),r.add(p);let w=new pe(new rn(n*.9,n*1.02,n*.85,18),s(A));w.position.set(l,c+n*.08,u),r.add(w);let S=new pe(new rn(n*1.03,n*1.03,n*.16,18),s(1118481));S.position.set(l,c-n*.2,u),r.add(S)}let m=[!0,!1,!0,!1,!1,!0][d]||Ge()<.25,_=["bigode","barba","","barba","bigode","cavanhaque"][d],g=e.neck+e.H*.55,x=e.neck+e.H*.36;if(m){let A=s(1118481,.4),p=n*.24;for(let S of[-1,1]){let F=new pe(new bs(p,p*.18,6,16),A);F.position.set(l+S*n*.38,g,h+n*.02),r.add(F)}let w=new pe(new ht(n*.25,p*.25,p*.25),A);w.position.set(l,g,h+n*.03),r.add(w);for(let S of[-1,1]){let F=new pe(new ht(p*.2,p*.2,e.d*.55),A);F.position.set(l+S*n*.78,g,h-e.d*.27),r.add(F)}}let M=Ge()<.3?10132122:a;if(_==="bigode"||_==="barba"){let A=new pe(new ht(n*.7,n*.13,n*.12),s(M,.95));A.position.set(l,x-n*.05,h-n*.04),r.add(A)}if(_==="barba"){let A=new pe(new fn(n*.74,12,8,0,Math.PI*2,Math.PI*.55,Math.PI*.45),s(M,.95));A.position.set(l,x-n*.15,u+e.d*.1),A.scale.set(1.05,1.15,e.d/e.w*1.08),r.add(A)}if(_==="cavanhaque"){let A=new pe(new ht(n*.32,n*.42,n*.16),s(M,.95));A.position.set(l,x-n*.62,h-n*.1),r.add(A)}let R=null;i.traverse(A=>{A.isBone&&/Head$/.test(A.name)&&(R=A)});let E=i.scale.clone(),I=i.position.y;i.scale.set(1,1,1),i.position.y=0,i.updateMatrixWorld(!0),i.add(r),i.updateMatrixWorld(!0);for(let A of[...r.children])R&&R.attach(A);i.remove(r),i.scale.copy(E),i.position.y=I}function Ng(){let i=v.walker,e=Math.max(0,Math.min(un,i.i+Math.floor(Ge()*5)-2)),t=Math.max(0,Math.min(un,i.j+Math.floor(Ge()*5)-2));return[e,t]}function Su(i){let e=v.walker,t=Ge(),n,s,r,o;t<.7&&e.d?(n=e.i,s=e.j,r=[-e.d[0],-e.d[1]],o=Ge()<.5?-Ya:Ya,Zt.length>=3&&(o=Ya)):([n,s]=Ng(),r=mf[Math.floor(Ge()*4)],o=Ge()<.5?-Ya:Ya),i.walker=Hu(o,n,s),i.walker.d=r;let a=new Ye(qt(n),qt(s)),c=new Ye(r[0],r[1]),l=new Ye(-c.y,c.x),u=Math.abs(o),h=n+r[0],d=s+r[1];h<0||d<0||h>un||d>un?(Ei(i.walker,!1),Ei(i.walker)):(i.walker.pts.push(a.clone().addScaledVector(l,o).addScaledVector(c,u)),i.walker.i=h,i.walker.j=d,i.walker.pts.push(new Ye(qt(h),qt(d)).addScaledVector(l,o).addScaledVector(c,-u)),Ei(i.walker));let f=i.walker.pts.shift();i.pos.set(f.x,.16,f.y);let m=i.walker.pts[0],_=Ge()*.7;i.pos.x+=(m.x-f.x)*_,i.pos.z+=(m.y-f.y)*_,i.yaw=Math.atan2(m.x-f.x,m.y-f.y)}new ci().load(window.MODELO_NPC||"models/npc.glb",i=>{let e=i.scene;e.updateMatrixWorld(!0);let t=new sn().setFromObject(e,!0),n=t.max.y-t.min.y,s=1;e.traverse(f=>{f.name==="Armature"&&(s=f.scale.x)});let r=i.animations[0],o=1.5;for(let f of r.tracks)if(/Hips\.position$/.test(f.name)){let m=f.values,_=m.length;o=Math.abs(m[_-2]-m[1])*s/n/r.duration;for(let g=0;g<_;g+=3)m[g]=m[0],m[g+1]=m[1]}let a=null;e.traverse(f=>{f.isMesh&&(a=f.material)});let c=a.map.image,l=[];for(let f=0;f<10;f++)l.push(SS(c,cg[f*5%cg.length],lg[f%lg.length]));dE={base:e,clip:r,srcMat:a,img:c,box:t,h0:n,passo:o};let u=new xt({map:li(),color:0,transparent:!0,opacity:.35,depthWrite:!1}),h=new $n(.45,16),d=ES(e);for(let f=0;f<Dg;f++){let m=es(e),_=1.6+Ge()*.3,g=_/n,x=.9+Ge()*.25,M=a.clone();if(M.map=l[f%l.length],M.metalness=0,M.roughness=.9,m.traverse(S=>{S.isMesh&&(S.material=M,S.frustumCulled=!1)}),m.scale.set(g*x,g,g*x),m.position.y=-t.min.y*g,d)try{bS(m,d,f)}catch(S){hn("enfeite falhou: "+S.message)}let R=new yt;R.add(m);let E=new pe(h,u);E.rotation.x=-Math.PI/2,E.position.y=.18,R.add(E),Qe.add(R);let I=new Di(m),A=I.clipAction(r);A.play(),A.time=Ge()*r.duration;let p=o*_*(.92+Ge()*.1),w={obj:R,mixer:I,act:A,vel:p,pos:new T,yaw:0,walker:null};Su(w),oc.push(w)}});function wS(i){let e=Math.max(4,Dg-Zt.length);for(let t=0;t<oc.length;t++){let n=oc[t];if(t>=e){n.obj.visible=!1;continue}let s=n.walker;for(;s.pts.length<4;)Ei(s);let r=s.pts[0],o=r.x-n.pos.x,a=r.y-n.pos.z;Math.hypot(o,a)<.6&&s.pts.shift();let c=Math.atan2(o,a)-n.yaw;c=Math.atan2(Math.sin(c),Math.cos(c)),n.yaw+=Math.sign(c)*Math.min(Math.abs(c),2.4*i);let l=n.vel*(1-Math.min(.5,Math.abs(c)/2)),u=n.pos.x+Math.sin(n.yaw)*.9,h=n.pos.z+Math.cos(n.yaw)*.9;Math.hypot(u-v.pos.x,h-v.pos.z)<.75&&(l*=.2),n.pos.x+=Math.sin(n.yaw)*l*i,n.pos.z+=Math.cos(n.yaw)*l*i,n.act.timeScale=l/n.vel;let d=Math.hypot(n.pos.x-v.pos.x,n.pos.z-v.pos.z);d>55&&(Su(n),Math.hypot(n.pos.x-ln.position.x,n.pos.z-ln.position.z)<12&&Su(n));let f=d<60;(v.caminhao||v.cenaLivre)&&d<45||_t&&_t.naArea(n.pos.x,n.pos.z)?(f=!1,n.sumiu=!0):n.sumiu&&(n.sumiu=!1,Su(n)),f&&Math.hypot(n.pos.x-ln.position.x,n.pos.z-ln.position.z)<1.8&&(f=!1),n.obj.visible=f,f&&(n.mixer.update(i),n.obj.position.copy(n.pos),n.obj.rotation.y=n.yaw)}}var xf=9,_f=new Xt;_f.setAttribute("position",new Pt([0,0,.12,-.45,.12,-.05,0,0,-.18,0,0,.12,0,0,-.18,.45,.12,-.05],3));_f.computeVertexNormals();var tc=new Bn(_f,new xt({color:2762288,side:tn}),xf);tc.frustumCulled=!1;Qe.add(tc);var bn={t:99,dur:14,o:new T,d:new T,offs:[]};for(let i=0;i<xf;i++)bn.offs.push([(Ge()-.5)*6,(Ge()-.5)*2,(Ge()-.5)*6,Ge()*6]);var hg=new it,dg=new at,fg=new T,Za=new T,TS=new T(0,1,0);function AS(i){if(bn.t+=i,bn.t>bn.dur+10){bn.t=0;let t=Ge()*Math.PI*2;bn.d.set(Math.cos(t),0,Math.sin(t)),bn.o.copy(v.pos).addScaledVector(bn.d,-60),bn.o.y=14+Ge()*8}let e=Math.atan2(bn.d.x,bn.d.z);for(let t=0;t<xf;t++){let n=bn.offs[t];Za.copy(bn.o).addScaledVector(bn.d,bn.t*9),Za.x+=n[0],Za.y+=n[1]+Math.sin(bn.t*1.5+n[3])*.5,Za.z+=n[2];let s=Math.sin(bn.t*14+n[3]);dg.setFromAxisAngle(TS,e),fg.set(1,s,1),hg.compose(Za,dg,fg),tc.setMatrixAt(t,hg)}tc.instanceMatrix.needsUpdate=!0,tc.visible=bn.t<bn.dur}var Xo=30,Ug=12,Us=ag(Qe,Xo+Ug),Br=0,Vu=[];for(let i=0;i<=un&&Br<Xo;i++)for(let e=0;e<=un&&Br<Xo;e++){if(Ge()<.4)continue;let t=Ge()<.5,n=Ge()<.5?1:-1,s=(Ge()-.5)*(wt-vi-14),r=qt(i)+(t?wt/2+s:n*3.15),o=qt(e)+(t?n*3.15:wt/2+s);Math.abs(r)>qt(un)||Math.abs(o)>qt(un)||(Vu.push([Br,r,o,t?0:Math.PI/2]),Us.set(Br++,r,o,t?0:Math.PI/2))}for(;Br<Xo;Br++)Us.set(Br,999,999,0);var sf=[];for(let i=0;i<Ug;i++){let e=Hu(1.25,Math.floor(Ge()*(un+1)),Math.floor(Ge()*(un+1)));Ei(e,!1),Ei(e);let t=e.pts.shift();sf.push({w:e,x:t.x,z:t.y,yaw:0,v:7+Ge()*3})}var Fg=3,pc=nf.steam.length*Fg,Eu=new Float32Array(pc*3),bu=new Float32Array(pc*3),rf=new Float32Array(pc);for(let i=0;i<pc;i++)rf[i]=Ge()*4;var ac=new Xt;ac.setAttribute("position",new en(Eu,3));ac.setAttribute("color",new en(bu,3));var Og=new Ss(ac,new Xi({map:li(),size:2.6,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ni,fog:!0}));Og.frustumCulled=!1;Qe.add(Og);var RS=0,pg=null,zo=new T(0,5,10),wu=new T,Ka=new T,mg=new T,Dw=new T,ni=new T,Ls=new T,CS={atras:[-4.2,-1.2,2.4,2,1.6],lado:[1.2,-4.8,1.7,0,1.4],frente:[3.6,-.9,1.75,0,1.5],alto:[-7,-6,11,3,0],danca:[3.2,-2.2,1.5,0,1.1]};function Pu(i){let e=((i.x-qt(0))%wt+wt)%wt,t=((i.z-qt(0))%wt+wt)%wt,n=Math.min(e,wt-e),s=Math.min(t,wt-t),r=is-.7;return n>r&&s>r&&(n-r<s-r?i.x+=(e<wt/2?-1:1)*(n-r):i.z+=(t<wt/2?-1:1)*(s-r)),i}function Bg(i){if(_t&&v.estado!=="evento")return _t.camera(ni,Ls);let e=v.planoEvento;if(e&&e.cam&&v.estado==="evento")return ni.copy(e.cam),Ls.copy(e.olha),[ni,Ls];if(e&&v.estado==="evento")return ni.copy(e.base).addScaledVector(e.f,7.2).addScaledVector(e.r,.7),ni.y+=2.3,Ls.copy(e.base).addScaledVector(e.r,-1.3).addScaledVector(e.f,-.4),Ls.y+=1.3,Pu(ni),[ni,Ls];let t=CS[i],n=v.camYaw??v.yaw;Ka.set(Math.sin(n),0,Math.cos(n)),mg.set(-Ka.z,0,Ka.x),ni.copy(v.pos).addScaledVector(Ka,t[0]).addScaledVector(mg,t[1]),ni.y+=t[2],Ls.copy(v.pos).addScaledVector(Ka,t[3]),Ls.y+=t[4],Pu(ni);let s=Math.hypot(ni.x-v.pos.x,ni.z-v.pos.z);return s<3.2&&i!=="frente"&&(ni.y+=(3.2-s)*1.2),[ni,Ls]}var Pn=document.getElementById("balao"),IS=document.getElementById("b-foto"),PS=document.getElementById("b-nome"),Ur=document.getElementById("b-perg"),zi=document.getElementById("b-resp"),Ja=new T,ui=0,Uo=0,gg=-1,xg=-1;function LS(){if(!v.obj||Pn.style.display==="none")return;Ja.copy(v.pos),Ja.y+=2,Ja.project(ln);let i=(Ja.x*.5+.5)*Rn,e=(-Ja.y*.5+.5)*kn-18;ui||(ui=Pn.offsetWidth,Uo=Pn.offsetHeight),i=Math.max(ui/2+8,Math.min(Rn-ui/2-8,i)),e=Math.max(Uo+kn*.07,Math.min(kn*.6,e));let t=document.getElementById("cardapio");if(t&&t.offsetParent){let n=t.offsetTop+t.offsetHeight+8,s=t.offsetLeft-8;i+ui/2>s&&e-Uo<n&&(s-ui>=8?i=s-ui/2:e=Math.min(kn*.6,n+Uo))}(Si||v.balaoCanto)&&(i=ui/2+6,e=Uo+kn*.095),i=Math.round(i-ui/2),e=Math.round(e-Uo),(i!==gg||e!==xg)&&(gg=i,xg=e,Pn.style.transform=`translate(${i}px, ${e}px)`)}var rs=[],nc=!1,Mi=new Audio,Ve=null;Mi.crossOrigin="anonymous";var Hg=Math.max(.2,Math.min(5,parseFloat(Hi.get("volume")||"2.8"))),mu=null;function hi(){if(mu&&mu.context===Ve)return mu;let i=Ve.createDynamicsCompressor();return i.threshold.value=-3,i.knee.value=2,i.ratio.value=20,i.attack.value=.001,i.release.value=.12,i.connect(Ve.destination),mu=i}var DS=-19;function zg(i){if(i.__g)return i.__g;let e=i.getChannelData(0),t=Math.max(1,Math.floor(i.sampleRate*.4)),n=0,s=0;for(let o=0;o+t<=e.length;o+=t){let a=0;for(let c=o;c<o+t;c+=4)a+=e[c]*e[c];a/=t/4,a>3e-5&&(n+=a,s++)}let r=s?10*Math.log10(n/s):-20;return i.__g=Math.min(4,Math.pow(10,(DS-r)/20))}var _g=!1,ic=null,gu=new Uint8Array(512);async function NS(){if(!_g)try{if(Ve=Ve||new(window.AudioContext||window.webkitAudioContext),Ve.state!=="running")try{await Promise.race([Ve.resume(),new Promise(n=>setTimeout(n,300))])}catch{}if(Ve.state!=="running")return;_g=!0;let i=Ve.createMediaElementSource(Mi);ic=Ve.createAnalyser(),ic.fftSize=512,i.connect(ic);let e=Ve.createGain();e.gain.value=Hg;let t=Ve.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=6,t.ratio.value=5,t.attack.value=.003,t.release.value=.2,i.connect(e),e.connect(t),t.connect(hi())}catch(i){hn("amplificador falhou: "+i.message)}}var of={garca:"sons/garca.mp3",peido:"sons/peido.mp3",freio:"sons/freio.mp3",patrao:"sons/patrao.mp3",passos:"sons/touro_passos.mp3",touroBravo:"sons/touro_bravo.mp3",mugido:"sons/touro_mugido.mp3",bizarro:"sons/touro_bizarro.mp3",grito:"sons/touro_grito.mp3",subindo:"sons/touro_subindo.mp3",caindo:"sons/touro_caindo.mp3",impacto:"sons/touro_impacto.mp3",survive:"sons/survive.mp3",briga:"sons/briga.mp3",surviveIntro:"sons/survive_intro.mp3"},Zd={},Vg={};for(let[i,e]of Object.entries(of))Vg[i]=fetch(e).then(t=>t.arrayBuffer()).catch(()=>null);var cc=!0,Yo=!0,Lu={};function zr(i,e=.15){let t=Lu[i];if(t){try{t.g.gain.setTargetAtTime(0,Ve.currentTime,e/3),t.src.stop(Ve.currentTime+e)}catch{}delete Lu[i]}}async function $t(i,e=1){if(Yo){try{if(Ve=Ve||new(window.AudioContext||window.webkitAudioContext),Ve.state!=="running")try{await Promise.race([Ve.resume(),new Promise(t=>setTimeout(t,300))])}catch{}if(Ve.state==="running"){if(!Zd[i]){let o=await Vg[i];Zd[i]=Ve.decodeAudioData(o?o.slice(0):await(await fetch(of[i])).arrayBuffer())}let t=Ve.createBufferSource();t.buffer=await Zd[i];let n=zg(t.buffer)*e,s=Ve.createGain();s.gain.value=n,t.connect(s),s.connect(hi());let r=new Promise(o=>{t.onended=o,setTimeout(o,(t.buffer.duration+.5)*1e3)});return Lu[i]={src:t,g:s,base:n},t.start(),r}}catch(t){hn("efeito "+i+" falhou: "+t.message)}try{let t=new Audio(of[i]);return t.volume=Math.min(1,e),await t.play(),new Promise(n=>{t.onended=n,t.onerror=n,setTimeout(n,8e3)})}catch{}}}function Vo(){if(Yo)try{Ve=Ve||new(window.AudioContext||window.webkitAudioContext);let i=Ve.currentTime,e=Ve.createBuffer(1,Ve.sampleRate*.35,Ve.sampleRate),t=e.getChannelData(0);for(let c=0;c<t.length;c++)t[c]=(Math.random()*2-1)*Math.pow(1-c/t.length,3);let n=Ve.createBufferSource();n.buffer=e;let s=Ve.createBiquadFilter();s.type="lowpass",s.frequency.value=700;let r=Ve.createGain();r.gain.value=1.1,n.connect(s),s.connect(r),r.connect(hi()),n.start(i);let o=Ve.createOscillator();o.type="sine",o.frequency.setValueAtTime(110,i),o.frequency.exponentialRampToValueAtTime(40,i+.3);let a=Ve.createGain();a.gain.setValueAtTime(1.1,i),a.gain.exponentialRampToValueAtTime(.001,i+.35),o.connect(a),a.connect(hi()),o.start(i),o.stop(i+.4)}catch{}}function kg(i){!i||!Yo||(async()=>{try{if(Ve=Ve||new(window.AudioContext||window.webkitAudioContext),Ve.state!=="running")try{await Promise.race([Ve.resume(),new Promise(e=>setTimeout(e,300))])}catch{}if(Ve.state==="running"){let e=await Ve.decodeAudioData(await(await fetch(i)).arrayBuffer()),t=Ve.createBufferSource();t.buffer=e;let n=Ve.createGain();n.gain.value=zg(e)*1.15,t.connect(n),n.connect(hi()),t.start();return}}catch{}try{let e=new Audio(i);e.volume=1,e.play().catch(()=>{})}catch{}})()}function hn(i){console.warn(i);try{window.__sock&&window.__sock.emit("log",i)}catch{}}async function ii(i,e){let t=Math.max(2.5,i.length/14),n,s=new Promise(d=>n=d),r=!1,o=!Yo;if(o&&(e=null),e){try{Mi.src=e,Mi.volume=1,await NS(),await Mi.play(),r=!0,Mi.onended=()=>n(),Mi.onerror=()=>n(),await new Promise(d=>{isFinite(Mi.duration)?d():Mi.onloadedmetadata=d,setTimeout(d,800)}),isFinite(Mi.duration)&&(t=Mi.duration)}catch(d){hn("\xE1udio 1 falhou: "+(d&&d.name+" "+d.message))}if(!r)try{if(Ve=Ve||new(window.AudioContext||window.webkitAudioContext),Ve.state!=="running")try{await Promise.race([Ve.resume(),new Promise(g=>setTimeout(g,400))])}catch{}if(Ve.state!=="running")throw new Error("som bloqueado: clique na tela");let d=await(await fetch(e)).arrayBuffer(),f=await Ve.decodeAudioData(d),m=Ve.createBufferSource();m.buffer=f;let _=Ve.createGain();_.gain.value=Hg,m.connect(_),_.connect(hi()),m.onended=()=>n(),m.start(),r=!0,t=f.duration,hn("\xE1udio tocado pelo 2\xBA jeito (Web Audio), estado: "+Ve.state)}catch(d){hn("\xE1udio 2 falhou: "+(d&&d.name+" "+d.message))}}if(!r&&!e&&!o&&"speechSynthesis"in window){let d=new SpeechSynthesisUtterance(i);d.lang="pt-BR",d.rate=1.02,d.pitch=.8;let f=speechSynthesis.getVoices().find(m=>/pt[-_]BR/i.test(m.lang)&&/\bmale|antonio|daniel|ricardo|homem|masculin/i.test(m.name)&&!/female|feminin|maria|francisca|luciana|helo/i.test(m.name));f?(d.voice=f,d.onend=()=>n(),d.onerror=()=>n(),speechSynthesis.speak(d),r=!0):hn("sem \xE1udio para esta fala (e sem voz masculina no navegador): s\xF3 o texto")}let a=performance.now(),c=-1,l=()=>{let d=Math.min(1,(performance.now()-a)/(t*1e3*.92)),f=Math.ceil(i.length*d);f!==c&&(c=f,zi.textContent=i.slice(0,f),ui=0),d<1&&v.falando&&requestAnimationFrame(l)};l();let u=new Promise(d=>setTimeout(d,(t+6)*1e3));r||setTimeout(()=>n(),t*1e3);let h=new Promise(d=>setTimeout(d,Math.max(2500,i.length/15*1e3)));await Promise.race([Promise.all([s,h]),u]),zi.textContent=i}var xu=new Set;function yf(i){if(i.id){if(xu.has(i.id))return;xu.add(i.id),xu.size>300&&xu.clear()}if(_t&&i.tipo==="presente")try{_t.presente(i)}catch(e){hn("presente no jogo: "+e.message)}if(i.evento||i.prioridade){let e=rs.findIndex(t=>!t.evento);if(e>=0){rs.splice(e,0,i),lc();return}}rs.push(i),lc()}function Ds(i){i.forcaSom=!0,rs.unshift(i),lc()}var Gg=0;setInterval(()=>{if(nc&&performance.now()-Gg>15e4){if(hn("fala travada por 150 s: destravando a fila"+(Je.voo?" (estava no voo dos bal\xF5es)":"")),Je.voo)try{Cf()}catch{}nc=!1,v.falando=!1,lc()}},5e3);async function lc(){if(nc||!rs.length)return;nc=!0,Gg=performance.now(),Qg()&&!(rs[0]&&rs[0].evento==="voo")&&await tE();let i=rs.shift();if(IS.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#f59e0b"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>"),PS.textContent=i.nome?"@"+i.nome:"",i.presenteImg){Ur.textContent="";let n=document.createElement("img");if(n.className="presente-img",n.src=i.presenteImg,n.alt="",n.onerror=()=>{n.src="img/coracao.png"},Ur.appendChild(n),(i.qtd||1)>1){let s=document.createElement("span");s.className="presente-qtd",s.textContent=i.qtd+"x",Ur.appendChild(s)}Ur.style.display="block"}else Ur.textContent=i.pergunta||(i.tipo==="chegada"?"chegou na live \u{1F44B}":""),Ur.style.display=Ur.textContent?"block":"none";zi.textContent="",on.jogo||(i.acao?Go(i.acao):i.danca&&Go("danca"));let e=i.tipo!=="monologo"&&i.tipo!=="operador";Pn.classList.toggle("vip",!!i.vip),e&&(Pn.style.display="block",ui=0,Pn.classList.remove("sai"),Pn.offsetWidth,Pn.classList.add("entra")),v.falando=!0,pg=v.estado==="acao"?null:"frente",Yo=cc||!!i.forcaSom,Bu=i.tipo==="presente",i.turma&&qo(i.turma);try{if(i.evento==="garca"){Pn.style.display="none";let n=i.garcaLugares||[],s=Math.max(1,Math.min(3,n.length||i.qtd||1));for(let r=0;r<s;r++)await lf(r,n[r]);Go("bravo"),Pn.style.display="block",ui=0,await FS(.3)}else i.evento==="patrao"&&(v.musicaCena="patrao",await kS(),await $t("patrao"))}catch(n){hn("evento falhou: "+n.message)}if(i.evento==="diva")try{await hE(i)}catch(n){hn("diva falhou: "+n.message),uE()}else if(i.evento==="voo")try{await oE(i)}catch(n){hn("voo falhou: "+n.message),Cf()}else if(i.evento==="touro"&&uc&&zn)try{await jS(i)}catch(n){hn("touro falhou: "+n.message),Jg()}else await ii(i.resposta,i.audio);if(i.evento==="patrao"&&v.caminhao){try{await XS(i),v.caminhao&&df(),i.resposta3?(zi.textContent="",await ii(i.resposta3,i.audio4)):i.resposta2&&!i.resposta3&&!v.protestou&&(zi.textContent="",await ii(i.resposta2,i.audio2))}catch(n){hn("caminh\xE3o falhou: "+n.message)}wf(),ku(),v.musicaCena=null}let t=i.rapida&&rs[0]&&rs[0].rapida;await new Promise(n=>setTimeout(n,i.rapida?250:1400)),e&&!t&&(Pn.classList.remove("entra"),Pn.classList.add("sai"),await new Promise(n=>setTimeout(n,i.rapida?200:350)),Pn.style.display="none"),v.falando=!1,Bu=!1,pg=null,RS=performance.now()+4e3,i.onDone&&i.onDone(),nc=!1,setTimeout(lc,t?60:i.rapida?200:500)}var Tu=[];function ot(i){Tu.push(i)}function US(i){for(let e=Tu.length-1;e>=0;e--)Tu[e](i)===!1&&Tu.splice(e,1)}var FS=i=>new Promise(e=>setTimeout(e,i*1e3)),nr=(i,e,t)=>{let n=e-i;return n=Math.atan2(Math.sin(n),Math.cos(n)),i+n*t},Bi=i=>i*i*(3-2*i);function vf(){let i=u=>{let h=((u-qt(0))%wt+wt)%wt;return h<wt/2?h:h-wt},e=i(v.pos.x),t=i(v.pos.z),n=Nr-1.5,s=is+1.5,r=Math.abs(e)>n&&Math.abs(e)<s,o=Math.abs(t)>n&&Math.abs(t)<s,a;r&&!o?a=!0:o&&!r?a=!1:a=Math.abs(Math.cos(v.yaw))>=Math.abs(Math.sin(v.yaw));let c=a?new T(0,0,-Math.sign(e||1)):new T(Math.sign(t||1),0,0),l=new T(-c.z,0,c.x);return{f:c,r:l}}var af=!1;function OS(){v.estado="evento",v.camYaw=v.yaw,af=!0}function ku(){wf(),v.balaoCanto=!1,v.estado="andar",v.camYaw=null,v.planoEvento=null,v.obj.visible=!0,Ut("andar",.5)}var BS=["rig_CharRoot","rig_CharRoot003","rig_CharRoot004","rig_CharRoot001","rig_CharRoot006","rig_CharRoot002","rig_CharRoot007","rig_CharRoot005"],HS=[1.68,1.78,1.8,1.7,1.25,1.82,1.72,1.66],zn=null,Du=null,cf=[],Gu=null;new ci().load("models/turma.glb",i=>{i.scene.updateMatrixWorld(!0),zn=BS.map((e,t)=>{let n=i.scene.getObjectByName(e);if(!n)return null;let s=i.animations.filter(r=>r.name.startsWith("c"+t+"_")).map(r=>{let o=r.clone();return o.name=r.name.slice(r.name.indexOf("_")+1),o});return{rig:n,clips:s,k:t,alt:HS[t]}}).filter(e=>e&&e.alt>=1.4),console.log("turma carregada",zn.length)},void 0,i=>hn("turma.glb falhou: "+i.message));new ci().load("models/patrao.glb",i=>{Du=i.scene,cf=i.animations;let e=i.animations.find(n=>n.name.startsWith("bravo"))?.tracks.find(n=>/Hips\.position$/.test(n.name)),t=i.animations.find(n=>n.name.startsWith("carregando"));if(e&&t){for(let n of t.tracks)if(/Hips\.position$/.test(n.name)){let s=n.values;for(let r=0;r<s.length;r+=3)s[r]=e.values[0],s[r+1]=e.values[1],s[r+2]=e.values[2]}}},void 0,i=>hn("patrao.glb falhou: "+i.message));var uc=null,ko=[];new ci().load("models/touro.glb",i=>{let e=new sn().setFromObject(i.scene),t=2.7/(e.max.z-e.min.z);i.scene.scale.setScalar(t),i.scene.position.y=-e.min.y*t,uc=i.scene,ko=i.animations,console.log("touro carregado",ko.map(n=>n.name+" "+n.duration.toFixed(1)).join(", "))},void 0,i=>hn("touro n\xE3o carregou: "+(i.message||i)));new ci().load("models/gaivota.glb",i=>{i.scene.updateMatrixWorld(!0);let e=new yt,t=new sn;i.scene.traverse(r=>{if(r.isMesh){let o=new pe(r.geometry.clone().applyMatrix4(r.matrixWorld),r.material.clone());o.material.metalness=0,o.material.roughness=.8,e.add(o),t.expandByObject(o)}});let n=t.getCenter(new T),s=t.max.x-t.min.x;for(let r of e.children)r.geometry.translate(-n.x,-n.y,-n.z),r.geometry.scale(1/s,1/s,1/s);Gu=e},void 0,i=>hn("gaivota.glb falhou: "+i.message));function Mf(i){let e=es(i.rig);i.rig.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.position.set(0,0,0);let t=new yt;t.add(e),e.traverse(l=>{l.isMesh&&(l.frustumCulled=!1,l.material=l.material.clone(),l.material.metalness=0,l.material.roughness=.85)});let n=new Di(e),s={};for(let l of i.clips){let u=n.clipAction(l);s[l.name]=u,zu[l.name]?.once&&(u.setLoop(js,1),u.clampWhenFinished=!0)}s.andar.play(),n.update(0),t.updateMatrixWorld(!0);let r=new sn().setFromObject(t,!0),o=r.max.y-r.min.y,a=i.alt/o;e.scale.multiplyScalar(a),t.updateMatrixWorld(!0);let c=new sn().setFromObject(t,!0);return e.position.set(-(c.min.x+c.max.x)/2,-c.min.y,-(c.min.z+c.max.z)/2),{inner:t,mixer:n,acts:s}}function Sf(){if(!Du)return null;let i=es(Du);i.traverse(u=>{u.isMesh&&(u.frustumCulled=!1,u.material&&(u.material.metalness=0))});let e=new yt;e.add(i);let t=new Di(i),n=cf.find(u=>u.name.startsWith("bravo"));n&&(t.clipAction(n).play(),t.update(0)),e.updateMatrixWorld(!0);let s=new sn().setFromObject(i,!0),r=1.72/(s.max.y-s.min.y);i.scale.multiplyScalar(r),e.updateMatrixWorld(!0);let o=new sn().setFromObject(i,!0);i.position.set(-(o.min.x+o.max.x)/2,-o.min.y,-(o.min.z+o.max.z)/2);let a=t,c={};for(let u of cf)c[u.name.split(".")[0]]=a.clipAction(u);c.bravo&&c.bravo.play();let l=u=>{let h=null;return i.traverse(d=>{!h&&d.isBone&&d.name.replace(/[^a-z]/gi,"").toLowerCase().endsWith(u.toLowerCase())&&(h=d)}),h};return e.userData.bracos={R:[l("mixamorigRightArm"),l("mixamorigRightForeArm"),l("mixamorigRightHand")],L:[l("mixamorigLeftArm"),l("mixamorigLeftForeArm"),l("mixamorigLeftHand")]},e.userData.mixer=a,e.userData.acts=c,e.userData.ik=null,Qe.add(e),ot(u=>{if(!e.parent)return!1;a.update(u),e.userData.ik&&(e.updateMatrixWorld(!0),e.userData.ik())}),e}function zS(){let i=new yt,e={value:0};for(let t of Gu.children){let n=t.material.clone();n.onBeforeCompile=s=>{s.uniforms.uFlap=e,s.vertexShader=`uniform float uFlap;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        { float sx = sign(transformed.x); float ax = abs(transformed.x);
          float w = smoothstep(.06, .5, ax); float ang = uFlap * w;
          vec2 p = vec2(ax - .06, transformed.y); float c = cos(ang), s = sin(ang);
          transformed.x = sx * (.06 + p.x * c - p.y * s); transformed.y = p.x * s + p.y * c; }`)},n.customProgramCacheKey=()=>"gaivota",i.add(new pe(t.geometry,n))}return i.userData.asas=[],i.userData.flap=e,i.scale.setScalar(1.7),i}function Wg(){if(Gu)return zS();let i=new yt,e=new pt({color:16052714,roughness:.8}),t=new pt({color:10133670,roughness:.8}),n=new pt({color:15905076,roughness:.6}),s=new xt({color:1118481}),r=new pe(new fn(.22,14,10),e);r.scale.set(1,.9,2.1),i.add(r);let o=new pe(new rn(.045,.06,.55,8),e);o.position.set(0,.2,.45),o.rotation.x=.9,i.add(o);let a=new pe(new fn(.08,10,8),e);a.position.set(0,.38,.66),i.add(a);let c=new pe(new fn(.016,6,6),s);c.position.set(.06,.4,.7),i.add(c);let l=c.clone();l.position.x=-.06,i.add(l);let u=new pe(new Li(.03,.32,8),n);u.rotation.x=Math.PI/2,u.position.set(0,.36,.88),i.add(u);for(let d of[-1,1]){let f=new pe(new rn(.012,.012,.6,5),s);f.rotation.x=Math.PI/2-.2,f.position.set(d*.06,-.12,-.6),i.add(f)}let h=[];for(let d of[-1,1]){let f=new yt;f.position.set(d*.12,.08,.05),i.add(f);let m=new Xt;m.setAttribute("position",new Pt([0,0,.28,d*.95,.02,.05,0,0,-.32,d*.95,.02,.05,d*.8,0,-.25,0,0,-.32],3)),m.computeVertexNormals(),f.add(new pe(m,new pt({color:16052714,roughness:.8,side:tn})));let _=new pe(new vn(.22,.3),new pt({color:2829099,side:tn}));_.rotation.x=-Math.PI/2,_.position.set(d*.88,.025,-.08),f.add(_),h.push([f,d])}return i.userData.asas=h,i.scale.setScalar(.95),i}function Ef(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#f7f6ef";let t=(s,r,o)=>{e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()};t(64,46,30),t(44,56,18),t(86,54,16),t(62,28,14);for(let[s,r,o]of[[42,46,7],[64,70,9],[88,40,6],[76,56,5]])e.fillRect(s-o/2,50,o,r),t(s,50+r,o*.75);e.fillStyle="rgba(120,130,90,.55)",t(60,44,9),t(70,50,6),e.fillStyle="rgba(40,40,40,.5)",t(56,40,4);let n=new In(i);return n.colorSpace=It,n}var Fs=null,os=[],Nw=new Ra,Nu=null,Wo=null;function VS(){if(!v.cabeca)return null;if(v.obj.updateMatrixWorld(!0),v.topoCabeca)return v.cabeca.localToWorld(v.topoCabeca.clone());let i=v.cabeca.getWorldPosition(new T);return i.y+=.2,i}function Xg(){if(Fs=Fs||Ef(),Wo=Wo||new xt({map:Fs,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),!v.cabeca||!v.topoCabeca)return Uu();let i=v.topoCabeca.clone().normalize(),e=.1,t=new pe(new fn(e,20,10,0,Math.PI*2,0,Math.PI*.3),Wo),n=1/v.cabeca.getWorldScale(new T).x;t.scale.setScalar(n),t.position.copy(v.topoCabeca).addScaledVector(i,(-e+.004)*n),t.quaternion.setFromUnitVectors(new T(0,1,0),i),t.rotateY(Ge()*6.28),v.cabeca.add(t),os.push(t),clearTimeout(Nu),Nu=setTimeout(()=>{for(let s of os)s.parent&&s.parent.remove(s),s.geometry.dispose();os.length=0},9e4)}function Uu(){Fs=Fs||Ef(),Wo=Wo||new xt({map:Fs,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});let i=os.length,e=Math.min(1,i/10),t=0,n=1.3,s=v.peitoZ||.18;for(let d=0;d<12;d++){let f=(Ge()-.5)*2*(.08+.17*e),m=1.24+Ge()*.14-e*Ge()*.7+e*Ge()*.06,_=v.frenteCorpo&&v.frenteCorpo.get(Math.round(m/.05)+":"+Math.round(f/.04));if(_!==void 0||!v.frenteCorpo){t=f,n=m,s=_??s;break}}let r=.26+Ge()*.1+e*.06,o=new pe(new vn(r*.85,r),Wo),a=v.obj.localToWorld(new T(t,n,s+.02)),c=new T(Math.sin(v.yaw),0,Math.cos(v.yaw));o.position.copy(a),o.lookAt(a.clone().add(c)),o.rotateZ((Ge()-.5)*1.6),Qe.add(o);let l=v.peito||v.obj,u=1e9,h=new T;for(let d of v.ossosMancha||[]){d.getWorldPosition(h);let f=h.distanceToSquared(a);f<u&&(u=f,l=d)}for(l.attach(o),os.push(o);os.length>40;){let d=os.shift();d.parent&&d.parent.remove(d),d.geometry.dispose()}clearTimeout(Nu),Nu=setTimeout(()=>{for(let d of os)d.parent&&d.parent.remove(d),d.geometry.dispose();os.length=0},9e4)}var yg=-1;function lf(i=0,e){let t=(e?e==="careca":Ge()<.35)&&!!v.topoCabeca;return new Promise(n=>{let s=Wg();Qe.add(s),$t("garca"),s.traverse(_=>{if(_.isMesh){for(let g of[].concat(_.material))g.transparent=!0;_.renderOrder=20,_.onBeforeRender=g=>{let x=g.info.render.frame;yg!==x&&(yg=x,g.clearDepth())}}});let r=document.getElementById("cardapio");r&&(r.style.transition="opacity .3s",r.style.opacity=".25");let o=()=>{r&&(r.style.opacity="")},{f:a}={f:new T(Math.sin(v.yaw),0,Math.cos(v.yaw))},c=new T(a.z,0,-a.x),l=i?(i%2?-1:1)*(lf.lado||1):lf.lado=Ge()<.5?1:-1,u=5.2,h=0,d=!1,f=null,m=0;ot(_=>{h+=_;let g=h/u,x;g<.35?x=-12+11.7*Bi(g/.35):g<.6?x=-.3+.6*((g-.35)/.25):x=.3+14*Math.pow((g-.6)/.4,2);let M=Math.sin(g*Math.PI)*.25,R=new T(Math.sin(v.camYaw??v.yaw),0,Math.cos(v.camYaw??v.yaw)),E=new T(R.z,0,-R.x);s.position.copy(v.pos).addScaledVector(R,-1.4).addScaledVector(E,x*l*.8),s.position.y=v.pos.y+2.5+M,s.lookAt(s.position.clone().addScaledVector(E,l).add(new T(0,g>.6?.15:0,0)));let I=g>.35&&g<.6?Math.sin(h*22)*.45:Math.sin(h*11)*.7;for(let[A,p]of s.userData.asas)A.rotation.z=p*I;if(s.userData.flap&&(s.userData.flap.value=I),!d&&g>.45&&(d=!0,f=new pe(new fn(.05,8,6),new xt({color:16250607,transparent:!0})),f.renderOrder=21,f.position.copy(s.position),f.position.y-=.15,Qe.add(f)),f){m+=_;let A=t?VS()||v.pos.clone().setY(v.pos.y+1.75):v.pos.clone().addScaledVector(R,.18).setY(v.pos.y+1.4);f.position.lerp(A,Math.min(1,_*7+m*.12)),(f.position.distanceTo(A)<.08||m>.7)&&(Qe.remove(f),f=null,t?Xg():Uu(),$t("peido"),n())}if(h>u)return Qe.remove(s),o(),d||(Uu(),$t("peido"),n()),!1})})}var Kd=null;function qg(){if(Kd)return Kd;let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d");e.fillStyle="#f3eee2",e.fillRect(0,0,512,256),e.fillStyle="#1f3b73",e.fillRect(0,0,512,46),e.fillRect(0,210,512,46),e.fillStyle="#c0262d",e.font="bold 64px Georgia, serif",e.textAlign="center",e.fillText("JORNAL",256,112),e.fillStyle="#1b1b1b",e.font="bold 34px Georgia, serif",e.fillText("DO BAIRRO",256,156),e.font="italic 22px Georgia, serif",e.fillText("entregas desde 1962",256,192),e.fillStyle="#ffffff",e.font="bold 22px Arial",e.fillText("DAILY NEWS \u2022 DAILY NEWS \u2022 DAILY NEWS",256,31);let t=new In(i);return t.colorSpace=It,Kd=t}function bf(){let i=new yt,e=new pt({color:2046835,roughness:.5}),t=new pt({color:15986402,roughness:.7}),n=new pt({map:qg(),roughness:.7}),s=new pt({color:2240576,roughness:.2,metalness:.3}),r=new pt({color:1381653,roughness:.9}),o=new pt({color:13620182,roughness:.3,metalness:.6}),a=new pe(new ht(2.3,2.4,4.2),[n,n,t,t,n,t]);a.position.set(0,1.85,-.9),i.add(a),a.geometry.groups.forEach((I,A)=>I.materialIndex=A);let c=new pe(new ht(2.2,1.7,1.8),e);c.position.set(0,1.4,2.15),i.add(c);let l=new pe(new ht(2.1,.8,.8),e);l.position.set(0,.95,3.35),i.add(l);let u=new pe(new ht(2.05,.7,.05),s);u.position.set(0,1.8,3.06),u.rotation.x=-.15,i.add(u);for(let I of[-1,1]){let A=new pe(new ht(.05,.6,.9),s);A.position.set(I*1.11,1.75,2.25),i.add(A)}let h=new yt;h.position.set(-1.12,1.25,2.2+.475),i.add(h);let d=new pe(new ht(.04,1.25,.95),new pt({color:2772111,roughness:.5}));d.position.set(0,0,-.475),h.add(d);let f=new pe(new ht(.05,.45,.7),s);f.position.set(-.01,.3,-.45),h.add(f),i.userData.portaGeo=d,i.userData.dobra=h;let m=new pe(new vn(.68,.68),new xt({color:328965}));m.rotation.x=-Math.PI/2,m.position.set(-.55,3.056,-.9),i.add(m);let _=new yt;_.position.set(-.55+.38,3.06,-.9),i.add(_);let g=new pe(new ht(.76,.05,.76),new pt({color:9080726,roughness:.45,metalness:.5}));g.position.set(-.38,.025,0),_.add(g);let x=new pe(new ht(.06,.04,.22),o);x.position.set(-.66,.065,0),_.add(x),i.userData.alcapao=_;let M=new pe(new ht(1.4,.5,.05),o);M.position.set(0,.95,3.76),i.add(M);for(let I of[-1,1]){let A=new pe(new $n(.15,12),new xt({color:16774084}));A.position.set(I*.78,1,3.77),i.add(A)}let R=new pe(new ht(2,.3,6.6),new pt({color:2236962}));R.position.set(0,.55,.35),i.add(R);let E=[];for(let I of[2.6,-.7,-2.1])for(let A of[-1,1]){let p=new pe(new rn(.48,.48,.35,16),r);p.rotation.z=Math.PI/2,p.position.set(A*1.02,.48,I),i.add(p),E.push(p)}return i.userData.rodas=E,i}function Yg(){let i=t=>{let n=((t-qt(0))%wt+wt)%wt;return Math.abs(n<wt/2?n:n-wt)},e=is+1.5;return i(v.pos.x)<e&&i(v.pos.z)<e}async function kS(){if(Yg()){let i=a=>{let c=((a-qt(0))%wt+wt)%wt;return c<wt/2?c:c-wt},e=i(v.pos.x),t=i(v.pos.z),n=is+2.5,s=Math.abs(Math.sin(v.yaw))>=Math.abs(Math.cos(v.yaw)),r=s?new T(Math.sign(e)||1,0,0):new T(0,0,Math.sign(t)||1),o=n-Math.abs(s?e:t);if(o>0){let a=v.pos.clone(),c=a.clone().addScaledVector(r,o),l=o/1.5;v.estado="evento",Ut("andar",.25);let u=v.yaw,h=Math.atan2(r.x,r.z);await new Promise(d=>{let f=0;ot(m=>{f+=m;let _=Math.min(1,f/l);if(v.yaw=nr(u,h,Math.min(1,_*4)),v.pos.lerpVectors(a,c,_),_>=1)return d(),!1})})}}return new Promise(i=>{OS(),Ut("bravo",.5);let{f:e,r:t}=vf(),n=bf();Qe.add(n);let s=v.pos.clone().addScaledVector(t,-(Lg-3.05)).addScaledVector(e,-1.6);s.y=0,v.planoEvento={base:v.pos.clone(),f:e,r:t};for(let[l,u,h]of Vu){let d=u-s.x,f=h-s.z,m=d*e.x+f*e.z;Math.abs(d*t.x+f*t.z)<3&&m>-40&&m<8&&Us.set(l,999,999,0)}let r=s.clone().addScaledVector(e,-34);n.position.copy(r),n.rotation.set(0,Math.atan2(e.x,e.z),0,"YXZ");let o=2.6,a=0,c=!1;ot(l=>{a+=l,!c&&a>o-1.6&&(c=!0,$t("freio"));let u=Math.min(1,a/o),h=1-Math.pow(1-u,3),d=n.position.clone();n.position.lerpVectors(r,s,h);let f=n.position.distanceTo(d)/Math.max(l,.001);for(let m of n.userData.rodas)m.rotation.x+=f*l/.48;if(n.rotation.x=u>.92&&u<1?Math.sin(a*30)*.01:0,u>=1){let m=Sf();if(m){let _=n.position.clone().addScaledVector(t,1.6).addScaledVector(e,2.2);m.position.set(_.x,v.pos.y,_.z),m.rotation.y=Math.atan2(v.pos.x-_.x,v.pos.z-_.z),v.caminhao.patrao=m}return i({cam:n,f:e,r:t}),!1}}),v.caminhao={cam:n,f:e,r:t}})}function GS(){if(wf(),!v.cabeca)return;v.obj.updateMatrixWorld(!0);let i=v.cabeca.getWorldPosition(new T),e=new T(0,0,1).transformDirection(v.obj.matrixWorld);e.y=0,e.normalize();let t=new T(-e.z,0,e.x),n=v.altCabeca||.26,s=new pe(new fn(n*.13,16,12),new pt({color:4857180,roughness:.55,emissive:2230828}));s.scale.set(1.15,.85,.3),s.position.copy(i).addScaledVector(new T(0,1,0),n*(v.olhoY??.52)).addScaledVector(e,n*(v.olhoF??.4)).addScaledVector(t,n*(v.olhoL??.24)),s.lookAt(s.position.clone().add(e)),Qe.add(s),v.cabeca.attach(s),v.olhoRoxo=s}function wf(){let i=v.olhoRoxo;i&&(i.parent&&i.parent.remove(i),i.geometry.dispose(),v.olhoRoxo=null)}function WS(i=1){if(Yo)try{Ve=Ve||new(window.AudioContext||window.webkitAudioContext);let e=Ve.currentTime,t=Ve.createBuffer(1,Ve.sampleRate*.12,Ve.sampleRate),n=t.getChannelData(0);for(let u=0;u<n.length;u++)n[u]=(Math.random()*2-1)*Math.pow(1-u/n.length,5);let s=Ve.createBufferSource();s.buffer=t;let r=Ve.createBiquadFilter();r.type="bandpass",r.frequency.value=900+Math.random()*900,r.Q.value=.8;let o=Ve.createGain();o.gain.value=1.6*i,s.connect(r),r.connect(o),o.connect(hi()),s.start(e);let a=Ve.createOscillator();a.type="sine";let c=130+Math.random()*60;a.frequency.setValueAtTime(c,e),a.frequency.exponentialRampToValueAtTime(45,e+.18);let l=Ve.createGain();l.gain.setValueAtTime(1.2*i,e),l.gain.exponentialRampToValueAtTime(.001,e+.22),a.connect(l),l.connect(hi()),a.start(e),a.stop(e+.25)}catch{}}function Zg(i,e=16){let t=[];for(let s=0;s<e;s++){let r=new Pi(new mi({map:li(),color:11901558,transparent:!0,opacity:.7,depthWrite:!1}));r.position.copy(i),r.position.y+=.15+Math.random()*.4,r.position.x+=(Math.random()-.5)*1.4,r.position.z+=(Math.random()-.5)*1.4;let o=.6+Math.random()*.8;r.scale.setScalar(o),Qe.add(r),t.push({m:r,s0:o,v:new T((Math.random()-.5)*1.5,.4+Math.random()*.6,(Math.random()-.5)*1.5),vida:1.6+Math.random()})}let n=0;ot(s=>{n+=s;let r=0;for(let o of t){let a=n/o.vida;if(a>=1){o.m.parent&&Qe.remove(o.m);continue}r++,o.m.position.addScaledVector(o.v,s*(1-a)),o.m.scale.setScalar(o.s0*(1+a*2.2)),o.m.material.opacity=.7*(1-a)}if(!r)return!1})}async function XS(i){let e=i.audio3;v.protestou=!1;let{cam:t,f:n,r:s}=v.caminhao,r=v.caminhao.patrao,o=t.position.clone().addScaledVector(s,1.35).addScaledVector(n,2.2);o.y=v.pos.y;let a=t.userData.dobra,c=(O,H)=>new Promise(D=>{if(!a)return D();let X=a.rotation.y,W=0;ot(B=>{W+=B;let $=Math.min(1,W/H);if(a.rotation.y=X+(O-X)*Bi($),$>=1)return D(),!1})}),l=O=>new Promise(H=>{let D=0;ot(X=>{if(D+=X,D>O)return H(),!1})}),u=(O,H)=>new Promise(D=>{let X=0;ot(W=>{X+=W;let B=O*(1-X/H);if(t.rotation.z=Math.sin(X*22)*.04*B,t.position.y=Math.abs(Math.sin(X*13))*.08*B,X>H)return t.rotation.z=0,t.position.y=0,D(),!1})}),h=t.localToWorld(new T(0,1.3,2.15));if(r){let O=r.userData.acts,H=(Ie,Ne=.25)=>{let Fe=O[Ie];if(Fe){for(let[tt,ne]of Object.entries(O))if(tt!==Ie&&ne.isRunning()){Fe.reset().play(),Fe.crossFadeFrom(ne,Ne,!1);return}Fe.reset().play()}},D=(Ie,Ne,Fe)=>new Promise(tt=>{let ne=r.position.clone(),ft=r.rotation.y,lt=Math.atan2(Ne.x,Ne.z),Ft=0;ot(Rt=>{Ft+=Rt;let Ot=Math.min(1,Ft/Fe);if(r.rotation.y=nr(ft,lt,Math.min(1,Ot*2.5)),r.position.lerpVectors(ne,Ie,Bi(Ot)),Ot>=1)return tt(),!1})}),X=s.clone().negate(),W=t.position.clone().addScaledVector(s,1.75).addScaledVector(n,1.55);W.y=r.position.y,H("andar"),await D(W,X,.55),O.abrir_porta&&(O.abrir_porta.timeScale=1.7,O.abrir_porta.setLoop(js,1),O.abrir_porta.clampWhenFinished=!0,H("abrir_porta",.2)),await l(.45),await c(1.25,.4),await l(.15),v.yaw=Math.atan2(X.x,X.z);let B=v.pos.clone().addScaledVector(s,.75);B.y=r.position.y,H("andar"),await D(B,X,.8),H("bravo");let $=null,Y=null,Q=[],he=new T;v.obj.traverse(Ie=>{Ie.isBone&&/Neck$/.test(Ie.name)&&($=Ie),Ie.isBone&&/Hips$/.test(Ie.name)&&(Y=Ie),Ie.isBone&&/(Head|Neck|Spine2|Hips|Arm|ForeArm|Hand|UpLeg|Leg|Foot)$/.test(Ie.name)&&Q.push(Ie)});let Ce=0,xe=()=>{let Ie=new T(Math.sin(r.rotation.y),0,Math.cos(r.rotation.y)),Ne=new T(-Ie.z,0,Ie.x),Fe=new at().setFromAxisAngle(new T(0,1,0),r.rotation.y),tt=r.position.clone().addScaledVector(Ie,.55);return tt.y=.12+.25*Ce,v.carregado={pos:tt,quat:Fe},{bF:Ie,bR:Ne}};r.userData.ik=()=>{let{bF:Ie,bR:Ne}=xe();if(!$||!Y)return;v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(v.carregado.quat),v.obj.updateMatrixWorld(!0);let Fe=1e9;for(let ft of Q)ft.getWorldPosition(he),Fe=Math.min(Fe,he.sub(r.position).dot(Ie));Fe<.35&&(v.carregado.pos.addScaledVector(Ie,.35-Fe),v.obj.position.copy(v.carregado.pos),v.obj.updateMatrixWorld(!0));let tt=$.getWorldPosition(new T).addScaledVector(Ie,-.1);tt.y+=.04;let ne=Y.getWorldPosition(new T).addScaledVector(Ie,-.14);rc(r.userData.bracos.R,tt,Ne),rc(r.userData.bracos.L,ne,Ne.clone().negate())},Ut(v.acts.debatendo?"debatendo":"flutuar",.2);let Z=Promise.resolve();i.resposta2&&i.resposta3&&(zi.textContent="",v.protestou=!0,Z=ii(i.resposta2,i.audio2)),await new Promise(Ie=>{let Ne=0;ot(Fe=>{if(Ne+=Fe,Ce=Math.min(1,Ne/.35),Ne>.7)return Ie(),!1})});let de=o.clone().addScaledVector(s,1.3);de.y=r.position.y,H("andar"),O.andar&&(O.andar.timeScale=1.6),await D(de,X,1),H("bravo"),await Promise.race([Z,l(3.5)]);let fe=v.carregado.pos.clone(),ee=v.carregado.quat.clone();r.userData.ik=null,await new Promise(Ie=>{let Ne=0;ot(Fe=>{Ne+=Fe;let tt=Math.min(1,Ne/.5),ne=fe.clone().lerp(h.clone().setY(.4),tt);ne.y+=Math.sin(tt*Math.PI)*1;let ft=ee.clone().multiply(new at().setFromAxisAngle(new T(1,0,0),tt*Math.PI*1.5));if(v.carregado={pos:ne,quat:ft},tt>=1)return Ie(),!1})}),v.carregado=null,v.obj.visible=!1,v.pos.copy(o),r.visible=!1,Vo();let oe=u(1.4,.5);await l(.15),await c(0,.2),Vo(),await oe,await l(.15);let ue=$t("briga",1.1),_e=(async()=>{await l(.3),i.briga&&(zi.textContent="",await ii(i.briga,i.audioBriga)),await l(.3)})(),Pe=!1,$e=!1,Xe=!0;ue.then(()=>{Pe=!0}),_e.then(()=>{$e=!0,Xe=!1,zr("briga",.3)}),setTimeout(()=>{Xe=!1,zr("briga",.3)},6e3),await new Promise(Ie=>{let Ne=0,Fe=null;ot(tt=>{Ne+=tt,!Xe&&Fe===null&&(Fe=Ne);let ne=Xe?1:Math.max(0,1-(Ne-Fe)*3);if(t.rotation.z=(Math.sin(Ne*19)*.05+Math.sin(Ne*31)*.025)*ne,t.position.y=Math.abs(Math.sin(Ne*11))*.1*ne,!Xe&&ne<=0)return t.rotation.z=0,t.position.y=0,Ie(),!1})}),await l(.15)}else Ut("andar",.3),v.acts.andar.timeScale=1,await new Promise(O=>{let H=v.pos.clone(),D=v.yaw,X=Math.atan2(o.x-H.x,o.z-H.z),W=0;ot(B=>{W+=B;let $=Math.min(1,W/1.4);if(v.yaw=nr(D,X,Math.min(1,$*3)),v.pos.lerpVectors(H,o,Bi($)),$>=1)return O(),!1})}),v.obj.visible=!1,await u(1,1.5);let d=Math.atan2(s.x,s.z),f=new at().setFromAxisAngle(new T(0,1,0),d),m=t.localToWorld(new T(0,3.05,-.9)).addScaledVector(s,.55),_=v.pos.y;Ut("bravo",.01),v.yaw=d,v.carregado={pos:m.clone().setY(m.y-3),quat:f.clone()},v.obj.visible=!0,v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(f),v.mixer.update(.05),v.obj.updateMatrixWorld(!0);let g=v.cabeca?v.cabeca.getWorldPosition(new T).y-v.obj.position.y:1.6,x=m.clone().setY(m.y-g+.04),M=x.clone().setY(x.y-.45);v.carregado={pos:M.clone(),quat:f.clone()};let R=v.planoEvento,E=t.userData.alcapao;E&&(Vo(),await new Promise(O=>{let H=0;ot(D=>{H+=D;let X=Math.min(1,H/.22);if(E.rotation.z=-1.95*(1-Math.pow(1-X,3)),X>=1)return O(),!1})})),await l(.1),GS();let I=m.clone().setY(m.y+.22);v.balaoCanto=!0,v.planoEvento={cam:I.clone().addScaledVector(s,1.05).addScaledVector(n,.15).setY(I.y+.12),olha:I.clone().setY(I.y-.03),corte:!0},await new Promise(O=>{let H=0;ot(D=>{H+=D;let X=Bi(Math.min(1,H/.35));if(v.carregado={pos:M.clone().lerp(x,X),quat:f.clone()},X>=1)return O(),!1})}),await l(1.5);let A=o.clone().addScaledVector(s,2.1).addScaledVector(n,.8);A.y=_;let p=m.clone().lerp(A,.5);v.planoEvento={cam:p.clone().addScaledVector(n,9.5).addScaledVector(s,3.2).setY(_+3.1),olha:p.clone().addScaledVector(s,.3).setY(_+2.3),corte:!0};let w=m.clone();v.acts.saltando&&Ut("saltando",.15),await new Promise(O=>{let H=0;ot(D=>{H+=D;let X=Math.min(1,H/.5),W=x.clone().lerp(w,Bi(X));if(W.y+=Math.sin(X*Math.PI)*.35,v.carregado={pos:W,quat:f.clone()},X>=1)return O(),!1})}),Ut("bravo",.25);let S=(O,H)=>new Promise(D=>{let X=v.yaw,W=0;ot(B=>{W+=B;let $=Bi(Math.min(1,W/H));if(v.yaw=nr(X,O,$),v.carregado={pos:w.clone(),quat:new at().setFromAxisAngle(new T(0,1,0),v.yaw)},$>=1)return D(),!1})});await l(.1),await S(d+1,.3),await l(.25),await S(d-1,.4),await l(.25),await S(d,.2),await l(.1);let F=o,z=F.clone().addScaledVector(s,.3);z.y=_;{Ut("flutuar",.1),v.yaw=Math.atan2(s.x*1.7+n.x*.8,s.z*1.7+n.z*.8);let O=new at().setFromAxisAngle(new T(0,1,0),v.yaw),H=de=>O.clone().multiply(new at().setFromAxisAngle(new T(1,0,0),de)),D=new T(0,.95,0),X=w.clone();X.y=w.y+.95;let W=F.clone().addScaledVector(s,2.1).addScaledVector(n,.8);W.y=_+.2;let B=.8;await new Promise(de=>{let fe=0;ot(ee=>{fe+=ee;let oe=Math.min(1,fe/B),ue=X.clone().lerp(W,oe);ue.y=X.y+(W.y-X.y)*oe*oe+Math.sin(oe*Math.PI)*.7;let _e=H(Math.min(Math.PI/2,.3+oe*1.6));if(v.carregado={pos:ue.clone().sub(D.clone().applyQuaternion(_e)),quat:_e},oe>=1)return de(),!1})}),Zg(W.clone().setY(_),18),WS(1.4),v.balaoCanto=!1,Vo();let $=W.clone(),Y=W.clone().addScaledVector(s,.45).addScaledVector(n,.2);await new Promise(de=>{let fe=0;ot(ee=>{fe+=ee;let oe=Math.min(1,fe/.3),ue=$.clone().lerp(Y,1-Math.pow(1-oe,2)),_e=H(Math.PI/2);if(v.carregado={pos:ue.clone().sub(D.clone().applyQuaternion(_e)),quat:_e},oe>=1)return de(),!1})}),v.pos.copy(Y).setY(z.y);let Q=v.acts.levantando,he=H(Math.PI/2),Ce=Y.clone().sub(D.clone().applyQuaternion(he)),xe=new at().setFromAxisAngle(new T(0,1,0),v.yaw),Z=v.pos.clone();Q&&(Q.timeScale=0,Q.time=0,Ut("levantando",.3)),await new Promise(de=>{let fe=0;ot(ee=>{fe+=ee;let oe=Bi(Math.min(1,fe/.3));if(v.carregado={pos:Ce.clone().lerp(Z,oe),quat:he.clone().slerp(xe,oe)},oe>=1)return de(),!1})}),v.carregado=null}if(c(0,.3),v.acts.levantando){v.acts.levantando.timeScale=2.3,v.mixer&&v.acts.levantando.getEffectiveWeight()<.9&&Ut("levantando",.25);let O=v.acts.levantando.getClip().duration/2.3;setTimeout(()=>{v.caminhao&&df()},900);let H=v.acts.levantando,D=H.getClip().duration;await new Promise(X=>{let W=0;ot(B=>{if(W+=B,H.time>=D-.3||W>O*3)return X(),!1})})}else df();Qe.remove(r||new Vt),v.caminhao&&(v.caminhao.patrao=null),v.yaw=Math.atan2(n.x,n.z),Ut("bravo",.4)}var qS=new T;function YS(){if(!v.ossosChao||!v.obj.visible)return;let i=v.chaoY!=null?v.chaoY:v.pos.y;if(v.obj.position.y>i+3)return;v.obj.updateMatrixWorld(!0);let e=0;for(let t of v.ossosChao){let n=t.o.getWorldPosition(qS).y;e=Math.max(e,i+t.f-n)}e>.002&&(v.obj.position.y+=e,v.obj.updateMatrixWorld(!0))}var Si=null;function Kg(){let i=new yt,e=es(uc);i.add(e),e.traverse(o=>{o.isMesh&&(o.frustumCulled=!1,o.castShadow=!1)});let t=new Di(e),n=t.clipAction(ko[2]||ko[0]);n.timeScale=2.1,n.play();let s=ko[0]?t.clipAction(ko[0]):null,r={};return e.traverse(o=>{o.isBone&&(r[o.name.replace(/_\d+$/,"").replace("Quadruped_Skeleton_","")]=o)}),i.userData={mixer:t,corre:n,parado:s,pescoco:[r.Spine5,r.Spine6,r.Chest1].filter(Boolean),lombo:r.Spine2||r.Spine1,chifrada:0},Qe.add(i),i}function ZS(i){let e=zn[(KS(i.nome||"")>>>0)%zn.length],t=Mf(e),n=new yt;n.add(t.inner),Qe.add(n);let s=t.acts.sentar,r=0;if(s){s.play();let f=1e9,m=null;t.inner.traverse(_=>{!m&&_.isBone&&/Pelvis|Hips|bip[_\s]?\d*_?\d*$/i.test(_.name)&&(m=_)});for(let _=0;_<s.getClip().duration;_+=.2){s.time=_,t.mixer.update(0),t.inner.updateMatrixWorld(!0);let g=m?m.getWorldPosition(new T).y:0;g<f&&(f=g,r=_)}s.time=r,s.paused=!0,t.acts.andar.stop()}t.mixer.update(0),t.inner.updateMatrixWorld(!0);let o={};t.inner.traverse(f=>{let m=f.isBone&&/bip[_\s]?([LR])[_\s]?(Thigh|Calf)/i.exec(f.name);m&&!o[m[1]+m[2]]&&(o[m[1]+m[2]]=f)});let a=null;t.inner.traverse(f=>{!a&&f.isBone&&/Pelvis/i.test(f.name)&&(a=f)});let c=o.LThigh?o.LThigh.getWorldPosition(new T).y:e.alt*.45,l=null;t.inner.traverse(f=>{!l&&/^bip[_\s]?Head\d*_\d+$/i.test(f.name)&&(l=f)}),l||t.inner.traverse(f=>{!l&&f.isBone&&/head/i.test(f.name)&&!/nub|top|end/i.test(f.name)&&(l=f)}),l&&l.scale.setScalar(.001);let u=r0(i.foto,i.nome);Qe.add(u);let h=document.createElement("div");h.className="morador";let d=document.createElement("span");return d.textContent="@"+String(i.nome||i.arroba||"").slice(0,18),h.append(d),{holder:n,pe:t,ossos:a0(t.inner),pernas:o,osCab:l,cab:u,rot:h,yQ:c,alt:e.alt,tchau:0}}function KS(i){let e=0;for(let t of String(i))e=e*31+t.charCodeAt(0)|0;return e}function Au(i,e,t=1){let n=new Pi(new mi({map:li(),color:11901558,transparent:!0,opacity:.6*t,depthWrite:!1}));n.position.copy(e),n.position.y+=.3+Math.random()*.5,n.position.x+=(Math.random()-.5)*1.2,n.position.z+=(Math.random()-.5)*1.2;let s=1+Math.random();n.scale.setScalar(s),Qe.add(n),i.poeiras.push({m:n,t:0,s0:s,vida:2+Math.random()*1.2})}function JS(i){let e=new yt;e.position.copy(i);let t=new pe(new Li(1.9,9,32,1,!0),new xt({color:16773572,transparent:!0,opacity:0,blending:Ni,depthWrite:!1,side:tn}));t.position.y=4.5,e.add(t);let n=new pe(new $n(2,32),new xt({color:16773572,transparent:!0,opacity:0,blending:Ni,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.2,e.add(n),Qe.add(e);let s=1,r=0;return ot(o=>{if(r+=(s-r)*Math.min(1,o*6),t.material.opacity=.22*r,n.material.opacity=.35*r,s===0&&r<.02)return Qe.remove(e),!1}),{some:()=>{s=0}}}function Jg(){let i=Si;if(i){Si=null,v.musicaCena=null;for(let e of i.poeiras)Qe.remove(e.m);for(let e of i.nuvens||[])Qe.remove(e);i.touro&&Qe.remove(i.touro),i.mont&&(Qe.remove(i.mont.holder),Qe.remove(i.mont.cab),i.mont.rot.remove()),v.carregado=null,v.cenaLivre=!1,v.obj.visible=!0}}async function jS(i){let e=xe=>new Promise(Z=>{let de=0;ot(fe=>{if(de+=fe,de>xe)return Z(),!1})}),{r:t}=vf(),n=new T(Math.sin(v.yaw),0,Math.cos(v.yaw)),s=new T(-t.z,0,t.x);n.dot(s)<0&&s.negate();let r=s;v.estado="evento",v.cenaLivre=!0,Ut("bravo",.4);let o=v.pos.clone(),a=Si={poeiras:[],nuvens:[],lento:1};v.planoEvento={cam:o.clone().addScaledVector(r,5.2).addScaledVector(t,.9).setY(o.y+1.9),olha:o.clone().addScaledVector(r,-6).setY(o.y+1.1),corte:!0};let c=a.touro=Kg(),l=c.userData,u=o.clone().addScaledVector(r,-34);u.y=o.y-.16,c.position.copy(u),c.rotation.y=Math.atan2(r.x,r.z),c.visible=!1;let h=a.mont=ZS(i);ot(xe=>{if(Si!==a)return!1;if(l.pescocoBase&&l.pescoco.forEach((ue,_e)=>ue.quaternion.copy(l.pescocoBase[_e])),l.mixer.update(xe*a.lento),h.pe.mixer.timeScale=a.lento,l.pescoco.length){l.pescocoBase=l.pescoco.map(_e=>_e.quaternion.clone());let ue=l.chifrada;for(let _e of l.pescoco)_e.rotateX(ue*.5)}c.updateMatrixWorld(!0);let Z=l.lombo?l.lombo.getWorldPosition(new T):c.position.clone().setY(1.3);h.holder.position.set(Z.x,Z.y+.32-h.yQ,Z.z),h.holder.rotation.y=c.rotation.y,h.holder.visible=c.visible,h.cab.visible=c.visible,h.pe.mixer.update(xe),h.holder.updateMatrixWorld(!0);let de=new T(Math.sin(c.rotation.y),0,Math.cos(c.rotation.y)),fe=new T(-de.z,0,de.x);for(let[ue,_e]of[["L",-1],["R",1]]){let Pe=h.pernas[ue+"Thigh"],$e=h.pernas[ue+"Calf"];if(!Pe||!$e)continue;let Xe=Pe.getWorldPosition(new T),Ie=$e.getWorldPosition(new T),Ne=Ie.clone().sub(Xe),Fe=fe.clone().multiplyScalar(_e*Math.sign(fe.dot(Xe.clone().sub(h.holder.position))||_e));dc(Pe,Ne,Ne.clone().normalize().addScaledVector(Fe,.8).normalize())}if(h.ossos){let ue=performance.now()/1e3,_e=Math.abs(Math.sin(ue*7))*.05,Pe=h.ossos.Lupperarm.getWorldPosition(new T),$e=h.ossos.Rupperarm.getWorldPosition(new T),Xe=Pe.clone().add($e).multiplyScalar(.5),Ie=Pe.clone().sub(Xe).setY(0).normalize(),Ne=$e.clone().sub(Xe).setY(0).normalize(),Fe=Xe.clone().addScaledVector(de,.32);if(Fe.y-=.28-_e,rc([h.ossos.Lupperarm,h.ossos.Lforearm,h.ossos.Lhand],Fe.clone().addScaledVector(Ie,.1),Ie),h.tchau>0){let tt=$e.clone().addScaledVector(Ne,.3+Math.sin(ue*9)*.12);tt.y+=.42,rc([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],tt,Ne)}else rc([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],Fe.clone().addScaledVector(Ne,.1),Ne)}h.osCab&&(h.osCab.getWorldPosition(h.cab.position),h.cab.position.y+=.1*h.alt/1.75);let ee=h.cab.position.clone();ee.y+=.3,ee.project(ln);let oe=c.visible&&ee.z<1&&Math.abs(ee.x)<1.1&&Math.abs(ee.y)<1.1;h.rot.style.display=oe?"flex":"none",oe&&(h.rot.style.transform=`translate(${Math.round((ee.x*.5+.5)*Rn)}px, ${Math.round((-ee.y*.5+.5)*kn)}px) translate(-50%, -100%)`);for(let ue=a.poeiras.length-1;ue>=0;ue--){let _e=a.poeiras[ue];_e.t+=xe*a.lento;let Pe=_e.t/_e.vida;_e.m.scale.setScalar(_e.s0*(1+Pe*3)),_e.m.material.opacity=.6*(1-Pe),_e.m.position.y+=xe*.4,Pe>=1&&(Qe.remove(_e.m),a.poeiras.splice(ue,1))}});let d=(xe,Z,de,fe)=>new Promise(ee=>{let oe=xe.distanceTo(Z),ue=Z.clone().sub(xe).normalize();c.rotation.y=Math.atan2(ue.x,ue.z);let _e=0,Pe=0;ot($e=>{if(Si!==a||(_e=Math.min(oe,_e+de*$e*a.lento),c.position.copy(xe).addScaledVector(ue,_e),Pe+=$e,Pe>.06&&(Pe=0,Au(a,c.position,1)),fe&&fe(_e/oe),_e>=oe))return ee(),!1})});v.musicaCena="tensao",$t("passos",.5),$t("passos",.5);let f=v.yaw,m=Math.atan2(-r.x+t.x*.6,-r.z+t.z*.6);ot(xe=>{if(Si!==a||(v.yaw=nr(v.yaw,m,Math.min(1,xe*4)),Math.abs(v.yaw-m)<.02))return!1});let _=!0;(async()=>{for(;_&&Si===a;){for(let xe=0;xe<3;xe++)Au(a,u,1.3);await e(.12)}})(),await e(2.6),$t("passos",.7),await ii(i.resposta,i.audio),c.visible=!0,v.musicaCena="acao",$t("touroBravo",1),$t("passos",1);let g=o.clone().addScaledVector(r,-1.9);g.y=u.y;let x=u.clone().addScaledVector(r,5.5);setTimeout(()=>{_=!1},900);let M=v.planoEvento,R={cam:new T,olha:new T,corte:!0},E=!0;ot(()=>{if(!E||Si!==a)return!1;R.cam.copy(c.position).addScaledVector(r,4.2).addScaledVector(t,1.6),R.cam.y=c.position.y+1.9,R.olha.copy(h.cab.position),R.olha.y-=.35,R.corte=!0,v.planoEvento=R}),await d(u,x,7),l.parado&&(l.parado.reset().play(),l.parado.crossFadeFrom(l.corre,.3,!1));let I=JS(c.position);$t("mugido",.9),await e(3),I.some(),E=!1,M.corte=!0,v.planoEvento=M;{let xe=Math.atan2(r.x,r.z);ot(Z=>{if(Si!==a||(v.yaw=nr(v.yaw,xe,Math.min(1,Z*6)),Math.abs(v.yaw-xe)<.02))return!1})}l.parado&&(l.corre.reset().play(),l.corre.crossFadeFrom(l.parado,.2,!1)),$t("touroBravo",1),$t("passos",1),setTimeout(()=>$t("passos",1),1400),await d(x,g,11,xe=>{l.chifrada=xe>.9?-(xe-.9)*10:0}),$t("mugido",.8),Vo();let A=performance.now(),p=$t("grito",1.1);$t("subindo",.9);let w=0;ot(xe=>{if(w+=xe,l.chifrada=w<.18?-1+w/.18*2.2:Math.max(0,1.2-(w-.18)*3),w>.8)return l.chifrada=0,!1}),Ut(v.acts.debatendo?"debatendo":"flutuar",.1);let S=new T(0,.95,0),F=o.clone();F.y=o.y+.95,await new Promise(xe=>{let Z=0;ot(de=>{Z+=de;let fe=F.clone().addScaledVector(r,Z*2.2);fe.y+=Z*13-Z*Z*1.5;let ee=new at().setFromAxisAngle(new T(0,1,0),v.yaw).multiply(new at().setFromAxisAngle(new T(1,0,0),-Z*5));if(v.carregado={pos:fe.sub(S.clone().applyQuaternion(ee)),quat:ee},Z>1.3)return xe(),!1})}),l.corre.timeScale=.9;let z=o.clone();z.y=380;let O=z.clone().addScaledVector(r,4.6).addScaledVector(t,.6);O.y-=.4,v.planoEvento={cam:O,olha:z.clone().setY(z.y+1.7),corte:!0};let H=new mi({map:li(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1});for(let xe=0;xe<14;xe++){let Z=new Pi(H);Z.position.copy(z).addScaledVector(r,-18-Math.random()*14).addScaledVector(t,(Math.random()-.5)*40),Z.position.y+=(Math.random()-.3)*30,Z.scale.set(9+Math.random()*8,4+Math.random()*3,1),Qe.add(Z),a.nuvens.push(Z)}let D=!0,X=0;ot(xe=>{if(!D||Si!==a)return!1;X+=xe;for(let fe of a.nuvens)fe.position.y-=xe*7,fe.position.y<z.y-20&&(fe.position.y+=45);let Z=new at().setFromAxisAngle(new T(0,1,0),Math.atan2(-r.x,-r.z)+Math.sin(X*1.3)*.5).multiply(new at().setFromAxisAngle(new T(0,0,1),Math.sin(X*2.1)*.35)),de=z.clone();de.y+=1+Math.sin(X*2.5)*.15,v.carregado={pos:de.sub(S.clone().applyQuaternion(Z)),quat:Z}}),await Promise.race([p,e(3.2)]),await e(.15),await ii(i.resposta2||"Pra que fazer isso?! Eu n\xE3o posso pegar atestado, sou pai de fam\xEDlia!",i.audio2),D=!1,$t("caindo",1),await new Promise(xe=>{let Z=0;ot(de=>{Z+=de;for(let oe of a.nuvens)oe.position.y+=de*(8+Z*14);let fe=new at().setFromAxisAngle(new T(0,1,0),Math.atan2(-r.x,-r.z)).multiply(new at().setFromAxisAngle(new T(1,0,0),Math.PI/2*Math.min(1,Z))),ee=z.clone();if(ee.y+=1-Z*Z*3,v.carregado={pos:ee.sub(S.clone().applyQuaternion(fe)),quat:fe},Z>1.3)return xe(),!1})});for(let xe of a.nuvens)Qe.remove(xe);a.nuvens=[],v.planoEvento={cam:o.clone().addScaledVector(r,5.6).addScaledVector(t,.9).setY(o.y+2.1),olha:o.clone().addScaledVector(r,-2).setY(o.y+.7),corte:!0};let W=o.clone().addScaledVector(r,-7).addScaledVector(t,-2.6);W.y=u.y;let B=o.clone().addScaledVector(r,30).addScaledVector(t,-2.6);B.y=u.y,l.corre.timeScale=2.1,c.position.copy(W),h.tchau=1,$t("bizarro",.8),d(W,B,6.5).then(()=>{Si===a&&(c.visible=!1)});let $=o.clone().addScaledVector(r,.6);$.y=o.y+.2;let Y=Math.atan2(r.x,r.z),Q=new at().setFromAxisAngle(new T(0,1,0),Y).multiply(new at().setFromAxisAngle(new T(1,0,0),Math.PI/2));Ut("flutuar",.1),await new Promise(xe=>{let Z=0;ot(de=>{Z+=de;let fe=Math.min(1,Z/.9),ee=$.clone();if(ee.y+=(1-fe*fe)*14,v.carregado={pos:ee.sub(S.clone().applyQuaternion(Q)),quat:Q},fe>=1)return xe(),!1})}),zr("caindo",.1),$t("impacto",1.2);for(let xe=0;xe<14;xe++)Au(a,$,.9);v.yaw=Y,v.pos.copy($).setY(o.y);let he={pos:$.clone().sub(S.clone().applyQuaternion(Q)),quat:Q.clone()};v.carregado=he;let Ce=v.acts.flutuar;Ce&&(Ce.time=.35,Ce.timeScale=0),await e(.8),i.audio3&&(kg(i.audio3),await e(2.2)),await e(.4);{let xe=v.acts.levantando,Z=new at().setFromAxisAngle(new T(0,1,0),Y),de=v.pos.clone();xe&&(xe.timeScale=0,xe.time=0,Ut("levantando",.5)),await new Promise(fe=>{let ee=0;ot(oe=>{ee+=oe;let ue=Bi(Math.min(1,ee/.5));if(v.carregado={pos:he.pos.clone().lerp(de,ue),quat:he.quat.clone().slerp(Z,ue)},ue>=1)return fe(),!1})}),v.carregado=null,Ce&&(Ce.timeScale=1)}if(v.acts.levantando){v.acts.levantando.timeScale=.75;let xe=v.acts.levantando,Z=xe.getClip().duration;await new Promise(de=>{let fe=0;ot(ee=>{if(fe+=ee,xe.time>=Z-.3||fe>16)return de(),!1})})}else await e(2);Ut("bravo",.3),await e(.4),i.resposta3&&(zi.textContent="",await ii(i.resposta3,i.audio4)),await e(.8),Jg(),v.planoEvento=null,ku()}var ir=50,vg=[16726876,16760878,3654655,8118346,11824127,16742959,16740039,3073732,16773194,4881407],jg=new fn(1,20,14),$S=(()=>{let i=new Li(.16,.22,8);return i.rotateX(Math.PI),i.translate(0,-1.06,0),Lr([jg.toNonIndexed(),i.toNonIndexed()])})(),Je={lista:[],malha:null,linhas:null,voo:!1,alvoN:0,nuvens:[]};Je.malha=new Bn($S||jg,new pt({roughness:.22,metalness:.05,transparent:!0,opacity:.9,emissive:16777215,emissiveIntensity:.06}),ir);Je.malha.instanceMatrix.setUsage(za);Je.malha.count=0;Je.malha.frustumCulled=!1;Je.malha.renderOrder=2;for(let i=0;i<ir;i++)Je.malha.setColorAt(i,new He(16777215));Qe.add(Je.malha);{let i=new Xt;i.setAttribute("position",new en(new Float32Array(ir*2*3+6),3)),Je.linhas=new vr(i,new Ys({color:16052714,transparent:!0,opacity:.75})),Je.linhas.frustumCulled=!1,Qe.add(Je.linhas)}var Tf=()=>cc||on.modoTeste,$g=i=>Math.max(.062,Math.min(.15,.15*Math.pow(8/(8+i),.35))),Jd=new Map;function QS(i){if(Jd.has(i))return Jd.get(i);let e=Math.PI*(3-Math.sqrt(5)),t=[];for(let n=0;n<i;n++){let s=(n+.5)/i,r=1-2*s,o=Math.sqrt(Math.max(0,1-r*r)),a=n*e,c=Math.cbrt(n*.618034%1*.85+.15);t.push(new T(Math.cos(a)*o*c,r*c*1.05,Math.sin(a)*o*c))}return Jd.set(i,t),t}function uf(i=!0){let e=new He(vg[(Je.lista.length*7+Math.floor(Math.random()*3))%vg.length]),t={cor:e,s:i?0:1,fase:Math.random()*6.28,rel:null,vel:new T,pos:new T};return Je.malha.setColorAt(Je.lista.length,e),Je.malha.instanceColor.needsUpdate=!0,Je.lista.push(t),i&&Tf()&&sE(),t}function hc(i=!1){let e=Je.lista.pop();e&&(i&&(iE(e.pos,e.cor,$g(Je.lista.length+1)),Tf()&&rE()),Je.malha.count=Je.lista.length)}var Ru=null;function Af(i,e){i=Math.max(0,Math.min(ir,i|0)),Je.alvoN=i;try{on.modoTeste||(localStorage.setItem("tioBaloes",String(i)),localStorage.setItem("tioBaloesT",String(Date.now())))}catch{}if(Je.voo){$a(i);return}if(clearTimeout(Ru),!e){for(;Je.lista.length>i;)hc();for(;Je.lista.length<i;)uf(!1);$a(i);return}for(;Je.lista.length>i;)hc();$a(Je.lista.length);let t=()=>{if(!(Je.voo||Je.lista.length>=Je.alvoN)){if(!eE()){Ru=setTimeout(t,200);return}uf(!0),$a(Je.lista.length),Ru=setTimeout(t,Je.alvoN-Je.lista.length>20?90:180)}};t()}var eE=()=>!Je.voo&&v.estado!=="evento"&&Pn.style.display!=="block",Qg=()=>!Je.voo&&Je.lista.length<Je.alvoN;async function tE(){let i=performance.now();for(;Qg()&&performance.now()-i<6e3;)await new Promise(e=>setTimeout(e,100))}function $a(i){let e=document.getElementById("cont-baloes");e&&(e.textContent=`\u{1F388} ${i}/${ir}`);let t=document.getElementById("barra-baloes");t&&(t.style.width=100*i/ir+"%")}var Qs=new T,Mg=new T,Fo=new T,Fr=new T,_u=new T,Oo=new T,Sg=new T,Eg=new it,bg=new at,wg=new T,Tg=new Yn,jd=!1;function nE(i){let e=Je.lista.length,t=e>0&&v.obj&&v.obj.visible&&(Je.voo||v.estado!=="evento");if(Je.malha.visible=t,Je.linhas.visible=t,!t){for(let c of Je.lista)c.rel=null;jd=!1;return}Fr.set(0,0,1).applyQuaternion(v.obj.quaternion),Fr.y=0,Fr.lengthSq()<1e-4&&Fr.set(0,0,1),Fr.normalize(),(v.peito||v.obj).getWorldPosition(Qs),Qs.addScaledVector(Fr,-.17),jd&&i>0?(Fo.subVectors(Qs,Mg).divideScalar(i),Fo.y=0,Fo.length()>6&&Fo.setLength(6)):Fo.set(0,0,0),Mg.copy(Qs),jd=!0,_u.set(-1,0,0).applyQuaternion(ln.quaternion),_u.y=0,_u.normalize();let n=$g(e),s=n*1.2*Math.cbrt(e)+n,r=Je.voo?0:.15+s*.2,o=performance.now()/1e3,a=Je.linhas.geometry.attributes.position.array;for(let c=0;c<e;c++){let l=Je.lista[c],u=QS(e)[c];l.s<1&&(l.s=Math.min(1,l.s+i*3.2));let h=l.s<1?1-Math.pow(1-l.s,3)*(1-.25*Math.sin(l.s*9)):1;Oo.set(u.x*s,.75+s*1.05+u.y*s,u.z*s).addScaledVector(Fr,-.18).addScaledVector(_u,r).addScaledVector(Fo,-.06),Oo.x+=Math.sin(o*.9+l.fase)*n*.25,Oo.y+=Math.sin(o*1.3+l.fase*1.7)*n*.2,Oo.z+=Math.cos(o*.8+l.fase)*n*.25,l.rel||(l.rel=l.s<1?new T(0,0,0):Oo.clone()),Sg.copy(Oo).sub(l.rel).multiplyScalar(18*i),l.vel.add(Sg),l.vel.multiplyScalar(Math.exp(-i*5)),l.rel.addScaledVector(l.vel,i*3),l.pos.copy(Qs).add(l.rel),Tg.set(0,0,Math.sin(o+l.fase)*.1),bg.setFromEuler(Tg),wg.set(n*h,n*1.18*h,n*h),Eg.compose(l.pos,bg,wg),Je.malha.setMatrixAt(c,Eg);let d=c*6;a[d]=Qs.x,a[d+1]=Qs.y,a[d+2]=Qs.z,a[d+3]=l.pos.x,a[d+4]=l.pos.y-n*1.25*h,a[d+5]=l.pos.z}Je.malha.count=e,Je.malha.instanceMatrix.needsUpdate=!0,Je.linhas.geometry.setDrawRange(0,e*2),Je.linhas.geometry.attributes.position.needsUpdate=!0}function iE(i,e,t){let n=new xt({color:e,transparent:!0,opacity:1,side:tn}),s=[],r=new vn(t*.35,t*.22);for(let a=0;a<7;a++){let c=new pe(r,n);c.position.copy(i),Qe.add(c),s.push({m:c,v:new T((Math.random()-.5)*5,Math.random()*3,(Math.random()-.5)*5),w:Math.random()*12})}let o=0;ot(a=>{o+=a;for(let c of s)c.v.y-=9*a,c.m.position.addScaledVector(c.v,a),c.m.rotation.x+=c.w*a,c.m.rotation.y+=c.w*.7*a;if(n.opacity=Math.max(0,1-o/.6),o>.6){for(let c of s)Qe.remove(c.m);return r.dispose(),n.dispose(),!1}})}function Rf(){if(Ve=Ve||new(window.AudioContext||window.webkitAudioContext),Ve.state!=="running")try{Ve.resume()}catch{}return Ve.state==="running"?Ve:null}var Ag=0;function sE(){let i=Rf();if(!i)return;let e=Math.max(i.currentTime,Ag);Ag=e+.05;try{let n=i.createBuffer(1,i.sampleRate*.42,i.sampleRate),s=n.getChannelData(0),r=0;for(let g=0;g<s.length;g++)r=r*.6+(Math.random()*2-1)*.4,s[g]=r;let o=i.createBufferSource();o.buffer=n;let a=i.createBiquadFilter();a.type="bandpass",a.Q.value=2.2;let c=380+Math.random()*120;a.frequency.setValueAtTime(c,e),a.frequency.exponentialRampToValueAtTime(c*3.6,e+.42);let l=i.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(.55,e+.08),l.gain.setValueAtTime(.55,e+.42*.7),l.gain.exponentialRampToValueAtTime(1e-4,e+.42),o.connect(a),a.connect(l),l.connect(hi()),o.start(e);let u=i.createOscillator();u.type="triangle";let h=e+.42*.78,d=700+Math.random()*300;u.frequency.setValueAtTime(d,h),u.frequency.linearRampToValueAtTime(d*1.5,h+.09);let f=i.createOscillator();f.frequency.value=38;let m=i.createGain();m.gain.value=60,f.connect(m),m.connect(u.frequency);let _=i.createGain();_.gain.setValueAtTime(1e-4,h),_.gain.exponentialRampToValueAtTime(.16,h+.02),_.gain.exponentialRampToValueAtTime(1e-4,h+.11),u.connect(_),_.connect(hi()),u.start(h),f.start(h),u.stop(h+.13),f.stop(h+.13)}catch{}}function rE(i=1){let e=Rf();if(!e)return;let t=e.currentTime;try{let s=e.createBuffer(1,e.sampleRate*.09,e.sampleRate),r=s.getChannelData(0);for(let h=0;h<r.length;h++)r[h]=(Math.random()*2-1)*Math.pow(1-h/r.length,6);let o=e.createBufferSource();o.buffer=s,o.playbackRate.value=.85+Math.random()*.4;let a=e.createBiquadFilter();a.type="highpass",a.frequency.value=700;let c=e.createGain();c.gain.value=1.3*i,o.connect(a),a.connect(c),c.connect(hi()),o.start(t);let l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(260+Math.random()*80,t),l.frequency.exponentialRampToValueAtTime(70,t+.07);let u=e.createGain();u.gain.setValueAtTime(.9*i,t),u.gain.exponentialRampToValueAtTime(.001,t+.09),l.connect(u),u.connect(hi()),l.start(t),l.stop(t+.1)}catch{}}var Qt={el:null,v:0,alvo:0,vel:1};function Qa(i,e=.8){Qt.el||(Qt.el=new Audio("sons/vento.mp3"),Qt.el.loop=!0,Qt.el.volume=0),Qt.alvo=Tf()?i:0,Qt.vel=1/Math.max(.1,e),Qt.alvo>0&&Qt.el.paused&&Qt.el.play().catch(()=>{})}setInterval(()=>{if(!Qt.el)return;let i=Qt.alvo-Qt.v,e=.05*Qt.vel;Qt.v+=Math.abs(i)<e?i:Math.sign(i)*e,Qt.el.volume=Math.max(0,Math.min(1,Qt.v)),Qt.v<=.001&&Qt.alvo===0&&!Qt.el.paused&&Qt.el.pause()},50);async function oE(i){let e=W=>new Promise(B=>{let $=0;ot(Y=>{if($+=Y,$>W)return B(),!1})});for(Je.voo=!0,clearTimeout(Ru);Je.lista.length<ir;)uf(!1);v.estado="evento",v.cenaLivre=!0,v.balaoCanto=!0,Ut("bravo",.3);let t=v.pos.clone(),n=new T(Math.sin(v.yaw),0,Math.cos(v.yaw)),s=new T(-n.z,0,n.x),r=new T(0,.95,0),o=(W,B=0,$=0)=>new at().setFromAxisAngle(new T(0,1,0),W).multiply(new at().setFromEuler(new Yn(B,0,$))),a=v.yaw;v.planoEvento={cam:t.clone().addScaledVector(n,6).addScaledVector(s,1.2).setY(t.y+1.4),olha:t.clone().setY(t.y+2.4),corte:!0,ceu:!0},v.musicaCena="voo",Qa(.7,1),await new Promise(W=>{let B=0;ot($=>{B+=$;let Y=B>1.6?Math.max(0,Math.sin((B-1.6)*5))*Math.min(.18,(B-1.6)*.08):0,Q=o(a,0,Math.sin(B*6)*.04*Math.min(1,B));if(v.carregado={pos:t.clone().add(r).setY(t.y+r.y+Y).sub(r.clone().applyQuaternion(Q)),quat:Q},B>4)return W(),!1})}),Ut(v.acts.debatendo?"debatendo":"flutuar",.25),$t("subindo",.9),Qa(.35,2);let c=t.clone().add(r),l=vf(),u=t.clone().addScaledVector(n.dot(l.f)>=0?l.f:l.f.clone().negate(),7.5).addScaledVector(l.r,-1.8);Pu(u);let h=new mi({map:li(),color:16777215,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}),d=Je.nuvens=[],f=c.clone().addScaledVector(n,2).setY(c.y+25);for(let W=0;W<16;W++){let B=new Pi(h);B.position.copy(f).addScaledVector(n,(Math.random()-.3)*60).addScaledVector(s,(Math.random()-.5)*60),B.position.y+=6+Math.random()*14,B.scale.set(9+Math.random()*8,4+Math.random()*3,1),Qe.add(B),d.push(B)}let m=c.clone(),_=a;await new Promise(W=>{let B=0;ot($=>{B+=$;let Y=Math.min(1,B/3.8);m=c.clone(),m.y+=Y*Y*25,m.addScaledVector(n,Y*Y*2);let Q=o(_,0,Math.sin(B*4)*.12);if(v.carregado={pos:m.clone().sub(r.clone().applyQuaternion(Q)),quat:Q},v.planoEvento={cam:u.clone().setY(t.y+1.4+Y*Y*21),olha:m.clone().setY(m.y+1.2),corte:!0},Y>=1)return W(),!1})});let g=m.clone(),x=!0,M=0,R=m.clone(),E=null,I=W=>{let B=g.clone().addScaledVector(n,W*2.4).addScaledVector(s,Math.sin(W*.45)*7);return B.y+=Math.min(1,W/4)*4+Math.sin(W*.9)*.8,B};ot(W=>{if(!x)return!1;M+=W;let B=I(M),$=I(M+.2),Y=$.clone().sub(B);Y.y=0,Y.normalize(),R.copy(B);let Q=s.clone().multiplyScalar(Math.cos(M*.45)>=0?-1:1),he=B.clone().addScaledVector(Y,4.8).addScaledVector(Q,1.4);he.y+=.55,E=E?E.lerp(he,Math.min(1,W*3)):he.clone();let Ce=E.clone().sub(B);_=nr(_,Math.atan2(Ce.x,Ce.z),Math.min(1,W*4));let xe=o(_,Math.sin(M*2.2)*.1,Math.sin(M*3.1)*.18);v.carregado={pos:B.clone().sub(r.clone().applyQuaternion(xe)),quat:xe},v.planoEvento={cam:E.clone(),olha:B.clone().setY(B.y+.75),corte:!0,ceu:!0}}),await e(.6),await ii(i.resposta||"Me desce daqui, pessoal! Pra que tanto bal\xE3o?!",i.audio),await e(.4);let A=.2;for(;Je.lista.length>1;)hc(!0),await e(A),A=Math.max(.035,A*.93);await e(.35),x=!1;let p=R.clone(),w=o(_);v.carregado={pos:p.clone().sub(r.clone().applyQuaternion(w)),quat:w};let S=new T(Math.sin(_),0,Math.cos(_));v.planoEvento={cam:p.clone().addScaledVector(S,2.4).setY(p.y+.75),olha:p.clone().setY(p.y+.65),corte:!0,ceu:!0},await e(.5),hc(!0),v.musicaCena="silencio",Qa(.08,.3),Ut(v.acts.flutuar?"flutuar":"bravo",.25);let F=!0;ot(W=>{if(!F)return!1;let B=performance.now()/1e3,$=p.clone();$.y+=Math.sin(B*2.2)*.06;let Y=o(_,0,Math.sin(B*1.7)*.05);v.carregado={pos:$.sub(r.clone().applyQuaternion(Y)),quat:Y}}),await e(1),await ii(i.ultimas||"Ferrou.",i.audioUltimas),await e(.35),F=!1,Qa(0,.2),$t("grito",1.1),$t("caindo",1),Ut(v.acts.debatendo?"debatendo":"flutuar",.1),await new Promise(W=>{let B=0;ot($=>{B+=$;for(let he of d)he.position.y+=$*(8+B*16);let Y=o(_,Math.PI/2*Math.min(1,B*1.2)),Q=p.clone();if(Q.y-=B*B*7,v.carregado={pos:Q.sub(r.clone().applyQuaternion(Y)),quat:Y},v.planoEvento={cam:p.clone().addScaledVector(S,2.6).setY(p.y+1.2),olha:p.clone().setY(p.y-B*B*6),corte:!0,ceu:!0},B>1.1)return W(),!1})});for(let W of d)Qe.remove(W);h.dispose();let z=t.clone().addScaledVector(n,.6);z.y=t.y+.2;let O=Math.atan2(n.x,n.z),H=o(O,Math.PI/2);v.planoEvento={cam:t.clone().addScaledVector(n,5.6).addScaledVector(s,.9).setY(t.y+2.1),olha:t.clone().addScaledVector(n,-2).setY(t.y+.7),corte:!0,ceu:!0},Ut("flutuar",.1),await new Promise(W=>{let B=0;ot($=>{B+=$;let Y=Math.min(1,B/.8),Q=z.clone();if(Q.y+=(1-Y*Y)*14,v.carregado={pos:Q.sub(r.clone().applyQuaternion(H)),quat:H},Y>=1)return W(),!1})}),zr("caindo",.1),$t("impacto",1.2),Zg(z.clone().setY(t.y),22),v.yaw=O,v.pos.copy(z).setY(t.y);let D={pos:z.clone().sub(r.clone().applyQuaternion(H)),quat:H.clone()};v.carregado=D;let X=v.acts.flutuar;X&&(X.time=.35,X.timeScale=0),await e(.9),i.audio3&&(kg(i.audio3),await e(2.2)),await e(.3);{let W=v.acts.levantando,B=o(O),$=v.pos.clone();W&&(W.timeScale=0,W.time=0,Ut("levantando",.5)),await new Promise(Y=>{let Q=0;ot(he=>{Q+=he;let Ce=Bi(Math.min(1,Q/.5));if(v.carregado={pos:D.pos.clone().lerp($,Ce),quat:D.quat.clone().slerp(B,Ce)},Ce>=1)return Y(),!1})}),v.carregado=null,X&&(X.timeScale=1)}if(v.acts.levantando){v.acts.levantando.timeScale=.8;let W=v.acts.levantando,B=W.getClip().duration;await new Promise($=>{let Y=0;ot(Q=>{if(Y+=Q,W.time>=B-.3||Y>14)return $(),!1})})}else await e(2);Ut("bravo",.3),v.balaoCanto=!1,await e(.4),i.resposta2&&(zi.textContent="",await ii(i.resposta2,i.audio2)),await e(.6),Cf()}function Cf(){for(Qa(0,.3),(v.musicaCena==="voo"||v.musicaCena==="silencio")&&(v.musicaCena=null);Je.lista.length;)hc();for(let e of Je.nuvens||[])Qe.remove(e);Je.nuvens=[],Je.voo=!1,Je.alvoN=0,$a(0);try{on.modoTeste||localStorage.setItem("tioBaloes","0")}catch{}v.carregado=null,v.cenaLivre=!1,v.balaoCanto=!1,v.obj.visible=!0;let i=v.acts.flutuar;i&&(i.timeScale=1),window.__sock&&window.__sock.connected&&window.__sock.emit("vooFim"),ku()}var Vn=null,sc=!1;function e0(i,e){v.obj.updateMatrixWorld(!0);let t=new T(0,0,1).transformDirection(v.obj.matrixWorld);t.y=0,t.normalize();let n=new T(-t.z,0,t.x),s=e-i.y,r=Math.max(.1,s*.5),o=new pt({color:16110187,roughness:.65}),a=[],c=(l,u,h)=>{let d=new pe(new fn(l,18,14),o);return d.position.copy(u),h&&d.scale.copy(h),d.lookAt(u.clone().add(t)),Qe.add(d),a.push(d),d};c(r*1.02,new T(i.x,e-r*.45,i.z).addScaledVector(t,-r*.8),new T(1.2,.9,1)),c(r*1,new T(i.x,i.y-r*.3,i.z).addScaledVector(t,-r*1.25),new T(1.25,1.8,.6));for(let l of[-1,1])c(r*.42,new T(i.x,i.y-r*.05,i.z).addScaledVector(n,l*r*1.2).addScaledVector(t,-r*.6),new T(1,2,1));c(r*.42,new T(i.x,e+r*.02,i.z).addScaledVector(t,r*.1),new T(1.7,.45,.6));for(let l of a)v.cabeca.attach(l);return a}function aE(){if(!Vn)return;let i=Vn.pecas.filter(n=>n.userData.peruca);for(let n of i)n.parent&&n.parent.remove(n),n.geometry.dispose();v.obj.updateMatrixWorld(!0);let e=v.cabeca.getWorldPosition(new T),t=e0(e,e.y+Vn.alturaCabeca);for(let n of t)n.userData.peruca=!0,n.visible=!1;Vn.pecas=Vn.pecas.filter(n=>!n.userData.peruca).concat(t)}function If(){if(Vn)return Vn;let i=v.malhas[0];if(!i||!i.material.map)return null;let e=i.material.map.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let x=0;x<r.length;x+=4){let M=r[x],R=r[x+1],E=r[x+2];if(E>M+18&&E>=R+6){let I=Math.min(1.25,Math.max(.35,(M+R+E)/3/70));r[x]=Math.min(255,245*I),r[x+1]=Math.min(255,75*I),r[x+2]=Math.min(255,165*I)}}n.putImageData(s,0,0);let o=new In(t);o.colorSpace=i.material.map.colorSpace,o.flipY=i.material.map.flipY,o.needsUpdate=!0,v.obj.updateMatrixWorld(!0);let a=null;v.obj.traverse(x=>{!a&&x.isBone&&/Hips$/.test(x.name)&&(a=x)});let c=v.cabeca.getWorldPosition(new T),l=a.getWorldPosition(new T),u=new T,h=c.y+.2,d=.2;for(let x of v.malhas){let M=x.geometry.attributes.position;for(let R=0;R<M.count;R+=3){u.fromBufferAttribute(M,R),x.applyBoneTransform(R,u),u.applyMatrix4(x.matrixWorld),Math.hypot(u.x-c.x,u.z-c.z)<.13&&u.y>c.y&&(h=Math.max(h,u.y));let I=Math.hypot(u.x-l.x,u.z-l.z);Math.abs(u.y-(l.y+.02))<.05&&I<.3&&(d=Math.max(d,I))}}let f=e0(c,h),m={rt:d*1.08,rb:d*1.9,h:.58,rad:28,seg:6},_=new pe(new rn(m.rt,m.rb,m.h,m.rad,m.seg,!0),new pt({color:16732067,roughness:.45,metalness:.15,side:tn}));_.position.copy(l),_.position.y-=.22,Qe.add(_),a.attach(_),_.userData.sr=m;let g=x=>{let M=null;return v.obj.traverse(R=>{!M&&R.isBone&&x.test(R.name)&&(M=R)}),M};_.userData.pernas=[g(/LeftLeg$/),g(/LeftFoot$/),g(/RightLeg$/),g(/RightFoot$/)].filter(Boolean),ot(()=>{_.visible&&lE(_)});for(let x of f)x.userData.peruca=!0;Vn={rosa:o,azul:i.material.map,pecas:[...f,_],alturaCabeca:h-c.y};for(let x of Vn.pecas)x.visible=!1;return Vn}var cE=new T;function lE(i){let{rt:e,rb:t,h:n,rad:s,seg:r}=i.userData.sr,o=i.geometry.attributes.position;i.updateMatrixWorld(!0);let a=i.userData.pernas.map(u=>i.worldToLocal(u.getWorldPosition(cE.clone()))),c=Math.hypot(n,t-e),l=Math.atan2(t-e,n);for(let u=0;u<=s;u++){let h=u/s*Math.PI*2,d=Math.sin(h),f=Math.cos(h),m=l;for(let _ of a){let g=Math.hypot(_.x,_.z);if(g<1e-4)continue;let x=(_.x*d+_.z*f)/g,M=Math.min(1,Math.max(0,(x-.55)/.35));if(M<=0)continue;let R=g-e,E=n/2-_.y;if(E<-.05||Math.hypot(R,E)>c*1.35)continue;let I=Math.atan2(R,Math.max(E,.01))+.22;I>l&&(m=Math.max(m,l+(Math.min(I,2.2)-l)*M))}for(let _=0;_<=r;_++){let g=_/r,x=_*(s+1)+u,M=e+Math.sin(m)*c*g;o.setXYZ(x,M*d,n/2-Math.cos(m)*c*g,M*f)}}o.needsUpdate=!0,i.geometry.computeVertexNormals()}var yu=null;function Fu(i,e){if(!yu){let t=new yt,n=new pe(new rn(.18,1.25,7,32,1,!0),new xt({color:16774084,transparent:!0,opacity:0,blending:Ni,depthWrite:!1,side:tn,fog:!1}));n.position.y=3.5,t.add(n);let s=new pe(new $n(1.25,32),new xt({color:16774084,transparent:!0,opacity:0,blending:Ni,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.03,t.add(s);let r=new Er(16773580,0,12,.32,.45,1);r.position.set(0,7,0),t.add(r),t.add(r.target),Qe.add(t),yu={g:t,cone:n,chao:s,luz:r,k:0,alvo:0},ot(o=>{let a=yu;a.k+=(a.alvo-a.k)*Math.min(1,o*6),a.cone.material.opacity=.28*a.k,a.chao.material.opacity=.35*a.k,a.luz.intensity=60*a.k,a.g.visible=a.k>.01,Gn.toneMappingExposure=1.12-.5*a.k,v.obj&&a.g.position.set(v.pos.x,v.pos.y-.16,v.pos.z)})}yu.alvo=i?1:0}function hf(i){let e=If();if(e){for(let t of v.malhas)t.material.map=i?e.rosa:e.azul,t.material.needsUpdate=!0;for(let t of e.pecas)t.visible=i}}function uE(){sc=!1;try{hf(!1),Fu(!1)}catch{}zr("survive",.3),zr("surviveIntro",.3)}async function hE(i){let e=g=>new Promise(x=>{let M=0;ot(R=>{if(M+=R,M>g)return x(),!1})}),t=(g,x,M)=>new Promise(R=>{let E=0;ot(I=>{E+=I;let A=Math.min(1,E/M);if(v.yaw=g+(x-g)*Bi(A),A>=1)return R(),!1})});v.estado="evento",v.cenaLivre=!0,Ut("bravo",.3);let n=v.yaw,s=new T(Math.sin(n),0,Math.cos(n)),r=v.pos.clone();v.planoEvento={cam:r.clone().addScaledVector(s,4.3).setY(r.y+1.6),olha:r.clone().setY(r.y+1.15),corte:!0},If(),Ut("bravo",.01),v.mixer.update(.5),aE(),sc=!0;let o=performance.now(),a=$t("survive",1.1);for(await t(n,n+Math.PI,.6),hf(!0);performance.now()-o<5100;)await e(.05);Fu(!0,r),await t(n+Math.PI,n+Math.PI*2,.6),v.yaw=n;let c=["cancan","silly","salsa","maraschino","salsa2"].filter(g=>v.acts[g]);for(let g=c.length-1;g>0;g--){let x=Math.floor(Math.random()*(g+1));[c[g],c[x]]=[c[x],c[g]]}c.length||c.push("danca1","danca2");let l=g=>{let x=Lu.survive;x&&x.g.gain.setTargetAtTime(x.base/1.1*g,Ve.currentTime,.15)};l(.85);let u=o+24e3,h=0,d=()=>{Ut(c[h++%c.length],.35)};d();let f=performance.now()+4200,m=!0;ot(()=>{if(!sc||!m)return!1;performance.now()>f&&(d(),f=performance.now()+4200)}),await e(.5),l(.45),await ii(i.resposta,i.audio),l(.85),await e(1.2),i.resposta2&&(zi.textContent="",l(.45),await ii(i.resposta2,i.audio2),l(.85)),l(1.1);let _=Math.max(u+4e3,performance.now()+6e3);for(;performance.now()<_;)await e(.1);m=!1,await e(.3),Ut("bravo",.3),await t(n,n+Math.PI,.5),hf(!1),Fu(!1),await t(n+Math.PI,n+Math.PI*2,.5),v.yaw=n,zr("survive",1),sc=!1,Ut("bravo",.3),i.resposta3&&(zi.textContent="",await e(.6),await ii(i.resposta3,i.audio4)),v.cenaLivre=!1,v.planoEvento=null,ku()}var $d=["sons/trilha2.mp3","sons/trilha1.mp3"],Qd=Math.max(0,Math.min(1,parseFloat(Hi.get("musica")??"0.35"))),Yt={el:null,i:Math.random()<.5?0:1,vol:0,tocando:!1};function t0(){Yt.el||(Yt.el=new Audio,Yt.el.preload="auto",Yt.el.onended=()=>{Yt.i=(Yt.i+1)%$d.length,Yt.el.src=$d[Yt.i],Yt.el.play().catch(()=>{Yt.tocando=!1})},Yt.el.src=$d[Yt.i],Yt.el.volume=0),Yt.el.play().then(()=>{Yt.tocando=!0}).catch(()=>{Yt.tocando=!1})}setInterval(()=>{if(Qd<=0)return;let i=fc&&cc;if(i&&!Yt.tocando&&t0(),!Yt.el)return;let e=!i||sc||v.musicaCena?0:v.falando?Qd*.4:Qd;Yt.vol+=(e-Yt.vol)*.25,Yt.el.volume=Math.max(0,Math.min(1,Yt.vol)),v.musicaCena&&v.estado!=="evento"?(Yt.foraCena=(Yt.foraCena||0)+1)>30&&(v.musicaCena=null,Yt.foraCena=0):Yt.foraCena=0;for(let t of n0){let n=i&&v.musicaCena===t.nome;if(n&&!t.ligada&&(t.ligada=!0,t.el||(t.el=new Audio(t.url),t.el.loop=!0,t.el.volume=0),t.doComeco&&(t.el.currentTime=0),t.el.play().catch(()=>{})),!n&&t.ligada&&(t.ligada=!1),!t.el)continue;let s=n?v.falando?t.vol*t.naFala:t.vol:0;t.v+=(s-t.v)*.2,t.el.volume=Math.max(0,Math.min(1,t.v)),!n&&t.v<.01&&!t.el.paused&&t.el.pause()}},100);var n0=[{nome:"patrao",url:"sons/patrao_musica.mp3",vol:.85,naFala:.65,doComeco:!1,v:0},{nome:"tensao",url:"sons/tensao.mp3",vol:.55,naFala:.7,doComeco:!0,v:0},{nome:"acao",url:"sons/acao_touro.mp3",vol:.3,naFala:.6,doComeco:!0,v:0},{nome:"voo",url:"sons/balao_magico.mp3",vol:.55,naFala:.5,doComeco:!0,v:0}];setTimeout(()=>{let i=n0.find(e=>e.nome==="voo");i.el||(i.el=new Audio(i.url),i.el.preload="auto",i.el.loop=!0,i.el.volume=0,i.el.load()),Qt.el||(Qt.el=new Audio("sons/vento.mp3"),Qt.el.loop=!0,Qt.el.volume=0,Qt.el.preload="auto",Qt.el.load())},8e3);document.addEventListener("pointerdown",()=>{!Yt.tocando&&Yt.el&&t0()});function df(){let i=v.caminhao;if(!i)return;v.caminhao=null;let{cam:e,f:t}=i,n=0,s=0;ot(r=>{n+=r,s=Math.min(12,s+r*4.5),e.position.addScaledVector(t,s*r);for(let o of e.userData.rodas)o.rotation.x+=s*r/.48;if(n>7){Qe.remove(e);for(let[o,a,c,l]of Vu)Us.set(o,a,c,l);return Us.commit(),!1}})}var dE=null,Zt=[],Hr=[],ja=null;function fE(){(!ja||Math.hypot(v.pos.x-ja.x,v.pos.z-ja.z)>.25)&&(ja={x:v.pos.x,z:v.pos.z},Hr.unshift(ja),Hr.length>160&&Hr.pop())}function i0(i){let e=Math.hypot(v.pos.x-(Hr[0]?.x??v.pos.x),v.pos.z-(Hr[0]?.z??v.pos.z)),t={x:v.pos.x,z:v.pos.z};for(let s=0;s<Hr.length;s++){let r=Hr[s],o=Math.hypot(r.x-t.x,r.z-t.z);if(e+o>=i&&o>0){let a=(i-e)/o;return{x:t.x+(r.x-t.x)*a,z:t.z+(r.z-t.z)*a,dx:(t.x-r.x)/o,dz:(t.z-r.z)/o}}e+=o,t=r}let n=v.yaw;return{x:v.pos.x-Math.sin(n)*i,z:v.pos.z-Math.cos(n)*i,dx:Math.sin(n),dz:Math.cos(n)}}function pE(i){let e=0;for(let t of i)e=e*31+t.charCodeAt(0)>>>0;return e}function s0(i){if(!zn||!zn.length)return null;let e=pE(i.nome),t=new Set(Zt.map(g=>g.k)),n=(e+(i.troca||0))%zn.length;for(let g=0;g<zn.length&&t.has(n);g++)n=(n+1)%zn.length;let s=zn[n],r=Mf(s),o=new yt;o.add(r.inner);let a=new pe(new $n(.42,16),new xt({map:li(),color:0,transparent:!0,opacity:.35,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.18,o.add(a);let c=gf(.44*s.alt/1.75);c.position.set(0,.22*s.alt/1.75,-.12),c.visible=!1,o.add(c),Qe.add(o);let l=document.createElement("div");l.className="morador";let u=document.createElement("img");u.alt="",u.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>");let h=document.createElement("span");h.textContent="@"+(i.arroba||i.nome).slice(0,18),u.onerror=()=>{u.onerror=null,u.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>")},l.append(h),document.getElementById("palco").appendChild(l);let d=r0(i.foto,i.nome);Qe.add(d);let f=null;r.inner.traverse(g=>{!f&&/^bip[_\s]?Head\d*_\d+$/i.test(g.name)&&(f=g)}),f||r.inner.traverse(g=>{!f&&g.isBone&&/head/i.test(g.name)&&!/nub|top|end/i.test(g.name)&&(f=g)}),f&&f.scale.setScalar(.001);let m=document.createElement("div");m.className="fala-morador",document.getElementById("palco").appendChild(m);let _=i0(8+Zt.length*1.2);return{nome:i.nome,foto:i.foto||"",arroba:i.arroba||"",troca:i.troca||0,ossos:a0(r.inner),palma:0,k:n,obj:o,mixer:r.mixer,acts:r.acts,act:r.acts.andar,vel:(v.passo||1.5)*s.alt/1.78,pos:new T(_.x,.16,_.z),yaw:Math.atan2(_.dx,_.dz),rotulo:l,cab:d,osCab:f,fala:m,caixote:c,alt:s.alt,estado:"andar",resto:0}}function Pf(i,e){let t=Zt.find(o=>o.nome===i);if(!t||t.estado==="acao")return;let n=e==="danca"?"danca1":e,s=t.acts[n],r=zu[e];if(!(!s||!r)){t.estado="acao",t.resto=r.dur,t.acaoAtual=e;for(let[o,a]of Object.entries(t.acts))o!==n&&a.isRunning()&&a.fadeOut(.35);s.reset().setEffectiveWeight(1).fadeIn(.35).play(),s.timeScale=1,t.caixote.visible=e==="sentar"}}function Ou(i,e){let t=Zt.find(n=>n.nome===i);!t||!e||(t.fala.textContent=e.length>70?e.slice(0,68)+"\u2026":e,t.fala.classList.add("mostra"),t.falaAte=performance.now()+Math.max(5e3,e.length*90))}function Wu(i,e){let t=Zt.findIndex(r=>r.nome===i);if(t<0||!zn)return;let n=Zt[t],s=s0({nome:i,foto:n.foto,arroba:n.arroba,troca:e??n.troca+1});s&&(s.pos.copy(n.pos),s.yaw=n.yaw,n.falaAte&&(s.fala.textContent=n.fala.textContent,s.falaAte=n.falaAte),Zt[t]=s,o0(n))}function r0(i,e){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=new In(t);s.colorSpace=It;let r=a=>{if(n.clearRect(0,0,256,256),n.fillStyle="#1b1b1b",n.beginPath(),n.arc(128,128,127,0,Math.PI*2),n.fill(),n.fillStyle="#f97316",n.beginPath(),n.arc(128,128,120,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(128,128,106,0,Math.PI*2),n.clip(),a){let c=Math.min(a.width,a.height);n.drawImage(a,(a.width-c)/2,(a.height-c)/2,c,c,22,22,212,212)}else n.fillStyle="#0f5132",n.fillRect(0,0,256,256),n.fillStyle="#fff",n.font="bold 120px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((e||"?")[0].toUpperCase(),128,136);n.restore(),s.needsUpdate=!0};if(r(null),i){let a=new Image;a.crossOrigin="anonymous",a.onload=()=>r(a),a.src=/^https?:/.test(i)?"foto?u="+encodeURIComponent(i):i}let o=new Pi(new mi({map:s,alphaTest:.5,depthTest:!0,depthWrite:!0}));return o.scale.set(.44,.44,1),o.renderOrder=1,o}function o0(i){Qe.remove(i.obj),i.rotulo.classList.add("sai"),setTimeout(()=>i.rotulo.remove(),600),i.fala.remove(),Qe.remove(i.cab),i.cab.material.map.dispose(),i.cab.material.dispose(),i.obj.traverse(e=>{e.isMesh&&(e.material.map?.dispose(),e.material.dispose())})}var Cu=null;function qo(i){if(!zn){Cu=i;return}let e=new Set(i.map(t=>t.nome));for(let t=Zt.length-1;t>=0;t--)e.has(Zt[t].nome)||(o0(Zt[t]),Zt.splice(t,1));for(let t of i){let n=Zt.find(s=>s.nome===t.nome);n&&(t.troca||0)!==n.troca&&Wu(t.nome,t.troca||0)}for(let t of i)if(!Zt.some(n=>n.nome===t.nome)){let n=s0(t);n&&Zt.push(n)}Zt.sort((t,n)=>i.findIndex(s=>s.nome===t.nome)-i.findIndex(s=>s.nome===n.nome))}var Oi=new T,Bu=!1;function mE(i,e){let t=[-.85,.85,-1.7,1.7,0],n=[-.425,.425,-1.275,1.275];return i<5?[2.1,t[i]]:i<9?[3.15,n[i-5]]:[4.2,0]}function a0(i){let e={};return i.traverse(t=>{let n=t.isBone&&/bip_?([LR])_?(UpperArm|Forearm|Hand)/i.exec(t.name);n&&!e[n[1].toUpperCase()+n[2].toLowerCase()]&&(e[n[1].toUpperCase()+n[2].toLowerCase()]=t)}),e.Lupperarm&&e.Lforearm&&e.Lhand&&e.Rupperarm&&e.Rforearm&&e.Rhand?e:null}var st={S:new T,E:new T,H:new T,T:new T,E2:new T,C:new T,q:new at,qw:new at,qp:new at,a:new T,b:new T,d:new T,p:new T};function dc(i,e,t){st.a.copy(e).normalize(),st.b.copy(t).normalize(),st.q.setFromUnitVectors(st.a,st.b),i.getWorldQuaternion(st.qw),st.qw.premultiply(st.q),i.parent.getWorldQuaternion(st.qp),i.quaternion.copy(st.qp.invert().multiply(st.qw)),i.updateMatrixWorld(!0)}function rc([i,e,t],n,s){if(!i||!e||!t)return;let r=i.getWorldPosition(new T),o=e.getWorldPosition(new T),a=t.getWorldPosition(new T),c=r.distanceTo(o),l=o.distanceTo(a),u=n.clone().sub(r),h=Math.min(u.length(),(c+l)*.995);u.normalize();let d=(c*c-l*l+h*h)/(2*h),f=Math.sqrt(Math.max(0,c*c-d*d)),m=new T(0,-1,0).addScaledVector(s,.7);m.addScaledVector(u,-m.dot(u)).normalize();let _=r.clone().addScaledVector(u,d).addScaledVector(m,f);dc(i,o.clone().sub(r),_.clone().sub(r)),e.getWorldPosition(o),t.getWorldPosition(a),dc(e,a.clone().sub(o),r.clone().addScaledVector(u,h).sub(o))}function gE(i,e,t){let n=i.ossos,s=i.alt/1.75,r=new T(Math.sin(i.yaw),0,Math.cos(i.yaw)),o=n.Lupperarm.getWorldPosition(new T),a=n.Rupperarm.getWorldPosition(new T);st.C.copy(o).add(a).multiplyScalar(.5);let c=.5+.5*Math.sin(t*Math.PI*2*2.3);for(let l of["L","R"]){let u=n[l+"upperarm"],h=n[l+"forearm"],d=n[l+"hand"];u.getWorldPosition(st.S),h.getWorldPosition(st.E),d.getWorldPosition(st.H);let f=st.S.distanceTo(st.E),m=st.E.distanceTo(st.H),_=st.d.copy(st.S).sub(st.C);_.y=0,_.normalize(),st.T.copy(st.C).addScaledVector(r,.3*s).addScaledVector(_,(.035+.13*c)*s),st.T.y-=.1*s,st.T.lerpVectors(st.H,st.T,e);let g=st.a.copy(st.T).sub(st.S),x=Math.min(g.length(),(f+m)*.995);g.normalize();let M=(f*f-m*m+x*x)/(2*x),R=Math.sqrt(Math.max(0,f*f-M*M));st.p.set(0,-1,0).addScaledVector(_,.6),st.p.addScaledVector(g,-st.p.dot(g)).normalize(),st.E2.copy(st.S).addScaledVector(g,M).addScaledVector(st.p,R),st.E2.lerpVectors(st.E,st.E2,e),dc(u,st.b.copy(st.E).sub(st.S),st.d.copy(st.E2).sub(st.S)),h.getWorldPosition(st.E),d.getWorldPosition(st.H),dc(h,st.b.copy(st.H).sub(st.E),st.d.copy(st.T).sub(st.E))}}var Bo=null;function xE(i){if(v.obj){let c=v.pos.clone();c.y+=.1,c.project(ln);let l=v.pos.clone();l.y+=1.95,l.project(ln);let u=v.pos.distanceTo(ln.position),h=.42/Math.max(.5,u)/Math.tan(ln.fov*Math.PI/360)*kn/2,d=(c.x*.5+.5)*Rn;Bo={x0:d-h,x1:d+h,y0:(-l.y*.5+.5)*kn,y1:(-c.y*.5+.5)*kn}}if(Cu&&zn){let c=Cu;Cu=null,qo(c)}let e=Zt.length;if(!e)return;let t=v.estado!=="andar";for(let c=0;c<e;c++){let l=Zt[e-1-c],[u,h]=mE(c,e),d=i0(u),f=d.dz,m=-d.dx,_=d.x+f*h,g=d.z+m*h,x=_-l.pos.x,M=g-l.pos.z,R=Math.hypot(x,M),E=t&&R<.6||_t&&_t.estado.fase==="moto"?0:Math.min(l.vel*(R>2?1.6:1),R/Math.max(i,.001)*.9);if(l.estado==="acao"&&(E=0,(l.resto-=i)<=0)){l.estado="andar";let S=l.acts[l.acaoAtual==="danca"?"danca1":l.acaoAtual];S&&S.fadeOut(.45),l.act.reset().setEffectiveWeight(1).fadeIn(.45).play(),setTimeout(()=>{l.caixote.visible=!1},450)}R>.02&&(l.pos.x+=x/R*E*i,l.pos.z+=M/R*E*i);let I=l.estado==="acao"?l.yaw:E>.15?Math.atan2(x,M):Math.atan2(v.pos.x-l.pos.x,v.pos.z-l.pos.z);l.yaw=nr(l.yaw,I,Math.min(1,i*5)),l.estado==="andar"&&(l.act.timeScale=Math.min(1.6,E/l.vel)),l.mixer.update(i),l.obj.position.copy(l.pos),l.obj.rotation.y=l.yaw;let A=(Bu||v.estado==="acao")&&l.estado!=="acao"&&E<.2;l.palma=Math.max(0,Math.min(1,l.palma+(A?i*3:-i*4))),l.palma>0&&l.ossos&&(l.obj.updateMatrixWorld(!0),gE(l,l.palma,performance.now()/1e3+l.k*.37));let p=Math.hypot(l.pos.x-ln.position.x,l.pos.z-ln.position.z)<1.6;l.obj.visible=!p,l.osCab?(l.obj.updateMatrixWorld(!0),l.osCab.getWorldPosition(Oi),Oi.y+=.1*l.alt/1.75):(Oi.copy(l.pos),Oi.y+=l.alt-.1);let w=Oi.distanceTo(ln.position);if(Oi.project(ln),l._vis=!p&&Oi.z<1&&Math.abs(Oi.x)<1.15&&Math.abs(Oi.y)<1.15,l._vis){l._dc=w,l._esc=Math.max(.55,Math.min(1,6/w)),l._hx=(Oi.x*.5+.5)*Rn,l._hy=(-Oi.y*.5+.5)*kn;let S=Rn*.105*l._esc;l._x=l._hx,l._y=l._hy-S/2-3;let F=v.pos.distanceTo(ln.position);l._atras=Bo&&w>F&&l._hx>Bo.x0&&l._hx<Bo.x1&&l._hy>Bo.y0&&l._hy<Bo.y1}}for(let c of Zt)c.osCab?(c.osCab.getWorldPosition(c.cab.position),c.cab.position.y+=.1*c.alt/1.75):(c.cab.position.copy(c.pos),c.cab.position.y+=c.alt-.1),c.cab.visible=c.obj.visible!==!1;let n=Zt.filter(c=>c._vis).sort((c,l)=>c._dc-l._dc),s=[],r=null;if(n.length&&Pn.style.display==="block"){let c=Mu.getBoundingClientRect(),l=Pn.getBoundingClientRect();r={x0:l.left-c.left-4,x1:l.right-c.left+4,y0:l.top-c.top-4,y1:l.bottom-c.top+4}}let o=(c,l,u,h)=>r&&c+u/2>r.x0&&c-u/2<r.x1&&l>r.y0&&l-h<r.y1,a=(c,l,u,h)=>{if(!o(c,l,u,h))return[c,l];let d=r.x0-u/2,f=r.x1+u/2,m=d>=u/2+2,_=f<=Rn-u/2-2;return m&&(!_||c-d<f-c)?[d,l]:_?[f,l]:[c,r.y1+h+2]};for(let c of Zt)c._vis||(c.rotulo.style.display="none",c.fala.style.display="none");for(let c of n){c.rotulo.style.display!=="flex"&&(c.rotulo.style.display="flex",c.rotW=c.rotulo.offsetWidth,c.rotH=c.rotulo.offsetHeight);let l=Math.max(.75,c._esc),u=c.rotW*l,h=c.rotH*l,d=Math.max(u/2+2,Math.min(Rn-u/2-2,c._x)),f=c._y;for(let m=0;m<12;m++){[d,f]=a(d,f,u,h);let _=s.find(g=>Math.abs(g.x-d)<(g.w+u)/2+3&&Math.abs(g.y-g.h/2-(f-h/2))<(g.h+h)/2+2);if(!_)break;f=_.y-_.h-3}if(s.push({x:d,y:f,w:u,h}),c.rotulo.style.zIndex=String(100-Math.round(c._dc)),c.rotulo.style.transform=`translate(${Math.round(d)}px, ${Math.round(f)}px) translate(-50%, -100%) scale(${l.toFixed(2)})`,c.falaAte&&performance.now()<c.falaAte){c.fala.style.display!=="block"&&(c.fala.style.display="block",c.falaW=c.fala.offsetWidth,c.falaH=c.fala.offsetHeight);let m=f-h-6,_=Math.max(c.falaW/2+4,Math.min(Rn-c.falaW/2-4,d)),g=Math.max(c.falaH+4,m);[_,g]=a(_,g,c.falaW,c.falaH),_=Math.max(c.falaW/2+4,Math.min(Rn-c.falaW/2-4,_)),c.fala.style.zIndex=String(200-Math.round(c._dc)),c.fala.style.transform=`translate(${Math.round(_-c.falaW/2)}px, ${Math.round(g-c.falaH)}px)`}else c.fala.style.display!=="none"&&(c.fala.style.display="none",c.falaAte=0)}}var ff=!1;function _E(){if(!(ff||!fc||!zn||!Du||!Gu||!uc)){ff=!0;try{let i=performance.now();Fu(!1);try{If()}catch(n){hn("roupa diva: "+n.message)}let e=new yt;if(Vn)for(let n of Vn.pecas)n.visible=!0;let t=n=>{n&&(n.parent&&n.parent.remove(n),e.add(n))};if(t(Wg()),t(bf()),t(Sf()),uc){let n=Kg();t(n)}for(let n of zn)t(Mf(n).inner);if(Fs=Fs||Ef(),t(new pe(new vn(.3,.36),new xt({map:Fs,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}))),t(new pe(new fn(.05,8,6),new xt({color:16250607}))),t(new pe(new $n(.42,16),new xt({map:li(),color:0,transparent:!0,opacity:.35,depthWrite:!1}))),t(gf(.44)),t(new Pi(new mi({map:li(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}))),t(new Pi(new mi({map:li(),color:11901558,transparent:!0,opacity:.6,depthWrite:!1}))),e.position.copy(ln.position),Qe.add(e),e.updateMatrixWorld(!0),Gn.compile(e,ln,Qe),e.traverse(n=>{let s=n.material?Array.isArray(n.material)?n.material:[n.material]:[];for(let r of s)r.map&&Gn.initTexture(r.map)}),Qe.remove(e),Vn){Gn.compile(Qe,ln);for(let n of Vn.pecas)n.visible=!1;Vn.rosa&&Gn.initTexture(Vn.rosa)}console.log("eventos pr\xE9-carregados em",Math.round(performance.now()-i),"ms")}catch(i){hn("pr\xE9-carga falhou: "+i.message)}}}var yE=setInterval(()=>{_E(),ff&&clearInterval(yE)},1500);window.__criaPatrao=()=>Sf();window.__turma=qo;window.__mAcao=Pf;window.__mFala=Ou;window.__mTroca=Wu;window.__touro=()=>Ds({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"});window.__diva=()=>Ds({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",resposta3:"Joao, nunca mais me faz passar uma humilha\xE7\xE3o dessas, viu?",tipo:"presente",evento:"diva"});window.__palmas=i=>{Bu=i};window.__suja=i=>{for(let e=0;e<i;e++)Uu()};window.__manchas=os;window.__cabOk=()=>Zt.map(i=>[i.k,i.osCab?i.osCab.name:null]);window.__naEsquina=()=>Yg();window.__offs=()=>{let i=t=>{let n=((t-qt(0))%wt+wt)%wt;return Math.abs(n<wt/2?n:n-wt)},e=t=>{let n=i(t.x),s=i(t.z);return+(n<9&&(s>=9||n<s)?n:s).toFixed(2)};return{tio:e(v.pos),turma:Zt.map(t=>e(t.pos))}};window.__evento=(i,e=1)=>yf({qtd:e,nome:"teste",foto:"",pergunta:"",presenteImg:{garca:"img/coracao.png",patrao:"img/dino.png",touro:"img/capivara.png",diva:"img/caracol.png"}[i]||"img/coracao.png",resposta:i==="patrao"?"N\xE3o acredito que voc\xEA chamou meu patr\xE3o!":"Ah, como voc\xEA faz uma coisa dessas?",resposta2:i==="patrao"?"Me solta! Me solta! Eu n\xE3o quero trabalhar!":null,resposta3:i==="patrao"?"Olha meu olho roxo! Hoje \xE9 minha folga!":null,briga:i==="patrao"?"Toma essa pra aprender que hoje \xE9 meu dia de folga!":null,tipo:"presente",evento:i});var vE=new Ca,Or={n:0,t:0},Uw=performance.now()+9e4;function c0(){requestAnimationFrame(c0);let i=Math.min(vE.getDelta(),.05),e=performance.now();if(fc){if(v.estado==="andar"&&_t)_t.mover(i);else if(v.estado==="andar"){let o=v.walker;for(;o.pts.length<4;)Ei(o);let a=o.pts[0],c=a.x-v.pos.x,l=a.y-v.pos.z;Math.hypot(c,l)<.7&&o.pts.shift();let d=Math.atan2(c,l)-v.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),v.yaw+=Math.sign(d)*Math.min(Math.abs(d),2.2*i);let f=v.passo||1.5,m=f*(1-Math.min(.5,Math.abs(d)/2));v.pos.x+=Math.sin(v.yaw)*m*i,v.pos.z+=Math.cos(v.yaw)*m*i,v.acts.andar.timeScale=m/f}else v.estado==="acao"&&(v.restoAcao-=i)<=0&&(v.estado="andar",Ut("andar",v.acaoAtual==="sentar"?.7:.5),Ns&&Ns.visible&&setTimeout(()=>{(v.estado!=="acao"||v.acaoAtual!=="sentar")&&(Ns.visible=!1)},650));v.carregado?(v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(v.carregado.quat)):(v.obj.position.copy(v.pos),v.obj.rotation.set(0,v.yaw,0)),v.cabeca&&v.cabBase&&v.cabeca.quaternion.copy(v.cabBase),v.mixer.update(i),YS(),v.cabeca&&((v.cabBase=v.cabBase||new at).copy(v.cabeca.quaternion),v.falando&&(v.cabeca.rotateX(Math.sin(e/160)*.05),v.cabeca.rotateY(Math.sin(e/410)*.06))),v.estado==="andar"&&fE(),US(i),v.carregado&&(v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(v.carregado.quat)),xE(i),nE(i),wS(i),AS(i),nf.atualizaSemaforos(e/1e3);for(let o=0;o<sf.length;o++){let a=sf[o],c=a.w;for(;c.pts.length<4;)Ei(c);let l=c.pts[0],u=l.x-a.x,h=l.y-a.z;Math.hypot(u,h)<1.2&&c.pts.shift();let m=Math.atan2(u,h)-a.yaw;m=Math.atan2(Math.sin(m),Math.cos(m)),a.yaw+=Math.sign(m)*Math.min(Math.abs(m),1.6*i);let g=Math.hypot(v.pos.x-(a.x+Math.sin(a.yaw)*4),v.pos.z-(a.z+Math.cos(a.yaw)*4))<4.5;if(!g){let M=a.x+Math.sin(a.yaw)*4,R=a.z+Math.cos(a.yaw)*4;for(let E of oc)if(Math.abs(E.pos.x-M)<2.5&&Math.abs(E.pos.z-R)<2.5){g=!0;break}}let x=g?0:a.v*(1-Math.min(.6,Math.abs(m)));if(a.x+=Math.sin(a.yaw)*x*i,a.z+=Math.cos(a.yaw)*x*i,Math.hypot(a.x-v.pos.x,a.z-v.pos.z)>90){let[M,R]=Ng();a.w=Hu(1.25,M,R),a.w.d=mf[Math.floor(Ge()*4)],Ei(a.w,!1),Ei(a.w);let E=a.w.pts.shift();a.x=E.x,a.z=E.y}if((v.caminhao||v.cenaLivre)&&Math.hypot(a.x-v.pos.x,a.z-v.pos.z)<50){Us.set(Xo+o,999,999,0);continue}Us.set(Xo+o,a.x,a.z,a.yaw-Math.PI/2)}Us.commit();for(let o=0;o<pc;o++){let a=nf.steam[o/Fg|0],c=rf[o]+=i;c>4&&(c=rf[o]-=4);let l=c/4,u=.22*Math.sin(Math.PI*l);Eu[o*3]=a.x+Math.sin(c*1.3)*.4*l,Eu[o*3+1]=.3+l*3.2,Eu[o*3+2]=a.z+Math.cos(c)*.3*l,bu[o*3]=u,bu[o*3+1]=u*.97,bu[o*3+2]=u*.94}ac.attributes.position.needsUpdate=!0,ac.attributes.color.needsUpdate=!0;let t="frente",[n,s]=Bg(t),r=1-Math.exp(-i*(_t&&v.estado!=="evento"?5:1.8));(af||v.planoEvento&&v.planoEvento.corte)&&v.planoEvento&&(v.planoEvento.corte&&(v.planoEvento.corte=!1),af=!1,zo.copy(n),wu.copy(s)),zo.lerp(n,r),v.planoEvento&&v.planoEvento.ceu||Pu(zo),wu.lerp(s,1-Math.exp(-i*4)),ln.position.copy(zo),ln.lookAt(wu),ec.position.copy(zo),ec.position.y+=2.5,ec.target.position.copy(v.pos)}if(v.boca){let t=0;if(v.falando)if(ic&&!Mi.paused){ic.getByteTimeDomainData(gu);let n=0;for(let s=0;s<gu.length;s++){let r=(gu[s]-128)/128;n+=r*r}t=Math.min(1,Math.sqrt(n/gu.length)*5.5)}else t=Math.max(0,Math.sin(e/95)*.5+Math.sin(e/57)*.35+.25);v.bocaK=(v.bocaK||0)+(t-(v.bocaK||0))*Math.min(1,i*(t>(v.bocaK||0)?28:16)),v.boca.uni.uAbre.value=v.bocaK*.033}if(Gn.render(Qe,ln),LS(),Or.n++,Or.t+=i,Or.t>2){let t=Or.n/Or.t;Or.n=0,Or.t=0;let n=t<48?Math.max(.55,er-.1):t>58&&er<1?Math.min(1,er+.05):er;n!==er&&(er=n,Gn.setPixelRatio(er))}}c0();window.__info=()=>Gn.info.render;window.__dancar=MS;window.__acao=Go;window.__tio=v;window.__cam=ln;window.__npcs=oc;var Ho=document.getElementById("seguiu"),Iu=[],pf=!1;function l0(i){Iu.length>=6&&Iu.pop(),Iu.push(i),pf||u0()}function u0(){let i=Iu.shift();if(!i){pf=!1;return}pf=!0;let e=(i.nome||"?")[0].toUpperCase();Ho.querySelector("img").src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#c2410c"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+e+"</text></svg>"),Ho.querySelector("span").textContent="@"+(i.nome||"").slice(0,22)+" seguiu o criador",Ho.classList.remove("mostra"),Ho.offsetWidth,Ho.classList.add("mostra");let t=document.getElementById("palco"),n=["#f43f5e","#22c55e","#3b82f6","#fbbf24","#a855f7","#fff"];for(let s=0;s<26;s++){let r=document.createElement("div");r.className="confete",r.style.left=30+Math.random()*40+"%",r.style.top="calc(var(--u) * "+(14+Math.random()*5).toFixed(1)+")",r.style.background=n[s%n.length],r.style.setProperty("--dx","calc(var(--u) * "+((Math.random()-.5)*30).toFixed(1)+")"),r.style.setProperty("--r",((Math.random()-.5)*900).toFixed(0)+"deg"),r.style.animationDelay=(Math.random()*.25).toFixed(2)+"s",t.appendChild(r),setTimeout(()=>r.remove(),2300)}setTimeout(()=>{Ho.classList.remove("mostra"),setTimeout(u0,300)},3800)}window.__seguiu=l0;var vu=document.getElementById("status");function tr(i,e){vu.textContent=i,vu.className=e?"ok":"",vu.style.opacity=1,clearTimeout(tr.t),e&&(tr.t=setTimeout(()=>vu.style.opacity=0,6e3))}var Rg=[["maria_lu","Oi tio Julius! De onde o senhor \xE9?","Oi Maria! Sou daqui do bairro mesmo, nascido e criado. Conhe\xE7o cada esquina dessas!"],["joaozinho77","Tio, o senhor t\xE1 indo pra onde?","T\xF4 indo pro trabalho, Jo\xE3o. Homem que \xE9 homem acorda cedo e n\xE3o reclama!"],["bia_santos","Que macac\xE3o bonito","Obrigado, Bia! Macac\xE3o de trabalhador, aguenta tudo e ainda fica elegante."],["carlos.ff","Dan\xE7a a\xED tio!","Dan\xE7ar? Carlos, aqui no bairro todo mundo sabe que eu sou o rei da pista!"],["ana_paula","Boa noite tio, tudo bem?","Boa noite, Ana Paula! Tudo \xF3timo, gra\xE7as a Deus. E por a\xED, tudo em paz?"]],ME=0;function Cg(){let[i,e,t]=Rg[ME++%Rg.length];yf({nome:i,pergunta:e,resposta:t,tipo:"comentario"})}var ef=0;function SE(){if(document.getElementById("testes"))return;let i=document.createElement("div");i.id="testes";let e=(r,o)=>{let a=document.createElement("button");a.textContent=r,a.onclick=o,i.appendChild(a)},t=(r,o)=>()=>{if(!(window.__sock&&window.__sock.connected))return o();tr("Gerando a fala do teste\u2026",!0);let a=!1,c=setTimeout(()=>{a||(a=!0,o())},25e3);window.__sock.emit("testeEvento",r,l=>{if(!a){if(a=!0,clearTimeout(c),!l||l.erro){tr(l&&l.erro?"Teste: "+l.erro:"Teste falhou, usando vers\xE3o simples",!1),(!l||l.erro!=="espere uns segundos")&&o();return}if(r==="bairro"){let u=Zt.map(h=>({nome:h.nome,foto:h.foto,arroba:h.arroba,troca:h.troca}));for(u.push({nome:l.nome,foto:"",arroba:l.nome});u.length>10;)u.shift();l.turma=u}Ds(l)}})};e("\u{1F9A2} Gar\xE7a",t("garca",()=>Ds({nome:"teste_garca",foto:"",pergunta:"",presenteImg:"img/coracao.png",resposta:"Ah, como voc\xEA faz uma coisa dessas? Agora vou gastar sab\xE3o pra limpar essa farda!",tipo:"presente",evento:"garca"}))),e("\u{1F69A} Patr\xE3o",t("patrao",()=>Ds({nome:"teste_patrao",foto:"",pergunta:"",presenteImg:"img/dino.png",resposta:"N\xE3o acredito que voc\xEA chamou meu patr\xE3o! Eu n\xE3o tenho paz!",resposta2:"Hoje \xE9 minha folga! N\xE3o inventem de me colocar pra trabalhar!",tipo:"presente",evento:"patrao"}))),e("\u{1F40C} Peruca e vestido",t("diva",()=>Ds({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",tipo:"presente",evento:"diva"}))),e("\u{1F402} Touro",t("touro",()=>Ds({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"}))),e("\u{1F388} +10 bal\xF5es",()=>{let r=Math.min(ir-1,Je.lista.length+10);window.__sock&&window.__sock.connected?window.__sock.emit("testeBaloes",r):Af(r,!0)}),e("\u{1F388} Voo (50)",t("voo",()=>Ds({nome:"Pedro",foto:"",qtd:50,pergunta:"",presenteImg:"img/rosa.png",resposta:"Me desce daqui, pessoal! Pra que tanto bal\xE3o?! Eu tenho medo de altura!",resposta2:"Ai... chega de bal\xE3o, pessoal. Quem vai pagar meu t\xE1xi?",tipo:"presente",evento:"voo"}))),e("\u{1F439} Entrar no bairro",t("bairro",()=>{ef++;let r=Zt.map(o=>({nome:o.nome,foto:o.foto,arroba:o.arroba,troca:o.troca}));for(r.push({nome:"morador_"+ef,foto:"",arroba:"morador_"+ef});r.length>10;)r.shift();qo(r)}));let n=()=>Zt[Zt.length-1]?.nome,s=(r,o)=>()=>{let a=n();a&&(Ou(a,r),o&&Pf(a,o))};e("\u{1F4AC} Morador fala",s("Oi tio, t\xF4 aqui andando com voc\xEA!")),e("\u{1F483} Morador dan\xE7a",s("dan\xE7a a\xED, eu tamb\xE9m vou dan\xE7ar!","danca")),e("\u{1F504} Morador @trocar",()=>{let r=n();r&&(Wu(r),Ou(r,"trocou de personagem \u{1F504}"))}),e("\u{1F44F} Tio agradece",()=>Ds({nome:"teste_rosa",foto:"",qtd:3,pergunta:"",presenteImg:"img/coracao.png",resposta:"Muito obrigado pela rosa! Vou at\xE9 tomar um banho pra comemorar, reaproveitando a toalha!",tipo:"presente",acao:"danca"})),e("\u{1F9F9} Limpar turma",()=>qo([])),on.jogo&&(e("\u{1F4F0} Ajuda +1",()=>_t&&_t.ajuda(1)),e("\u{1F4F0} Ajuda +10",()=>_t&&_t.ajuda(10)),e("\u{1F635} Atrapalha",()=>_t&&_t.atrapalha()),e("\u{1F4AA} Torcida",()=>_t&&_t.torcida({nome:"teste"})),e("\u{1F916} Piloto",()=>_t&&_t.piloto(!_t.estado.piloto)),e("\u{1F501} Zerar dias",()=>_t&&_t.zera()),e("\u{1F6F5} Fase moto",()=>_t&&_t.irPara("moto")),e("\u{1F4F0} Fase jornal",()=>_t&&_t.irPara("jornal")),e("\u{1F415} Cachorro",()=>_t&&_t.moto().soltaCachorro())),document.getElementById("palco").appendChild(i)}function Lf(i){Object.assign(on,i);try{localStorage.setItem("tioJulius",JSON.stringify({usuario:on.usuario,voz:on.voz}))}catch{}if(document.getElementById("inicio").style.display="none",(on.modoTeste||!on.usuario)&&SE(),on.demo||typeof io>"u"){tr("Modo teste (sem servidor): coment\xE1rios de exemplo",!0),setTimeout(Cg,3e3),setInterval(Cg,16e3);return}let e=io();e.on("connect",()=>{e.emit("iniciar",{usuario:on.usuario,voz:on.voz,teste:on.modoTeste,testeAuto:Hi.get("testeauto")==="1",jogo:on.jogo})}),e.on("jogoCtrl",n=>{_t&&_t.controleRemoto(n)}),e.on("torcida",n=>{_t&&_t.torcida(n)}),on.jogo&&setInterval(()=>{if(_t&&e.connected){let n=_t.estado;e.emit("jogoEstado",{fase:n.fase,nivel:n.nivel,feitos:n.feitos,meta:n.meta,entregas:n.entregas,metaE:n.metaE,carregando:!!n.carregando,piloto:!!n.piloto})}},5e3),e.on("status",n=>tr(n.texto,n.ok)),e.on("fala",n=>{n.onDone=()=>e.emit("tocou",n.id),yf(n)}),e.on("seguiu",l0),e.on("papel",n=>{cc=!!n.voz,cc||tr("Esta tela est\xE1 sem voz (a voz sai s\xF3 na tela do OBS)",!0)}),e.on("turma",qo);let t=null;e.on("recado",n=>{let s=document.getElementById("recado"),r=document.getElementById("recado-txt");!s||!r||!n||!n.texto||(r.textContent=n.texto,s.classList.add("mostra"),clearTimeout(t),t=setTimeout(()=>s.classList.remove("mostra"),Math.min(2e4,6e3+n.texto.length*90)))}),e.on("movimentoJa",n=>{v.estado!=="evento"&&Go(n)}),e.on("baloes",n=>{if(n.teste&&!on.modoTeste)return;let s=0;try{s=parseInt(localStorage.getItem("tioBaloes")||"0",10)||0}catch{}let r=0;try{r=parseInt(localStorage.getItem("tioBaloesT")||"0",10)||0}catch{}if(n.inicio&&!n.n&&s>0&&!on.modoTeste&&Date.now()-r<30*6e4){e.emit("baloesTela",{n:s,t:r});return}Af(n.n,!0)}),e.on("moradorAcao",n=>Pf(n.nome,n.acao)),e.on("moradorFala",n=>Ou(n.nome,n.texto)),e.on("moradorTroca",n=>Wu(n.nome,n.troca)),e.on("disconnect",()=>tr("Servidor desconectado, tentando de novo\u2026")),window.__sock=e}document.getElementById("in-user").value=on.usuario;document.getElementById("in-voz").value=on.voz;document.getElementById("btn-live").onclick=()=>Lf({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!1});document.getElementById("btn-teste").onclick=()=>Lf({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!0});if(on.auto){let i=(Hi.get("user")||"").replace(/^@/,""),e=Hi.get("teste")==="1"||!i;Lf({usuario:i,modoTeste:e})}window.__careca=()=>Xg();window.__baloes=i=>Af(i,!0);window.__tempoJogo=()=>{let i=0;ot(e=>{i+=e,window.__tj=i})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
